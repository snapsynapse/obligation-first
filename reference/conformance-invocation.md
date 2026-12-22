# Local conformance invocation

Scope: F05 composes the existing record-shape, graph, JSON-LD, naming-profile, export-parity and identifier-continuity validators. It adds explicit surface inventory and actual-record naming checks. It does not award conformance, authenticate review evidence, verify hosted routes/bytes, or establish source/legal currentness. F10 owns the later versioned report and evidence runner.

## Entry point

Run `node scripts/validate-conformance.mjs` with exactly one argument: the path to an invocation JSON file. Relative input paths resolve against that file's directory. Exit status is 0 for all applicable local checks passing, 1 for validation failures, and 2 for usage or unreadable/malformed invocation errors. The CLI prints every fixed check's status, failures and separate advisory warnings. The reusable `validateConformance` function returns checks, failures, warnings and recordCount; it does not write a report or receipt.

The check inventory is fixed: inventory, profile, record-naming, shape, graph, jsonld, export-parity, identifier-continuity, level3. Callers cannot select a subset or override the schema/context/version. Missing prerequisites fail inventory and leave dependent checks visibly not-run. Level 2 explicitly marks Level 3 not-applicable; it never establishes Level 3.

## Invocation fields

| Field | Required meaning |
|---|---|
| level | Explicit integer 2 or 3. |
| profile | Path to the actual NamingProfile JSON document. |
| profileManifest | Sidecar path, or an object with only a nonempty notApplicable rationale. Sidecar publication remains a SHOULD; omission must be explicit here. |
| baseline | Path to a nonempty identifier-continuity baseline from createContinuityBaseline, including baseline_release, adopter, identifiers and reviewed_retirements. |
| apiDir | Aggregate export root with index.json, per-kind aggregates and records/ individual JSON. |
| kinds | Nonempty, unique, expected kind names. Must exactly match index files/counts. Uses the existing adopter-kit kind vocabulary. |
| companions | Object with root path and dirs mapping every declared kind to a unique relative directory, or an object with only a nonempty notApplicable rationale. |
| deprecated | Nonempty list of separate deprecated-record directories, or an object with only a nonempty notApplicable rationale. Records retained in ordinary aggregates need no second copy here. |
| tombstones | The string included, or an object with only a nonempty notApplicable rationale. Present or baseline Tombstones prevent an inapplicability declaration. |
| level3Review | Review JSON path, required only when level is 3. |

Aggregate and individual representations are required by this entry point's export contract. Companions, separate deprecated directories, sidecars and Tombstones must be included or explicitly accounted for. An included deprecated directory or Tombstone surface cannot be empty. An entirely empty export or baseline fails. First-publication exports need an explicit, nonempty inventory baseline; success against such a baseline does not establish continuity with an earlier publication.

The invocation's inventory is supplied evidence. A caller changing the declared boundary is not proof that the publication boundary changed correctly. The continuity baseline catches disappearing prior IDs and preserves the existing explicit reviewed-removal exception. F10's binding of inventory, Git/input identity, execution completeness, changing inputs and final evidence remains separate.

## Composed checks

Inventory validates index kinds/counts, safe aggregate filenames, aggregate kind/type agreement and the complete individual/companion identifier sets. It detects duplicate IDs, undeclared aggregate JSON files, missing/empty required directories and overlapping separate deprecated/individual corpora. Declared record directories reject symlinks rather than silently omitting them through the existing walker.

Shape and JSON-LD checks process records from every declared representation. Graph and identifier-continuity checks process each logical record once, combining individual and separate deprecated records. Export parity reuses validateAdopterExport to compare aggregate, individual and applicable companion content. Deprecated and Tombstone records receive the same applicable checks; current Tombstones are matched against their profile's Tombstone rule while continuity retains former-type history.

Profiles use the existing schema and worked-profile pattern/template checks through validateNamingProfileDocument. This function also rejects malformed template expressions. Actual matching uses uriSpace plus a full-string match against void:uriRegexPattern, including suffixes. Obligation subtypes use the Obligation entity rule; Term's auxiliary gist type does not require another OF entity declaration. Unknown OF types, missing entity declarations, invalid rules and incompatible appliesTo ranges fail. The regex is authoritative for actual IDs; this is not a general reverse RFC 6570 template engine.

Version ranges accept pinned minors or comparator conjunctions. The profile must include the running specification version. When an emitted record uses recognized v0.6 vocabulary, the range must also exclude every earlier version. For example, a Tombstone with `>=0.5.0 <0.7.0` fails with `OF-PROFILE-VOCABULARY-FLOOR` even at 0.6.9. Use a tested range such as `>=0.6.0 <0.7.0` if appropriate. A narrower compatible range is valid. An unused profile entity or a word in prose does not raise the floor.

The [record checks](../scripts/lib/conformance.mjs) examine all declared representations for Party, Jurisdiction, Tombstone, unclassified Obligation, shared provenance and type-specific fields including category, hearing and lifecycle relations. This is a bounded vocabulary check. Adopters still need to verify compatibility across their advertised versions. The standalone checkout version checker cannot infer record vocabulary from a profile alone.

A supplied manifest must declare `profile-path` as `/.well-known/obligation-first-naming-profile.jsonld` and `canonical-url` as that exact path at the adopter HTTPS origin. A matching pair at a different path fails with `OF-PROFILE-CANONICAL-PATH`. Local filenames are unrestricted by this URL rule. Required fields, duplicate keys, profile identity, normalized range, byte length and digest remain checked. Local checks do not fetch the URL.

Identifier continuity now exposes the [F06 local/HTTP distinction](identifier-continuity-and-http.md). The reusable result includes identifierContinuity.local (the existing local outcomes and explicit reviewed-removal labels) and identifierContinuity.http with status unverified. The CLI also prints that HTTP state. Local success does not verify redirects, Tombstone routes or any other live URL. The independent supplied-observation evaluator is not a network check or another implicit conformance gate.

F04 and F12 warnings stay separate from failures. Warnings do not change an otherwise successful exit status. Existing standalone validators retain their interfaces and outcomes.

## Level 3 review input

The review JSON contains reviewer, reviewed (YYYY-MM-DD), evidence and profileSha256 (SHA-256 of the exact supplied profile bytes). These are supplied review assertions, not authenticated human attestations.

Its records array must cover every logical identifier exactly once. Each entry contains id, recordSha256 and crosswalks. The digest is SHA-256 of UTF-8 JSON.stringify of the parsed record, without formatting whitespace; recordReviewDigest exports this calculation. The crosswalks object must contain exactly the fields declared for that entity by the profile. Each field has status required or not-applicable and nonempty evidence explaining applicability. Required fields must have an actual nonempty string or nonempty string array in the emitted record. The recommended crosswalk table does not add universal requirements.

The review's standardIdentifier is either an object with only a nonempty notApplicable rationale explaining that no standard legal/source/case identifier is published in the relevant source/jurisdiction scope, or an object with id, field, value and evidence. The latter must identify an actual emitted value in eli_uri, akn_uri, ecli_uri, urn_lex or neutral_citation. The composed JSON-LD check must establish round-trip preservation. Applicability and whether the identifier is published/adequate remain human source judgments. No field is invented merely to obtain a passing result.

## Boundary fixtures

Run from the repository root.

Literal
```bash
node scripts/test-conformance.mjs
```

The fixtures construct isolated synthetic aggregate, individual, companion, deprecated and Tombstone surfaces. They cover complete runs, missing inputs/check overrides, empty inventories, undeclared entities, actual suffix mismatch despite valid template samples, invalid templates/regex/ranges, stale/duplicate/mismatched sidecars, omitted/altered surfaces, unsafe paths/symlinks, unchanged underlying validator failures, warning-only outcomes, reviewed removal, Level 3 applicability and stale review bindings, and an actual standard-identifier round trip. CLI exit statuses are checked separately. The existing hardening suite imports these fixtures.

The [G2/G4 implementation record](reviews/g2-g4-86597c5/README.md#local-implementation) documents the additional checks and pending release review. The v0.6.9 package remains immutable.

## Development checks and manual reconciliation

For the v1 preparation branch the composed validator requires a template for each minting entity and a crosswalks array for every entity. An empty array explicitly declares no commitments. Tombstones may omit a template. Published 0.6 schemas and the guide-pinned standalone graph validator remain at their released behavior pending candidate packaging. Use the composed checks for these decisions.

The graph check rejects duplicate named executable engines within one Term or Obligation, including subtypes. The parity check uses the Obligation directory for all four subtypes and leaves former_type untouched. Continuity checks every supplied Tombstone target against the current inventory, even if the baseline omits the ID or already records its retirement. No replacement is required. A missing, self or retired target fails, including within a split replacement.

### MR-NORMATIVE-GAPS procedure

Use the [assessment and probes](reviews/normative-dfe5feb/README.md) as historical controls. Bind the actual candidate through the [report contract](contracts/conformance-report-v1.md). Retain a reviewer, authority, timestamp, procedure, rationale and evidence file hashes bound to every source revision. Repeat the review after any input change.

1. Independently enumerate generator outputs and deployed paths per owner. Compare record types, URLs, counts and content across aggregate, individual, companion, deprecated and Tombstone surfaces. Reconstruct real template expansions and inspect static discovery. Document every exclusion with evidence. Supply missing required surfaces and rerun. Reconcile unused declarations to independent publication evidence. Reject a planned-only type. A narrower evidenced exclusion earns no coverage.
2. Extend the pinned tag inventory through the candidate, adding publication evidence between tags. Compare every predecessor ID and exact type with the candidate. Record dated owner evidence for corrections, absence, retirement or relocation. Reject reactivation, changed identity, incorrect former type and unexplained loss. Review the meaning of each replacement independently. A proposal cannot replace its withdrawn issuance. A duplicate can point to the corresponding surviving record. Check live redirects separately.
3. Enumerate repeated other engines on each logical record. Use reviewOtherEngines in scripts/lib/encoding-review.mjs with id, recordSha256 from recordReviewDigest, and references in occurrence order. Each reference needs its exact uri, canonical engine name and evidence locator. Review evidence for aliases and versions without executing artifacts. Two verified distinct engines are supported. Two versions of one engine are rejected. Missing or stale bindings remain pending. The helper checks the supplied labels and bindings only.
4. Compare the remaining protocol rows with the [coverage ledger](reviews/g2-g4-86597c5/README.md#review-ledger), including directional overrides, explicit precedence, lifecycle qualifications and legacy fields. Retain unknowns and dissent. Keep MR-SOURCE and conditional MR-LEVEL3 separate. Record supported only after all applicable rows are resolved. Missing evidence blocks acceptance.
