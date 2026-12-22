# Normative decisions, local implementation and verification

Development replay evaluated as of 2026-12-22. This record covers phases 1–3 of the [approved development scope](plan.md). It preserves the earlier [decision evidence](README.md) and does not award a conformance level.

## Tested inputs

| Repository | Clean tested revision | Comparison base |
|---|---|---|
| Obligation-First | 23bc0e0b290a2315318d8b29bd01ef23d2644a54 | 86597c59484d6e547bf072ec967ba34e85a38c63 |
| EveryAILaw | c81a3b62ff619077700f13fa92dd7d24b1958212 | c7b399f5b0038788d79635c14617e56de1637f36 |
| PubLedge | e07a0713937e00da7b6ac7b1866424fd37f4467f | 8c1eba887aa2caaeb6546beff41ded17846a9b66 |
| AI Incident Law | ab9e81a184167f477ac93bb6d87d184563aeedb1 | fbafb38c0699d19dafaaec1f7c62dc0987a8264d |

The checker revision precedes this evidence commit. Use Node 26.15.1 and npm 11.21.3 or record the differences. Use sibling checkouts with full Git history and locked dependencies. Point OBLIGATION_FIRST_DIR and OF_SCHEMA_DIR at the checker and its schema directory. Set CHECK_OF_REQUIRED to 1 and SOURCE_ADMISSION_BASE to the corresponding owner comparison commit for each owner run. Do not reuse a single owner's base across the federation.

## Outcomes and migration guidance

- **1 and 2, e8778ca.** Provide a template for each minting type. A Tombstone may omit the template. Explicitly declare each crosswalk list, using an empty list only after confirming no commitments. Existing owners needed no changes. Test missing declarations and their repairs in the [report suite](../../../scripts/test-conformance-report.mjs).
- **5, cfab1a4.** Keep one reference per named engine per Term or Obligation. Select the intended artifact when several versions are present. Review distinct engines sharing other using the [manual procedure](../../conformance-invocation.md#mr-normative-gaps-procedure). The rule runs in composed Level 2/3 validation. The released guide pins the standalone graph validator, which remains unchanged. Reconcile the standalone entry points and guide pins during packaging.
- **10, a081a1e and EveryAILaw.** Preserve exact former types while routing Obligation subtypes to the existing obligation directory. Eleven notices changed from of:Obligation to of:Requirement across 33 copies. Only the former-type counts changed in the owner fingerprint. Keep all URLs and successor links.
- **11, da221a4.** Recheck every replacement on every run. Repair a missing, self or retired target with a reviewed active successor, or omit the link when there is no replacement. All 21 matrix outcomes matched the decision. One-to-many replacements remain supported.
- **3 and 6, 23bc0e0.** Reconcile owner scope in both directions and retain the supplementary history alongside the usual baseline. The report includes negative controls for template, crosswalk, duplicate-engine and previously retired target cases. Reselect both inventory digests when preparing requests. Historical reports retain their own verifier and pins.
- **4 and 7, PubLedge.** Both static discovery files link to the canonical profile. The writer reserves the historical draft issuance ID with a dated no-replacement disposition. No new issuance, Tombstone, redirect or baseline change. Discovery links remain advisory.
- **8, AI Incident Law.** The three 039 notices point to the matching 026 allegation, proceeding and determination. Rebuilds preserve the historical 357-record Q3 projection separately. The new compatibility notices cite the owner merge and carry curated-retirement provenance. No frozen native data changed.
- **9, EveryAILaw.** Preserve the three pre-v1 Utah corrections for identity only. The owner records the evidence in design/reviews/of-utah-identity.md. MR-SOURCE still needs to assess the qualifications and operator.
- **12, candidate work.** Deprecate violationOf for new authoring effective v1.0. Use triggers_on_violation_of on new Reparations. Preserve the legacy field and IRI, with no warning, inference, automatic conversion or rejection. Coordinate the named changelog entry, protocol, schema description, mirror and deprecation record with the rest of phase 4. Prior packages remain immutable.

## Reproduction and evidence limits

Run `npm run verify:ci` in each owner and `npm test` in Obligation-First. All passed locally, including 1,346 EveryAILaw tests with zero skipped. PubLedge required its explicit comparison base. The initial AI Incident Law traversal failure exposed missing notice provenance and passed after correction. Low storage required APFS clone copies in EveryAILaw test fixtures and byte-checked clone copies of large files in isolated federation rebuilds. The checker suite removed completed disposable report cases once no longer needed. No test assertion or worker limit was relaxed.

From the checkout containing this evidence, run the [independent inventory](implementation.py) against the three clean owner revisions. It checks the [pinned tags](tags.txt), immediate predecessor types, historic omissions, current replacement targets and equality of records on all three surfaces. It does not exhaust untagged publication history or verify hosted URLs.

Literal
```bash
python3 -B reference/reviews/normative-dfe5feb/implementation.py
```

| Owner | Active | Tombstones | Replacement links | Records | Rebuilt API files |
|---|---:|---:|---:|---:|---:|
| EveryAILaw | 736 | 17 | 14 | 753 | 760 |
| PubLedge | 130 | 0 | 0 | 130 | 137 |
| AI Incident Law | 345 | 15 | 3 | 360 | 367 |
| Total | 1,211 | 32 | 17 | 1,243 | 1,264 |

All 3,729 representations matched. All 32 former types matched their predecessors. The only missing historical ID was PubLedge's reviewed removal. The three real .of-conformance.json invocations passed all eight applicable Level 2 checks with zero record warnings. Level 3 was inapplicable.

Run `npm run verify:federation` at the tested checker revision with OF_ADMISSION_BASES pointing to a private JSON map from the three owner names to the comparison commits above and OF_CONSUMER_REPORT pointing to a fresh private file. This passed, including all three isolated rebuilds and zero answer differences for the category, draft statutory records and legacy transparency journeys. Two existing Colorado lifecycle advisories remain with the source owners. No new legal conclusion follows.

Use the [report request contract](../../contracts/conformance-report-v1.md) with development mode, released-reference semantics and the date above. Set spec and the three adopter roots, list owners in table order, and use each repository name as both run ID and owner with invocation .of-conformance.json. Supply empty manual_reviews and components. Run the report CLI, verify the bundle, and repeat with its retained private-inputs/reproduce.json and a new output directory. Keep input copies and reports private.

| Input | SHA-256 |
|---|---|
| Requirements | 553398652a25fd2879c03d24f50afa80a4b45731d3e76bd989dfb1c5c0d3d9b1 |
| Fixtures | 4d5014239fde6dd16eb72c63cda2583cc75f2b6024795f43aeab44de6ba70526 |

Development invocation e075ed87-0f99-45a6-b63a-9ad402ad686c and replay c24a1866-b0ab-4b34-92f4-857fe0708070 both verified and returned blocked, exit 2. The same 107 check IDs and outcomes comprised 101 passes, four inapplicable and two pending, with no failures or errors. MR-SOURCE and MR-NORMATIVE-GAPS remain pending. Final source review, candidate inventories, actual v1 ranges, governance and delivery evidence require the [remaining acceptance gates](../../v1-acceptance-contract.md).
