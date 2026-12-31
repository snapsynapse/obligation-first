import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { sha256 } from './conformance-report-io.mjs';

// Content pins bind one pre-release cohort, independently of mutable owner refs.
// Store counts and hashes here. Individual exclusions stay with the owner.
export const pins = JSON.parse(readFileSync(new URL('./v1-candidate-pins.json', import.meta.url)));
export const scopeFile = 'candidate-exclusions.json';
export const scopeSurface = 'source-assertions';
export const scopeKind = 'candidate-exclusions';
export const inventoryDigest = pairs => sha256(JSON.stringify(pairs.sort()));

export function scopedInputs({ inputs, scope, spec }) {
  // The initial three-adopter 1.0.0 cohort must stay scoped even if all
  // profiles are reserialized or the declaration files disappear.
  if (scope.semantics_profile === 'v1-candidate' && spec?.version === '1.0.0' &&
      Object.keys(pins).every(owner => scope.owners.includes(owner))) return true;
  return inputs.some(i => i.kind === scopeKind || (['profile', 'profile-manifest'].includes(i.kind) &&
    Object.values(pins).some(p => p.profile === i.sha256 || p.manifest === i.sha256)));
}

// The successor changes only the PubLedge export inventory. Keep the
// original pins immutable so previously retained reports replay unchanged.
const successor = {
  ...pins,
  publedge: {
    ...pins.publedge,
    candidate: 'e4cab0dc889ae0177e7e48fc50231b8fc85f6f134df9e143022eaf21dc8d57ef',
  },
};

function ownerDigest(report, owner) {
  const inputs = report.inputs.filter(i =>
    i.owner === owner && i.kind !== scopeKind && i.kind !== 'manual-evidence');
  return inventoryDigest(inputs.map(i => [i.path.replace(/^files\//, ''), i.sha256]));
}

function checkIdentities(report, owners) {
  const expected = [...owners, 'spec', 'verifier'].sort();
  const sources = report.sources ?? [];
  const git = owner => sources.find(s => s.owner === owner)?.identity;
  const oid = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
  if (!isDeepStrictEqual(sources.map(s => s.owner).sort(), expected) ||
      sources.some(s => s.role !== (owners.includes(s.owner) ? 'adopter' : s.owner)) ||
      sources.some(({ identity: i }) => i?.kind !== 'git' || i.dirty !== false || !oid(i.revision) || !oid(i.tree)) ||
      git('spec').revision !== git('verifier').revision || git('spec').tree !== git('verifier').tree)
    throw new Error('CANDIDATE_SCOPE_IDENTITY');
}

export function candidateScope(report, cohort = pins, next = successor) {
  if (!scopedInputs(report)) return [];
  // A fresh development replay also uses the successor if its bytes
  // match. Exact-source is unavailable for the original rehearsal.
  const updated = ownerDigest(report, 'publedge') === next.publedge.candidate;
  if (updated) cohort = next;
  const exact = updated && report.scope.mode === 'exact-source';
  if ((!exact && report.scope.mode !== 'development') || report.scope.semantics_profile !== 'v1-candidate' ||
      (report.accepted_level !== null && !(exact && report.accepted_level === 2 &&
        report.complete === true && report.status === 'pass')) || report.spec?.version !== '1.0.0' ||
      !isDeepStrictEqual(report.scope.owners.slice().sort(), Object.keys(cohort).sort()) ||
      report.inputs.filter(i => i.kind === scopeKind).length !== 3) throw new Error('CANDIDATE_SCOPE_MODE');
  if (exact) checkIdentities(report, Object.keys(cohort));
  return Object.entries(cohort).map(([owner, pin]) => {
    const inputs = report.inputs.filter(i => i.owner === owner && i.kind !== 'manual-evidence');
    const ledger = inputs.find(i => i.kind === scopeKind);
    const data = inputs.filter(i => i.kind !== scopeKind);
    const inventory = ownerDigest(report, owner);
    const runs = report.scope.runs.filter(r => r.owner === owner);
    if (runs.length !== 1 || runs[0].level !== 2 || inventory !== pin.candidate ||
        !data.some(i => i.kind === 'profile' && i.sha256 === pin.profile) ||
        !data.some(i => i.kind === 'profile-manifest' && i.sha256 === pin.manifest) ||
        ledger?.sha256 !== pin.exclusions || ledger.path !== 'files/' + sha256(scopeFile))
      throw new Error('CANDIDATE_SCOPE_STALE');
    return { run: runs[0].id, surface: scopeSurface, rationale: {
      input_ref: ledger.id, sha256: ledger.sha256, counts: { ...pin.counts },
      assertions: Object.values(pin.counts).reduce((a, b) => a + b, 0)
    } };
  });
}

export function verifyScope(report, cohort = pins) {
  const actual = report.scope.excluded.filter(row => row.surface === scopeSurface);
  if (!isDeepStrictEqual(actual, candidateScope(report, cohort))) throw new Error('REPORT_CANDIDATE_SCOPE');
}

export function scopeSummary(report) {
  const rows = report.scope.excluded.filter(row => row.surface === scopeSurface);
  return rows.map(({ run, rationale }) =>
    'Excluded from source acceptance for ' + run + ': ' + rationale.assertions +
    ' assertions (' + rationale.input_ref + '). Structural inventory unchanged.\n').join('');
}
