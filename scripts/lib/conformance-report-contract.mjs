import { CONFORMANCE_CHECKS } from './conformance.mjs';
import { isDeepStrictEqual } from 'node:util';
export const RUN_REQUIREMENTS = ['RUN-SNAPSHOT','RUN-SOURCE-IDENTITY','RUN-FIXTURE-COVERAGE','RUN-OFFLINE','RUN-DEPENDENCIES','RUN-COMPONENTS'];
export function validateConformanceContract(requirements, fixtures) {
  const expected = [...CONFORMANCE_CHECKS.map(check => `CF-${check.toUpperCase()}`),'MR-SOURCE','MR-LEVEL3','MR-NORMATIVE-GAPS',...Array.from({ length: 8 }, (_, i) => `G${i + 1}`),...RUN_REQUIREMENTS].sort();
  if (requirements?.version !== '1.0.0' || fixtures?.version !== '1.0.0' || !Array.isArray(requirements.requirements) || !Array.isArray(fixtures.fixtures) || !isDeepStrictEqual(requirements.requirements.map(r => r.id).sort(), expected)) throw new Error('REQUIREMENT_COVERAGE');
  const defined = new Set(fixtures.fixtures.map(f => f.id));
  if (!defined.size || defined.size !== fixtures.fixtures.length) throw new Error('FIXTURE_COVERAGE');
  for (const fixture of fixtures.fixtures) if (!Array.isArray(fixture.expected_errors) || !Array.isArray(fixture.expected_warnings) || new Set([...fixture.expected_errors,...fixture.expected_warnings]).size !== fixture.expected_errors.length + fixture.expected_warnings.length) throw new Error('FIXTURE_COVERAGE');
  for (const requirement of requirements.requirements) {
    if (!requirement.source?.path || !requirement.source.section || !Array.isArray(requirement.fixtures) || new Set(requirement.fixtures).size !== requirement.fixtures.length || requirement.fixtures.some(key => !defined.has(key)) || (requirement.mode === 'automated' && !requirement.fixtures.length)) throw new Error('FIXTURE_COVERAGE');
  }
  const references = new Set(requirements.requirements.flatMap(r => r.fixtures));
  if (!isDeepStrictEqual([...references].sort(), [...defined].sort())) throw new Error('FIXTURE_COVERAGE');
}
