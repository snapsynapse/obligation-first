#!/usr/bin/env node

import assert from "node:assert/strict";
import { lstat, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isType, loadRecordDir, recordFileStem, validateAdopterExport, writeAdopterExport, writeRecordBundle } from "./lib/adopter-kit.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = await mkdtemp(path.join(os.tmpdir(), "of-adopter-kit-"));

try {
  const entries = await loadRecordDir(path.join(repoRoot, "examples/publedge-jia-utah-72/records"), { root: repoRoot });
  const recordsByKind = {
    authorities: entries.filter((entry) => isType(entry.record, "of:Authority")).map((entry) => entry.record),
    instruments: entries.filter((entry) => isType(entry.record, "of:Instrument")).map((entry) => entry.record),
    terms: entries.filter((entry) => isType(entry.record, "of:Term")).map((entry) => entry.record),
    obligations: entries.filter((entry) => isType(entry.record, "of:Requirement")).map((entry) => entry.record),
    determinations: entries.filter((entry) => isType(entry.record, "of:Determination")).map((entry) => entry.record),
  };

  const apiDir = path.join(tmp, "docs", "api", "v1", "of");
  await writeFile(path.join(tmp, "stale-root.txt"), "keep\n");
  await writeAdopterExport({ recordsByKind, apiDir, docsDir: path.join(tmp, "docs") });
  await writeFile(path.join(apiDir, "records", "stale.json"), "{}\n");

  const result = await writeAdopterExport({ recordsByKind, apiDir, docsDir: path.join(tmp, "docs") });
  if (result.recordCount !== entries.length) {
    throw new Error(`Expected ${entries.length} flat records, wrote ${result.recordCount}`);
  }
  const exportFailures = await validateAdopterExport({ apiDir, docsDir: path.join(tmp, "docs") });
  if (exportFailures.length) {
    throw new Error(`Expected clean export, found:\n${exportFailures.join("\n")}`);
  }

  const index = JSON.parse(await readFile(path.join(apiDir, "index.json"), "utf8"));
  if (index.counts.terms !== 1 || index.counts.obligations !== 1) {
    throw new Error("Unexpected aggregate counts in generated index");
  }

  try {
    await readFile(path.join(apiDir, "records", "stale.json"), "utf8");
    throw new Error("Stale flat record survived clean export");
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }

  await writeFile(path.join(apiDir, "records", "stale.json"), "{}\n");
  const staleFailures = await validateAdopterExport({ apiDir, docsDir: path.join(tmp, "docs") });
  if (!staleFailures.some((failure) => failure.includes("stale flat record"))) {
    throw new Error("Export validator did not catch stale flat record");
  }

  const outsideFile = path.join(tmp, "outside.json");
  await writeFile(outsideFile, "outside marker\n");
  const badKindApi = path.join(tmp, "bad-kind-api");
  await assert.rejects(
    writeAdopterExport({ recordsByKind: { "../outside": [] }, apiDir: badKindApi }),
    /unsafe aggregate kind/,
  );
  assert.equal(await readFile(outsideFile, "utf8"), "outside marker\n");
  await assert.rejects(lstat(badKindApi), { code: "ENOENT" });

  const badSubdirApi = path.join(tmp, "bad-subdir-api");
  await assert.rejects(
    writeAdopterExport({ recordsByKind: {}, apiDir: badSubdirApi, recordsSubdir: "../outside" }),
    /unsafe records subdirectory/,
  );
  await assert.rejects(lstat(badSubdirApi), { code: "ENOENT" });

  const outsideDir = path.join(tmp, "outside");
  await mkdir(outsideDir);
  await writeFile(path.join(outsideDir, "keep.txt"), "outside marker\n");
  for (const [index, dir] of ["../outside", "/absolute", "..\\outside", "nested/child"].entries()) {
    const badCompanionApi = path.join(tmp, `bad-companion-${index}`);
    await assert.rejects(
      writeAdopterExport({ recordsByKind: { authorities: [] }, apiDir: badCompanionApi,
        docsDir: path.join(tmp, "docs"), companionDirs: { authorities: dir } }),
      /unsafe companion directory/,
    );
    await assert.rejects(lstat(badCompanionApi), { code: "ENOENT" });
  }
  assert.equal(await readFile(path.join(outsideDir, "keep.txt"), "utf8"), "outside marker\n");

  const linkedDocs = path.join(tmp, "linked-docs");
  await mkdir(linkedDocs);
  await symlink(outsideDir, path.join(linkedDocs, "authority"));
  for (const clean of [false, true]) {
    const linkedApi = path.join(tmp, `linked-api-${clean}`);
    await assert.rejects(
      writeAdopterExport({ recordsByKind: { authorities: [entries[0].record] },
        apiDir: linkedApi, docsDir: linkedDocs, clean }),
      /symlink in export path/,
    );
    await assert.rejects(lstat(linkedApi), { code: "ENOENT" });
    assert.equal(await readFile(path.join(outsideDir, "keep.txt"), "utf8"), "outside marker\n");
    assert.ok((await lstat(path.join(linkedDocs, "authority"))).isSymbolicLink());
  }

  const linkedAggregateApi = path.join(tmp, "linked-aggregate-api");
  await mkdir(linkedAggregateApi);
  await symlink(outsideFile, path.join(linkedAggregateApi, "authorities.json"));
  await assert.rejects(
    writeRecordBundle({ recordsByKind: { authorities: [] }, outDir: linkedAggregateApi }),
    /symlink in export path/,
  );
  assert.equal(await readFile(outsideFile, "utf8"), "outside marker\n");

  const forgedApi = path.join(tmp, "forged-api");
  await mkdir(path.join(forgedApi, "records"), { recursive: true });
  await writeFile(path.join(tmp, "forged.json"), JSON.stringify({ authorities: [] }));
  await writeFile(path.join(forgedApi, "index.json"), JSON.stringify({
    files: { authorities: "../../forged.json" }, counts: { authorities: 0 },
  }));
  assert.match((await validateAdopterExport({ apiDir: forgedApi })).join("\n"), /unsafe aggregate file/);

  const linkedFlatApi = path.join(tmp, "linked-flat-api");
  const authority = recordsByKind.authorities[0];
  await writeAdopterExport({ recordsByKind: { authorities: [authority] }, apiDir: linkedFlatApi });
  const flatFile = path.join(linkedFlatApi, "records", `${recordFileStem(authority)}.json`);
  const outsideRecord = path.join(tmp, "outside-record.json");
  await writeFile(outsideRecord, JSON.stringify(authority));
  await rm(flatFile);
  await symlink(outsideRecord, flatFile);
  assert.match((await validateAdopterExport({ apiDir: linkedFlatApi })).join("\n"), /symlink in export path/);

  console.log("Adopter-kit writer and validator containment checks passed.");
} finally {
  await rm(tmp, { recursive: true, force: true });
}
