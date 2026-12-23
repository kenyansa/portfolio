// Fails when a built page is heavier than its budget. Sizes are gzipped, in KB.
import { readdir, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

const root = "build/client";
const budgets = { script: 130, page: 400, demo: 25 };
const gzipped = async (path) => gzipSync(await readFile(`${root}${path}`)).length / 1024;
const sum = (values) => values.reduce((total, value) => total + value, 0);
let failed = false;

function report(name, size, budget) {
  const over = size > budget;
  failed ||= over;
  console.log(`${over ? "OVER" : "ok  "} ${name}: ${size.toFixed(1)} of ${budget} KB`);
}

for (const page of ["/", "/work/uplifta", "/cv"]) {
  const html = await readFile(`${root}${page}/index.html`, "utf8");
  const assets = [...new Set(html.match(/\/assets\/[\w.-]+\.(?:js|css|woff2)/g))];
  const scripts = assets.filter((asset) => asset.endsWith(".js"));
  if (scripts.length === 0) throw new Error(`${page} loads no scripts, so the check is broken`);
  const script = sum(await Promise.all(scripts.map(gzipped)));
  const rest = sum(await Promise.all(assets.filter((a) => !a.endsWith(".js")).map(gzipped)));
  report(`${page} JavaScript`, script, budgets.script);
  report(`${page} in all, before images`, script + rest + gzipSync(html).length / 1024, budgets.page);
}

const demo = (await readdir(`${root}/assets`)).filter((name) => /^demo-(?!section).*\.js$/.test(name));
if (demo.length !== 1) throw new Error(`Expected one demo file, found ${demo.length}`);
report("Demo JavaScript", await gzipped(`/assets/${demo[0]}`), budgets.demo);

process.exitCode = failed ? 1 : 0;
