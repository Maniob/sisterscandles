import { getStore } from "@netlify/blobs";
import { handle, type Store } from "../lib/handler.mts";

export const config = { path: "/api/*" };

function blobStore(): Store {
  const catalog = getStore("sc-catalog");
  const images = getStore("sc-images");
  return {
    async getText(key) {
      return (await catalog.get(key, { type: "text" })) ?? null;
    },
    async setText(key, value) {
      await catalog.set(key, value);
    },
    async getBinary(key) {
      const r = await images.getWithMetadata(key, { type: "arrayBuffer" });
      if (!r) return null;
      return { data: r.data as ArrayBuffer, type: String((r.metadata as any)?.type ?? "image/jpeg") };
    },
    async setBinary(key, data, type) {
      await images.set(key, data, { metadata: { type } });
    },
  };
}

export default async (req: Request) => {
  return handle(req, blobStore(), { ADMIN_PASSWORD: Netlify.env.get("ADMIN_PASSWORD") });
};
