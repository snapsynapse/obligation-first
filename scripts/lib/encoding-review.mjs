import { recordReviewDigest } from './conformance.mjs';

// Support the manual MR-NORMATIVE-GAPS review. An engine label alone is not proof.
export function reviewOtherEngines(record, review) {
  const refs = [record.executableEncoding].flat().filter(ref => ref?.kind === 'other');
  if (refs.length < 2) return 'not-applicable';
  if (review?.id !== record['@id'] || review.recordSha256 !== recordReviewDigest(record) ||
      !Array.isArray(review.references) || review.references.length !== refs.length) return 'pending';
  const engines = new Set();
  for (const [index, ref] of refs.entries()) {
    const row = review.references[index];
    if (row?.uri !== ref.uri || typeof row.engine !== 'string' || !row.engine.trim() ||
        typeof row.evidence !== 'string' || !row.evidence.trim()) return 'pending';
    engines.add(row.engine.trim().toLowerCase());
  }
  return engines.size === refs.length ? 'supported' : 'rejected';
}
