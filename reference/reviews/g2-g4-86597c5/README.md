# G2 and G4 assessment at 86597c5

Scope is Obligation-First version 0.6.9, clean source 86597c59484d6e547bf072ec967ba34e85a38c63. Assessment only. No v1 candidate, adopter compliance finding, source acceptance or legal attestation. All source line references below use this commit.

The ledger below describes the baseline. See [local implementation](#local-implementation) for subsequent changes.

## What the report measures

The [December 14 run](../v1-local-2026-12-14/coverage.json) was deliberately blocked on MR-SOURCE and MR-NORMATIVE-GAPS at 0.6.8. Its 17 distinct requirement IDs include pending and inapplicable outcomes. The other nine inventory entries are MR-LEVEL3 and G1 through G8. Neither fraction measures pass rate. See [counting logic](../../../scripts/lib/conformance-report.mjs#L274) and [profile requirements](../../contracts/conformance-requirements-v1.json).

The [fixture registry](../../contracts/conformance-fixtures-v1.json) has 28 graph pairs and nine export variants. The latter list is reused for eight different checks. [export-level3-missing](../../contracts/conformance-fixtures-v1.json#L74) expects CF-INVENTORY for a missing Level 3 review. No variant targets a Level 2 export inventory mismatch or expects CF-PROFILE. The [separate invocation tests](../../../scripts/test-conformance.mjs#L58) exercise missing inputs, invalid profiles and stale sidecars. Report-level fixture results belong to RUN-FIXTURE-COVERAGE. A green fixture list cannot be read as provision-level negative coverage.

The [December 9 inventory](../v1-g2-g4-g8-2026-12-09/inventory.json) lists 683 constraint locations across 14 schemas. Since f761976 only the obligation description and JSON-LD version comment changed under schema/. The constraint inventory remains useful. Its protocol mapping is tied to old line numbers. Do not rerun that extractor as a current mapping. No exhaustive assertion-by-assertion fixture equivalence is established here.

## Review ledger

Rows follow the [original matrix](../v1-g2-g4-g8-2026-12-09/matrix.md). Line numbers refer to [PROTOCOL.md](../../../PROTOCOL.md). CF names refer to checks in [the invocation](../../../scripts/lib/conformance.mjs#L155). A check covers only the behavior named. For every manual item retain the inputs, digest, procedure, outcome, rationale, reviewer and authority per [review instructions](../v1-local-2026-12-14/coverage.md#recording-a-decision). An unsupported operation earns no automatic credit.

| Row | Source | Machine evidence | Remaining boundary or disposition |
|---|---|---|---|
|R01|65|CF-SHAPE accepts unclassified Obligation|MR-SOURCE compare operator to source and preserve unknowns.|
|R02|69|CF-GRAPH category exact-match and domain pairs|MR-SOURCE confirm category versus actual duty.|
|R03|121|CF-GRAPH four directional inverse pairs, field and target checks|MR-NORMATIVE-GAPS compare supplied edges against table. Parent-only links remain valid.|
|R04|114|CF-JSONLD mapping only for legacy violationOf|No inverse inference. Review new authoring against deprecation notice.|
|R05|176|CF-GRAPH checks asserted edges|Unsupported inference. Inspect child defeats separately from replacement.|
|R06|178|CF-GRAPH wouldSupersede lifecycle pair|Review enactment, historical scope and delayed effect separately.|
|R07|188|CF-SHAPE export-shape removes organization. CF-GRAPH checks targets|MR-SOURCE substantiate basis and jurisdiction or omit.|
|R08|186|CF-SHAPE and CF-JSONLD, export-warning|Compare text to cited passage and summaries to scope. Preserve warning status.|
|R09|214|G3 endpoint probe outside local CF checks|Bind status, MIME and bytes to final routes and deployment independently.|
|R10|224|CF-IDENTIFIER-CONTINUITY local only|Test published IDs and Tombstones over HTTP and document exceptions.|
|R11|230|RUN-OFFLINE and CF-JSONLD remote-context rejection|Repeat denied fetch control. Upstream resolution optional.|
|R12|241|CF-RECORD-NAMING and CF-IDENTIFIER-CONTINUITY|Verify owner control and historical permanence against real baselines.|
|R13|248|CF-IDENTIFIER-CONTINUITY distinguishes removals|Observe old URL, 301 and same-record destination for claimed relocations.|
|R14|271|CF-LEVEL3 checks supplied applicability|MR-LEVEL3 check source identifier availability when claimed. Otherwise review recommendation.|
|R15|279|CF-INVENTORY and CF-RECORD-NAMING check declared surfaces|Compare producer output list to declared scope independently.|
|R16|289|CF-PROFILE validates supplied profile|Review hosted path, HTTPS and media type. See path probe.|
|R17|297|CF-RECORD-NAMING matches actual ID and suffix|Check template expansion against real owner patterns.|
|R18|323|CF-PROFILE parses range and checks current version|Correction proposed. A range may include versions unable to represent emitted vocabulary.|
|R19|338|CF-PROFILE checks supplied sidecar identity, size and digest|Correction proposed for noncanonical path. Check live bytes separately. Absence requires rationale.|
|R20|361|No universal discovery check|Inspect static links and verify discovery needs no script.|
|R21|365|CF-SHAPE and CF-GRAPH constrain typed references|MR-SOURCE distinguish institutional scope from geography.|
|R22|374|CF-LEVEL3 declared fields only|MR-LEVEL3 compare applicability to issuer practice. Matrix recommendations impose no extra fields.|
|R23|404|CF-GRAPH mixed defeat cycle pair|Review direction and explicit assertions. Computing closure optional.|
|R24|412|CF-GRAPH checks combined edges|Review rebuts and undercuts semantics against G5. No general entailment engine.|
|R25|422|CF-SHAPE checks kind, URI and nonempty array|Review locator and engine correspondence without executing rules.|
|R26|437|CF-JSONLD and CF-RECORD-NAMING within higher levels|No standalone Level 1 award. Review permanent local IDs and legacy context dates.|
|R27|443|CF-INVENTORY, CF-SHAPE, CF-GRAPH, CF-EXPORT-PARITY, CF-IDENTIFIER-CONTINUITY|Graph uses flat and deprecated entries with parity elsewhere. G7 must independently enumerate exports and exclusions.|
|R28|449|CF-LEVEL3 and CF-JSONLD verify supplied data|MR-LEVEL3 review each declared crosswalk and real identifier round trip. A synthetic exemption is insufficient.|
|R29|457|G8 release and migration tests|Compare predecessor outcomes, classify changes and demonstrate required migrations.|
|R30|474|G8 governance review|Check external adoption trigger, comment window, changelog and migration notes.|
|R31|486|G8 stability review|Classify semantic, identifier and conformance changes. Preserve v2 boundary.|
|R32|496|G8 deprecation review|Compare notices, schema annotations and retained legacy values.|
|R33|G2|RUN-SNAPSHOT, RUN-SOURCE-IDENTITY, RUN-DEPENDENCIES, RUN-COMPONENTS|Bind actual source and private evidence, check exclusions and reproduce report. Optional components confer no omitted credit.|
|R34|G4|RUN-FIXTURE-COVERAGE and MR-NORMATIVE-GAPS|Map claimed behavior to both outcomes or a manual procedure. No SHACL claim.|
|R35|G8|Release hashes and history comparison|Preserve documented historical tag differences, compare final bytes and check service promises.|

## Reproduction and limits

Run this historical probe from clean commit `2dca165` (assessment files plus the unchanged 86597c5 implementation) with the locked dependencies installed. The [probe](probe.py) uses only the setup portion of the existing synthetic fixture, with the validator unchanged. Python 3.15.3 and Node 26.15.1. It creates and removes temporary data. No owner inputs or network calls.
Literal
```bash
python3 reference/reviews/g2-g4-86597c5/probe.py
```
The [observations](observed.txt) follow CONFORMANCE_CHECKS order. Each invocation has a live Authority, retired Tombstone and deprecated Authority. The control uses the canonical sidecar path and a 0.6 floor. The floor case changes both range declarations to admit 0.5. The excluded control raises both floors above 0.6.9. The path case changes both sidecar locators while preserving the adopter origin. Only the excluded control fails. This probes local validation, with no hosted request or final report award.

## Work estimate and sequencing

Engineering estimate for one contributor, excluding owner response time and publication.

- R18. One to two days for evidence-backed vocabulary detection, range boundaries, legacy controls and diagnostics. Avoid treating every old projection as a v0.6 projection. Include fixtures for lower, missing, compatible and intentionally narrower bounds.
- R16/R19. Half a day for canonical supplied sidecar paths and matching negative and positive cases, including existing test fixture updates. Keep local filenames arbitrary and optional sidecars optional.
- R33/R34. One to two days to map the separate invocation suite into report evidence or document the distinction, add targeted negative cases and verify coverage. Preserve older report replay. A new format or compatibility change needs its own review.
- Remaining manual work depends on owner inventory size. First reconcile the separate source and normative reviews against the selected inputs. For v1 bind G1 onboarding, G2 report, G3 routes and offline behavior, G4 coverage, G5 exchange and alignment, G6 guide, G7 owner results and G8 stability to final source. Recreate the report after input changes. No automatic human approval.

## Steward decisions approved for v1

- [x] Reject a profile range that admits pre-0.6 versions when the export demonstrably uses v0.6-only vocabulary. ✅ 2026-12-21
- [x] Require supplied profile sidecars to declare the protocol’s canonical well-known path. ✅ 2026-12-21
- [x] Include dedicated inventory and profile rejection fixtures in the versioned report alongside the separate invocation tests. ✅ 2026-12-21

Sam approved three additional report cases. Retain the existing missing Level 3 review case and the standalone tests.

| New case | Required rejection | Isolation control |
|---|---|---|
| Level 2 export inventory mismatch | CF-INVENTORY | Restore the declared inventory to match the emitted files. |
| Profile admits pre-0.6 versions while emitting a Tombstone | CF-PROFILE for the vocabulary floor | Keep the running version inside the range and the sidecar consistent. Narrow the range to exclude unsupported versions. |
| Supplied sidecar points to a noncanonical profile path | CF-PROFILE for the published path | Keep the URL and path mutually consistent and the profile digest valid. Restore both locators to the canonical path. |

Each repair must clear the targeted failure. Preserve legitimate legacy exports, narrower compatible ranges, arbitrary local filenames and optional sidecars. Hosted verification remains separate.

## Local implementation

Local commits 7aae8d5 (R18), 22b8e5c (R16/R19) and 18fe61c (R33/R34) implement the decisions above. See the [invocation rules](../../conformance-invocation.md) and [report diagnostics](../../contracts/conformance-report-v1.md). These stricter checks target v1 preparation. Before release, assess existing adopters and document any conformance break and migration under the versioning policy. No patch release is implied.

The suite at 18fe61c passed 72 invocation cases plus CLI checks, the 84-row synthetic development proof and 62 report controls. All three rejection cases produced only the intended errors and the repaired copies passed. Both the old and new registries validated. Removing just the new cases and their bindings reproduced the previous inventory content. The original 65 fixture definitions remain intact. No historical owner bundle was rerun.

| Input | SHA-256 |
|---|---|
| conformance-requirements-v1.json | `2a1b7dbbee85926135d8780e5922b5c31cbd7082493187d82ceef4d2f97f2723` |
| conformance-fixtures-v1.json | `81dd59b53a764a1f29d1c80525190c014194cf6b78f430ff1ceaf0627743cb8f` |

At clean 18fe61c the [integrated guide replay](../v1-local-2026-12-14/g6/README.md#v069-integration) passed with the pinned verifier, file comparisons and static import checks. The [exchange replay](../../legalruleml-exchange/README.md) used the five pinned schemas. Only the recorded Node version changed from 26.15.0 to 26.15.1. Neither check substitutes for final candidate evidence.

For the final report, bind MR-SOURCE to the owners' cited passages and qualifications. Bind MR-NORMATIVE-GAPS to the final specification, independent owner inventories, exclusions, historical IDs and hosted observations. Include MR-LEVEL3 when claiming that level. Run all three owner candidates and G1 through G8 on the selected source. The local synthetic checks grant no conformance level.
