import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const ROOT = process.cwd();
const DIST_DIR = join(ROOT, "dist");

const BUDGETS = {
  indexHtmlGzip: 25600, // 25 KB
  subpageHtmlGzip: 28672, // 28 KB
  totalJsGzip: 10240, // 10 KB
};

const REQUIRED_ASSETS = [
  "llms.txt",
  "robots.txt",
  "sitemap.xml",
  "og-image.png",
  ".nojekyll",
];

const FORBIDDEN_PATTERNS = [
  { label: "https://fonts.googleapis.com", regex: /https:\/\/fonts\.googleapis\.com/i },
  { label: "https://fonts.gstatic.com", regex: /https:\/\/fonts\.gstatic\.com/i },
  { label: "cdn.jsdelivr.net", regex: /cdn\.jsdelivr\.net/i },
  { label: "unpkg.com", regex: /unpkg\.com/i },
  { label: '<script src="http', regex: /<script\b[^>]*\bsrc\s*=\s*["']http/i },
];

/** @typedef {{ status: "PASS" | "FAIL" | "SKIP", check: string, detail: string }} CheckResult */

/** @type {CheckResult[]} */
const results = [];

function record(status, check, detail) {
  results.push({ status, check, detail });
}

function gzipSize(filePath) {
  const buf = readFileSync(filePath);
  return { raw: buf.length, gzip: gzipSync(buf, { level: 9 }).length };
}

function fmtBytes(bytes) {
  return `${bytes.toLocaleString("en-US")} B`;
}

function walkHtmlFiles(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(fullPath, acc);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      acc.push(fullPath);
    }
  }
  return acc;
}

// 1. dist/index.html exists & gzip <= 25,600 B
const indexPath = join(DIST_DIR, "index.html");
if (!existsSync(indexPath)) {
  record("FAIL", "dist/index.html", "missing (run `bun run build` first)");
} else {
  const { raw, gzip } = gzipSize(indexPath);
  const ok = gzip <= BUDGETS.indexHtmlGzip;
  record(
    ok ? "PASS" : "FAIL",
    "dist/index.html (gzip)",
    `${fmtBytes(gzip)} / ${fmtBytes(BUDGETS.indexHtmlGzip)} (raw ${fmtBytes(raw)})`,
  );
}

// 2. dist/spec/index.html & dist/changelog/index.html (if built) gzip <= 28,672 B
for (const subpage of ["spec/index.html", "changelog/index.html"]) {
  const fullPath = join(DIST_DIR, subpage);
  const label = `dist/${subpage} (gzip)`;
  if (!existsSync(fullPath)) {
    record("SKIP", label, "not built");
  } else {
    const { raw, gzip } = gzipSize(fullPath);
    const ok = gzip <= BUDGETS.subpageHtmlGzip;
    record(
      ok ? "PASS" : "FAIL",
      label,
      `${fmtBytes(gzip)} / ${fmtBytes(BUDGETS.subpageHtmlGzip)} (raw ${fmtBytes(raw)})`,
    );
  }
}

// 3. Total JS in dist/_astro/*.js gzip <= 10,240 B
const astroDir = join(DIST_DIR, "_astro");
let jsCount = 0;
let jsRawTotal = 0;
let jsGzipTotal = 0;

if (existsSync(astroDir)) {
  for (const entry of readdirSync(astroDir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".js")) {
      const { raw, gzip } = gzipSize(join(astroDir, entry.name));
      jsCount += 1;
      jsRawTotal += raw;
      jsGzipTotal += gzip;
    }
  }
}

record(
  jsGzipTotal <= BUDGETS.totalJsGzip ? "PASS" : "FAIL",
  "dist/_astro/*.js total (gzip)",
  `${fmtBytes(jsGzipTotal)} / ${fmtBytes(BUDGETS.totalJsGzip)} (${jsCount} file${jsCount === 1 ? "" : "s"}, raw ${fmtBytes(jsRawTotal)})`,
);

// 4. Zero external runtime asset URLs across all dist/**/*.html
const htmlFiles = walkHtmlFiles(DIST_DIR);
const violations = [];

for (const filePath of htmlFiles) {
  const html = readFileSync(filePath, "utf8");
  const rel = relative(ROOT, filePath);
  for (const { label, regex } of FORBIDDEN_PATTERNS) {
    if (regex.test(html)) {
      violations.push(`${rel} -> ${label}`);
    }
  }
}

if (htmlFiles.length === 0) {
  record("FAIL", "Zero external asset URLs", "no HTML files found in dist/");
} else if (violations.length > 0) {
  record("FAIL", "Zero external asset URLs", `found: ${violations.join("; ")}`);
} else {
  record(
    "PASS",
    "Zero external asset URLs",
    `0 matches across ${htmlFiles.length} HTML file${htmlFiles.length === 1 ? "" : "s"}`,
  );
}

// 5. Required SEO & LLM assets present
for (const asset of REQUIRED_ASSETS) {
  const fullPath = join(DIST_DIR, asset);
  const label = `dist/${asset}`;
  if (!existsSync(fullPath) || !statSync(fullPath).isFile()) {
    record("FAIL", label, "missing");
  } else {
    const size = statSync(fullPath).size;
    record("PASS", label, `${fmtBytes(size)}`);
  }
}

// 6. Valid JSON-LD in dist/index.html with @type === "SoftwareApplication"
if (!existsSync(indexPath)) {
  record("FAIL", "JSON-LD (SoftwareApplication)", "dist/index.html missing");
} else {
  const html = readFileSync(indexPath, "utf8");
  const scriptRegex =
    /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  const blocks = [...html.matchAll(scriptRegex)];

  if (blocks.length === 0) {
    record("FAIL", "JSON-LD (SoftwareApplication)", "no <script type=\"application/ld+json\"> found");
  } else {
    let hasSoftwareApp = false;
    let parseError = null;

    for (const match of blocks) {
      const rawJson = match[1].trim();
      try {
        const parsed = JSON.parse(rawJson);
        const items = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.["@graph"])
            ? parsed["@graph"]
            : [parsed];
        if (items.some((item) => item && item["@type"] === "SoftwareApplication")) {
          hasSoftwareApp = true;
        }
      } catch (err) {
        parseError = err instanceof Error ? err.message : String(err);
        break;
      }
    }

    if (parseError) {
      record("FAIL", "JSON-LD (SoftwareApplication)", `invalid JSON: ${parseError}`);
    } else if (!hasSoftwareApp) {
      record(
        "FAIL",
        "JSON-LD (SoftwareApplication)",
        `parsed ${blocks.length} block(s), none with @type === "SoftwareApplication"`,
      );
    } else {
      record(
        "PASS",
        "JSON-LD (SoftwareApplication)",
        `valid (${blocks.length} block${blocks.length === 1 ? "" : "s"}, @type === "SoftwareApplication")`,
      );
    }
  }
}

// 7. Valid design/tokens.json
const tokensPath = join(ROOT, "design", "tokens.json");
if (!existsSync(tokensPath)) {
  record("FAIL", "design/tokens.json", "missing");
} else {
  try {
    const raw = readFileSync(tokensPath, "utf8");
    const parsed = JSON.parse(raw);
    const keyCount =
      parsed && typeof parsed === "object" ? Object.keys(parsed).length : 0;
    record(
      "PASS",
      "design/tokens.json",
      `valid JSON (${fmtBytes(Buffer.byteLength(raw, "utf8"))}, ${keyCount} top-level keys)`,
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    record("FAIL", "design/tokens.json", `invalid JSON: ${message}`);
  }
}

// Print crisp pass/fail table
const checkWidth = Math.max(5, ...results.map((r) => r.check.length));
const detailWidth = Math.max(6, ...results.map((r) => r.detail.length));
const hr = `+-${"-".repeat(6)}-+-${"-".repeat(checkWidth)}-+-${"-".repeat(detailWidth)}-+`;

console.log("\nMalaka Web — Quality & Performance Budget Gate");
console.log(hr);
console.log(
  `| ${"STATUS".padEnd(6)} | ${"CHECK".padEnd(checkWidth)} | ${"DETAIL".padEnd(detailWidth)} |`,
);
console.log(hr);
for (const r of results) {
  console.log(
    `| ${r.status.padEnd(6)} | ${r.check.padEnd(checkWidth)} | ${r.detail.padEnd(detailWidth)} |`,
  );
}
console.log(hr);

const failures = results.filter((r) => r.status === "FAIL");
const passes = results.filter((r) => r.status === "PASS");
const skips = results.filter((r) => r.status === "SKIP");

console.log(
  `Summary: ${passes.length} passed, ${failures.length} failed, ${skips.length} skipped.\n`,
);

process.exit(failures.length > 0 ? 1 : 0);
