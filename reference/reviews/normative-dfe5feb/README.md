# MR-NORMATIVE-GAPS development assessment

Opened 2026-12-21 against Obligation-First dfe5febe75bc32ebae075cd7ef9337634728b73c, version 0.6.9. This is a partial review against the [G4 coverage requirement](../../v1-acceptance-contract.md) and [manual report contract](../../contracts/conformance-report-v1.md). No manual outcome is awarded. Bind a fresh review to the eventual candidate.

See the [phase 1–3 results and draft migration notes](implementation.md) for subsequent local implementation. The observations and pending actions below describe the assessment inputs.

## Reproduction

Use the three sibling checkouts at the [G8 replay revisions](../g8-f20bbf5.md#local-replay-on-2026-12-21) and the review checkout with locked dependencies. Run from the Obligation-First root.

Literal
```bash
node reference/reviews/normative-dfe5feb/probe.mjs
```

[The probe](probe.mjs) enumerates local individual records independently of the invocation files. It checks actual identifier prefixes, patterns, literal slug expansions and matching companion content at each URL path. For retired records it also checks reconstruction through the former type. This describes the three observed schemes only. A retirement may outlive its original template.

| Owner | Active entity types | Active IDs | Retirements | hasTerm links | creates links |
|---|---:|---:|---:|---:|---:|
| EveryAILaw | 5 | 736 | 17 | 277 | 273 |
| PubLedge | 6 | 130 | 0 | 16 | 56 |
| AI Incident Law | 5 | 345 | 12 | 0 | 0 |

For [R03](../g2-g4-86597c5/README.md#review-ledger), all 622 supplied forward links have the specified back reference. No recognizes or imposes links were supplied, so those directions have no positive owner example here. Parent-only links remain permitted. Matching local companions establishes neither live HTTP behavior nor independent proof of complete publication.

## Decision 1 approved, R15 and R17

[Protocol lines 279–283](../../../PROTOCOL.md#naming-profile) list the generative URI template alongside the descriptive prefix and pattern. The [naming decision](../../iri-naming-and-crosswalks.md) also describes all three. The [schema](../../../schema/naming-profile.schema.json) requires only the latter two per entity. The [profile validator](../../../scripts/validate-naming-profile.mjs) checks a supplied template and skips an absent one. Actual record naming checks use the space and regex.

The probe copies the 130-record PubLedge export, continuity baseline and profile into a disposable directory. It recomputes the sidecar digest and byte count for each variant and runs the complete Level 2 invocation.

| Authority profile | Observed result |
|---|---|
| Original template | Eight applicable checks pass |
| Omit only uriTemplate | Eight applicable checks pass |
| Substitute the Instrument template | Profile fails on prefix and sample expansion. Record naming still passes. |

Sam Rogers approved this v1 requirement on 2026-12-21. Require a template at Level 2 and above for each declared entity type that mints identifiers. Allow Tombstone to omit it because retirement preserves the old identifier. Keep the namespace and pattern mandatory for Tombstones. All 16 active declarations already comply. Both Tombstone declarations omit the template. Requiring a new retirement template could imply a new URL where the original must survive.

Implementation pending. Align the normative text, schema and validator, test missing and restored active templates plus valid retirement omission, review fixture impact and disclose the stricter outcome in the v1 migration material. Retain a manual procedure for expansion against actual issuer patterns beyond the supported automatic checks. This assessment changes no conformance outcome.

## Decision 2 approved, R15, R22 and R28

[The naming profile rule](../../../PROTOCOL.md#naming-profile) calls for a declared list per entity. The [profile schema](../../../schema/naming-profile.schema.json) checks array type and uniqueness only when supplied. The [Level 3 checker](../../../scripts/lib/conformance.mjs) falls back to an empty list when the declaration is missing. A missing declaration can therefore remove a field from the expected applicability inventory. Profile digest binding still requires a fresh review when a profile changes.

| Owner | Nonempty lists | Explicit empty lists | Missing lists |
|---|---:|---:|---:|
| EveryAILaw | 5 | 1 | 0 |
| PubLedge | 3 | 3 | 0 |
| AI Incident Law | 3 | 3 | 0 |

The same isolated Level 2 probe changes only the PubLedge Authority crosswalk declaration and refreshes the sidecar. The original `["sameAs"]`, omission and `[]` each pass all eight applicable checks. Null and duplicate entries each fail the profile check alone. This probe makes no Level 3 claim.

Sam Rogers approved this v1 requirement on 2026-12-21. Require an explicit `crosswalks` array for every entity declaration at Level 2 and above, including Tombstone. Allow `[]` to declare no crosswalk commitments for that type. EveryAILaw declares `replaced_by` on Tombstones and AI Incident Law declares an empty list. Retirement removes the need to mint an identifier but still permits a crosswalk declaration.

Implementation pending. Align text and schema, cover omission and explicit emptiness in regression fixtures, and document the migration. Review existing commitments before filling any missing list. Keep record-level fields optional in the base schemas. Preserve the [Level 3](../../../PROTOCOL.md#level-3--crosswalk-conformant) applicability review and independent standard-identifier round trip where available. The recommended matrix remains guidance.

## Decision 3 approved, R15 and R27

The [profile shape](../../../PROTOCOL.md#profile-shape) says an adopter declares only types it publishes. The [record naming check](../../../scripts/lib/conformance.mjs) verifies that each supplied record has a declaration. It cannot establish that a given export contains everything the owner publishes.

Each local owner profile declares six entity types. All 18 owner/type pairs occur in the corresponding individual records. Count Obligation subtypes under Obligation, ignore auxiliary gist types and count a retired ID as Tombstone, without also counting its former type. The probe compares the individual files with their companions. The [G8 parity evidence](../g8-f20bbf5.md#local-replay-on-2026-12-21) separately covers declared aggregates. These results do not rule out omitted publication surfaces.

In the disposable PubLedge export, removing Authority fails record naming for eight IDs across three representations (24 diagnostics). Adding a well-formed Proceeding declaration without any Proceedings passes every applicable check. No owner data changed.

Sam Rogers approved manual reconciliation on 2026-12-21. Retain automatic rejection of undeclared emitted types. Require reviewers to reconcile the reverse direction under MR-NORMATIVE-GAPS. A zero count in one export cannot distinguish an incomplete submission from a stale profile. Keep the [unused declaration vocabulary-floor control](../../../scripts/test-conformance.mjs) independent.

1. Pin the owner revision, profile and review scope. Enumerate published record types independently from generators, publication directories and historical or deprecated surfaces. Record paths, counts and exclusions alongside the invocation.
2. For each declaration absent from the submitted records, require evidence of where the owner publishes that type. If a required surface is missing, include it and rerun. An independently verified publication outside a narrower scope needs an explicit exclusion and cannot earn coverage in that run.
3. Keep the review pending when evidence is insufficient. If the owner publishes no records of that type anywhere, fail the review until the profile is corrected. A planned type alone does not qualify. Never remove a published identifier to reconcile the sets.

## Decision 4 approved, R16 and R20

The [canonical location](../../../PROTOCOL.md#canonical-location-and-media-type) and [script-free discovery](../../../PROTOCOL.md#discovery) are mandatory. References from agents.json and llms.txt are recommended. The probe reads the three local static publication trees directly, derives the expected URL from the adopter origin and checks both discovery files without executing site code.

| Owner | Static profile | agents.json naming_profile | llms.txt URL |
|---|---|---|---|
| EveryAILaw | Present | Exact, under capabilities | Exact |
| PubLedge | Present | Absent | Absent |
| AI Incident Law | Present | Exact, under capabilities | Exact |

All three static profiles parse at the canonical path. The missing PubLedge references are a recommendation gap. These local checks leave HTTPS, response media type and served bytes open for verification against the delivered revision.

Sam Rogers approved this owner correction on 2026-12-21. Implementation pending. Add both PubLedge links through its generators. Use discovery.naming_profile alongside its other endpoint URLs because its capabilities value is an array. Include the same canonical URL in llms.txt. Regenerate outputs, check any affected integrity metadata and test both links against the generated profile. Preserve the existing SHOULD for all adopters. This introduces no new required agents.json structure or Level 2 failure.

## Decision 5 approved, R25

The [encoding rule](../../../PROTOCOL.md#executableencoding-shape) permits multiple references, one per engine. The [Term](../../../schema/term.schema.json) and [Obligation](../../../schema/obligation.schema.json) schemas accept a single object or a nonempty array. Each [reference](../../../schema/executable-encoding.schema.json) requires a kind and URI. Two different objects can name the same engine.

None of the 1,240 owner records supplies executableEncoding. In a disposable PubLedge copy the probe adds synthetic references to one Term and one Requirement, updating aggregate, individual and companion records together. It restores the originals before testing profile variants. No artifact is fetched or executed.

| Reference shape on each record | Observed Level 2 outcome |
|---|---|
| Single Catala object | All eight applicable checks pass |
| Catala and Blawx | All eight pass |
| Two Catala references with different URIs and versions | All eight pass |
| Two references tagged other | All eight pass |
| Empty array | Six shape failures across the two records and three surfaces |

Sam Rogers approved this v1 requirement on 2026-12-21. Enforce one reference per engine per Term or Obligation at Level 2 and above. Automatically reject repeated named kinds within the same record, even when the URIs or versions differ. Object uniqueness alone misses this case. Keep single references and distinct engines valid. The catch-all `other` can represent different engines. For multiple such entries, require MR-NORMATIVE-GAPS evidence identifying each engine against the record and artifact URI. Reject a confirmed repeat and leave unresolved identity pending. No new engine registry or execution requirement is proposed. Implementation pending. Include paired acceptance and rejection fixtures and disclose the stricter outcome for migration.

## Other relationship observations

For R04–R06 and R23–R24 the scan found no top-level violationOf, wouldSupersede, defeats, rebuts or undercuts assertions. The two supersedes references are the previously reviewed [Colorado cases](../g8-f20bbf5.md#report-and-federation). They confer no child Term defeat by inference. The absence of supplied examples leaves semantic direction and source justification untested on these exports. Preserve mixed-cycle fixtures and review any asserted overrides on final inputs.

## Decision 6 approved, R10, R12, R13 and R27

The [permanence rule](../../../PROTOCOL.md#id-federation-and-crosswalks) covers published identifiers. The [local checker](../../../scripts/lib/identifier-continuity.mjs) compares a supplied baseline with the current inventory. It cannot identify a disappearance if both omit the same ID.

Run the [offline history probe](history.py) from the review checkout with the three sibling repositories and local tags. The [tag inventory](tags.txt) pins owner, tag, commit and observed unique ID count for 32 local version tags reachable from the G8 owner revisions, including prereleases. PubLedge v0.1.0-pre has no records in the scanned paths.

Literal
```bash
python3 reference/reviews/normative-dfe5feb/history.py
```

The probe combines top-level OF records in API aggregates, individual files and known companion directories. It counts each ID once per owner across tags. A tag provides repository evidence only. It cannot establish publication, live HTTP behavior, all intervening deployments or identity equivalence through time.

| Owner | Tagged union | Baseline IDs | Tagged outside baseline | Of those, present now | Absent now |
|---|---:|---:|---:|---:|---:|
| EveryAILaw | 601 | 587 | 14 | 14 | 0 |
| PubLedge | 131 | 130 | 1 | 0 | 1 |
| AI Incident Law | 360 | 317 | 43 | 40 | 3 |

No tagged Tombstone disappeared or became active in the current snapshots. All three baseline ID sets match their named tag when companions are included. EveryAILaw v0.6.0 has two Rhode Island identifiers in companion files outside the individual inventory. The current fixture records those as Tombstones and three Utah Obligations as Permissions. See EveryAILaw commits 7201b3597b and eaf7e4db47 for the five changes. Another 152 EveryAILaw IDs occur in the current snapshot outside the scanned tag union.

Four older IDs are absent from the current snapshots and predate the corresponding baseline releases. Both owners documented the underlying changes. Neither current continuity fixture lists a reviewed removal.

- PubLedge v0.1.1-pre through v0.1.3 include `/determination/us-ut-oaip-jia-2026-001-issuance.json`. Commits e605387d and 5c3baff9 withdraw an unevidenced issuance assertion for a proposed draft. Do not restore that assertion or treat the surviving Instrument as an equivalent issuance.
- AI Incident Law v0.2.0 includes the allegation, determination and proceeding for AIEL-2026-039. Commit fb77023 and CHANGELOG.md document the duplicate merge into AIEL-2026-026. Verify each proposed replacement independently before assigning it.

Sam Rogers approved this v1 requirement on 2026-12-21. Require a supplementary historical ID review under MR-NORMATIVE-GAPS before G7 acceptance. Keep existing baseline checks and immutable releases intact. Pin the owner inventories, include known publication evidence between tags, and compare all historical IDs with the candidate. Review type or identity changes against the owner evidence. For an absent ID, require an owner disposition with evidence of nonpublication, retirement or reviewed removal, including date, reason and replacement disposition as applicable. Keep unresolved cases pending. A confirmed unexplained disappearance fails review. Verify any claimed relocation separately over HTTP. This decision authorizes the review procedure only. Individual retirement treatments and changes to owner artifacts remain separate.

## Decision 7 approved, PubLedge historical issuance

The historical ID is `https://publedge.org/determination/us-ut-oaip-jia-2026-001-issuance.json`. PubLedge v0.1.3 identifies an issuance Determination and separately names its target Instrument. Source commit e605387d and generated commit 5c3baff9 on 2026-07-30 removed the unsupported issuance. At the G8 owner revision the Instrument remains a proposed, unissued template. See PubLedge CHANGELOG.md, scripts/lib/obligation-first.js, scripts/eval-obligation-first-binding.js and tests/source-admission.test.js. The historical correction date is distinct from a new review date.

Run the [counterfactual replay](publedge-removal.mjs) with the sibling PubLedge Git objects. It uses the full v0.1.3 aggregate inventory and the G8 owner revision. The two synthetic dispositions exist only in memory.

Literal
```bash
node reference/reviews/normative-dfe5feb/publedge-removal.mjs
```

| Comparison against 130 current records | Local result |
|---|---|
| Existing 130-ID baseline | Pass. The withdrawn ID predates the baseline. |
| Earlier 116-ID inventory | One removed-ID failure for the issuance |
| Earlier inventory with reviewed removal and no replacement | Pass |
| Earlier inventory naming the draft Instrument as replacement | Pass mechanically. The draft does not replace an issuance event. |

The [checker](../../../scripts/lib/identifier-continuity.mjs) verifies a replacement target is different and active. It cannot establish that the target is a suitable successor. All four comparisons leave HTTP unverified.

Sam Rogers approved this disposition on 2026-12-21. Implementation pending. Record a [reviewed removal](../../../PROTOCOL.md#id-federation-and-crosswalks) with replacement_status `none` and no replaced_by. Retain the ID, former type, owner correction evidence, review date, reviewer and reason in PubLedge's supplementary history during implementation. Reserve the ID against reuse. Leave the v0.2.1 baseline and active export intact. A Tombstone could describe a retired record without asserting issuance, but would introduce a public retirement surface for a previously withdrawn assertion. The documented removal preserves the correction without reintroducing the ID into the export. Do not redirect to the draft or infer publication history from tags.

## Decision 8 approved, AI Incident Law duplicate merge

AI Incident Law commit fb770231c81ebeb91004a4bbdfd0f8156af25cdb (2026-07-24), CHANGELOG.md and RELEASE_NOTES-v0.3.0.md document the merger of AIEL-2026-039 into AIEL-2026-026. Both were present at v0.2.0. The owner reserves 039 against reuse in scripts/validate-data.mjs.

Run the [offline merge probe](ail-merge.mjs) with the clean AI Incident Law checkout at the G8 revision and its v0.2.0 Git objects. It compares the two historical chains and the surviving chain, then builds a temporary export with three synthetic Tombstones.

Literal
```bash
node reference/reviews/normative-dfe5feb/ail-merge.mjs
```

| Retired 039 record | Proposed 026 successor | Identity evidence in the owner records |
|---|---|---|
| Proceeding | Proceeding | Same docket, court, recorded date and historical source. Each links to the corresponding allegation and determination. |
| Allegation | Allegation | Same reported citation error in the same proceeding. Both determinations decide their respective allegations. |
| Determination | Determination | Same issuing court, historical decision date and recorded disposition. The surviving determination still decides the surviving allegation. |

These are successor links. The narratives, source URLs and some qualifications differ across versions. Preserve the survivor's current qualifications without copying withdrawn assertions or inferring an issuance date from a filing date. The probe compares owner records only and does not establish legal accuracy or hosted behavior.

The earlier 189-record inventory flags exactly the three missing IDs against the current 357 records. Three same-type replacements via Tombstones clear all three failures. Using the current owner baseline and profile, the temporary export with 345 active records and 15 Tombstones passes all eight applicable Level 2 checks with zero record warnings. The probe does not run the owner build or authorize publication.

Sam Rogers approved the three same-type replacement Tombstones on 2026-12-21. Implementation pending. Preserve each original 039 URL as a deprecated Tombstone with its former type, a duplicate-merge explanation and exactly one replaced_by target of the corresponding 026 type. Keep 039 retired in the native dataset. Do not redirect, reactivate the duplicate or alter the surviving matter. Each old ID can then lead a consumer directly to its successor.

During implementation, generate the notices from a reviewed owner retirement plan and preserve the frozen historical inputs. Check all surfaces, prohibit crossed or missing successors, and retain the stale-file cleanup test with a genuinely unused path. The existing test uses the old 039 determination as disposable data. Reconcile candidate counts and fingerprints separately from historical Q3 assertions and replay the federation and consumer checks before delivery.

## Decision 9 approved, EveryAILaw Utah type corrections

EveryAILaw commit eaf7e4db470560a4511728defe5c6dcbfedb0f1f on 2026-09-08 changed three active records from `of:Obligation` to `of:Permission`. The [protocol](../../../PROTOCOL.md#entity-model) permits an unclassified Obligation when the operator has not been verified. Permission adds a specific assertion. The change affects consumers selecting records by type or relying on their previous scope.

Run the [read-only replay](utah-types.mjs) against the sibling EveryAILaw Git history. It uses the correction, its parent 87d1611e4dfb9c477cc579d1443fd121a71bcda0 and the G8 snapshot. It verifies all six before/after file digests and the fields recorded in the owner's design/evidence/source-admission-projection-delta-2026-09-08.json.

Literal
```bash
node reference/reviews/normative-dfe5feb/utah-types.mjs
```

The three affected records share the prefix `https://everyailaw.com/obligation/`.

- `utah-sb149-chatbot-safety-policy-human-oversight.json`
- `utah-sb149-chatbot-safety-policy-record-keeping.json`
- `utah-sb149-chatbot-safety-policy-risk-assessment.json`

All three retain the same identifier, owner key, grounding Term, category and section locator (§58-60-118) across the correction and G8 snapshot. The owner changed the cited bill from SB0149 to HB0452 and narrowed the description and applicability to conditions for seeking an affirmative defense. The correction commit changed only the three corresponding types in the continuity fixture.

| Aggregate inventory | Comparison fixture | Local continuity |
|---|---|---|
| Before correction, 594 | Original 585 IDs | Pass |
| After correction, 594 | Original 585 IDs | Three type-drift failures |
| After correction, 594 | Corrected 585 IDs | Pass |
| G8 snapshot, 753 | Original 585 IDs | Same three failures |
| G8 snapshot, 753 | Current 587 IDs | Pass |

Sam Rogers approved this limited disposition on 2026-12-21. Accept these three transitions as documented pre-v1 corrections to the same records for historical continuity only. Keep their IDs and current baseline, preserve both historical states and cite the correction in the supplementary owner review. Record the type, scope and source changes explicitly. Retain strict automated type-drift detection for other changes. This disposition grants no automatic subtype exception, v1.x compatibility precedent or approval of the legal classification. MR-SOURCE still needs to assess whether Permission and the stated scope are supported.

## Decision 10 approved, exact Tombstone former types

The [local continuity checker](../../../scripts/lib/identifier-continuity.mjs) compares former_type with the exact type of an active baseline record. When the baseline already contains a Tombstone, it checks for disappearance and reactivation. The baseline entry then records only the Tombstone type and state. An incorrect former_type can persist undetected.

Run the [historical type probe](former-types.mjs) with a full, clean EveryAILaw checkout at the G8 revision. It locates the first Tombstone transition at each of 17 companion paths and compares the predecessor at the same ID with the current notice. The comparison combines separate historical revisions in memory. It is not a release baseline.

Literal
```bash
node reference/reviews/normative-dfe5feb/former-types.mjs
```

| Transition | Observed result |
|---|---|
| 53107a3dc2 | Ten deprecated category records had type of:Requirement. The notices say of:Obligation. |
| 7201b3597b | The Rhode Island notification transparency record had type of:Requirement. Its notice says of:Obligation. The separate Term notice correctly preserves of:Term. |
| Remaining five | The Authority and four other Obligation notices preserve their exact types. |

The current owner baseline passes. The 17 historical comparisons produce 11 type-drift failures. Changing only former_type to of:Requirement across the affected aggregates, individual files and companions in a disposable copy clears all 11 and keeps the current baseline green. Of the eight applicable Level 2 checks, only export parity fails. The [layout lookup](../../../scripts/lib/conformance-layout.mjs) cannot map of:Requirement to the obligation directory. EveryAILaw scripts/lib/obligation-first.js also uses a literal type lookup for writing retired paths.

Sam Rogers approved this v1 requirement and the 11 owner corrections on 2026-12-21. Preserve the exact former OF type and use the broader entity family only for locating files. Correct the 11 EveryAILaw notices during implementation. Route Requirement, Restriction, Permission and Reparation through the existing Obligation directory in both writer and checker. Preserve all identifiers, replacement links, retired states, historical packages and baseline entries. The historical type describes how the owner classified a prior record. It makes no claim about its legal accuracy or the type of the successor.

Implementation pending. Add regression cases for subtype routing, incorrect prior types, unknown types and misplaced companions. Require the supplementary historical review to compare exact predecessor types when the ordinary baseline already contains a Tombstone. Keep the existing strict active-to-Tombstone comparison. Rerun owner checks, surface parity and federation before accepting the correction.

## Decision 11 approved, replacement links across baseline states

The [continuity checker](../../../scripts/lib/identifier-continuity.mjs) validates Tombstone replacement targets in the active-to-retired transition. It skips the target check for IDs already retired in the baseline and never visits current IDs outside that baseline. A previously valid link can therefore break on a subsequent release without a continuity failure.

Run the [offline target probe](replacement-targets.mjs) with the G8 Git objects in sibling checkouts. It checks the current target inventory and runs 21 synthetic Level 2 comparisons. Each row keeps the current four-record export fixed and varies the historical state of the same identifier.

Literal
```bash
node reference/reviews/normative-dfe5feb/replacement-targets.mjs
```

| Current replaced_by | Previously active | Previously retired | Outside baseline |
|---|---|---|---|
| Omitted, one active target or two active targets | Pass | Pass | Pass |
| Self-reference | Fail | Pass | Pass |
| Missing target | Fail | Pass | Pass |
| Another Tombstone | Fail | Pass | Pass |
| One active and one missing target | Fail | Pass | Pass |

All 14 links from the 17 EveryAILaw notices resolve to different, non-Tombstone records. This includes the split of the composite EU authority into two targets. AI Incident Law has 12 notices without replacements at the pinned revision. PubLedge has no notices. Decision 8's three new notices remain implementation work.

Sam Rogers approved this v1 requirement on 2026-12-21. At Level 2 and above, check every supplied Tombstone replacement against the current logical inventory once, independently of baseline membership. Reject self, missing and Tombstone targets using OF-CONTINUITY-INVALID-REPLACEMENT. A single invalid target fails the list. Keep replacement optional and support multiple valid successors. Preserve existing active-to-retired former-type checks and reviewed-removal rules. Retain owner review of successor suitability, including valid changes of entity type. A successful lookup cannot establish equivalence or live HTTP behavior.

Implementation pending. Add positive and negative cases for each baseline state, avoid duplicate diagnostics and disclose the stricter validation in v1 migration guidance. Check links again whenever a successor retires.

## Independent surface comparison, R15 and R27

Run the [inventory probe](surfaces.py) with clean sibling checkouts at the G8 revisions. It scans tracked JSON and JSON-LD under the local publication roots without using the invocation or index to select records. It compares top-level OF records and direct array entries with OF types and IDs, checks companion paths and rejects duplicate IDs within a surface.

Literal
```bash
python3 reference/reviews/normative-dfe5feb/surfaces.py
```

The 18 aggregate files contain 1,240 records. All match the individual and companion representations, including 29 Tombstones. No separate deprecated corpus appeared within this scan. It cannot establish completeness of untracked, nested, dynamically served or differently encoded data. Reconcile generator paths, exclusions and deployment evidence on the final candidate.

## Decision 12 approved, R04 and R32

The [earlier decision](../v1-g2-g4-g8-2026-12-09/dispositions.md) approved documentation-only deprecation of violationOf for new authoring. It preserved legacy acceptance and left the effective version open. Compare the following files at v0.6.8 (10810e7), v0.6.9 (5ef9a0f) and the assessment base (2c276cf).

- [PROTOCOL.md](../../../PROTOCOL.md#core-relations) still says the next release candidate. The [deprecation record](../../deprecations.md) still describes a local v0.6.8 draft.
- The [changelog](../../../CHANGELOG.md) mentions deprecation guidance under v0.6.8 without naming this field. Historical entries describe earlier usage.
- The [Obligation schema](../../../schema/obligation.schema.json) retains the iriSet reference at `$defs.BaseObligation.properties.violationOf` without a description. The [v1 notice rule](../../../PROTOCOL.md#deprecation) calls for the changelog, schema description and deprecation record.

The independent scan found no literal violationOf field on any of the 1,240 records. That says nothing about aliases or outside users. The [legacy regression](../../../scripts/test-legacy-directional-boundaries.mjs) preserves acceptance without inferring local target or inverse semantics.

Sam Rogers approved the effective version on 2026-12-21. Implementation pending coordinated v1 candidate preparation. Use v1.0 as the explicit effective version for new-authoring deprecation. During candidate preparation, synchronize the protocol, named changelog entry, schema description and published mirror, and deprecation record. For new Reparations use triggers_on_violation_of pointing to the primary Obligation. Preserve the legacy field, context, IRI, validation behavior and existing data throughout v1.x. Add notice and compatibility checks. No automatic conversion, inferred inverse, warning, rejection or historical release edit. Removal would need a separate v2 decision.

## Remaining scope

All twelve development decisions are approved. The [plan](plan.md) separates local development from the remaining phase 4 candidate work. The [coverage ledger](../g2-g4-86597c5/README.md#review-ledger) still requires candidate-bound evidence, including source and normative review, final inventories and exclusions, historical dispositions, owner execution, release comparison and independent hosted checks where applicable. Keep source adequacy in MR-SOURCE and Level 3 applicability in conditional MR-LEVEL3. This review does not complete MR-NORMATIVE-GAPS for a release.
