// Type case checks for media types (typescript, single file, no dependencies)
import { readFileSync, writeFileSync } from "node:fs";

interface Finding {
  type: number;
  line: number;
  value: string;
  ok: boolean;
  message: string;
  fixed: string;
}

/** Type and subtype are case-insensitive, so the canonical form is lower case; parameters stay as written. */
function checkType(value: string): { ok: boolean; message: string; fixed: string } {
  const semi = value.indexOf(";");
  const essence = (semi < 0 ? value : value.slice(0, semi)).trim();
  const params = semi < 0 ? "" : value.slice(semi);
  if (!/^[^/\s]+\/[^/\s]+$/.test(essence)) {
    return { ok: false, message: "not of the form type/subtype", fixed: value };
  }
  const lower = essence.toLowerCase();
  if (lower === essence) return { ok: true, message: "type and subtype are lower case", fixed: value };
  return { ok: false, message: `use ${lower} instead of ${essence}`, fixed: lower + params };
}

function typesIn(text: string): { line: number; value: string }[] {
  const out: { line: number; value: string }[] = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    const value = raw.trim();
    if (value !== "" && !value.startsWith("#")) out.push({ line: i + 1, value });
  });
  return out;
}

function show(f: Finding): string {
  return `[${f.ok ? "OK" : "FAIL"}] dudaq type=${f.type} line=${f.line} ${f.value}: ${f.message}`;
}

export function run(args: string[]): number {
  const path = args[0];
  if (path === undefined) {
    console.error("dudaq: no input file given");
    return 2;
  }
  let text: string;
  try {
    text = readFileSync(path, "utf8");
  } catch {
    console.error(`dudaq: cannot read ${path}`);
    return 2;
  }
  let failed = false;
  typesIn(text).forEach((t, i) => {
    const v = checkType(t.value);
    console.log(show({ type: i + 1, line: t.line, value: t.value, ...v }));
    if (!v.ok) failed = true;
  });
  return failed ? 1 : 0;
}

if (/(^|[\\/])index\.(ts|js|mjs|cjs)$/.test(process.argv[1] ?? "")) {
  process.exitCode = run(process.argv.slice(2));
}
