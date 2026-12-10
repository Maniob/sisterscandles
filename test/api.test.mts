import assert from "node:assert/strict";
import { handle, type Store } from "../netlify/lib/handler.mts";

const mem = new Map<string, any>();
const store: Store = {
  async getText(k) { return mem.get("t:" + k) ?? null; },
  async setText(k, v) { mem.set("t:" + k, v); },
  async getBinary(k) { return mem.get("b:" + k) ?? null; },
  async setBinary(k, data, type) { mem.set("b:" + k, { data, type }); },
};
const env = { ADMIN_PASSWORD: "tajne-haslo" };
const call = (path: string, init: RequestInit = {}) => handle(new Request("http://x" + path, init), store, env);

// publiczny katalog domyślnie pusty
let r = await call("/api/catalog"); assert.equal(r.status, 200); assert.deepEqual(await r.json(), { added: [], overrides: {} });

// zapis bez tokenu odrzucony
r = await call("/api/catalog", { method: "PUT", body: "{}" }); assert.equal(r.status, 401);

// złe hasło
r = await call("/api/login", { method: "POST", body: JSON.stringify({ password: "zle" }) }); assert.equal(r.status, 401);

// dobre hasło
r = await call("/api/login", { method: "POST", body: JSON.stringify({ password: "tajne-haslo" }) }); assert.equal(r.status, 200);
const { token } = await r.json() as any; assert.ok(token);
const auth = { authorization: "Bearer " + token };

// sfałszowany token
r = await call("/api/catalog", { method: "PUT", headers: { authorization: "Bearer " + token.slice(0, -2) + "xx" }, body: "{}" }); assert.equal(r.status, 401);

// upload
const png = new Uint8Array([137,80,78,71,13,10,26,10,1,2,3]);
r = await call("/api/upload", { method: "POST", headers: { ...auth, "content-type": "image/png" }, body: png }); assert.equal(r.status, 200);
const { url } = await r.json() as any; assert.match(url, /^\/api\/image\/[a-f0-9]{24}$/);
r = await call("/api/upload", { method: "POST", headers: { ...auth, "content-type": "text/html" }, body: "<script>" }); assert.equal(r.status, 415);
r = await call("/api/upload", { method: "POST", headers: { "content-type": "image/png" }, body: png }); assert.equal(r.status, 401);
r = await call(url); assert.equal(r.status, 200); assert.equal(r.headers.get("content-type"), "image/png");

// zapis katalogu + sanityzacja
r = await call("/api/catalog", { method: "PUT", headers: auth, body: JSON.stringify({
  added: [
    { id: "n-1", name: "Nowa świeca", desc: "Opis", price: 33, group: "glass", img: url, evil: "x" },
    { id: "n-2", name: "Zła grupa", group: "hack" },
    { id: "n-3", name: "Zewn. obraz", group: "minis", img: "https://evil.example/x.png", priceLabel: "Wycena" },
  ],
  overrides: { aniolek: { hidden: true, price: "abc" }, "box-duzy": { price: 90, img: "javascript:alert(1)" } },
}) });
assert.equal(r.status, 200);
r = await call("/api/catalog"); const cat = await r.json() as any;
assert.equal(cat.added.length, 2);
assert.equal(cat.added[0].evil, undefined);
assert.equal(cat.added[1].img, "");
assert.deepEqual(cat.overrides, { aniolek: { hidden: true }, "box-duzy": { price: 90 } });

// brak hasła w env
r = await handle(new Request("http://x/api/login", { method: "POST", body: "{}" }), store, {}); assert.equal(r.status, 503);
console.log("API: wszystkie testy OK");
