// Compare replacement behavior across baseline states without changing owner exports.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OF_CONTEXT, writeAdopterExport } from '../../../scripts/lib/adopter-kit.mjs';
import { validateConformance } from '../../../scripts/lib/conformance.mjs';
import { createContinuityBaseline } from '../../../scripts/lib/identifier-continuity.mjs';

for (const [owner, rev, prefix] of [
  ['every-ai-law', '224abf88814cf0ea205a529c0a3ad9724f82e85e', 'docs/'],
  ['publedge', '095777641f17c3fe9cc7b87845653f87df68d064', 'docs/'],
  ['ai-incident-law', '914bd0ebe148acd1d9e33e6c950fa1e38c1961d2', '']
]) {
  const root = fileURLToPath(new URL('../../../../' + owner + '/', import.meta.url));
  const read = file => JSON.parse(execFileSync('git', ['-C', root, 'show', rev + ':' + prefix + 'api/v1/of/' + file],
    { maxBuffer: 16 * 1024 * 1024 }));
  const rows = Object.entries(read('index.json').files).flatMap(([kind, file]) => read(file)[kind]);
  const records = new Map(rows.map(row => [row['@id'], row]));
  assert.equal(records.size, rows.length);
  const notices = rows.filter(row => row['@type'] === 'of:Tombstone');
  let links = 0;
  for (const notice of notices) {
    for (const id of [notice.replaced_by ?? []].flat()) {
      assert.notEqual(id, notice['@id']);
      assert(records.has(id) && records.get(id)['@type'] !== 'of:Tombstone', id);
      links++;
    }
  }
  console.log(owner, notices.length, 'Tombstones,', links, 'valid local targets');
}

const adopter = 'https://example.org/';
const space = adopter + 'authority/';
const id = slug => space + slug + '.json';
const live = slug => ({ '@context': OF_CONTEXT, '@type': 'of:Authority', '@id': id(slug),
  organization: { '@type': 'gist:Organization', name: slug } });
const retired = slug => ({ '@context': OF_CONTEXT, '@type': 'of:Tombstone', '@id': id(slug),
  deprecated: true, former_type: 'of:Authority' });
const rule = { 'void:uriSpace': space, 'void:uriRegexPattern': '^https://example\\.org/authority/[a-z-]+\\.json$', crosswalks: [] };
const profile = { '@context': OF_CONTEXT, '@type': 'of:NamingProfile', profileVersion: '1.0.0',
  appliesTo: 'obligation-first >=0.6.0 <0.7.0', adopter,
  entities: { Authority: { ...rule, uriTemplate: space + '{slug}.json' }, Tombstone: rule } };
const config = { level: 2, profile: 'profile.jsonld', profileManifest: { notApplicable: 'Synthetic local comparison.' },
  baseline: 'baseline.json', apiDir: 'api', kinds: ['authorities', 'tombstones'],
  companions: { root: 'docs', dirs: { authorities: 'authority', tombstones: 'tombstone' } },
  deprecated: { notApplicable: 'All notices included inline.' }, tombstones: 'included' };
const authorities = [live('a'), live('b')];
for (const [label, targets] of Object.entries({
  omitted: undefined, single: id('a'), split: [id('a'), id('b')], self: id('old'),
  missing: id('absent'), retired: id('other'), mixed: [id('a'), id('absent')]
})) {
  const baseDir = await mkdtemp(join(tmpdir(), 'of-links-'));
  try {
    const notice = retired('old');
    if (targets) notice.replaced_by = targets;
    await writeAdopterExport({ recordsByKind: { authorities, tombstones: [notice, retired('other')] },
      apiDir: join(baseDir, 'api'), docsDir: join(baseDir, 'docs') });
    await writeFile(join(baseDir, config.profile), JSON.stringify(profile));
    const outcomes = {};
    for (const [state, prior] of Object.entries({ active: [live('old')], tombstone: [retired('old')], absent: [] })) {
      const entries = [...authorities, retired('other'), ...prior].map(record => ({ record }));
      const baseline = createContinuityBaseline({ adopter, release: 'fixture', entries });
      await writeFile(join(baseDir, config.baseline), JSON.stringify(baseline));
      const result = await validateConformance(config, { baseDir, evaluationAsOf: '2026-12-21' });
      assert.equal(result.recordCount, 4);
      assert.deepEqual(result.failures.filter(f => !f.startsWith('identifier-continuity:')), []);
      outcomes[state] = result.checks.find(c => c.name === 'identifier-continuity').status;
    }
    console.log(label, outcomes);
  } finally { await rm(baseDir, { recursive: true, force: true }); }
}
