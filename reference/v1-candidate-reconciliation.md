# V1 candidate documentation and discovery reconciliation

Decision date: December 9, 2026. Scope: steward-selected F11 reconciliation for later Obligation-First candidate preparation. This brief records accepted scope; it does not start candidate packaging, select a version/date or authorize implementation, commit, push, release or deployment. The [v1 acceptance contract](v1-acceptance-contract.md) remains authoritative.

Subsequent selection: on December 9 the steward authorized F11 execution and local commits without pushing. The selected reference candidate is v0.6.8, local draft, dated 2026-12-09. It carries the accepted documentation corrections and repository tooling while preserving the v0.6 record contract. This is not selection or acceptance of a final v1.0 release. The [execution inventory](reviews/candidate-reconciliation-2026-12-09.md) records exact surfaces, governance assessment and remaining gates.

## Accepted policy

The steward explicitly confirmed that no guarantees of maintenance are needed. New candidate wording must promise no ongoing maintenance, support period, update cadence, uptime, hosting duration or parallel maintenance. Retain the v1 compatibility rule and immutable released artifacts; neither creates a service or maintenance guarantee. A future v2 proposal defines its transition terms when proposed.

External adoption, independent certification, LegalRuleML community feedback and upstream w3id filing/acceptance/deployment remain follow-up goals rather than v1 release blockers. SHACL remains demand-triggered. No dates or recurring maintenance obligations are attached to those goals. The accepted eight gates still require their own engineering, semantic, compatibility and publication evidence.

Contribution governance remains intact. In particular, preserve the existing external-adopter-conditional 14-day comment window, changelog disclosure and migration-note obligations where applicable. Do not treat removal of external adoption as a release prerequisite as permission to remove a governance notice requirement. Review its actual applicability during the candidate process and record the evidence; no governance change is selected here.

## Reconciliation inventory

| Current-facing source | Work selected for the later candidate |
|---|---|
| PROTOCOL.md | Remove the twelve-month parallel-maintenance commitment and old before-freeze upstream filing target; reconcile wording with accepted stability, qualification and conformance decisions |
| README.md | Replace obsolete external adoption, feedback, SHACL and w3id release prerequisites with accepted gates and accurately bounded follow-up status |
| reference/crosswalks/legalruleml.md | Remove feedback-as-release-gate wording while preserving historical discussion and the separate G5 semantic/source review |
| docs/index.html | Reconcile FAQ/structured-data filing targets and current-facing gate wording; hand-authored source remains distinct from managed version/date markers |
| docs/llms.txt, docs/llms-full.txt and docs/agents.json | Reconcile current discovery claims together, including the duplicated maintenance promise, and preserve scope/version/mirror consistency |
| CONTRIBUTING.md and applicable protocol governance text | Preserve contribution-governance requirements and distinguish their applicability from deferred external validation goals |
| INTENT.md, ROADMAP.md and v1-acceptance-contract.md | Keep settled criteria authoritative and record actual outcomes only when supported; no gate completion inferred from wording cleanup |

Audit other current-facing references for the same promises/prerequisites within the selected candidate scope. Preserve dated source/legal evidence and prior review outcomes; a successor pointer can explain changed current policy without rewriting an earlier observation.

## Historical and release boundaries

Do not modify any historical docs/releases/v*/ package, release manifest, checksum list, notes or frozen review/source evidence to make old wording disappear. New release-pinned source/discovery edits require a newly selected coherent candidate under AGENTS.md packaging rules. The present working protocol already differs from v0.6.7 because of approved documentation corrections; its expected digest mismatch must not be repaired by editing that historical release.

When candidate preparation is separately selected, choose exact version/date/notes, apply the complete current-facing reconciliation, generate the new package, refresh only intended hashes and run applicable version/date, contracts, mirrors, search, publication-hygiene, conformance, guide and compatibility gates. Preserve hosted byte/provenance and browser acceptance as separate evidence after separately authorized delivery. This brief does not award any of those outcomes.

## Deferred acceptance controls

Verify that every current-facing candidate promise and prerequisite agrees with the accepted contract; check that no maintenance guarantee or old external gate remains. Verify preservation of applicable contribution governance, historical package bytes and dated evidence. Retain an explicit inventory/diff and exact candidate validation receipt rather than treating a search with no matches as complete release acceptance. The [F11 maintenance item](maintenance-queue.md#f11-candidate-documentation-and-discovery-reconciliation) owns deferred work.
