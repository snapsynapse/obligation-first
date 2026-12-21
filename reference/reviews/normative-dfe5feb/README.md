# MR-NORMATIVE-GAPS development assessment

Opened 2026-12-21 against Obligation-First dfe5febe75bc32ebae075cd7ef9337634728b73c, version 0.6.9. This is a partial review against the [G4 coverage requirement](../../v1-acceptance-contract.md) and [manual report contract](../../contracts/conformance-report-v1.md). No manual outcome is awarded. Bind a fresh review to the eventual candidate.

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

## Decision 1 pending, R15 and R17

[Protocol lines 279–283](../../../PROTOCOL.md#naming-profile) list the generative URI template alongside the descriptive prefix and pattern. The [naming decision](../../iri-naming-and-crosswalks.md) also describes all three. The [schema](../../../schema/naming-profile.schema.json) requires only the latter two per entity. The [profile validator](../../../scripts/validate-naming-profile.mjs) checks a supplied template and skips an absent one. Actual record naming checks use the space and regex.

The probe copies the 130-record PubLedge export, continuity baseline and profile into a disposable directory. It recomputes the sidecar digest and byte count for each variant and runs the complete Level 2 invocation.

| Authority profile | Observed result |
|---|---|
| Original template | Eight applicable checks pass |
| Omit only uriTemplate | Eight applicable checks pass |
| Substitute the Instrument template | Profile fails on prefix and sample expansion. Record naming still passes. |

Recommendation for v1. Require a template at Level 2 and above for each declared entity type that mints identifiers. Allow Tombstone to omit it because retirement preserves the old identifier. Keep the namespace and pattern mandatory for Tombstones. All 16 active declarations already comply. Both Tombstone declarations omit the template. Requiring a new retirement template could imply a new URL where the original must survive.

If approved, align the normative text, schema and validator, test missing and restored active templates plus valid retirement omission, review fixture impact and disclose the stricter outcome in the v1 migration material. Retain a manual procedure for expansion against actual issuer patterns beyond the supported automatic checks. This assessment changes no conformance outcome.

## Remaining scope

Continue through the [coverage ledger](../g2-g4-86597c5/README.md#review-ledger), including crosswalk declarations, remaining relationship semantics, discovery, historical continuity, independent producer inventories and exclusions, deprecations, and candidate evidence. Keep source adequacy in MR-SOURCE and Level 3 applicability in conditional MR-LEVEL3. Recheck hosted claims only against the appropriate published revisions.
