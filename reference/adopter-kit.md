# Adopter kit

Using RUML? Start with the [RUML quickstart](ruml-quickstart.md), synthetic fixture and [experimental crosswalk](crosswalks/ruml.md). They use the current encoding reference without changing the shared schema or supplying a RUML evaluator.

The adopter kit is the reusable path from a project-local model to Obligation-First v0.6 records. It exists because the EveryAILaw binding surfaced a repeatable pattern that PubLedge and AI Incident Law should not have to rediscover.

Status: v0.6 repository helper. It is versioned with the specification and is not a separately published npm package.

## What it provides

- `scripts/lib/adopter-kit.mjs`: shared helpers for loading records, validating schemas, validating local graph links, and writing aggregate JSON bundles.
- `scripts/validate-adopter-records.mjs`: CLI validator for one or more record directories.
- `scripts/validate-conformance.mjs`: [complete local invocation](conformance-invocation.md) covering a supplied profile, actual IDs, declared export surfaces and continuity baseline.
- `npm run validate:adopter-kit`: validates the five worked record sets discovered under `examples/*/records/`.

F14's [qualified-time fixture](contracts/qualified-time-fixture-v1.md) is separate offline reference tooling distributed since v0.6.5. It is not an addition to the writer's production record shape. The full federation command requires EveryAILaw/PubLedge owner sidecars and requires EveryAILaw's native two-date mapping; AI Incident Law participates in the existing regression lanes.

## Validator use

From this repo:

Literal
```bash
node scripts/validate-adopter-records.mjs examples/publedge-jia-utah-72/records
```

From an adopter repo with this repo checked out as a sibling, replace the record directory with your actual export path:

Replace: RECORDS_DIR -> the absolute path to your export's record directory.
Customize
```bash
node ../obligation-first/scripts/validate-adopter-records.mjs RECORDS_DIR
```

The validator checks two layers:

1. JSON Schema conformance for each record's `@type`.
2. Local graph coherence for links that should resolve inside the same record set.

Pass a directory of one-record-per-file JSON, such as an export's `records/` directory. If the directory is an aggregate export root (an `index.json` whose `files` map names per-kind arrays), the validator fails with a hint that names the export's `records/` directory when present, rather than reporting each aggregate file as a record missing `@type`.

External `anchors` are allowed to point outside the local record set. This is intentional: under the v0.3 federation model, cross-adopter links target the other adopter's real published IRI — the actual `@id` resolved from that adopter's live export or its `.well-known` naming profile. `sameAs` is reserved for genuine property-merge identity; independently maintained records about the same external entity use `describesSameEntityAs`. A PubLedge anchor points at EveryAILaw's real published Term, Obligation, or ObligationCategory `@id`, and an AI Incident Law Determination does the same. The join keys on those real IRIs and on shared standard identifiers, never on a slug guessed from a naming convention.

## Historical first-binding provenance

These local Git commits identify the first export-oriented bindings. They are historical provenance, not evidence of a current deployment, release, source review, CI result, or record count.

- Obligation-First reusable adopter kit: `bff0e97ceb9f0ac472bce856688c188a1d1c1ea1` (`2026-05-13`, `Add adopter kit for Obligation-First bindings`).
- EveryAILaw first binding export: `a12f250dade94dcbbd01ec9c27352e4c5158ebbf` (`2026-05-13`, `Add Obligation-First binding export`).
- PubLedge first binding export: `790b0a8b7c7d5f28a4da02549ed947ea7ed125ef` (`2026-05-13`, `Add Obligation-First binding export`).
- AI Incident Law first proceeding export: `6594ed713bf51e800eb0c17db2b1ce115b7609f0` (`2026-05-13`, `Add Obligation-First proceeding export`).

## Naming profile

To reach Level 2, an adopter publishes a naming profile declaring the IRI scheme it actually mints. Format and serving requirements are normative in [PROTOCOL.md](../PROTOCOL.md) ("Naming profiles and identifier crosswalks"); this is the practical path.

1. Copy [`examples/naming-profiles/everyailaw.jsonld`](../examples/naming-profiles/everyailaw.jsonld) as a starting point. Keep `@type: of:NamingProfile` and `@context: https://obligationfirst.org/v1/context.jsonld`.
2. For each entity type you publish, set `void:uriSpace`, a `void:uriRegexPattern` that matches your live `@id` values exactly (including any `.json` suffix you actually serve), the `uriTemplate`, and the `crosswalks` you supply. Declare only the entity types you mint — omit the rest.
3. Validate it: `node ../obligation-first/scripts/validate-naming-profile.mjs` after dropping your profile into `examples/naming-profiles/`, or compile it against [`schema/naming-profile.schema.json`](../schema/naming-profile.schema.json) in your own pipeline.
4. Generate the provenance sidecar (`*-manifest.txt`): `profile-sha256` is the SHA-256 of the profile bytes, `profile-bytes` its byte length. The validator fails if either drifts.
5. Serve the profile at `/.well-known/obligation-first-naming-profile.jsonld` (`application/ld+json`) and the sidecar at `/.well-known/obligation-first-naming-profile-manifest.txt` (`text/plain`), and reference the profile from your `agents.json` and `llms.txt`.

The profile is descriptive, not aspirational. Record what you mint today; the spec's suffixless-canonical recommendation is a target you can migrate toward later without re-issuing the profile as a breaking change.

## Anchor graph report

Use `scripts/report-anchor-graph.mjs` when the question is no longer "does one adopter validate?" but "are multiple adopters forming the intended graph?"

Literal
```bash
npm run report:anchors:implementations
```

The report accepts either flat `records/` directories or aggregate export directories containing `index.json` plus kind files such as `obligations.json` and `determinations.json`. It summarizes `anchors` by source and target host, distinguishes records that omit `anchors` from records that publish an empty `anchors: []`, validates anchor target type when the target record is present, and lists unresolved external anchors for enrichment work.

By default unresolved targets are reported but do not fail the command, because real adopter graphs often point to records that live in another repo or have not been mirrored locally yet. Add `--require-all-targets` when running against a complete local mirror and every anchor should resolve.

`npm run report:anchors:implementations` is intentionally not part of `npm test`; it assumes local sibling checkouts of EveryAILaw, PubLedge, and AI Incident Law.

The report measures anchor enrichment only. It does not determine whether an adopter has completed its base Obligation-First export; a repo can publish valid Proceedings, Allegations, and Determinations before it has enough curated obligation targets to populate `Determination.anchors`.

This is the current cross-project enrichment loop:

1. Export each adopter's Obligation-First records.
2. Run the anchor graph report across all available adopter exports.
3. Add missing `anchors` where a Determination, Term, or Obligation has a supported statutory, category, or joint-interpretation target.
4. Re-run the report and commit the adopter-side export.

## Bundle writer

Adopters can import `writeAdopterExport` to publish the three surfaces that EveryAILaw and PubLedge now need:

```js
import { writeAdopterExport } from "../obligation-first/scripts/lib/adopter-kit.mjs";

await writeAdopterExport({
  apiDir: "docs/api/v1/of",
  docsDir: "docs",
  recordsByKind: {
    authorities,
    instruments,
    terms,
    obligations,
    determinations,
  },
});
```

This writes:

1. one aggregate per kind plus `index.json` with file names and counts;
2. a validator-ready `records/` directory containing every record by local `id`;
3. optional companion JSON records at canonical path families such as `/authority/{id}.json`, `/instrument/{id}.json`, `/term/{id}.json`, `/obligation/{id}.json`, and `/determination/{id}.json`.

`writeAdopterExport` cleans the generated output directories by default. That matters when an adopter changes export strategy, because stale generated records can otherwise remain valid JSON while no longer being part of the intended graph.

The caller selects the `apiDir` and optional `docsDir` output roots. Aggregate kind names, `recordsSubdir`, and `companionDirs` values must each be one plain path segment (letters, digits, `_`, or `-`, starting with a letter); `index` is reserved as an aggregate kind. The writers reject unsafe names and symlink targets before following them. The export validator rejects a forged index file name or symlinked generated path rather than reading outside the selected roots. Keep the output roots themselves under the adopter's control; these checks do not make a hostile filesystem with concurrent path replacement safe.

For lower-level integrations, the kit also exports:

- `writeRecordBundle`, for aggregate files only;
- `writeRecordFiles`, for a flat validator-ready record directory;
- `writeCompanionRecords`, for canonical companion JSON files.
- `validateAdopterExport`, for checking aggregate counts, flat record parity, companion record parity, and stale generated JSON files.

`validateAdopterExport` is an export-shape check, not a project semantics check. Pair it with local evals that know the adopter's source model. For AI Incident Law, that means checking that every `included` record produces a Proceeding and Allegation, that pending matters do not produce Determinations, and that `review` / `global` queue records are not exported.

## PubLedge path

For PubLedge, use the kit after generating these records:

- Authorities: `of:Authority`
- Parties and jurisdictions: `of:Party` and `of:Jurisdiction` when the source supports them
- Instruments: `of:Instrument`
- Terms: `of:Term`, with contractual terms additionally typed as `gist:ContractTerm`
- Obligations: `of:Requirement`, `of:Restriction`, `of:Permission`, `of:Reparation`, or base `of:Obligation` when the source is explicitly unclassified
- Issuance records: `of:Determination` with `disposition: issued`

The minimum first pass is:

1. Generate the record set into a local directory.
2. Run `node ../obligation-first/scripts/validate-adopter-records.mjs <records-dir>`.
3. Publish aggregate, flat record, and companion records with `writeAdopterExport`.
4. Add the same validator command to CI.

PubLedge exposed one important modeling rule: if a project has a shared native obligation that is implemented by multiple provisions or instruments, the Obligation-First export should usually emit one concrete obligation record per creating term. Keep the adopter's native shared identifier as source metadata, such as `publedge_primary_id`, and let each exported `of:Term.creates` point to an `of:Requirement`, `of:Restriction`, or `of:Permission` whose `created_by` points back to that same term.

That preserves the reciprocal OF graph while leaving the adopter's native model intact.

The kit does not decide PubLedge's native migration strategy. It only makes the conformance surface reusable.
