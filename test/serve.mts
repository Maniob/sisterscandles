import http from "node:http";
import { readFileSync } from "node:fs";
import { handle, type Store } from "../netlify/lib/handler.mts";
const mem = new Map<string, any>();
const store: Store = {
  async getText(k) { return mem.get("t:" + k) ?? null; },
  async setText(k, v) { mem.set("t:" + k, v); },
  async getBinary(k) { return mem.get("b:" + k) ?? null; },
  async setBinary(k, data, type) { mem.set("b:" + k, { data, type }); },
};
http.createServer(async (req, res) => {
  const chunks: Buffer[] = []; for await (const c of req) chunks.push(c as Buffer);
  if (req.url!.startsWith("/api/")) {
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const r = await handle(new Request("http://localhost:8899" + req.url, { method: req.method, headers: req.headers as any, body: req.method === "GET" || req.method === "HEAD" ? undefined : body }), store, { ADMIN_PASSWORD: "test123" });
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer()));
  } else { res.writeHead(200, { "content-type": "text/html" }); res.end(readFileSync("dist/index.html")); }
}).listen(8899);
