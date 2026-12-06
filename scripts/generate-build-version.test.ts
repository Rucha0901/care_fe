import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

test("build metadata generation fails if the output cannot be written", (t) => {
  const cwd = mkdtempSync(path.join(tmpdir(), "care-build-meta-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(path.join(cwd, "public", "build-meta.json"), { recursive: true });

  const result = spawnSync(
    process.execPath,
    [path.join(import.meta.dirname, "generate-build-version.js")],
    { cwd, encoding: "utf8" },
  );

  assert.ifError(result.error);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /EISDIR.*build-meta\.json/);
});
