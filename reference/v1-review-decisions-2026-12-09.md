# V1 review decisions and remaining work

Decision date: December 9, 2026. Scope: Obligation-First G2/G4/G8 review and the steward's completed finding-by-finding walkthrough. Baseline local commit f761976, version 0.6.7. This is the durable decision/next-work index; the [original matrix](reviews/v1-g2-g4-g8-2026-12-09/matrix.md) and [findings](reviews/v1-g2-g4-g8-2026-12-09/findings.md) remain dated baseline observations. The [disposition record](reviews/v1-g2-g4-g8-2026-12-09/dispositions.md) records each accepted successor. Implementation, fixtures, candidate preparation and delivery remain deferred. No commit or push is authorized.

## Decisions

| Finding | Accepted disposition | Remaining work |
|---|---|---|
| F01 | Correct Level 1: adopter-local permanent record IDs; shared canonical vocabulary types/context. Protocol wording corrected. | Candidate compatibility/claim review; do not rename adopter IDs |
| F02 | Deprecate violationOf for new authoring in the next candidate, after bounded known-adopter compatibility checks. Preserve schema/context/vocabulary/fingerprint/data acceptance. | Integrate deprecation/discovery in later candidate; no automatic conversion or newly inferred inverse semantics |
| F03 | Profile-declared applicable crosswalks govern Level 3; table supplies recommended defaults. Retain standard legal-identifier round-trip requirement where available. | Conformance integration and exact candidate applicability/compatibility evidence |
| F04 | Warn for unmapped JSON-LD keys falling back into OF vocabulary. Explicitly mapped extensions remain accepted; no pass/fail change. | Warning implementation and effective-context boundary fixtures |
| F05 | One complete conformance entry point reusing existing validators, with actual record/profile matching and all declared emitted surfaces/checks. | Runner composition, missing checks and coverage controls |
| F06 | Separate same-record relocation, retirement/Tombstones and reviewed removal. Retain the explicit reviewed-removal exception. No hosting-duration promise. | Local continuity versus live HTTP reporting and boundary controls |
| F07 | Preserve legacy Proceeding issuedBy hearing spelling and exact directional forward-list consistency. Parent/grounding-only assertions do not force forward lists. | Boundary fixtures and precise field/check coverage; no inferred links |
| F08 | Enacted replacement is distinct from its operative effect. supersedes does not establish predecessor cessation; pending scope/conditions remain current information. | Delayed/conditional boundary fixtures and production-need review for any missing structured qualification |
| F09 | Preserve endpoint requirements; accurately describe main-push-only HEAD subset and separate hosted verification. CI description corrected. | Complete route/MIME/content/byte inventory integration and network controls |
| F10 | Select versioned machine-readable conformance evidence plus concise human summary, binding exact sources/inputs, dirty content, as-of and completion/manual outcomes. | Report schema, runner integration and failure/integrity fixtures |
| F11 | Reconcile new candidate's current-facing protocol, README, crosswalk, site and discovery with accepted gates; no maintenance guarantees. Preserve historical releases and contribution governance. | Coherent candidate reconciliation and release packaging after separate selection |
| F12 | Correct fabrication-rejection overclaim; evidence adequacy remains source review. Queue warning-only syntactic authority self-reference diagnostic; preserve legitimate fragments and outcomes. | Warning implementation and boundary fixtures; no automatic fabrication finding or stronger rejection |

## Owning implementation briefs

The [maintenance queue](maintenance-queue.md#december-9-v1-review-implementation-queue) owns deferred F04-F12 execution and acceptance details. The [report brief](reviews/v1-g2-g4-g8-2026-12-09/report-contract.md), [Colorado example](delayed-replacement-colorado.md), [endpoint scope](endpoint-verification-scope.md), [deprecation record](deprecations.md) and [candidate reconciliation brief](v1-candidate-reconciliation.md) carry the detailed selected requirements.

## Suggested execution sequence

1. Select a bounded G2/G4 implementation tranche: complete requirement-to-fixture mapping, implement the two warning-only diagnostics, add F06-F08 boundary coverage, and compose existing checks with actual record/profile and emitted-surface validation. Reuse existing fixtures/checks where they already prove the behavior. No broad schema expansion is selected.
2. Implement the selected F10 report schema, run binding, aggregation and integrity controls with the composed checks; retain manual/unsupported outcomes and explicit as-of. Develop the F09 endpoint verification changes in the G3 owning scope. Do not infer live acceptance from mocked network tests or local reports.
3. Complete the other accepted v1 gates: public-instructions-only clean onboarding (G1), pinned-standard LegalRuleML review (G5), released GuideCheck profile/verifier migration (G6), and controlled/offline endpoint plus site acceptance (G3). Run G7 compatibility against the actual final candidate and exact owner inputs, not a version-only substitution.
4. When separately selected, prepare the coherent F11 candidate with exact version/date/notes, discovery reconciliation, normal packaging, required review and full applicable checks. Preserve every historical release and applicable contribution governance. Publication, hosted byte/provenance and browser evidence remain separate subsequent actions.

This ordering is a recommendation for the next selection, not authorization to begin implementation. A production representation gap still needs the existing source-owner and second-adopter evidence before any shared extension. No new corpus acquisition, human verification, legal currentness or applicability conclusion follows from this walkthrough.

## Gate and repository state

All findings have accepted dispositions, but G2/G4/G8 remain pending implementation/final evidence; the other accepted gates remain open as documented in ROADMAP.md. Documentation corrections are not a v1 release or conformance award. No maintenance, update, support, uptime, hosting-duration or parallel-maintenance guarantee is made.

The working protocol intentionally differs from immutable v0.6.7. Contract validation therefore reports the two expected PROTOCOL.md digest mismatches in that release's manifest.json and sha256.txt. Do not edit those historical files to remove the mismatch; a new candidate must bind the revised source. Original verification.json and inventory.json describe the initial review baseline; subsequent dispositions and the walkthrough verification receipt describe later working-source changes.

Original review evidence and accepted briefs remain under reference/. The ignored readiness handoff still contains unprocessed G1/G3/G5/G6/G7 and release work; it remains temporary until that work is processed or transferred. Nothing was staged, committed, pushed, tagged, released or deployed during this walkthrough. The prior f761976 documentation commit remains unpushed.

## Subsequent F04/F12 implementation selection

After the walkthrough, the steward selected F04 and F12 warning-only diagnostics and boundary fixtures and authorized scoped local commits, with no push. These diagnostics are implemented and locally verified; see [their contract](record-warning-diagnostics.md) and [implementation-only receipt](reviews/record-warning-diagnostics-2026-12-09.json). The original walkthrough status above remains dated evidence. Other implementation, candidate preparation and v1 gates remain pending.

Local implementation commit: 2ef5ac3654c6f1c291a5899b138dc42a7a923ee4 (unpushed). It preserves the prior source/package acceptance contract and excludes the uncommitted walkthrough documentation. Verification: full implementation-only candidate suite passed; detailed boundary suite has 45 cases. The documentation tranche still needs release-compatible candidate preparation before its protocol digest can be bound by a new package.

## Subsequent F05 implementation selection

The steward selected the complete local conformance invocation, actual-record/profile checks and boundary fixtures, authorizing local commits without a push. Implementation commit: e314862b92176a1868e57dcdfb7eb9cfa48640f3 (unpushed). The [invocation contract](conformance-invocation.md) documents explicit surface coverage, fixed check composition, profile-driven Level 3 supplied review inputs, warning/error separation and limits. The [verification receipt](reviews/conformance-invocation-2026-12-09.json) binds the implementation-only candidate: all 57 boundary fixtures plus CLI exit checks and the full suite passed. Existing standalone validation outcomes, reviewed removal and warning-only diagnostics are preserved.

F10's versioned final report/evidence runner, source/legal judgments, exact v1 candidate gates and hosted acceptance remain pending. The earlier uncommitted protocol/review tranche is excluded from this implementation commit; historical release artifacts remain unchanged and the known working-tree protocol digest mismatch remains.

## Subsequent F06 implementation selection

The steward selected the local identifier continuity/live HTTP distinction and boundary fixtures, preserving reviewed removal and release-pinned artifacts, with local commits authorized and no push. Implementation commit: 7db312c34211e8df1eca9d6aa377373c32191b4a (unpushed). The [continuity/HTTP contract](identifier-continuity-and-http.md) records the detailed local result, explicit local-only reviewed-removal labels, always-unverified HTTP result from local validators and a separate supplied-observation evaluator. Existing local failure arrays and exit outcomes remain unchanged.

The [verification receipt](reviews/identifier-continuity-http-2026-12-09.json) binds the exact implementation-only candidate: 57 new continuity/HTTP boundaries, the conformance fixtures and the full suite passed. All HTTP observations are synthetic; no route request or owner mutation occurred. F09 live endpoint collection, F10 final evidence/report work and exact v1 acceptance remain pending. Earlier protocol/review edits remain uncommitted with their known release-digest mismatch; no pinned or historical release artifact changed in F06.

## Subsequent F07 boundary-fixture selection

The steward selected boundary fixtures for legacy Proceeding issuedBy, current heardBy and directional inverse checks, preserving parent-only acceptance and release-pinned artifacts, with local commits authorized and no push. Local commit: 6df9c9ac0750b392fe19c9b84ac59ce1ff4edbc7 (unpushed). The [boundary contract](legacy-directional-boundaries.md) distinguishes hearing compatibility, issuer semantics, conditional forward-list consistency, independent parent/grounding validation and fingerprint capture scope.

The [verification receipt](reviews/legacy-directional-boundaries-2026-12-09.json) binds the exact test/documentation candidate: 69 real-schema boundary cases across shared/adopter/example graph paths, hearing JSON-LD round trips, input preservation and the full suite passed. The existing 28-diagnostic paired inventory and independent relation-capture inventory remain in use. No validator, schema, context, release-pinned artifact or adopter record changed. Earlier protocol/review edits remain uncommitted with their known release-digest mismatch. Other v1 gates and implementation tranches remain pending.

## Subsequent F08 boundary-fixture selection

The steward selected delayed/conditional replacement boundary fixtures, including retained Colorado scope distinctions, preserving the wouldSupersede guard, unknown states and release-pinned artifacts, with local commits authorized and no push. Local commit: 2be748e7996395265346871351bd0051431489a6 (unpushed). The [boundary contract](delayed-replacement-boundaries.md) separates replacement enactment, scoped delayed/conditional effects, independent old-duty support, enforcement, historical snapshots and current pending information.

The [verification receipt](reviews/delayed-replacement-boundaries-2026-12-09.json) binds the exact fixture/documentation candidate: 41 cases and the full suite passed. The supported operative old-duty case and conditional implementing-order case are synthetic, not Colorado findings. Colorado general commencement, enumerated upon-passage exceptions, consequential-decision cutoff and unresolved predecessor history remain separate at a December 9 scenario date without renewing September 5 evidence. Existing evaluators and original Colorado source/served bytes remain unchanged. No production serializer, source refresh, shared schema extension or v1 acceptance is supplied; the second-adopter production threshold remains required. Earlier protocol/review edits remain uncommitted with their known release-digest mismatch.

## Subsequent F09 implementation selection

The steward selected complete endpoint verification with route/MIME/artifact-byte boundary fixtures, preserving release-pinned artifacts, with local commits authorized and no push. Local commit: d70e0e86829dcd5748d23d2f96a1a8cdaab08d5d (unpushed). The [verifier contract](canonical-endpoint-verification.md) documents the reconciled 108-route canonical inventory, bounded GET/content/MIME/digest checks, distinct local-checkout and immutable tag/revision modes, reused hosted-verifier helpers and explicit excluded claims.

The [verification receipt](reviews/canonical-endpoint-verification-2026-12-09.json) binds the implementation-only candidate: 51 endpoint boundary cases, existing hosted-verifier regressions and the full suite passed. All endpoint/source responses are synthetic; no live run or GitHub source acceptance is claimed. The existing main-push-only workflow gate remains unchanged, and the probe script will perform broader checks when invoked after a later authorized delivery. Served/pinned artifacts, schemas, contexts, original examples and historical packages remain unchanged. Earlier protocol/review edits remain uncommitted with their known release-digest mismatch. Final F10 reports, hosted acceptance, provider/browser evidence and release preparation remain separate.

## Subsequent F10 implementation selection

The steward selected F10 implementation and scoped local commits, with no push. Commit 2b520f7cb41d0f253e960f4c56d8bce6a01b4d5a implements the versioned whole-run report/request schemas, requirement/fixture inventories and F05-composing runner described in the [report contract](contracts/conformance-report-v1.md). The [verification receipt](reviews/conformance-report-runner-2026-12-09.json) binds 62 failure/integrity controls, an 81-check/fixture complete synthetic report, retained-byte/private-replay verification and a passing full implementation-only suite.

Exact spec/verifier/input/dependency identity, explicit evaluation dates, pending/manual/unsupported outcomes, warning-only diagnostics, independent coverage and safe persistence remain distinct. Development/archive runs do not award conformance; clean-checkout onboarding is explicitly unsupported here. These tests do not complete actual v1/three-adopter gates, human attestation, hosted/provider/browser acceptance or release preparation. Release-pinned artifacts are excluded, and the earlier uncommitted protocol/review tranche retains its known digest mismatch.

## Subsequent F11 candidate preparation

The steward selected F11 reconciliation and local commits without pushing. The local v0.6.8 draft reference candidate, dated December 9, carries the accepted protocol/review corrections and current discovery reconciliation. The [execution inventory](reviews/candidate-reconciliation-2026-12-09.md) owns the surface diff, governance assessment and exact validation receipt. Historical release packages and original dated review outcomes remain unchanged. The original walkthrough digest mismatch above describes that earlier unbundled state; the new candidate binds the corrected source without rewriting v0.6.7. Final v1 gates, public delivery, hosted/provider/browser acceptance and any required governance notice remain separate.
