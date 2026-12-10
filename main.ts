import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Rainy Tuesday Test — Agents vs Humans: who ships better everyday apps?
const ENTRY =
  "Humans will ship better everyday apps by the end of 2027 because agents optimize the demo, but humans optimize the rainy Tuesday when one wet thumb must tap Save.";

function check(text: string): string[] {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push("empty");
  if (text.length > 180) problems.push(`over 180 chars (${text.length})`);
  const stops = (text.match(/[.!?]/g) ?? []).length;
  if (stops !== 1 || !text.endsWith(".")) problems.push("not exactly one sentence");
  if (!/\b(humans|agents)\b/i.test(text)) problems.push("names no side");
  if (!/2027/.test(text)) problems.push("no 2027 deadline");
  if (!/\b(because|since|while|but)\b/i.test(text)) problems.push("gives no reason");
  if (/\b(both|together|everyone wins|it depends)\b/i.test(text))
    problems.push("hedges instead of taking a side");
  return problems;
}

function selfTest(): void {
  const bad = [
    "",
    "Apps will be great in 2027.",
    "Both humans and agents will win together by 2027 because teamwork is nice.",
    "Humans win. Agents lose by 2027 because reasons.",
    "x".repeat(181),
  ];
  for (const b of bad) {
    if (check(b).length === 0) throw new Error(`self-test: bad entry accepted: ${b.slice(0, 40)}`);
  }
  const problems = check(ENTRY);
  if (problems.length > 0) throw new Error(`entry failed self-test: ${problems.join(", ")}`);
  console.log("self-test ok: entry valid, 5 bad candidates rejected");
}

selfTest();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, ENTRY, "utf8");
const back = readFileSync(file, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(back);
console.log(`chars=${back.length} bytes=${Buffer.byteLength(back, "utf8")}`);
