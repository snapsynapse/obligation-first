# G2/G4/G8 requirement coverage matrix

Review date: December 9, 2026, America/Denver. Scope: Obligation-First only. Baseline: `f761976` on local main, version 0.6.7; fetched origin/main `091b608`. The baseline was clean and one unpushed commit ahead. The [accepted contract](../../v1-acceptance-contract.md) defines the gates. This is a review of the existing contract, not a v1 conformance award. Release-pinned bytes remain unchanged.

Read [findings](findings.md), [proposed report contract](report-contract.md), and the mechanically extracted [source inventory](inventory.json) together. Inventory entries retain full source hashes and JSON Pointers. Schema constraints are inventoried individually, but their fixture coverage is not thereby established. Uppercase protocol obligations are mapped below; plain-language semantics, supporting decisions, and accepted G2/G4/G8 obligations are also included.

## Evidence notation

- A: executable check plus identified positive and negative evidence for the stated bounded behavior.
- P: partial automation, or no complete requirement-specific positive/negative fixture mapping established. This is a gap, not a pass.
- M: semantic/source or policy review required. Procedure and present outcome appear in the manual-review table.
- D: contradictory or superseded normative wording requiring reconciliation before freeze.
- O: optional behavior, external follow-up, or a separate accepted gate; no completion claimed here.

`npm test` passed during this review, including the tests imported by `test-hardening-regressions.mjs`. It did not run a fresh three-owner federation, hosted byte audit, browser acceptance, or GuideCheck evaluation. Tests of temporary synthetic repositories do not commit to this repository. The [validation log](validation.txt) preserves output, including two unresolved external example anchors. Review counterexamples are in [probe.mjs](probe.mjs) and [probe-results.json](probe-results.json); their acceptance means a boundary or gap was observed, not that a new test has been installed.

## Protocol and accepted-gate requirements

Line references refer to unchanged baseline `PROTOCOL.md`. `K` denotes `scripts/lib/adopter-kit.mjs`; `H` denotes `scripts/test-hardening-regressions.mjs`. Paths below are repository-relative.

| ID | Requirement and source | Actual check | Positive / negative evidence | State and remaining work |
|---|---|---|---|---|
| R01 | Unknown operator must not become Requirement, line 65 | Schema permits `of:Obligation` separately from the quartet; migration logic preserves explicit classification | `scripts/test-v0.6-migration.mjs`; ambiguous-input fixture leaves judgment-dependent fields unchanged; semantic federation tests preserve explicit unknown lifecycle states, not operator source truth | P/M: MR1 must compare asserted operator to retained source; type validity cannot detect unsupported classification |
| R02 | Category is not a concrete duty; classification uses `isCategorizedBy`, lines 69-90, 104 | K domain checks and `CATEGORY_EXACT_MATCH` | `tests/fixtures/graph-rule-mutations.mjs` paired category/domain controls | A/M: structural distinction covered; legal categorization remains MR1 |
| R03 | Relation domains/ranges and inverse consistency, core-relations table | K `fieldDomains`, `localRefs`, four inverse diagnostics | Graph mutations; lifecycle and semantic federation regressions | P: exact rule inventory below; not all context predicates are graph-validated; F02/F07 |
| R04 | `violationOf` may be asserted from either side; both directions consistent, line 114 | Context declares predicate; fingerprint retains edges; no corresponding K range/inverse check | Probe accepts dangling and Term-valued `violationOf`; Reparation trigger dangling negative correctly fails | D/P: F02, define direction and consistency then cover valid one-sided/both-sided plus wrong type, missing target, disagreement |
| R05 | No inferred child defeats from supersession; explicit edges required, line 164 | K checks explicit relations; entity-agreement handles lifecycle/relation distinctions | `scripts/test-lifecycle-relations.mjs` positive replacements and invalid stage/kind/self-target cases | P/M: no child-expansion inference is performed by K; source necessity of edges is MR1; add explicit no-inference assertion for claimed inference behavior |
| R06 | On enactment SHOULD migrate wouldSupersede; historical relation MAY remain, line 166 | K `WOULD_SUPERSEDE_LIFECYCLE`; entity agreement stage checks | Graph mutation and `test-lifecycle-relations.mjs` proposed/enacted cases | D: K rejects enacted `wouldSupersede`; historical retention permission needs explicit archival scope, F08 |
| R07 | Authority has organization; omit unsupported basis/jurisdiction, lines 172-190 | Authority/common schemas and local basis target typing | Baseline authority examples; graph domain/range pairs; no exhaustive basis-shape mutation mapping established | P/M: self-fragment probe passes despite line 190 rejection claim, F12; source support/omission is MR1; generic URI shape is not proof of authority |
| R08 | Exact `Term.text`, editorial `summary`, provenance and explicit extension namespace, line 192 | Term requires text or summary; JSON-LD protects core remaps | `test-jsonld-roundtrip.mjs` extension positive, remap/remote negatives; probe unmapped extension accepted | P/M: exact text MR1; promised namespace warning absent, F04 |
| R09 | Canonical context/schema/landing routes 200 and appropriate MIME; CI claim, lines 198-206 | `probe-public-endpoints.mjs` HEAD status only; `verify-hosted-artifacts.mjs` checks bytes/MIME for its inventory | Hosted-verifier synthetic good/digest/network/MIME/redirect negatives in `test-hosted-artifact-verifier.mjs` | P/O: probe inventory omits namespace/schema directory pages and MIME; post-deploy job only main pushes; G3 execution remains separate, F09 |
| R10 | Published IDs including Tombstones SHOULD resolve, lines 210-212 | Anchor reporting can resolve supplied records; no general live dereference in local suite | Local target positives and unresolved example targets; hosted verifier tests named artifacts | P/O: local graph existence is not HTTP resolution; G3/G7 must record route inventory and observations |
| R11 | Upstream class IRIs MAY resolve, lines 214-223 | JSON-LD local loader requires no upstream class fetch | JSON-LD tests use local canonical context | O: do not make arbitrary upstream dereferencing a new gate; w3id failure-injection evidence belongs to G3 |
| R12 | Adopter-local permanent IDs; external identifiers are crosswalks, lines 227-235 | Schemas accept URI IDs; continuity baseline tracks exact IDs/types/retirements | `test-identifier-continuity.mjs` valid Tombstone/retirement, missing ID/type/reactivation negatives; adopter-local probe passes | D/P: contradicts Level 1, F01; external-standard-as-ID prohibition needs explicit supported namespace rule/manual check |
| R13 | Namespace reorganizations MUST preserve old ID with 301, line 231 | Continuity checks support Tombstones and reviewed retirement without testing redirects | Same continuity fixtures | D/P: F06, distinguish immutable record identity, relocation of representation, retirement, and live redirect policy; MR3 |
| R14 | Term SHOULD carry source standard crosswalk when available, line 250 | URI format where declared; no source-availability oracle | Examples and schema checks; no universal applicability pair established | M: MR2, record availability and explicit absence reason |
| R15 | Level 2 naming profile describes each minted type, lines 258-264, 300 | Naming-profile schema checks declared entities; fingerprint records entity inventory | `validate-naming-profile.mjs` worked profiles and manifests; semantic fingerprint mutations | P: declaration alone does not prove complete minted-type coverage; G7 needs owner export/profile pairs |
| R16 | Well-known HTTPS profile location, MIME, canonical context, schema, lines 268-274 | Worked profile schema validation; local path/sidecar conventions | Worked profile positive; H covers related contract regressions, not exhaustive owner hosting | P/O: no fresh owner live MIME/location check; G7/G3 |
| R17 | Descriptive regex MUST match actual IDs incl. suffix; URI template, line 276 | `checkEntityPatterns` validates anchors, namespace prefix and one sample template expansion | Worked profiles pass; complete actual-record rejection fixtures not established in this OF CLI | P: F05, validate all actual surfaces against per-type regex/template declarations; sample-slug success is insufficient |
| R18 | Profile range and v0.6 semantic floor, lines 304-315 | `check-adopter-of-version.mjs`, `lib/version-range.mjs` | H version-range assertions and `test-v0.6-migration.mjs` | P: parser/range checks covered; range alone cannot prove vocabulary floor or future v1 compatibility; G7 |
| R19 | Sidecar SHOULD exist; required fields; hash/bytes MUST match; optional repository/date, lines 319-338 | `validate-naming-profile.mjs` requires all worked sidecars, checks hash/length | Worked sidecars positive; exhaustive sidecar-field mutation matrix not established | P: distinguish optional publication from required fields when published; actual served bytes remain G7 |
| R20 | Well-known discovery SHOULD be linked in agents/llms and MUST NOT execute script, line 342 | Static discovery files; repository contract checks selected endpoint inventories | H scope-discovery missing-link/capability mutations | P/M: those mutations are scope discovery, not complete naming-profile discovery; inspect raw files per owner under MR3 |
| R21 | Typed legal competence; geographic/institutional distinction; omit unsupported, line 351 | Jurisdiction/common schemas; scope contract inventories and continuity | `test-scope-contract.mjs` valid exact identities and recognition/coverage/continuity negatives | A/M: exact declared scope contract covered; legal competence/source support MR1 |
| R22 | Crosswalk matrix rows MUST/SHOULD/MAY conditional on jurisdiction, lines 355-377 | Schemas constrain some supplied values; no universal conditional completeness evaluator | Optional crosswalk examples; probe Term without section passes | D/P/M: F03, distinguish recommended baseline from profile obligations and Level 3; MR2 |
| R23 | Defeat explicit authority, optional closure, no mutual defeat, cross-Instrument allowance, explicit inferred output, lines 381-389 | K combined defeats/rebuts/undercuts acyclicity and Term targets; no inference engine | Graph cycle pair; semantic fixture cross-Term edges; no evaluation of legal precedence | P/M: MR4 reviews scope of asserted semantics; do not claim closure materialization/executable reasoning |
| R24 | rebuts/undercuts entail defeats; common rules apply, line 399 | K traverses all three together for cycles; JSON-LD terms declared | Mixed-edge cycle fixtures and JSON-LD round trips | P/M: joint cycle handling is not RDF subproperty inference; MR4 and G5 |
| R25 | ExecutableEncoding kind/URI, single or nonempty array, line 410 | ExecutableEncoding schema referenced by Term/Obligation | Compiled referenced schema; no complete focused encoding fixture mapping established | P: bounded shape automation; full per-keyword pairs not mapped; no execution/pinning claim from URI validity |
| R26 | Level 1 canonical `of:` IDs/types and new canonical context, lines 418-420 | K requires canonical context and recognized compact OF type; IDs are URI strings | H rejects bare context, accepts canonical plus extension; probe local ID passes | D: F01, align IDs with federation; distinguish compact type validation from general expanded JSON-LD type support |
| R27 | Level 2 every published record, graphs, all surfaces, profile, source identity, lines 424-426 | K plus export parity, continuity, naming, federation tools; single-record CLI is narrower | Writer stale-file control, graph mutations, continuity tests, aggregate CLI rejection tests | P: no single Level 2 award runner binds all inputs/surfaces/revisions; report-contract.md; F05/F10 |
| R28 | Level 3 every applicable declared crosswalk and standard identifier round trip, lines 430-432 | JSON-LD round trip is structural, not external legal identifier equivalence/availability | JSON-LD term mapping controls do not prove Level 3 | M/P: MR2; no Level 3 award established |
| R29 | Version changes, notices, deterministic migrations before v1, lines 438-455 | Current range, release metadata, migration fixtures | H, `test-version-sync.mjs`, `test-release-metadata.mjs`, migration fixture | P/M: MR5 must classify semantic and conformance breaks, not schema-only diffs |
| R30 | External-adopter comment window, changelog and migration notes, lines 459-463 | Author-owned release/governance procedure; no automatic external-adopter determination | No current review proves notice-window satisfaction | M: MR5 must distinguish governance notice from deferred external-adoption prerequisite; preserve existing governance until explicitly reconciled |
| R31 | No v1.x breaks; v2 only; 12-month parallel maintenance, lines 467-471 | Accepted contract G8 supersedes duration; no general semantic compatibility detector | Historical-byte preservation/version tests; no duration-removal check | D: F11, remove duration from new release text and discovery; retain history |
| R32 | Deprecation only removed at v2; announce in changelog/schema/deprecations, line 475 | Release/manual checks; continuity detects some removed IDs | Continuity negatives; no exhaustive vocabulary-removal policy gate | P/M: MR5; absence of deprecations.md is not failure before first deprecation |
| R33 | G2 report version, spec/verifier revisions, source dirty states, inputs, results, limitations | Adopter CLI prints version/short commit/dirty; consumer report is structured for bounded journeys | `test-consumer-report.mjs` report-path/identity/incomplete/error controls | P: F10, proposed full contract remains unimplemented |
| R34 | G4 all automatically claimed requirements have coverage; manual gaps explicit; no SHACL claim | This matrix, source inventory and existing tests | 28/28 graph pairs; JSON-LD bounded negatives; schema fixture inventory incomplete | P: review identifies gaps, does not close them; no SHACL dependency introduced |
| R35 | G8 immutable releases, corrections/deprecations, no support duration/cadence/uptime | Package/hosted verifier hashes and version-sync historical immutability tests | Release metadata and hosted-verifier positive/negative tests | P/M: hashes bind bytes, not all historical content or future conduct; F11 and MR5 |

## Schema inventory and fixture limits

All fourteen documents compile through the existing validators. Eleven record types map to K; Obligation's five operator branches share one schema. The common and encoding definitions are referenced by records; naming profiles use their own validator. Every constraint location and value is retained in inventory.json. No claim of one positive/negative pair per keyword, field, branch, conditional, or reference is made. Before an automated requirement is marked covered, attach its exact fixture/case and expected diagnostic or record an explicit gap/manual decision. Generated constraint counts are inventory counts, not test-coverage percentages.

| ID | Schema | Root required fields / branches | Current fixture evidence | Remaining obligation |
|---|---|---|---|---|
| S-allegation | allegation.schema.json | @type, @id, text | Worked proceeding examples; graph/semantic tests | Per-constraint positive/negative mapping; asserted allegations vs findings MR1 |
| S-authority | authority.schema.json | @type, @id, organization | Examples and graph authority-reference cases | Per-constraint mapping; evidence truth MR1 |
| S-common | common.schema.json | Shared IRI/set, basis, jurisdiction, actor, remedy, lifecycle definitions | Referenced by record tests, scope/semantic/hardening cases | Map each shared definition and branch independently; do not multiply coverage from reuse |
| S-determination | determination.schema.json | @type, @id, issuedBy, decides, disposition; two allOf conditions | Issuance/adjudicative graph pairs and H | Map enum/conditional branches; factual authority MR1 |
| S-executable-encoding | executable-encoding.schema.json | kind, uri | Compiled referenced schema; focused pairs not established | Map kinds, singleton/array negatives; artifact execution is out of shape scope |
| S-instrument | instrument.schema.json | @type, @id, title | Worked examples; lifecycle/causal cases | Per-constraint mapping; status truth MR1 |
| S-jurisdiction | jurisdiction.schema.json | @type, @id, name; territorial or institutional | Scope fixtures, shared jurisdiction cases | Per-constraint mapping; competence truth MR1 |
| S-naming-profile | naming-profile.schema.json | @context, @type, profileVersion, appliesTo, adopter, entities | Worked naming profiles and sidecars | Actual-record/profile pairs, missing type and range boundary controls, F05 |
| S-obligation-category | obligation-category.schema.json | @type, @id, title | Category graph pair and examples | Per-constraint mapping; scheme/alignment MR1/MR2 |
| S-obligation | obligation.schema.json | @type, @id, title; oneOf five operators; grounding anyOf; Reparation trigger | Migration, graph and semantic tests; probe baseline and dangling trigger | Exhaustive branch/keyword pairs; violationOf F02; source operator MR1 |
| S-party | party.schema.json | @type, @id, name | Examples and actor-role graph tests | Per-constraint mapping; participant/source truth MR1 |
| S-proceeding | proceeding.schema.json | @type, @id, title; heardBy or legacy issuedBy | Migration and proceeding-scope tests | Clearly bound legacy allowance, F07; per-constraint mapping |
| S-term | term.schema.json | @type, @id, parent_instrument; text or summary; scalar or type array | Examples, H type-array case; probe section omission | Per-constraint mapping; Level 3 section applicability F03; quote fidelity MR1 |
| S-tombstone | tombstone.schema.json | @type, @id, deprecated=true, former_type | Continuity and JSON-LD Tombstone fixtures | Per-constraint mapping; redirect/retirement policy F06 |

## Graph diagnostic inventory

`test-graph-rule-mutations.mjs` compares the declared code inventory to fixture codes exactly and requires every invalid pair to emit exactly its expected code. It exercises the detailed shared function plus example and adopter wrappers. Its fake schema functions deliberately return true, so this test provides no independent schema coverage. Baseline run: 28/28. Machine-readable code names and fixture inventories are in inventory.json.

| Requirement family | Diagnostic suffixes (OF-GRAPH unless OF-TIME) | Fixture/test | Bound |
|---|---|---|---|
| Identity | MISSING-ID, DUPLICATE-ID | graph-rule-mutations paired cases | Current input set, not historical identity or live redirects |
| References/domain | MISSING-LOCAL-REFERENCE, WRONG-REFERENCE-TYPE, INVALID-FIELD-DOMAIN | Same | Fields explicitly enumerated by K, not every context predicate |
| Inverses | HAS-TERM-INVERSE, CREATES-INVERSE, RECOGNIZES-INVERSE, IMPOSES-INVERSE | Same | Forward assertion requires matching reverse; reverse-only records are accepted by probe |
| Grounding/classification | SELF-TRIGGER, CATEGORY-EXACT-MATCH, DUPLICATE-RELATION-ALIAS | Same | Structural consistency, not evidence truth or violationOf consistency |
| Determination | ISSUED-DETERMINATION-DECIDES, ISSUED-DETERMINATION-TARGET, ADJUDICATIVE-DETERMINATION-DECIDES, PROCEEDING-DETERMINATION-SCOPE, VACATED-DETERMINATION-RELATION | Same | Joins and state rules over supplied records |
| Lifecycle/enforcement | WOULD-SUPERSEDE-LIFECYCLE, FUTURE-ENFORCEMENT, VOLUNTARY-ENFORCEMENT-BASIS, INACTIVE-ENFORCEMENT, FUTURE-OPERATIVE, CONSTRAINED-ENFORCEMENT-EVIDENCE | Same | Explicit recorded states; not legal currentness |
| Defeasibility | DEFEASIBILITY-CYCLE | Same | Cycle detection across three predicates; not conflict inference or logic execution |
| Causal dates | OF-TIME-FUTURE-EVIDENCE, OF-TIME-DECISION-BEFORE-FILING, OF-TIME-VACATES-BEFORE-DECISION, OF-TIME-SUNSET-OPERATIVE | Same plus test-causal-dates.mjs | Exact dates and explicit causal links; future-evidence default uses execution UTC date, which must be bound in a reproducible report |

## Supporting checks and emitted surfaces

| Surface or property | Existing entry point / positive and negative evidence | What remains |
|---|---|---|
| JSON-LD mapping/extension fidelity | validate-jsonld-roundtrip.mjs; test-jsonld-roundtrip.mjs exact IRIs, extension/Tombstone positives, remap and remote-context negatives | Five declared JSON-LD diagnostic codes are not all covered by independent paired code-specific mutations; unknown @vocab keys pass; F04 |
| Aggregate/per-record/companion equality | K validateAdopterExport; test-adopter-kit-writers.mjs valid export and stale flat-file negative | Require all intended owner surfaces, deprecated files and Tombstones in actual run inventory; shape CLI rejects aggregate root with corrective hint |
| Deprecated identity/retirement | check-identifier-continuity.mjs, test-identifier-continuity.mjs | Pin baseline and reviewed retirements; no HTTP 301 proof; F06 |
| Exact edges and nested semantics | check-adopter-fingerprint.mjs; test-semantic-federation.mjs, test-relation-coverage.mjs, test-nested-fingerprint.mjs | Fingerprint detects change, not correctness; relation coverage is not graph-validator coverage |
| Cross-owner entity agreement | check-entity-agreement.mjs; semantic/lifecycle tests include explicit unknown and required-pair negatives | G7 actual final-candidate run on exact owner commits; preserved unknowns do not establish legal agreement |
| Scope identity and coverage | check-scope-contract.mjs, check-scope-inventories.mjs; test-scope-contract.mjs | Explicit owner recognition/coverage inventories; not geographic applicability inference |
| Qualified time | check-qualified-time-adopter.mjs; test-qualified-time.mjs | Separate fixture contract; second-adopter admission threshold for shared extension remains unchanged |
| Source/projection admission | check-adopter-admission.mjs, check-projection-freshness.mjs; admission/semantic tests | Existing source-owner controls and retained legacy debt; no new source acceptance here |
| Consumer answers | check-consumer-traversals.mjs; test-consumer-traversal.mjs, test-consumer-report.mjs | Bounded journeys only; consumer report cannot stand in for whole conformance report |
| Release/discovery/mirrors | validate-repo-contracts.mjs, validate-published-artifacts.mjs, validate-hashes.mjs; H/version/release metadata/hosted regressions | Keep current hashes unchanged; later candidate must reconcile successor wording across all surfaces |
| Onboarding, guide, external semantic alignment, endpoint/site acceptance | G1, G6, G5, G3 respectively | Separate tranches; no fresh acceptance inferred from this local suite |

## Explicit manual reviews

These are reproducible review assignments, not completed source-owner judgments. Their outstanding outcome blocks a completeness claim when applicable. No person or external reviewer is silently assigned work.

| ID | Procedure and retained evidence required | Current outcome |
|---|---|---|
| MR1 | For every selected input with a legal/semantic claim, record source revision/hash and locator, compare quote vs summary, issuer/role/basis/jurisdiction, operator, grounding, lifecycle/operation/enforcement, actor and anchor meaning; record supported/unknown/conflicted plus rationale. Preserve human dates and owner admission limits. | NOT RUN for new datasets. Structural baseline reviewed; no source/legal attestation. Owning adopter must perform or explicitly scope this review. |
| MR2 | For every claimed Level 3 entity, enumerate profile-declared crosswalks, source jurisdiction availability and applicability; record value or reason absent; demonstrate at least one standard identifier round trip with source evidence and exact procedure. | NOT RUN. Conditional matrix/profile conflict F03 remains unresolved; Level 3 not awarded. |
| MR3 | For each owner, inventory static discovery and actual published routes including deprecated/Tombstone IDs, raw response status/MIME, exact profile/sidecar bytes, and applicable old-to-new 301 Location. Keep local existence, hosting and byte identity distinct. | NOT RUN; G3/G7 owning tranches. Retirement/redirect wording F06 identified. |
| MR4 | Pin normative semantic sources and compare claimed deontic/defeasibility meanings, direction, closure and entailment to exact sections; provide worked cases and document unsupported reasoning. | Local contradiction review completed; external alignment NOT RUN and belongs to G5. No LegalRuleML equivalence confirmed. |
| MR5 | Compare final candidate to frozen predecessor requirements, schemas, contexts, validator behavior and identifiers; classify each change, review migration/boundary fixtures, deprecations and notices, remove superseded promises from new text and discovery, hash-check historical release directories. | Review identified F01-F12; final candidate NOT PREPARED. G8 acceptance pending. |

## Disposition

G2, G4 and G8 remain pending. This review supplies the coverage inventory, counterexamples, manual-review assignments and proposed report contract. It does not implement missing checks or approve changes to normative text. The temporary handoff still contains unprocessed G1/G3/G5/G6/G7 and release work and remains in place.

## Reproducing this review evidence

Run from the repository root at the recorded source revision with the recorded public dependencies. These review helpers emit JSON to stdout and do not alter inputs. The full suite uses temporary fixtures; its version-sync messages describe those fixtures, not edits to current release files. A new invocation must retain its own Git state and date context. The inventory captures current bytes and is not itself a coverage evaluator.

Literal
```bash
npm test
node reference/reviews/v1-g2-g4-g8-2026-12-09/probe.mjs
node reference/reviews/v1-g2-g4-g8-2026-12-09/inventory.mjs
```

Final source/constraint/link/whitespace checks and evidence hashes are in [verification.json](verification.json). The inventory contains 208 source hashes, 45 uppercase normative occurrences, 683 schema constraint locations, 28 paired graph cases and 49 current release-pinned artifact hashes. All schema constraint rows retain a pending per-constraint fixture mapping rather than a fabricated coverage percentage.
