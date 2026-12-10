# Endpoint verification scope

Decision date: December 9, 2026. Scope: Obligation-First F09. The steward selected complete coverage of promised canonical routes, accurate CI descriptions, response-content/MIME checks and reuse of hosted byte verification where applicable. Implementation, new boundary fixtures and workflow wiring are queued for later. No endpoint requirements are waived and no live acceptance is claimed by this document.

## Preimplementation evidence boundary (December 9 review)

The Test workflow runs npm test on pushes to main, pull requests targeting main and manual dispatch. Its schema-jsonld-resolve job is conditional on a push to main and depends on the local validation job. It waits for the homepage to contain the package version, then invokes probe-public-endpoints.mjs. This wait is not an exact deployed-commit or byte-identity receipt.

The current probe uses HEAD, follows redirects and checks only final status 200 for publicProbeInventory. It does not check response MIME/body, and its inventory omits the namespace landing page and schema-directory page. These limitations do not remove those routes from the publication contract.

The existing [hosted artifact verifier](hosted-artifact-verifier.md) already supplies stronger GET/MIME/digest and source-tag/revision checks for its own inventory, including supporting documentation routes. Reuse it where applicable and reconcile inventories rather than duplicating those checks. It is not currently wired into npm test or the Pages workflows, and its synthetic regressions are not a live verification receipt.

Subsequent status: local F09 implementation is complete in d70e0e86829dcd5748d23d2f96a1a8cdaab08d5d. The [implemented contract](canonical-endpoint-verification.md) and [synthetic receipt](reviews/canonical-endpoint-verification-2026-12-09.json) supersede the probe limitation above for current source. The original observation remains dated evidence; no live acceptance is claimed.

## Selected coverage

| Route family | Required evidence |
|---|---|
| Canonical context | Successful GET, declared JSON-LD MIME, parseable expected context content and reviewed source byte identity where applicable |
| Every published schema | Successful GET at each canonical schema URL, explicitly documented appropriate MIME, expected schema identity/content and reviewed bytes |
| Namespace and schema-directory pages | Successful GET, declared HTML MIME and actual expected landing/index content rather than an error page served with status 200 |
| Vocabulary documentation | Explicit inclusion of the promised vocabulary routes and content/MIME/byte checks against the final candidate where applicable |
| Other declared probe/hosted surfaces | Reconcile discovery, status, examples and release inventories with the existing verifier; list applicable checks and any excluded claim explicitly |

Use one explicit final-candidate route inventory with exact expected content types and source mappings. Do not silently skip a route because it is not in the release manifest; supporting surfaces can bind to immutable source bytes through the existing hosted verifier. Keep controlled canonical resolution separate from upstream w3id redirect availability. No upstream filing or acceptance is selected here.

## Distinct acceptance claims

Reachability/status, response MIME/content correctness, reviewed byte identity, source tag/revision identity, actual deployment provenance and browser/accessibility behavior remain distinguishable. Report each tested claim and its evidence. An HTTP error page with status 200 cannot establish content correctness. A matching version string cannot establish exact bytes or deployment provenance. A local mirror check or synthetic network fixture cannot establish live acceptance.

## Deferred implementation and boundary fixtures

The [F09 maintenance item](maintenance-queue.md#f09-complete-endpoint-verification) owns execution work. Reconcile publicProbeInventory and promised-route coverage with the existing hosted verifier, add missing status/MIME/body checks where necessary, and describe actual workflow conditions accurately. Use bounded requests, explicit expected redirect behavior and immutable expected source identities consistently with the existing verifier.

Required controls include good responses, missing required routes, wrong MIME, HTML/error bodies returned as 200 for JSON endpoints, malformed/mismatched JSON, incorrect landing/index content, unexpected redirects, byte mismatch, network failure and omitted inventory entries. Prove that each defect fails its intended check and that valid final-candidate responses pass. Any later CI integration must preserve the distinction between local/PR checks, main-push reachability and exact-release hosted verification. A workflow change remains deferred; this scope does not authorize dispatch, release, deployment or owner-site mutation.

## Subsequent implementation selection

The steward subsequently selected F09 implementation and boundary fixtures with local commits and no push. Local commit: d70e0e86829dcd5748d23d2f96a1a8cdaab08d5d (unpushed). The [implemented verifier contract](canonical-endpoint-verification.md) supersedes the initial HEAD-only software observation above for this local source. The [verification receipt](reviews/canonical-endpoint-verification-2026-12-09.json) records 51 synthetic cases across 108 canonical routes and a passing full implementation-only suite. The new probe performs bounded GET/MIME/content/byte checks, with separate local-checkout and immutable tag/revision modes. Workflow bytes and invocation conditions remain unchanged. No live endpoint, source-tag acceptance, deployment, provider/browser or upstream w3id verification occurred. Release-pinned artifacts remain unchanged.
