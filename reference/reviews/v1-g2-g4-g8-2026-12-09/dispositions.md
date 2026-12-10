# Finding dispositions

Scope: Obligation-First review decisions, December 9, 2026. The original matrix, findings and verification receipt describe baseline f761976 and remain dated evidence. Subsequent changes below do not retroactively change that receipt. No commit, push or release preparation is authorized.

## F01: Documentation correction selected and applied

Sam authorized correcting the documentation error immediately, then continuing to F02. PROTOCOL.md Level 1 now distinguishes adopter-local permanent record IDs from canonical of vocabulary types. Both conflicting Level 1 sentences were corrected. Existing adopter IDs, schemas and implementation remain unchanged. Only the PROTOCOL.md entry in MANIFEST.yaml was refreshed. No new fixture was added in this documentation-only step.

The published v0.6.7 package remains unchanged. Its pinned protocol digest now intentionally differs from working source; candidate packaging is deferred. The original source inventory and release-pin hashes remain baseline evidence, not verification of this changed working tree.

Validation: validate:hashes and git diff --check passed. validate:contracts failed only on the two expected v0.6.7 protocol digest entries (manifest.json and sha256.txt). No historical package was changed.

## F02: Compatibility checked; documentation-only deprecation applied

Sam selected compatibility confirmation first, followed by deprecation documentation if safe. The compatibility and live receipts in this directory record the exact scope and limitations. No uses were found in fetched/current and reachable historical export paths, adopter script paths, or the three live aggregate inventories. EveryAILaw and PubLedge checkout drift was preserved and fetched remote revisions were inspected read-only.

PROTOCOL.md and reference/deprecations.md now document new-authoring deprecation for the next candidate, with no published effective version. Only the protocol content hash was refreshed. Schema acceptance, context/vocabulary identifiers, implementation, discovery and all existing record/release bytes remain unchanged. No automatic interpretation or migration of legacy assertions is authorized. Unknown external consumers are not claimed checked.

Validation: adopter-kit (53 example records), graph-rule mutations (28/28), JSON-LD regressions, content hashes and whitespace checks passed. Contract validation remains blocked only by the two expected protocol digest entries in the unchanged v0.6.7 package. All 48 other current release-pinned artifacts match the original review hashes; implementation, schemas, examples, discovery and historical releases have no tracked diff.

## F03: Profile-declared Level 3 interpretation documented

Sam accepted profile-declared crosswalks as binding on applicable records, with the matrix as recommended defaults. The existing additional requirement for at least one standard legal-source or case identifier round trip where the source jurisdiction publishes one remains intact. PROTOCOL.md now states that interpretation in the matrix introduction, table policy labels, schema/Level 3 distinction and Level 3 requirement paragraph. A Term without section is not failed solely for that absence when the profile does not require section.

The table uses Require, Recommend and Optional as suggested profile-author policies rather than ambiguous unconditional RFC 2119 requirements. No schema, validator, profile, adopter export or release package changed; no Level 3 award is claimed. Only the protocol content hash was refreshed. The original review matrix and findings remain baseline evidence, with this disposition as their successor.

Validation: content hashes and whitespace checks passed. Contract validation reports only the two expected protocol digest mismatches in the unchanged v0.6.7 package. Implementation, schemas, profiles and historical release files remain unchanged.

## F04: Warning-only behavior documented; implementation queued

Sam confirmed the warning-only behavior and requested documentation plus deferred implementation. The owning provenance/extensions decision now explicitly distinguishes selected behavior from the missing implementation. The maintenance queue records effective-context warning scope, acceptance controls, unchanged pass/fail behavior and the implementation hold. Explicit extension mappings remain accepted; the default vocabulary remains unchanged. No validator, schema or release package was edited.

Validation: content-hash, whitespace and local document-link checks passed. Implementation, schemas, examples, discovery and historical releases remain unchanged. The previously recorded protocol/release digest mismatch remains unresolved pending candidate preparation.

## F05: Conformance integration scope documented; implementation queued

Sam approved documenting and queuing one complete conformance entry point that reuses existing validators, checks actual IDs against naming profiles, includes all declared emitted surfaces and detects missing required checks or inputs. The provenance/conformance decision and F05 maintenance item now record the scope, acceptance controls and implementation hold. F10 report design remains separately undecided. No implementation, schema, profile, adopter export or release file changed in this step.

Validation: content hashes, whitespace and local document links passed. Schemas, implementation, examples, discovery and historical releases remain unchanged. The prior expected protocol/release digest mismatch persists; no candidate package was regenerated.

## F06: Identity distinctions documented; implementation queued

Sam approved distinct relocation, retirement and reviewed-removal cases, explicitly retained the reviewed-removal exception, and deferred implementation changes. PROTOCOL.md now specifies the distinctions and separates local continuity from live HTTP acceptance without promising hosting duration. The identity decision points to that normative clarification; the F06 maintenance item queues compatibility-preserving implementation/reporting and focused acceptance controls. No local continuity code, schema, baseline, adopter data, remote route or historical release changed.

Validation: content hashes, whitespace and local document links passed. Contract validation reports only the expected two protocol digest mismatches in the unchanged v0.6.7 package. No implementation or historical release files changed.

## F07: Exact compatibility and directional behavior documented

Sam approved preserving existing behavior, documenting its precise scope, and deferring boundary fixtures. The protocol relation table, graph-boundary subsection and authority prose now explain the legacy Proceeding issuedBy hearing-authority spelling and the directional hasTerm/creates/recognizes/imposes checks. Parent/grounding-only assertions remain allowed without mandatory forward lists; existing independent validation still applies. The owning conformance decision points to the protocol and the F07 maintenance item queues boundary fixtures. No validator, schema, fixture, adopter record or historical release was changed.

Validation: hashes, whitespace and local document links passed. Contract validation still reports only the two expected protocol digest mismatches in the unchanged v0.6.7 package. Implementation and historical release files remain unchanged.

## F08: Enacted replacement versus operative effect documented

After deeper discussion, Sam identified an enacted replacement with delayed/conditional effect while old obligations may still apply. Sam approved documenting the distinction and Colorado example, with all implementation and boundary fixtures deferred. The protocol now distinguishes proposed from enacted replacement without inferring predecessor cessation; the Colorado reference preserves scoped commencement, condition/evidence/as-of requirements, unknown actual predecessor states and independent enforcement. Historical snapshots alone are explicitly insufficient to represent still-pending effects. The lifecycle reference points to this successor decision; F08 is queued in maintenance. Existing wouldSupersede lifecycle validation, schemas, adopter records and original teaching/qualified-time fixtures remain unchanged. No current Colorado applicability or source-owner acceptance is asserted.

Validation: content hashes, whitespace and local document links passed. Contract validation reports only the two expected protocol digest mismatches in the unchanged v0.6.7 package. Implementation, schemas, original examples/fixtures, discovery and historical releases remain unchanged.

## F09: Endpoint scope and actual CI description documented

Sam approved preserving the endpoint requirements, correcting the CI description and queuing verification changes. PROTOCOL.md now describes local workflow triggers, the main-push-only endpoint job, its homepage-version wait and the current HEAD/status-only subset. The endpoint scope and hosted-verifier pointer distinguish promised-route/MIME/content coverage, immutable byte identity and deployment provenance. F09 maintenance queues implementation, boundary fixtures and any later workflow integration. No probe, workflow, endpoint, source inventory code, hosted output or historical release changed; no new live check was run.

Validation: content hashes, whitespace and local document links passed. Contract validation reports only the two expected protocol digest mismatches in the unchanged v0.6.7 package. Implementation, workflows and historical releases remain unchanged.

## F10: Report brief selected; schema, runner and fixtures queued

Sam approved the report scope as the implementation brief and deferred report schema, runner and fixtures. The report contract is now explicitly selected rather than merely proposed; it retains required source/input/as-of identities, completion and failure controls, warning-only behavior, manual limits and portable evidence. The owning conformance decision and F10 maintenance item point to that brief. F05 remains the execution-coverage work; no new report schema, runner, fixture, validator or release file was implemented in this step.

Validation: content hashes, whitespace and local document links passed. Implementation, workflows and historical releases remain unchanged. The previously recorded protocol/release digest mismatch persists pending candidate preparation.

## F11: Reconciliation scope selected for later candidate preparation

Sam approved documenting and queuing the coordinated reconciliation, explicitly preserving historical releases and contribution governance and stating that maintenance guarantees are not needed. The v1 candidate reconciliation brief inventories affected current-facing sources and distinguishes accepted gates, follow-up goals, stability and immutable artifacts from service/maintenance promises. The F11 maintenance item queues later candidate preparation and acceptance controls. No stale discovery/site/package bytes were edited in this step; those changes remain held for the coherent new candidate.

Validation: content hashes, whitespace and local document links passed. Implementation, workflows, current hosted/discovery sources and historical releases remain unchanged. The prior expected protocol/release digest mismatch persists pending candidate preparation.

## F12: Actual validation scope corrected; warning-only follow-up queued

Sam approved correcting the documentation and queuing warning-only follow-up. PROTOCOL.md no longer claims that the validator establishes fabrication; it describes basis structure/URI and loaded-target-type checks and retains evidence adequacy as source review. Legitimate fragments and existing outcomes remain accepted. The authority decision and F12 maintenance item queue a syntactic self-reference warning with explicit no-fabrication-judgment and no-new-rejection boundaries. No code, schema, source authentication or fixture was implemented.


## Walkthrough verification

All finding dispositions are recorded. The final npm test invocation exited 1 only at validate:contracts on the two expected PROTOCOL.md digest entries in unchanged v0.6.7; preceding invoked gates passed. Separate content hashes, whitespace, document links, unchanged implementation/workflow checks and historical-release byte checks passed. Logs and exact working-file identities are in walkthrough-validation.txt and walkthrough-verification.json. All tracked edits and new reference documents remain uncommitted and unstaged; f761976 remains the sole unpushed local commit. No implementation tranche or delivery has started.

## F04/F12 implementation successor

The steward subsequently selected F04/F12 diagnostics and boundary fixtures and authorized scoped local commits. Local commit 2ef5ac3654c6f1c291a5899b138dc42a7a923ee4 contains only the two warning diagnostics, detailed API/CLI integration, hardening-suite boundary fixtures and their standalone contract/verification records. The implementation-only source candidate passed full npm test, including contracts/hashes; the 45-case warning suite proves scoped contexts/references, independent errors, structured advisories and unchanged CLI outcomes. Committed implementation bytes match the tested candidate. Earlier walkthrough documentation and its expected v0.6.7 protocol digest mismatch remain uncommitted; no historical package was changed. F05-F11 implementation, final v1 acceptance, push and delivery remain separate.
