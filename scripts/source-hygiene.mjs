import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const roots = ["app", "components", "content", "docs", "domain", "scripts", "tests"];
const listed = spawnSync("rg", ["--files", ...roots], { encoding: "utf8" });
if (listed.status !== 0) {
  console.error(listed.stderr || "Unable to list source files with rg.");
  process.exit(1);
}
const files = listed.stdout.trim().split("\n").filter(Boolean);
const issues = [];
const textExtensions = /\.(?:css|js|json|md|mjs|ts|tsx)$/;
for (const file of files) {
  if (!textExtensions.test(file) || (await stat(resolve(file))).size > 2_000_000) continue;
  const text = await readFile(resolve(file), "utf8");
  const lines = text.split("\n");
  lines.forEach((line, index) => {
    if (/^(?:<{7}|={7}|>{7})(?:\s|$)/.test(line)) issues.push(`${file}:${index + 1}: unresolved conflict marker`);
    const trailing = line.match(/[ \t]+$/)?.[0];
    const hasProblemWhitespace = Boolean(trailing) && (
      !file.endsWith(".md") || trailing.includes("\t") || trailing.length !== 2
    );
    if (hasProblemWhitespace) issues.push(`${file}:${index + 1}: trailing whitespace`);
    if (/\uFFFD/.test(line)) issues.push(`${file}:${index + 1}: replacement character`);
    if (/\*\*\* (?:Begin|End) Patch|^\+\+\+ b\/|^--- a\//.test(line)) issues.push(`${file}:${index + 1}: patch residue`);
  });
}
if (issues.length) {
  console.error(issues.join("\n"));
  process.exit(1);
}
console.log(`Source hygiene PASS: ${files.length} files listed; relevant text files scanned.`);
