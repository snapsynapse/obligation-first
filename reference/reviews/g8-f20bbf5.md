# G8 compatibility and governance assessment

Local assessment of f20bbf5663ed6e1c0b7ecbd48379a9de9c630de2 against v0.6.9. This is a development comparison of committed exports, with evaluation date 2026-12-21. No final v1 version, release decision, owner regeneration, source admission or human verification is implied. The Foundation reconciliation observation was stale. The inputs below came from clean owner checkouts matching their fetched defaults.

## Existing exports

| Owner | Revision | Records | Tombstones | Continuity baseline |
|---|---|---:|---:|---|
| EveryAILaw | c7b399f5b0038788d79635c14617e56de1637f36 | 753 | 17 | EveryAILaw, v0.6.0, 587 IDs |
| PubLedge | 8c1eba887aa2caaeb6546beff41ded17846a9b66 | 130 | 0 | PubLedge, v0.2.1, 130 IDs |
| AI Incident Law | fbafb38c0699d19dafaaec1f7c62dc0987a8264d | 357 | 12 | AI Incident Law, v0.4.0, 317 IDs |

All three profile 2.0.0 declarations admit 0.6.0 through versions below 0.7.0 and exclude v1. Both well-known profile and manifest bytes matched each owner's live site. All declared paths are canonical. No new vocabulary-floor or canonical-path rejection was observed when the profile check could run.

For each owner read api/v1/of/index.json under the publication root (docs for EveryAILaw and PubLedge, repository root for AI Incident Law). Compare aggregate objects by @id with the individual records and the companion selected by each same-origin @id path. All 1,240 matched as parsed JSON. EveryAILaw also has a category scheme index outside the record set. This does not verify live export bytes or establish semantic accuracy.

## Differential checks

Use [validateConformance](../../scripts/lib/conformance.mjs) from each revision with the same dependencies, Level 2, index kinds, actual naming profile and manifest, tests/fixtures/of-identifier-continuity.json, default companion directories per kind and inline deprecated records. Declare Tombstones included where present. Preserve every original input for the primary check.

1. Both revisions stop at inventory for every owner. Each baseline uses a display name and the corresponding profile uses its HTTPS URL. The owner scripts/check-of-continuity wrappers also generate display names. Later checks did not run on unmodified inputs.
2. In disposable copies replace only baseline.adopter with the corresponding profile.adopter. Preserve baseline release, identifiers and reviewed retirements. PubLedge passes the applicable local checks. EveryAILaw has no separate tombstone directory. AI Incident Law has 24 companion parity diagnostics and nine naming diagnostics across representations. These results match on both revisions.
3. For diagnosis only, omit companion checking in that copy for EveryAILaw and AI Incident Law. Inventory, profile, shape, graph, JSON-LD and identifier continuity then pass on both revisions. Existing warnings remain advisory. EveryAILaw has 1,506 missing/extra flat-file diagnostics because its writer prefixes filenames with the kind. Both owners publish Tombstones at original ID paths across multiple directories. The [generic parity check](../../scripts/lib/adopter-kit.mjs#L843) assumes one flat stem and one companion directory per kind.
4. Independently match each Tombstone ID against its profile regex. EveryAILaw omits the term path for one retirement. AI Incident Law omits party, proceeding and allegation for three retirements. Preserve those IDs. Repeated representations explain the higher diagnostic counts.

These are pre-existing obstacles to running the complete composed check. Diagnostic substitutions cannot establish G7 or be used as historical baselines. Adopter-specific checks and the combined report have different boundaries.

## Governance

The branch leaves released packages, schemas, context, protocol and published content unchanged. The [assessment controls](g2-g4-86597c5/README.md) demonstrate previously accepted inputs that now fail. The checks enforce existing requirements, but the change in validator outcomes needs explicit disclosure. Avoid a silent patch. Compare against the [versioning rules](../../PROTOCOL.md#versioning-policy) and [contribution policy](../../CONTRIBUTING.md) before selecting a release. Retain failing and repaired fixtures and migration instructions. Preserve original tag discrepancies recorded in the [historical review](v1-local-2026-12-14/README.md).

The owner list and issue search cannot prove absence of external binding. Decision 5 records the steward's current knowledge and the required recheck. Final G8 still needs a candidate-wide comparison of meanings, identifiers, diagnostics, correction and deprecation notices, and no time-based service guarantees. Re-run G7 on all actual v1 projections.

## Steward decisions in order

- [x] Use the profile's exact `adopter` URL as the continuity baseline identity and migrate only that field in each owner baseline and its writer. ✅ 2026-12-21
- [x] Support the existing published export layouts with explicit checked mappings and preserve original Tombstone paths. ✅ 2026-12-21
- [x] Correct the two owner Tombstone naming rules to cover the observed retired paths without renaming records. ✅ 2026-12-21
- [x] Treat the stricter validator outcomes as migration-sensitive for release planning and retain explicit change notices and repair fixtures. ✅ 2026-12-21
- [x] Establish the external-binding disposition for the conditional comment window before release selection. ✅ 2026-12-21

Decision 1 approved, implementation pending. The identity is the exact value of the naming profile’s `adopter` field (the canonical site URL including the trailing slash). The profile document has a separate well-known URL. Update each owner’s writer and baseline identity only. Preserve baseline releases, identifiers and reviewed retirements, and retain strict equality in the validator.

Decision 2 approved, implementation pending. Retain the default layout and accept explicit, validated mappings for individual filenames and companion directories. Preserve published identifiers and original Tombstone paths. Reject missing, duplicate, unexpected or inconsistent records under either layout.

Decision 3 approved, implementation pending. Extend the EveryAILaw Tombstone pattern to include `term` and the AI Incident Law pattern to include `party`, `proceeding` and `allegation`. Preserve the existing alternatives, identifiers and record bytes. Refresh both profile manifests and test that the four observed paths pass and unrelated paths fail.

Decision 4 approved. Treat the vocabulary-floor and canonical sidecar-path checks as conformance-breaking. Target v1.0 directly, with no intermediate 0.x release for these changes. Disclose both breaks in the changelog and migration notes, retain deterministic failing and repaired fixtures, and require all three actual adopter candidates to pass before release. This decision sets the target only. Release selection and the conditional comment window remain separate.

Decision 5 recorded on 2026-12-21. Sam Rogers reported “No known external adopters.” The conditional 14-day comment window is not currently triggered. This is a dated steward statement, with no waiver of the [contribution policy](../../CONTRIBUTING.md#governance). Before release selection, recheck the binding evidence and steward knowledge. Record the date, evidence, reviewer and outcome against the candidate. If an external binding is identified, allow the full 14-day window before delivery and retain the notice and outcome. Return conflicting evidence to the steward before proceeding. Changelog disclosure and migration notes remain required in all cases.

## Proposed implementation scope

1. **Continuity identity.** In each owner, update the baseline writer and stored adopter identity together. Compare all other baseline fields with the predecessor, including the full list of prior IDs and reviewed retirements. Test that a different adopter still fails. Do not regenerate history from current exports.
2. **Layout compatibility.** In Obligation-First, extend the invocation and parity checks to accept declared filename and companion mappings. Exercise the EveryAILaw kind prefix, mixed retirement paths, the separate category scheme index and the unchanged PubLedge default. Reject ambiguous mappings, directory escapes, collisions, undeclared extras, missing files and divergent copies. Include the mapping inputs in report evidence.
3. **Owner profiles.** Correct the two Tombstone patterns and refresh their sidecars and affected derived checks. Review any fingerprint changes individually. Verify all retired IDs, reject unrelated paths, and compare record bytes before and after. Keep current version ranges until actual v1 testing.
4. **Compatibility replay and migration.** Repeat the complete Level 2 comparison using the actual owner baselines and all declared surfaces without diagnostic substitutions. Check continuity, parity, federation and consumer answers. Record any unresolved differences. Prepare the two migration examples and disclosure text for the v1 package. Reserve release-pinned edits for coordinated candidate preparation.
5. **Release review.** Perform the decision 5 recheck on the selected inputs before release selection. Require the actual three-owner G7 results, final normative comparison and remaining manual reviews. These proposed steps do not authorize publication or establish v1 acceptance.
