// Serves build/client the way the host does: compressed, with 404.html for unknown addresses.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve("build/client");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".json": "application/json",
};

async function find(pathname) {
  const path = resolve(root, `.${pathname}`);
  if (path !== root && !path.startsWith(root + sep)) return null;
  for (const file of extname(path) ? [path] : [`${path}/index.html`]) {
    try {
      return { file, body: await readFile(file) };
    } catch {
      // Not there. The caller answers with 404.html.
    }
  }
  return null;
}

createServer(async (request, response) => {
  let pathname = "/404";
  try {
    pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
  } catch {
    // A malformed address is answered like an unknown one.
  }
  if (pathname === "/api/visits") {
    // The host runs api/visits.mjs here. Without its database, this is what it answers.
    response.writeHead(200, { "content-type": "application/json" });
    response.end('{"visits":null}');
    return;
  }
  const found = await find(pathname);
  const file = found?.file ?? "404.html";
  const body = found?.body ?? (await readFile(`${root}/404.html`));
  const isText = [".html", ".js", ".css", ".svg", ".txt", ".json"].includes(extname(file));
  response.writeHead(found ? 200 : 404, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
    "cache-control": pathname.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache",
    ...(isText && { "content-encoding": "gzip" }),
  });
  response.end(isText ? gzipSync(body) : body);
}).listen(port, () => console.log(`http://localhost:${port}`));
