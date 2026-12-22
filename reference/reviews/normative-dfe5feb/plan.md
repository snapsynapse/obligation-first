# Implementation and verification plan for the twelve normative decisions

Proposed on 2026-12-21. The [decision record](README.md) contains the approvals and supporting probes. The proposed development work comprises nine local commits in four repositories. A later coordinated v1 candidate is needed for the published contract. This plan selects no release date, deployment or manual review outcome.

## Starting point

Use the local codex/g8-adopter-compatibility branches. The assessment inputs are Obligation-First cea1655 and the [three G8 owner revisions](../g8-f20bbf5.md#local-replay-on-2026-12-21). Before implementation, refresh status, default refs, branch ownership, available disk and local instructions. Record exact starting commits and owner admission bases. Keep immutable revisions available for historical replays. Do not regenerate old baselines from candidate output.

The eight assessment probes and [G8 replay](../g8-replay.mjs) were rerun while preparing this plan. They reproduce the current behavior, including deliberately invalid cases that still pass. Keep those historical observations separate from new assertions against the candidate. The existing development report remains blocked on MR-SOURCE and MR-NORMATIVE-GAPS.

## Phase 1. Shared checks and review procedures

Work in Obligation-First. Land each check with its tests, including positive controls and assertions for the intended failure alone. Compare behavior against the starting revision. Preserve previous package bytes and keep changes to release-pinned files for phase 4.

| Commit | Decisions | Change and acceptance test |
|---|---|---|
| 1. Naming profiles | 1, 2 | Require a URI template for every minting type, with a Tombstone exemption. Require an explicit crosswalks array for every declaration, including Tombstone. Reject missing, malformed or mismatched active templates and omitted, null or duplicate crosswalk lists. Accept empty lists and a template-free Tombstone with space and pattern. Test supplied Tombstone templates. Preserve Level 3 applicability and independent identifier round trips. |
| 2. Executable references | 5 | Check engine uniqueness within each Term and Obligation, including subtypes. Reject a repeated named kind even across different URIs or versions. Accept a single object, distinct engines and reuse across records. Reject empty arrays. Surface repeated other entries for manual engine identification without running external artifacts. Exercise supported, duplicate and unresolved evidence. |
| 3. Former types and paths | 10 | Separate recorded type from path selection in mapped parity. Route Requirement, Restriction, Permission and Reparation to the Obligation directory. Check each exact predecessor type, missing or wrong paths, unsupported types and mismatched companion content. Preserve strict comparison when an active baseline exists. The corrected temporary EveryAILaw export must pass before changing its producer. |
| 4. Replacement integrity | 11 | Check every supplied replaced_by target once against the current logical inventory, including separately declared deprecated records. Use the existing invalid-replacement diagnostic. Run the [21-case matrix](replacement-targets.mjs) with explicit expected outcomes. The three valid patterns pass in all states. All four invalid patterns fail in all states, including the eight previously missed combinations. Preserve reviewed-removal checks and owner review of successor suitability. |
| 5. Manual evidence and coverage | 3, 5, 6, 10, 11 | Add a reproducible review procedure and worked evidence cases to the coverage ledger. Bind each automated claim to positive and negative controls and each manual claim to inputs, reviewer, procedure, outcome and evidence. Exercise missing evidence and stale bindings. Update affected report fixtures, requirement mappings and contract hashes together. Keep the 2 MiB worker limit and full diagnostics. |

Before introducing stricter checks, update synthetic passing fixtures that rely on unintended omissions. Keep the original omissions as explicit rejection cases. Review the release inventory before staging each change. If the executable checks and pinned contract must ship together, keep that coupled change together in phase 4. Do not overwrite a prior release or weaken a gate to obtain a passing commit.

### Required manual evidence

- **Profile scope, decision 3.** Independently enumerate generator outputs, publication roots, aggregate, individual, companion, deprecated and retirement surfaces. Reconcile both directions against entity declarations. A required surface missing from a submission must be supplied and retested. Require evidence for exclusions. Reject unsupported declarations and leave insufficient evidence pending. Preserve the unused-declaration vocabulary-floor control.
- **Historical continuity, decision 6.** Start with the [32 pinned tags](tags.txt). Extend the inventory through the candidate, including known publications between tags. Record origin, prior type, current state, correction evidence and owner disposition per discrepancy. The initial 58 tagged IDs outside the baselines include 54 still present and four absent. Account for all four under decisions 7 and 8. Check existing Tombstones against the last known predecessor, prohibit disappearance or reactivation, and review successor meaning independently. A tag alone cannot establish hosted history.
- **Engine identity, decision 5.** Bind each repeated other entry to its record, artifact URI and engine evidence. Distinct engines qualify. A confirmed duplicate fails and uncertainty remains pending. No execution or unsupported registry inference.
- **Review boundary.** Record unknowns and disagreements explicitly. Keep legal classification and evidence adequacy in MR-SOURCE. Use MR-LEVEL3 only when claimed. A development replay cannot sign off its own manual review.

## Phase 2. Owner implementation

Commit generated outputs with their owning generators and focused tests. Each owner records its supplementary history alongside its own continuity evidence. Use exact IDs and dated decisions from the assessment. Review any fingerprint change field by field before accepting it.

| Commit | Owner and decisions | Deliverable and verification |
|---|---|---|
| 6 | PubLedge, 4 and 7 | Generate discovery.naming_profile in agents.json and the same canonical URL in llms.txt. Verify both static links and affected integrity metadata. Keep discovery references advisory. Record the withdrawn Utah issuance as reviewed removal with replacement_status none, no replaced_by and a reuse guard. Exercise attempted reintroduction. Preserve the proposed draft, 130 records and original baseline. No redirect or new Tombstone. |
| 7 | EveryAILaw, 9 and 10 | Preserve the three Utah permissions and their strict baseline. Retain the [six-digest replay](utah-types.mjs) and document type, scope and source changes for continuity only. Correct ten legacy category notices and the Rhode Island transparency notice to former_type of:Requirement. Update writer routing and regression tests. Confirm all 17 predecessor types, 14 valid replacement links, original paths and unchanged successor IDs. Verify exactly 11 logical corrections across 33 representations. |
| 8 | AI Incident Law, 8 | Use a reviewed retirement plan for the three [039 to 026 successors](ail-merge.mjs). Emit deprecated Tombstones at the original allegation, proceeding and determination IDs, each with the exact former type, explanation and one same-type replacement. Test missing, crossed and reactivated cases. Preserve native retirement, frozen Q3 evidence and 345 active records. Use an unrelated stale-file fixture. Reconcile counts and fingerprints without rewriting historical expectations. |

Run each owner's build and `npm run verify:ci` against the intended local checker and explicit owner base. EveryAILaw needs admission, projection freshness, search and full tests. PubLedge needs regeneration, validation, discovery and evidence tests. AI Incident Law needs the full check including Q3 migration and stale-output controls. Run `npm run validate:of`, `npm run check:of-fingerprint` and `npm run check:of-continuity` explicitly where the owner suite omits them. Verify naming for all three. Run Git-dependent historical tests in full checkouts. Record any storage-related retries and require every failed test to pass on rerun.

## Phase 3. Integrated development evidence

**Commit 9 in Obligation-First** records the pinned owner results, candidate-aware regression cases, limitations and draft migration guidance. Preserve the original G8 replay and its pinned expectations. For the new replay, use the actual owner declarations and fresh input bindings. Retain private report inputs outside the public tree.

| Expected after implementation | Active | Tombstones | Total |
|---|---:|---:|---:|
| EveryAILaw | 736 | 17 | 753 |
| PubLedge | 130 | 0 | 130 |
| AI Incident Law | 345 | 15 | 360 |
| Total | 1,211 | 32 | 1,243 |

1. Rebuild each projection independently. Compare IDs, exact types, record contents and declared exclusions across all surfaces. Expect 3,729 matching representations, 17 valid replacement links and zero record warnings on these specific inputs. Investigate other deltas before updating expectations.
2. Run all applicable Level 2 checks, the independent surface scan, supplementary history and a fresh combined development report. Preserve pending manual outcomes. Reject stale evidence, truncated output, skipped prerequisites and unexpected diagnostics. Derive report totals from the new fixture inventory.
3. Run `npm run verify:federation` with `OF_ADMISSION_BASES` bound to each owner's comparison commit and `OF_CONSUMER_REPORT` pointing to a fresh private file. Require fresh projections, resolved anchors and zero answer differences on the three existing journeys. Keep the two Colorado lifecycle advisories visible for owner review.
4. At each Obligation-First commit run `npm test`, review the exact diff, stage explicit paths and run `npm run validate:publication-hygiene:staged`. Record tested revisions, dirty states, commands, digests, outcomes and unresolved limitations. Keep all work local.

## Phase 4. Coordinated candidate work under separate authorization

- **Decision 12.** Make v1.0 the effective version for new-authoring deprecation of violationOf. Synchronize PROTOCOL.md, the named changelog entry, the Obligation schema description and published mirror, and reference/deprecations.md. Direct new Reparations to triggers_on_violation_of. Test legacy acceptance, unchanged IRI and JSON-LD round trip, no inference, conversion, warning or rejection. Preserve acceptance throughout v1.x. Any removal needs a separate v2 decision.
- **Contract alignment.** Carry decisions 1 and 2 into the naming-profile schema and mirror. Align the normative wording and migration guidance for decisions 1, 2, 5, 10 and 11 with the earlier G2/G4 disclosures. Include failing and repaired examples. Keep the two discovery links recommended. Verify all managed versions, dates, manifests, hashes, mirrors and release artifacts through the coordinated package process. Preserve earlier releases.
- **Candidate verification.** The existing owner ranges exclude v1. Test and bind each real owner candidate to its actual compatible range and checker, refresh affected sidecars, then rerun phase 3. Repeat clean-checkout onboarding independently. Use exact-source mode and v1-candidate semantics only with the real v1 sources, three owners and required evidence. Reproduce the report and complete the [eight-gate review](../../v1-acceptance-contract.md), including the external-binding recheck and conditional 14-day window.
- **Delivery boundary.** Resolve publication timestamps at delivery and retest the resulting bytes. Push, publication and deployment require separate direction. After authorized delivery, verify hosted bytes, HTTPS, media types, script-free discovery, retired routes and any claimed redirects independently. Local results confer no hosted or legal acceptance.
