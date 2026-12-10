/**
 * Logika API panelu administratora (niezależna od Netlify — łatwa do przetestowania).
 *
 *   POST /api/login      { password }                → { token }
 *   GET  /api/catalog                                → { added, overrides }   (publiczne)
 *   PUT  /api/catalog    { added, overrides }        (wymaga tokenu)
 *   POST /api/upload     surowy obraz (jpeg/png/webp) → { url }               (wymaga tokenu)
 *   GET  /api/image/:id                              → obraz
 */
import { createHmac, timingSafeEqual, randomBytes, createHash } from "node:crypto";

export interface Store {
  getText(key: string): Promise<string | null>;
  setText(key: string, value: string): Promise<void>;
  getBinary(key: string): Promise<{ data: ArrayBuffer; type: string } | null>;
  setBinary(key: string, data: ArrayBuffer, type: string): Promise<void>;
}

export interface Env {
  ADMIN_PASSWORD?: string;
}

const GROUPS = ["boxy-premium", "boxy-small", "glass", "figures", "minis"] as const;
const MAX_IMAGE = 2 * 1024 * 1024; // 2 MB
const MAX_ADDED = 300;
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

const json = (data: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });

const secretFor = (password: string) => createHash("sha256").update("sisterscandles-session:" + password).digest();

function sign(payload: string, password: string) {
  return createHmac("sha256", secretFor(password)).update(payload).digest("base64url");
}

export function makeToken(password: string, now = Date.now()) {
  const payload = Buffer.from(JSON.stringify({ exp: now + TOKEN_TTL_MS })).toString("base64url");
  return `${payload}.${sign(payload, password)}`;
}

export function verifyToken(token: string, password: string, now = Date.now()) {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = sign(payload, password);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof exp === "number" && exp > now;
  } catch {
    return false;
  }
}

function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const imgOk = (v: string) => /^\/api\/image\/[a-f0-9]{16,64}$/.test(v);

/** Czyści dane z panelu — nic spoza schematu nie trafia do bazy. */
export function sanitizeCatalog(input: any) {
  const added: any[] = [];
  const seen = new Set<string>();
  for (const it of Array.isArray(input?.added) ? input.added.slice(0, MAX_ADDED) : []) {
    const id = str(it?.id, 40).replace(/[^a-zA-Z0-9_-]/g, "");
    const name = str(it?.name, 120);
    const group = GROUPS.includes(it?.group) ? it.group : null;
    if (!id || !name || !group || seen.has(id)) continue;
    seen.add(id);
    const price = Number.isFinite(it?.price) && it.price >= 0 && it.price < 100000 ? Math.round(it.price * 100) / 100 : undefined;
    const img = str(it?.img, 100);
    added.push({
      id,
      name,
      sub: str(it?.sub, 200) || undefined,
      desc: str(it?.desc, 600),
      price,
      priceLabel: str(it?.priceLabel, 60) || undefined,
      img: imgOk(img) ? img : "",
      group,
      top: it?.top === true ? true : undefined,
      hidden: it?.hidden === true ? true : undefined,
    });
  }
  const overrides: Record<string, any> = {};
  const src = input?.overrides && typeof input.overrides === "object" ? input.overrides : {};
  for (const key of Object.keys(src).slice(0, 500)) {
    const id = key.replace(/[^a-zA-Z0-9_-]/g, "");
    if (!id) continue;
    const o = src[key] ?? {};
    const out: any = {};
    if (o.hidden === true) out.hidden = true;
    if (typeof o.name === "string" && o.name.trim()) out.name = str(o.name, 120);
    if (typeof o.sub === "string") out.sub = str(o.sub, 200);
    if (typeof o.desc === "string") out.desc = str(o.desc, 600);
    if (Number.isFinite(o.price) && o.price >= 0 && o.price < 100000) out.price = Math.round(o.price * 100) / 100;
    if (typeof o.priceLabel === "string") out.priceLabel = str(o.priceLabel, 60);
    if (typeof o.img === "string" && imgOk(o.img)) out.img = o.img;
    if (Object.keys(out).length) overrides[id] = out;
  }
  return { added, overrides };
}

export async function handle(req: Request, store: Store, env: Env): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");
  const password = env.ADMIN_PASSWORD ?? "";

  const authed = () => {
    const h = req.headers.get("authorization") ?? "";
    const t = h.startsWith("Bearer ") ? h.slice(7) : "";
    return !!password && !!t && verifyToken(t, password);
  };

  // --- logowanie
  if (path === "/api/login" && req.method === "POST") {
    if (!password) return json({ error: "Na serwerze nie ustawiono zmiennej ADMIN_PASSWORD." }, 503);
    let body: any = {};
    try {
      body = await req.json();
    } catch {
      /* puste */
    }
    const given = typeof body?.password === "string" ? body.password : "";
    if (!safeEqual(given, password)) {
      await new Promise((r) => setTimeout(r, 700)); // spowalnia zgadywanie
      return json({ error: "Nieprawidłowe hasło." }, 401);
    }
    return json({ token: makeToken(password) });
  }

  // --- katalog
  if (path === "/api/catalog") {
    if (req.method === "GET") {
      const raw = await store.getText("catalog");
      let data = { added: [], overrides: {} };
      try {
        if (raw) data = JSON.parse(raw);
      } catch {
        /* uszkodzone — pusty katalog */
      }
      return json(data);
    }
    if (req.method === "PUT") {
      if (!authed()) return json({ error: "Brak autoryzacji." }, 401);
      let body: unknown;
      try {
        body = await req.json();
      } catch {
        return json({ error: "Niepoprawne dane." }, 400);
      }
      const clean = sanitizeCatalog(body);
      await store.setText("catalog", JSON.stringify(clean));
      return json({ ok: true, ...clean });
    }
    return json({ error: "Metoda niedozwolona." }, 405);
  }

  // --- upload zdjęcia
  if (path === "/api/upload" && req.method === "POST") {
    if (!authed()) return json({ error: "Brak autoryzacji." }, 401);
    const type = (req.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
    if (!["image/jpeg", "image/png", "image/webp"].includes(type)) return json({ error: "Dozwolone: JPG, PNG, WebP." }, 415);
    const data = await req.arrayBuffer();
    if (data.byteLength === 0 || data.byteLength > MAX_IMAGE) return json({ error: "Zdjęcie jest puste lub większe niż 2 MB." }, 413);
    const id = randomBytes(12).toString("hex");
    await store.setBinary(id, data, type);
    return json({ url: `/api/image/${id}` });
  }

  // --- pobranie zdjęcia
  const m = path.match(/^\/api\/image\/([a-f0-9]{16,64})$/);
  if (m && req.method === "GET") {
    const img = await store.getBinary(m[1]);
    if (!img) return json({ error: "Nie znaleziono." }, 404);
    return new Response(img.data, {
      headers: { "content-type": img.type, "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" },
    });
  }

  return json({ error: "Nie znaleziono." }, 404);
}
