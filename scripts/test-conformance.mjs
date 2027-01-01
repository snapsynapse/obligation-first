#!/usr/bin/env node
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm, rename, symlink } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { OF_CONTEXT, writeAdopterExport } from './lib/adopter-kit.mjs';
import { createContinuityBaseline } from './lib/identifier-continuity.mjs';
import { levelGraphDiagnostics, validateConformance, CONFORMANCE_CHECKS, recordReviewDigest } from './lib/conformance.mjs';
import { mappedParity, separateCategoryIndex } from './lib/conformance-layout.mjs';

const sha = value => createHash('sha256').update(value).digest('hex');
const root = await mkdtemp(path.join(os.tmpdir(), 'of-conformance-'));
const json = async (file, value) => writeFile(path.join(root, file), JSON.stringify(value, null, 2) + '\n');
const read = async file => JSON.parse(await readFile(path.join(root, file), 'utf8'));
const authority = slug => ({ '@context': OF_CONTEXT, '@type': 'of:Authority', '@id': `https://example.org/authority/${slug}.json`, organization: { '@type': 'gist:Organization', name: slug } });
const live = authority('live');
const legacy = { ...authority('legacy'), deprecated: true };
const tombstone = { '@context': OF_CONTEXT, '@type': 'of:Tombstone', '@id': 'https://example.org/authority/retired.json', deprecated: true, former_type: 'of:Authority' };
const profile = {
  '@context': OF_CONTEXT, '@type': 'of:NamingProfile', profileVersion: '1.0.0', appliesTo: 'obligation-first >=0.6.0 <1.0.1', adopter: 'https://example.org/',
  entities: Object.fromEntries(['Authority', 'Tombstone'].map(type => [type, { 'void:uriSpace': 'https://example.org/authority/', 'void:uriRegexPattern': '^https://example\\.org/authority/[a-z0-9-]+\\.json$', uriTemplate: 'https://example.org/authority/{slug}.json', ...(type === 'Authority' ? { crosswalks: ['sameAs'] } : { crosswalks: [] }) }])),
};
const config = {
  level: 2, profile: 'profile.jsonld', profileManifest: 'profile-manifest.txt', baseline: 'baseline.json', apiDir: 'api', kinds: ['authorities', 'tombstones'],
  companions: { root: 'docs', dirs: { authorities: 'authority', tombstones: 'tombstone' } }, deprecated: ['deprecated'], tombstones: 'included',
};
async function sidecar(p = profile, versionRange = '>=0.6.0, <1.0.1') {
  const bytes = await readFile(path.join(root, 'profile.jsonld'));
  await writeFile(path.join(root, 'profile-manifest.txt'), `profile-path: /.well-known/obligation-first-naming-profile.jsonld\nprofile-version: ${p.profileVersion}\nprofile-sha256: ${sha(bytes)}\nprofile-bytes: ${bytes.length}\nadopter: ${p.adopter}\nspec: obligation-first\nspec-version-range: ${versionRange}\ncanonical-url: https://example.org/.well-known/obligation-first-naming-profile.jsonld\n`);
}
async function reset() {
  await rm(path.join(root, 'api'), { recursive: true, force: true });
  await rm(path.join(root, 'docs'), { recursive: true, force: true });
  await rm(path.join(root, 'deprecated'), { recursive: true, force: true });
  await writeAdopterExport({ recordsByKind: { authorities: [live], tombstones: [tombstone] }, apiDir: path.join(root, 'api'), docsDir: path.join(root, 'docs') });
  await mkdir(path.join(root, 'deprecated'));
  await json('deprecated/legacy.json', legacy);
  await json('profile.jsonld', profile);
  await sidecar();
  await json('baseline.json', createContinuityBaseline({ adopter: profile.adopter, release: 'fixture-v1', entries: [live, legacy, tombstone].map(record => ({ record })) }));
}
let count = 0;
async function test(name, mutate, expected) {
  await reset();
  const input = structuredClone(config);
  await mutate(input);
  const result = await validateConformance(input, { baseDir: root });
  if (expected) assert(result.failures.some(f => f.includes(expected)), `${name}: expected ${expected}, got ${JSON.stringify(result)}`);
  else { assert.deepEqual(result.failures, [], name); assert.equal(result.checks.filter(c => ['pass', 'not-applicable'].includes(c.status)).length, CONFORMANCE_CHECKS.length, name); }
  if (!expected) {
    assert.equal(result.identifierContinuity.local.status, 'pass', name);
    assert.equal(result.identifierContinuity.http.status, 'unverified', `${name}: local conformance awarded HTTP acceptance`);
  }
  count++;
  return result;
}
try {
  for (const type of ['Term', 'Obligation', 'Requirement', 'Restriction', 'Permission', 'Reparation']) {
    const first = { kind: 'catala', uri: 'https://example.org/a', version: '1' };
    const row = (slug, refs) => ({ rel: slug, record: { '@id': 'https://example.org/' + slug,
      '@type': 'of:' + type, executableEncoding: refs } });
    for (const kind of ['catala', 'blawx', 'other']) {
      const pair = [kind === 'other' ? { ...first, kind } : first, { kind, uri: 'https://example.org/b', version: '2' }];
      const errors = levelGraphDiagnostics([row('first', first), row('pair', pair)])
        .filter(item => item.code === 'OF-GRAPH-DUPLICATE-ENGINE');
      assert.deepEqual(errors.map(item => item.rel), kind === 'catala' ? ['pair'] : []);
    }
  }
  await test('complete Level 2', async () => {});
  async function mapped(c) {
    c.layout = { individual: 'kind-stem', tombstones: 'former-type' };
    delete c.companions.dirs.tombstones;
    const move = (from, to) => rename(path.join(root, from), path.join(root, to));
    await move('docs/tombstone/retired.json', 'docs/authority/retired.json');
    await move('api/records/retired.json', 'api/records/tombstones-retired.json');
    await move('api/records/live.json', 'api/records/authorities-live.json');
  }
  await test('shared former directory and kind filenames', mapped);
  for (const type of ['Obligation', 'Requirement', 'Restriction', 'Permission', 'Reparation', 'Unknown']) {
    const record = { ...tombstone, '@id': 'https://example.org/obligation/old.json', former_type: 'of:' + type };
    const parity = (dir, copy = record) => mappedParity({
      config: { apiDir: 'api', layout: { tombstones: 'former-type', individual: 'stem' },
        companions: { root: 'docs', dirs: { obligations: 'obligation' } } },
      aggregate: [{ kind: 'tombstones', record }],
      flat: [{ file: 'api/records/old.json', record }],
      companion: [{ file: 'docs/' + dir + '/old.json', record: copy }],
      resolve: value => value, kinds: { obligations: 'Obligation' }, adopter: profile.adopter
    });
    if (type === 'Unknown') assert.match(parity('obligation')[0], /unmapped/);
    else {
      assert.deepEqual(parity('obligation'), []);
      assert.match(parity('authority')[0], /missing/);
      assert.match(parity('obligation', { ...record, former_type: 'of:Term' })[0], /differs/);
    }
  }
  const category = { '@id': 'https://example.org/obligation-category/one.json' };
  const scheme = { '@id': 'https://example.org/obligation-category/index.json', '@type': 'skos:ConceptScheme', categories: [category['@id']] };
  const categories = [{ kind: 'obligationCategories', record: category }];
  const recordsOnly = record => separateCategoryIndex([
    { file: path.join(root, 'index.json'), record }, { file: path.join(root, 'one.json'), record: category },
  ], categories, profile.adopter, root);
  assert.deepEqual(recordsOnly(scheme).map(entry => entry.record), [category]);
  for (const invalid of [category, { ...scheme, categories: [] }, { ...scheme, '@id': category['@id'] }]) {
    assert.throws(() => recordsOnly(invalid), /category scheme index differs/);
  }
  for (const [label, mutate, expected] of [
    ['wrong adopter', async () => { const b = await read('baseline.json'); b.adopter = 'https://other.org/'; await json('baseline.json', b); }, 'baseline adopter differs'],
    ['wrong kind prefix', c => { c.layout.individual = 'stem'; }, 'missing or colliding flat'],
    ['ambiguous retirement mapping', c => { c.companions.dirs.tombstones = 'authority'; }, 'companion dirs differ'],
    ['directory escape', c => { c.companions.dirs.authorities = '../authority'; }, 'safe relative paths'],
    ['root escape', c => { c.companions.root = '../docs'; }, 'unsafe mapped root'],
    ['unsupported layout', c => { c.layout.ignore = ['other.json']; }, 'invalid export layout'],
    ['missing retirement', () => rm(path.join(root, 'docs/authority/retired.json')), 'companion identifier inventory'],
    ['duplicate companion', () => json('docs/authority/copy.json', live), 'duplicate identifier'],
    ['unexpected companion', () => json('docs/authority/extra.json', authority('extra')), 'companion identifier inventory'],
    ['wrong retirement location', () => rename(path.join(root, 'docs/authority/retired.json'), path.join(root, 'docs/authority/other.json')), 'missing or colliding companion'],
    ['divergent retirement', () => json('docs/authority/retired.json', { ...tombstone, notes: 'changed' }), 'companion record differs'],
    ['flat collision', async () => {
      const body = await read('api/authorities.json');
      body.authorities.push({ ...authority('second'), id: 'live' });
      await json('api/authorities.json', body);
      const index = await read('api/index.json');
      index.counts.authorities++;
      await json('api/index.json', index);
      await json('api/records/authorities-second.json', body.authorities[1]);
      await json('docs/authority/second.json', body.authorities[1]);
    }, 'missing or colliding flat'],
  ]) await test(label, async c => { await mapped(c); await mutate(c); }, expected);
  async function setRange(value) {
    const p = { ...profile, appliesTo: 'obligation-first ' + value };
    await json('profile.jsonld', p);
    await sidecar(p, value);
  }
  for (const value of ['>=0.5.0 <1.0.1', '>0.5.99', '<1.0.1']) {
    const rejected = await test('Tombstone with broad range ' + value, () => setRange(value), 'OF-PROFILE-VOCABULARY-FLOOR');
    assert.equal(rejected.failures.length, 1);
  }
  await test('old profile excludes v1', () => setRange('0.6.x'), 'excludes this validator version');
  for (const value of ['1.0.x', '>=0.6.1 <1.0.1', '>=0.5.0 >=0.6.0', '=' + JSON.parse(await readFile(new URL('../package.json', import.meta.url))).version]) {
    await test('compatible Tombstone range ' + value, () => setRange(value));
  }
  async function legacyExport(c, fields) {
    await writeAdopterExport({ recordsByKind: { authorities: [live] }, apiDir: path.join(root, 'api'), docsDir: path.join(root, 'docs') });
    c.kinds = ['authorities'];
    delete c.companions.dirs.tombstones;
    c.tombstones = { notApplicable: 'No retirements in legacy export' };
    await json('baseline.json', createContinuityBaseline({ adopter: profile.adopter, release: 'legacy', entries: [live, legacy].map(record => ({ record })) }));
    await json('deprecated/legacy.json', { ...legacy, ...fields });
    await setRange('>=0.5.0 <1.0.1');
  }
  await test('unused Tombstone declaration does not raise floor', c => legacyExport(c, { notes: 'heardBy' }));
  await test('provenance on deprecated surface raises floor', c => legacyExport(c, { source_locator: 'Article 1' }), 'OF-PROFILE-VOCABULARY-FLOOR');
  for (const field of ['profile', 'profileManifest', 'baseline', 'apiDir', 'kinds', 'companions', 'deprecated', 'tombstones', 'level']) {
    await test(`missing ${field}`, async c => { delete c[field]; }, field === 'kinds' ? 'kinds' : field);
  }
  await test('cannot disable checks', async c => { c.checks = []; }, 'unknown invocation field');
  await test('empty explicit rationale', async c => { c.companions = { notApplicable: ' ' }; }, 'companions');
  await test('invalid entity', async () => { const p = structuredClone(profile); delete p.entities.Authority; await json('profile.jsonld', p); await sidecar(p); }, 'undeclared minted entity');
  for (const [name, change, expected] of [
    ['missing template', p => { delete p.entities.Authority.uriTemplate; }, 'missing uriTemplate'],
    ['empty supplied template', p => { p.entities.Tombstone.uriTemplate = ''; }, 'uriTemplate'],
    ['Tombstone template optional', p => { delete p.entities.Tombstone.uriTemplate; }, null],
    ['empty crosswalks', p => { p.entities.Authority.crosswalks = []; }, null],
    ['missing crosswalks', p => { delete p.entities.Authority.crosswalks; }, 'crosswalks'],
    ['missing Tombstone crosswalks', p => { delete p.entities.Tombstone.crosswalks; }, 'crosswalks'],
    ['duplicate crosswalks', p => { p.entities.Authority.crosswalks = ['sameAs', 'sameAs']; }, 'crosswalks'],
    ['null crosswalks', p => { p.entities.Authority.crosswalks = null; }, 'crosswalks'],
    ['bad regex', p => { p.entities.Authority['void:uriRegexPattern'] = '['; }, 'does not compile'],
    ['unanchored', p => { p.entities.Authority['void:uriRegexPattern'] = 'https://example'; }, 'must anchor'],
    ['wrong template namespace', p => { p.entities.Authority.uriTemplate = 'https://other.org/{slug}'; }, 'uriTemplate must start'],
    ['bad template expression', p => { p.entities.Authority.uriTemplate = 'https://example.org/authority/{slug}{.json'; }, 'malformed uriTemplate'],
    ['range excludes candidate', p => { p.appliesTo = 'obligation-first <0.1.0'; }, 'excludes'],
    ['range junk', p => { p.appliesTo = 'obligation-first junk >=0.6.0 <1.0.1'; }, 'invalid'],
  ]) await test(name, async () => { const p = structuredClone(profile); change(p); await json('profile.jsonld', p); await sidecar(p); }, expected);
  await test('actual suffix differs despite valid sample', async () => { const r = structuredClone(legacy); r['@id'] = r['@id'].replace('.json', ''); await json('deprecated/legacy.json', r); }, 'actual @id does not match');
  for (const [label, change] of [
    ['consistent wrong locators', raw => raw.replaceAll('/.well-known/obligation-first-naming-profile.jsonld', '/elsewhere.jsonld')],
    ['path only', raw => raw.replace('profile-path: /', 'profile-path: /other/')],
    ['wrong origin', raw => raw.replace('canonical-url: https://example.org', 'canonical-url: https://other.org')],
    ['query', raw => raw.trimEnd() + '?copy=1'],
    ['normalized alias', raw => raw.replace('example.org/.well-known', 'example.org/other/../.well-known')],
  ]) {
    const result = await test(label, async () => {
      const file = path.join(root, 'profile-manifest.txt');
      await writeFile(file, change(await readFile(file, 'utf8')));
    }, 'OF-PROFILE-CANONICAL-PATH');
    assert.equal(result.failures.length, 1);
  }
  await test('sidecar omitted with rationale', c => {
    c.profileManifest = { notApplicable: 'No sidecar published.' };
  });
  await test('stale sidecar', async () => { await writeFile(path.join(root, 'profile.jsonld'), JSON.stringify(profile)); }, 'hash/bytes stale');
  await test('sidecar wrong identity', async () => { const f = path.join(root, 'profile-manifest.txt'); await writeFile(f, (await readFile(f, 'utf8')).replace('profile-version: 1.0.0', 'profile-version: 2.0.0')); }, 'identity mismatch');
  await test('duplicate sidecar fields', async () => { const f = path.join(root, 'profile-manifest.txt'); await writeFile(f, (await readFile(f, 'utf8')) + 'spec: obligation-first\n'); }, 'duplicate keys');
  await test('missing baseline content', async () => { const b = await read('baseline.json'); b.identifiers = []; await json('baseline.json', b); }, 'nonempty continuity');
  await test('missing aggregate', async () => rm(path.join(root, 'api/authorities.json')), 'aggregate JSON files');
  await test('omit index kind', async () => { const i = await read('api/index.json'); delete i.files.authorities; delete i.counts.authorities; await json('api/index.json', i); }, 'declared kinds');
  await test('aggregate traversal', async () => { const i = await read('api/index.json'); i.files.authorities = '../secret.json'; await json('api/index.json', i); }, 'safe JSON');
  await test('aggregate wrong kind', async () => { const a = await read('api/authorities.json'); a.authorities = [tombstone]; await json('api/authorities.json', a); }, 'wrong entity type');
  await test('missing individual', async () => rm(path.join(root, 'api/records/live.json')), 'individual identifier inventory');
  await test('nested extra individual', async () => { await mkdir(path.join(root, 'api/records/nested')); await json('api/records/nested/extra.json', authority('extra')); }, 'individual identifier inventory');
  await test('changed individual', async () => { await json('api/records/live.json', { ...live, notes: 'altered' }); }, 'flat record differs');
  await test('missing companion', async () => rm(path.join(root, 'docs/authority/live.json')), 'companion identifier inventory');
  await test('changed companion', async () => { await json('docs/authority/live.json', { ...live, notes: 'altered' }); }, 'companion record differs');
  await test('omit companion mapping', async c => { delete c.companions.dirs.authorities; }, 'companion dirs differ');
  await test('missing deprecated', async () => rm(path.join(root, 'deprecated/legacy.json')), 'deprecated surface is empty');
  await test('deprecated inventory hidden', async c => { c.deprecated = { notApplicable: 'none' }; }, 'disappeared');
  await test('Tombstones declared inapplicable', async c => { c.tombstones = { notApplicable: 'none' }; }, 'Tombstones present');
  await test('Tombstone removed from whole export', async c => {
    await writeAdopterExport({ recordsByKind: { authorities: [live] }, apiDir: path.join(root, 'api'), docsDir: path.join(root, 'docs') });
    c.kinds = ['authorities']; delete c.companions.dirs.tombstones; c.tombstones = { notApplicable: 'none' };
  }, 'Tombstones present');
  await test('nonempty required', async () => { await writeAdopterExport({ recordsByKind: { authorities: [], tombstones: [] }, apiDir: path.join(root, 'api'), docsDir: path.join(root, 'docs') }); }, 'empty export');
  await test('shape reused', async () => { const r = structuredClone(legacy); delete r.organization; await json('deprecated/legacy.json', r); }, 'shape:');
  await test('graph reused', async () => { const r = { ...legacy, jurisdiction: live['@id'] }; await json('deprecated/legacy.json', r); }, 'graph:');
  await test('jsonld reused', async () => { await json('deprecated/legacy.json', { ...legacy, '@context': [OF_CONTEXT, 'https://example.org/remote'] }); }, 'OF-JSONLD-REMOTE-CONTEXT');
  const advisory = await test('warnings do not fail', async () => { await json('deprecated/legacy.json', { ...legacy, private_tag: 'advisory' }); });
  assert(advisory.warnings.length);
  await test('optional surfaces explicitly inapplicable', async c => { c.profileManifest = { notApplicable: 'Sidecar not published; profile bytes are supplied directly.' }; c.companions = { notApplicable: 'Adopter has no companion publication surface.' }; });
  async function review(c) {
    c.level = 3; c.level3Review = 'review.json';
    const data = { reviewer: 'fixture-owner', reviewed: '2026-12-09', evidence: 'Synthetic review only', profileSha256: sha(await readFile(path.join(root, 'profile.jsonld'))),
      records: [live, legacy, tombstone].map(record => ({ id: record['@id'], recordSha256: recordReviewDigest(record), crosswalks: record['@type'] === 'of:Authority' ? { sameAs: { status: 'not-applicable', evidence: 'No equivalent identifier published in this synthetic source.' } } : {} })),
      standardIdentifier: { notApplicable: 'Synthetic jurisdiction publishes no standard legal identifier.' } };
    await json('review.json', data); return data;
  }
  await test('explicit Level 3 review', review);
  await test('Level 3 missing review', async c => { c.level = 3; }, 'requires level3Review');
  await test('Level 3 applicable missing crosswalk', async c => { const r = await review(c); r.records[0].crosswalks.sameAs.status = 'required'; await json('review.json', r); }, 'required applicable crosswalk');
  await test('Level 3 missing applicability', async c => { const r = await review(c); r.records[0].crosswalks = {}; await json('review.json', r); }, 'exactly the profile-declared');
  await test('Level 3 stale record', async c => { const r = await review(c); r.records[0].recordSha256 = 'stale'; await json('review.json', r); }, 'stale record review');
  await test('Level 3 missing source availability', async c => { const r = await review(c); delete r.standardIdentifier; await json('review.json', r); }, 'standard identifier requires');
  await test('Level 3 invented identifier', async c => { const r = await review(c); r.standardIdentifier = { id: live['@id'], field: 'eli_uri', value: 'https://example.org/nonexistent', evidence: 'fixture' }; await json('review.json', r); }, 'standard identifier requires');
  await test('profile-bound Level 3 review stale', async c => { const r = await review(c); r.profileSha256 = 'stale'; await json('review.json', r); }, 'profile-bound');
  await test('duplicate review records', async c => { const r = await review(c); r.records.push(r.records[0]); await json('review.json', r); }, 'exactly once');
  await test('symlink records cannot be silently ignored', async () => { await symlink('live.json', path.join(root, 'api/records/ignored.json')); }, 'symlink');
  const reviewedRemoval = await test('reviewed removal exception preserved', async c => {
    c.deprecated = { notApplicable: 'Legacy ID was explicitly reviewed for removal.' };
    const b = await read('baseline.json');
    b.reviewed_retirements.push({ id: legacy['@id'], reviewed: '2026-12-09', reason: 'Synthetic reviewed removal', replacement_status: 'none' });
    await json('baseline.json', b);
  });
  assert.equal(reviewedRemoval.identifierContinuity.local.reviewedRemovals[0].disposition, 'reviewed-removal');
  const authorityAdvisory = await test('F12 warning remains advisory', async () => {
    await json('deprecated/legacy.json', { ...legacy, authority_basis: { kind: 'statutory', instrument_ref: legacy['@id'] + '#basis' } });
  });
  assert(authorityAdvisory.warnings.some(w => w.code === 'OF-WARN-AUTHORITY-SELF-REFERENCE'));
  await test('profile-required crosswalk and actual standard identifier round trip', async c => {
    const instrument = { '@context': OF_CONTEXT, '@type': 'of:Instrument', '@id': 'https://example.org/instrument/law.json', title: 'Synthetic law', eli_uri: 'https://example.org/eli/fixture' };
    await writeAdopterExport({ recordsByKind: { authorities: [live], instruments: [instrument], tombstones: [tombstone] }, apiDir: path.join(root, 'api'), docsDir: path.join(root, 'docs') });
    c.kinds.push('instruments'); c.companions.dirs.instruments = 'instrument';
    const p = structuredClone(profile);
    p.entities.Instrument = { 'void:uriSpace': 'https://example.org/instrument/', 'void:uriRegexPattern': '^https://example\\.org/instrument/[a-z0-9-]+\\.json$', uriTemplate: 'https://example.org/instrument/{slug}.json', crosswalks: ['eli_uri'] };
    await json('profile.jsonld', p); await sidecar(p);
    const r = await review(c);
    r.records.push({ id: instrument['@id'], recordSha256: recordReviewDigest(instrument), crosswalks: { eli_uri: { status: 'required', evidence: 'Fixture source publishes ELI.' } } });
    r.standardIdentifier = { id: instrument['@id'], field: 'eli_uri', value: instrument.eli_uri, evidence: 'Synthetic published identifier fixture.' };
    await json('review.json', r);
  });
  await reset(); await json('invocation.json', config);
  const script = fileURLToPath(new URL('./validate-conformance.mjs', import.meta.url));
  let cli = spawnSync(process.execPath, [script, path.join(root, 'invocation.json')], { encoding: 'utf8' });
  assert.equal(cli.status, 0, cli.stdout + cli.stderr);
  assert(cli.stdout.includes('Live HTTP verification: unverified'));
  await json('invocation.json', { ...config, level: 3 });
  cli = spawnSync(process.execPath, [script, path.join(root, 'invocation.json')], { encoding: 'utf8' }); assert.equal(cli.status, 1);
  cli = spawnSync(process.execPath, [script], { encoding: 'utf8' }); assert.equal(cli.status, 2);
  console.log(`Conformance: ${count} boundary fixtures and CLI exit checks passed.`);
} finally { await rm(root, { recursive: true, force: true }); }
await import("./test-encoding-review.mjs");
