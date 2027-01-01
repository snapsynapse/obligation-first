# Conformance report contract v1

Scope: F10 whole-run engineering evidence. The format is obligation-first-conformance, report_format_version 1.0.0. It is independent of the specification package version, verifier source revision and naming-profile version. A breaking format change requires a new format major. This tooling does not publish a release, alter record schemas or award legal certification.

The [report schema](conformance-report-v1.schema.json) defines required fields and status constraints. The [run schema](conformance-run-v1.schema.json) defines the request. The runner composes the existing F05 validators and registered consumer-traversal component. It does not accept arbitrary commands, executable owner plugins or caller-supplied successful check results.

## Run request and invocation

scripts/run-conformance-report.mjs takes a request JSON file and --output followed by a new directory. The output parent must exist. The output directory must not exist and must be outside every participating source root and the verifier checkout. Existing outputs are never overwritten or reused; each invocation receives a new UUID. Exit 0 means a complete pass, exit 1 a candidate/fixture rejection, and exit 2 blocked or invalid/incomplete execution. An existing-output refusal leaves the old report under its original invocation ID; it produces no receipt for the new attempt.

A request declares version=1, an exact evaluation_as_of calendar day, mode, semantics_profile, contract hashes, sources, expected_owners, runs, manual_reviews and components. No field is silently defaulted to the operator's date or an implicit owner inventory. Use the schemas for exact field names and enums.

| Request field | Contract |
|---|---|
| mode | development binds dirty/archive observations without awarding a level. exact-source requires clean, known Git identities for all sources. clean-checkout is explicitly unsupported by this runner because it does not perform a fresh dependency installation; it cannot pass by inferring onboarding from a lockfile. |
| semantics_profile | released-reference covers the declared local engineering scope. v1-candidate additionally requires the actual version 1 source, all EveryAILaw/PubLedge/AI Incident Law owners and the accepted G1-G8 reviews. The baseline cannot be substituted. |
| sources | spec identifies the specification root; other keys identify adopter roots. Each has root and role. verifier is the actual executing checkout, not an alias for spec. control, dependencies and fixtures are reserved labels. Root paths resolve relative to the request and never appear in the public report. |
| expected_owners / runs | Every expected adopter has exactly one run with a unique safe id, matching owner and relative F05 invocation path. Missing, duplicate or unavailable required owners fail. V1 G7 uses canonical labels every-ai-law, publedge and ai-incident-law. |
| contract | SHA-256 pins for conformance-requirements-v1.json and conformance-fixtures-v1.json. An inventory change requires explicit renewed selection of those bytes; deleting a check/fixture cannot shrink coverage silently. |
| manual_reviews | Required review outcomes and bound evidence. Empty means unavailable review, not approval. |
| components | Optional registered consumer-traversal jobs with id, owner, fixture and record directories. They run with the new invocation ID. Arbitrary old report files are not imported as evidence. |

F05 input paths must resolve within their declared owner root. Absolute F05 data paths and symlinked input files/directories are rejected. Source roots are normalized once; no owner checkout is built or rewritten. Keep the request outside the selected source trees when updating manual reviews, so a review does not have to bind a source digest containing itself.

## Report fields and privacy

| Field | Meaning |
|---|---|
| invocation, status, complete | Unique execution identity; pass/fail/blocked/error; independently checked completion flag initialized to error/false. |
| started_at, finished_at, evaluation_as_of | Actual UTC execution timestamps, separate from the required exact evaluation day. Fixture checks declare their own as-of where fixed fixture evidence requires it. |
| spec | Declared spec version/profile, separate source identity, context/schema input references and content inventory identity. |
| verifier | Declared distribution version, actual verifier revision/tree/content identity, lockfile hash, installed dependency versions and actual dependency-content inventory hash. Distribution version is not the report format version. |
| requirements | Independently maintained requirement and fixture inventories, source sections/pointers, hashes, unique requirement counts, actual branches and fixture counts. Wrapper duplicates do not become additional semantic requirements. |
| sources | Every participating source's role, full Git revision/tree where available, dirty flag including untracked files, relevant content inventory hash and archive identity when Git is unavailable. Unknown revision/dirty state remains null, never false. |
| inputs | Every snapshotted source, schema/context, dependency, profile/sidecar, baseline, export surface, review, expected-answer or generated fixture input: logical owner, kind, relative label, byte length, SHA-256 and retained snapshot path. |
| environment / scope | Node/npm, dependency identity, OS/architecture, locale/timezone, denial/context policies, portable commands, level/profile/type/surface declarations, required actual check IDs and explicit optional exclusions. No clean-checkout claim is made. |
| checks | Required requirement/fixture IDs, applicability/evidence references, mode/severity, result, expected/actual diagnostics, input references, exit outcome, bounded output reference, duration and evaluation day. |
| manual_reviews | Required IDs, supplied reviewer type/authority/procedure, timestamp, supported/rejected/unknown/conflicted/pending outcome, source revision/content bindings, rationale and evidence hashes. Identity/authority assertions are not authenticated. |
| limitations / evidence | Unknown or unsupported claims, component/log hashes, exact portable command recipes, denial proof and full input inventories. Hosted status, byte identity, provider provenance and browser acceptance are not inferred. |

Only report.json and summary.txt are intended as portable public evidence after review. Private absolute paths, record text, arbitrary error messages and environment dumps are excluded. Adopter file labels are opaque, stable relative labels. Free-text diagnostics and manual assertions use the consumer-report metadata hashing pattern, preserving null/false/missing and explicit outcome enums without publishing source text. Input references lead to exact private bytes for authorized review.

private-inputs contains exact source/input/dependency bytes, the original private request, component outputs, worker tree and a rebased reproduction request. It may contain confidential source material and absolute paths in the original request. It is not a public attachment by default. Files use mode 0600 and directories 0700. A digest alone is not presented as a reproduction package.

## Independent inventories and evidence

The [requirement inventory](conformance-requirements-v1.json), [fixture inventory](conformance-fixtures-v1.json) and implementation/check registry are separate. Runtime coverage requires exact check IDs and exact fixture IDs. Requirement deletion, duplicate IDs, missing fixture references and absent implemented checks fail closed. The current inventory assigns local shape/graph/JSON-LD/profile/surface/continuity checks automatically; source adequacy, Level 3 applicability and uncovered normative semantics remain explicit manual work.

The inventory has 73 fixtures, including 58 graph cases and 15 export variants. The table lists three export rejections with their owning check and exact expected error. The report compares error and warning sets separately. Standalone tests repair copies of the generated inputs and require successful validation.

| Fixture | Check | Expected error |
|---|---|---|
| export-inventory | CF-INVENTORY | OF-INVENTORY-KINDS |
| export-profile-floor | CF-PROFILE | OF-PROFILE-VOCABULARY-FLOOR |
| export-profile-path | CF-PROFILE | OF-PROFILE-CANONICAL-PATH |

The existing missing Level 3 review case remains separate. The report schema stays at 1.0.0. Select both new inventory digests for new requests. For historical replay retain the original verifier revision, requests and digests. See the [local implementation record](../reviews/g2-g4-86597c5/README.md#local-implementation).

MR-SOURCE covers source evidence within the declared scope. MR-NORMATIVE-GAPS requires a reproducible review of remaining level requirements, manual semantics, optional exclusions and coverage gaps; the local automatic inventory is not a claim of exhaustive normative coverage. MR-LEVEL3 is additionally required when Level 3 is requested. V1 G1-G8 remain individually required, and no source substitution or merely declared review makes missing adopter execution complete.

The registered fixture worker exercises positive/negative graph pairs and full-export variants for shape, graph, actual naming, JSON-LD, representation parity, advisory warnings and Level 3. A negative case succeeds only for its exact expected error/warning set. Unrelated errors and missing expected codes fail the fixture. The fixed graph-pair evidence date is recorded separately from the requested corpus evaluation date.

A source review supplies source_bindings for every source's relevant content inventory hash, plus evidence owner/path/hash, reviewer, authority, timestamp, procedure, rationale and outcome. Evidence is read and retained separately after source/data hashes are frozen to avoid circular binding. Fill reviews using the hashes from an initial blocked report, then start a new invocation. Changed source bytes make the review stale. Unknown and conflicted outcomes remain distinct and blocked; absent reviews remain pending. An agent assertion never becomes an authenticated human attestation.

## Completion, aggregation and persistence

All required check IDs are bound before worker execution. A completed candidate rejection can have fail/complete=true. Missing checks, skipped prerequisites, unsupported work, unavailable reviews, timeout and interruption cannot be complete. Errors take precedence over failure, and completed rejections take precedence over blocked evidence while retaining every underlying condition. Development runs never award accepted_level; a level is awarded only for a complete exact-source scope with all applicable checks/reviews satisfied. It is an engineering result within the reported profile, not a release or legal award.

Output starts with an incomplete error report. New output directories and exclusive/no-follow file creation prevent arbitrary overwrite. Before a pass is persisted, the runner checks input bytes, directory inventories, source identities, snapshot copies, job binding, component invocation/input/as-of binding and final report invariants. Output alias/inode changes, write failure and interrupted execution retain error/incomplete evidence or invalidate the new receipt. A failed final write cannot leave a valid-looking new pass report or pass summary.

The report schema constrains status/completion/accepted-level combinations. validateConformanceReport additionally checks unique IDs, exact required execution and fixture coverage, expected diagnostic outcomes, input references, source/input inventory hashes, source acceptance and aggregation. verifyConformanceBundle also reads retained bytes and component outputs to verify their hashes, invocation and outcomes. These are integrity checks, not authentication or signing services.

## RUN-SNAPSHOT

Inputs are bounded and copied into isolated snapshots. The original files and directory inventories are checked again after execution; changes, removals, added relevant inputs, symlinks and changed source identity fail. The worker loads the copied specification and verifier separately and uses copied installed dependencies. No original owner projection is regenerated.

## RUN-SOURCE-IDENTITY

Git source identities bind full revision/tree and dirty state. Relevant tracked/untracked source content is retained independently of Git's status label. Without Git, the archive identity is the canonical content-inventory digest of the retained snapshot, not a fabricated revision or a claim of a clean checkout. exact-source rejects dirty/unknown/archive identities. V1 acceptance requires the actual candidate and three adopter owners, not the current 0.6.7 baseline.

## RUN-FIXTURE-COVERAGE

Expected requirement, implementation and fixture inventories are independently compared. Valid fixtures pass their intended checks; invalid fixtures must produce their specified diagnostics with no unrelated errors. Coverage distinguishes unique requirements, branches and fixtures. The runner's own failure-control regressions are tested separately by test-conformance-report.mjs; they are not recursively rerun inside every report or counted as additional protocol requirements.

## RUN-OFFLINE

Registered workers run with Node fetch, HTTP(S), socket, TLS and DNS APIs denied before imports. Six attempted network operations must be blocked and recorded. The JSON-LD loader allows only the local canonical context. Unsupported remote contexts are rejected deterministically. This is explicit Node API denial evidence for the registered subset, not a claim of an OS firewall against arbitrary native or hostile code.

## RUN-DEPENDENCIES

The runner records the lockfile and hashes/copies the actual installed dependency tree, checks installed package versions against the lock and executes that copied tree. Embedded package metadata such as benchmark fixtures is not mistaken for an installed package. This does not establish a fresh public-prerequisite install or satisfy G1 by itself. Dependency installation and audit submission are not performed.

## RUN-COMPONENTS

Only the existing consumer-traversal command is registered. Its bounded report must carry the current invocation, expected fixture/record hashes, complete case inventory and coherent outcome. Stale run IDs, malformed reports and changed fixture/record bindings fail. No old external report can become current evidence by exit code alone. If no component is requested, the not-applicable result references the bound request explicitly.

## Reproduction and tests

The rebased private-inputs/reproduce.json uses only retained relative source paths and development mode. Re-running it produces a new invocation with archive identities and the same bounded semantics; it cannot reproduce an exact Git/clean-checkout claim without the actual obtainable committed sources. The private worker job and command recipes are likewise relative to the retained bundle. Install/public-onboarding evidence remains the separate G1 gate.

Run the public synthetic acceptance controls from the repository root.

Literal
```bash
node scripts/test-conformance-report.mjs
```

They cover complete and blocked runs, explicit as-of replay, independent spec/verifier identities, missing/unsupported inputs and ranges, warnings, fully executed failures, inventory shrinking, missing/unexpected negative diagnostics, stale/malformed components, timeout/interruption, changing inputs, output aliases/write failures, retained bytes and portable replay. No private service, live endpoint run, model call, owner mutation, release or publication is required.

### Development fixture additions for the normative review

Recompute both inventory digests for this revision. The graph pair OF-GRAPH-DUPLICATE-ENGINE distinguishes repeated named engines from distinct engines. Export-template and export-crosswalks exercise CF-PROFILE omissions. Export-retired-target exercises OF-CONTINUITY-INVALID-REPLACEMENT for an existing Tombstone. The report regression restores each missing declaration or target and reruns the repaired input. The [review procedure](../conformance-invocation.md#mr-normative-gaps-procedure) covers the evidence beyond these fixtures. Preserve earlier verifier and digest pairs for historical runs.
