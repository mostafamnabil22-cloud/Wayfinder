// دالة Netlify: GET يقرأ الخريطة، POST (بكلمة سر) يحفظها في Netlify Blobs
import { getStore } from "@netlify/blobs";

const json = (body, status = 200) =>
  new Response(body, { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export default async (req) => {
  const store = getStore("wayfinder");

  if (req.method === "GET") {
    const data = await store.get("map");
    return data ? json(data) : json('{"error":"no map"}', 404);
  }

  if (req.method === "POST") {
    const token = process.env.ADMIN_TOKEN;
    if (!token || req.headers.get("x-admin-token") !== token) return json("{}", 401);
    try {
      const text = await req.text();
      const j = JSON.parse(text);
      if (!Array.isArray(j.nodes) || !Array.isArray(j.edges)) throw new Error("bad");
      await store.set("map", text);
      return json('{"ok":true}');
    } catch (e) {
      return json('{"error":"bad data"}', 400);
    }
  }
  return json("{}", 405);
};
