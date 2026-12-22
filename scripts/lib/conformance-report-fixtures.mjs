import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { OF_CONTEXT, writeAdopterExport } from './adopter-kit.mjs';
import { createContinuityBaseline } from './identifier-continuity.mjs';
import { validateConformance, levelGraphDiagnostics, recordReviewDigest } from './conformance.mjs';
import { sha256, filesUnder, readBounded } from './conformance-report-io.mjs';
import { GRAPH_RULE_MUTATIONS } from '../../tests/fixtures/graph-rule-mutations.mjs';
export const EXPORT_VARIANTS = ['export-valid','export-shape','export-graph','export-naming','export-jsonld','export-parity','export-warning','export-level3','export-level3-missing',
  'export-inventory', 'export-profile-floor', 'export-profile-path', 'export-template', 'export-crosswalks', 'export-retired-target'];
export const diagnosticCode = (message, check) => /^\[([^\]]+)\]/.exec(message)?.[1] || `CF-${check.toUpperCase()}`;
const unique = values => [...new Set(values)].sort();
export async function fixtureResults(directory, { specRoot, evaluationAsOf }) {
  const outcomes = [], generated = [];
  const version = JSON.parse(await readFile(path.join(specRoot, 'package.json'), 'utf8')).version;
  const [major, minor] = version.split('.').map(Number);
  const appliesTo = `obligation-first >=${version} <${major}.${minor + 1}.0`;
  const original = { '@context': OF_CONTEXT, '@type': 'of:Authority', '@id': 'https://example.org/authority/a.json', organization: { '@type': 'gist:Organization', name: 'Synthetic conformance fixture' } };
  for (const variant of EXPORT_VARIANTS) {
    const base = path.join(directory, variant); await mkdir(base, { recursive: true });
    const save = async (name, value) => writeFile(path.join(base, name), JSON.stringify(value, null, 2) + '\n');
    const record = structuredClone(original);
    if (variant === 'export-shape') delete record.organization;
    if (variant === 'export-graph') record.jurisdiction = record['@id'];
    if (variant === 'export-naming') record['@id'] = record['@id'].replace('.json', '');
    if (variant === 'export-jsonld') record['@context'] = [OF_CONTEXT, 'https://example.org/remote-context'];
    if (variant === 'export-warning') record.private_tag = 'Synthetic fallback warning';
    const recordsByKind = { authorities: [record] };
    if (variant === 'export-profile-floor' || variant === 'export-retired-target') {
      recordsByKind.tombstones = [{ '@context': OF_CONTEXT, '@type': 'of:Tombstone',
        '@id': 'https://example.org/authority/retired.json', deprecated: true, former_type: 'of:Authority' }];
    }
    if (variant === 'export-retired-target') recordsByKind.tombstones[0].replaced_by = ['https://example.org/authority/missing.json'];
    await writeAdopterExport({ recordsByKind, apiDir: path.join(base, 'api'), docsDir: path.join(base, 'docs'), generated: `${evaluationAsOf}T00:00:00Z` });
    if (variant === 'export-parity') await save('api/records/a.json', { ...record, notes: 'Altered individual copy' });
    const profile = { '@context': OF_CONTEXT, '@type': 'of:NamingProfile', profileVersion: '1.0.0', appliesTo, adopter: 'https://example.org/', entities: { Authority: { 'void:uriSpace': 'https://example.org/authority/', 'void:uriRegexPattern': '^https://example\\.org/authority/[a-z]+\\.json$', uriTemplate: 'https://example.org/authority/{slug}.json', crosswalks: [] } } };
    // The descriptive rule accepts sample-slug as required by the shared helper.
    profile.entities.Authority['void:uriRegexPattern'] = '^https://example\\.org/authority/[a-z-]+\\.json$';
    if (recordsByKind.tombstones) {
      profile.entities.Tombstone = { ...profile.entities.Authority };
      if (variant === 'export-profile-floor') profile.appliesTo = 'obligation-first >=0.5.0';
    }
    if (variant === 'export-template') delete profile.entities.Authority.uriTemplate;
    if (variant === 'export-crosswalks') delete profile.entities.Authority.crosswalks;
    await save('profile.jsonld', profile);
    await save('baseline.json', createContinuityBaseline({ adopter: profile.adopter, release: 'synthetic-v1', entries: [original, ...(recordsByKind.tombstones ?? [])].map(record => ({ record })) }));
    const config = { level: variant.startsWith('export-level3') ? 3 : 2, profile: 'profile.jsonld', profileManifest: { notApplicable: 'Synthetic fixture directly supplies profile bytes.' }, baseline: 'baseline.json', apiDir: 'api', kinds: ['authorities'], companions: { root: 'docs', dirs: { authorities: 'authority' } }, deprecated: { notApplicable: 'No separately published deprecated records in this synthetic fixture.' }, tombstones: { notApplicable: 'No retired IDs in the synthetic baseline.' } };
    if (variant === 'export-inventory') config.kinds.push('terms');
    if (recordsByKind.tombstones) {
      config.kinds.push('tombstones');
      config.companions.dirs.tombstones = 'tombstone';
      config.tombstones = 'included';
    }
    if (variant === 'export-profile-path' || variant === 'export-profile-floor') {
      const locator = variant === 'export-profile-path' ? '/elsewhere.jsonld' : '/.well-known/obligation-first-naming-profile.jsonld';
      const bytes = await readFile(path.join(base, config.profile));
      config.profileManifest = 'manifest.txt';
      await writeFile(path.join(base, config.profileManifest), [
        'profile-path: ' + locator, 'profile-version: ' + profile.profileVersion,
        'profile-sha256: ' + sha256(bytes), 'profile-bytes: ' + bytes.length,
        'adopter: ' + profile.adopter, 'spec: obligation-first',
        'spec-version-range: ' + profile.appliesTo.slice('obligation-first '.length),
        'canonical-url: ' + new URL(locator, profile.adopter).href, '',
      ].join('\n'));
    }
    if (variant === 'export-level3') {
      config.level3Review = 'review.json';
      await save('review.json', { reviewer: 'synthetic-owner', reviewed: evaluationAsOf, evidence: 'Synthetic applicability evidence.', profileSha256: sha256(await readFile(path.join(base, 'profile.jsonld'))), records: [{ id: record['@id'], recordSha256: recordReviewDigest(record), crosswalks: {} }], standardIdentifier: { notApplicable: 'Synthetic source publishes no standard legal identifier.' } });
    }
    await save('invocation.json', config);
    const files = await filesUnder(base), before = new Map();
    for (const file of files) before.set(file, sha256(await readBounded(path.join(base, file))));
    const result = await validateConformance(config, { baseDir: base, specRoot, evaluationAsOf });
    for (const file of files) {
      if (sha256(await readBounded(path.join(base, file))) !== before.get(file)) throw new Error('FIXTURE_INPUT_CHANGED');
      generated.push({ path: `${variant}/${file}`, sha256: before.get(file) });
    }
    outcomes.push({ id: variant, evaluation_as_of: evaluationAsOf, actual_errors: unique(result.checks.flatMap(check => check.failures.map(message => diagnosticCode(message, check.name)))), actual_warnings: unique(result.warnings.map(item => item.code)) });
  }
  const enginePair = kind => [{ rel: 'term.json', record: {
    '@type': 'of:Term', '@id': 'https://example.org/term', executableEncoding: [
      { kind: 'catala', uri: 'https://example.org/a' }, { kind, uri: 'https://example.org/b' }
    ]
  } }];
  const duplicateEngine = { code: 'OF-GRAPH-DUPLICATE-ENGINE', valid: enginePair('blawx'), invalid: enginePair('catala') };
  for (const fixture of [...GRAPH_RULE_MUTATIONS, duplicateEngine]) for (const polarity of ['positive','negative']) {
    const entries = structuredClone(polarity === 'positive' ? fixture.valid : fixture.invalid), before = JSON.stringify(entries);
    const errors = levelGraphDiagnostics(entries, { asOf: '2026-12-09' }).map(item => item.code);
    if (JSON.stringify(entries) !== before) throw new Error('FIXTURE_INPUT_CHANGED');
    const file = `graph-${fixture.code}-${polarity}.json`; await writeFile(path.join(directory, file), before, { mode: 0o600 });
    generated.push({ path: file, sha256: sha256(before) });
    outcomes.push({ id: `graph/${fixture.code}/${polarity}`, evaluation_as_of: '2026-12-09', actual_errors: unique(errors), actual_warnings: [] });
  }
  return { outcomes, generated };
}
