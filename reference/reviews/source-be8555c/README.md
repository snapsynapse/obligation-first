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

The middle columns describe active records. Reviewed changes means the owner reports source-consistency review of changes. Unchanged material may still need review. A verified date and legacy admission status describe different processes. Neither the status nor the date provides a blanket answer for MR-SOURCE. See [decision 30](#decision-30-approved-evidence-for-retirement-notices) for the treatment of retirement notices.

Among active records, 24 EveryAILaw records lack a top-level source value, including 14 Authorities and 10 ObligationCategories. This does not establish that evidence is missing from the owner repository. All 152 Authorities across the three owners assert jurisdiction and none supplies authority_basis. The fields are optional, and every supplied claim still needs support. Reconcile organizational scope, territorial competence and authority roles separately.

## Decision 1 approved, reusing evidence across projections

[Decision 31](#decision-31-approved-documentation-for-withdrawn-assertions) limits the documentation expected for a withdrawn assertion. Affected claims that remain still need separate review.

Of the active records with a source value, 103 distinct values in EveryAILaw, 18 in PubLedge and 71 in AI Incident Law occur on multiple records within their respective exports. One value can occur on as many as 17 records. A shared URL alone cannot identify the relevant passage, version or claim.

The EveryAILaw Utah packet for data/instruments/utah-sb149.md is linked to 19 active projections. The Mental Health Chatbot Safety Policy Deontic unit records permission and points to a retained passage. The probe matched the recorded source digest and exact excerpt, then checked the three relevant Permission records for the native record and packet bindings, evidence digest and unresolved qualifications. The recorded review actor is an agent. The check confirms traceability only. The [classification correction](#utah-classification-correction-approved) follows the separate [continuity decision](../normative-dfe5feb/README.md#decision-9-approved-everyailaw-utah-type-corrections).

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

The initial decision left the three Utah classifications open for owner review. See the [approved application of decisions 4–6](#utah-classification-correction-approved) below.

## Decision 5 approved, accepting an unknown operator

The [protocol](../../../PROTOCOL.md#the-deontic-quartet) allows a concrete normative position to use of:Obligation when the operator is unverified. EveryAILaw maps missing or unrecognized operator values to this type in scripts/lib/obligation-first.js. The pinned inventory finds 265 generic records, 248 with reviewed changes and 17 legacy. All supply created_by, duty_holder_roles, source_locator and isCategorizedBy. PubLedge and AI Incident Law export no generic records in this inventory. Field presence alone cannot show why an operator is unknown.

Sam Rogers approved this standard on 2026-12-21. Allow a generic record to satisfy MR-SOURCE when the reviewer can substantiate the underlying position, including the actor, conduct, source Term and relevant qualifications, and documents why the operator remains unverified. Record that limit in the assertion disposition. No new export field or quota for specific operators is needed. Investigate missing or unrecognized operator mappings as a mapping issue before accepting the fallback.

For example, a reviewer may confirm that a provision addresses a provider's reporting conduct under specified conditions while leaving the force of that provision unresolved. Keep that qualification visible. A topic label alone cannot establish a concrete position. If a summary adds an unsupported “must”, hold that assertion even when the type is generic. A generic record alone supplies no basis for counting mandatory duties. No blanket acceptance or reclassification of the 265 records follows.

## Decision 6 approved, category links and distinct duties

The [category layer](../../../PROTOCOL.md#the-category-layer) separates a general topic from a concrete position. In the pinned EveryAILaw export, 273 records use isCategorizedBy across 266 source Terms. Of these Terms, 260 appear once, five appear twice and one appears three times. The six shared Terms account for 13 records. Within each group the category links differ and all other fields match after excluding identifiers, titles, category links and category metadata as listed in inventory.py.

For example, the Rhode Island healthcare notice and review Term appears under Transparency & Disclosure and Human Oversight. Both records carry the same content. A reviewer should identify the passage supporting notification and separately check what supports oversight. One passage can support both. Neither the two titles nor the shared Term settles the number of distinct duties.

Sam Rogers approved this standard on 2026-12-21. Require a source-grounded reason for each category relationship. Review the underlying actor, conduct and conditions separately from the topic, reusing evidence under decision 1. A concept anchor can show topical relevance without asserting a specific statutory duty. Count distinct duties only when the source supports distinguishing them. Otherwise report records, Terms or category links with their units explicit. Preserve existing identifiers. Do not automatically split or combine records based on matching content or a common Term.

### Utah classification correction approved

On 2026-12-23 Sam Rogers approved changing each of the following EveryAILaw records from `of:Permission` to generic `of:Obligation`. Preserve each identifier under `https://everyailaw.com/obligation/`, its category, grounding Term and conditional scope. The three projections share one description of the conditions for an affirmative defense. Their category links alone do not establish three independent duties.

| Record | Approved type | Basis in [enrolled HB 452](https://le.utah.gov/~2025/bills/hbillenr/HB0452.pdf), §58-60-118 |
|---|---|---|
| `utah-sb149-chatbot-safety-policy-record-keeping.json` | `of:Obligation` | (2)(b) identifies documentation the supplier must maintain to qualify. |
| `utah-sb149-chatbot-safety-policy-risk-assessment.json` | `of:Obligation` | (3)(c)(iii)–(vi) covers testing, risk identification, reporting and response procedures in the qualifying policy. |
| `utah-sb149-chatbot-safety-policy-human-oversight.json` | `of:Obligation` | (3)(c)(i) addresses therapist involvement in development and review. |

The shared source mapping assigns a single operator to the entire section. Subsections (2), (6) and (7) limit the defense and preserve enforcement. The specific permissions in (4)(c) and (5)(b) concern additional filings and the division’s fee discretion. Neither supports treating these three qualifying steps as permissions. A universal requirement is also unsupported. Preserve the unresolved supplier-to-provider mapping and currentness qualifications.

At EveryAILaw `3f22a8320520681cd255b34a19b731ed81ae36c8`, the retained `raw/us-ut/HB0452.md` SHA-256 was `1223a7bd0156baa3d35ce2f93e71df811de442c5e12e4535caceb332595db481`. The admission excerpt matched. All three aggregate records matched their individual and companion copies. The 753-record continuity check passed unchanged. Changing only these types in memory produced three `OF-CONTINUITY-TYPE-DRIFT` failures. Changing only the three corresponding expected types in the simulated baseline cleared them.

Owner implementation remains pending. Correct the shared native mapping, refresh the admission evidence, regenerate the projections and review the exact baseline changes together. Preserve historical releases and strict continuity checks. This approval does not renew verification dates.

## Decision 7 approved, exact wording and the source being quoted

The [source interface](../../../PROTOCOL.md#authority-and-source-interface) reserves Term.text for exact wording and Term.summary for editorial descriptions. Of 293 pinned Terms, 277 from EveryAILaw and 15 from PubLedge supply summary alone. One PubLedge Term supplies text alone. AI Incident Law exports no Terms. Its 71 Allegation.text fields belong to a separate schema and are outside this Term decision.

The PubLedge first-session disclosure Term carries draft status. Its text matches the complete quoted field on line 33 of data/examples/instruments/us-ut-oaip-jia-2026-001.md at the pinned revision. The proposed 30-minute reminder is attributed to the unissued template. A reference to Utah legislation in the heading does not make the proposal a statutory quotation.

The cited page in the pinned docs tree identifies the unissued draft but the probe found no contiguous match for the full wording in HTML character data after collapsing whitespace. This is a local comparison only. A reader following the page citation alone cannot readily reproduce the match.

Sam Rogers approved this standard on 2026-12-21. Review Term.text against the identified version and passage of the instrument being quoted, including an original draft when clearly attributed. Require a reproducible locator for that exact wording. Preserve the distinction between proposal and enactment. Place paraphrases and synthesized descriptions in summary and check them against the source for material qualifications. A reviewer should be able to trace the subject, action, force, conditions and exceptions without inferring missing context.

For the PubLedge example, retain the draft wording as text and provide a stable reference to the original draft passage. Reproducing it on every surface is unnecessary.

### PubLedge draft citation correction approved

On 2026-12-23 the hosted [draft page](https://publedge.org/us/utah/oaip/jia/2026-001/#first-session-disclosure-13-72a-203), [record](https://publedge.org/us/utah/oaip/jia/2026-001/record.json), [draft Markdown](https://publedge.org/data/examples/instruments/us-ut-oaip-jia-2026-001.md) and [Term](https://publedge.org/term/utah-mental-health-chatbot-disclosure-2026q2-first-session.json) matched PubLedge default revision `8c1eba88` byte for byte. At candidate `e07a0713` the Term has additional provenance fields. Its wording, source, locator and draft status match the hosted Term. The exact text is available at JSON Pointer `/record/terms/0/text` and in the original Markdown at line 33. The cited HTML heading exists but displays a shorter editorial account in quotation marks.

Sam Rogers approved this owner correction under decision 7 on 2026-12-23. In the First-Session Disclosure section of us-ut-oaip-jia-2026-001, replace the quoted paraphrase with the exact wording from the native draft field `terms[0].text`. Label it as an unissued PubLedge proposal. Preserve the identifier, source URL, locator, draft status and separate statutory anchor. Add a regression test comparing the rendered quotation with the native field and exported Term and checking the visible attribution. Owner implementation and hosted verification remain pending.

## Decision 8 approved, quotations and summaries in Allegations

The [Allegation schema](../../../schema/allegation.schema.json) requires text even when a source is described in the adopter’s words. The [context](../../../schema/context.jsonld) maps text to the same of:text predicate on Terms and Allegations. Consumers cannot safely treat that predicate as a quotation across both types today.

Sam Rogers approved this standard for v1 on 2026-12-23. Require at least one of `Allegation.text` or `Allegation.summary`. Each supplied value must be a nonblank string. Reserve `text` for an exact, attributable passage from an identified source version with a reproducible locator. Use `summary` for a supported editorial description of the claim. A summary can stand alone. Permit both when each is independently supported and concerns the same claim. Preserve uncertainty, material qualifications and attribution.

For example, when a tribunal describes a party’s position, quoting that passage reproduces the tribunal’s wording. Attributing the same words directly to the party requires separate support. An editorial account containing quoted fragments belongs in `summary`. Review the fragments and their context under decisions 1 and 2.

The December 23 wording review used Obligation-First `03e55e6` and AI Incident Law `ab9e81a`. All 71 active Allegations reproduce the native `error_description` in `text`. None supplies `summary`. The review classified 44 as paraphrases, 17 as mixed wording and 10 as unresolved. No complete quotation was established. Retained material allowed comparisons for 64 records, including indirect evidence and cached copies pending identity review. Only 11 of the 24 change receipts covered the description itself. These are review observations. Individual source acceptance remains with the owner.

The current schema rejected all 71 summary-only substitutions in a local compatibility test. Readers relying on `text` alone would lose the description. Both the current schema and the proposed shape accepted a change of meaning. Require source review in addition to structural checks. Preserve historical releases and identifiers. Coordinate schema, producer, reader and fixture changes separately. No bulk rename, automatic reclassification or migration is approved.

### AIEL-2026-034 quotation correction approved

On 2026-12-23 Sam Rogers approved replacing only the first sentence of `error_description` in AIEL-2026-034 under decisions 2 and 8.

> According to the court, Jalen R. Harris said he first searched Westlaw for relevant cases, then used ChatGPT and cited nine nonexistent cases in the brief without checking them.

The [Gentry sanctions order, ECF 25, page 4](https://storage.courtlistener.com/recap/gov.uscourts.laed.273860/gov.uscourts.laed.273860.25.0.pdf#page=4) recounts the hearing in the court’s words. The exported fragment “resorting to ChatGPT” differs from the court’s “resorted to ChatGPT” and cannot be attributed verbatim to Harris on this evidence. The approved sentence is an attributed paraphrase.

Preserve the remaining sentences, sanctions, identifiers and dates. Owner implementation is pending. Bind the corrected field to ECF 25 under the owner’s admission procedure and verify the regenerated copies. Preserve the existing receipt for the separate merits order, ECF 58. The Allegation migration remains separate.

## Decision 9 approved, claim versus finding

The [protocol](../../../PROTOCOL.md) uses `decides` to identify the Allegation a Determination resolves. The [Determination schema](../../../schema/determination.schema.json) provides `content` and `summary` for the ruling. In the pinned review, 58 of 71 descriptions lacked a separately identifiable claim on the available evidence. All 58 had a linked Determination, including 51 inferred from filing status. This does not establish that the underlying proceedings lacked claims.

In AIEL-2024-001, the tribunal characterizes the passenger’s reliance argument in paragraph 24 of 2024 BCCRT 149. Paragraph 29 distinguishes the passenger’s statement from the tribunal’s acceptance of it. Paragraph 32 gives the liability finding. The owner description combines the reported interaction and the outcome.

Sam Rogers approved this standard for v1 on 2026-12-23. An Allegation requires a source-supported assertion identifiable independently of the outcome. Attribute a deciding body’s characterization of the claim to that body. Keep findings and outcomes with the Determination. A ruling may document both sides of this distinction. A finding, filing status or `decides` link alone cannot supply a missing claim. Hold unsupported mappings for owner review and preserve existing identifiers pending a separate migration decision.

### AIEL-2024-001 claim wording correction approved

On 2026-12-23 Sam Rogers approved the same v1 Allegation summary for AI Incident Law AIEL-2024-001 and the [Air Canada example](../../../examples/air-canada/records/allegation-misrep.json) under decisions 8 and 9.

> Moffatt said they relied on Air Canada’s chatbot, which advised that passengers could request a reduced bereavement fare within 90 days of ticket issuance, even after travel. The linked policy excluded requests once travel was complete.

[2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do), paragraphs 3 and 15–17, supports the reliance claim and the distinction between the chatbot and the linked policy. The example starts the 90 days after travel and adds a prior approval requirement unsupported by that passage. AI Incident Law uses the correct trigger but includes the liability finding. Keep the tribunal’s characterization in paragraph 24 attributed to the tribunal and its finding in paragraph 32 with the Determination.

Apply the paraphrase to the owner projection, example and mirror during coordinated migration. Preserve identifiers, the cross-repository link and the owner’s decision to keep the matter searchable outside admitted AI-incident counts. Implementation and verification remain pending.

### AIEL-2026-069 Allegation mapping hold approved

On 2026-12-23 Sam Rogers approved retaining AIEL-2026-069 in AI Incident Law while holding its Allegation mapping for v1 under decision 9. The [Mitchell final order, D2026-16](https://foiadocuments.uspto.gov/oed/Mitchell-Order-D2026-16-Redacted.pdf), paragraphs 6–8, records jointly stipulated facts. Paragraph 19 records acknowledged violations and paragraph 20 orders the agreed public reprimand. These passages support the incident and outcome. They do not independently identify the underlying disciplinary allegation.

At AI Incident Law `ab9e81a`, `aiel-2026-069-determination` links only to `aiel-2026-069-allegation` through `decides`. Hold acceptance of that mapping and the dependent link until the record supports a distinct claim or a separate migration decision resolves the dependency. Preserve the incident, stipulated facts, outcome, identifiers and existing links. The hold authorizes no deletion or reclassification.

### AIEL-2026-049 opening brief verification correction approved

On 2026-12-23 Sam Rogers approved correcting the opening-brief sequence in `error_description` and `mitigation_gap` for AIEL-2026-049. Azar reported asking a consultant to prepare an AI-assisted draft. The consultant warned him to check the citations. Azar said he asked a paralegal to check them before an AI system shortened the brief. The court found no indication that he checked for citation changes afterward. Azar attributed the errors to the shortening step.

Describe the gap as a lack of evidence of renewed verification after editing. Do not infer that the initial check was completed, that Azar ignored the warning or that no review occurred. Keep the reply brief separate.

The [February 18 appellate opinion, B329314, section I](https://websitedc.s3.amazonaws.com/documents/EFD_USA_v_BAND_PRO_FILM_AND_DIGITAL_IN_USA_18_February_2026.pdf#page=4) supports this sequence. The [March 13 modification](https://casemine.com/judgement/us/69b561fb17c547604acb9d2e) concerns a different passage. Both sources are third-party copies. The retained June 10 conference list establishes the denial of review only. Owner source admission, implementation and verification remain pending.

### AIEL-2026-049 citation classification correction approved

On 2026-12-23 Sam Rogers approved changing `error_type` from `hallucinated authority` to `fabricated quotations and misrepresented holdings`, the existing category used for AIEL-2026-070. Replace the `hallucinated-citations` tag with `fabricated-quotations` and `misrepresented-holdings`. Preserve unrelated tags.

Identify the actual text and holdings of the cited California decisions in `canonical_source_conflicted`. Align the title and description with the defects identified in [B329314, section I and footnote 6](https://websitedc.s3.amazonaws.com/documents/EFD_USA_v_BAND_PRO_FILM_AND_DIGITAL_IN_USA_18_February_2026.pdf#page=3). The court identified invented quotations attributed to real decisions in both briefs and misstatements of what the authorities decided. Remove the assertion that the cited cases did not exist. Preserve the [opening brief verification sequence](#aiel-2026-049-opening-brief-verification-correction-approved). Owner source admission and implementation remain pending.

### AIEL-2026-049 co-counsel characterization correction approved

On 2026-12-23 Sam Rogers approved removing the characterization of Mitchell Keiter as exonerated from `error_description`, `reliance_or_harm` and `notes_on_resolution`. Use the following account consistently across those fields.

> Mitchell Keiter signed the reply brief and stated that his responsibility was limited to formatting and filing it. The court imposed the $900 sanction on David Azar alone.

The [appellate opinion, section I](https://websitedc.s3.amazonaws.com/documents/EFD_USA_v_BAND_PRO_FILM_AND_DIGITAL_IN_USA_18_February_2026.pdf#page=4) identifies Azar as the signer of the opening brief and Keiter as the signer of the reply. Attribute the description of Keiter’s limited responsibility to him. The sanction against Azar alone does not establish a broader finding of exoneration. Preserve the petition disposition, identifiers and both earlier corrections. Owner source admission, implementation and verification remain pending.

## Decision 10 approved, who asserted the claim

The [Allegation schema](../../../schema/allegation.schema.json) distinguishes `asserted_by_party` from `related_to_party` and `asserted_by_adopter`. At AI Incident Law `ab9e81a`, all 71 active Allegations link to a Party marked as deployer through `related_to_party`. All use the same legacy `asserted_by` fallback reporting that the indexed fields do not identify the asserting party. None supplies `asserted_by_party`. This describes the export. The underlying source may identify the speaker.

In 2024 BCCRT 149, paragraph 3 attributes the reliance and refund claim to Moffatt. Paragraph 4 attributes the procedural objection to Air Canada. The [proceeding example](../../../examples/air-canada/records/proceeding-moffatt.json) identifies their roles in the case. The [reliance example](../../../examples/air-canada/records/allegation-reliance.json) identifies Moffatt as the asserting party and Air Canada as the related party.

Sam Rogers approved this standard for v1 on 2026-12-23. Attribute each claim to a Party only when the source connects that Party to that particular assertion. A proceeding role, a deployer link, the body reporting the claim or the adopter publishing it alone cannot establish who made it. An otherwise supported claim may retain an unknown speaker. Preserve that uncertainty without guessing an identity.

### AIEL-2025-006 claim wording correction approved

On 2026-12-23 Sam Rogers approved this v1 Allegation summary for AIEL-2025-006 under decisions 8–10.

> The U.S. Army Corps of Engineers alleged that Huffman Construction’s post-hearing reply brief appeared to rely on AI because it contained false or misleading citations to the hearing transcript, the Rule 4 file and case law.

The [October 23, 2025 Board decision](https://websitedc.s3.amazonaws.com/documents/Huffman_Construction_LLC_Hamady_10.23.25_Non-Disp_Decision.pdf#page=2), ASBCA Nos. 62591 and 62783, identifies the reply brief in paragraph 4 and attributes the motion to strike to the Corps in paragraph 5. Identify the Corps as the asserting party. Keep counsel’s admission in paragraph 6 and the Board’s independent findings in paragraph 7 separate from the Corps’ allegation. Preserve the qualification that AI use appeared likely to the Corps.

The reviewed copy is hosted by a third party. Owner source admission, implementation and verification remain pending. Preserve the incident, outcome, identifiers and existing dates.

## Decision 11 approved, participation in a proceeding

The [Proceeding schema](../../../schema/proceeding.schema.json) allows an adopter to identify participants in `parties` and describe their roles in `actor_roles`. The [Party schema](../../../schema/party.schema.json) also permits general `roles`. In AI Incident Law at `ab9e81a`, the exporter uses the incident deployer when the native proceeding omits its party list. Of 73 active Proceedings, 71 use that fallback. AIEL-2024-001 explicitly lists Air Canada. AIEL-2023-002 explicitly supplies an empty list. No exported Proceeding supplies `actor_roles`. These counts describe how the links were generated. They do not establish which links are supported.

In AIEL-2026-072, the order in case 2:12-cv-00970-TS, document 385, page 1, lists Brigham Young University among the defendants and describes two lawyers appearing as its counsel in response to a show-cause order. The export links the combined deployer record for the lawyers. Their participation as counsel and the university’s status as a defendant are distinct.

Sam Rogers approved this standard for v1 on 2026-12-23. Require source support for an actor’s participation in the particular proceeding before listing that actor in `Proceeding.parties`. A general role such as deployer alone is insufficient. Where participation is supported but the precise capacity is unclear, retain the participant without assigning a more specific role. Hold unsupported links for owner review.

## Decision 12 approved, roles within a group

Decision 11 addresses participation. The [actorRole definition](../../../schema/common.schema.json) pairs a role with a Party identifier. When a single identifier covers several people, assigning a role to that identifier can obscure which person performed the work.

In AIEL-2026-072 at AI Incident Law `ab9e81a`, one Party record names both lawyers and carries the role `deployer`. Document 385, pages 1–2, reports that Pehrson described using AI to draft the briefing. The court found that both lawyers failed to make a reasonable inquiry. That shared finding alone does not establish that Clark also used AI to draft the briefing.

Sam Rogers approved this standard for v1 on 2026-12-23. Preserve the scope of each role attribution. Record a shared role when the source supports it for the group. When the source distinguishes individual roles, attribute each only to the supported actor. If a combined record cannot express that distinction, retain it in the evidence and hold the ambiguous role assignment for owner review. Identifier changes and record splitting remain separate decisions.

## Decision 13 approved, identifying a duty holder

The [Obligation schema](../../../schema/obligation.schema.json) distinguishes a category of actors in `duty_holder_roles` from specific Parties in `duty_holders`. At AI Incident Law `ab9e81a`, the exporter assigns `deployer` to all 71 active Party records from the incident data. That label describes the adopter’s classification. It provides no independent evidence that a particular duty applies.

The [Air Canada Party](../../../examples/air-canada/records/party-air-canada.json) carries the roles `respondent` and `deployer`. In 2024 BCCRT 149, paragraph 26, the tribunal expressly identifies Air Canada as owing Moffatt a duty of care. That passage supports naming the company in the [reasonable care example](../../../examples/air-canada/records/obligation-reasonable-care.json).

Sam Rogers approved this standard for v1 on 2026-12-23. Name a Party in `duty_holders` only when the evidence connects that Party to the particular duty, preserving the source’s scope and conditions. When the source supports only a class of actors, retain the supported role in `duty_holder_roles` and leave individual applicability unresolved. A matching Party label alone cannot establish that connection.

### Worked example for decisions 12 and 13, signing on behalf of a party

In PubLedge at `e07a0713`, section 1 of the retained agreement for `us-ut-oaip-rma-2026-001` identifies four organizations as parties. Section 15 describes individuals signing on behalf of their respective entities. The Instrument lists the four organizations in `parties` and assigns their roles through `actor_roles`.

Under [decision 12](#decision-12-approved-roles-within-a-group), preserve who signed and in what capacity. Under [decision 13](#decision-13-approved-identifying-a-duty-holder), the representative’s signature alone does not establish that the individual personally undertook the organization’s duties. A personal undertaking needs its own support. Under decision 2, report the signers’ statements about their authority without certifying legal validity. Sam Rogers confirmed this application of the existing rules on 2026-12-23.

## Decision 14 approved, who is owed a duty

The [Obligation schema](../../../schema/obligation.schema.json) distinguishes specific Parties in `owed_to` from beneficiary roles in `owed_to_roles`. In 2024 BCCRT 149, paragraph 26, the tribunal expressly states that Air Canada owed Moffatt a duty of care. The same passage supports both sides of the [reasonable care example](../../../examples/air-canada/records/obligation-reasonable-care.json) under decision 1. Moffatt’s status as claimant alone would not establish who was owed that duty.

Sam Rogers approved this standard for v1 on 2026-12-23. Name a Party in `owed_to` only when the evidence supports that the particular duty is owed to that Party, subject to the source’s scope and conditions. When the source identifies only a class of beneficiaries, retain the supported role in `owed_to_roles` and leave individual entitlement unresolved. Participation in a proceeding, exposure to harm or an incidental benefit alone cannot establish this relationship.

## Decision 15 approved, joint issuance

The [protocol](../../../PROTOCOL.md) permits multiple authorities in `issuedBy` for a jointly issued [Instrument](../../../schema/instrument.schema.json) or [Determination](../../../schema/determination.schema.json). The legacy Proceeding spelling retains its hearing-authority meaning.

In AIEL-2024-008, the March 8, 2024 federal Opinion and Order, pages 4–5, paragraphs 2–4 of the order, distinguishes the Grievance Committee’s recommendation from the district court’s adoption of it and imposition of discipline. At AI Incident Law `ab9e81a`, the Determination names the district court alone in `issuedBy` and describes the committee’s contribution in the notes.

Sam Rogers approved this standard for v1 on 2026-12-23. Include each authority in `issuedBy` only when the source supports its issuance of the particular act. One passage may support multiple issuers under decision 1. Adoption of a recommendation alone does not make the recommending body a joint issuer of the resulting order. Preserve the contribution with its own attribution.

## Decision 16 approved, hearing authority by stage

The [Proceeding schema](../../../schema/proceeding.schema.json) uses `heardBy` for the body handling the matter. Legacy Proceeding `issuedBy` has the same hearing-authority meaning. Decision 15 concerns issuance of an Instrument or Determination.

In AIEL-2024-017 at AI Incident Law `ab9e81a`, two Proceedings link the same Allegation to distinct stages. The federal removal record identifies the U.S. District Court for the Southern District of Texas. The state trial record identifies the 125th Judicial District Court of Harris County. The federal order in case 4:24-cv-00801, document 30, page 2, paragraph 3, directs remand to the state court. The owner records leave subsequent state activity unresolved.

Sam Rogers approved this standard for v1 on 2026-12-23. Require evidence connecting each hearing authority to the particular proceeding and stage represented. Preserve the distinction between a referral or remand destination and documented action by the receiving body. Do not infer a later hearing or ruling from the transfer alone. This evidence rule does not require a separate record for every procedural step.

## Decision 17 approved, authority roles for an instrument

The [protocol](../../../PROTOCOL.md) and [Instrument schema](../../../schema/instrument.schema.json) distinguish administration (`administeredBy`), regulation (`regulatedBy`) and enforcement (`enforcedBy`). The [Italy migration check](../../../scripts/lib/eal-authority-retirement.mjs) retains the Authority’s `regulator` label and the Instrument’s `administeredBy` link while requiring removal of `enforcedBy`. The [regression test](../../../scripts/test-eal-authority-retirement.mjs) verifies that specific change. It does not establish the agency’s functions or the source adequacy of the retained link.

Sam Rogers approved this standard for v1 on 2026-12-23. Require evidence connecting the authority to each function claimed for the particular Instrument. A general role label alone cannot establish any of these links. One passage may support several functions when it identifies each. Preserve limits on scope and timing. Hold an unsupported link for owner review without discarding separately supported roles or inferring that the authority lacks the function.

## Decision 18 approved, enforcement of a specific remedy

Decision 17 covers the Instrument. The [Obligation schema](../../../schema/obligation.schema.json) also permits a Reparation to name an `enforcement_authority`. The [historical Colorado example](../../../examples/colorado-sb24-205/README.md) names an authority for a [civil penalty](../../../examples/colorado-sb24-205/records/obligation-violation-reparation.json) and separately models a [constraint on enforcement](../../../examples/colorado-sb24-205/records/determination-co-sb24-205-stay-order.json). This illustrates the distinction without establishing actual enforcement history.

Sam Rogers approved this standard for v1 on 2026-12-23. Name an authority on a Reparation only when the evidence connects its enforcement role to that remedy. A broader provision can supply that evidence if its scope covers the remedy. Do not automatically copy the Instrument’s `enforcedBy` value. Preserve limits on timing and scope. The designation alone establishes neither present enforceability nor action taken in a particular case.

## Decision 19 approved, proposed roles in an instrument

The [Instrument schema](../../../schema/instrument.schema.json) permits `parties` and `actor_roles`. In PubLedge at `e07a0713`, the unissued template `us-ut-oaip-jia-2026-001` identifies Utah OAIP as the intended authority. The proposed Instrument assigns it the role `interpreting_authority`. The corresponding Party record carries that role and states that authority sign-off remains pending. Reading the role alone loses the qualification.

Sam Rogers approved this standard for v1 on 2026-12-23. Preserve a proposed or illustrative role as such wherever the relationship is presented, including when viewed apart from the Instrument. A draft can establish whom its author intended for a role. Require evidence of acceptance or performance before describing the actor as having accepted or performed that role. Leave actual participation unresolved when the draft is the only evidence.

## Role coverage review

The December 23 review of the [shared vocabulary](../../../schema/context.jsonld), record schemas and [actor and grounding decisions](../../decisions/actors-and-deontic-grounding.md) found no additional role rule needed. Decisions 2 and 10 distinguish the reporting adopter, related parties and the person making a claim. Decisions 11–14 and 19 cover participation, capacity, duties, beneficiaries and proposals. Decisions 2–3 and 15–18 cover authority attribution, scope and functions. The protocol already distinguishes recognition of an existing duty from imposition of a new one. Individual mappings still require source review.

## Decision 20 approved, sufficient evidence for a claim

Under [decision 31](#decision-31-approved-documentation-for-withdrawn-assertions), documenting evidence gaps for the discarded portion of a claim is recommended. The portion retained still needs support.

Decision 1 establishes how to trace and reuse evidence. The [source-meaning cases](../../fixtures/source-meaning-v1/README.md) distinguish support, contradiction and insufficient evidence.

In the [PubLedge agreement used for decisions 12 and 13](#worked-example-for-decisions-12-and-13-signing-on-behalf-of-a-party), section 2.B makes delivery of written notice the trigger for commencement. Section 15 distinguishes execution from commencement. Together they establish the trigger. They do not establish whether or when notice was delivered. The signature dates alone cannot supply a start date. Missing proof of delivery also cannot establish non-delivery.

Sam Rogers approved this standard for v1 on 2026-12-23. Treat evidence as sufficient when a reviewer can establish every material part of the claim from the identified passage or passages in context, without supplying an unstated premise. One document can suffice. When only part of a claim is supported, narrow it to the supported statement or leave the full claim unresolved. Record what is missing. A link or document label alone cannot establish what the contents support.

## Decision 21 approved, evidence of uncertainty

In AIEL-2026-071 at AI Incident Law `ab9e81a`, the retained order reports counsel’s account of using a search tool to locate authorities. The concurrence expressly leaves open whether counsel also used it to draft the brief. That passage supports a statement about what the concurrence left unresolved. It establishes neither use nor non-use for drafting. The exported description instead attributes affirmative drafting use to the order.

Sam Rogers approved this standard for v1 on 2026-12-23. Allow a reviewer to mark a precisely attributed statement of uncertainty as supported when the source expressly establishes that uncertainty. Preserve whose knowledge or finding is limited and in what context. Silence or missing evidence alone cannot establish that the source declared the fact unknown. Keep any unsupported assertion about the event separate. Under the [report contract](../../contracts/conformance-report-v1.md), an unknown or conflicted review outcome still blocks acceptance.

### AIEL-2026-071 drafting correction approved

Sam Rogers approved this wording correction on 2026-12-23 under decision 21. In AIEL-2026-071, replace only the last sentence of `error_description` with the following sentence.

> In his concurrence, Judge Glickman said it was unknown whether Hall also used the tool to draft the brief.

The retained Douglas order in No. 24-CV-1099, PDF page 2, reports counsel’s use of the search tool to locate authorities and her failure to verify the citations. Judge Glickman’s concurrence, PDF page 19 (printed page 18), expressly leaves drafting use unknown. The PDF and transcript at AI Incident Law `ab9e81a` matched the admission receipt. The existing field receipt repeats the unsupported sentence.

Preserve the reported research use, verification failure, classification, identifiers and dates. Owner implementation remains pending. Refresh the field evidence with both passages and verify the regenerated copies. The correction leaves the separate Allegation migration under decisions 8 and 9 open.

## Decision 22 approved, when a search can establish absence

At AI Incident Law `ab9e81a`, the 71 unique active Allegations in `api/v1/of/allegations.json` matched the count in `api/v1/of/index.json`. Checking every object for the top-level key `asserted_by_party` found zero occurrences. That supports a claim about the field in this export. It cannot establish that the underlying sources identify no asserting parties. Paragraph 3 of 2024 BCCRT 149 attributes the refund claim to Moffatt.

Sam Rogers approved this standard for v1 on 2026-12-23. When a negative claim relies on a search, require a defined scope and version or date, evidence that the material covers that scope, and a reproducible check capable of detecting what the claim excludes. Limit the conclusion to that scope. If coverage or detection is incomplete, report what was checked and what was not found, and leave the wider claim unresolved. A keyword search alone cannot exclude differently worded statements.

## Decision 23 approved, matching the source version to the claim

In synthetic [cases SM-021 and SM-022](../../fixtures/source-meaning-v1/cases.json), the introduced bill proposes July 1, 2026 as the commencement date. Section 3 of the supplied enacted amendment replaces that date with January 1, 2027. Each version supports a statement about its own wording. The amendment settles what changed between the two versions. The packet contains no subsequent enactments and makes no claim of complete coverage through a later date.

Sam Rogers approved this standard for v1 on 2026-12-23. Require evidence that the cited version covers the provision, scope and date the claim addresses. A historical claim can rely on the identified historical version. A claim about what applies as of a later date requires evidence covering relevant changes and their timing through that date. If coverage ends earlier, limit the claim to the supported version or period and leave later applicability unresolved. Retrieval order alone cannot establish which version applies.

## Decision 24 approved, independent corroboration

Decision 1 permits reuse of evidence across assertions. Decision 20 allows one document to suffice. A separate question arises when a reviewer claims that multiple sources independently confirm the same assertion.

For AIEL-2026-045 at AI Incident Law `ab9e81a`, the four evidence entries for the caption, admission, corrective steps and operative terms cite different passages of the January 16, 2026 order. All four point to the same retained text and digest. They support review of distinct claims. Their number alone establishes no independent corroboration.

Sam Rogers approved this standard for v1 on 2026-12-23. Describe evidence as independent corroboration only when the reviewer can trace the same claim to distinct evidentiary origins. Copies, mirrors and summaries that repeat one account share its origin for that claim. A single document may contain independently sourced accounts if their separate origins are traceable. If independence is unclear, retain the evidence without claiming corroboration. This adds no minimum source count.

## Decision 25 approved, conflicting evidence

Under [decision 31](#decision-31-approved-documentation-for-withdrawn-assertions), an adopter may withdraw a disputed assertion without reconstructing every account or specifying how to resolve the dispute. Any account that remains must preserve material conflicts.

In 2024 BCCRT 149, paragraphs 15–17, the tribunal reports that the chatbot invited requests after travel within 90 days of ticket issuance, while the linked webpage excluded requests after travel. The passages support both attributed accounts and the statement that the instructions differed. An unqualified claim about eligibility requires further evidence.

Sam Rogers approved this standard for v1 on 2026-12-23. Before marking a claim conflicted, check whether the evidence addresses the same proposition, scope and time. Preserve each account and its attribution. If material evidence remains incompatible, block acceptance of the disputed claim and record what would resolve it. A reviewer may still support an accurate account of the disagreement. Document the basis for any resolution. Citation count alone cannot settle the conflict.

## Decision 26 approved, retained copies and mirrors

For AIEL-2026-032 at AI Incident Law `ab9e81a`, the owner receipt identifies a Justia copy of the March 5, 2026 opinion in D085584 together with the March 13 modifying order. The retained PDF and extracted text match their recorded digests. These checks establish consistency with the receipt. They cannot authenticate the original filing or establish later events.

Sam Rogers approved this standard for v1 on 2026-12-23. Allow a retained or mirrored copy to support a historical claim without a live issuer link when the reviewer can document its origin, establish the document’s identity and version, and verify the relevant passage and qualifications against the retained material. Disclose the copy’s provenance and limits. If identity or fidelity remains uncertain, hold the affected claim. Keep live availability, currentness and owner publication requirements separate.

## Decision 27 approved, translated evidence

In synthetic [cases SM-017 and SM-018](../../fixtures/source-meaning-v1/cases.json), the German passage says the court did not establish that the defendant used AI. The supplied English translation drops the negation and says the court established AI use. A reviewer can verify exactly what the translation says while still rejecting it as evidence of the original meaning.

Sam Rogers approved this standard for v1 on 2026-12-23. When a claim about an original source relies on a translation, identify the source language, version and passage, and document how the translation was checked for material meaning in context. Preserve negation, attribution, force, conditions and exceptions. If fidelity cannot be established, limit the claim to what the identified translation says or hold it for review. An independently authoritative language version may support a claim in its own right. This rule does not require publication of the full original.

## Decision 28 approved, the role of a source for each claim

For AIEL-2024-010 at AI Incident Law `ab9e81a`, the Department of Justice case page gives a first-party account of the government’s filing of a Statement of Interest and summarizes the plaintiffs’ allegations. The court’s final order, ECF 135, paragraph 9, documents settlement approval. Neither the government’s account of the allegations nor settlement approval alone establishes liability.

Sam Rogers approved this standard for v1 on 2026-12-23. Assess the source’s role for each claim. Identify what the author directly records, what the author reports from others and what the author infers. A document may serve several roles. Preserve attribution and apply the owner’s admission requirements to each use. A document-wide label such as `official` or `primary` cannot by itself settle the evidentiary weight of every passage.

## Decision 29 approved, calculated values

Decision 28 concerns what a source reports. A reviewer may also encounter a value calculated by the adopter. In AIEL-2026-072 at AI Incident Law `ab9e81a`, document 385, page 3, orders Pehrson to pay $2,000 and Clark to pay $1,000. Adding the two distinct penalties gives $3,000 in penalties ordered. The sum alone establishes neither a joint obligation nor payment.

Sam Rogers approved this standard for v1 on 2026-12-23. Accept a calculated value when the reviewer can reproduce it from individually supported inputs using a documented method that preserves their scope, units and qualifications. Label the result as calculated and retain the inputs and their attribution. If the calculation depends on an unresolved assumption, hold the result and preserve the supported inputs.

## Decision 30 approved, evidence for retirement notices

AI Incident Law [merged duplicate 039 into 026](../normative-dfe5feb/README.md#decision-8-approved-ai-incident-law-duplicate-merge) in owner commit `fb77023`. At `ab9e81a`, each of the three 039 notices preserves the identifier and type from the parent of that commit and points to the corresponding 026 Allegation, Proceeding or Determination. The allegation wording differs between the old and surviving records.

Sam Rogers approved this revised standard for v1 on 2026-12-23. Adopters SHOULD retain available evidence of the former identifier and type, the reason for retirement and the basis for any successor relationship. Gaps in this documentation alone do not block correction or retirement under MR-SOURCE. An adopter may withdraw an error without reconstructing the full history or repeating the error in the notice.

Existing [identifier continuity and reviewed removal rules](../../../PROTOCOL.md#id-federation-and-crosswalks), [former type checks](../normative-dfe5feb/README.md#decision-10-approved-exact-tombstone-former-types) and [replacement checks](../normative-dfe5feb/README.md#decision-11-approved-replacement-links-across-baseline-states) still apply. Any substantive claim the notice or successor makes about the underlying matter still needs its own support.

## Review of correction burdens

The December 23 review asked whether an adopter could remove an unsupported assertion promptly while keeping the remaining record accurate. Decision 31 amends decisions 1, 20 and 25. The other 26 decisions reviewed below remain unchanged.

| Decisions | Effect on a correction | Recommendation |
|---|---|---|
| 1 | A full disposition for a discarded assertion could require recovering a missing source version, locator and digest before removing the error. | Recommend retaining available detail for the withdrawn assertion. Keep separate dispositions and rechecks for affected claims that remain. |
| 2–4, 6–9 | Removing an unsupported scope, category, quotation or finding does not require proving its opposite. A corrected summary or classification still makes a claim. | Keep source fidelity and minimum record requirements. |
| 5 | An adopter can withdraw an unsupported operator before investigating a mapping defect. Accepting a generic Obligation still asserts a concrete position. | Keep the mapping check for acceptance of the fallback. |
| 10–19 | Removing a role or link can leave other roles intact. Omitting a material qualification could change the meaning of a retained role. | Keep role-specific support and qualifications. Check affected representations for consistency. |
| 20, 25 | Reconstructing missing evidence, preserving every account or specifying what would resolve a dispute can delay withdrawal even when the adopter makes no claim about the dispute. | Recommend those details for the withdrawn portion. Keep the evidence and conflict rules for any account still asserted. |
| 21–24, 26–29 | Removing a claim of certainty, absence, currentness, corroboration, source meaning or a calculated result requires no substitute claim. | Keep the tests when the corrected record still makes such a claim. |

The [report contract](../../contracts/conformance-report-v1.md) requires fresh review of changed inputs before conformance acceptance. The [historical identifier review](../normative-dfe5feb/README.md#decision-6-approved-r10-r12-r13-and-r27) addresses continuity before G7 acceptance. Neither makes prior acceptance a prerequisite for correcting the underlying data.

## Decision 31 approved, documentation for withdrawn assertions

In the [Italy example](#decision-17-approved-authority-roles-for-an-instrument), the [migration check](../../../scripts/lib/eal-authority-retirement.mjs) removes `enforcedBy` and retains `administeredBy`. Withdrawing the enforcement link makes no claim that the authority lacks enforcement powers. The administration link still needs its own support.

Sam Rogers approved this amendment to decisions 1, 20 and 25 on 2026-12-23. When an adopter withdraws an assertion or narrows it, the adopter SHOULD retain available evidence, gaps and conflict details for the discarded portion. Missing detail alone does not block correction. Document the change under the existing correction rules. Check affected mappings and require support for every retained or replacement claim, including any assertion about why the old claim was wrong. Preserve material qualifications, identifier continuity and the [existing acceptance requirements](../../v1-acceptance-contract.md).

### AIEL-2026-040 referral correction approved

On 2026-12-23 Sam Rogers approved withdrawing the unsupported Colorado State Bar referral from AIEL-2026-040 under decisions 20 and 31. Remove the affirmative referral statements from `error_description` and `reliance_or_harm` and remove the `bar-referral` tag. Replace “Bar referral confirmed” in `notes_on_resolution` with the following sentence.

> The court considered referring Kachouroff to the Virginia Bar and declined to do so.

The [Coomer order, document 424](https://storage.courtlistener.com/recap/gov.uscourts.cod.215068/gov.uscourts.cod.215068.424.0.pdf#page=13), dated May 7, 2026, describes a proposed Virginia referral on page 13 and declines it on page 15. The operative terms on pages 16–17 do not establish a Colorado referral. Leave any separate action outside the order unresolved. Owner implementation and verification of the regenerated Allegation and Determination remain pending. This disposition covers only the referral.

### AIEL-2026-040 monetary sanction correction approved

On 2026-12-23 Sam Rogers approved correcting the monetary attribution in `error_title`, `error_description`, `reliance_or_harm` and `notes_on_resolution`. Use the following wording in the resolution notes alongside the [approved referral correction](#aiel-2026-040-referral-correction-approved).

> The court imposed a $5,000 sanction jointly and severally on Christopher Kachouroff and McSweeney Cynkar & Kachouroff PLLC. The earlier order imposed $3,000 on Kachouroff and his firm and a separate $3,000 on Jennifer DeMaster. The court reported cumulative sanctions of $8,000 for Kachouroff.

The [Coomer order, document 424](https://storage.courtlistener.com/recap/gov.uscourts.cod.215068/gov.uscourts.cod.215068.424.0.pdf#page=4), page 4, recounts the earlier sanctions. Page 16 attributes the $8,000 to Kachouroff. Paragraph 3 on pages 16–17 imposes a single $5,000 sanction. Keep DeMaster’s sanction separate. Leave payment and any AI use by the firm unasserted. Owner implementation remains pending.

### AIEL-2026-040 later filing attribution correction approved

On 2026-12-23 Sam Rogers approved retaining AIEL-2026-040 under AI Incident Law’s undetermined attribution rule. Preserve Kachouroff’s admission of AI use for the earlier brief as historical context. The later response, document 404, attributed a real district court decision to the Tenth Circuit and misstated its holding. The [Coomer order, document 424](https://storage.courtlistener.com/recap/gov.uscourts.cod.215068/gov.uscourts.cod.215068.424.0.pdf#page=13), pages 2, 4–5, 9–10 and 13, distinguishes the earlier admission from the later verification failure. The court questioned counsel’s account and left the cause of the later error undetermined.

| Field | Approved treatment |
|---|---|
| `ai_system_name` | Unspecified AI (raised in the record; attribution not determined) |
| `error_type` | Misattributed authority and misrepresented holding |
| `confidence_score` | `medium` |
| `tags` | Replace `admitted-ai` with `attribution-not-determined`. |
| `notes_on_resolution` | Include the court’s qualification “regardless of whether it was initially AI-generated or not” (page 13). |

Describe the later citation defect consistently in the title, description, verification gap and harm summary. Leave AI causation unresolved. Preserve the approved referral and monetary corrections, stable identifier and dates. Owner admission evidence and regeneration remain pending.

## Decision 32 approved, scope of unresolved review questions

At AI Incident Law `ab9e81a`, the same `source_review_unresolved` list for AIEL-2025-004 appears on five records, including the court and the Determination. The retained order, ECF 181, page 17, directs Ayala to pay $3,000. The receipt leaves payment unverified. Reporting the penalty ordered requires no investigation of later payment. Payment matters only if a claim or an applicable inclusion criterion depends on it.

Sam Rogers approved this standard for v1 on 2026-12-23. Trace an owner’s open question to the assertions and inclusion criteria it could materially affect. Keep those unresolved until supported, narrowed or withdrawn. Preserve the qualification and allow separate review of unaffected claims. If the scope is unclear, hold the potentially affected claims for clarification. An absent flag supplies no evidence of review. A missing required owner approval or an unknown or conflicted [manual review outcome](../../contracts/conformance-report-v1.md) still blocks acceptance.

## Decision 33 approved, selective and complete coverage

The [retained New York S8828 excerpt](../../fixtures/source-meaning-v1/cases.json) in `ny-disclosure`, section 1428(2), lines 31–34, lists three renewal triggers. The excerpt calls for renewal every two years or sooner if model ownership transfers or the reported information changes materially, whichever occurs first. A record can identify ownership transfer as one trigger. A schedule giving only a two-year interval would miss earlier deadlines.

Sam Rogers approved this standard for v1 on 2026-12-23. Adopters MAY select which claims to extract within their declared scope. They MUST preserve every qualification that materially affects a selected claim. They SHOULD disclose coverage limits wherever readers could reasonably assume completeness. An explicit claim of completeness MUST be supported by a reproducible review for omissions across the defined scope and source version. Existing owner and conformance requirements still apply.

## Decision 34 approved, assisted evidence review

In the same [New York excerpt](../../fixtures/source-meaning-v1/cases.json), section 1428(6) directs publication of a list of filers with specified contact information excluded. A tool looking for publication duties could correctly select this passage for review. As [case SM-010](../../fixtures/source-meaning-v1/labels.json) illustrates, the passage leaves open whether the filings themselves must be published.

Sam Rogers approved this standard for v1 on 2026-12-23. Reviewers MAY use a tool to map candidate claims to passages, assess support, flag possible omissions, contradictions and exceptions, and check calculated values. For each suggestion used in a disposition, the authorized reviewer MUST check the identified source version, passage and material qualifications against the claim. A tool’s verdict or confidence alone cannot establish support, contradiction or complete coverage. Preserve the reviewer’s authority and rationale under the [report contract](../../contracts/conformance-report-v1.md). This adds no mandatory tool or second reviewer and leaves owner approval requirements unchanged.

## Decision 35 approved, event dates and precision

The [header in case SM-014](../../fixtures/source-meaning-v1/cases.json) identifies February 14, 2024 as the date the tribunal issued its decision. It supports the [Determination](../../../schema/determination.schema.json) field `issued_date`. The [reviewed label](../../fixtures/source-meaning-v1/labels.json) leaves the [Proceeding](../../../schema/proceeding.schema.json) field `filed_date` unresolved on that evidence. Decision 23 addresses which source version to use. A single version can describe several events.

Sam Rogers approved this standard for v1 on 2026-12-23. A supplied date MUST be supported for the specific event, procedural stage and precision asserted. When the source establishes only a month, year or range, reviewers SHOULD preserve that precision in the evidence. Omit an optional exact date if the day is unknown. Never substitute a nearby event date or invent a day to fit the field. Correcting an unsupported date requires no search for a replacement unless an applicable requirement calls for one.

## Decision 36 approved, evaluating decision models

Sam Rogers approved this optional, model-neutral test on 2026-12-23 for [assisted evidence review](#decision-34-approved-assisted-evidence-review). Give the evaluator four short synthetic documents with three labeled passages each. For each document, classify three claims, select one passage and assess two summaries against a stated scope. Freeze the inputs, expected answers and thresholds before scoring. Keep the answer key separate from the model input.

| Capability | What the model must distinguish | Threshold on this test |
|---|---|---|
| Claim support | Supported, contradicted or unsettled by the supplied evidence | At least 11 of 12 correct. Zero false support among the eight contradicted or unsettled claims. |
| Passage selection | The passage that answers the question among three candidates | All 4 correct. |
| Completeness | A summary covering the stated scope versus one missing a material detail | At least 7 of 8 correct. Zero false completeness among the four incomplete summaries. |

Require all 24 valid answers for a score. An explicit unsettled judgment is a valid answer. Report missing or malformed responses as an incomplete run. Report each capability and both critical error counts separately. All thresholds must hold together.

For example, a notice gives an issue date and says the response is due 20 days after service unless extended. The service date is unsettled. Calling the issue date the service date is false support. Accepting a deadline summary that drops the extension exception is false completeness. Either error fails the test even at 23 of 24 correct.

Meeting this threshold qualifies the tested configuration for further evaluation on unfamiliar material. The test measures judgments over supplied alternatives. It establishes neither open-ended discovery nor authority to accept evidence. Decision 34 and existing conformance requirements remain unchanged.

## Remaining review

As of 2026-12-23, decisions 1–36 are approved. No further evidence-sufficiency rule is queued. The [review ledger](../g2-g4-86597c5/README.md#review-ledger) maps to existing decisions. Apply decisions 4–5 to operator evidence (R01), 6 to categories (R02), 2–3 to authority and jurisdiction (R07 and R21), and 7–9 and 20 to wording and scope (R08).

MR-SOURCE remains pending. Verify the approved EveryAILaw, PubLedge, [AIEL-2024-001](#aiel-2024-001-claim-wording-correction-approved), [AIEL-2025-006](#aiel-2025-006-claim-wording-correction-approved), [AIEL-2026-034](#aiel-2026-034-quotation-correction-approved) and [AIEL-2026-071](#aiel-2026-071-drafting-correction-approved) corrections after owner implementation. For AIEL-2026-049 verify the [opening brief sequence](#aiel-2026-049-opening-brief-verification-correction-approved), [citation classification](#aiel-2026-049-citation-classification-correction-approved) and [co-counsel characterization](#aiel-2026-049-co-counsel-characterization-correction-approved) together. For AIEL-2026-040 verify the [referral](#aiel-2026-040-referral-correction-approved), [monetary sanction](#aiel-2026-040-monetary-sanction-correction-approved) and [later filing attribution](#aiel-2026-040-later-filing-attribution-correction-approved) together. Preserve the [AIEL-2026-069 mapping hold](#aiel-2026-069-allegation-mapping-hold-approved) and review remaining AI Incident Law mappings. Reassess the complete candidate inventory, including historical notices, before any supported outcome. Bring a new policy question to the steward only when a concrete case exposes a gap. Record migration and identifier changes require separate decisions.
