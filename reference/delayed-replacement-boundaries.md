# Delayed and conditional replacement boundaries

Scope: F08 adds offline fixtures around the existing graph, entity-agreement and qualified-time evaluators. No validator implementation, schema, context, original teaching record, production exporter or release-pinned artifact changes. These fixtures do not establish current Colorado applicability or predecessor history.

## Replacement and effect

The new [regression script](../scripts/test-delayed-replacement-boundaries.mjs) uses real record schemas and the shared/adopter graph paths. It also checks the existing entity-agreement conflicts and warnings, without rewriting input records.

A synthetic enacted successor uses supersedes while whole-Instrument operation and enforcement remain unknown. A hypothetical independently supported old duty remains operative at the fixed December 9, 2026 scenario date, and a new duty has a future January 1, 2027 effective date. The old duty's support is synthetic; it is not a Colorado finding. Parent Instrument state, child-duty state, replacement relationship and enforcement remain distinct. No child-Term defeats, rebuts or undercuts relation is inferred.

The existing wouldSupersede guard remains unchanged. Draft, proposed and amended Instrument fixtures retain accepted proposed-replacement assertions. Enacted, in-force, adopted and unknown-lifecycle fixtures cannot use wouldSupersede to represent a current pending effect. Adding supersedes alongside wouldSupersede does not bypass that guard. A proposed Instrument asserting supersedes retains the existing entity-stage conflict; this is an entity-agreement check, not a newly added graph rejection.

A future-effective duty claiming present operation still receives the existing OF-GRAPH-FUTURE-OPERATIVE diagnostic. A known predecessor lifecycle inconsistent with a whole-replacement label produces OF-LIFECYCLE-REVIEW as a warning. It requests source-owner review of disposition, scope and timing; it does not retire the predecessor, change operation/enforcement, or infer child defeat. Missing and explicit unknown predecessor lifecycle assertions remain unchanged and do not acquire a lifecycle label.

The historical proposal snapshot is evaluated separately at a fixed May 1 scenario date and remains unchanged when the current enacted snapshot is evaluated. Current pending effects remain represented separately in the scoped conditional fixture. Retaining history alone is not a substitute for preserving those qualifications in current information.

## Conditional date fixture

The [synthetic conditional-effect fixture](fixtures/replacement-boundaries-v1/conditional-effect.json) uses the existing [F14 offline contract](contracts/qualified-time-fixture-v1.md). Its subject is the synthetic new duty. Its condition is commencement of a required implementing order for that scope, not enactment of the replacement. It is not a Colorado commencement contingency.

Boundary cases preserve explicit subject, as-of, observation date, evidence locators and date precision. Unknown remains unknown even when branch dates agree; conflicted evidence remains conflicted. Satisfied/unsatisfied conditions select only the corresponding evidenced branch at the given as-of. Missing selected-branch evidence or date cannot borrow the other branch's value. Missing condition evidence or post-as-of observations cannot establish an earlier condition. Exact-day boundaries and month overlap retain the evaluator's existing date-comparison behavior.

The result is only a scoped date comparison. It does not determine whole-Instrument operation, predecessor cessation, enforcement, applicability or compliance. No general production condition object or qualified replacement edge is introduced.

## Colorado teaching scenario

The new [Colorado scope fixture](fixtures/replacement-boundaries-v1/colorado-scopes.json) reuses retained evidence documented in the existing [F14 contract](contracts/qualified-time-fixture-v1.md#colorado-boundary-not-a-historical-conclusion). The evidence boundary remains September 5, 2026. December 9, 2026 is an explicit scenario evaluation date, not a renewed observation or source review. The retained signed-act digest remains recorded as 87a8824f9071c63d2d47b736e414d28e216f5387ef5602484e53127bc94b283e; this tranche does not retrieve or reverify that source.

| Retained subject | Scoped date comparison at the scenario date | Preserved limit |
|---|---|---|
| Section 5(1) general commencement, excluding section 5(2) exceptions | Before January 1, 2027 | Not a universal whole-Instrument effective date |
| Section 5(2) enumerated upon-passage provisions | On or after the retained May 14, 2026 approval date | Preserve the enumerated scope across titles 6 and 10 and act sections 4, 5 and 6 |
| Section 5(3) consequential-decision cutoff | Before January 1, 2027 | A decision-date criterion, distinct from commencement |
| Predecessor operative history | Unknown | Section 1 replacement does not resolve commencement, intervening legislation or judicial orders |

The three dated cases read a retained specified date for their respective scopes. They do not assert a new condition of Colorado law. The predecessor history case remains unknown. Independent fixture-inventory assertions reject omitted exceptions, collapsed cutoff scope, general-date substitution even when the test assertion is changed to agree, and falsely renewed observation dates.

The original [Colorado evolution companion](../examples/colorado-evolution/README.md) is loaded without changing its bytes or fixed evidence boundary. It retains an enacted successor with supersedes, no universal effective field, no inferred predecessor lifecycle and unknown whole-Instrument operation/enforcement. The existing companion regression still checks the frozen historical record inventory/hashes and source/served parity.

## Verification and remaining boundary

Run from the repository root.

Literal
```bash
node scripts/test-delayed-replacement-boundaries.mjs
```

The 41 cases are imported by the existing hardening gate after the original Colorado preservation test. The [candidate receipt](reviews/delayed-replacement-boundaries-2026-12-09.json) binds the fixture/test bytes and full-suite output. Earlier protocol/review documentation remains outside this scoped implementation commit with its known v0.6.7 release-digest mismatch.

These are reference acceptance fixtures. They supply no new real owner record, consumer operation or failing production projection/round trip, and do not establish production serialization sufficiency. Any shared representation change still requires the [second-adopter production evidence and source-owner review](F14-contract-decision-2026-09-05.md#reopening-gate). Owner exports, legal source review, historical resolution, qualified production serialization and release preparation remain separate work.
