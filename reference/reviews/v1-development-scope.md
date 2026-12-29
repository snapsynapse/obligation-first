# First 1.0.0 development cohort

This exercise covers the three reviewed adopter exports. It does not select a release, change live profiles, certify legal claims or grant a conformance level. The candidate profile versions are proposals. The source revision in each declaration identifies the reviewed export, before adding the test fixture.

| Adopter | Proposed profile | Target | Records | Assertions outside source acceptance |
|---|---|---|---:|---|
| EveryAILaw | 2.0.2 | >=1.0.0 <1.0.1 | 753 | 52 category mismatches, five unresolved topics, 17 authority relationships |
| PubLedge | 2.0.1 | >=1.0.0 <1.0.1 | 130 | Six historical operators, seven fields with unresolved source support |
| AI Incident Law | 2.0.2 | >=1.0.0 <1.0.1 | 360 | Six Allegation mappings and their twelve dependent links |

## Assemble the candidate

Use the three owner repositories as siblings of this checkout, with the reviewed files under tests/fixtures/of-v1-candidate. The second argument must be a new private directory outside the repositories. Run from the checker checkout. The combined output contains adopter data and must stay private.

Literal
```bash
node scripts/prepare-v1-candidate.mjs .. ../of-development-inputs
```

Only use a complete output whose report.json has status `prepared-development-inputs`. This command reads the current exports, checks the declared identities and produces separate copies. It checks the original input inventory against independent pins and substitutes the candidate profiles and sidecars. Only 65 supported incident copies lose a redundant text field. It preserves their summaries on aggregate, individual and companion surfaces. All other records, identifiers, links and existing baseline files remain intact. The candidate manifests omit the optional release timestamp. The canonical URLs describe the eventual location. They do not identify deployed candidate bytes.

## Verify and interpret

Use a matching unpublished specification and verifier with summary-only Allegation support. The current 0.6 package cannot provide that contract. Follow the [report contract](../contracts/conformance-report-v1.md) with development mode, v1-candidate semantics and all three owner roots set to their assembled directories. The specification input must identify 1.0.0. Keep the initial invocation, any later review evidence and output outside those inputs. The source inventory binds the additional ledger before the manual reviews.

Each private candidate-exclusions.json contains subject, predicate, object and review reason. A content digest covers the exact UTF-8 field value. An excluded Allegation type identifies a mapping, not a deleted entity. A retained operator is an identity constraint, not a finding about the legal force of the text. Review only the specified assertion as excluded. Keep every record in the automated checks. Do not infer that an unlisted assertion passed review.

The report exposes counts by reason and a retained file reference for each owner in scope.excluded under source-assertions. It does not publish the private ledger. The initial three-owner 1.0.0 rehearsal requires all three pinned inventories and cannot run as exact-source acceptance. Any successor requires an explicit comparison and new reviewed pins. Do not rewrite this historical cohort to certify a release.

## Pin review

The independent pins in scripts/lib/v1-candidate-pins.json cover the exact owner declaration, invocation, candidate profile, sidecar, exclusions, reason counts and both projected file inventories. For each inventory, form pairs of SHA-256 digests of the UTF-8 relative path and raw bytes, sort by path digest, serialize the array as compact JSON and hash it. Include the invocation, profile, sidecar, continuity baseline, complete API tree and declared companion directories. The ledger is bound separately. Compare every changed field to the owner evidence before proposing successor pins. Skipping structural checks for held records would invalidate the comparison.
