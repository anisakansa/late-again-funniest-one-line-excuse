import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning excuse from an internal 17-candidate tournament
// (scored 5.0/5.0 on the judge rubric: one-line late-for-work excuse,
// funny on first read, deadpan, unique premise, tight).
const ENTRY =
  "I was stopped at a zebra crossing by a marching band that was not scheduled, not permitted, and not stopping.";

// Deterministic gate check: the sealed scorer only accepts 1-159 chars.
// Failing loudly here is safer than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-159 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
