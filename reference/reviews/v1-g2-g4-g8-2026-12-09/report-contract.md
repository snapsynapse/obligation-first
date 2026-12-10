# V1 conformance report implementation brief

Status: steward-selected implementation brief on December 9, 2026, following the G2/G4/G8 review and F10 walkthrough. The report schema, runner and acceptance fixtures are queued for later; no implementation is authorized during this walkthrough. This document specifies the selected scope before implementation. No runner or JSON Schema for this report exists yet. It does not alter record schemas or award conformance. Scope: whole-run engineering evidence for the [accepted gates](../../v1-acceptance-contract.md), with exact source/input identity and explicit manual limits. The consumer-traversal report remains a separate bounded report that can be linked as component evidence.

Subsequent implementation: the steward selected F10 after the walkthrough. Local commit 2b520f7cb41d0f253e960f4c56d8bce6a01b4d5a implements the [report contract and schemas](../../contracts/conformance-report-v1.md); the [implementation-only receipt](../conformance-report-runner-2026-12-09.json) records 62 boundary controls and a passing full suite. The walkthrough status above describes the original selection, not current implementation state. Actual candidate acceptance and publication remain separate.

## Selected deliverable and boundaries

Produce a versioned machine-readable whole-run report plus a concise human-readable summary. Bind exact specification and verifier revisions, actual input bytes/hashes and relevant dirty source content; record the requested conformance level, required checks and actual outcomes. Include explicit evaluation dates for time-sensitive checks, warnings, pending manual reviews, unsupported behavior, limitations and completion state. Missing, skipped, interrupted or required-but-unavailable work cannot become a successful complete conformance result.

Preserve F04's warning-only behavior and existing error severity. Reports describe engineering evidence and explicit review outcomes; they do not certify legal accuracy, human attestation, hosted acceptance or deployment. F05 owns complete execution of the applicable checks, while this brief owns report schema, run binding, aggregation and evidence integrity. Reuse the bounded consumer-report patterns where applicable. Exact field/schema and integration details require implementation review against this brief; none are delivered by selecting it. The [F10 maintenance item](../../maintenance-queue.md#f10-versioned-conformance-report) owns deferred implementation and acceptance evidence.

## Version and identity

Use report_type `obligation-first-conformance` and report_format_version `1.0.0` for the first implemented format. Track format version independently from spec version, verifier software version and naming-profile version. Required fields must be defined by a separately reviewed report schema before implementation is considered complete. A format-breaking field or status change requires a new format major.

| Field | Required meaning |
|---|---|
| invocation | Unique run ID, used to correlate all component receipts; reruns get new IDs |
| status / complete | Overall `pass`, `fail`, `blocked`, or `error`, plus an independently validated completion flag; initialize to error/false before work |
| started_at / finished_at / evaluation_as_of | UTC execution timestamps and explicit exact calendar day used for date-sensitive checks; never confuse operator/client date with execution host defaults |
| spec | Exact semantic version/profile, full source revision, content inventory hash, context/schema hashes, source archive identity if no Git |
| verifier | Software version, full source revision and tree/content identity, dependency lock hash and actual dependency/environment identity; do not assume same repo means same revision as spec |
| requirements | Versioned requirement inventory/hash and fixture inventory/hash; stable requirement IDs plus source path/section/JSON Pointer |
| sources | Each participating repository: role, full commit/tree, dirty flag including relevant untracked files, content inventory or diff digest for dirty inputs, requested profile/range; unknown identity remains explicit |
| inputs | Stable logical labels, source owner, surface kind, relative path, byte length and SHA-256 for each schema/context/profile/manifest/record/aggregate/companion/deprecated/Tombstone/baseline/expected-answer input actually read |
| environment | Node/npm and dependency versions, OS/architecture where relevant, locale/timezone, explicit clock/as-of input, network mode and allowed context resolution policy; command argv and relevant nonsecret options |
| scope | Requested level, spec semantics profile, expected record types and surfaces/owners, required checks, excluded optional behaviors with rationale; clean-checkout/public-prerequisite mode when claimed |
| checks | One result per required requirement/check and fixture obligation; expected/actual diagnostics, input references, exit status and bounded output artifact hashes, duration; empty or omitted required checks must not pass |
| manual_reviews | Requirement IDs, reviewed sources/revisions, procedure, reviewer identity/type, timestamp, supported/unknown/conflicted outcome, rationale, evidence paths/hashes and acceptance authority; pending is explicit |
| limitations | Unknown facts, unresolved targets, unavailable network/owner inputs, unsupported behavior, legacy exceptions and claims the run cannot establish |
| evidence | Component report hashes, logs, exact commands and input inventories; separate hosted status, byte identity, provenance and browser/device evidence when requested |

Store portable relative paths and logical owner labels. Do not put credentials, private absolute machine paths or full environment dumps in a publishable report. Preserve input bytes or an immutable obtainable source alongside the hash; a digest alone is not a reproduction package. Unknown source identity is allowed as a reported observation but cannot satisfy an exact-revision acceptance condition.

## Per-requirement outcomes

Each requirement has severity, applicability, validation mode (`automated`, `manual`, `mixed`, `optional`), exact check and fixture references, and result (`pass`, `fail`, `pending`, `blocked`, `not-applicable`, `unsupported`, `error`). Record why a conditional requirement is not applicable with evidence, not an absent value. An optional recommendation may produce a warning with rationale. Unsupported or pending required behavior cannot become pass through an exit-code-only aggregation.

A positive fixture must pass its intended check. A negative fixture passes the test only when it is rejected for the documented diagnostic, not merely any error. Record expected and observed codes, and whether unrelated diagnostics appeared. Use separate requirement, implementation and fixture inventories so deleting a check or a fixture cannot shrink the expected coverage unnoticed. Coverage counts distinguish unique requirements, branches and fixtures; duplicates across wrappers do not become extra semantic coverage.

The report may show automated structural success alongside pending legal/manual review. It must not label a requested conformance level accepted until all applicable level requirements are satisfied within its declared scope. Do not imply Level 3 from JSON-LD round-trip success, whole-corpus legal validation from engineering checks, hosted acceptance from local mirrors, or human attestation from an agent review.

## Completion and failure rules

1. Bind expected inputs, surface inventory and required checks before executing. Reject missing/empty inventories, duplicate IDs, unavailable required owners and incompatible profile ranges. Relevant dirty content must be bound, not silently substituted for a committed sibling.
2. Read bounded immutable input snapshots or verify identity before and after the run. If a relevant input changes, the run is error/incomplete. Include output snapshots from isolated projection builds without modifying owner checkouts.
3. Run each check with exact argv and explicit time/as-of. An interrupted, timed-out or unexecuted check remains blocked/error, never pass. Preserve partial evidence and completion=false.
4. Combine outcomes only after recording all required checks and applicable manual reviews. `fail` means a completed applicable requirement rejected the candidate; `blocked` means required evidence or review is unavailable; `error` means invalid execution/integrity. Retain all conditions even when one overall status takes precedence. A fully executed fail can be complete=true; missing required execution cannot.
5. Persist the final report safely with bounded files/output, explicit failure state before work, no arbitrary overwrite/followed symlink, and matching run IDs on linked reports. Reuse consumer-report defenses where applicable. Output integrity failure cannot leave a valid-looking pass receipt.
6. A clean-checkout claim requires clean exact committed sources and actually reproducible dependencies. A dirty development run is useful evidence if bound but must retain its dirty label. An offline claim requires explicit network blocking/injected denial evidence, not the absence of an observed request alone.

## Required acceptance controls for the future runner

| Case | Required result |
|---|---|
| Complete valid frozen inputs and fulfilled manual requirements | pass, complete=true with exact inventories |
| Valid and deliberately invalid record/graph/profile/surface fixtures | Positive accepted; negative rejected with its expected reason |
| Missing schema/profile/owner/surface/check/fixture or empty input | blocked/error, no conformance award |
| Removed requirement/check, duplicated fixture or self-derived shrinking inventory | Coverage failure against independent requirement inventory |
| Dirty sibling, changed input mid-run, unknown source identity | Bound dirty development observation or error; never clean exact-source acceptance |
| Unsupported spec range and just-below/at/above boundaries | Correct rejection/acceptance for explicitly tested range |
| Unavailable manual source/applicability evidence | pending/blocked with explicit limitation |
| Clock change and fixed evaluation_as_of replay | Stable semantic result for fixed inputs/as-of; execution timestamp differs legitimately |
| Missing or unexpected diagnostic in negative fixture | Test failure, not a generic successful rejection |
| Timeout/interruption/malformed component report/stale run ID/report write failure | error/incomplete with preserved partial evidence, no stale pass |
| Unknown, absent, false, stale and unresolved values | Distinct report states and reasons; no silent certainty conversion |
| Network denied with local allowlisted context | Declared offline subset works; unsupported remote contexts rejected deterministically |

## Reproduction and release use

Retain exact source/lockfile revisions, actual input bytes or retrievable immutable sources, inventories/hashes, environment setup, commands, as-of value and component outputs. Public reproduction must not depend on private services, local absolute paths or unpublished context. Separate private owner/source evidence where necessary and qualify the public claim accordingly. Installing dependencies may use public sources; audit submission remains separate.

When implementation is selected, first pin the reconciled normative requirements and expected suite/profile, then implement this report schema/runner and its controls. Final v1 acceptance must use the actual candidate and exact owner inputs, not the current 0.6.7 baseline or a version-only substitution. Release selection and commit/push/PR/merge/tag/publication/deployment remain separately authorized actions.
