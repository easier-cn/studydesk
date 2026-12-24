// 本地预览服务器：node tools/dev-server.mjs [目录] [端口]
// 默认目录 app/pc/web，端口 8787。
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { ROOT } from "./content-lib.mjs";

const rootRel = process.argv[2] || "app/pc/web";
const port = Number(process.argv[3] || 8787);
const root = path.resolve(ROOT, rootRel);
if (!fs.existsSync(root)) {
  console.error(`目录不存在：${root}`);
  process.exit(1);
}
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    let rel = decodeURIComponent(url.pathname);
    if (rel === "/") rel = "/index.html";
    const abs = path.resolve(root, `.${rel}`);
    if (!abs.startsWith(root + path.sep)) {
      res.writeHead(403);
      res.end("forbidden");
      return;
    }
    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(abs).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    fs.createReadStream(abs).pipe(res);
  } catch (error) {
    res.writeHead(500);
    res.end(String(error.message));
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`http://127.0.0.1:${port}/  ->  ${root}`);
});
