// Serves out/ the way Cloudflare Pages does: directory URLs resolve to their
// index.html and an unknown path gets the exported 404 page.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { createGzip } from "node:zlib";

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
  // There is no shop here. Answer its calls briefly instead of with the 404 page,
  // which would add its full weight to every measurement.
  if (pathname.startsWith("/wp/")) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end("{}");
    return;
  }
  const file = resolveFile(pathname);
  const type = TYPES[extname(file ?? ".html")] ?? "application/octet-stream";
  // Cloudflare compresses text, so sizes measured here should reflect that too.
  const compress = /^(text|application\/(json|xml|manifest))/.test(type);
  res.writeHead(file ? 200 : 404, { "content-type": type, ...(compress ? { "content-encoding": "gzip" } : {}) });
  const stream = createReadStream(file ?? join(ROOT, "404.html"));
  (compress ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(PORT, "127.0.0.1");
