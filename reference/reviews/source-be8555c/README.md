# MR-SOURCE development assessment

Opened 2026-12-21 against Obligation-First be8555cb5973f5f459155838bc7e6eb4a24d2fb8 and the [three reviewed owner revisions](../normative-dfe5feb/implementation.md#tested-inputs). This is a local evidence inventory with selected owner receipt traces. MR-SOURCE remains pending. No legal determination, currentness check, human verification renewal or candidate acceptance is recorded.

For AI Incident Law, start with the [follow-up on ten holds](#december-27-follow-up-on-ten-mapping-holds). For the first pass see the [December 27 results](#december-27-review-results), [seven new holds](#evidence-needed-to-revisit-the-seven-holds) and [record assessments](#december-27-delegated-review). The original inventory below remains pinned to its opening revisions.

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

### AIEL-2026-023 Allegation mapping hold approved

On 2026-12-24 Sam Rogers approved retaining AIEL-2026-023 in AI Incident Law and holding v1 acceptance of its Allegation mapping under decision 9. Preserve the incident, ruling, identifiers and existing links. The [verification wording correction](#aiel-2026-023-verification-wording-approved) stands independently.

The [April 3 Sixth Circuit opinion in United States v. Farris](https://cases.justia.com/federal/appellate-courts/ca6/25-5623/25-5623-2026-04-03.pdf?ts=1775241085#page=3), pages 2–5, describes the court’s concerns about the briefs, its inquiry, Howe’s admissions and the court’s findings. The passage from the February 23 show-cause order asks about drafting, AI use and citation checks. It does not independently identify an allegation of misconduct. The full order was not located in the targeted search. Farris’s challenge to his sentence is a separate matter.

At AI Incident Law `5f0deac`, the Proceeding’s `hasAllegation` and the Determination’s `decides` each point only to `aiel-2026-023-allegation`. Hold acceptance of both links with the mapping until evidence identifies a distinct claim or a separate migration decision resolves the dependency.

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

### AIEL-2026-027 Allegation mapping approved

On 2026-12-24 Sam Rogers approved retaining the v1 Allegation mapping for AIEL-2026-027 under decisions 8–10. Identify Bruce Stewart as the asserting party and use this summary.

> Bruce Stewart argued that the appellants’ opening brief misquoted real cases and cited other cases that appeared not to exist.

The [April 24 opinion in Ibach v. Stewart, SC-2025-0106, pages 8–13](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=8) quotes Stewart’s response brief. Page 12 supports both parts of the claim. The excerpts do not attribute an allegation of AI use, defects in the later reply or a request for sanctions to Stewart. Keep the [show-cause order and Hall’s admission](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=28) separate from Stewart’s assertion. Keep the court’s findings and sanctions with the Determination.

At AI Incident Law `5f0deac`, the Allegation uses the unidentified-assertor fallback. At migration, preserve the Allegation identifier, represent Stewart separately from Hall’s deployer link and verify `hasAllegation` and `decides` against the [court’s reasoning on pages 33–35](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=33). Owner source admission, implementation and verification remain pending.

### AIEL-2026-030 Allegation mapping approved

On 2026-12-24 Sam Rogers approved retaining the v1 Allegation mapping for AIEL-2026-030 under decisions 8–10 and 12. Identify Juli Gumina and STG Divorce Law as the two asserting parties and use this summary.

> Juli Gumina and STG Divorce Law sought sanctions against Robert S. Hulvat, arguing that his initial appellate brief violated the Illinois Supreme Court’s AI policy and rules by citing nonexistent authorities and fictitious holdings.

[Hulvat v. Gumina, 2026 IL App (3d) 240628-U, paragraph 23](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=7) identifies both movants. The caption also names Jennifer B. Hulvat, but the passage does not attribute the motion to her. [Paragraph 24](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=8) distinguishes the court’s own show-cause order. Keep Hulvat’s concession, the court’s citation count, its findings and the fee award separate from the assertion.

At AI Incident Law `5f0deac`, the Allegation uses the unidentified-assertor fallback. At migration, preserve its identifier, represent each asserting party separately from Hulvat’s deployer link and verify `hasAllegation` and `decides` against [paragraph 28](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=9) and [paragraph 37](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=13). The court granted sanctions but declined to strike the brief and dismiss the appeal. Owner source admission, implementation and verification remain pending.

### AIEL-2026-052 Allegation mapping approved

On 2026-12-24 Sam Rogers approved retaining the v1 Allegation mapping for AIEL-2026-052 under decisions 8–10, 12 and 33. Identify Pete Bansen and Mary Ann Bansen as the asserting parties for the citation claim only. Use this summary.

> Pete and Mary Ann Bansen argued that Daniel Del Biaggio’s opening brief misrepresented the holding of PLCM Group, Inc. v. Drexler and attributed a fictitious quotation to that decision.

[Del Biaggio v. Bansen, A174647, July 10, 2026, introduction and section III](https://law.justia.com/cases/california/court-of-appeal/2026/a174647.html) identifies the respondents and describes the PLCM example in their brief. Keep the court’s separate identification of the Gorman quotation and its attribution of AI use out of the Bansens’ assertion. The court agreed that the PLCM quotation was fictitious. It rejected the argument that the appeal was frivolous and declined to award sanctions to the Bansens. Floyd’s sanction was payable to the court.

At AI Incident Law `5f0deac`, the Allegation uses the unidentified-assertor fallback. At migration, preserve its identifier, represent both Bansens separately from Floyd’s deployer role and verify `hasAllegation` and `decides` against the narrow claim. The inferred `confirmed` disposition must not imply the Bansens prevailed on their motion. Owner source admission, implementation and verification remain pending.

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

### AIEL-2026-023 verification wording approved

On 2026-12-24 Sam Rogers approved one correction across two AI Incident Law fields under decisions 20 and 21. In `error_description`, replace “without verifying the authorities” with “without adequately verifying the authorities”. Replace `mitigation_gap` with the following sentence.

> The court found that Howe relied on staff to supervise AI-generated work and inadequately verified the citations before filing.

In [United States v. Farris, No. 25-5623, April 3, 2026](https://cases.justia.com/federal/appellate-courts/ca6/25-5623/25-5623-2026-04-03.pdf?ts=1775241085#page=4), page 1 describes insufficient verification, page 4 records Howe’s admission and page 5 addresses supervision. These passages do not establish that nobody checked any citation. This limit concerns the evidence reviewed. The court did not expressly declare the extent of checking unknown.

Keep the other fields, identifiers and dates unchanged. Owner source admission, implementation and verification remain pending. Preserve the [separate mapping hold](#aiel-2026-023-allegation-mapping-hold-approved).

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

### AIEL-2026-030 citation description correction approved

On 2026-12-24 Sam Rogers approved the following description of the citation defects in AI Incident Law `error_description` under decisions 20, 25 and 33.

> The court listed nine citations in Hulvat’s initial brief as referring to nonexistent cases. It explained that Hulvat miscited a real case, Krumwiede v. Tremco, Inc., and attributed a quotation to it that the decision does not contain. The court also identified misrepresented holdings in real cases.

[Hulvat v. Gumina, 2026 IL App (3d) 240628-U, paragraph 29](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=9) lists nine entries, explains the Krumwiede discrepancy and separately identifies Lehr as an example of a misrepresented holding. Preserve the court’s count and qualification together. Do not infer a revised total.

Keep the AI policy and appellate rule findings and the [approved error date](#aiel-2026-030-error-date-correction-approved). This correction concerns the incident description only. Owner source admission, implementation and verification remain pending.

## Decision 26 approved, retained copies and mirrors

For AIEL-2026-032 at AI Incident Law `ab9e81a`, the owner receipt identifies a Justia copy of the March 5, 2026 opinion in D085584 together with the March 13 modifying order. The retained PDF and extracted text match their recorded digests. These checks establish consistency with the receipt. They cannot authenticate the original filing or establish later events.

Sam Rogers approved this standard for v1 on 2026-12-23. Allow a retained or mirrored copy to support a historical claim without a live issuer link when the reviewer can document its origin, establish the document’s identity and version, and verify the relevant passage and qualifications against the retained material. Disclose the copy’s provenance and limits. If identity or fidelity remains uncertain, hold the affected claim. Keep live availability, currentness and owner publication requirements separate.

## Decision 27 approved, translated evidence

In synthetic [cases SM-017 and SM-018](../../fixtures/source-meaning-v1/cases.json), the German passage says the court did not establish that the defendant used AI. The supplied English translation drops the negation and says the court established AI use. A reviewer can verify exactly what the translation says while still rejecting it as evidence of the original meaning.

Sam Rogers approved this standard for v1 on 2026-12-23. When a claim about an original source relies on a translation, identify the source language, version and passage, and document how the translation was checked for material meaning in context. Preserve negation, attribution, force, conditions and exceptions. If fidelity cannot be established, limit the claim to what the identified translation says or hold it for review. An independently authoritative language version may support a claim in its own right. This rule does not require publication of the full original.

## Decision 28 approved, the role of a source for each claim

For AIEL-2024-010 at AI Incident Law `ab9e81a`, the Department of Justice case page gives a first-party account of the government’s filing of a Statement of Interest and summarizes the plaintiffs’ allegations. The court’s final order, ECF 135, paragraph 9, documents settlement approval. Neither the government’s account of the allegations nor settlement approval alone establishes liability.

Sam Rogers approved this standard for v1 on 2026-12-23. Assess the source’s role for each claim. Identify what the author directly records, what the author reports from others and what the author infers. A document may serve several roles. Preserve attribution and apply the owner’s admission requirements to each use. A document-wide label such as `official` or `primary` cannot by itself settle the evidentiary weight of every passage.

### AIEL-2026-027 attribution correction approved

On 2026-12-24 Sam Rogers approved replacing the first two sentences of AI Incident Law `error_description` under decisions 20, 28 and 33 with this paraphrase.

> The Supreme Court of Alabama identified numerous invalid, inaccurate or irrelevant citations in W. Perry Hall’s briefs. The reply brief attributed two misquotations in the opening brief to Hall’s first use of an AI research tool. At the hearing, Hall admitted that many authorities cited in his briefs did not exist and that he had improperly used AI to obtain them.

The [April 24 opinion in Ibach v. Stewart, SC-2025-0106, page 2](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=2) describes the citation defects. [Pages 13–14](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=13) distinguish the reply brief’s explanation about two secondary sources from the court’s broader assessment of the reply. [Pages 28–29](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=28) report Hall’s admission at the February 4 hearing.

Preserve the final sentence about dismissal and sanctions, the existing AI attribution, identifiers and dates. Owner source admission, implementation and verification remain pending. See the [verification scope correction](#aiel-2026-027-verification-scope-correction-approved).

### AIEL-2026-027 verification scope correction approved

On 2026-12-24 Sam Rogers approved replacing “No verification of AI-generated authorities before filing.” in AI Incident Law `mitigation_gap` under decisions 20, 28 and 33.

> In the reply brief, Hall acknowledged relying on AI summaries of two articles without independently checking the original texts.

The [April 24 opinion in Ibach v. Stewart, SC-2025-0106, pages 13–14](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=13) quotes the reply brief at page 27, footnote 1. The acknowledgment concerns two secondary sources. Hall’s [hearing admission on page 28](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=28) concerns obtaining nonexistent authorities through AI. Neither passage establishes that Hall checked none of the citations.

Keep the [incident description correction](#aiel-2026-027-attribution-correction-approved) and preserve identifiers and dates. Owner source admission, implementation and verification remain pending. See the [approved Allegation mapping](#aiel-2026-027-allegation-mapping-approved).

### AIEL-2026-030 tool attribution correction approved

On 2026-12-24 Sam Rogers approved setting AI Incident Law `ai_system_name` to “Generative AI legal research tool (unnamed in the order)” under decisions 20 and 28. Replace the quoted tool language in `error_description` with this paraphrase.

> According to the court, Hulvat acknowledged that using generative AI to draft his initial brief caused the citation errors. He said he relied on a legal research tool in good faith.

[Hulvat v. Gumina, 2026 IL App (3d) 240628-U, paragraphs 1 and 3](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=1) describe the court’s finding of AI misuse and its show-cause inquiry. [Paragraph 30](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=10) summarizes Hulvat’s response. Attribute the good-faith assertion to Hulvat. The order does not present the tool description as his verbatim words.

Preserve the court’s findings concerning AI policy and appellate rules alongside the [approved citation description](#aiel-2026-030-citation-description-correction-approved). Owner source admission, implementation and verification remain pending.

### AIEL-2026-030 verification scope correction approved

On 2026-12-24 Sam Rogers approved replacing “No verification of AI-generated authorities before filing.” in AI Incident Law `mitigation_gap` under decisions 20 and 28.

> Hulvat failed to ensure the accuracy of AI-generated citations before filing his initial appellate brief.

[Hulvat v. Gumina, 2026 IL App (3d) 240628-U, paragraphs 29–30](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=9) describe the errors and Hulvat’s explanation. [Paragraph 32](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=11) discusses intentional failure to review in another case. Paragraph 34 addresses the duty of accuracy. [Paragraph 37](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=13) finds Hulvat’s Rule 375(a) violation willful. These passages do not establish that he checked no citations.

Preserve the [tool attribution correction](#aiel-2026-030-tool-attribution-correction-approved), identifier and dates as separately reviewed. Owner source admission, implementation and verification remain pending.

### AIEL-2026-052 verification plan correction approved

On 2026-12-24 Sam Rogers approved replacing AI Incident Law `mitigation_gap` under decisions 20, 28 and 33 with the following wording.

> Floyd said he asked his paralegal to check the quotations he added. She said she had checked an earlier draft and believed Floyd had verified the additions. The court concluded that Floyd had planned no review of the added case law by a lawyer.

[Del Biaggio v. Bansen, A174647, July 10, 2026, section III, pages 17–18](https://law.justia.com/cases/california/court-of-appeal/2026/a174647.html) distinguishes the two declarations from the court’s assessment of Floyd’s plan. The paralegal’s account of checking an earlier draft does not establish that she checked Floyd’s later additions. The court found that the planned paralegal check would itself have been inadequate.

The reviewed opinion is a third-party copy. Owner source admission, implementation and verification remain pending.

### AIEL-2026-052 citation classification correction approved

On 2026-12-24 Sam Rogers approved changing AI Incident Law `error_type` from `hallucinated authority` to `fabricated quotations and misrepresented holdings`. Replace the `hallucinated-citations` tag with `fabricated-quotations` and `misrepresented-holdings`. Preserve unrelated tags. This follows the [AIEL-2026-049 precedent](#aiel-2026-049-citation-classification-correction-approved) and uses the existing category and tags from AIEL-2026-070.

[Del Biaggio v. Bansen, A174647, July 10, 2026, section III, pages 16–18](https://law.justia.com/cases/california/court-of-appeal/2026/a174647.html) identifies fictitious quotations attributed to PLCM and Gorman and explains that PLCM did not address paralegal fees. The court also identifies a misdescription of the fee provision involved in Guinn. Preserve footnote 6’s qualification about the extent of AI attribution. Classifying the defects does not establish that AI caused every citation error.

Owner source admission, implementation and verification remain pending.

### AIEL-2026-054 AI attribution correction approved

On 2026-12-24 Sam Rogers approved replacing the first sentence of AI Incident Law `error_description` under decisions 20, 28 and 33 with this wording.

> Assistant District Attorney Deborah Leslie acknowledged using AI-assisted legal research to prepare the State’s briefs opposing a new trial and its proposed order denying that motion. She included some AI-generated citations without independently verifying them.

[Payne v. The State, S26A0459, section 1, pages 2–3](https://cases.justia.com/georgia/supreme-court/2026-s26a0459.pdf?ts=1777982645#page=2) and the [March 27 supplemental brief, pages 2–3, and Leslie’s affidavit, pages 11–17](https://scribd.com/document/1019703272/S26A0459-APPELLEE-Supplemental-Brief) support the trial-stage attribution. Separately retain the withdrawal of reliance on nine authorities cited in the State’s December 16, 2025 appellate brief. The withdrawal establishes neither use nor non-use of AI to draft that brief.

Preserve the [approved error year](#aiel-2026-054-error-year-correction-approved). The reviewed sources are a slip opinion and a third-party copy of the filing. Owner source admission, implementation and verification remain pending.

### AIEL-2026-054 trial court attribution correction approved

On 2026-12-25 Sam Rogers approved two linked edits under decisions 20, 28 and 33. Replace the original second sentence of AI Incident Law `error_description` about signing the proposed order. Keep the [approved opening sentences](#aiel-2026-054-ai-attribution-correction-approved).

> Leslie said the trial court revised her draft. The Supreme Court of Georgia found that the order denying a new trial was largely prepared by Leslie and contained fictitious or misattributed citations.

Replace `mitigation_gap` with the following wording.

> Leslie did not independently verify some AI-generated citations. Citation errors remained in the trial court’s final order.

[Leslie’s affidavit, page 18 of the March 27 filing](https://scribd.com/document/1019703272/S26A0459-APPELLEE-Supplemental-Brief) describes revisions. [Payne v. The State, S26A0459, pages 1–2 and 5](https://cases.justia.com/georgia/supreme-court/2026-s26a0459.pdf?ts=1777982645#page=1) identifies who largely prepared the order, the citation defects and the remand instructions. These passages do not establish how extensively the judge checked citations or that the judge used AI. Owner source admission, implementation and verification remain pending.

### AIEL-2026-054 citation count clarification approved

On 2026-12-25 Sam Rogers approved replacing the original final sentence of AI Incident Law `error_description` under decisions 20, 28 and 33. Preserve the [AI attribution](#aiel-2026-054-ai-attribution-correction-approved) and [trial court attribution](#aiel-2026-054-trial-court-attribution-correction-approved) edits.

> The Supreme Court of Georgia initially flagged nine citations in the trial court’s order. Leslie listed twelve problematic citations across the State’s trial-court briefs, including a repeated citation. Some authorities appeared in both the briefs and the order. Leslie separately withdrew reliance on nine authorities cited in the State’s appellate brief.

[Payne v. The State, S26A0459, section 1 and footnote 2](https://cases.justia.com/georgia/supreme-court/2026-s26a0459.pdf?ts=1777982645#page=2) distinguishes the initial inquiry from the appellate withdrawal. Footnote 2 identifies Bryant and Hamm in both the trial briefing and the order. The court identified Hamm separately from Leslie’s list. [Leslie’s affidavit, page 15 of the March 27 filing](https://scribd.com/document/1019703272/S26A0459-APPELLEE-Supplemental-Brief) lists four entries for May 2, seven for August 8 and one for August 19. Rumph appears in the May 2 and August 8 lists. Do not sum the counts or treat them as counts of distinct authorities.

Check the slip opinion and third-party filing copy against the final opinion and original filing at owner admission. Implementation and verification remain pending.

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

### AIEL-2026-027 filing restriction correction approved

On 2026-12-24 Sam Rogers approved replacing “barred from further filings absent leave” in AI Incident Law `notes_on_resolution` under decisions 20 and 33. Use this wording for the filing restriction.

> prohibited from filing anything further in the Supreme Court of Alabama unless another attorney in good standing with the Alabama State Bar signs the filing under Rule 25A, Ala. R. App. P.

In [Ibach v. Stewart, SC-2025-0106, April 24, 2026, page 36, item 3](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=36), the Supreme Court of Alabama requires another qualifying attorney’s signature for further filings in that court. The existing wording implies a requirement to obtain the court’s permission.

This approval covers the filing restriction only. Preserve identifiers and dates. Owner source admission and implementation remain pending. Verify both `remedy.notes` and `notes` in the regenerated Determination and its copies.

### AIEL-2026-027 monetary sanctions correction approved

On 2026-12-24 Sam Rogers approved the following monetary terms for AI Incident Law `notes_on_resolution` under decisions 32 and 33.

> The court ordered Hall to pay Bruce Stewart $17,200 in attorney fees and costs, including any amount already paid to Stewart. It also ordered Hall to pay double the appeal costs payable to the court.

The [April 24 opinion in Ibach v. Stewart, SC-2025-0106, page 36, items 1–2](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=36) distinguishes the two payees and includes prior payments to Stewart in the award. [Page 29](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=29) records Hall’s statement that he delivered a check to Stewart’s counsel. Report the order without inferring collection, satisfaction or an outstanding balance. No payment investigation is required for this claim.

Preserve the [filing restriction](#aiel-2026-027-filing-restriction-correction-approved) and dismissal when assembling the resolution notes. Owner source admission and implementation remain pending. Verify both `remedy.notes` and `notes` in the regenerated Determination and its copies.

### AIEL-2026-027 court referral addition approved

On 2026-12-24 Sam Rogers approved adding the following sentence to AI Incident Law `notes_on_resolution` under decisions 20 and 33.

> The court also referred Hall to the Alabama State Bar for possible discipline.

The [April 24 opinion in Ibach v. Stewart, SC-2025-0106, page 36, item 4](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=36) records the court’s referral. Hall’s statement that he had reported himself on [page 29](https://publicportal-api.alappeals.gov/courts/68f021c4-6a44-4735-9a76-5360b2e8af13/cms/case/47683AFC-2F85-469D-8562-9DCA094BB680/docketentrydocuments/D95CDD15-7428-4CC9-8389-3CC27AC88089#page=29) describes a separate event. The referral establishes no subsequent disciplinary outcome.

Preserve the [monetary terms](#aiel-2026-027-monetary-sanctions-correction-approved), [filing restriction](#aiel-2026-027-filing-restriction-correction-approved) and dismissal. Owner source admission and implementation remain pending. Verify both `remedy.notes` and `notes` in the regenerated Determination and its copies.

### AIEL-2026-030 sanction and judgment clarification approved

On 2026-12-24 Sam Rogers approved the following wording for the monetary portion of AI Incident Law `notes_on_resolution` under decisions 20 and 33.

> The court sanctioned Hulvat under Illinois Supreme Court Rule 375(b). Under Rule 366, it entered a $3,178 judgment against Hulvat in favor of Juli Gumina and STG Divorce Law, including $3,151 in attorney fees and $27 in costs.

[Hulvat v. Gumina, 2026 IL App (3d) 240628-U, paragraphs 42–43](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=16) specify the amounts, parties and rule for entering judgment. [Paragraph 55](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=22) identifies the basis for the fee sanction and separately affirms the circuit court judgment. Preserve the statement that the dismissal of the complaint was affirmed. Do not infer payment.

Owner source admission and implementation remain pending. Verify both `remedy.notes` and `notes` in the regenerated Determination and its copies.

### AIEL-2026-030 harm attribution correction approved

On 2026-12-24 Sam Rogers approved replacing AI Incident Law `reliance_or_harm` under decisions 20 and 33 with the following wording.

> Counsel for Juli Gumina and STG Divorce Law spent additional time identifying and addressing Hulvat’s citation errors. The court excluded fees for work the appeal would have required anyway.

[Hulvat v. Gumina, 2026 IL App (3d) 240628-U, paragraphs 41–42](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=16) distinguish the additional work from ordinary appellate tasks. [Paragraph 37](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=13) declines to dismiss the appeal as a sanction. Keep the separate affirmance of the complaint’s dismissal in the [resolution notes](#aiel-2026-030-sanction-and-judgment-clarification-approved). Do not attribute that outcome to the citation errors.

Owner source admission, implementation and verification remain pending.

### AIEL-2026-054 reinstatement conditions clarification approved

On 2026-12-25 Sam Rogers approved the following replacement for the suspension and reinstatement portion of AI Incident Law `reliance_or_harm` under decisions 20 and 33.

> The Supreme Court of Georgia suspended Leslie’s privilege to practice before it for six months. The court required her to complete and certify 12 hours of continuing legal education beyond the usual requirements, covering ethics, brief writing and proper use of AI software in the legal system. Once the suspension expired and she completed the coursework, she was required to demonstrate compliance in a petition for reinstatement.

[Payne v. The State, S26A0459, section 3, pages 4–5](https://cases.justia.com/georgia/supreme-court/2026-s26a0459.pdf?ts=1777982645#page=4) specifies the scope of the suspension, certification of the additional education and a petition demonstrating compliance. Preserve the separate admonishments of Leslie and the Clayton County District Attorney’s Office. Do not infer a statewide suspension, completion of the requirements or reinstatement. Owner source admission, implementation and verification remain pending.

## Decision 34 approved, assisted evidence review

In the same [New York excerpt](../../fixtures/source-meaning-v1/cases.json), section 1428(6) directs publication of a list of filers with specified contact information excluded. A tool looking for publication duties could correctly select this passage for review. As [case SM-010](../../fixtures/source-meaning-v1/labels.json) illustrates, the passage leaves open whether the filings themselves must be published.

Sam Rogers approved this standard for v1 on 2026-12-23. Reviewers MAY use a tool to map candidate claims to passages, assess support, flag possible omissions, contradictions and exceptions, and check calculated values. For each suggestion used in a disposition, the authorized reviewer MUST check the identified source version, passage and material qualifications against the claim. A tool’s verdict or confidence alone cannot establish support, contradiction or complete coverage. Preserve the reviewer’s authority and rationale under the [report contract](../../contracts/conformance-report-v1.md). This adds no mandatory tool or second reviewer and leaves owner approval requirements unchanged.

## Decision 35 approved, event dates and precision

The [header in case SM-014](../../fixtures/source-meaning-v1/cases.json) identifies February 14, 2024 as the date the tribunal issued its decision. It supports the [Determination](../../../schema/determination.schema.json) field `issued_date`. The [reviewed label](../../fixtures/source-meaning-v1/labels.json) leaves the [Proceeding](../../../schema/proceeding.schema.json) field `filed_date` unresolved on that evidence. Decision 23 addresses which source version to use. A single version can describe several events.

Sam Rogers approved this standard for v1 on 2026-12-23. A supplied date MUST be supported for the specific event, procedural stage and precision asserted. When the source establishes only a month, year or range, reviewers SHOULD preserve that precision in the evidence. Omit an optional exact date if the day is unknown. Never substitute a nearby event date or invent a day to fit the field. Correcting an unsupported date requires no search for a replacement unless an applicable requirement calls for one.

### AIEL-2026-030 error date correction approved

On 2026-12-24 Sam Rogers approved changing AI Incident Law `error_date` from `2026` to `2025-03-04` under decision 35. [Hulvat v. Gumina, 2026 IL App (3d) 240628-U, paragraph 23](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=7) dates the filing of Hulvat’s initial appellate brief. [Paragraph 29](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=9) identifies the citation defects in that brief.

Preserve `filing_date` as `2026-04-09` for the [sanctions order](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/63539016-cb02-4575-b3da-0dd0632244c1/Hulvat%20v.%20Gumina%202026%20IL%20App%20%283d%29%20240628-U.pdf#page=1), the identifier AIEL-2026-030 and the existing verification date. Neither the brief date nor the order date establishes when the appeal began. Review the v1 Proceeding date separately. Owner source admission, implementation and verification remain pending.

### AIEL-2026-052 correction timing clarification approved

On 2026-12-24 Sam Rogers approved replacing the final sentence of AI Incident Law `error_description` under decisions 28, 33 and 35.

> On July 2, 2026, Floyd filed a letter identifying and withdrawing the misstatements. The court said he did so more than three months after learning that the quotations and citations had not been properly verified.

The California Court of Appeal, First District, Division Four, docket for A174647 records the July 2 letter as filed under “Errata” and lists oral argument on July 7. The supplemental response and declaration received on July 2 were separate documents. The court declined to accept those for filing.

[Del Biaggio v. Bansen, July 10, 2026, section III, page 19](https://law.justia.com/cases/california/court-of-appeal/2026/a174647.html) supplies the court’s assessment of the delay. Preserve that attribution without assigning an exact date to Floyd’s realization. Owner source admission, implementation and verification remain pending.

### AIEL-2026-052 deadline trigger clarification approved

On 2026-12-24 Sam Rogers approved clarifying the three remittitur provisions in AI Incident Law `reliance_or_harm` under decisions 33 and 35. Preserve the opinion’s certification for publication and use this wording for the ordered actions.

> The court ordered Floyd to pay $1,500 to the appellate court clerk within 30 days after the remittitur was filed. Upon issuance of the remittitur, the clerk was to forward the opinion to the State Bar under Business and Professions Code § 6086.7(a)(3). Within 15 days of issuance, Floyd was to give his client a copy and file a certification with the court confirming he had done so.

The [disposition in Del Biaggio v. Bansen, A174647](https://law.justia.com/cases/california/court-of-appeal/2026/a174647.html) and the July 10, 2026 First District docket entry distinguish filing from issuance. Preserve both triggers without calculating due dates, inferring compliance or asserting a disciplinary outcome. Reporting the orders requires no investigation of later compliance. Owner source admission, implementation and verification remain pending.

### AIEL-2026-054 error year correction approved

On 2026-12-24 Sam Rogers approved changing AI Incident Law `error_date` from `2026` to `2025` under decision 35. [Payne v. The State, S26A0459, section 1, pages 2–3](https://cases.justia.com/georgia/supreme-court/2026-s26a0459.pdf?ts=1777982645#page=2) identifies the September 12, 2025 trial court order denying a new trial and the State’s December 16, 2025 appellate brief. Retain year precision because the citation errors span multiple documents.

Preserve `filing_date` as `2026-05-05` for the Supreme Court of Georgia’s opinion, the identifier AIEL-2026-054 and the existing verification date. These dates do not establish when the appeal began. The reviewed copy is a slip opinion. Owner source admission, implementation and verification remain pending.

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

## December 25 decision set closeout

Sam Rogers authorized application of decisions 1–36 to the remaining four records on 2026-12-25. The eight-record review is closed. The entries below distinguish prior individual approvals from agent applications under that delegation. No new rule was needed. All eight incidents stay in scope. Six Allegations have a supportable summary and two mappings are held. These are review dispositions, with source admission and implementation still pending at AI Incident Law.

| Record | Basis | Scope of Allegation |
|---|---|---|
| [AIEL-2026-023](#aiel-2026-023-allegation-mapping-hold-approved) | Individual approval | Hold Farris. Keep the [verification correction](#aiel-2026-023-verification-wording-approved). |
| [AIEL-2026-027](#aiel-2026-027-allegation-mapping-approved) | Individual approval | Bruce Stewart’s opening brief objections only. |
| [AIEL-2026-030](#aiel-2026-030-allegation-mapping-approved) | Individual approval | Juli Gumina and STG Divorce Law’s sanctions argument. |
| [AIEL-2026-052](#aiel-2026-052-allegation-mapping-approved) | Individual approval | Pete and Mary Ann Bansen’s PLCM claim only. |
| [AIEL-2026-054](#aiel-2026-054-payne) | Five individual approvals, then delegated review | Hold Payne. Clarify the remand. |
| [AIEL-2026-060](#aiel-2026-060-scott) | Delegated review | Respondents’ objection to two sources being misquoted. |
| [AIEL-2026-063](#aiel-2026-063-tov-realty-and-kosel-equity) | Delegated review | Amici’s alert about apparent citation errors in the briefs. |
| [AIEL-2026-067](#aiel-2026-067-capital-standard) | Delegated review | U.S. Bank’s two objections in its answer brief. |

At AI Incident Law `5f0deac` each Proceeding has one `hasAllegation` link and each Determination points to that same Allegation through `decides`. Each `confirmed` disposition comes from filing status. For holds, withhold acceptance of both links. For retained mappings, check both links and the exact scope of the disposition against the corrected summary. Preserve the decision, the request for relief and its result separately. Use the court’s account as the source of each paraphrase under decisions 8–10. Preserve collective descriptions where individual attribution remains unresolved under decisions 10–12. Never assign a speaker from the deployer field.

For all eight, preserve identifiers, historical exports, verification dates and review status. Recheck the legacy Proceeding `filed_date` separately under decision 35. Each repeats the native `filing_date`. A ruling date alone does not support that projection. At implementation compare corrected native fields, notes, actor roles, per-record and aggregate projections and dependent links. No payment or subsequent discipline inquiry is needed for a claim limited to what the court ordered.

### AIEL-2026-054 Payne

Apply decisions 20 and 33 to the remand portion of `reliance_or_harm` alongside the approved [reinstatement conditions](#aiel-2026-054-reinstatement-conditions-clarification-approved).

> The Supreme Court of Georgia vacated the order denying Payne’s motion for a new trial. It directed the trial court to prepare and issue a new order on that motion without fictitious or misattributed citations. Neither party’s counsel could prepare the new order.

[Payne v. The State, S26A0459, May 5, 2026, section 4, page 5](https://cases.justia.com/georgia/supreme-court/2026-s26a0459.pdf?ts=1777982645#page=5) limits that instruction to this case. The court did not grant a new trial. Its broader advice on proposed orders is separate. Align the title and notes with the approved [AI attribution](#aiel-2026-054-ai-attribution-correction-approved), [trial court attribution](#aiel-2026-054-trial-court-attribution-correction-approved), [citation counts](#aiel-2026-054-citation-count-clarification-approved) and [error year](#aiel-2026-054-error-year-correction-approved). A suitable title is “Georgia Supreme Court sanctions prosecutor after citation errors in AI-assisted filings reached a trial court order.”

Hold the Allegation mapping under [decision 9](#decision-9-approved-claim-versus-finding), as in [Farris](#aiel-2026-023-allegation-mapping-hold-approved). [Section 1, pages 2–3](https://cases.justia.com/georgia/supreme-court/2026-s26a0459.pdf?ts=1777982645#page=2) describes the court identifying citation defects, asking how they arose and receiving Leslie’s explanation. Section 5 addresses Payne’s request to clarify production of communications. These passages do not establish a distinct misconduct claim by Payne or another speaker. Revisit with a filing or order documenting an independent assertion. Preserve the findings and sanctions.

Use the short caption and docket for this review. The slip caption differs from the indexed middle name and section 1 gives inconsistent years for the March 20 order. Leave those details unresolved pending a version check under decisions 23 and 25. Neither affects the documented 2025 filings.

### AIEL-2026-060 Scott

Retain the mapping under decisions 8–10, 12 and 33. [Scott v. Illinois Human Rights Commission, 2026 IL App (1st) 251462, paragraphs 18, 23 and 33](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/23d7df84-ed51-48df-8477-3a6872db40d5/Scott%20v.%20IL%20Human%20Rights%20Commn%202026%20IL%20App%20%281st%29%20251462.pdf#page=4) attributes the request to respondents collectively. Use this summary.

> The respondents argued that Kimberly Scott’s opening brief misquoted the Illinois Human Rights Act and the Illinois Administrative Code in violation of Illinois Supreme Court Rule 341(h).

The court declined to strike the brief or dismiss the appeal. Preserve the court’s separate AI attribution and findings. Do not assign every error to the respondents’ objection or expand the group into individual speakers from the caption alone.

1. **Attribution and verification.** In `error_description` and `mitigation_gap`, report that Mason Cole said he used ChatGPT to synthesize material in this case, claimed to have checked every citation in LexisNexis, conceded errors and attributed his failure to appellate inexperience. Separately, the court described drafting with ChatGPT without verification and identified further errors in his July 2 response. Preserve both accounts with attribution under decisions 20, 25 and 28. See [paragraphs 37–41](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/23d7df84-ed51-48df-8477-3a6872db40d5/Scott%20v.%20IL%20Human%20Rights%20Commn%202026%20IL%20App%20%281st%29%20251462.pdf#page=7) and [61](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/23d7df84-ed51-48df-8477-3a6872db40d5/Scott%20v.%20IL%20Human%20Rights%20Commn%202026%20IL%20App%20%281st%29%20251462.pdf#page=12).
2. **Classification and sanction.** Correct `canonical_source_conflicted`, `public_matter_type`, harm and notes under decisions 20 and 33. The court found a willful Rule 341(h)(5) violation supporting Rule 375(a) sanctions and frivolous arguments under Rule 375(b). The ten items in the briefs comprise four false statutory quotations, one nonexistent case and five existing cases cited for unsupported propositions or language. Exclude response errors from that count. Use the court’s $1,500 per item and omit the generalized Illinois comparison. See [paragraphs 43–44, 47 and 56–57](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/23d7df84-ed51-48df-8477-3a6872db40d5/Scott%20v.%20IL%20Human%20Rights%20Commn%202026%20IL%20App%20%281st%29%20251462.pdf#page=8).
3. **Outcome and dates.** Cole owed the First District appellate clerk $15,000 within 30 days of the July 28, 2026 opinion. The clerk was directed to send the opinion to the Illinois Attorney Registration and Disciplinary Commission. The court affirmed the jurisdictional dismissal. [Paragraphs 81–82](https://ilcourtsaudio.blob.core.windows.net/antilles-resources/resources/23d7df84-ed51-48df-8477-3a6872db40d5/Scott%20v.%20IL%20Human%20Rights%20Commn%202026%20IL%20App%20%281st%29%20251462.pdf#page=16) establish those outcomes. Paragraph 14 dates the request for judicial review to July 29, 2025. Neither that date nor the 2026 response establishes when the defective opening brief was filed. Hold the native `error_date` year for that event under decision 35.

### AIEL-2026-063 TOV Realty and Kosel Equity

Retain the mapping under decisions 8–10, 12 and 33. The [July 31, 2026 order, SC 21183 and SC 21184, 355 Conn. 902, 903](https://websitedc.s3.amazonaws.com/documents/Conn_Supreme_Court_AI_sanction_20260731.pdf#page=3) identifies the amici by their shared representation. Use this summary.

> Several amici represented by the Jerome N. Frank Legal Services Organization alerted the court and counsel that the briefs appeared to contain hallucinated case citations.

Keep the qualification and limit the alert to briefs. The legal services organization represented the speakers. The report does not individually identify which amici spoke. Gottlieb corrected both briefs by errata before the court requested an explanation. The [PDF copy](https://websitedc.s3.amazonaws.com/documents/Conn_Supreme_Court_AI_sanction_20260731.pdf) and [Justia reproduction](https://law.justia.com/cases/connecticut/supreme-court/2026/sc21183-0.html) agree on the tool and the sequence. They reproduce one order. The issuer copy was unavailable for direct comparison. Verify the admitted version under decisions 23 and 26.

1. **Event year.** Change `error_date` from 2026 to 2025 for the first affected filings. Page 902 includes the applications themselves. [TOV Realty, procedural history and note 6](https://law.justia.com/cases/connecticut/supreme-court/2026/sc21183.html) places its application after the November 6 ruling and by the November 26, 2025 grant. [Kosel Equity, procedural history](https://law.justia.com/cases/connecticut/supreme-court/2026/sc21184.html) dates its application to November 24, 2025. Keep the later briefs distinct and retain July 31, 2026 for the sanctions order under decision 35.
2. **Tool and roles.** Name ChatGPT in `ai_system_name`, notes and tags. Keep `admitted-ai`, replace `unnamed-ai` with `named-ai` and `chatgpt`. Remove the unsupported tracker comparison. Limit any first-case description to this court. Pages 902–904 and 906 note 3 distinguish Ian G. Gottlieb’s use from GLG Law, LLC’s shared responsibility. Both filed applications. Gottlieb submitted the briefs. He checked early drafts with Shepard’s on LexisNexis, then used ChatGPT for editing. It added or changed citations while the propositions remained correct. Neither he nor reviewing colleagues repeated the checks. The firm lacked safeguards. Hold a combined deployer attribution that implies both operated the tool under decision 12.
3. **Finding.** At the July 7 hearing Gottlieb admitted through counsel to seven erroneous, unverified citations in total. Page 902 gives an approximation. Page 904 gives the specific admission. Limit the violation to competence under Rule 1.1. Page 904 note 1 leaves other rules undecided, including candor. Page 907 describes negligence. Keep this distinct from intentional deception under decisions 20 and 28.
4. **Remedies.** [Pages 907–908](https://websitedc.s3.amazonaws.com/documents/Conn_Supreme_Court_AI_sanction_20260731.pdf#page=7) require Gottlieb to complete six extra hours in ethics and law office management beyond his annual twelve, including three on generative AI. He and the firm must each donate $1,000 to CT Bar Institute, Inc. They must report whether they complied under both dockets through the Appellate Clerk within six months of issuance, copying the Statewide Grievance Committee. Preserve Gottlieb’s reciprocal discipline obligations elsewhere. The court expressly distinguished its courtesy copy from a further disciplinary referral. Keep these distinctions in `reliance_or_harm` and remedy notes under decision 33.

### AIEL-2026-067 Capital Standard

Retain the mapping under decisions 8–10 and 33. [Capital Standard v. U.S. Bank, 2D2024-1392, August 21, 2026, pages 4–5](https://flcourts-media.flcourts.gov/content/download/2494161/opinion/Opinion_2024-1392.pdf#page=5) describes the answer brief. Identify U.S. Bank National Association in its trustee capacity as the asserting party.

> U.S. Bank argued that Gonzalez did not address a noteholder’s rights and that Maciejewski did not discuss ratification.

Keep Keefe’s AI use, the later reply, the court’s count and its own sanctions proceeding outside the bank’s assertion.

1. **Scope and count.** Describe an appeal from a declaratory judgment. Use 46 documented instances across two briefs in the title, description and citation classification. Pages 4–6 describe at least 31 instances involving existing authorities in the amended initial brief and 15 more in the reply, including the fictitious Board of Regents v. Wilson. The January 8, 2026 order documented 31 and 15. Authorities recur. Exclude the earlier initial brief from that count under decisions 20 and 33.
2. **Verification and rule.** [Pages 6–9 and note 4](https://flcourts-media.flcourts.gov/content/download/2494161/opinion/Opinion_2024-1392.pdf#page=7) describe Kenneth Keefe’s February 23 account of supplemental AI research and his inadequate understanding of citation risk. The court regarded the unnamed tool as his primary or sole research tool. Remove the categorical assertion that he checked no authorities and the claim that he admitted as much. Paraphrase these separate accounts in `error_description`, `mitigation_gap` and notes. Describe appellate sanctions under Rule 9.410(a) and the existing signature duties under Rules 9.045(d) and 2.515(d)(2). The June 15, 2026 amendment postdated the filings. Preserve the opinion’s revision notice. The January order establishes a latest bound for the briefs, insufficient to assign 2026 as their `error_date` under decisions 23, 28 and 35.
3. **Relief.** On February 20 the court struck the amended initial and reply briefs and permitted rebriefing. It affirmed on corrected briefs. [Pages 10, 14–16](https://flcourts-media.flcourts.gov/content/download/2494161/opinion/Opinion_2024-1392.pdf#page=10) impose $500 for the late response and $1,000 for AI misuse, payable to the appellate clerk within 14 days. Limit fees to U.S. Bank’s work researching and answering the amended initial brief. The trial court was to determine the reasonable amount. Keefe alone must pay both amounts without passing them to clients. Preserve the Florida Bar referral separately from any later discipline under decisions 20, 32 and 33.

## December 27 delegated review

These are applications of decisions 1–36 under the December 25 delegation. They are proposed owner instructions, without individual steward approval. The review compares the December 23 inventory with AI Incident Law `5f0deac`. Native data and the active Allegation aggregate match `e864dde`. This comparison does not extend to historical notices. Keep September 30, 2026 as the edition boundary. A later capture can document an earlier event.

For every entry below, apply decisions 8–12, 20, 23, 26, 28, 33 and 35. Retain means the identified claim supports an editorial `summary` subject to owner source admission. Never copy the narrative wholesale into `text`. Hold means preserve the incident and identifiers but withhold acceptance of the Allegation and dependent links until distinct evidence or a migration decision resolves the gap. The linked sources identify passages for review. Verify retained copies against the relevant versions before admission. Preserve existing verification dates and original wording classifications.

Check the speaker, target, challenged act and scope of relief independently. A court can report a party’s objection or specify a charge before deciding it. A question about how an error occurred, a subsequent explanation and the ultimate finding alone are insufficient. For every retained claim recheck `asserted_by`, parties, `hasAllegation` and any `decides` against that same issue. Hold filing-status inferences pending that check. Keep withdrawn Determinations retired. Check filing, event and ruling dates separately. Apply corrections across native fields, roles, notes, individual and aggregate copies together. Preserve historical versions and keep owner implementation, source admission, regression testing and migration separate.

### AIEL-2026-020 CNN

Retain. In its [May 28 complaint, ECF 1, paragraphs 7–8 and 57](https://storage.courtlistener.com/recap/gov.uscourts.nysd.664916/gov.uscourts.nysd.664916.1.0_1.pdf), CNN alleges on information and belief that Perplexity copied more than 17,000 CNN works. CNN also alleges reproduction in outputs and false attribution of invented material. Identify CNN as claimant. Distinguish works from registrations and allow for third-party sourcing. Avoid assigning every copy to the named crawlers. Keep counsel’s later request separate from any ruling. Preserve the empty Determination list.

### AIEL-2026-021 Reeves

Retain the state claim provisionally. The [May 27 opinion reproduced as 2026 OK 37, paragraphs 8–12 and conclusion](https://law.justia.com/cases/oklahoma/supreme-court/2026/2026-ok-37.html) reports that the Oklahoma Bar Association alleged professional violations over five unchecked ChatGPT citations in two filings and sought reciprocal public reprimand. Attribute the first-reported characterization to the association. Separate Reeves’s account and objections from the Oklahoma result. Verify this copy against the indexed state version. [Johnson, ECF 204, July 23, 2025, page 7](https://storage.courtlistener.com/recap/gov.uscourts.alnd.179677/gov.uscourts.alnd.179677.204.0.pdf#page=7) recounts a joint response. Remove the personal quotation and keep federal and state discipline distinct.

### AIEL-2026-024 Hill

Retain the specific charge. [ECF 230, April 28, pages 1–2, 12 and 16–17](https://storage.courtlistener.com/recap/gov.uscourts.cand.422617/gov.uscourts.cand.422617.230.0.pdf) recounts the court’s July 30, 2025 show-cause order alleging Hill’s counsel cited nonexistent authority and misrepresented a holding in a discovery letter. Cervantes signed it. Separate Webb’s supervision and response failures. Preserve partial AI causation alongside lack of care and supervision. Firm use of CoCounsel alone does not identify the operator. Keep Webb’s personal $1,001 payment due May 22 and training obligations distinct from Cervantes’s separate order. Recheck the link by attorney.

### AIEL-2026-025 Chaney

Retain. According to [ECF 46, April 28, pages 8–9 and 12](https://storage.courtlistener.com/recap/gov.uscourts.cacd.951252/gov.uscourts.cacd.951252.46.0.pdf), Ogilvie’s reply flagged In re Shubert as fictitious in Chaney’s opposition. Treat the citation as reported filing content. Separate Gabriel’s Protégé account and the two additional appearances in the Transdev opposition from that objection. Keep the bad-faith finding with the order. Include both May 12 disclosure routes, filing where appearing and emailing other district judges’ chambers. Payment of $2,500 and proof were due May 28. Further discipline was conditional.

### AIEL-2026-026 Jimenez-Fogarty

Retain. [ECF 192, April 29, background discussing Dkt. 130 and pages 13 and 20](https://storage.courtlistener.com/recap/gov.uscourts.nysd.631979/gov.uscourts.nysd.631979.192.0.pdf) reports that Eisenpress and Zugibe flagged some citation errors in their June 27, 2025 reply. Keep the wider defects in two briefs, bad faith and the court’s inference of unspecified AI separate. The court rejected LexisNexis attribution. Preserve the $2,500 payment, client copy, docket letters with service and sworn compliance statement due May 14. Timely objections extend those deadlines to seven days after disposition if affirmed. Separate any appellate referral. Preserve the retired 039 identifier and check its divergent notices independently.

### AIEL-2026-029 Obi

Retain. The [corrected April 9 order, ECF 97, pages 1–3 and 5](https://storage.courtlistener.com/recap/gov.uscourts.ilnd.475370/gov.uscourts.ilnd.475370.97.0.pdf) reports that the chart at Dkt. 92-1 identified 13 fabricated cases, quotations and statements of law in Obi’s Rule 59(e) motion. Leave authorship unresolved. AI generation was the court’s finding. Separate the earlier 17 instances and hold notice and nonverification claims. Use 2025 for the motion. Distinguish striking under Local Rule 7.1 from $5,000 payable to the clerk within two weeks under Rule 11.

### AIEL-2026-037 Heimkes

Retain. [ECF 353, March 31, pages 5–6, 11, 21 and 35–36](https://storage.courtlistener.com/recap/gov.uscourts.alsd.70919/gov.uscourts.alsd.70919.353.0.pdf) reports the defendant alleged Eaton’s July 2025 response misstated law and cited nonexistent cases (Doc. 304). Separate later CoCounsel attachments. Preserve Eaton’s denial, the finding of some AI use and the alternative analysis of deliberate misrepresentation. Remove the credibility fragment and blanket tool attribution. Preserve $55,597 in defense fees against Eaton, public reprimand and referrals. Reassess confirmation given partial relief and refusal to strike Doc. 296. Preserve public filing in existing cases without final judgment and new appearances for 12 months, delivery to licensing jurisdictions within two business days and notice by the third business day.

### AIEL-2026-042 Davis

Hold. [ECF 127, May 20, pages 1–4, 8 and 13–14](https://storage.courtlistener.com/recap/gov.uscourts.insd.217901/gov.uscourts.insd.217901.127.0.pdf) documents detection, inquiry, acceptance of responsibility and recommendation. Seek a distinct accusation. Date the response to July 31, 2025. Sture reported that his paralegal named Fastcase and denied generative drafting assistance. Attribute the AI characterization to the court. Remove categorical Fastcase causation and the altered quotation. Separate the $7,500 recommendation from $2,000 personally payable within 30 days of service. The court adopted the Rule 11 analysis and rejected the recommended Indiana conduct findings. Keep the Chief Judge’s referral to the Indiana Disciplinary Commission separate from ECF 134 on the merits.

### AIEL-2026-043 Perez-Castillo

Retain. The [June 1 opinion, No. 25-1988, pages 9–12 and 17–20](https://media.ca7.uscourts.gov/cgi-bin/OpinionsWeb/processWebInputExternal.pl?Submit=Display&Path=Y2026/D06-01/C:25-1988:J:Brennan:aut:T:fnOp:N:3550588:S:0) recounts the panel’s January 23 alert to Salah about hallucinations in the opening brief and subsequent notice to both lawyers of possible appellate rule violations in both briefs. Hold the opening brief year. Separate Salah’s attribution to Chalisa from her acknowledgment of ChatGPT copyediting and denial of AI research or drafting. Distinguish Salah’s $5,000 fine from Chalisa’s admonition and referral without sanctions. Keep show cause open. Both must report within seven days of final ARDC action or one year after decision, whichever comes first.

### AIEL-2026-047 Lexos

Retain. The [February 2 order, ECF 218, pages 11–14 and 35–36](https://govinfo.gov/content/pkg/USCOURTS-ksd-2_22-cv-02324/pdf/USCOURTS-ksd-2_22-cv-02324-9.pdf) reports that Overstock identified citation errors in Lexos’s opposition to excluding Russ’s testimony (Doc. 200). Limit the link to Doc. 194. Separate Seth’s ChatGPT research and Doc. 193 errors. Reconcile four projected actors with five admonished attorneys by signing, authorization and filing. Preserve Doell’s release from further sanctions, four fines due within 14 days, Seth’s revocation and self-report, and Seth’s and Joe’s February 28 certificate deadlines.

### AIEL-2026-050 Maldonado

Retain. [April 1 opinion, ECF 26, pages 4–5, 11–12 and 15–16](https://storage.courtlistener.com/recap/gov.uscourts.innd.124045/gov.uscourts.innd.124045.26.0.pdf) reports the February 27 show-cause order charged Roots with inaccuracies and misrepresentations in filings. Use August 2025 for the complaint. Describe inaccurate citations and unsupported propositions. Hold invented-case claims. Under decision 21 preserve the court’s inference of AI assistance. Lambert discussed earlier drafts. Roots conditioned future reliance on independent verification. Remove categorical admission and Lexis causation. Separate the $1,500 Rule 11 payment to the clerk and Rhode Island disciplinary transmission from dismissal for lack of standing.

### AIEL-2026-051 Rosslyn2016

Retain. The [July 14 memorandum, ECF 312, pages 5–6, 26–27 and 35–36](https://storage.courtlistener.com/recap/gov.uscourts.txsb.485264/gov.uscourts.txsb.485264.312.0.pdf) reports that Trustee Allison Byman identified three purported quotations absent from authorities in the motions to quash and suspected AI hallucinations (ECF 229, Exhibit 1). Preserve Mitchell’s template account and lack of verification. Remove implied Westlaw Precision causation from title and mitigation. Confine the link to the citation issue, Rule 11 finding and six hours of training. Separate turnover contempt and the $29,877 joint and several bad-faith award. Certificate and payment were due August 31.

### AIEL-2026-055 Withers

Retain. The [June 8 order, Doc. 123, pages 1–3, 9, 14–15 and 21–23](https://storage.courtlistener.com/recap/gov.uscourts.msnd.50181/gov.uscourts.msnd.50181.123.0_1.pdf) reports that the court charged both sides on December 10, 2025 with filing memoranda containing hallucinated citations. Use 2025 for the filings. Separate Wilson’s First Drafts use, Williams’s unnamed tool and resident counsel’s supervision. Limit bad faith to the leads. Preserve individual fines due in 30 days and Wilson’s training proof due in 60. Correct the dismissal condition to include Withers’s option to give written notice by August 7 that he would proceed pro se.

### AIEL-2026-064 Fuselier

Retain. The [May 22 order, ECF 28, pages 1–3 and 6](https://storage.courtlistener.com/recap/gov.uscourts.mssd.130336/gov.uscourts.mssd.130336.28.0.pdf) recounts the May 1 challenge to Rice’s February 5 response for citing a fictitious case and twice attributing absent language to Mansky. Rice reported finding Rodriguez via Google without completing verification and could not identify whether the AI preview supplied it. Hold AI generation under decision 21. Separate unbracketed outline wording. The [May 1 order, ECF 25, page 1](https://storage.courtlistener.com/recap/gov.uscourts.mssd.130336/gov.uscourts.mssd.130336.25.0.pdf) gives Rodriguez as 2013 WL 12173926 and Vasudevan as 2013 WL 1217396. Hold identity and paraphrase the nested quotations. Reassess partial disposition against admonishment and warning without sanctions.

### AIEL-2026-066 Booker

Retain. The [August 28 order, ECF 66, pages 1–6](https://storage.courtlistener.com/recap/gov.uscourts.gand.358237/gov.uscourts.gand.358237.66.0.pdf) reports Kroger’s counsel questioned Johnson’s AI reliance and citation accuracy (ECF 8 and 9). Preserve the qualified answer, later denial and eventual acknowledgment of consultation. The proof requirement covers completed ethics and technology training from the June 26 hearing through the August 11 response. Hold product and generation scope. Four examples were selected for severity. The court doubled $4,000 for dishonesty. Separate payment within 30 days from proof of past training within seven days, reserved further sanctions and declined fees.

### AIEL-2023-002 Mata

Retain. The [June 22 order, ECF 54, findings 5–7, 45–47 and page 34](https://storage.courtlistener.com/recap/gov.uscourts.nysd.575368/gov.uscourts.nysd.575368.54.0_8.pdf) reports Avianca’s counsel said on March 15 that most cited authorities could not be located and the rest did not support the propositions. Schwartz researched and wrote the March 1 opposition. LoDuca signed without checking authorities. Preserve the conflicting May 25 and June 6 accounts of chatbot verification under decision 25 and the court’s credibility concerns. Separate dismissal. The joint and several $5,000 payment, client and judge notices and filing of copies were due within 14 days.

### AIEL-2024-003 Park

Hold. The [January 30 decision, Doc. 178-1, pages 2, 7–8 and 11–12](https://govinfo.gov/content/pkg/USCOURTS-ca2-22-02057/pdf/USCOURTS-ca2-22-02057-0.pdf) describes an unsuccessful search, a November 20 request for a copy and Jae S. Lee’s explanation. Seek a distinct accusation. Date the accepted reply to September 9, 2023. Narrow the title to Lee’s report that ChatGPT suggested the authority. Generation of the entire filing remains unsupported. Separate affirmance of dismissal from referral for investigation. Hold any confirmed disciplinary outcome. Preserve the 21-day client-copy direction, conditional Korean translation and docket certification.

### AIEL-2025-004 Wadsworth

Retain. The [signed February 24 order, ECF 181, pages 3–5 including note 3 and pages 16–17](https://storage.courtlistener.com/recap/gov.uscourts.wyd.64014/gov.uscourts.wyd.64014.181.0_1.pdf) reports defendants suggested on January 29 that AI might explain miscited cases in the January 22 motions. Their ChatGPT screenshot cannot identify plaintiffs’ tool. Preserve Ayala’s credited MX2.law account and eight nonexistent cases among nine. Separate February 7 withdrawal from February 10 admission. Reconcile Goody’s separate affiliation before grouping signers. The three individual registry penalties were due within 14 days. Only Ayala lost admission and was removed.

### AIEL-2026-005 Fletcher

Retain. The [February 18 opinion, No. 25-20086, pages 1–2, 6–8, 11–12 and 15](https://ca5.uscourts.gov/opinions/pub/25/25-20086-CV0.pdf) recounts the Fifth Circuit’s December 18, 2025 charge of 16 fabricated quotations and five further serious misrepresentations of law or fact in Hersh’s reply. Separate later lack of candor. The court found substantial, possibly complete, AI drafting. Preserve product uncertainty under decision 21 and hold any definitive firm rename. Link only Hersh’s $2,500 sanction payable within 30 days to this issue. The separate vacatur concerned district counsel Jaffer.

### AIEL-2025-007 Buchanan

Retain. The [November 20 order, ECF 96, pages 1, 3–4 and 7–8](https://storage.courtlistener.com/recap/gov.uscourts.cand.409525/gov.uscourts.cand.409525.96.0.pdf) reports the court called on James Dal Bon to answer for fabricated authority in the corrected settlement motion. Distinguish October 3 from October 28. The correction left eight false quotations and a nonexistent case. Dal Bon reported about six tools and cross-checking. Preserve his earlier-version explanation. Both motions were struck without leave to refile. Record $250 due December 5, committee referral and separate adequacy finding. Seek later evidence before reporting individual resolution as harm.

### AIEL-2024-008 Neusom

Retain. The [adopted committee report, Doc. 3, pages 6–7 and 10–11](https://lawnext.com/wp-content/uploads/2024/03/M.D.-Fla.-24-mc-00002-dckt-000003_000-filed-2024-02-01.pdf#page=6) recounts that opposing counsel Nabil Joseph identified nonexistent cases or misrepresented holdings in Neusom’s filings. Neusom reported only possible AI use. The [March 8 federal order, pages 4–7](https://ecf.flmd.uscourts.gov/cgi-bin/show_public_doc?2024-00002-6-2-mc) addressed multiple violations. The new-case prohibition began immediately until reinstatement. The one-year suspension began 30 days later, with conditions for petitioning. Under decision 16 scope the title, authority and links to federal discipline. Service on The Florida Bar cannot establish a Florida Supreme Court outcome.

### AIEL-2023-009 iTutorGroup

Retain. In its [September 11, 2023 announcement, opening and decree paragraphs](https://eeoc.gov/newsroom/itutorgroup-pay-365000-settle-eeoc-discriminatory-hiring-suit), the EEOC alleged iTutorGroup automatically rejected female applicants aged 55 or older and male applicants aged 60 or older, excluding over 200 qualified US applicants because of age. Carry attribution into the title. Hold claims about missing audits, overrides and exact dates. Distinguish the three companies from agency and court. Keep settlement separate from liability. The $365,000 decree included notification and interviews conditional on resumed US operations. Verify court issuance against the decree.

### AIEL-2024-010 Louis

Retain. According to the [Justice Department case overview](https://justice.gov/crt/case/louis-et-al-v-saferent-et-al-d-mass), Mary Louis and Monica Douglas alleged SafeRent scores prompted housing denials and disproportionately disadvantaged Black and Hispanic applicants by relying on credit history and non-tenancy debt while overlooking voucher support. Hold the testing assertion. Separate the agencies’ January 2023 statement of interest from the court’s July pleading decision. Limit settlement to SafeRent under the [November 20, 2024 order, ECF 135, pages 4–6](https://cohenmilstein.com/wp-content/uploads/2022/05/SafeRent-Final-Approval-Order-11-20-2024.pdf#page=4). Preserve settlement-only certification, dismissal with prejudice and no admission.

### AIEL-2022-011 Bauserman

Retain. [Michigan’s October 20, 2022 announcement, litigation history and closing paragraph](https://michigan.gov/ag/news/press-releases/2022/10/20/som-settlement-of-civil-rights-class-action-alleging-false-accusations-of-unemployment-fraud) reports plaintiffs alleged the agency used MiDAS to falsely accuse thousands of fraud and seize wages, tax refunds and other property without due process. Qualify title and harm. Hold the sweeping error-rate and failed-monitoring assertions. The [July 26 ruling, No. 160813](https://law.justia.com/cases/michigan/supreme-court/2022/160813.html) allowed a damages remedy. The announced $20 million settlement still awaited Court of Claims approval. Under decision 16 hold the combined partial and settled attribution to the Supreme Court pending stage-specific evidence.

### AIEL-2017-012 Ledgerwood

Retain. [Arkansas DHS’s ARChoices history, opening paragraphs](https://humanservices.arkansas.gov/divisions-shared-services/aging-adult-behavioral-health-services/find-home-community-based-services-for-adults-seniors/archoices-in-homecare/court-ordered-information/) reports seven beneficiaries alleged insufficient rulemaking detail about RUGs. Reconcile January 26 with the indexed January 27 filing date under decision 25. Distinguish RUGs allocation from ArPath assessment. The [November 2017 appellate update, pages 6–7](https://arcourts.gov/sites/default/files/Appellate%20Update%20November%202017.pdf) describes temporary relief and likelihood of success. The May 2018 circuit ruling restricted use until proper promulgation. Hold the combined confirmation link, federal theories, broad effects and successor claims pending separate evidence.

### AIEL-2023-013 Rite Aid

Retain. The [FTC’s December 19, 2023 announcement, employee responses to alerts and Commission vote](https://ftc.gov/news-events/news/press-releases/2023/12/rite-aid-banned-using-ai-facial-recognition-after-ftc-says-retailer-deployed-technology-without) alleges false facial matches led employees to follow, search or eject customers or call police. The FTC attributed disproportionate harm to people of color to Rite Aid’s actions. Identify the FTC as claimant. Under decision 28 describe the proposed five-year ban, required bankruptcy and district court approvals and proposed modification of the 2010 order. Hold the inferred settlement and ruling link pending operative evidence.

### AIEL-2024-014 Williams

Retain. In the [ACLU case summary, opening paragraphs](https://aclu.org/cases/williams-v-city-of-detroit-face-recognition-false-arrest), Williams’s counsel says Detroit police wrongfully arrested him in January 2020 after a blurry surveillance still yielded a possible match to his expired license photo and an off-site contractor viewed a lineup drawn from that lead. Separate the Michigan search from Detroit’s investigation. Bind settlement and dismissal with prejudice to [ECF 73, June 28, 2024, paragraphs 1–3](https://assets.aclu.org/live/uploads/2024/06/Final-Order-of-Dismissal-and-Settlement-Agreement.pdf), with four years of enforcement jurisdiction. Match released claims without implying a merits finding.

### AIEL-2024-015 Parks

Retain narrowly. The [January 29, 2024 amicus brief, ECF 113-1, PDF pages 30–32 and 36](https://assets.aclu.org/live/uploads/2024/01/113-1.-ACLU-ACLU-NJ-Amicus-Brief-Filed.pdf#page=30) argues that officers overstated a possible facial match and failed to corroborate it before seeking a warrant. Attribute this to amici supporting Parks. Separate the alleged post-arrest failure to check his alibi. Verify what September 2022 dates in case 21-4021. [ECF 125](https://storage.courtlistener.com/recap/gov.uscourts.njd.462874/gov.uscourts.njd.462874.125.0.pdf) only administratively terminated the action. Bind the $300,000 settlement without admission to [ECF 126, recitals and payment clause](https://storage.courtlistener.com/recap/gov.uscourts.njd.462874/gov.uscourts.njd.462874.126.0.pdf). Recheck released parties and claims.

### AIEL-2025-016 Woodruff

Retain. [ECF 78, August 5, 2025, pages 7–8, 29 and 49](https://govinfo.gov/content/pkg/USCOURTS-mied-5_23-cv-11886/pdf/USCOURTS-mied-5_23-cv-11886-1.pdf) recounts Woodruff’s argument that a fuller investigation following the facial lead and lineup would have revealed her advanced pregnancy before the warrant request. Preserve the court’s qualification that the evidence did not show Oliver knew of it when drafting the request. Under decision 16 separate Detroit’s stipulated dismissal from summary judgment for Oliver. Recheck the dismissal label and ruling link by defendant. Keep November 2026 appeal tracking outside Q3.

### AIEL-2024-017 Murphy

Retain provisionally. In the [January 18, 2024 petition copy, opening and paragraphs 9–11 and 21](https://regmedia.co.uk/2024/01/23/harvey_eugene_murphy_jr_lawsuit.pdf), Murphy alleges EssilorLuxottica and Macy’s compared unclear robbery footage with his 1980s mugshots and told Houston police the identification was certain, leading to his wrongful arrest. Verify the copy before admission. Separate the January robbery from arrest and leave the comparison date unresolved. Preserve both proceeding links without adding a merits Determination. [ECF 30, August 14, page 2](https://govinfo.gov/content/pkg/USCOURTS-txsd-4_24-cv-00801/pdf/USCOURTS-txsd-4_24-cv-00801-1.pdf) orders remand. Subsequent state proceedings remain unverified.

### AIEL-2025-018 Mobley

Retain. [ECF 128, May 16, 2025, pages 1–2](https://govinfo.gov/content/pkg/USCOURTS-cand-3_23-cv-00770/pdf/USCOURTS-cand-3_23-cv-00770-1.pdf) reports Mobley alleged discrimination by Workday’s applicant recommendation system based on race, age and disability. Four other applicants over forty alleged age discrimination in repeated rejections. Limit preliminary collective certification to age. Move the proposed split by applicant or event into review notes and preserve the flag. Retain the proceeding link without adding a liability determination. Keep [November 3 discovery, ECF 445](https://govinfo.gov/content/pkg/USCOURTS-cand-3_23-cv-00770/pdf/USCOURTS-cand-3_23-cv-00770-25.pdf) outside Q3.

### AIEL-2026-022 Guo

Retain. [2026-Ohio-1930, paragraphs 15–20, 24 and 57–63](https://supremecourt.ohio.gov/rod/docs/pdf/6/2026/2026-Ohio-1930.pdf) recounts Meade’s sanctions request alleging incorrect citations, including a Davis citation it could not locate. Separate that June filing from the July 10 and 21 submissions examined on appeal. Guo attributed miscitation to DeepSeek and research constraints. The trial court awarded Meade $100 on August 11, 2025. The May 26, 2026 appellate judgment upheld denial of relief. Recheck confirmation and ruling links by stage under decision 16. Separate September’s declined review from November’s reconsideration denial in No. 2026-0841.

### AIEL-2026-028 Bunce

Retain. The [April 20 memorandum, ECF 225, pages 1 and 4–5](https://storage.courtlistener.com/recap/gov.uscourts.paed.609239/gov.uscourts.paed.609239.225.0.pdf) recounts Bunce’s objection in ECF 212 that Raja Rajan again cited an invented case and authorities unsupportive of his arguments. Check the scan before quotation. Distinguish Rajan’s $950 request, his reported aggregate above $73,000 and the prior $2,500 Rule 11 penalty. [ECF 226, page 1](https://storage.courtlistener.com/recap/gov.uscourts.paed.609239/gov.uscourts.paed.609239.226.0.pdf) requires $5,000 to the clerk and certified prior AI and ethics training records within 30 days of docketing, plus three additional hours within six months. Bind the ruling to renewed conduct.

### AIEL-2026-031 Wise

Hold. The [April 9 order, ECF 84, pages 1–3 and 6–7](https://storage.courtlistener.com/recap/gov.uscourts.lawb.374130/gov.uscourts.lawb.374130.84.0.pdf) gives the court’s questions, Wilson’s admissions and findings. Seek ECF 77 or an independent accusation. Garcia lacked a complete citation and the intended case did not support the precise proposition. The Buttermilk citation failed to resolve. Hold the claim that both cases were invented. Preserve $2,750 due to the clerk within ten days, the district bankruptcy practice restriction pending proof of six in-person AI hours including ethics and professionalism, and striking ECF 63, 67 and 78.

### AIEL-2026-032 Torres Campos

Retain. The [March 5 opinion, pages 5, 8–9 and 18–20, with March 13 modification](https://cases.justia.com/california/court-of-appeal/2026-d085584m.pdf) recounts Torres’s second reinstatement motion asserting Twigg and Teegarden as cited in the order and first opposition were invented. Separate Teegarden’s apparent AI origin from the Reddit discussion and the uncertain source of Bonar’s added Twigg details. Verify opposition dates after the August 2025 dismissal. Preserve the unchanged judgment. Separate forfeiture and affirmance from Bonar’s $5,000 sanction due within 30 days after remittitur issues, the clerk’s transmission upon issuance and Bonar’s reporting duty. Check the link against appellate filings alone.

### AIEL-2026-033 Kattom

Retain. The [March 6 order, ECF 28, pages 1–4](https://storage.courtlistener.com/recap/gov.uscourts.lawd.213966/gov.uscourts.lawd.213966.28.0.pdf) recounts the court’s charge in ECF 14 that Mayeaux filed unchecked authorities including incorrect quotations and nonexistent cases. Correct the filing to the November 18, 2025 temporary restraining order motion and supporting memorandum. Mayeaux acknowledged ChatGPT drafting and incomplete verification. Section 1927 appeared in the notice. Under decision 18 identify Rule 11 as the basis for $1,000 payable personally by Mayeaux to the clerk by April 3, 2026 at 5 p.m. Limit the link to counsel’s conduct.

### AIEL-2026-035 Coleman

Retain. [2026-Ohio-965, caption, paragraphs 3 and 7–19 and judgment A–H](https://supremecourt.ohio.gov/rod/docs/pdf/11/2026/2026-Ohio-965.pdf) identifies William B. Norman. Ohio alleged his May 19, 2025 reopening application falsely attributed quotations to the prosecutor. Separate Norman’s account of paralegal ChatGPT use from his inadequate review. Attribute withdrawal of the October Saker draft to Norman and remove the editorial aggravation label. Preserve full $2,000 credit, referral, striking, removal and client notice. Correct two-year service to presiding or administrative judges where representation begins. Include two-year Ohio filing certifications, six additional training hours within 150 days and four apologies within 30 days. Include the judgment with each apology and file copies and delivery proof within seven days of sending. Separate subsequent review.

### AIEL-2026-036 Couvrette

Retain narrowly. The [March 23 fee order, ECF 225, pages 1, 4–5 and 9–10](https://storage.courtlistener.com/recap/gov.uscourts.ord.158388/gov.uscourts.ord.158388.225.0.pdf) recounts defendants’ objections that plaintiffs’ summary judgment papers contained nonexistent cases and fabricated quotations. Obtain ECF 212 before accepting AI attribution, the separate $15,500 penalty, striking or dismissal. Hold combined exposure. Verify the corrected attachment against ECF 226. The $94,704.38 award requires Brigandi to pay $80,498.72 and Murphy $14,205.66 within 30 days. Separate Murphy’s local participation failure and future attachment requirement. Check the link against the earlier ruling.

### AIEL-2026-038 Rivera

Retain. The [March 31 order, ECF 116, pages 6–7, 35, 66–67, 70 and 102–105](https://storage.courtlistener.com/recap/gov.uscourts.alnd.192599/gov.uscourts.alnd.192599.116.0.pdf) recounts the Fite defendants’ July 2025 allegations of improper AI use and lack of candor. Date the filing errors to May 2025. Separate sparse account history, the examiner’s deletion inference and Watkins’s attribution. Hold the conflicting middle initial under decision 25. Correct all fee fields. Only the firm owes Triad $11,453. Watkins and the firm owe Fite $35,603.90 jointly and severally. Both were reprimanded and disqualified. Publication submission and Bar service were directed. Verify completion separately.

### AIEL-2026-041 Chakma

Retain. The [May 19 order, ECF 142, pages 11–12, 26–27 and 36–37](https://storage.courtlistener.com/recap/gov.uscourts.nysd.605627/gov.uscourts.nysd.605627.142.0.pdf) recounts plaintiffs’ July 15, 2025 notice that defendants supplied fabricated authority in at least two submissions, including the July 8 letter. Separate defense counsel’s LexisNexis AI admission from findings. Counsel owes Class Counsel $1,710 and the clerk a $1,000 penalty, with 30 days for the latter. Defendants separately owe $46,980 in discovery fees plus $781.88 costs. Under decision 18 match each award to its stated basis. Limit the link to improper authority.

### AIEL-2026-044 LeTennier

Retain. The [January 8, 2026 slip opinion, star pages 3–8 and note 5](https://nycourts.gov/reporter/3dseries/2026/2026_00040.htm) reports Deutsche Bank flagged six fictitious cases in the opening brief as possible AI products and sought sanctions against client and counsel. Douglass conceded AI use and claimed he checked. Keep AI distinct from generative AI. Client-name metadata cannot identify the operator. Hold categorical denial and the 2026 filing-error year. Attribute the first-in-New-York characterization to the panel. Separate $5,000 against counsel for misuse from $2,500 each for pursuing the appeal. Reflect partial relief.

### AIEL-2026-045 Hodges and Rieske

Hold. The [January 16, 2026 companion order, Doc. 53, pages 1–4](https://storage.courtlistener.com/recap/gov.uscourts.flmd.436812/gov.uscourts.flmd.436812.53.0.pdf) names a sanctions motion and reports counsel’s admission of filing briefs containing AI-generated false citations in both matters. Inspect Hodges Doc. 36 for the actual assertion. Do not infer verification steps or brief year. Separate the granted motion from both discharged show-cause orders. Preserve $7,000 already paid, Rieske fee reduction, January 30 report or affidavit options and non-referral. January 29, 2027 governs securing ten opportunities and certifying in both matters. Hold any inference that talks were delivered or that the motion resolved both matters.

### AIEL-2026-046 Lifetime Well

Retain. According to [Document 42, January 26, 2026, pages 4–6 and 14–17](https://govinfo.gov/content/pkg/USCOURTS-paed-2_25-cv-05135/pdf/USCOURTS-paed-2_25-cv-05135-0.pdf), Anderson said Lifetime Well flagged one false citation in opposition to the November 4, 2025 motion. Limit the claim to that objection. Attribute Lexis+ AI, Protégé and detector reports to Anderson’s account. Avoid assigning eight defects to a specific product. Separate the clerk’s research from both signers’ Rule 11 violations. Anderson personally owes $4,000 to the Neighborhood Entrepreneur Law Project. Preserve nonmonetary directions for both attorneys.

### AIEL-2026-048 Amarsingh

Retain provisionally. The [alternate copy of Document 30-1, February 9, 2026, pages 12–14 and 17–18](https://govinfo.gov/content/pkg/USCOURTS-ca10-24-01391/pdf/USCOURTS-ca10-24-01391-0.pdf#page=12) reports Frontier’s corrected response brief (Dkt. 19) flagged fabricated citations and misattributions in Amarsingh’s brief. Verify identity against the indexed opinion. Separate Amarsingh’s ChatGPT admission. Correct employment to passenger discrimination and contract claims. Use January 24, 2025 for the infraction. Preserve the $1,000 Frontier offset due within 30 days of filing, sworn certification and directed transmission to Maryland disciplinary authorities. Separate merits affirmance from sanctions.

### AIEL-2026-053 Akerlund

Retain. The [July 10, 2026 opinion, Document 72-1, pages 11–14 and notes 5–6](https://media.ca11.uscourts.gov/opinions/pub/files/202411033.pdf) reports defendants challenged nonexistent cases in Sabatini’s opening brief. Preserve at least eight there and eight different purported withdrawals in the untimely proposed reply. One caption recurs with another court attributed. Distinguish Sabatini’s concession from the panel’s AI attribution. Hold product, repeated workflow and brief year. Verify the announced separate referral order before reporting completion. Keep merits affirmance separate and reassess partial disposition against the objection.

### AIEL-2026-056 Cartagena

Retain. [Document 161, March 10, 2026, pages 10–11](https://storage.courtlistener.com/recap/gov.uscourts.nysd.641455/gov.uscourts.nysd.641455.161.0.pdf) reports Cartagena challenged invented authorities and misstatements of law in defendants’ August 11, 2025 dismissal brief. Correct the error year. Blackburn attributed the errors to Protégé. LexisNexis disputed his subscription. Preserve the conflict under decision 25 and hold product and verification conclusions. Preserve the public admonition, refusal to strike or award fees and conditional future warning. Recheck partial disposition separately from defendants’ sanctions motion against Cartagena.

### AIEL-2026-057 CVTEK

Hold. The [redacted February 12, 2026 GAO decision, pages 9–10](https://gao.gov/assets/890/884082.pdf) records unsuccessful searches, apparent mismatches, a demand for support and counsel’s response. Seek a distinct misconduct assertion. One unnamed attorney reported CoCounsel use and attempted corrections. Counsel acknowledged some erroneous citations. Remove categorical nonverification and avoid attributing every missing decision to the tool. Preserve reported new protocols, independent protest denial, absence of a sanction and the conditional warning to the protester. Hold the supplemental filing year.

### AIEL-2026-058 Jakes

Retain provisionally. The [October 6, 2025 memorandum order, ECF 71, pages 1–2 and 4–6](https://storage.courtlistener.com/recap/gov.uscourts.pawd.314851/gov.uscourts.pawd.314851.71.0.pdf) reports Jakes’s counsel challenged citation errors in Blackburn’s dismissal brief. Confirm the scan reading on page 2 before admission. The receipt transcription covers only pages 5–6. Distinguish the reply’s defects, Blackburn’s AI admission and rejected explanation. Keep $5,000 awarded to plaintiff’s counsel, at least $500 monthly, first $500 by November 15, revocation, withdrawal and future attachment requirement. Separate the partly granted fee petition from the objection when reassessing confirmation.

### AIEL-2026-059 Billups

Retain. The [December 19, 2025 order, ECF 79, pages 1–3, 8 and 20–21](https://storage.courtlistener.com/recap/gov.uscourts.msnd.49169/gov.uscourts.msnd.49169.79.0.pdf) quotes the September 11 charge against Jane Watson, Louis Watson and Nick Norris for submitting fictitious authorities and misrepresenting case law. LMSD’s opportunity to object supplies no party attribution. Use June 12, 2025 for the memorandum. Jane Watson reported Grok use. Separate both signers’ violations, firm responsibility and Louis Watson’s supervisory sanction. Preserve disqualifications, Jane’s withdrawal and two-year appearance restrictions, notice within 30 days, certification within seven days of completion, directed Bar transmission, 60-day audit reporting and separate 60-day stay.

### AIEL-2026-061 Barteca

Retain narrowly. [Document 43, August 4, 2026, pages 1–8 and 19–20](https://storage.courtlistener.com/recap/gov.uscourts.ctd.169303/gov.uscourts.ctd.169303.43.0.pdf) recounts the court’s June 12 identification of nonexistent quotations, citation errors and misstatements in defense motions. Attribute the challenge to the court. Separate April 21 dismissal and May 20 exclusion motions. Attribute Open Law, Claude, ChatGPT and Shepardizing to Miller. He inadequately checked pinpoint references and quotations. Hold tool-specific causation. Preserve $3,500 for deposit by August 14, committee referral, withdrawal of the exclusion motion, termination of the dismissal motion, leave to refile by August 14 and future defense citation hyperlinks.

### AIEL-2026-062 LeDoux

Retain. The [July 24, 2026 order, ECF 265, pages 1–3, 8 and 11](https://storage.courtlistener.com/recap/gov.uscourts.wawd.339711/gov.uscourts.wawd.339711.265.0.pdf) reports defendants questioned apparently fabricated AI citations in LeDoux’s Daubert motion on December 2, 2025. Separate Stewart’s closed-system explanation from the December 18 defect. Preserve $3,000 personally payable to the clerk within 21 days, client copy with certification by July 28 and citation certification in subsequent briefing in this case. Remove the dismissal inference for this objection. The [August 18 order, ECF 269, pages 11–12 and 18](https://storage.courtlistener.com/recap/gov.uscourts.wawd.339711/gov.uscourts.wawd.339711.269.0.pdf#page=11) separately addresses expert reliability and dismissal with prejudice.

### AIEL-2026-065 Dutch disciplinary objection

Retain. English summary under decision 27 from the [Dutch July 27, 2026 decision, sections 2.4, 2.11–2.17, 3.1, 7 and Beslissing](https://tuchtrecht.overheid.nl/zoeken/resultaat/uitspraak/2026/ECLI_NL_TADRSHE_2026_93). The dean alleged inadequate representation in M and A, including defective filings linked partly to AI use and inadequate tenancy expertise. The lawyer could not identify the tool. LegalPA was mentioned as last used. July 10, 2025 dates M’s answer only. Recheck confirmation against the confidentiality rejection and remainder upheld. Preserve reprimand. The €750 Bar and €500 State components form one €1,250 payment to the Netherlands Bar within four weeks after finality.

### AIEL-2026-068 Ruiz

Retain. The [August 24 order, Doc. 179, pages 1–3 and 5](https://storage.courtlistener.com/recap/gov.uscourts.azd.1348340/gov.uscourts.azd.1348340.179.0.pdf) recounts the court’s July 8, 2026 charge that Tate’s fee response contained two false Ninth Circuit quotations. Correct title and description to three briefs with false quotations and a fourth with an inaccurate Ansell summary. Osazuwa appears in the impeachment account. Doc. 172 raised possible AI involvement in additional errors. Hold stronger attribution, brief dates and post-warning chronology. Preserve public reprimand and disclosure wherever reporting prior discipline is required. Limit the ruling link to the charge.

### AIEL-2026-070 Tiekert

Retain. The [September 14, 2026 order, ECF 100, pages 2, 6 and 17–18](https://storage.courtlistener.com/recap/gov.uscourts.nysd.607614/gov.uscourts.nysd.607614.100.0.pdf) reports Murphy’s and Mountain’s counsel questioned citations and quotations in January 9, 2026 replies addressing December 26, 2025 oppositions. Correct the error date. Higbie reported checking existence, jurisdiction and general subject while leaving quotations and characterizations unchecked. Preserve $500 payable to the clerk within 30 days, service and proof within 14 days, verification of at least two specified credits by December 31 and certification for future GenAI-assisted research or drafting in that court. Separate fee denial from the violation.

### AIEL-2026-072 Beus Gilbert

Hold. The [September 9, 2026 order, Dkt. 385, pages 1–3](https://storage.courtlistener.com/recap/gov.uscourts.utd.86552/gov.uscourts.utd.86552.385.0.pdf) records apparent hallucinations, errata before the show-cause order, reimbursement reported before the hearing and admissions. Inspect Dkt. 380 for a specific charge. Pehrson named four tools without assigning individual errors. Clark reported no prefiling review. Verify signatures and briefing dates separately. Preserve the Rule 11 finding, Pehrson’s two courses with proof within six months and separate $2,000 Pehrson and $1,000 Clark penalties with proof within 30 days of the order. Distinguish Clark’s voluntary enrollment.

### AIEL-2026-073 Cole

Hold. The [September 2, 2026 order, ECF 33, pages 1–4, 6–7 and 11](https://storage.courtlistener.com/recap/gov.uscourts.ilcd.98203/gov.uscourts.ilcd.98203.33.0.pdf) reports court detection of four citation errors and Reyes’s AI-template explanation. Under decisions 9 and 28, inspect the July 24 default judgment order, ECF 27, pages 11–13, for the precise show-cause language before treating its observations as a distinct accusation. Defendant never appeared. The motion to strike was in Pittman. Separate the January 20 Pittman admission from Cole’s January 27 filing. Preserve $1,000 to the clerk and a compliance status report within 60 days. The copy to Illinois disciplinary authorities has no separate express deadline. No timely fee or cost request was made.

## December 27 review results

All 56 incidents stay in scope. There are 49 proposed summaries and seven mapping holds in this pass. The three earlier holds for 023, 054 and 069 stand. These counts describe evidence review only. Do not infer acceptance of the other mappings from the presence of an entry.

The December 23 ledger hashes matched 126 source entries and their retained texts, counting references rather than unique documents. Across these 56 incidents, 56 Allegations, 56 Parties, 58 Proceedings and 53 active Determinations matched their individual and companion copies. All 56 Allegation texts still equal the native descriptions. Each active Proceeding and Determination in this subset links to the corresponding Allegation. Of those 53 Determinations, 43 use legacy filing-status inference and ten use curated projections. The ten curated records are 002, 008–012, 015, 070, 072 and 073. In particular, 072 and 073 still require a link review despite curation. Agreement between copies cannot establish source support for the links.

### Evidence needed to revisit the seven holds

| Record | Evidence to check | Question for the owner |
|---|---|---|
| [003 Park](#aiel-2024-003-park) | November 20 order or related filing | Did anyone assert misconduct beyond requesting a copy? |
| [031 Wise](#aiel-2026-031-wise) | ECF 77 | Did the court charge a defined defect beyond asking about drafting and verification? |
| [042 Davis](#aiel-2026-042-davis) | Original Rule 11 notice | What specific assertion preceded the hearing and recommendation? |
| [045 Hodges and Rieske](#aiel-2026-045-hodges-and-rieske) | Hodges Doc. 36 and each matter’s notice | Who alleged which defect in which matter? |
| [057 CVTEK](#aiel-2026-057-cvtek) | GAO correspondence or a party submission | Did anyone separately allege misconduct beyond the request for support? |
| [072 Beus Gilbert](#aiel-2026-072-beus-gilbert) | Dkt. 380 | Which conduct was charged to each lawyer independently of the errata and admissions? |
| [073 Cole](#aiel-2026-073-cole) | ECF 27, pages 11–13 | What precise charge, if any, accompanied the citation discussion? |

### Reuse on the next review

Start with the passage that would support the claim if the outcome were hidden. For example, compare Hill’s specific two-part charge with Wise’s request to explain the drafting process. Compare Billups’s quoted notice with the mention of a motion in Hodges. Record the speaker’s actual scope before using admissions, findings or tool names. Then read the operative terms separately. Guo separates trial relief from appellate review. Rivera separates obligors. Jimenez-Fogarty shows how objections can change deadlines. Recheck these contrasts when a later version changes a claim, actor, outcome or trigger. Escalate only a conflict the existing decisions cannot resolve.

## December 27 follow-up on ten mapping holds

This review starts from `1ed0e6f`. The preceding counts describe the first pass. The following entries control where they change those dispositions. These are delegated applications of decisions 8–12, 16, 20–23, 25–26, 28 and 35. A lifted hold means there is evidence for a proposed Allegation summary. It does not accept the current wording, parties, filing dates or ruling links. Preserve all incidents and identifiers. Check owner admission, regeneration and migration separately. The cited district filings are public RECAP copies identified by their docket stamps. Preserve redactions and compare versions at admission.

### 072 Beus Gilbert, lift the mapping hold

> The District of Utah challenged apparent AI-related citation errors in BYU’s February 3, 2026 opposition and reply. It identified unsupported propositions and a nonexistent case as cited in the opposition.

The [July 30 notice, Dkt. 380, pages 1–4](https://storage.courtlistener.com/recap/gov.uscourts.utd.86552/gov.uscourts.utd.86552.380.0.pdf) identifies the challenged filings and gives examples involving Oxford Health Plans and Scandinavian Reinsurance before requesting an explanation. Follow the caption for BYU’s defendant role despite the body’s inconsistent shorthand. Distinguish possible striking of Dkt. 375 and unopposed treatment of Dkt. 372 from possible sanctions against both lawyers and firms. Limit the proposed `decides` link to counsel’s citation conduct resolved in [Dkt. 385, September 9, pages 1–3](https://storage.courtlistener.com/recap/gov.uscourts.utd.86552/gov.uscourts.utd.86552.385.0.pdf). Preserve the separate penalties and training terms [already reviewed](#aiel-2026-072-beus-gilbert). Do not infer striking or penalties against BYU or the firms. The [September 14 merits order, Dkt. 386, pages 11–12](https://storage.courtlistener.com/recap/gov.uscourts.utd.86552/gov.uscourts.utd.86552.386.0.pdf#page=12) separately denied the motion to vacate and confirmed the award.

[Dkt. 375, page 12](https://storage.courtlistener.com/recap/gov.uscourts.utd.86552/gov.uscourts.utd.86552.375.0.pdf#page=12) and [Dkt. 376, page 11](https://storage.courtlistener.com/recap/gov.uscourts.utd.86552/gov.uscourts.utd.86552.376.0.pdf#page=11) show Pehrson’s signature and list Clark without a separate visible signature. Replace the signing-attorney label across the deployer, Party and notes. Clark reported no prefiling review. Remove claims that his review or all four tools failed to detect particular errors. Distinguish the [May 22 errata, Dkt. 378, pages 1–2](https://storage.courtlistener.com/recap/gov.uscourts.utd.86552/gov.uscourts.utd.86552.378.0.pdf) from the later hearing accounts. Keep the notice’s lower bound of ten corrections and the ruling’s count of twelve with their respective sources.

### 073 Cole, lift the mapping hold

> The Central District of Illinois challenged Reyes’s citations in Cole’s January 27, 2026 default-judgment motion. The court could not locate the first authorities in paragraphs 18 and 19 and said the authorities in paragraphs 17, 25 and 26 failed to support the stated propositions.

Compare [ECF 25, pages 4–7](https://storage.courtlistener.com/recap/gov.uscourts.ilcd.98203/gov.uscourts.ilcd.98203.25.0.pdf#page=4) with [ECF 27, July 24, pages 11–13](https://storage.courtlistener.com/recap/gov.uscourts.ilcd.98203/gov.uscourts.ilcd.98203.27.0.pdf#page=11). The court specified the citation conduct and initially required a response by August 7. It asked about AI use. In [his August 21 response, ECF 32, pages 2–4](https://storage.courtlistener.com/recap/gov.uscourts.ilcd.98203/gov.uscourts.ilcd.98203.32.0.pdf#page=2), Reyes described partial reuse of an AI-assisted template and incomplete checking and denied intentional misrepresentation. Five paragraph locations and the [September 2 order’s four errors, ECF 33, pages 1–4 and 9–11](https://storage.courtlistener.com/recap/gov.uscourts.ilcd.98203/gov.uscourts.ilcd.98203.33.0.pdf) use different units. Preserve both descriptions. Bind the ruling only to the citation charge against Reyes. The grant of injunctive relief and denial of declaratory relief concern the underlying action. Preserve the [separate sanctions directions](#aiel-2026-073-cole). For both Cole and Beus Gilbert, keep the September rulings separate from the filing dates of the underlying cases.

### 003 Park, lift the mapping hold

> The Second Circuit said the reporter citation for Matter of Bourguignon on page six of Park’s reply did not match the case name.

The [November 20, 2023 order, ECF 171, page 1, No. 3592031](https://storage.courtlistener.com/recap/gov.uscourts.ca2.58482/gov.uscourts.ca2.58482.171.0.pdf) states the mismatch independently of its request for a copy by November 27. It does not charge AI use, intent or fabrication. Separate the September submission from the [November 14 acceptance of the late brief, ECF 170](https://storage.courtlistener.com/recap/gov.uscourts.ca2.58482/gov.uscourts.ca2.58482.170.0.pdf). In [ECF 172, paragraphs 1, 4–5](https://storage.courtlistener.com/recap/gov.uscourts.ca2.58482/gov.uscourts.ca2.58482.172.0.pdf), Lee reports being unable to supply the decision, identifies ChatGPT as suggesting it and denies bad faith. Attribute the mismatch to the court alone. Recheck `hasAllegation` on this basis. The [January 30 opinion, pages 7–8 and 11–12](https://govinfo.gov/content/pkg/USCOURTS-ca2-22-02057/pdf/USCOURTS-ca2-22-02057-0.pdf#page=7) determines nonexistence and refers the matter for investigation. Hold the inferred disciplinary confirmation and its `decides` link. Preserve the [notice and translation qualifications](#aiel-2024-003-park).

### 042 Davis, lift the mapping hold for one citation

> The magistrate judge challenged the Berg citation in the plaintiff’s July 31, 2025 response to the motion to compel. The cited Minnesota decision could not be identified as given, and the Texas case of that name did not concern tax returns.

[August 6 discovery order, ECF 66, page 9](https://storage.courtlistener.com/recap/gov.uscourts.insd.217901/gov.uscourts.insd.217901.66.0.pdf#page=9) supplies this specific challenge before the sanctions process. Preserve the limits of the search for the quotation. The [September 2 recommendation, ECF 71, pages 1–2 and note 1](https://storage.courtlistener.com/recap/gov.uscourts.insd.217901/gov.uscourts.insd.217901.71.0.pdf) identifies the August 11 amended notice and distinguishes lesser mistakes outside the recommendation. Direct access to ECF 67 returned 403. Do not reconstruct its wording or extend the summary to every error. [Sture’s September 22 objections, ECF 86, pages 1–2, 5 note 1 and 16](https://storage.courtlistener.com/recap/gov.uscourts.insd.217901/gov.uscourts.insd.217901.86.0.pdf#page=5) resolve the docket reference in favor of ECF 63 for the response. ECF 61 was the motion. Sture contested the state conduct conclusions and sought $2,000 or less.

Limit link review to the citation issue within the [May 20, 2026 ruling, ECF 127, pages 4–6 and 13–14](https://storage.courtlistener.com/recap/gov.uscourts.insd.217901/gov.uscourts.insd.217901.127.0.pdf#page=13). The district judge adopted the Rule 11 analysis and reduced the penalty. The judge declined the state conduct conclusions without deciding the disciplinary issue. Preserve the [earlier Fastcase qualification and payment trigger](#aiel-2026-042-davis). The discovery ruling alone cannot support the sanction or AI attribution.

### 031 Wise, keep held

[March 18, 2026 supplemental response, ECF 67, page 2](https://storage.courtlistener.com/recap/gov.uscourts.lawb.374130/gov.uscourts.lawb.374130.67.0.pdf#page=2) establishes how the debtor invoked Buttermilk to challenge authority to act. That is an argument on stay relief. Page 3 already invokes Civil Code article 3357. Preserve that reference alongside Wilson’s later explanation. The [April 9 sanctions ruling, ECF 84, pages 1–3](https://storage.courtlistener.com/recap/gov.uscourts.lawb.374130/gov.uscourts.lawb.374130.84.0.pdf) reports suspicion about citations and questions about preparation. The [separate stay decision, ECF 85](https://govinfo.gov/content/pkg/USCOURTS-lawb-4_25-bk-51132/pdf/USCOURTS-lawb-4_25-bk-51132-1.pdf) references striking. Neither supplies the specific prior accusation needed here. The public RECAP inventory checked contained 67, 84 and 85. Direct requests for 77 and 79 returned 403. Reopen with the relevant passage of the March 20 notice or another distinct assertion. Keep [both links held](#aiel-2026-031-wise).

### 045 Hodges and Rieske, keep held

The [Rieske copy, ECF 58, pages 1–2](https://ecf.flmd.uscourts.gov/cgi-bin/show_public_doc?2025-00045-58-5-cv) repeats the [Hodges order, ECF 53](https://storage.courtlistener.com/recap/gov.uscourts.flmd.436812/gov.uscourts.flmd.436812.53.0.pdf). Treat them as one account. The Florida Middle District public document routes did not supply Hodges motion 36 or notices 46 and 52 in Hodges and Rieske respectively. The same routes did not supply January 13 hearing entries Hodges 51 or Rieske 57. Seek a hearing transcript if the filings remain unavailable. Check what each speaker alleged in each case. The motion’s grant in Hodges cannot supply a charge in Rieske. Preserve the [separate outcomes and both link holds](#aiel-2026-045-hodges-and-rieske).

### 023 Farris, keep held

The [file-stamped April 3 opinion, ECF 31-2, pages 2–4](https://storage.courtlistener.com/recap/gov.uscourts.ca6.155506/gov.uscourts.ca6.155506.31.2.pdf#page=3) distinguishes the panel’s discovery of three discrepancies from the February 23 request for authorities, explanations and drafting details. Page 3 quotes only part of the earlier order. The [public archive inventory](https://archive.org/metadata/gov.uscourts.ca6.155506) exposed 31-2 and the [docket snapshot](https://dockets.justia.com/docket/circuit-courts/ca6/25-5623) ended before the notice. The [September 8 merits disposition](https://law.justia.com/cases/federal/appellate-courts/ca6/25-5623/25-5623-2026-09-08.html) concerns Farris’s sentence. Preserve the [approved hold](#aiel-2026-023-allegation-mapping-hold-approved). Reopen on a concrete assertion against Howe in the full notice or another filing. A filename, admission or merits argument cannot fill that gap.

### 057 CVTEK, keep held

The [GAO decision, B-423943 and B-423943.2, pages 9–10](https://gao.gov/assets/890/884082.pdf#page=9) describes search failures and mismatches. Its [discussion of the notice and responses](https://gao.gov/products/b-423943%2Cb-423943.2) says GAO requested support, copies or an explanation. Searches by both file numbers, solicitation 70SBUR25R00000009 and the notice title located the decision and reproductions. The separate Notice of Required Protester Response, page 1, and counsel’s original submissions remain unverified. Seek a specific accusation there or in another party’s filing. Preserve the [limited CoCounsel account](#aiel-2026-057-cvtek). The procurement protest denial, decision against imposing sanctions and prospective warning do not establish a partially upheld misconduct claim. Recheck the inferred disposition and hold the February 12 decision date as a filing date.

### 069 Mitchell, keep the USPTO mapping held

There is now evidence of a distinct objection in the patent litigation. In the [April 18, 2025 joint status report, E.D. Pa. 2:24-cv-05551-KSM, ECF 26, pages 1–4](https://law360.com/pulse/articles/2341390/attachments/5), Magpul reports that Mission First Tactical’s counsel flagged citation problems involving two claim terms. Mitchell then identified broader errors. Attribute that account to Magpul. In its own section the defense reserved rights while evaluating the chart. Do not attribute the broader defects or AI explanation to the defense. The filing records a request for leave to submit a revised chart. Distinguish circulation from filing and the report date from the original chart date.

The Law360 copy bears the docket stamp and both signatures. Its defendant caption names Mission First Tactical, LLC. The [December 2024 docket snapshot](https://dockets.justia.com/docket/pennsylvania/paedce/2%3A2024cv05551/628856) lists both the LLC and Group, Inc. Keep each source’s party scope. The snapshot predates the report and the RECAP route for 26 returned 403. Check the filed version at admission.

The indexed Proceeding is D2026-16. The [USPTO final order, opening, paragraphs 5–12 and 19–20](https://foiadocuments.uspto.gov/oed/Mitchell-Order-D2026-16-Redacted.pdf) records the settlement and disciplinary outcome. Searches by proceeding number, practitioner and underlying case did not locate a distinct OED charge. Do not make the agency’s reprimand resolve opposing counsel’s district-court objection. Preserve the [approved hold](#aiel-2026-069-allegation-mapping-hold-approved) and both links pending an agency assertion or separate proceeding and migration review.

### 054 Payne, evidence supplement

The [March 27 State filing, pages 8–11 and 18](https://law360.com/pulse/articles/2459735/attachments/0#page=8) supplies a file-stamped copy of the previously reviewed affidavit. The [appellant’s March 27 motion, paragraphs 1–3 and 9–11](https://law360.com/pulse/articles/2459735/attachments/1#page=2) dates the communications order to March 20, 2026. Keep the [opinion’s internal year conflict](https://cases.justia.com/georgia/supreme-court/2026-s26a0459.pdf?ts=1777982645#page=2) visible pending verification of the original order. The motion reports nonservice and possibly omitted communications. Preserve the State’s certificate of mailing separately from any claim about receipt. The appellant sought production and expressly disclaimed a propriety finding. This cannot supply a citation misconduct claim by Payne.

The affidavit describes the court’s request for an explanation of defects in the trial court’s order. The original March 20 directive was not recovered.

On 2026-12-27 Sam Rogers confirmed the [Payne hold](#aiel-2026-054-payne) under [decision 9](#decision-9-approved-claim-versus-finding). Keep AIEL-2026-054’s Allegation mapping and its `hasAllegation` and `decides` links on hold until a source establishes a distinct assertion about counsel’s conduct. Identifying defective citations in the trial court’s order alone is insufficient. Preserve the incident, identifiers and earlier wording decisions. For the Q3 edition, later retrieval may document an assertion made by September 30, 2026, inclusive, Denver time.

## Remaining review

As of 2026-12-23, decisions 1–36 are approved. No further evidence-sufficiency rule is queued. The [review ledger](../g2-g4-86597c5/README.md#review-ledger) maps to existing decisions. Apply decisions 4–5 to operator evidence (R01), 6 to categories (R02), 2–3 to authority and jurisdiction (R07 and R21), and 7–9 and 20 to wording and scope (R08).

MR-SOURCE remains pending. Use the [eight-record closeout](#december-25-decision-set-closeout) for the December 24–25 decisions, including the Payne remand and the corrections to Scott, TOV Realty and Kosel Equity, and Capital Standard. Verify the approved EveryAILaw, PubLedge, [AIEL-2024-001](#aiel-2024-001-claim-wording-correction-approved), [AIEL-2025-006](#aiel-2025-006-claim-wording-correction-approved), [AIEL-2026-023](#aiel-2026-023-verification-wording-approved), [AIEL-2026-034](#aiel-2026-034-quotation-correction-approved) and [AIEL-2026-071](#aiel-2026-071-drafting-correction-approved) corrections after owner implementation. For AIEL-2026-054 verify the [error year](#aiel-2026-054-error-year-correction-approved), [AI attribution](#aiel-2026-054-ai-attribution-correction-approved), [trial court attribution](#aiel-2026-054-trial-court-attribution-correction-approved), [citation counts](#aiel-2026-054-citation-count-clarification-approved) and [reinstatement conditions](#aiel-2026-054-reinstatement-conditions-clarification-approved) together. For AIEL-2026-052 verify the [Allegation mapping](#aiel-2026-052-allegation-mapping-approved), [verification plan](#aiel-2026-052-verification-plan-correction-approved), [citation classification](#aiel-2026-052-citation-classification-correction-approved), [correction timing](#aiel-2026-052-correction-timing-clarification-approved) and [deadline triggers](#aiel-2026-052-deadline-trigger-clarification-approved) together. For AIEL-2026-030 verify the [Allegation mapping](#aiel-2026-030-allegation-mapping-approved), [error date](#aiel-2026-030-error-date-correction-approved), [citation description](#aiel-2026-030-citation-description-correction-approved), [tool attribution](#aiel-2026-030-tool-attribution-correction-approved), [verification scope](#aiel-2026-030-verification-scope-correction-approved), [sanction and judgment](#aiel-2026-030-sanction-and-judgment-clarification-approved) and [harm attribution](#aiel-2026-030-harm-attribution-correction-approved) together. For AIEL-2026-027 verify the [Allegation mapping](#aiel-2026-027-allegation-mapping-approved), [attribution](#aiel-2026-027-attribution-correction-approved), [verification scope](#aiel-2026-027-verification-scope-correction-approved), [filing restriction](#aiel-2026-027-filing-restriction-correction-approved), [monetary sanctions](#aiel-2026-027-monetary-sanctions-correction-approved) and [court referral](#aiel-2026-027-court-referral-addition-approved) together. For AIEL-2026-049 verify the [opening brief sequence](#aiel-2026-049-opening-brief-verification-correction-approved), [citation classification](#aiel-2026-049-citation-classification-correction-approved) and [co-counsel characterization](#aiel-2026-049-co-counsel-characterization-correction-approved) together. For AIEL-2026-040 verify the [referral](#aiel-2026-040-referral-correction-approved), [monetary sanction](#aiel-2026-040-monetary-sanction-correction-approved) and [later filing attribution](#aiel-2026-040-later-filing-attribution-correction-approved) together. Preserve the mapping holds for [AIEL-2026-023](#aiel-2026-023-allegation-mapping-hold-approved), [AIEL-2026-054](#aiel-2026-054-payne) and [AIEL-2026-069](#aiel-2026-069-allegation-mapping-hold-approved) and retain all three incidents.

All 71 active AI Incident Law records in the December 23 wording review now have individual review entries. The ten originally unresolved records all have entries. The December 27 pass covered the remaining 15 mixed and 41 paraphrase records. Original classifications describe the earlier evidence. An entry can cover a correction or a hold without resolving every mapping.

Reassess the complete candidate inventory, including historical notices, before any supported outcome. Bring a new policy question to the steward only when a concrete case exposes a gap. Record migration and identifier changes require separate decisions.
