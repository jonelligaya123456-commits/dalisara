import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";

const root = process.cwd();
const stagedOnly = process.argv.includes("--staged");
const gitArgs = stagedOnly
  ? ["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"]
  : ["ls-files", "--cached", "--others", "--exclude-standard", "-z"];
const output = execFileSync("git", gitArgs);
const files = output.toString("utf8").split("\0").filter(Boolean).sort();
const issues = [];

if (files.length === 0) issues.push("public inventory is empty");

const textNames = new Set([".gitignore", ".npmrc", "pnpm-lock.yaml", "pnpm-workspace.yaml"]);
const textExtensions = new Set([".css", ".js", ".json", ".md", ".mjs", ".ts", ".tsx", ".txt", ".yaml", ".yml"]);
const localPathFragments = ["/" + "Users/", "C:" + "\\Users\\", "file" + "://"];
const secretPatterns = [
  ["private key", new RegExp("-{5}BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-{5}")],
  ["AWS access key", /AKIA[0-9A-Z]{16}/],
  ["Google API key", /AIza[0-9A-Za-z_-]{35}/],
  ["GitHub token", /(?:gh[pousr]_[A-Za-z0-9_]{20,}|github_pat_[A-Za-z0-9_]{20,})/],
  ["OpenAI-style secret key", /sk-[A-Za-z0-9_-]{20,}/],
  ["npm authentication token", /npm_[A-Za-z0-9]{20,}/],
];
const emailPattern = /\b[A-Z0-9._%+-]+@([A-Z0-9.-]+\.[A-Z]{2,})\b/gi;
const allowedSyntheticDomains = new Set(["example.com", "example.net", "example.org", "example.test", "example.invalid"]);

let totalBytes = 0;
const sizes = [];
for (const file of files) {
  const absolute = resolve(root, file);
  if (!existsSync(absolute)) {
    issues.push(`${file}: inventory entry does not exist`);
    continue;
  }
  const size = statSync(absolute).size;
  totalBytes += size;
  sizes.push({ file, size });

  const base = file.split("/").at(-1) ?? file;
  const isText = textNames.has(base) || textExtensions.has(extname(file).toLowerCase());
  if (!isText || size > 5_000_000) continue;
  const text = readFileSync(absolute, "utf8");
  for (const fragment of localPathFragments) {
    if (text.includes(fragment)) issues.push(`${file}: local absolute path or file URI`);
  }
  for (const [label, pattern] of secretPatterns) {
    if (pattern.test(text)) issues.push(`${file}: possible ${label}`);
  }
  for (const match of text.matchAll(emailPattern)) {
    const domain = match[1].toLowerCase();
    if (!allowedSyntheticDomains.has(domain)) issues.push(`${file}: non-synthetic email address requires review`);
  }
  if (/^\.env(?:\.|$)/.test(base) && base !== ".env.example") issues.push(`${file}: environment file would be public`);
  if (base === ".npmrc" && /(?:_authToken|_password|username)\s*=/.test(text)) issues.push(`${file}: npm authentication material`);
}

function hasExactCase(absolutePath) {
  const relativePath = relative(root, absolutePath);
  if (relativePath.startsWith("..") || relativePath === "") return relativePath === "";
  let current = root;
  for (const segment of relativePath.split(sep)) {
    const entries = readdirSync(current);
    if (!entries.includes(segment)) return false;
    current = join(current, segment);
  }
  return true;
}

function resolveImport(fromFile, specifier) {
  if (!(specifier.startsWith("./") || specifier.startsWith("../") || specifier.startsWith("@/"))) return null;
  const base = specifier.startsWith("@/")
    ? resolve(root, specifier.slice(2))
    : resolve(root, dirname(fromFile), specifier);
  const candidates = extname(base)
    ? [base]
    : [base, ...[".ts", ".tsx", ".js", ".mjs", ".json", ".css"].map((extension) => `${base}${extension}`),
      ...[".ts", ".tsx", ".js", ".mjs"].map((extension) => join(base, `index${extension}`))];
  return candidates.find((candidate) => existsSync(candidate)) ?? null;
}

const sourceFiles = files.filter((file) => /\.(?:js|mjs|ts|tsx)$/.test(file));
const importPattern = /(?:from\s+|import\s*(?:\(\s*)?)["']([^"']+)["']/g;
for (const file of sourceFiles) {
  const absolute = resolve(root, file);
  const text = readFileSync(absolute, "utf8");
  for (const match of text.matchAll(importPattern)) {
    const resolved = resolveImport(file, match[1]);
    if (!resolved) {
      if (match[1].startsWith("./") || match[1].startsWith("../") || match[1].startsWith("@/")) {
        issues.push(`${file}: unresolved local import ${match[1]}`);
      }
    } else if (!hasExactCase(resolved)) {
      issues.push(`${file}: case-sensitive import mismatch ${match[1]}`);
    }
  }
}

const provenancePath = resolve(root, "docs/ASSET_PROVENANCE.md");
const provenance = readFileSync(provenancePath, "utf8");
const recordedAssets = new Map();
for (const match of provenance.matchAll(/- Project file: `([^`]+)`[\s\S]*?- SHA-256: `([a-f0-9]{64})`/g)) {
  recordedAssets.set(match[1], match[2]);
}
const publicImages = files.filter((file) => file.startsWith("public/images/") && file.endsWith(".png"));
for (const file of publicImages) {
  const expected = recordedAssets.get(file);
  if (!expected) {
    issues.push(`${file}: missing public provenance/hash record`);
    continue;
  }
  const actual = createHash("sha256").update(readFileSync(resolve(root, file))).digest("hex");
  if (actual !== expected) issues.push(`${file}: provenance hash mismatch`);
}
if (!files.includes("app/fonts/manrope-latin.woff2") || !files.includes("licenses/fonts/MANROPE-OFL.txt")) {
  issues.push("Manrope font or required OFL notice is missing from the public inventory");
}
if (!files.includes("app/fonts/newsreader-latin.woff2") || !files.includes("licenses/fonts/NEWSREADER-OFL.txt")) {
  issues.push("Newsreader font or required OFL notice is missing from the public inventory");
}

const readme = readFileSync(resolve(root, "README.md"), "utf8");
const requiredReadmeFacts = [
  "fictional premium-resort portfolio project",
  "2.5374908 s",
  "Authentic physical-device testing",
  "screen-reader testing were not performed",
  "WebPageTest is deferred",
  "Field data is unavailable",
  "Public deployment and production validation are not authorized",
  "No root software license has been selected",
];
for (const fact of requiredReadmeFacts) {
  if (!readme.includes(fact)) issues.push(`README.md: missing required public claim boundary: ${fact}`);
}
if (/\bopen[ -]source\b/i.test(readme)) issues.push("README.md: must not describe the repository as open source");
if (/WCAG 2\.2 AA (?:certified|certification|conformant|conformance)/i.test(readme)) {
  issues.push("README.md: unsupported WCAG certification/conformance claim");
}

const workflows = files.filter((file) => file.startsWith(".github/workflows/") && /\.ya?ml$/.test(file));
const above25 = sizes.filter(({ size }) => size > 25 * 1024 * 1024);
const above50 = sizes.filter(({ size }) => size > 50 * 1024 * 1024);
const atLeast100 = sizes.filter(({ size }) => size >= 100 * 1024 * 1024);
const largest = [...sizes].sort((a, b) => b.size - a.size).slice(0, 5);

if (issues.length) {
  console.error(`Public baseline audit FAIL (${issues.length} issue${issues.length === 1 ? "" : "s"}):`);
  console.error(issues.map((issue) => `- ${issue}`).join("\n"));
  process.exit(1);
}

console.log(`Public baseline audit PASS (${stagedOnly ? "staged" : "proposed"} inventory).`);
console.log(`Files: ${files.length}`);
console.log(`Total bytes: ${totalBytes}`);
console.log(`Files >25 MiB: ${above25.length}; >50 MiB: ${above50.length}; >=100 MiB: ${atLeast100.length}`);
console.log(`Public raster assets with matching provenance hashes: ${publicImages.length}`);
console.log(`GitHub Actions workflows: ${workflows.length}`);
console.log("Largest files:");
for (const { file, size } of largest) console.log(`- ${file}: ${size} B`);
