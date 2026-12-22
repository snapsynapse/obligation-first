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

## Decision 2 approved, source fidelity and attribution

All 82 EveryAILaw and eight PubLedge Authorities use native projections. For the 14 EveryAILaw Authorities without a top-level source, the probe matched exported packet and record digest values to the owner receipts. It checked retained file digests and excerpt presence for 14 name units, 14 jurisdiction units and all 13 records asserting roles. The remaining record omits roles. These checks establish a path to evidence. They do not independently recompute the owner’s structured record digest or judge the passages.

AI Incident Law uses ten curated projections and 52 marked legacy-jurisdiction-inference. In scripts/build-obligation-first.mjs, buildAuthorityRecords uses the native jurisdiction label for both organization name and institutional scope in the fallback, retaining the first occurrence per ID. A citation from that occurrence may document a specific proceeding without establishing broader competence. Review each use of a shared Authority separately where the role or scope differs.

Sam Rogers approved the revised principle on 2026-12-21. Reviewers check who made a claim, what the source reports and whether the export preserves the action, role, scope, time and qualifications. Independent adjudication of legal competence is outside conformance. An authority may act beyond its powers, and its action remains reportable. No general proof of lawful power is required to report an act.

Distinguish a body's stated mandate, an action it took and a ruling about that action. Attribute each to its source. Preserve a challenge or later ruling with its own scope, date and provenance when represented. Do not convert an adopter inference into a statement by the body. A dispute alone does not fail a faithful record. Hold an unsupported attribution for evidence or correction without passing judgment on legality.

## Decision 3 approved, meaning of jurisdiction in v1

The [jurisdiction definition](../../../PROTOCOL.md#jurisdiction), Level 2 text and descriptions in schema/common.schema.json and schema/jurisdiction.schema.json refer to legal competence. A consumer could read a successful check as confirming lawful power.

Sam Rogers approved the following definition for v1 on 2026-12-21.

> A jurisdiction identifies the territorial or institutional legal scope attributed to the subject of a record on the available evidence. Its presence alone establishes neither the lawfulness of an action nor the extent of a body's powers.

Apply this definition to the protocol and schema descriptions during v1 implementation. Retain the existing distinction from mere geography and the requirement to omit unsupported scope. Keep the current fields and validation shapes. Attribute any assertion about contested powers separately from the scope value.

### Worked example from AI Incident Law

The pinned export for Moffatt v. Air Canada cites 2024 BCCRT 149. These are review instructions for that export. The cited decision has not been independently reviewed here.

| Exported assertion | What the reviewer checks |
|---|---|
| Proceeding aiel-2024-001-proceeding uses heardBy | Does the cited record identify the British Columbia Civil Resolution Tribunal as hearing this matter? |
| Determination aiel-2024-001-determination uses issuedBy | Does it identify the tribunal as issuing this decision? |
| The proceeding carries ca-bc and the tribunal name | Does the evidence support British Columbia and this tribunal as the legal context of this matter? |
| The shared Authority carries the same values via legacy-jurisdiction-inference | Check the adopter's mapping independently. Do not extrapolate a general mandate over airline chatbots from one case. |

If the source identifies the issuer but leaves territorial scope unclear, the issuer can pass review while territorial scope remains unresolved. A reviewer need never decide whether the tribunal was entitled to hear the dispute.

## Decision 4 approved, conditions and explicit Permission

The [deontic quartet](../../../PROTOCOL.md#the-deontic-quartet) describes Permission as an authorized capacity to act. In the pinned EveryAILaw packet traced above, the retained HB0452 excerpt at lines 230 to 234 introduces an affirmative defense and lists conditions. The Record-Keeping & Documentation, Risk Assessment and Human Oversight projections all describe steps to qualify. Each inherits Permission from the same section. The inventory confirms the passage binding. It does not resolve what act each record says is authorized.

Sam Rogers approved this standard on 2026-12-21. For each Permission, identify the actor, the act the source authorizes and any limits. Preserve eligibility conditions explicitly. A condition for obtaining a benefit or defense alone does not establish permission to perform the qualifying step. A conditional authorization can still qualify when the source grants the act subject to conditions. No particular keyword is required.

For example, a source allowing an applicant to file electronically if registered supports a conditional Permission to file electronically. It does not by itself authorize registration or require everyone to register.

Retain the three Utah identifiers and keep their classifications open for owner review under this test. Check the act described by each projection against the retained text and qualifications. Do not infer a universal requirement or automatically change types. If the position is concrete and supported but its operator is unknown, evaluate the existing generic of:Obligation option separately with continuity review. The earlier identifier decision stands. Legal interpretation, source currency and individual reclassification remain outside this decision.

## Decision 5 approved, accepting an unknown operator

The [protocol](../../../PROTOCOL.md#the-deontic-quartet) allows a concrete normative position to use of:Obligation when the operator is unverified. EveryAILaw maps missing or unrecognized operator values to this type in scripts/lib/obligation-first.js. The pinned inventory finds 265 generic records, 248 with reviewed changes and 17 legacy. All supply created_by, duty_holder_roles, source_locator and isCategorizedBy. PubLedge and AI Incident Law export no generic records in this inventory. Field presence alone cannot show why an operator is unknown.

Sam Rogers approved this standard on 2026-12-21. Allow a generic record to satisfy MR-SOURCE when the reviewer can substantiate the underlying position, including the actor, conduct, source Term and relevant qualifications, and documents why the operator remains unverified. Record that limit in the assertion disposition. No new export field or quota for specific operators is needed. Investigate missing or unrecognized operator mappings as a mapping issue before accepting the fallback.

For example, a reviewer may confirm that a provision addresses a provider's reporting conduct under specified conditions while leaving the force of that provision unresolved. Keep that qualification visible. A topic label alone cannot establish a concrete position. If a summary adds an unsupported “must”, hold that assertion even when the type is generic. A generic record alone supplies no basis for counting mandatory duties. No blanket acceptance or reclassification of the 265 records follows.

## Decision 6 approved, category links and distinct duties

The [category layer](../../../PROTOCOL.md#the-category-layer) separates a general topic from a concrete position. In the pinned EveryAILaw export, 273 records use isCategorizedBy across 266 source Terms. Of these Terms, 260 appear once, five appear twice and one appears three times. The six shared Terms account for 13 records. Within each group the category links differ and all other fields match after excluding identifiers, titles, category links and category metadata as listed in inventory.py.

For example, the Rhode Island healthcare notice and review Term appears under Transparency & Disclosure and Human Oversight. Both records carry the same content. A reviewer should identify the passage supporting notification and separately check what supports oversight. One passage can support both. Neither the two titles nor the shared Term settles the number of distinct duties.

Sam Rogers approved this standard on 2026-12-21. Require a source-grounded reason for each category relationship. Review the underlying actor, conduct and conditions separately from the topic, reusing evidence under decision 1. A concept anchor can show topical relevance without asserting a specific statutory duty. Count distinct duties only when the source supports distinguishing them. Otherwise report records, Terms or category links with their units explicit. Preserve existing identifiers. Do not automatically split or combine records based on matching content or a common Term.

## Decision 7 approved, exact wording and the source being quoted

The [source interface](../../../PROTOCOL.md#authority-and-source-interface) reserves Term.text for exact wording and Term.summary for editorial descriptions. Of 293 pinned Terms, 277 from EveryAILaw and 15 from PubLedge supply summary alone. One PubLedge Term supplies text alone. AI Incident Law exports no Terms. Its 71 Allegation.text fields belong to a separate schema and are outside this Term decision.

The PubLedge first-session disclosure Term carries draft status. Its text matches the complete quoted field on line 33 of data/examples/instruments/us-ut-oaip-jia-2026-001.md at the pinned revision. The proposed 30-minute reminder is attributed to the unissued template. A reference to Utah legislation in the heading does not make the proposal a statutory quotation.

The cited page in the pinned docs tree identifies the unissued draft but the probe found no contiguous match for the full wording in HTML character data after collapsing whitespace. This is a local comparison only. A reader following the page citation alone cannot readily reproduce the match.

Sam Rogers approved this standard on 2026-12-21. Review Term.text against the identified version and passage of the instrument being quoted, including an original draft when clearly attributed. Require a reproducible locator for that exact wording. Preserve the distinction between proposal and enactment. Place paraphrases and synthesized descriptions in summary and check them against the source for material qualifications. A reviewer should be able to trace the subject, action, force, conditions and exceptions without inferring missing context.

For the PubLedge example, retain the draft wording as text and provide a stable reference to the original draft passage. Reproducing it on every surface is unnecessary. Owner implementation and verification remain open. No statutory interpretation, live-page verification or export change follows from the probe.

## Decision 8 pending, quotations and summaries in Allegations

The [Allegation schema](../../../schema/allegation.schema.json) requires text even when a source is described in the adopter’s words. The [context](../../../schema/context.jsonld) maps text to the same of:text predicate on Terms and Allegations. Consumers cannot safely treat that predicate as a quotation across both types today.

All 71 pinned AI Incident Law Allegations copy the native error_description into text. None supplies summary. For AIEL-2024-001 the description reports the chatbot interaction and the tribunal’s finding. Its full wording does not occur as a contiguous passage in the retained decision transcription after whitespace normalization. This checks one passage against one transcription. It does not classify the other 70 or establish whether the account is accurate.

Recommendation pending steward approval. In v1 require at least one of text or summary on Allegations, using the same distinction as Terms. Reserve text for an attributable exact passage. Use summary for an editorial account of the claim. Permit both when independently supported. Do not require a quotation to publish a supported summary.

Review all 71 projections in the owner repository. Preserve identifiers and avoid a bulk field rename. Moving an editorial description into summary alone cannot resolve a mixture of allegations and findings. Review that boundary separately. A summary-only Allegation would fail the current required-text schema, so coordinate the v1 schema, producer, consumer and fixture changes and retain historical versions unchanged.

## Remaining review

After the Allegation wording decision, examine claim versus finding, then role and source qualifications, historical notices and the owner's unresolved or conflicting evidence. Separate missing support for a positive assertion from an explicitly unknown underlying fact. Reassess the complete candidate inventory before any supported outcome.
