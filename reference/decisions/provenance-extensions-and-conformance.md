---
title: Provenance, extensions, and conformance
status: implemented
decision_date: 2026-08-04
implementation_target: v0.6.0
current_contract_impact: implemented in v0.6.0
---

# Provenance, extensions, and conformance

## Scope

This record resolves the direction for D12 and D13, plus semantic-review items 3, 24, 26, and 29.

## Decision

1. The shared core carries provenance used by multiple adopters: source citation, source locator, source URL, source version, language, evidence type, verification or retrieval date, and the asserting adopter where applicable.
2. Domain-specific metadata stays in a named extension context. EveryAILaw risk tiers, search terms, editorial tags, and evidence-workflow details do not enter the shared core unless another adopter demonstrates the same semantics.
3. Adopters must map local keys through an explicit second context. The selected namespace-hygiene behavior is warning-only for undeclared JSON-LD property keys that fall back to the Obligation-First `@vocab`; explicitly mapped extension fields are accepted. These warnings do not change validation pass/fail behavior. The warning check is implemented locally in the record diagnostic paths; its December 9 clarification and local implementation successor appear below. Removing the default vocabulary remains a v2 breaking-change question.
4. Category metadata remains on ObligationCategory. `implemented_by_terms` is not emitted when it merely duplicates `created_by`; an inverse is asserted only when it has an independently defined contract.
5. Conformance includes record shape, graph coherence, naming-profile fidelity, publication-surface parity, and versioned semantics. Per-record JSON Schema success is necessary but insufficient.
6. Graph checks cover `hasTerm` and `parent_instrument`, `creates` and grounding relations, authority relations, category classification, anchors and constraints, amendment and replacement relations, Determination joins, and acyclicity of defeasibility relations.
7. Aggregate, per-record, companion, deprecated, and tombstone surfaces are all in validation scope. Unknown, absent, false, stale, and unresolved values remain distinct in reports.
8. Naming-profile templates are tested against every emitted record type and deprecated path the adopter advertises. Cross-host targets are validated against both the declared pattern and resolvability when the federation suite has the target corpus.
9. Every validation report identifies the exact Obligation-First version and, for unreleased local validation, the source commit and dirty-state flag. A dirty sibling checkout cannot silently redefine conformance.
10. Conformance levels are versioned. A pre-1.0 change that makes a conforming adopter non-conforming requires a minor release, an explicit conformance-break notice, and a migration fixture. The same change is major after v1.0.
11. For non-EU instrument joins, the first real cross-adopter US or Canadian join triggers a bounded citation-normalization trial before adopting a universal identifier requirement.

## Compatibility direction

- v0.5 record validation remains available as a named legacy profile during the v0.6 migration window.
- Additive shared provenance fields do not require current records to invent unavailable values.
- Warnings become errors only in the new versioned profile and only with a published migration.
- Extension data remains portable JSON-LD through its declared context without being misrepresented as Obligation-First vocabulary.

## Acceptance fixtures

- A record passes JSON Schema but fails graph validation when its issuer, category, or inverse edge is false.
- A deprecated record is validated even when omitted from the aggregate collection.
- An adopter report states the exact compatible release version, source commit, and dirty state.
- EveryAILaw retains risk tier and evidence workflow metadata in its own extension while shared citations remain queryable across all adopters.
- A three-node `defeats` cycle fails even though no pair forms an immediate two-node cycle.

## Adopter impact

- EveryAILaw gains a documented extension boundary and must report exact source, index, evidence, and generated-output coverage.
- PubLedge retains temporal and publication provenance while scheduled checks guard date-driven drift.
- AI Incident Law keeps court and source provenance in its native model while shared proceeding edges receive graph-level checks.

## December 9 warning-only clarification

The steward confirmed F04 as a warning-only diagnostic and queued implementation for later. Warn when an otherwise undeclared JSON-LD property key expands through fallback into the Obligation-First default vocabulary. Do not warn merely because a field is adopter-specific when its effective context explicitly maps it. Do not remove or replace the default vocabulary, reject previously accepted records, or change exit status solely because this warning is present. Existing independent schema, graph and JSON-LD errors retain their behavior.

This is an accepted behavior specification, not an implementation receipt. The earlier implemented status describes the broader v0.6 decision record; it does not establish delivery of this missing diagnostic. The [maintenance queue](../maintenance-queue.md#f04-namespace-hygiene-warning) owns the deferred implementation and acceptance checks. The original review counterexample remains evidence that the current validator accepts an unmapped key without a warning.

## December 9 conformance integration scope

The steward selected one complete conformance invocation that reuses existing validators, verifies actual exported IDs against their naming profiles, covers all declared aggregate/individual/companion/deprecated/Tombstone surfaces, and detects omitted required inputs or checks. The [F05 maintenance item](../maintenance-queue.md#f05-complete-conformance-invocation) owns deferred implementation and acceptance evidence. This clarification records scope, not delivery of the full integration implied by decisions 5, 7 and 8. The existing component checks remain useful bounded evidence. Report-format design remains the separate F10 decision; legal/source and hosted acceptance are not inferred from the composed local checks.

## December 9 legacy and directional validation clarification

The steward confirmed existing compatibility and directional inverse checks. The [protocol boundary section](../../PROTOCOL.md#graph-validation-boundaries) specifies the legacy Proceeding issuedBy exception and the four forward-list-to-parent/grounding consistency checks. Parent/grounding-only assertions do not force publication of optional forward lists. No missing link is inferred or legacy record rewritten. The [F07 maintenance item](../maintenance-queue.md#f07-legacy-and-directional-consistency-boundary-fixtures) queues boundary fixtures for later; this clarification does not claim those new fixtures have been delivered.

## December 9 conformance report implementation brief

The steward selected the [F10 report brief](../reviews/v1-g2-g4-g8-2026-12-09/report-contract.md): versioned machine-readable evidence plus a concise human summary, with exact source/input identity, dirty content, explicit as-of and check/manual/completion outcomes. Missing or interrupted required work cannot yield a complete pass; warning-only findings preserve their severity. The [F10 maintenance item](../maintenance-queue.md#f10-versioned-conformance-report) queues schema, runner and fixtures for later. This is selected scope, not report delivery, legal certification, source-owner acceptance or a release grant.

## December 9 local F04 implementation successor

The steward subsequently selected F04/F12 warning-only implementation and local commits. F04 is now implemented in the detailed adopter/JSON-LD validation paths and their CLIs, with scope/literal/map and preserved-outcome boundary fixtures. The [diagnostic contract](../record-warning-diagnostics.md) and [verification receipt](../reviews/record-warning-diagnostics-2026-12-09.json) record the exact supported entry points, internal processor dependency and limitations. Earlier queued-scope statements describe the prior selection boundary; F05/F10 integration and publication remain separate.
