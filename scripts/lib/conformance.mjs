import { readFile, readdir, lstat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  OBLIGATION_TYPES, obligationFirstType, recordTypes,
  loadRecordDir, loadSchemas, validateRecordShapes, validateRecordGraphDetailed, validateAdopterExport,
} from './adopter-kit.mjs';
import { validateJsonLdRecordsDetailed } from './jsonld-contract.mjs';
import { validateIdentifierContinuityDetailed } from './identifier-continuity.mjs';
import { hasCanonicalProfileLocation, validateNamingProfileDocument, REQUIRED_MANIFEST_KEYS } from '../validate-naming-profile.mjs';
import { parseKeyValueManifest } from './manifest.mjs';
import { profileRange as range, parseVersion } from './version-range.mjs';
import { checkLayout, mappedParity, separateCategoryIndex } from './conformance-layout.mjs';

// Applies to composed Level 2/3 checks, including the registered graph pairs.
export function levelGraphDiagnostics(entries, options) {
  const failures = validateRecordGraphDetailed(entries, options);
  for (const { record, rel } of entries) {
    const type = obligationFirstType(record);
    if (type !== 'of:Term' && !OBLIGATION_TYPES.has(type)) continue;
    const engines = new Set();
    for (const encoding of [record.executableEncoding].flat()) {
      const kind = encoding?.kind;
      if (!kind || kind === 'other') continue;
      if (engines.has(kind)) failures.push({
        code: 'OF-GRAPH-DUPLICATE-ENGINE', rel, field: 'executableEncoding',
        message: `${rel}: executableEncoding repeats engine ${kind}`,
      });
      engines.add(kind);
    }
  }
  return failures;
}

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
export const CONFORMANCE_CHECKS = Object.freeze([
  'inventory', 'profile', 'record-naming', 'shape', 'graph', 'jsonld', 'export-parity', 'identifier-continuity', 'level3',
]);
const KIND_TYPE = {
  authorities: 'Authority', jurisdictions: 'Jurisdiction', parties: 'Party', instruments: 'Instrument',
  terms: 'Term', obligations: 'Obligation', obligationCategories: 'ObligationCategory', proceedings: 'Proceeding',
  allegations: 'Allegation', determinations: 'Determination', tombstones: 'Tombstone',
};
const standardIdentifiers = new Set(['eli_uri', 'akn_uri', 'ecli_uri', 'urn_lex', 'neutral_citation']);
const text = value => typeof value === 'string' && value.trim().length > 0;
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const sha = value => createHash('sha256').update(value).digest('hex');
export const recordReviewDigest = record => sha(JSON.stringify(record));
const entity = record => OBLIGATION_TYPES.has(obligationFirstType(record)) ? 'Obligation' : obligationFirstType(record)?.slice(3);
const json = async file => JSON.parse(await readFile(file, 'utf8'));
const sameKeys = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());

// Only emitted vocabulary counts. Compare the v0.5.0 (5665e57) and v0.6.0
// schemas by type: e.g. Instrument already had effective and enforcement_status.
const provenance06 = ['source_citation', 'source_locator', 'source_version', 'language',
  'evidence_type', 'retrieved', 'verified', 'asserted_by_adopter', 'describesSameEntityAs'];
const scopes06 = ['territorial_scope', 'institutional_scope'];
const lifecycle06 = ['lifecycle_status', 'operative_status', 'computed_as_of', 'full_enforcement', 'sunset', 'binding_basis'];
const fields06 = {
  Authority: [...scopes06, 'roles'],
  Instrument: [...scopes06, ...lifecycle06, 'normative_force', 'administeredBy', 'regulatedBy',
    'enforcedBy', 'amends', 'repeals', 'embodies_determination', 'parties', 'actor_roles'],
  Term: [...lifecycle06, 'amends', 'summary', 'effective', 'enforcement_status'],
  Obligation: [...scopes06, ...lifecycle06, 'isCategorizedBy', 'duty_holders', 'owed_to',
    'duty_holder_roles', 'owed_to_roles', 'actor_roles', 'applicability', 'recognized_by',
    'imposed_by', 'grounds', 'triggers', 'effective', 'enforcement_status'],
  ObligationCategory: ['deprecated', 'replaced_by'],
  Proceeding: [...scopes06, 'heardBy', 'parties', 'actor_roles'],
  Allegation: [...scopes06, 'allegedly_violates', 'asserted_by_party', 'related_to_party'],
  Determination: [...scopes06, 'constrains', 'vacates', 'imposes', 'recognizes', 'resulting_instrument', 'summary'],
};

function vocabulary06(record) {
  const type = entity(record);
  if (['Tombstone', 'Party', 'Jurisdiction'].includes(type)) return type;
  if (!Object.hasOwn(fields06, type)) return;
  if (obligationFirstType(record) === 'of:Obligation') return 'of:Obligation';
  if (type === 'Term' && recordTypes(record).includes('gist:ContractTerm')) return 'gist:ContractTerm';
  if (object(record.jurisdiction) && (record.jurisdiction['@type'] === 'of:Jurisdiction' ||
      scopes06.some(key => Object.hasOwn(record.jurisdiction, key)))) return 'jurisdiction';
  if (type === 'Authority') {
    const basis = record.authority_basis;
    if (Array.isArray(basis)) return 'authority_basis array';
    if (object(basis) && (Object.hasOwn(basis, 'source_citation') || Object.hasOwn(basis, 'source_locator'))) return 'authority_basis provenance';
  }
  if (Array.isArray(record.issuedBy) && ['Instrument', 'Determination', 'Proceeding'].includes(type)) return 'issuedBy array';
  return [...provenance06, ...fields06[type]].find(key => Object.hasOwn(record, key));
}
function safeRelative(value) {
  return text(value) && !path.isAbsolute(value) && !value.split(/[\\/]/).some(part => !part || part === '..' || part === '.');
}
function reason(value) { return object(value) && Object.keys(value).length === 1 && text(value.notApplicable); }

// The existing record walker ignores symlinks. A complete declared surface
// must reject them rather than silently omit records from this invocation.
async function loadSurface(dir) {
  async function inspect(file) {
    const stat = await lstat(file);
    if (stat.isSymbolicLink()) throw new Error(`symlink in declared record surface: ${file}`);
    if (stat.isDirectory()) for (const entry of await readdir(file)) await inspect(path.join(file, entry));
  }
  await inspect(dir);
  return loadRecordDir(dir);
}

/** Local deterministic checks only. No network, publication, or legal attestation. */
export async function validateConformance(config, { baseDir = process.cwd(), specRoot = repoRoot, evaluationAsOf } = {}) {
  const checks = CONFORMANCE_CHECKS.map(name => ({ name, status: 'not-run', failures: [] }));
  const result = { checks, failures: [], warnings: [], recordCount: 0 };
  const run = async (name, action) => {
    const check = checks.find(item => item.name === name);
    try {
      const failures = await action();
      check.failures.push(...failures);
      check.status = failures.length ? 'fail' : 'pass';
    } catch (error) { check.failures.push(error.message); check.status = 'fail'; }
  };
  const finish = () => {
    result.failures = checks.flatMap(check => check.failures.map(failure => `${check.name}: ${failure}`));
    return result;
  };
  const resolve = value => path.resolve(baseDir, value);
  let aggregate = [], flat = [], deprecated = [], companion = [], profile, profileBytes, baseline;
  await run('inventory', async () => {
    const failures = [];
    if (!object(config)) throw new Error('invocation must be an object');
    const allowed = ['level', 'profile', 'profileManifest', 'baseline', 'apiDir', 'kinds', 'companions', 'deprecated', 'tombstones', 'level3Review', 'layout'];
    for (const key of Object.keys(config)) if (!allowed.includes(key)) failures.push(`unknown invocation field ${key}`);
    if (![2, 3].includes(config.level)) failures.push('level must explicitly be 2 or 3');
    for (const key of ['profile', 'baseline', 'apiDir']) if (!text(config[key])) failures.push(`missing ${key} path`);
    if (!Array.isArray(config.kinds) || !config.kinds.length || new Set(config.kinds).size !== config.kinds.length || config.kinds.some(kind => !Object.hasOwn(KIND_TYPE, kind))) failures.push('kinds must be a nonempty unique inventory of known export kinds');
    if (!text(config.profileManifest) && !reason(config.profileManifest)) failures.push('profileManifest needs a path or explicit notApplicable reason');
    if (!reason(config.companions) && !(object(config.companions) && text(config.companions.root) && object(config.companions.dirs))) failures.push('companions needs root/dirs or explicit notApplicable reason');
    if (!reason(config.deprecated) && !(Array.isArray(config.deprecated) && config.deprecated.length && config.deprecated.every(text) && new Set(config.deprecated).size === config.deprecated.length)) failures.push('deprecated needs unique record directories or explicit notApplicable reason');
    if (config.tombstones !== 'included' && !reason(config.tombstones)) failures.push('tombstones needs included or explicit notApplicable reason');
    if (config.level === 3 && !text(config.level3Review)) failures.push('Level 3 requires level3Review path');
    if (config.level === 2 && config.level3Review !== undefined) failures.push('level3Review is only accepted for Level 3');
    if (failures.length) return failures;
    if (config.layout !== undefined) await checkLayout(config, baseDir);
    profileBytes = await readFile(resolve(config.profile));
    profile = JSON.parse(profileBytes.toString('utf8'));
    baseline = await json(resolve(config.baseline));
    if (baseline.manifest_version !== 1 || !text(baseline.baseline_release) || !Array.isArray(baseline.identifiers) || !baseline.identifiers.length || !Array.isArray(baseline.reviewed_retirements)) failures.push('baseline must be an explicit nonempty continuity baseline with reviewed_retirements');
    const baselineIds = new Set();
    for (const item of baseline.identifiers || []) {
      if (!text(item.id) || !text(item.type) || !['active', 'tombstone'].includes(item.state) || baselineIds.has(item.id)) failures.push('invalid or duplicate baseline identifier');
      baselineIds.add(item.id);
    }
    if (baseline.adopter !== profile.adopter) failures.push('baseline adopter differs from profile');
    const apiDir = resolve(config.apiDir);
    if (config.layout && (await lstat(path.join(apiDir, 'index.json'))).isSymbolicLink()) throw new Error('symlink in mapped API');
    const index = await json(path.join(apiDir, 'index.json'));
    if (!object(index.files) || !sameKeys(Object.keys(index.files), config.kinds) || !object(index.counts) || !sameKeys(Object.keys(index.counts), config.kinds)) failures.push('[OF-INVENTORY-KINDS] index files/counts differ from declared kinds');
    if (!object(index.files)) return failures;
    const fileNames = Object.values(index.files);
    if (new Set(fileNames).size !== fileNames.length || fileNames.some(file => !text(file) || path.basename(file) !== file || file.includes('\\') || file === 'index.json' || !file.endsWith('.json'))) failures.push('aggregate filenames must be unique safe JSON basenames');
    if (failures.length) return failures;
    const onDisk = (await readdir(apiDir, { withFileTypes: true })).filter(item => item.isFile() && item.name.endsWith('.json') && item.name !== 'index.json').map(item => item.name);
    if (!sameKeys(onDisk, fileNames)) return [...failures, 'aggregate JSON files differ from index inventory'];
    for (const [kind, file] of Object.entries(index.files)) {
      if (config.layout && (file !== kind + '.json' || (await lstat(path.join(apiDir, file))).isSymbolicLink())) throw new Error('invalid mapped aggregate');
      const body = await json(path.join(apiDir, file));
      if (!Array.isArray(body[kind]) || index.counts[kind] !== body[kind].length) { failures.push(`${kind}: missing array or incorrect count`); continue; }
      for (const record of body[kind]) {
        if (!object(record) || entity(record) !== KIND_TYPE[kind]) failures.push(`${kind}: record has wrong entity type`);
        aggregate.push({ kind, record, rel: `${file}:${aggregate.length}` });
      }
    }
    flat = await loadSurface(path.join(apiDir, 'records'));
    if (!reason(config.deprecated)) for (const dir of config.deprecated) {
      const entries = await loadSurface(resolve(dir));
      if (!entries.length) failures.push(`deprecated surface is empty: ${dir}`);
      if (entries.some(entry => entry.record?.deprecated !== true)) failures.push(`deprecated surface has non-deprecated record: ${dir}`);
      deprecated.push(...entries);
    }
    if (!reason(config.companions)) {
      const expected = config.kinds.filter(kind => kind !== 'tombstones' || !config.layout?.tombstones);
      if (!sameKeys(Object.keys(config.companions.dirs), expected)) failures.push('companion dirs differ from declared kinds');
      const dirs = Object.values(config.companions.dirs);
      if (!dirs.every(safeRelative) || new Set(dirs).size !== dirs.length) failures.push('companion directories must be unique safe relative paths');
      if (failures.length) return failures;
      const root = resolve(config.companions.root);
      if (config.layout && ((await lstat(root)).isSymbolicLink() || dirs.some(d => !/^[a-zA-Z0-9_-]+$/.test(d)))) throw new Error('unsafe mapped companion directory');
      for (const [kind, dir] of Object.entries(config.companions.dirs)) {
        const entries = await loadSurface(path.join(root, dir));
        if (kind === 'obligationCategories' && config.layout?.categoryIndex) {
          companion.push(...separateCategoryIndex(entries, aggregate, profile.adopter, path.join(root, dir)));
        } else companion.push(...entries);
      }
    }
    for (const [surface, entries] of [['aggregate', aggregate], ['individual', flat], ['deprecated', deprecated], ['companion', companion]]) {
      const ids = new Set();
      for (const entry of entries) {
        if (!object(entry.record) || !text(entry.record['@id'])) { failures.push(`${surface}: invalid record or missing @id`); continue; }
        if (ids.has(entry.record['@id'])) failures.push(`${surface}: duplicate identifier ${entry.record['@id']}`);
        ids.add(entry.record['@id']);
      }
    }
    if (!aggregate.length || !flat.length) failures.push('empty export cannot establish conformance');
    const parity = entries => {
      const a = entries.map(entry => entry.record['@id']);
      const b = aggregate.map(entry => entry.record['@id']);
      return sameKeys(a, b);
    };
    if (!parity(flat)) failures.push('individual identifier inventory differs from aggregates');
    if (!reason(config.companions) && !parity(companion)) failures.push('companion identifier inventory differs from aggregates');
    const activeIds = new Set(flat.map(entry => entry.record['@id']));
    if (deprecated.some(entry => activeIds.has(entry.record['@id']))) failures.push('deprecated directories overlap individual corpus');
    const hasTombstones = [...flat, ...deprecated].some(entry => entity(entry.record) === 'Tombstone') || baseline.identifiers?.some(item => item.state === 'tombstone');
    if (hasTombstones && config.tombstones !== 'included') failures.push('Tombstones present in corpus/baseline but declared inapplicable');
    if (config.tombstones === 'included' && ![...flat, ...deprecated].some(entry => entity(entry.record) === 'Tombstone')) failures.push('declared Tombstone surface is empty');
    return failures;
  });
  // Do not convert blocked prerequisites into passes or run partial corpora.
  if (checks[0].status !== 'pass') return finish();
  const entries = [...flat, ...deprecated];
  const allSurfaces = [...aggregate, ...flat, ...deprecated, ...companion];
  result.recordCount = entries.length;
  await run('profile', async () => {
    const failures = await validateNamingProfileDocument(profile, config.profile, { schemaRoot: specRoot });
    const declaration = typeof profile.appliesTo === 'string' && profile.appliesTo.match(/^obligation-first\s+(.+)$/i);
    const parsedRange = declaration && range(declaration[1]);
    const version = parseVersion((await json(path.join(specRoot, 'package.json'))).version);
    if (!parsedRange || !parsedRange.test(version)) failures.push('profile appliesTo is invalid or excludes this validator version');
    else if (!parsedRange.excludesBelow([0, 6, 0])) {
      for (const { record, rel } of allSurfaces) {
        const feature = vocabulary06(record);
        if (feature) {
          failures.push(`[OF-PROFILE-VOCABULARY-FLOOR] ${rel}: ${feature} requires a profile floor of at least 0.6.0`);
          break;
        }
      }
    }
    if (parsedRange && !parsedRange.excludesBelow([1, 0, 0])) {
      const summaryOnly = allSurfaces.find(({ record }) =>
        obligationFirstType(record) === 'of:Allegation' && text(record.summary) && !Object.hasOwn(record, 'text'));
      if (summaryOnly) failures.push(`[OF-PROFILE-VOCABULARY-FLOOR] ${summaryOnly.rel}: a summary-only Allegation requires a profile floor of at least 1.0.0`);
    }
    if (text(config.profileManifest)) {
      const raw = await readFile(resolve(config.profileManifest), 'utf8');
      const lines = raw.split('\n').filter(line => line.trim());
      const manifest = parseKeyValueManifest(raw);
      if (lines.length !== Object.keys(manifest).length) failures.push('profile manifest contains duplicate keys');
      for (const key of REQUIRED_MANIFEST_KEYS) if (!text(manifest[key])) failures.push(`manifest missing ${key}`);
      if (manifest['profile-sha256'] !== sha(profileBytes) || manifest['profile-bytes'] !== String(profileBytes.length)) failures.push('profile sidecar hash/bytes stale');
      if (manifest['profile-version'] !== profile.profileVersion || manifest.adopter !== profile.adopter || manifest.spec !== 'obligation-first') failures.push('profile sidecar identity mismatch');
      const sideRange = range(manifest['spec-version-range']);
      if (!sideRange || sideRange.display !== parsedRange?.display) failures.push('profile sidecar version range mismatch');
      if (!hasCanonicalProfileLocation(manifest, profile.adopter)) {
        failures.push('[OF-PROFILE-CANONICAL-PATH] profile sidecar must declare the canonical well-known profile path and URL at the adopter origin');
      }
    }
    return failures;
  });
  await run('record-naming', async () => {
    const failures = [];
    for (const { record, rel } of allSurfaces) {
      const type = entity(record), rule = profile.entities?.[type];
      if (!rule) { failures.push(`${rel}: undeclared minted entity ${type || record['@type']}`); continue; }
      for (const asserted of recordTypes(record).filter(type => type.startsWith('of:'))) {
        if (asserted !== obligationFirstType(record) && !OBLIGATION_TYPES.has(asserted)) failures.push(`${rel}: unexpected additional OF type ${asserted}`);
      }
      try {
        if (!record['@id'].startsWith(rule['void:uriSpace']) || new RegExp(rule['void:uriRegexPattern']).exec(record['@id'])?.[0] !== record['@id']) failures.push(`${rel}: actual @id does not match ${type} naming rule: ${record['@id']}`);
      } catch { failures.push(`${rel}: invalid ${type} naming rule`); }
    }
    return failures;
  });
  const schemas = await loadSchemas(path.join(specRoot, 'schema'));
  await run('shape', async () => validateRecordShapes(allSurfaces, schemas).map(item => `${item.entry.rel}: ${item.message} ${JSON.stringify(item.errors)}`));
  await run('graph', async () => levelGraphDiagnostics(entries, { asOf: evaluationAsOf }).map(item => `[${item.code}] ${item.message}`));
  await run('jsonld', async () => {
    const output = await validateJsonLdRecordsDetailed(allSurfaces, { contextDocument: await json(path.join(specRoot, 'schema/context.jsonld')) });
    const seen = new Set();
    result.warnings = output.warnings.filter(warning => { const key = JSON.stringify(warning); if (seen.has(key)) return false; seen.add(key); return true; });
    return output.failures.map(item => `[${item.code}] ${item.message}`);
  });
  await run('export-parity', async () => config.layout
    ? mappedParity({ config, aggregate, flat, companion, resolve, kinds: KIND_TYPE, adopter: profile.adopter })
    : validateAdopterExport({ apiDir: resolve(config.apiDir),
    ...(reason(config.companions) ? {} : { docsDir: resolve(config.companions.root), companionDirs: config.companions.dirs }),
  }));
  await run('identifier-continuity', async () => {
    result.identifierContinuity = validateIdentifierContinuityDetailed(entries, baseline);
    return result.identifierContinuity.local.failures.map(item => `[${item.code}] ${item.message}`);
  });
  if (config.level === 2) {
    Object.assign(checks.find(check => check.name === 'level3'), { status: 'not-applicable', reason: 'Level 2 requested; Level 3 is not established.' });
  } else await run('level3', async () => {
    const review = await json(resolve(config.level3Review));
    const failures = [];
    if (!text(review.reviewer) || !/^\d{4}-\d{2}-\d{2}$/.test(review.reviewed || '') || !text(review.evidence) || review.profileSha256 !== sha(profileBytes)) failures.push('missing/stale profile-bound applicability review');
    if (!Array.isArray(review.records) || !sameKeys(review.records.map(item => item.id), entries.map(entry => entry.record['@id']))) return [...failures, 'applicability review must cover every current identifier exactly once'];
    for (const { record } of entries) {
      const item = review.records.find(item => item.id === record['@id']);
      if (item.recordSha256 !== recordReviewDigest(record)) failures.push(`${item.id}: stale record review`);
      const fields = profile.entities?.[entity(record)]?.crosswalks || [];
      if (!object(item.crosswalks) || !sameKeys(Object.keys(item.crosswalks), fields)) { failures.push(`${item.id}: review must account for exactly the profile-declared crosswalks`); continue; }
      for (const field of fields) {
        const disposition = item.crosswalks[field];
        if (!object(disposition) || !text(disposition.evidence) || !['required', 'not-applicable'].includes(disposition.status)) failures.push(`${item.id}: missing applicability/evidence for ${field}`);
        else if (disposition.status === 'required' && !(text(record[field]) || (Array.isArray(record[field]) && record[field].length && record[field].every(text)))) failures.push(`${item.id}: required applicable crosswalk ${field} absent`);
      }
    }
    const identifier = review.standardIdentifier;
    if (!reason(identifier)) {
      const record = entries.find(entry => entry.record['@id'] === identifier?.id)?.record;
      if (!record || !standardIdentifiers.has(identifier?.field) || !text(identifier?.value) || !text(identifier?.evidence) || ![record[identifier.field]].flat().includes(identifier.value)) failures.push('standard identifier requires actual emitted id/field/value and source evidence, or explicit notApplicable reason');
      // The composed JSON-LD check verifies round-trip preservation; this input
      // records source availability, not an authenticated legal attestation.
      if (checks.find(check => check.name === 'jsonld').status !== 'pass') failures.push('standard identifier round trip not established');
    }
    return failures;
  });
  return finish();
}
