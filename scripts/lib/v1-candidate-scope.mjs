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

export function candidateScope(report, cohort = pins) {
  if (!scopedInputs(report)) return [];
  if (report.scope.mode !== 'development' || report.scope.semantics_profile !== 'v1-candidate' ||
      report.accepted_level !== null || report.spec?.version !== '1.0.0' ||
      !isDeepStrictEqual(report.scope.owners.slice().sort(), Object.keys(cohort).sort()) ||
      report.inputs.filter(i => i.kind === scopeKind).length !== 3) throw new Error('CANDIDATE_SCOPE_MODE');
  return Object.entries(cohort).map(([owner, pin]) => {
    const inputs = report.inputs.filter(i => i.owner === owner && i.kind !== 'manual-evidence');
    const ledger = inputs.find(i => i.kind === scopeKind);
    const data = inputs.filter(i => i.kind !== scopeKind);
    const inventory = inventoryDigest(data.map(i => [i.path.replace(/^files\//, ''), i.sha256]));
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
