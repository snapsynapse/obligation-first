// Offline counterfactual. The only writes are inside a disposable publication tree.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateConformance } from '../../../scripts/lib/conformance.mjs';
import { createContinuityBaseline, validateIdentifierContinuityDetailed } from '../../../scripts/lib/identifier-continuity.mjs';

const root = fileURLToPath(new URL('../../../../ai-incident-law/', import.meta.url));
const git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
const prior = '3c613f443dd5acad7d0c882026123b11a694d519';
const candidate = '914bd0ebe148acd1d9e33e6c950fa1e38c1961d2';
assert.equal(git('rev-parse', 'HEAD').trim(), candidate);
assert.equal(git('status', '--porcelain'), '');
const read = (rev, path) => JSON.parse(git('show', rev + ':' + path));
const config = read(candidate, '.of-conformance.json');
const api = config.apiDir + '/';
function inventory(rev) {
  const index = read(rev, api + 'index.json');
  return Object.entries(index.files).flatMap(([kind, file]) =>
    read(rev, api + file)[kind].map((record, i) => ({ record, rel: file + ':' + i })));
}
const old = inventory(prior);
const current = inventory(candidate);
assert.equal(old.length, 189);
assert.equal(current.length, 357);
const adopter = 'https://aiincidentlaw.org/';
const id = (n, kind) => adopter + kind + '/aiel-2026-' + n + '-' + kind + '.json';
const kinds = ['proceeding', 'allegation', 'determination'];
function chain(rows, n) {
  const [p, a, d] = kinds.map(kind => {
    const record = rows.find(item => item.record['@id'] === id(n, kind)).record;
    assert.equal(record.ai_incident_law_record_id, 'AIEL-2026-' + n);
    assert.equal(record['@type'], 'of:' + kind[0].toUpperCase() + kind.slice(1));
    return record;
  });
  assert.deepEqual(p.hasAllegation, [a['@id']]);
  assert.deepEqual(p.hasDetermination, [d['@id']]);
  assert.deepEqual(d.decides, [a['@id']]);
  assert(p.title.includes('1:24-cv-08705-JLR-GWG'));
  assert.equal(p.filed_date, '2026-04-29');
  assert.equal(a.error_type, 'hallucinated authority');
  assert.equal(d.disposition, 'confirmed');
  const court = adopter + 'authority/u-s-district-court-southern-district-of-new-york.json';
  assert.deepEqual([p.heardBy ?? p.issuedBy].flat(), [court]);
  assert.deepEqual([d.issuedBy].flat(), [court]);
  return [p, a, d];
}
const withdrawn = chain(old, '039');
const original = chain(old, '026');
assert.equal(withdrawn[0].source, original[0].source);
assert.equal(withdrawn[2].issued_date, original[2].issued_date);
const targets = chain(current, '026');
const baseline = createContinuityBaseline({ adopter, release: 'v0.2.0', entries: old });
const check = rows => validateIdentifierContinuityDetailed(rows, baseline).local;
const failures = check(current).failures;
console.log('Earlier inventory against current export', failures.map(f => [f.code, f.id]));
assert.deepEqual(failures.map(f => f.id).sort(), withdrawn.map(r => r['@id']).sort());
assert(failures.every(f => f.code === 'OF-CONTINUITY-REMOVED-ID'));
const notices = withdrawn.map((row, i) => ({
  '@context': targets[i]['@context'], '@type': 'of:Tombstone', '@id': row['@id'],
  id: row.id, deprecated: true, former_type: row['@type'], replaced_by: [targets[i]['@id']],
  notes: 'Duplicate AIEL-2026-039 merged into AIEL-2026-026.'
}));
assert.deepEqual(check(current.concat(notices.map(record => ({ record })))).failures, []);
const baseDir = await mkdtemp(join(tmpdir(), 'of-ail-merge-'));
try {
  for (const path of [config.apiDir, config.profile, config.profileManifest, config.baseline,
    ...Object.values(config.companions.dirs)]) {
    await mkdir(dirname(join(baseDir, path)), { recursive: true });
    await cp(join(root, path), join(baseDir, path), { recursive: true });
  }
  const put = (path, data) => writeFile(join(baseDir, path), JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });
  for (const notice of notices) {
    await put(api + 'records/' + notice.id + '.json', notice);
    await put(new URL(notice['@id']).pathname.slice(1), notice);
  }
  const index = read(candidate, api + 'index.json');
  const aggregate = read(candidate, api + index.files.tombstones);
  aggregate.tombstones.push(...notices);
  index.counts.tombstones = aggregate.tombstones.length;
  for (const [file, data] of [['index.json', index], [index.files.tombstones, aggregate]]) {
    await writeFile(join(baseDir, api, file), JSON.stringify(data, null, 2) + '\n');
  }
  const result = await validateConformance(config, { baseDir, evaluationAsOf: '2026-12-21' });
  console.log(result.recordCount, result.checks.map(c => c.name + '=' + c.status), result.warnings.length);
  assert.equal(result.recordCount, 360);
  assert.deepEqual(result.failures, []);
  assert.deepEqual(result.warnings, []);
} finally { await rm(baseDir, { recursive: true, force: true }); }
