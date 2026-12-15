# Local v1 evidence, December 14, 2026

The [eight-gate contract](../../v1-acceptance-contract.md) governs acceptance. This review covers the published v0.6.8 source and later main at 582e76e5f8de58afe4e6cdfa693d27f703a1785b. The local 58f475116d871a6e1ca7141cef014bbfc53af701 adds only a maintenance record. No final v1 candidate exists. Repeat against the selected revisions before making release claims.

The [v0.6.9 preparation record](../../release-preparation-v0.6.9.json) identifies the later integrated draft. Its [guide replay](g6/README.md#v069-integration) and [exchange results](../../legalruleml-exchange/result.json) use the new package inputs. The onboarding and coverage receipts below retain their original baseline.

## G6 guide boundary

The [approved six-validator candidate and replay](g6/README.md) reached profile 2.0.0 Level 3 in local evaluation. The following comparison describes the released baseline.

[Verifier comparison](g6/comparison.json) records Python, module digests, guide and sidecar hashes, argv, exit codes and full streams. The v0.6.8 guide is 8,007 bytes. The live guide, sidecar and discovery file matched their local mirrors on December 14. The verifier tag v2.1.0 resolves to d7774eed91c5ca38a40eca39fc8cd406054cc7ed. Reproduce from this repository with a sibling GuideCheck clone containing that tag. The script reads the pinned sources into a temporary directory and never runs guide commands.
Literal
```bash
python3 -B reference/reviews/v1-local-2026-12-14/g6/verify.py ../guidecheck
```
The legacy result was Level 2. Its encoded-execution finding matches a prohibition split across lines. Its missing independent anchor concerns provenance. The age notice was informational and changes over time. Requiring profile 2.0.0 rejects the declared legacy profile. Changing only the declaration in a disposable copy without a sidecar exposes nine unbounded actions and the provenance finding. This is a diagnostic. No Level 4 claim follows from a matching sidecar.

[Dispatch inventory](g6/dispatch.json) binds the npm commands and the static first-party imports for six focused validators at the recorded main revision. Package metadata alone cannot bind those scripts. Before integration, verify exact action, runner, argument, directory and approval boundaries plus all first-party pins. Require an isolated trusted Node installation and independently prepared dependencies, no injected loaders or repository hooks and no concurrent edits. Neither GuideCheck nor a lockfile authenticates installed dependency bytes.

| Original action | Observed boundary |
|---|---|
| validate-examples and validate-graphs | Both use the adopter kit, causal dates, Ajv and formats. They inspect worked examples. |
| validate-adopter-kit | Adds JSON-LD and warning code and invokes Git to read revision and dirty state. The default arguments select bundled examples. |
| validate-published and validate-release-state | Separate Node entry points using built-in modules and local files. Neither tests hosting. |
| validate-contracts | Includes the sync, release-state, implementation-status, metadata, inventory and manifest modules. The baseline validator required legacy manifest metadata and guide version 0.1.4. Updating it changes its own digest. |
| validate-full-repository | Nested npm scripts include an install dry run, regression subprocesses, temporary files and Git fixtures. |
| test-scope | Creates and removes synthetic data, invokes the scope CLI and exercises a refused baseline write. |
| verify-federation | Loads owner comparison bases, invokes build and check scripts across three sibling repositories, and can write the selected consumer report. Its scope exceeds local OF inspection. |

Candidate evaluation must distinguish GuideCheck content from independent artifact checks. Before integrating a new guide, refresh the guide scope, local validator expectations, root and served mirrors, sidecar and release inventory together. Preserve v0.6.8.

## G1 and G3 onboarding and offline behavior

[Onboarding receipt](onboarding.json) contains both synthetic input records, commands, expected and observed exits, diagnostics, lock digest and environment. Public inputs were the README installation and adopter CLI instructions, [adopter kit](../../adopter-kit.md), published schemas, context and examples. A fresh public checkout had no node_modules or pre-existing install cache. npm installed 15 packages with scripts and audit uploads disabled. The public example validator accepted 63 of 63. This is an agent reproduction, with no external adoption or human usability claim.

To replay from the root of a checkout containing this review, prepare a separate empty area. Keep the shell open for the next block. This uses the public origin and npm registry.
Literal
```bash
review_dir="$PWD/reference/reviews/v1-local-2026-12-14"
trial_dir="$(mktemp -d)" &&
cd "$trial_dir" &&
git clone https://github.com/snapsynapse/obligation-first.git public &&
cd public &&
git checkout --detach 582e76e5f8de58afe4e6cdfa693d27f703a1785b &&
npm ci --cache ../empty-cache --ignore-scripts --no-audit --no-fund --fetch-retries=1 &&
npm run validate
```
The replay writes synthetic records outside the checkout. A number in the title fails schema validation. Restore the string. Pointing the clause to a missing policy fails graph validation. Restore the original policy IRI. Each repair must independently restore success. A deliberately blocked w3id request must fail while local validation, both JSON-LD round trips and exact vocabulary checks succeed. This exercises denial through the Node API guard after installation. It does not establish OS-wide isolation.
Literal
```bash
node "$review_dir/onboarding.mjs" &&
node "$review_dir/coverage.mjs" ../trial1
```
[Canonical probe summary](canonical.json) retains all 108 URLs, matching SHA-256 digests, MIME types and response codes. The immutable tag-to-source comparison passed for v0.6.8. The probe does not establish deployment provenance, browser acceptance or upstream redirect status. Recheck from the public checkout with network access.
Literal
```bash
node scripts/probe-public-endpoints.mjs --json --source-tag v0.6.8 --source-revision 10810e70540d6beceb78aba16b2c93ef64d7a45f
```

## G2 and G4 engineering evidence

The [summary](coverage.json) reports one development run of the [versioned runner](../../contracts/conformance-report-v1.md) using the two synthetic records, aggregate files, flat records, companions and a synthetic initial continuity baseline. The script requires the report to remain blocked with no level awarded. Its exit 0 means the expected behavior was observed. The underlying runner returned 2. The full report and private inputs are generated under trial1/bundle. Keep private inputs out of public evidence. Invocation IDs and timestamps vary.

The registered inventory contains 26 requirements. This exercise reached 17, including all 65 fixtures. All fixture diagnostics matched. There were 77 passes, two inapplicable checks (Level 3 and optional components) and two pending reviews. [Coverage review](coverage.md) identifies the remaining manual procedures. A successful bundle integrity result establishes consistency of the evidence.

## G5 and G8 semantics and stability

The [pinned alignment review](alignment.md) and [offline exchange demonstration](../../legalruleml-exchange/README.md) cover the two parts of G5. Repeat both on final source. Run these local checks from the checkout containing this review with locked dependencies, normal Git history and the v0.6.8 commit available.
Literal
```bash
node reference/reviews/v1-local-2026-12-14/alignment.mjs &&
node reference/reviews/v1-local-2026-12-14/history.mjs
```
[Historical inventory](history.json) compares every file in 18 release directories to the v0.6.8 tree, including checks for removals, additions and changed bytes. All 71 match. Original-tag comparison is separate. The v0.2.2-draft, v0.3.1 and v0.4.1 manifests and checksum lists differ from their original tags. Later index pages exist for v0.3.1, v0.4.0 and v0.4.1. Three packages lack local comparison tags. Preserve the baseline and the distinct tag histories. No retroactive correction or blanket immutability claim is justified.

The current protocol already states the no-break v1.x and no-service-duration terms. A final freeze still requires the full candidate comparison, governance and migration review and three actual adopter runs. The three current hosted ranges exclude v1. G7 remains open.
