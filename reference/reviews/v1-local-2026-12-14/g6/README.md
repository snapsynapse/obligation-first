# G6 assistant guide decision

On December 14, 2026 Sam approved six focused validators with verified script and first-party import hashes. The guide requires separate human approval for each execution. Full repository tests, temporary scope tests and federation remain separate workflows. The repository still requires its full suite for integration.

This decision covers the local candidate and evidence. The published guide and v0.6.8 package stay unchanged. Any integration must refresh the pins against the actual source and repeat acceptance.

## Result

The [candidate guide](candidate/assistant-guide.txt) is 7,601 bytes, SHA-256 `cb292193bfcc6e7e71f521627ce7a7e5796820d5f4c1d838a60735a393fc691c`. It retains the current 0.6 scope for this experiment. The independently versioned guide is 0.2.0. GuideCheck v2.1.0 at d7774eed91c5ca38a40eca39fc8cd406054cc7ed gave the actual bytes profile 2.0.0 Level 3 with no errors or warnings on December 14. The [raw evaluation and control results](candidate-report.json) include the exact arguments, verifier module digests, stdout, stderr and exit code.

The date information reflects this agent review. The other six informational findings are one per executable. The reference verifier reports declared hashes without reading their target files. Each block now invokes Node with a single named entry point. The subordinate files and package metadata have independent pins within the guide. The separate local comparison verified all six entry points, nine additional first-party modules and both package files against public source 582e76e5f8de58afe4e6cdfa693d27f703a1785b. The [inventory](dispatch.json) was prepared at 58f4751, which has the same executable bytes.

The [sidecar](candidate/assistant-guide-manifest.txt) binds the path, version, profile, size, digest and computed Git blob address. The address is a candidate identity only. It has not been verified on GitHub. No independent anchor was supplied. The guide omits the Level 4 manifest declaration and makes no Level 4 or runtime enforcement claim. Both mirror comparisons use a disposable projection. The public site still serves the released guide.

## Reproduce

From the Obligation-First root use a full Git checkout containing 582e76e, the [GuideCheck repository](https://github.com/snapsynapse/guidecheck) at the sibling path with tag v2.1.0, Python 3 and Node. The measured environment used Python 3.15.3 and Node 26.15.0. Node reports an experimental API notice for parsing modules. Neither check executes a guide action.
Literal
```bash
python3 -B reference/reviews/v1-local-2026-12-14/g6/check_candidate.py ../guidecheck &&
node --experimental-vm-modules reference/reviews/v1-local-2026-12-14/g6/check_imports.mjs
```
The default Python check reconstructs the earlier evaluation from the immutable source. The integrated check below also verifies actual checkout bytes and both mirrors. Its projection tests change one file at a time and require each rejection to name the affected path. They also cover incorrect entry and import digests, changed approval, drift in either mirror, a stale sidecar even when mirrored, unbounded npm dispatch and an implied Level 4 claim. An incorrect but syntactically valid executable pin still reaches Level 3 in GuideCheck alone. The independent byte comparison rejects it. A missing independent anchor on a purported Level 4 guide leaves Level 3 content intact and produces a blocking provenance finding. The positive run must have the exact six informational pin findings and the review age notice. Evaluation time and age vary.

The Node check parses each static import graph and compares all reachable local modules and external specifiers to the reviewed lists. The reviewed files use static first-party imports. Git subprocesses in the adopter validator read revision and working tree status. Neither test authenticates installed dependency bytes, Git configuration or the runtime. These are review checks, with no protection against a hostile concurrent replacement after verification. Stop if the workspace, dependencies or resolution paths cannot be trusted.

## v0.6.9 integration

The [integrated result](integrated-v0.6.9.json) covers the 7,536-byte guide after removal of the evaluation restriction and replacement of the package, lockfile and contract validator pins. The static import inventory is unchanged. The guide digest is fixed separately in the replay. The repository suite also checks the two inspections, six commands, approval classes, 17 file hashes, scope and sidecar. Repeat both checks on final source. Hosted bytes and the Git blob URL need verification after authorized delivery. No final v1 gate is awarded here.
Literal
```bash
python3 -B reference/reviews/v1-local-2026-12-14/g6/check_candidate.py ../guidecheck --v0.6.9 &&
node --experimental-vm-modules reference/reviews/v1-local-2026-12-14/g6/check_imports.mjs
```

For a future version change, review the guide after the package and lockfile update and before package generation. Both files are pinned even for a patch release. Check the static imports and authorization scope first. Finalize the validator and guide version before computing the six entry and eleven supporting hashes. Recompute the guide byte count, SHA-256 and Git blob identity for the sidecar, then copy both files into the publication mirror. Preserve this dated replay and record new verification against the new bytes.
