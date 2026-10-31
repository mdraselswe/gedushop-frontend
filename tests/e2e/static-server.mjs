// Serves out/ the way Cloudflare Pages does: directory URLs resolve to their
// index.html and an unknown path gets the exported 404 page.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const ROOT = resolve("out");
const PORT = Number(process.argv[2] ?? 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

function resolveFile(pathname) {
  const file = normalize(join(ROOT, decodeURIComponent(pathname)));
  if (!file.startsWith(ROOT)) return null;
  if (existsSync(file) && statSync(file).isFile()) return file;
  const index = join(file, "index.html");
  return existsSync(index) ? index : null;
}

createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const file = resolveFile(pathname);
  res.writeHead(file ? 200 : 404, {
    "content-type": TYPES[extname(file ?? ".html")] ?? "application/octet-stream",
  });
  createReadStream(file ?? join(ROOT, "404.html")).pipe(res);
}).listen(PORT, "127.0.0.1");
