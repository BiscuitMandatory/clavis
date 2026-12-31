// Site verification (development only; not deployed).
//   node site/verify.mjs          check everything, exit 1 on any problem
//   node site/verify.mjs --sync   first copy benchmarks/latest_results.json into the site and app.js
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";

const here = dirname(fileURLToPath(import.meta.url));
const pub = join(here, "public");
const sourcePath = resolve(here, "..", "benchmarks", "latest_results.json");
const copyPath = join(pub, "benchmarks", "latest_results.json");
const appPath = join(pub, "app.js");
const BENCH_BLOCK = /(\/\/ bench:start[^\r\n]*\r?\n)const BENCH = [^\r\n]*;\r?\n(\/\/ bench:end)/;

const problems = [];
const fail = (message) => problems.push(message);
const sourceText = readFileSync(sourcePath, "utf8").replace(/\r\n/g, "\n");
const bench = JSON.parse(sourceText);

const formats = {
  int: (value) => Math.round(value).toLocaleString("en-US"),
  num: (value) => value.toLocaleString("en-US"),
  pct: (value) => `${value}%`,
  ms: (value) => `${value} ms`,
};
const pick = (path) => path.split(".").reduce((node, key) => (node == null ? undefined : node[key]), bench);

if (process.argv.includes("--sync")) {
  mkdirSync(dirname(copyPath), { recursive: true });
  writeFileSync(copyPath, sourceText, "utf8");
  const appSrc = readFileSync(appPath, "utf8").replace(/\r\n/g, "\n");
  if (!BENCH_BLOCK.test(appSrc)) throw new Error("bench markers not found in app.js");
  writeFileSync(
    appPath,
    appSrc.replace(BENCH_BLOCK, (_, start, end) => `${start}const BENCH = ${JSON.stringify(bench)};\n${end}`),
    "utf8",
  );
  const htmlPages = readdirSync(pub).filter((name) => name.endsWith(".html"));
  for (const name of htmlPages) {
    const filePath = join(pub, name);
    const orig = readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");
    const updated = orig.replace(
      /(<\w+[^>]*\sdata-bench="([^"]+)"(?:\sdata-fmt="([^"]+)")?[^>]*>)([^<]*)(<)/g,
      (match, open, path, fmt, _shown, close) => {
        const value = pick(path);
        if (typeof value !== "number") return match;
        return `${open}${formats[fmt || "num"](value)}${close}`;
      },
    );
    if (updated !== orig) writeFileSync(filePath, updated, "utf8");
  }
  console.log("synced benchmark data into app.js, public/benchmarks/, and public/*.html");
}

// 1. Benchmark data in the site is exactly the measured file.
const app = readFileSync(appPath, "utf8");
const embedded = app.match(/\r?\nconst BENCH = ([^\r\n]*);\r?\n\/\/ bench:end/);
if (!embedded) fail("app.js: BENCH block missing");
else if (!isDeepStrictEqual(JSON.parse(embedded[1]), bench)) fail("app.js: BENCH differs from benchmarks/latest_results.json");
if (!existsSync(copyPath) || readFileSync(copyPath, "utf8").replace(/\r\n/g, "\n") !== sourceText) fail("public/benchmarks/latest_results.json is not an exact copy");

// 2. HTML: static figures, links, ids, ARIA references, CSP-safe markup, no private data.
const pages = readdirSync(pub).filter((name) => name.endsWith(".html"));
const html = Object.fromEntries(pages.map((name) => [name, readFileSync(join(pub, name), "utf8")]));
const idsOf = (text) => [...text.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
let figures = 0;
let links = 0;

for (const [name, text] of Object.entries(html)) {
  const ids = idsOf(text);
  const idSet = new Set(ids);
  for (const id of idSet) if (ids.filter((item) => item === id).length > 1) fail(`${name}: duplicate id "${id}"`);

  for (const match of text.matchAll(/<(\w+)[^>]*\sdata-bench="([^"]+)"(?:\sdata-fmt="([^"]+)")?[^>]*>([^<]*)</g)) {
    const [, , path, fmt = "num", shown] = match;
    const value = pick(path);
    figures += 1;
    if (typeof value !== "number") fail(`${name}: data-bench "${path}" is not a number in the results`);
    else if (formats[fmt](value) !== shown.trim()) fail(`${name}: "${path}" shows "${shown.trim()}", measured ${formats[fmt](value)}`);
  }

  for (const match of text.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const target = match[1];
    if (/^(https:|mailto:|data:)/.test(target)) {
      if (target.startsWith("mailto:")) fail(`${name}: mailto link ${target}`);
      continue;
    }
    if (target.startsWith("http:")) fail(`${name}: insecure link ${target}`);
    links += 1;
    const [file, hash] = target.split("#");
    const targetName = file === "" ? name : file;
    if (!existsSync(join(pub, targetName))) {
      fail(`${name}: missing file ${target}`);
      continue;
    }
    if (hash) {
      const targetIds = new Set(idsOf(html[targetName] ?? ""));
      if (!targetIds.has(hash)) fail(`${name}: missing anchor ${target}`);
    }
  }

  for (const attribute of ["aria-controls", "aria-labelledby", "aria-describedby", "data-copy", "for"]) {
    for (const match of text.matchAll(new RegExp(`\\s${attribute}="([^"]+)"`, "g"))) {
      for (const id of match[1].split(/\s+/)) if (!idSet.has(id)) fail(`${name}: ${attribute} points to missing id "${id}"`);
    }
  }

  if (/\sstyle="/.test(text)) fail(`${name}: inline style attribute (blocked by the CSP)`);
  if (/\son[a-z]+="/.test(text)) fail(`${name}: inline event handler (blocked by the CSP)`);
  if (/<script(?![^>]*\ssrc=)(?![^>]*application\/ld\+json)[^>]*>/.test(text)) fail(`${name}: inline script (blocked by the CSP)`);
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}/.test(text)) fail(`${name}: contains an email address`);
  if (!/<link rel="canonical" href="https:\/\/biscuitmandatory\.github\.io\/clavis\//.test(text)) fail(`${name}: canonical link missing`);
  if (/clavis-mcp\.pages\.dev/i.test(text)) fail(`${name}: contains dead clavis-mcp.pages.dev link`);
  if (/gemini_desktop|Gemini\.exe|clavis gemini|polar\.sh|clavis activate|clavis billing-serve|CLOUD_RELAY|_worker\.js|\$15\/mo|\$49\/mo/i.test(text)) {
    fail(`${name}: contains retired or paid-checkout reference`);
  }
  for (const block of text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const parsed = JSON.parse(block[1]);
      if ("offers" in parsed) fail(`${name}: JSON-LD must not include paid/commercial offers`);
    } catch (error) {
      fail(`${name}: invalid JSON-LD (${error.message})`);
    }
  }
}

// 3. Required deploy files (static GitHub Pages; no Cloudflare _worker.js).
if (existsSync(join(pub, "_worker.js"))) fail("legacy _worker.js must be removed for static GitHub Pages");
for (const file of ["_headers", "robots.txt", "sitemap.xml", "styles.css", "app.js", "theme-init.js", "logo.svg", "favicon.svg", "og-card.svg", "clavis-icon.jpg"]) {
  if (!existsSync(join(pub, file))) fail(`missing ${file}`);
}
const robotsTxt = readFileSync(join(pub, "robots.txt"), "utf8");
if (/clavis-mcp\.pages\.dev/.test(robotsTxt) || !robotsTxt.includes("https://biscuitmandatory.github.io/clavis/sitemap.xml")) {
  fail("robots.txt must reference https://biscuitmandatory.github.io/clavis/sitemap.xml");
}
const sitemapXml = readFileSync(join(pub, "sitemap.xml"), "utf8");
if (/clavis-mcp\.pages\.dev/.test(sitemapXml) || !sitemapXml.includes("https://biscuitmandatory.github.io/clavis/")) {
  fail("sitemap.xml must reference https://biscuitmandatory.github.io/clavis/");
}
const headers = readFileSync(join(pub, "_headers"), "utf8");
for (const header of ["Content-Security-Policy", "X-Frame-Options: DENY", "X-Content-Type-Options: nosniff", "Referrer-Policy: no-referrer", "Permissions-Policy", "Strict-Transport-Security"]) {
  if (!headers.includes(header)) fail(`_headers: ${header} missing`);
}

if (problems.length) {
  console.error(problems.map((item) => `FAIL ${item}`).join("\n"));
  process.exit(1);
}
console.log(`OK ${pages.length} pages, ${figures} benchmark figures match the measured results, ${links} internal links resolve`);
