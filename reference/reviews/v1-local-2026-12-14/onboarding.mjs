// Run from a clean public checkout after npm ci. The two sample records
// are synthetic and live outside that checkout for the duration of the test.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
assert.equal(git('status', '--porcelain'), '', 'Use a clean checkout');
const dir = mkdtempSync(path.join(tmpdir(), 'of-records-'));
const context = 'https://obligationfirst.org/v1/context.jsonld';
const instrument = { '@context': context, '@id': 'https://example.org/policy/library',
  '@type': 'of:Instrument', title: 'Synthetic library policy' };
const term = { '@context': context, '@id': 'https://example.org/clause/returns',
  '@type': 'of:Term', parent_instrument: instrument['@id'], summary: 'Return borrowed books within two weeks.' };
const results = [];
const write = (file, value) => writeFileSync(path.join(dir, file), JSON.stringify(value, null, 2) + '\n');
function check(name, args, expected, diagnostic) {
  const run = spawnSync(process.execPath, args, { encoding: 'utf8' });
  if (run.error) throw run.error;
  const output = (run.stdout + run.stderr).replaceAll(path.relative('.', dir), 'RECORDS_DIR')
    .replaceAll(dir, 'RECORDS_DIR').replaceAll(process.cwd(), 'CHECKOUT').trim();
  assert.equal(run.status, expected, output);
  assert.match(output, diagnostic);
  results.push({ name, argv: ['node', ...args.map(a => a === dir ? 'RECORDS_DIR' : a)],
    expected, actual: run.status, diagnostic: diagnostic.source, output });
}
try {
  const validate = ['scripts/validate-adopter-records.mjs', dir];
  write('instrument.json', instrument);
  write('term.json', term);
  check('first binding', validate, 0, /2 record\(s\) checked/);
  write('instrument.json', { ...instrument, title: 42 });
  check('wrong title type', validate, 1, /\/title must be string/);
  write('instrument.json', instrument);
  check('title restored', validate, 0, /2 record\(s\) checked/);
  write('term.json', { ...term, parent_instrument: 'https://example.org/policy/missing' });
  check('missing parent', validate, 1, /OF-GRAPH-MISSING-LOCAL-REFERENCE.*parent_instrument.*policy\/missing/);
  write('term.json', term);
  check('link restored', validate, 0, /2 record\(s\) checked/);
  const guard = ['--import', './scripts/lib/conformance-network-guard.mjs'];
  check('w3id control', [...guard, '-e', "fetch('https://w3id.org/of/v1/Term')"], 1, /Error: OF-NETWORK-DENIED/);
  check('offline shape and graph', [...guard, ...validate], 0, /2 record\(s\) checked/);
  check('offline round trip', [...guard, 'scripts/validate-jsonld-roundtrip.mjs', dir], 0, /2 record/);
  check('exact IRIs and rejected remote contexts', [...guard, 'scripts/test-jsonld-roundtrip.mjs'], 0, /exact-IRI.*passed/);
  assert.equal(git('status', '--porcelain'), '');
  console.log(JSON.stringify({ revision: git('rev-parse', 'HEAD'), node: process.version,
    npm: execFileSync('npm', ['--version'], { encoding: 'utf8' }).trim(), os: process.platform,
    arch: process.arch, lockfile: createHash('sha256').update(readFileSync('package-lock.json')).digest('hex'),
    records: [instrument, term], results }, null, 2));
} finally {
  rmSync(dir, { recursive: true, force: true });
}
