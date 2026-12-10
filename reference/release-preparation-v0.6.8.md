# v0.6.8 publication preparation

Date: December 9, 2026. Scope: Obligation-First local publication preparation, not public delivery or v1.0 acceptance. Input candidate: 462b229e26399c192068edfaa16677238892e01d, with nine local commits above origin/main 091b6081c92f992581639dfb4729ade157ef3746. Repository: https://github.com/snapsynapse/obligation-first . The [state record](release-preparation-v0.6.8.json) owns individual readiness outcomes and exact evidence. This record captures the local preparation before its self-containing commit. The steward subsequently selected commit, push, tag and release after tests and full review pass; exact private review receipts own the frozen candidate HEAD and verdict.

## Intended publication

The selected package remains v0.6.8, dated 2026-12-09, a draft reference specification with the unchanged v0.6 record contract. It is not a final v1.0 release. The generated package and authored notes are under docs/releases/v0.6.8/. All older release packages remain unchanged; only the unpublished v0.6.8 draft is regenerated during this preparation. The [F11 reconciliation](reviews/candidate-reconciliation-2026-12-09.md) records policy, governance, exact prior package bytes and final-v1 limits.

The proposed delivery path is a codex/publish-v0.6.8 branch and draft PR against main, exact-head CI and review, separately authorized merge and automatic Pages, then separately authorized signed v0.6.8 tag and GitHub Release. Release title: Obligation-First v0.6.8. Proposed named assets: manifest.json and sha256.txt from the generated package. The repository is a reference distribution; no npm or MCP registry publication is selected.

No branch was pushed, PR opened, workflow dispatched, tag created, release uploaded or site deployed during preparation. The planned branch is not yet created. Read-only checks found no open PR and no conflicting v0.6.8 remote tag or GitHub Release. Remote Test and Pages succeeded on the older main revision, not this candidate. Exact-candidate CI cannot be inferred from them.

## Local accessibility repair

The latest monthly live A11y run failed on December 7 with scrollable-region-focusable at two nodes. A purpose-built local scan reproduced the finding in the candidate homepage: the two code examples were horizontally scrollable and lacked keyboard focus. The local source now gives each a tabindex, named region and visible focus outline. Decorative byline dots are hidden from assistive technology and use the existing legible muted-text color.

The companion excerpt test previously matched an exact pre opening tag and failed after accessibility attributes were added. Its parser now permits attributes while still requiring exactly one marked excerpt and exact JSON equality with the preserved companion record. No teaching record, legal date or payload changed.

Axe 4.12.1 with Puppeteer 25.16.0 reports a passing major-findings gate on the final candidate homepage: zero violations, incomplete items and scan errors. This is a local single-page automated result, not a new live scan, full-site WCAG claim, manual browser/device acceptance or deployment evidence. Before/intermediate scan states and their limitations are retained in the preparation receipt. The temporary loopback server was stopped.

## Independent review gate and prior incomplete attempt

The required local simplicity runner was invoked against the complete committed change set, base 091b6081c92f992581639dfb4729ade157ef3746 and head 462b229e26399c192068edfaa16677238892e01d. It exited 3 before model invocation with binary or oversized context: reference/reviews/v1-g2-g4-g8-2026-12-09/inventory.json. There was no model verdict, confirmed code finding or review pass. No cloud adapter or paid call was used.

The installed simplicity-review skill requires the shared runner before PR creation and says: "Exit 3, incomplete: repair the reviewer, context, configuration, or evidence problem" and "do not publish." It provides no skip path. The steward subsequently selected the bounded-packet repair, Devstral primary and Qwen adjudication. The packet must be reviewed without dropping original evidence or silently truncating source. A reviewer failure must not be converted into product changes or approval. The separately scoped simplicity-review repair introduces bounded coverage, not an exemption. Its original incomplete result remains evidence.

Before delivery, resolve that capacity issue, review the entire intended committed change set, retain qualified verdicts and disposition of every confirmed finding, and include the final accessibility repair and any preparation metadata in the reviewed HEAD. A partial-file review is not a substitute for the complete PR scope.

## Local verification

The exact source archive of the committed candidate had no node_modules directory. It installed successfully with npm ci --offline --ignore-scripts --no-audit --no-fund from the existing public-package cache and passed the full suite. The initial accessibility candidate added only the homepage and excerpt-parser overlays to that archive and passed the full suite. The subsequent publication-wording tranche updates the README, site, discovery/status and feed copy and regenerates the unpublished v0.6.8 package. Its final canonical suite, overlay hashes and focused checks are recorded in the [verification receipt](reviews/publication-validation-2026-12-09.json) and [state record](release-preparation-v0.6.8.json). Node is v26.14.0 and npm 11.21.3. This does not prove a Node 20 CI run, cold network installation, all G1 onboarding criteria or final three-adopter compatibility.

The original failed test and all accessibility outcomes remain distinct from final verification. Normal contracts, mirror, hash and search gates preserve the generated package and historical artifacts. No frozen guide, sidecar, schema shape, context mapping, original example, adopter checkout or dependency graph changes in the accessibility repair.

## Ordered remaining actions

1. Resolve the independent-review packet capacity issue and review the full final committed candidate, including the accessibility repair. Keep retained review evidence intact.
2. Review the prepared v0.6.8 draft-reference publication wording and regenerated package. The public source now describes a draft reference specification without claiming completed publication; the final v1.0 gates remain pending. Any further pinned edit requires regeneration and review of that exact revision.
3. Stage explicit reviewed paths, run staged publication hygiene and whitespace checks, and commit any remaining selected local preparation. Re-fetch and verify no remote divergence or version conflict.
4. With explicit delivery authority, push the selected branch and open the prepared draft PR. Run required exact-head Test CI; the main-push-only endpoint probe and Pages are later evidence. Do not merge on old-head results.
5. After separately authorized merge/delivery, verify exact merged source, Test and Pages. Run the complete endpoint verifier and, for a selected tagged release, the hosted byte verifier with exact tag and commit. Matching a version marker is not deployment provenance.
6. With explicit tag/release authority, create the signed v0.6.8 tag and GitHub Release with the reviewed notes and named manifest/checksum assets. Verify tag identity, assets, hosted bytes and source archive. Keep browser/device, provider provenance and legal/human acceptance separate.

Contribution governance remains applicable, including the external-adopter-conditional 14-day window, changelog disclosure and migration notes. No adopter survey or governance waiver is supplied. Final v1.0 G1-G8 remain pending. No maintenance or service commitment is introduced.
