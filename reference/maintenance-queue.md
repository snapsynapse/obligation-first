# Maintenance queue
Date: 2026-11-27. Scope: Obligation-First maintenance records and recovery-backed branch retirement.
## Current direction and remaining gates
Maintenance-only includes bounded security, compatibility and evidence-backed adopter corrections. INTENT.md remains authoritative. Issues [4](https://github.com/snapsynapse/obligation-first/issues/4) and [6](https://github.com/snapsynapse/obligation-first/issues/6) are closed for their delivered engineering scope. A future shared extension still needs demonstrated second-adopter production information loss and semantic/compatibility decisions. Predecessor legal history and unknown operative/enforcement states still need sufficient source-owner evidence. Closed engineering issues do not supply that evidence or renew human dates.
## Completed code delivery
The signed v0.6.7 security release was delivered through [PR23](https://github.com/snapsynapse/obligation-first/pull/23), merge 2fb2e1accffdb1e633ec9979bcc29a6f96a8e95f. Later [PR33](https://github.com/snapsynapse/obligation-first/pull/33), merge baf93bbc0cfa575e71d86e174cf09c441b2987ae, delivered the single-pass XML decoder, bounded production-search requests and maintenance-only direction. PR33 explicitly supersedes the old handoff-maintenance code. Do not merge or cherry-pick that obsolete implementation over current main.
The decoder preserves nested escapes, handles XML/numeric apostrophes, trims sitemap locations and decodes canonical hrefs before comparison. The current production checker rejects noncanonical targets before requests and bounds redirects, bodies, sitemap/page counts and total requests. DNS resolution remains inside native fetch, so mixed DNS answers and rebinding are outside its documented contract. The current scripts include local adaptations; historical byte equality with upstream asset v7 is not a current claim.
This record migration supplies no fresh hosted production-search observation, package publication or legal-source acceptance. It does not change schemas, version, release artifacts or verification dates.
On December 14, 2026, [PR40](https://github.com/snapsynapse/obligation-first/pull/40) delivered the conditional local API exporter containment follow-up. Signed commit `dd30ad7d0fe29f0b8a65fb697afece6f6caa5295` is an ancestor of merge `582e76e5f8de58afe4e6cdfa693d27f703a1785b`, with an identical source tree. The exporter now rejects unsafe aggregate kinds, record and companion directory names, symlinked generated paths, and forged aggregate index paths. Regression controls preserve outside-root files across rejected cleanup, write and validation cases; valid exports remain supported. Local `npm test` and staged publication hygiene passed. [PR Test](https://github.com/snapsynapse/obligation-first/actions/runs/49345469544), [exact-merge Test and post-deploy canonical probe](https://github.com/snapsynapse/obligation-first/actions/runs/49346199347), and [Pages](https://github.com/snapsynapse/obligation-first/actions/runs/49346199411) passed. The output roots themselves remain caller-selected; these checks do not protect against concurrent hostile filesystem path replacement. No remote-input exploit was established. The Pages and canonical-route checks do not test adopter use of this local API or establish a new package release.
## Preserved November 18 preparation evidence
The original candidate tip is 83eb1b07e15521c9381941845b7f8f509ac1fc37. Its original queue recorded a decoder regression that failed on the earlier chained decoder and passed with the single-pass decoder, seeded canonical-negative controls, and a full local npm test pass. Those are dated preparation observations, not a new test run here. The old temporary test-log path is not a durable receipt and is not required for resumption.
The original queue also named historical commits 77145ea664efe06585b83c0362ae043abb666a4d (agent-rule documentation) and 38fb5a7c25202f2a4c64dc5c49f09fa14a630b7b (dependency repair). They are not ancestors of current main or the original candidate. Both are preserved with the original branch history in a self-contained bundle, independently restored and checked for object integrity. This preservation does not select their old content for reintegration. Existing worktree registrations, ignored evidence and unrelated working files remain outside branch retirement.
The cross-repository security review has moved to the private Foundation record portfolio/legal-graph/plans/code-security-review-2026-11-18.md and its November 27 verification receipt. The missing original raw audit directory was not recreated. Durable findings and source-status corrections live in that record; temporary handoffs remain continuity queues rather than historical archives.
## Remaining work and ownership
Cross-component source/human requirements remain in Foundation portfolio/legal-graph/plans/currentness-delivery-and-review-2026-11-08.md. That owner queue does not authorize new acquisition, paid inference, schema expansion or source acceptance. The caller-controlled output-directory follow-up in scripts/lib/adopter-kit.mjs is delivered by PR40 as described above; current trusted-literal producers do not establish a remote input path.
Further code work needs its own evidence and appropriate tests. Production checks, releases and deployment acceptance remain distinct from this documentation migration.

## December 9 v1 review implementation queue

The finding-by-finding review initially deferred these follow-ups. The steward subsequently selected F04 and F12 implementation with boundary fixtures and scoped local commits. Their local delivery is recorded below. F05 through F11 were subsequently selected and locally implemented; other follow-ups remain deferred. The accepted v1 contract remains authoritative; local diagnostics do not complete a v1 gate or authorize release/deployment.

### F04: Namespace-hygiene warning

Selected by the steward on December 9, 2026. Status: implemented locally and tested; no publication claimed. Owning decision: [provenance, extensions and conformance](decisions/provenance-extensions-and-conformance.md#december-9-warning-only-clarification). Review finding: [F04](reviews/v1-g2-g4-g8-2026-12-09/findings.md).

Implement a warning-only diagnostic for otherwise undeclared JSON-LD property keys that expand through fallback into the Obligation-First default vocabulary. Resolve the effective context at the property location rather than using a flat key blacklist. Accept explicitly mapped adopter extension properties. Preserve the default vocabulary, core-remap protection, record acceptance and exit status; this warning alone must not make a successful validation fail. Retain existing errors unchanged. No schema tightening, network context retrieval or adopter-record rewrite is selected.

Acceptance before calling the task complete:
- A valid record with an unmapped synthetic property emits a warning identifying the record/property and fallback vocabulary IRI, while retaining its original successful outcome.
- Explicitly mapped extension fields and known core terms do not emit this warning.
- JSON-LD keywords, property values and JSON literal contents are not mistaken for undeclared property names; nested/scoped-context cases follow the effective context.
- Existing core-term-remapping and unsupported-remote-context cases retain their errors; the new warning does not mask them.
- Structured and human-readable output distinguish warnings from errors and preserve warnings for the later conformance report.
- Focused regression fixtures and applicable existing gates pass; the later implementation selection is recorded in the local verification receipt.

Local delivery: [diagnostic contract](record-warning-diagnostics.md) and [implementation-only verification receipt](reviews/record-warning-diagnostics-2026-12-09.json). Both warning codes have scoped-context/reference, structured-output and unchanged-exit-status boundary evidence; report-runner integration is implemented in F10 below; final candidate acceptance remains separate.

### F05: Complete conformance invocation

Selected by the steward on December 9, 2026. Status: implemented and locally verified, unpushed. Review finding: [F05](reviews/v1-g2-g4-g8-2026-12-09/findings.md). Owning scope: Obligation-First conformance integration.

Provide one conformance entry point that composes the existing shape, graph, JSON-LD, naming-profile, export-parity and identifier-continuity checks, selecting applicable checks from an explicit input and requirement inventory. Add missing actual-record-to-profile matching: every emitted type and record ID must be checked against its declared entity naming rules, including actual suffixes and declared profile version ranges. A pattern accepting one sample identifier is not evidence that it matches the emitted corpus. Reuse existing validators and owner checks where their invocation and scope are verified; do not introduce a replacement validation framework.

Include aggregate, individual, companion, deprecated and Tombstone surfaces in the declared coverage, checking shape/graph applicability and representation agreement as appropriate. Required surfaces, record types, profiles, baselines and checks cannot be silently skipped. Detect absent required inputs, missing checks, vacuous/empty invocations and undeclared minted types. Apply the accepted F03 profile-driven Level 3 interpretation when that level is requested; do not infer Level 3 from schema or Level 2 success.

Acceptance before calling the task complete:
- A complete valid synthetic export passes the composed applicable checks, with each required check accounted for.
- A profile that accepts a sample identifier but rejects an actual emitted ID is rejected, including a mismatching served-file suffix case.
- Missing entity declarations, invalid naming rules/templates, incompatible declared version ranges and stale sidecars are detected with their intended diagnostics.
- Omitting or altering a required aggregate, individual, companion, deprecated or Tombstone surface is detected, while explicitly inapplicable surfaces have a recorded rationale.
- Missing required checks/inputs and empty runs cannot yield a conformance pass. Existing bounded diagnostics and warning/error distinctions survive composition.
- Exact final-candidate adopter compatibility is demonstrated in the later G7 tranche before a three-adopter acceptance claim. Local synthetic fixtures alone do not establish that outcome.

F05 selects integration and completeness of execution. F10 separately owns the final report format and evidence contract; this selection does not approve that entire draft design. Source/legal judgments, live route/byte/provenance acceptance and browser behavior remain explicit separate evidence. The steward subsequently authorized F05 implementation and scoped local commits, with no push. Local implementation commit: e314862b92176a1868e57dcdfb7eb9cfa48640f3. See the [invocation contract](conformance-invocation.md) and [implementation-only verification](reviews/conformance-invocation-2026-12-09.json): 57 boundary fixtures plus CLI exit checks and the full suite passed on the exact implementation candidate. Prior protocol/review edits remain outside that commit and retain their release-hash mismatch. No owner checkout mutation, release preparation, push or publication is authorized.

### F06: Identity continuity and HTTP acceptance

Selected by the steward on December 9, 2026. Status: implemented and locally verified, unpushed. The [protocol identity section](../PROTOCOL.md#id-federation-and-crosswalks) distinguishes relocation, retirement and reviewed removal. The existing reviewed-removal exception is retained, with explicit reason, review date and replacement disposition. No hosting duration, uptime or ongoing maintenance commitment is added.

Reconcile any implementation/reporting gaps against that documented distinction. Preserve existing baseline and Tombstone protections; do not tighten or remove the reviewed-removal exception by inference. Track local continuity and live HTTP acceptance independently. Route checks belong to the later endpoint/adopter tranche; no remote configuration, redirects, data rewrite or owner-checkout change is selected now.

Acceptance before calling any implementation complete:
- Existing valid Tombstone and reviewed-removal cases retain their accepted local outcomes; invalid replacement dispositions/targets and prohibited Tombstone removal/reactivation remain rejected.
- A reviewed-removal exception is labeled explicitly and does not award live HTTP acceptance for an absent or unverified old URL.
- Relocation acceptance verifies the old URL's 301 and intended destination separately from local identity/baseline checks; a missing route, wrong redirect or unresolved destination cannot pass that check.
- A live retirement representation is checked as a Tombstone, not mistaken for proof that a relocation redirect exists.
- Missing live evidence remains unverified/blocked when a live claim is requested; no uptime, duration or support obligation is inferred.
- Existing continuity tests are retained, and the selected focused local/reporting and supplied-HTTP-observation boundaries pass. No v1 or hosted acceptance is claimed.

Local implementation commit: 7db312c34211e8df1eca9d6aa377373c32191b4a (unpushed). The [continuity/HTTP contract](identifier-continuity-and-http.md) documents unchanged local decisions, explicit local-only reviewed-removal labels, unverified HTTP state and the independent no-network observation evaluator. The [implementation-only receipt](reviews/identifier-continuity-http-2026-12-09.json) records 57 new boundary cases, conformance result/CLI controls and a passing full suite. F09 live collection/adopter routes and F10 final report/provenance remain deferred. Release-pinned artifacts and earlier uncommitted protocol corrections are excluded from this commit.

### F07: Legacy and directional-consistency boundary fixtures

Selected by the steward on December 9, 2026. Status: boundary fixtures implemented and locally verified, unpushed. Preserve the behavior documented in [protocol graph validation boundaries](../PROTOCOL.md#graph-validation-boundaries). This is a documentation and boundary-coverage selection, not authority to make reciprocal publication mandatory or tighten record acceptance.

Add or identify focused fixtures that prove:
- A new Proceeding using heardBy passes, and a legacy v0.5 Proceeding using issuedBy retains its accepted hearing-authority meaning. Instrument/Determination issuer semantics remain unchanged.
- Each published forward list (hasTerm, creates, recognizes, imposes) accepts the matching parent/grounding reference and rejects a missing or disagreeing required reciprocal reference with the intended diagnostic.
- A valid parent/grounding-only assertion remains accepted without requiring the optional corresponding forward list. Applicable independent shape, grounding and target checks still run.
- Wrong-type or missing required targets remain rejected; validators do not invent a missing link or rewrite legacy data.
- Inventory/documentation distinguish graph-validated fields from predicates that are only preserved in fingerprints. Reuse the existing paired graph inventory where it already proves the boundary.

The steward subsequently selected these boundary fixtures with scoped local commits and no push. Local commit: 6df9c9ac0750b392fe19c9b84ac59ce1ff4edbc7 (unpushed). The [boundary contract](legacy-directional-boundaries.md) and [verification receipt](reviews/legacy-directional-boundaries-2026-12-09.json) record 69 real-schema cases across shared/adopter/example graph paths, hearing JSON-LD round trips and a passing full implementation-only candidate suite. Parent/grounding-only cases use the tested relation as the sole Obligation grounding field. No validator adjustment was needed. Existing compatibility, validator bytes, release-pinned artifacts and owner records are preserved; no source/legal or v1 acceptance is claimed.

### F08: Delayed or conditional replacement boundaries

Selected by the steward on December 9, 2026. Status: boundary fixtures implemented and locally verified, unpushed. The [Colorado worked example](delayed-replacement-colorado.md) and protocol distinguish enacted replacement from scoped operative effect. Preserve the existing wouldSupersede lifecycle guard; this selection does not authorize relaxing it or inventing new conditional-edge semantics.

Queue focused implementation review and boundary fixtures for:
- Proposed replacement uses wouldSupersede; an evidenced enacted replacement uses supersedes without automatically changing predecessor lifecycle, operation, enforcement or child-Term defeat.
- An enacted successor can coexist with a future-effective new duty and an independently supported operative old duty. Use synthetic support for the latter unless owner evidence establishes the actual legal state.
- Colorado general commencement, enumerated upon-passage exceptions and consequential-decision cutoff remain distinct; no misleading universal effective date or unreviewed current legal conclusion is produced.
- Unknown predecessor history remains unknown; a lifecycle-review warning cannot become an automatic correction.
- Historical proposal snapshots remain preserved, while a still-pending effect is retained as current scoped/conditional information.
- Conditional branch evaluation preserves scope, as-of, evidence dates, unknown/conflicted states and missing selected-branch evidence. Offline F14 results do not award production applicability acceptance.
- Identify any production serialization gap with exact real owner inputs and a consumer operation before proposing shared schema changes; retain the second-adopter production threshold and source-owner boundaries.

The steward subsequently selected the delayed/conditional replacement boundary fixtures with scoped local commits and no push. Local commit: 2be748e7996395265346871351bd0051431489a6 (unpushed). The [boundary contract](delayed-replacement-boundaries.md) and [verification receipt](reviews/delayed-replacement-boundaries-2026-12-09.json) bind 41 cases and a passing full implementation-only candidate suite. The existing lifecycle and qualified-time evaluators, wouldSupersede guard, original Colorado records and release-pinned artifacts remain unchanged. New Colorado scoped-date fixtures reuse the September 5 evidence boundary with an explicit December 9 scenario, retaining unknown predecessor history. No fresh source/legal conclusion or new Colorado condition is asserted. Owner export changes, production serialization, shared schema expansion, second-adopter evidence and release preparation remain deferred.

### F09: Complete endpoint verification

Selected by the steward on December 9, 2026. Status: implemented and locally verified, unpushed. The [endpoint verification scope](endpoint-verification-scope.md) records promised-route coverage, existing CI/probe limits and required acceptance controls. The protocol's on-every-push claim was corrected during the initial walkthrough, before the implementation selection below. Workflow bytes remain unchanged; the selected probe implementation now uses complete GET/MIME/content/byte checks.

Reconcile every promised canonical context/schema, namespace/schema-index and vocabulary route with explicit expected MIME/content and immutable byte identity where applicable. Reuse the existing hosted verifier for its covered surfaces. Add missing probe/inventory coverage and boundary fixtures without treating HEAD 200 or a homepage version marker as full content, byte or deployment acceptance. Preserve separate reachability, MIME/content, byte-identity, provenance and browser claims.

Queue valid responses and negative controls for missing routes/inventory entries, wrong MIME/content, 200 error bodies, malformed JSON, redirect/network and byte mismatches. Record actual CI invocation conditions; later workflow integration must not claim PR/local runs prove live deployment. The steward subsequently selected endpoint implementation and boundary fixtures with scoped local commits and no push. Local commit: d70e0e86829dcd5748d23d2f96a1a8cdaab08d5d (unpushed). The [implemented verifier contract](canonical-endpoint-verification.md) and [verification receipt](reviews/canonical-endpoint-verification-2026-12-09.json) bind 51 synthetic boundary cases across 108 canonical routes and a passing full implementation-only candidate suite. Existing hosted-verifier transport/digest/tag helpers and supplemental inventories are reused. Local-checkout byte checks and exact immutable tag/revision checks remain separate; repository release artifacts, deployment provenance, browser behavior and upstream w3id acceptance are explicitly distinguished. No live endpoint run, workflow edit or dispatch occurred. Workflow changes, hosted acceptance runs, F10 final reporting, release preparation and deployment remain deferred.

### F10: Versioned conformance report

Selected by the steward on December 9, 2026. Status: implemented locally and tested; no publication claimed. The [selected implementation brief](reviews/v1-g2-g4-g8-2026-12-09/report-contract.md) owns report scope, required evidence and failure controls. The steward subsequently authorized this implementation and scoped local commits, with no push. F05 owns completeness of check execution; F10 binds and reports its evidence rather than creating a second validator.

Deliver a versioned machine-readable report and concise human summary with exact spec/verifier/input identities, relevant dirty-state content, requested level, required/actual checks, explicit evaluation as-of, warning/error distinctions, pending manual review, unsupported behavior, limitations and completion state. Preserve privacy and portable source/input labels. The report must not imply legal certification, human attestation, hosted acceptance or deployment provenance from unrelated local checks.

Acceptance includes a complete good run; intended-diagnostic positive/negative fixtures; omitted required input/check/surface; empty or shrinking inventories; dirty or changing inputs; fixed-as-of replay; unsupported profile/range; unavailable manual evidence; missing/unexpected diagnostics; timeout/interruption; malformed or stale component reports; and failed/aliased output writes. None of the incomplete/error cases may leave a valid-looking successful conformance receipt. Keep unknown, absent, false, stale and unresolved states distinct. Warning-only F04 findings must not independently change a successful exit into failure.

Local implementation commit: 2b520f7cb41d0f253e960f4c56d8bce6a01b4d5a (unpushed). The [implemented report contract](contracts/conformance-report-v1.md) defines versioned report/request schemas, independent inventories, retained exact spec/verifier/input/dependency bytes, explicit as-of, pending/manual/unsupported outcomes, offline Node API denial, component binding, safe output and portable private replay. The [implementation-only receipt](reviews/conformance-report-runner-2026-12-09.json) binds 62 boundary controls, an 81-check/fixture complete synthetic report and the passing full candidate suite. Warning-only diagnostics remain advisory. Clean-checkout onboarding, actual v1/three-adopter acceptance, authenticated human attestations, hosted/provider/browser evidence and release preparation remain separate. Earlier protocol/review edits and their known release-digest mismatch remain uncommitted; no release-pinned artifact changed in this tranche.

### F11: Candidate documentation and discovery reconciliation

Selected by the steward on December 9, 2026. Status: selected and locally prepared as the v0.6.8 draft reference candidate; publication and final v1.0 evidence remain separate. The [selected reconciliation brief](v1-candidate-reconciliation.md) owns the source inventory, policy and acceptance limits. No maintenance guarantee is required or to be introduced.

Reconcile protocol, README, LegalRuleML crosswalk, hand-authored site/structured data and machine discovery together against the accepted eight gates. Remove the old twelve-month parallel-maintenance promise and superseded external adoption/certification/feedback/SHACL/w3id prerequisites from new current-facing candidate wording. Keep external follow-ups and demand-triggered SHACL accurate without adding dates, cadence, support, uptime, hosting-duration or ongoing maintenance obligations.

Preserve historical releases, frozen receipts, source/legal evidence and contribution-governance requirements, including the conditional notice/changelog/migration obligations. A new candidate must bind revised pinned sources through the normal packaging and validation flow; never fix the present protocol digest mismatch by rewriting v0.6.7. Queue coherent candidate diff/claim review, historical-byte checks and applicable gates for later selection. No version/date, package regeneration, implementation, workflow, commit or delivery action is selected now.

### F12: Authority evidence self-reference warning

Selected by the steward on December 9, 2026. Status: implemented locally and tested; no publication claimed. The [authority decision clarification](decisions/authority-text-and-scope.md#december-9-authority-evidence-validation-clarification) and protocol describe actual structure/URI/loaded-target checks. Source review determines evidence adequacy; no automatic fabrication judgment is selected.

Implement a warning-only diagnostic for a clearly self-referential authority-basis reference, such as an Authority record citing its own IRI plus a fragment as instrument_ref. Define the exact comparison and diagnostic scope during implementation review. Identify the record, property and self-reference relationship; do not claim that the referenced material is fabricated or legally insufficient merely from syntax. A warning alone must preserve validation success and exit status. No source fetching/authentication, blanket rejection of fragment URLs, schema tightening or automatic evidence rewrite is selected.

Acceptance before calling the task complete:
- The retained synthetic self-fragment case emits the intended review warning while preserving its otherwise valid outcome.
- A source URL with a legitimate document-section fragment is not rejected or classified as fabricated merely for having a fragment.
- Explicit citations, separately supplied supporting evidence and existing basis alternatives remain preserved; the diagnostic does not imply that no other support exists.
- Existing malformed URI/shape and loaded wrong-target-type errors retain their severity and cannot be masked by a warning.
- Human and structured outputs retain warning/error distinctions and leave evidence adequacy to explicit source review.

Implementation and boundary fixtures were subsequently selected and completed locally. Any stronger rejection rule still requires separate source-meaning and compatibility review.
Local delivery: [diagnostic contract](record-warning-diagnostics.md) and [implementation-only verification receipt](reviews/record-warning-diagnostics-2026-12-09.json). Both warning codes have scoped-context/reference, structured-output and unchanged-exit-status boundary evidence; report-runner integration is implemented in F10 below; final candidate acceptance remains separate.

F11 execution inventory and evidence: [candidate reconciliation](reviews/candidate-reconciliation-2026-12-09.md). This candidate binds the accepted protocol/review documentation in a new package; historical packages are preserved rather than rewritten to erase the prior digest mismatch.
