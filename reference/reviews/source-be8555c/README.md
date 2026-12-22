# MR-SOURCE development assessment

Opened 2026-12-21 against Obligation-First be8555cb5973f5f459155838bc7e6eb4a24d2fb8 and the [three reviewed owner revisions](../normative-dfe5feb/implementation.md#tested-inputs). This is a local evidence inventory with selected owner receipt traces. MR-SOURCE remains pending. No legal determination, currentness check, human verification renewal or candidate acceptance is recorded.

## Scope and reproduction

The [manual requirement](../../contracts/conformance-report-v1.md) applies at Levels 2 and 3. Apply the [authority and source interface](../../../PROTOCOL.md#authority-and-source-interface) and [coverage rows R01, R02, R07, R08 and R21](../g2-g4-86597c5/README.md#review-ledger). The [earlier review](../v1-local-2026-12-14/coverage.md) calls for comparing every positive assertion with its cited passage and date. Preserve unknowns and qualifications. Engineering validation cannot establish source adequacy.

Run the [inventory](inventory.py) from the checker checkout with the pinned owner Git objects in sibling repositories. It reads the aggregate once per logical record. The [surface comparison](../normative-dfe5feb/implementation.py) separately covers individual and companion copies. Keep native source material and review packets in the owning repositories.

Literal
```bash
python3 reference/reviews/source-be8555c/inventory.py
```

| Owner | Active | Reviewed changes | Legacy unreviewed | Legacy with verified date | Tombstones |
|---|---:|---:|---:|---:|---:|
| EveryAILaw | 736 | 644 | 92 | 39 | 17 |
| PubLedge | 130 | 60 | 70 | 70 | 0 |
| AI Incident Law | 345 | 114 | 231 | 231 | 15 |
| Total | 1,211 | 818 | 393 | 340 | 32 |

The middle columns describe active records. Reviewed changes means the owner reports source-consistency review of changes. Unchanged material may still need review. A verified date and legacy admission status describe different processes. Neither the status nor the date provides a blanket answer for MR-SOURCE. Retirement notices need separate review of their historical claims and successor evidence.

Among active records, 24 EveryAILaw records lack a top-level source value, including 14 Authorities and 10 ObligationCategories. This does not establish that evidence is missing from the owner repository. All 152 Authorities across the three owners assert jurisdiction and none supplies authority_basis. The fields are optional, and every supplied claim still needs support. Reconcile organizational scope, territorial competence and authority roles separately.

## Decision 1 approved, reusing evidence across projections

Of the active records with a source value, 103 distinct values in EveryAILaw, 18 in PubLedge and 71 in AI Incident Law occur on multiple records within their respective exports. One value can occur on as many as 17 records. A shared URL alone cannot identify the relevant passage, version or claim.

The EveryAILaw Utah packet for data/instruments/utah-sb149.md is linked to 19 active projections. The Mental Health Chatbot Safety Policy Deontic unit records permission and points to a retained passage. The probe matched the recorded source digest and exact excerpt, then checked the three relevant Permission records for the native record and packet bindings, evidence digest and unresolved qualifications. The recorded review actor is an agent. The check confirms traceability only. Whether the cited conditions support the Permission classification remains open, as required by [the continuity decision](../normative-dfe5feb/README.md#decision-9-approved-everyailaw-utah-type-corrections).

Sam Rogers approved this procedure on 2026-12-21. Allow one retained evidence item to support several identified assertions when the same passage and qualifications apply. Require a separate disposition for each distinct assertion, including the record ID, field or relationship, projected value, source version and locator, evidence digest, relevant date, actor, scope, exceptions, reviewer and reasoning. Shared evidence can be referenced by key. Preserve individual differences in force, timing or scope. Recheck affected mappings when the source, projection or qualifications change. Do not infer support from a matching digest, receipt status, date or successful sample.

For example, one passage can supply common wording for three projections. If one adds an unsupported scope claim, leave that claim unresolved or reject it on contrary evidence. A supported neighbor cannot clear it. Bind the final manual outcome to the candidate revisions and evidence under the report contract.

## Decision 2 pending, evidence of authority and jurisdiction

All 82 EveryAILaw and eight PubLedge Authorities use native projections. For the 14 EveryAILaw Authorities without a top-level source, the probe matched exported packet and record digest values to the owner receipts. It checked retained file digests and excerpt presence for 14 name units, 14 jurisdiction units and all 13 records asserting roles. The remaining record omits roles. These checks establish a path to evidence. They do not independently recompute the owner’s structured record digest or judge the passages.

AI Incident Law uses ten curated projections and 52 marked legacy-jurisdiction-inference. In scripts/build-obligation-first.mjs, buildAuthorityRecords uses the native jurisdiction label for both organization name and institutional scope in the fallback, retaining the first occurrence per ID. A citation from that occurrence may document a specific proceeding without establishing broader competence. Review each use of a shared Authority separately where the role or scope differs.

Recommendation pending steward approval. Apply the [jurisdiction rule](../../../PROTOCOL.md#jurisdiction) through manual review. Accept traceable owner evidence even when the export omits source or authority_basis. Require the reviewer to identify passages supporting the organization, each asserted territorial or institutional scope and each claimed role for the relevant time and matter. A label, registry match, homepage or inference alone cannot establish competence. Prioritize the 52 inferred records and apply the same standard to curated and native projections. Hold unsupported claims for evidence, narrowing or omission by the owner. An unidentified organization prevents acceptance as an Authority. Keep optional fields optional and introduce no automatic rejection based on projection method.

## Remaining review

After the authority evidence decision, continue through operator classification, category versus concrete duty, exact text versus summary, role and source qualifications, historical notices and the owner's unresolved or conflicting evidence. Separate missing support for a positive assertion from an explicitly unknown underlying fact. Reassess the complete candidate inventory before any supported outcome.
