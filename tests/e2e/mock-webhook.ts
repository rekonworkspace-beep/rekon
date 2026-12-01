// A tiny stand in for the Make webhook. Records every POST and can be told to fail.
import http from "node:http";

export const received: Record<string, unknown>[] = [];
let failing = false;

export default async function setup() {
  let resolve!: () => void, reject!: (e: Error) => void;
  const ready = new Promise<void>((a, b) => { resolve = a; reject = b; });
  const server = http.createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const url = req.url ?? "";
      if (url === "/__fail") { failing = true; res.end("ok"); return; }
      if (url === "/__ok") { failing = false; res.end("ok"); return; }
      if (url === "/__reset") { received.length = 0; res.end("ok"); return; }
      if (url === "/__received") { res.setHeader("content-type", "application/json"); res.end(JSON.stringify(received)); return; }
      if (url === "/hook" && req.method === "POST") {
        if (failing) { res.statusCode = 500; res.end("fail"); return; }
        received.push(JSON.parse(Buffer.concat(chunks).toString() || "{}"));
        res.end("ok");
        return;
      }
      res.statusCode = 404; res.end();
    });
    server.listen(4010, "127.0.0.1", () => resolve());
    server.on("error", reject);
  });
  await ready;
  return async () => { server.close(); };
}
