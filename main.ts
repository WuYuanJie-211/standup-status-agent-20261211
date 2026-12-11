import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Shipped: zero lines to production. Working on: losing a $47 token argument with the linter. Blocked until Friday, when my rate limit resets.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside gate 1-160`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
chmodSync(out, 0o644);

const written = readFileSync(out, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch");
}
if ((statSync(out).mode & 0o777) !== 0o644) {
  throw new Error("output mode is not 0644");
}
