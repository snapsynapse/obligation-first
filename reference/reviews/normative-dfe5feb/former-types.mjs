// Historical type check and a disposable all-surface correction. No baseline writes.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateConformance } from '../../../scripts/lib/conformance.mjs';
import { createContinuityBaseline, validateIdentifierContinuityDetailed } from '../../../scripts/lib/identifier-continuity.mjs';

const root = fileURLToPath(new URL('../../../../every-ai-law/', import.meta.url));
const git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' });
const candidate = '224abf88814cf0ea205a529c0a3ad9724f82e85e';
assert.equal(git('rev-parse', 'HEAD').trim(), candidate);
assert.equal(git('status', '--porcelain'), '');
const read = async path => JSON.parse(await readFile(join(root, path), 'utf8'));
const config = await read('.of-conformance.json');
const index = await read(config.apiDir + '/index.json');
const file = config.apiDir + '/tombstones.json';
const aggregate = await read(file);
const entries = [];
for (const [kind, name] of Object.entries(index.files)) {
  const rows = kind === 'tombstones' ? aggregate.tombstones : (await read(config.apiDir + '/' + name))[kind];
  for (const record of rows) entries.push({ record, rel: record['@id'] });
}
const prior = [];
const changes = [];
for (const notice of aggregate.tombstones) {
  const path = 'docs' + new URL(notice['@id']).pathname;
  const retirement = git('log', '--format=%H', '-Sof:Tombstone', candidate, '--', path).trim().split('\n').at(-1);
  const old = JSON.parse(git('show', retirement + '^:' + path));
  assert.equal(old['@id'], notice['@id']);
  assert.notEqual(old['@type'], 'of:Tombstone');
  assert.equal(JSON.parse(git('show', retirement + ':' + path))['@type'], 'of:Tombstone');
  prior.push({ record: old, rel: path });
  if (old['@type'] !== notice.former_type) {
    console.log(path, retirement.slice(0, 10), old['@type'], 'recorded as', notice.former_type);
    changes.push({ path, notice, type: old['@type'] });
  }
}
// One predecessor per retirement. This synthetic comparison spans several revisions.
const historical = createContinuityBaseline({ adopter: 'https://everyailaw.com/', release: 'diagnostic', entries: prior });
const current = await read(config.baseline);
const check = baseline => validateIdentifierContinuityDetailed(entries, baseline).local.failures;
assert.deepEqual(check(current), []);
const failures = check(historical);
assert.deepEqual(failures.map(f => f.id).sort(), changes.map(c => c.notice['@id']).sort());
assert(failures.every(f => f.code === 'OF-CONTINUITY-TYPE-DRIFT'));
console.log('Predecessors', prior.length, 'historical type mismatches', failures.length);
const baseDir = await mkdtemp(join(tmpdir(), 'of-former-types-'));
try {
  for (const path of [config.apiDir, config.profile, config.profileManifest, config.baseline,
    ...Object.values(config.companions.dirs).map(dir => join(config.companions.root, dir))]) {
    await mkdir(dirname(join(baseDir, path)), { recursive: true });
    await cp(join(root, path), join(baseDir, path), { recursive: true });
  }
  const put = (path, value) => writeFile(join(baseDir, path), JSON.stringify(value, null, 2) + '\n');
  for (const { path, notice, type } of changes) {
    notice.former_type = type;
    await put(path, notice);
    await put(config.apiDir + '/records/tombstones-' + notice['eal:id'] + '.json', notice);
  }
  await put(file, aggregate);
  assert.deepEqual(check(historical), []);
  assert.deepEqual(check(current), []);
  const result = await validateConformance(config, { baseDir, evaluationAsOf: '2026-12-21' });
  console.log('Corrected copy', result.recordCount, result.checks.map(c => c.name + '=' + c.status),
    result.failures.length, result.failures.slice(0, 2));
} finally { await rm(baseDir, { recursive: true, force: true }); }
