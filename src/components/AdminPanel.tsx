import { useEffect, useMemo, useState } from "react";
import { BASE, GROUP_META, mergeCatalog, type Added, type GroupId, type Override, type Remote, type Row } from "@/catalog";
import { cn } from "@/utils/cn";

const TOKEN_KEY = "sc_admin_token";
const getToken = () => {
  try {
    return sessionStorage.getItem(TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
};
const setTokenStore = (t: string) => {
  try {
    t ? sessionStorage.setItem(TOKEN_KEY, t) : sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    /* brak storage */
  }
};

type Form = {
  id?: string;
  builtin: boolean;
  name: string;
  sub: string;
  desc: string;
  price: string;
  priceLabel: string;
  group: GroupId;
  img: string;
  top: boolean;
  hasOptions: boolean;
};

const emptyForm = (group: GroupId): Form => ({
  builtin: false, name: "", sub: "", desc: "", price: "", priceLabel: "", group, img: "", top: false, hasOptions: false,
});

async function prepareImage(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1400 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  return await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Nie udało się przetworzyć zdjęcia."))), "image/jpeg", 0.86));
}

const inputCls =
  "w-full rounded-xl border border-cocoa/25 bg-cream px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-cocoa";
const labelCls = "mb-1.5 block text-[0.65rem] font-medium uppercase tracking-[0.2em] text-cocoa";
const btn = "rounded-full px-5 py-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] transition-colors";

export default function AdminPanel({
  remote,
  onRemote,
  onClose,
}: {
  remote: Remote;
  onRemote: (r: Remote) => void;
  onClose: () => void;
}) {
  const [token, setToken] = useState(getToken());
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [group, setGroup] = useState<GroupId>("boxy-premium");
  const [form, setForm] = useState<Form | null>(null);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !form && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, form]);

  const rows = useMemo(() => mergeCatalog(remote, true), [remote]);
  const flash = (ok: boolean, text: string) => {
    setMsg({ ok, text });
    setTimeout(() => setMsg(null), 4000);
  };

  const logout = () => {
    setTokenStore("");
    setToken("");
  };

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setLoginErr("");
    try {
      const r = await fetch("/api/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Nie udało się zalogować.");
      setTokenStore(d.token);
      setToken(d.token);
      setPassword("");
    } catch (err: any) {
      setLoginErr(
        err instanceof TypeError
          ? "Brak połączenia z serwerem. Panel działa dopiero po wdrożeniu strony na Netlify."
          : err.message
      );
    } finally {
      setBusy(false);
    }
  }

  async function persist(next: Remote, okText = "Zapisano ✓") {
    setBusy(true);
    try {
      const r = await fetch("/api/catalog", {
        method: "PUT",
        headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
        body: JSON.stringify(next),
      });
      if (r.status === 401) {
        logout();
        flash(false, "Sesja wygasła — zaloguj się ponownie.");
        return false;
      }
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Błąd zapisu.");
      onRemote({ added: d.added, overrides: d.overrides });
      flash(true, okText);
      return true;
    } catch (err: any) {
      flash(false, err.message || "Błąd zapisu.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function uploadImage(file: File) {
    setBusy(true);
    try {
      const blob = await prepareImage(file);
      const r = await fetch("/api/upload", {
        method: "POST",
        headers: { "content-type": "image/jpeg", authorization: `Bearer ${token}` },
        body: blob,
      });
      if (r.status === 401) {
        logout();
        throw new Error("Sesja wygasła — zaloguj się ponownie.");
      }
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Nie udało się wgrać zdjęcia.");
      setForm((f) => (f ? { ...f, img: d.url } : f));
    } catch (err: any) {
      flash(false, err.message || "Nie udało się wgrać zdjęcia.");
    } finally {
      setBusy(false);
    }
  }

  const openEdit = (r: Row) =>
    setForm({
      id: r.id, builtin: r.builtin, name: r.name, sub: r.sub ?? "", desc: r.desc,
      price: r.price != null ? String(r.price) : "", priceLabel: r.options ? "" : r.priceLabel ?? "",
      group: r.group, img: r.img, top: !!r.top, hasOptions: !!r.options,
    });

  async function saveForm(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    const name = form.name.trim();
    if (!name) return flash(false, "Podaj nazwę produktu.");
    const priceNum = form.price.trim() === "" ? undefined : Number(form.price.replace(",", "."));
    if (priceNum !== undefined && (!Number.isFinite(priceNum) || priceNum < 0)) return flash(false, "Cena musi być liczbą.");
    if (!form.builtin && !form.img) return flash(false, "Dodaj zdjęcie produktu.");

    let next: Remote;
    if (form.builtin) {
      const base = BASE[form.group].find((b) => b.id === form.id)!;
      const o: Override = { ...(remote.overrides[form.id!] ?? {}) };
      delete o.name; delete o.sub; delete o.desc; delete o.price; delete o.priceLabel; delete o.img;
      if (name !== base.name) o.name = name;
      if (form.sub.trim() !== (base.sub ?? "")) o.sub = form.sub.trim();
      if (form.desc.trim() !== base.desc) o.desc = form.desc.trim();
      if (!form.hasOptions) {
        if (priceNum !== base.price && priceNum !== undefined) o.price = priceNum;
        if (form.priceLabel.trim() !== (base.priceLabel ?? "")) o.priceLabel = form.priceLabel.trim();
      }
      if (form.img !== base.img) o.img = form.img;
      const overrides = { ...remote.overrides, [form.id!]: o };
      if (!Object.keys(o).length) delete overrides[form.id!];
      next = { ...remote, overrides };
    } else {
      const item: Added = {
        id: form.id ?? "n-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name, sub: form.sub.trim() || undefined, desc: form.desc.trim(),
        price: priceNum, priceLabel: form.priceLabel.trim() || undefined,
        img: form.img, group: form.group, top: form.top || undefined,
        hidden: remote.added.find((a) => a.id === form.id)?.hidden,
      };
      const exists = remote.added.some((a) => a.id === item.id);
      next = { ...remote, added: exists ? remote.added.map((a) => (a.id === item.id ? item : a)) : [...remote.added, item] };
    }
    if (await persist(next, form.id ? "Zmiany zapisane ✓" : "Produkt dodany — jest już na stronie ✓")) setForm(null);
  }

  function toggleHidden(r: Row) {
    if (r.builtin) {
      const o = { ...(remote.overrides[r.id] ?? {}) };
      if (r.hidden) delete o.hidden;
      else o.hidden = true;
      const overrides = { ...remote.overrides, [r.id]: o };
      if (!Object.keys(o).length) delete overrides[r.id];
      persist({ ...remote, overrides }, r.hidden ? "Produkt znów widoczny ✓" : "Produkt ukryty na stronie ✓");
    } else {
      persist({ ...remote, added: remote.added.map((a) => (a.id === r.id ? { ...a, hidden: r.hidden ? undefined : true } : a)) });
    }
  }

  async function removeAdded(id: string) {
    setConfirmDel(null);
    await persist({ ...remote, added: remote.added.filter((a) => a.id !== id) }, "Produkt usunięty ✓");
  }

  const shell = "fixed inset-0 z-[90] overflow-y-auto bg-cream text-ink";

  /* ───── logowanie ───── */
  if (!token) {
    return (
      <div className={cn(shell, "flex items-center justify-center p-5")}>
        <form onSubmit={login} className="w-full max-w-sm rounded-[2rem] border border-cocoa/20 bg-sand/60 p-8 shadow-xl">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.3em] text-cocoa">SistersCandles</p>
          <h1 className="mt-2 font-serif text-3xl font-light">Panel administratora</h1>
          <label className={cn(labelCls, "mt-7")} htmlFor="pw">Hasło</label>
          <input id="pw" type="password" autoFocus autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
          {loginErr && <p className="mt-3 text-sm text-red-700">{loginErr}</p>}
          <button disabled={busy || !password} className={cn(btn, "mt-6 w-full bg-espresso py-3 text-cream hover:bg-cocoa disabled:opacity-50")}>
            {busy ? "Logowanie…" : "Zaloguj"}
          </button>
          <button type="button" onClick={onClose} className="mt-4 w-full text-center text-xs text-ink-soft underline-offset-4 hover:underline">
            ← Wróć na stronę
          </button>
        </form>
      </div>
    );
  }

  /* ───── panel ───── */
  const list = rows[group];
  return (
    <div className={shell}>
      <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-cocoa/20 pb-5">
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.3em] text-cocoa">SistersCandles</p>
            <h1 className="font-serif text-3xl font-light">Panel administratora</h1>
          </div>
          <div className="flex gap-2">
            <button onClick={onClose} className={cn(btn, "border border-cocoa/40 hover:bg-cocoa hover:text-cream")}>Zobacz stronę</button>
            <button onClick={logout} className={cn(btn, "bg-espresso text-cream hover:bg-cocoa")}>Wyloguj</button>
          </div>
        </header>

        {msg && (
          <p role="status" className={cn("mt-4 rounded-xl px-4 py-3 text-sm", msg.ok ? "bg-emerald-100 text-emerald-900" : "bg-red-100 text-red-900")}>{msg.text}</p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {GROUP_META.map((g) => (
            <button
              key={g.id}
              onClick={() => setGroup(g.id)}
              className={cn("rounded-full border px-4 py-2 text-xs transition-colors", group === g.id ? "border-espresso bg-espresso text-cream" : "border-cocoa/30 hover:border-cocoa")}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h2 className="font-serif text-2xl">{GROUP_META.find((g) => g.id === group)!.title}</h2>
          <button onClick={() => setForm(emptyForm(group))} className={cn(btn, "bg-cocoa text-cream hover:bg-espresso")}>+ Dodaj produkt</button>
        </div>

        <ul className="mt-5 space-y-3">
          {list.map((r) => (
            <li key={r.id} className={cn("flex items-center gap-4 rounded-2xl border border-cocoa/15 bg-sand/50 p-3")}>
              {r.img ? <img src={r.img} alt="" className={cn("h-16 w-20 shrink-0 rounded-xl object-cover", r.hidden && "opacity-50")} /> : <div className="h-16 w-20 shrink-0 rounded-xl bg-clay" />}
              <div className={cn("min-w-0 flex-1", r.hidden && "opacity-55")}>
                <p className="truncate font-serif text-lg leading-tight">{r.name}</p>
                <p className="mt-0.5 text-xs text-ink-soft">
                  {r.priceLabel ?? (r.price != null ? `${r.price} zł` : "—")}
                  {!r.builtin && <span className="ml-2 rounded-full bg-cocoa px-2 py-0.5 text-[0.6rem] uppercase tracking-wider text-cream">dodany</span>}
                  {r.hidden && <span className="ml-2 rounded-full bg-ink-soft px-2 py-0.5 text-[0.6rem] uppercase tracking-wider text-cream">ukryty</span>}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap justify-end gap-2">
                <button disabled={busy} onClick={() => openEdit(r)} className={cn(btn, "border border-cocoa/40 py-1.5 hover:bg-cocoa hover:text-cream")}>Edytuj</button>
                <button disabled={busy} onClick={() => toggleHidden(r)} className={cn(btn, "border border-cocoa/40 py-1.5 hover:bg-cocoa hover:text-cream")}>{r.hidden ? "Pokaż" : "Ukryj"}</button>
                {!r.builtin &&
                  (confirmDel === r.id ? (
                    <button disabled={busy} onClick={() => removeAdded(r.id)} className={cn(btn, "bg-red-700 py-1.5 text-white hover:bg-red-800")}>Na pewno?</button>
                  ) : (
                    <button disabled={busy} onClick={() => setConfirmDel(r.id)} className={cn(btn, "border border-red-700/50 py-1.5 text-red-800 hover:bg-red-700 hover:text-white")}>Usuń</button>
                  ))}
              </div>
            </li>
          ))}
          {list.length === 0 && <li className="rounded-2xl border border-dashed border-cocoa/30 p-8 text-center text-sm text-ink-soft">Brak produktów w tej kategorii.</li>}
        </ul>
        <p className="mt-6 text-xs text-ink-soft">Produkty wbudowane w stronę można edytować i ukrywać; całkowicie usunąć można tylko te dodane w panelu.</p>
      </div>

      {/* ───── formularz ───── */}
      {form && (
        <div className="fixed inset-0 z-[95] flex items-start justify-center overflow-y-auto bg-espresso/70 p-4 backdrop-blur-sm" onClick={() => !busy && setForm(null)}>
          <form onSubmit={saveForm} onClick={(e) => e.stopPropagation()} className="my-6 w-full max-w-xl rounded-[2rem] bg-cream p-6 shadow-2xl md:p-8">
            <h2 className="font-serif text-2xl">{form.id ? "Edytuj produkt" : "Nowy produkt"}</h2>

            <div className="mt-5 grid gap-4">
              <div>
                <label className={labelCls}>Zdjęcie {form.builtin ? "" : "*"}</label>
                <div className="flex items-center gap-4">
                  {form.img ? <img src={form.img} alt="" className="h-24 w-32 rounded-xl object-cover" /> : <div className="flex h-24 w-32 items-center justify-center rounded-xl bg-clay text-xs text-ink-soft">brak</div>}
                  <label className={cn(btn, "cursor-pointer border border-cocoa/40 hover:bg-cocoa hover:text-cream", busy && "pointer-events-none opacity-50")}>
                    {busy ? "Wgrywanie…" : form.img ? "Zmień zdjęcie" : "Wybierz zdjęcie"}
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0])} />
                  </label>
                </div>
              </div>
              <div>
                <label className={labelCls}>Nazwa *</label>
                <input className={inputCls} value={form.name} maxLength={120} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Podtytuł (np. kolor wstążki, gramatura)</label>
                <input className={inputCls} value={form.sub} maxLength={200} onChange={(e) => setForm({ ...form, sub: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Opis</label>
                <textarea className={cn(inputCls, "min-h-24")} value={form.desc} maxLength={600} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
              </div>
              {form.hasOptions ? (
                <p className="rounded-xl bg-sand p-3 text-xs text-ink-soft">Ten produkt ma dwa warianty cenowe (duży / mały) — ceny zmienia się w kodzie strony.</p>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Cena (zł)</label>
                    <input className={inputCls} inputMode="decimal" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="np. 35" />
                  </div>
                  <div>
                    <label className={labelCls}>Zamiast ceny (opcjonalnie)</label>
                    <input className={inputCls} value={form.priceLabel} maxLength={60} onChange={(e) => setForm({ ...form, priceLabel: e.target.value })} placeholder="np. Wycena indywidualna" />
                  </div>
                </div>
              )}
              {!form.builtin && (
                <>
                  <div>
                    <label className={labelCls}>Kategoria</label>
                    <select className={inputCls} value={form.group} disabled={!!form.id} onChange={(e) => setForm({ ...form, group: e.target.value as GroupId })}>
                      {GROUP_META.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
                    </select>
                  </div>
                  <label className="flex items-center gap-3 text-sm">
                    <input type="checkbox" checked={form.top} onChange={(e) => setForm({ ...form, top: e.target.checked })} />
                    Pokaż na początku listy
                  </label>
                </>
              )}
              <p className="text-xs text-ink-soft">Gdy podasz cenę, przy produkcie pojawi się przycisk „dodaj do koszyka”.</p>
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" disabled={busy} onClick={() => setForm(null)} className={cn(btn, "border border-cocoa/40 hover:bg-sand")}>Anuluj</button>
              <button disabled={busy} className={cn(btn, "bg-espresso px-7 text-cream hover:bg-cocoa disabled:opacity-50")}>{busy ? "Zapisywanie…" : "Zapisz"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
