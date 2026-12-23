// Adds a Content Security Policy to every built page and makes 404.html.
import { createHash } from "node:crypto";
import { glob, readFile, writeFile } from "node:fs/promises";

const root = "build/client";
const inlineScript = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g;
const anyScript = /<script[^>]*>[\s\S]*?<\/script>/g;

function withPolicy(html) {
  const hashes = [...html.matchAll(inlineScript)].map(
    ([, code]) => `'sha256-${createHash("sha256").update(code).digest("base64")}'`,
  );
  const policy = [
    "default-src 'none'",
    `script-src 'self' ${[...new Set(hashes)].join(" ")}`,
    "style-src 'self'",
    "font-src 'self'",
    "img-src 'self' data:",
    "media-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
  const tag = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`;
  if (!html.includes("<head>")) throw new Error("A built page has no <head>");
  return html.replace("<head>", () => `<head>${tag}`);
}

// The host serves 404.html at any unknown address, where React Router would look
// for another page. It keeps only the theme script and works as plain HTML.
const notFound = (await readFile(`${root}/404/index.html`, "utf8"))
  .replace(anyScript, (script) => (script.includes('getItem("theme")') ? script : ""))
  .replace(/<link rel="modulepreload"[^>]*>/g, "");
await writeFile(`${root}/404.html`, notFound);

let count = 0;
for await (const file of glob(`${root}/**/*.html`)) {
  await writeFile(file, withPolicy(await readFile(file, "utf8")));
  count += 1;
}
console.log(`Added a content security policy to ${count} pages`);
