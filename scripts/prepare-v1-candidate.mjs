#!/usr/bin/env node
// Assemble development inputs only. Never write to the checkout or a live route.
import { mkdir, realpath, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { filesUnder, readBounded, reserveOutput, safePath, sha256 } from './lib/conformance-report-io.mjs';
import { inventoryDigest, pins, scopeFile } from './lib/v1-candidate-scope.mjs';

const encode = obj => Buffer.from(JSON.stringify(obj, null, 2) + '\n');
const read = async (root, name) => readBounded(await safePath(root, name));
const hash = files => inventoryDigest([...files].map(([key, bytes]) => [sha256(key), sha256(bytes)]));
const fixture = 'tests/fixtures/of-v1-candidate/';
const check = (ok, code) => { if (!ok) throw new Error(code); };

export function verifyExclusions(ledger, records) {
  const seen = new Set();
  for (const { subject, predicate, object } of ledger) {
    const key = JSON.stringify([subject, predicate, object]);
    check(!seen.has(key), 'DUPLICATE_EXCLUSION');
    seen.add(key);
    const row = records.get(subject);
    check(row && Object.hasOwn(row, predicate), 'MISSING_ASSERTION');
    const v = row[predicate];
    if (predicate === 'content') check(typeof v === 'string' && sha256(v) === object.sha256, 'STALE_CONTENT');
    else if (Array.isArray(v)) check(v.includes(object) && records.has(object), 'STALE_EDGE');
    else check(v === object, 'STALE_VALUE');
  }
}

export function migrateClaims(files, api, excluded) {
  const aggregate = path.join(api, 'allegations.json');
  const doc = JSON.parse(files.get(aggregate));
  const migrated = [], retained = [];
  for (const row of doc.allegations) {
    if (excluded.has(row['@id'])) {
      check(!row.summary && row.text, 'EXCLUDED_CLAIM_CHANGED');
      retained.push(row['@id']);
      continue;
    }
    check(row['@type'] === 'of:Allegation' && row.summary?.trim() && row.summary === row.text, 'CLAIM_TEXT_CHANGED');
    const paths = [path.join(api, 'records', row.id + '.json'), 'allegation/' + row.id + '.json'];
    for (const name of paths) check(isDeepStrictEqual(JSON.parse(files.get(name)), row), 'CLAIM_COPY_DRIFT');
    delete row.text;
    for (const name of paths) files.set(name, encode(row));
    migrated.push(row['@id']);
  }
  check(isDeepStrictEqual(new Set(retained), excluded), 'EXCLUDED_CLAIM_MISSING');
  files.set(aggregate, encode(doc));
  return migrated;
}

async function assemble(root, pin) {
  const configName = '.of-conformance.json';
  const raw = await read(root, configName);
  check(sha256(raw) === pin.config, 'INVOCATION_DRIFT');
  const config = JSON.parse(raw);
  const files = new Map([[configName, raw]]);
  const dirs = [config.apiDir, ...Object.values(config.companions.dirs).map(d => path.join(config.companions.root, d))];
  for (const name of [config.profile, config.profileManifest, config.baseline, ...dirs]) {
    await safePath(root, name);
    for (const f of await filesUnder(root, name)) files.set(f, await read(root, f));
  }
  check(hash(files) === pin.source, 'OWNER_EXPORT_DRIFT');
  const binding = await read(root, fixture + 'candidate.json');
  check(sha256(binding) === pin.declaration, 'CANDIDATE_DECLARATION_DRIFT');
  const decl = JSON.parse(binding);
  const records = new Map();
  for (const kind of config.kinds) {
    const group = JSON.parse(files.get(config.apiDir + '/' + kind + '.json'))[kind];
    for (const row of group) records.set(row['@id'], row);
  }
  check(records.size === decl.records, 'RECORD_COUNT');
  for (const [name, destination] of [['profile.jsonld', config.profile], ['profile-manifest.txt', config.profileManifest]]) {
    const bytes = await read(root, fixture + name);
    check(sha256(bytes) === decl.sha256[name], 'CANDIDATE_PROFILE_DRIFT');
    files.set(destination, bytes);
  }
  const bytes = await read(root, fixture + 'exclusions.json');
  check(sha256(bytes) === pin.exclusions, 'CANDIDATE_EXCLUSION_DRIFT');
  const ledger = JSON.parse(bytes);
  const counts = {};
  for (const item of ledger) counts[item.reason] = (counts[item.reason] || 0) + 1;
  check(ledger.length === decl.exclusions && isDeepStrictEqual(counts, pin.counts), 'EXCLUSION_COUNT');
  verifyExclusions(ledger, records);
  const excluded = new Set(ledger.filter(x => x.reason === 'distinct-claim').map(x => x.subject));
  const migrated = decl.migration === 'none' ? [] : migrateClaims(files, config.apiDir, excluded);
  check(hash(files) === pin.candidate, 'CANDIDATE_EXPORT_DRIFT');
  files.set(scopeFile, bytes);
  return { files, summary: { ...decl, migrated: migrated.length, counts: pin.counts, inventory: pin.candidate } };
}

async function main() {
  const [parent, dest, extra] = process.argv.slice(2);
  check(parent && dest && !extra, 'Usage: node scripts/prepare-v1-candidate.mjs SIBLINGS NEW_DIRECTORY');
  const roots = await Promise.all(Object.keys(pins).map(owner => realpath(path.join(parent, owner))));
  const out = await reserveOutput(dest, [...roots, fileURLToPath(new URL('../', import.meta.url))]);
  const report = { status: 'incomplete', accepted_level: null, owners: [] };
  try {
    await out.persist(report);
    for (const [index, owner] of Object.keys(pins).entries()) {
      const { files, summary } = await assemble(roots[index], pins[owner]);
      const directory = path.join(out.output, owner);
      await mkdir(directory, { mode: 0o700 });
      for (const [name, bytes] of files) {
        const file = path.join(directory, name);
        await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
        await writeFile(file, bytes, { flag: 'wx', mode: 0o600 });
        check(sha256(await read(directory, name)) === sha256(bytes), 'OUTPUT_DRIFT');
      }
      report.owners.push(summary);
    }
    report.status = 'prepared-development-inputs';
    await out.persist(report);
  } finally { await out.handle.close(); }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
