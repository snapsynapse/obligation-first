# Canonical endpoint verification

Scope: F09 implements complete canonical-route verification using the existing contract inventory and hosted-artifact verifier's bounded GET, digest, immutable source URL and tag/revision checks. It does not change release-pinned artifacts, hosting configuration or workflows. No live endpoint run, release, deployment or upstream w3id filing was performed to implement this tranche.

## Coverage and source mappings

canonicalEndpointInventory reconciles canonical-origin release artifacts, all existing canonicalSupplementalArtifacts and every publicProbeInventory promise. The public probe inventory now explicitly includes the namespace page, schema-directory page and vocabulary HTML/JSON routes. The complete inventory currently contains 108 canonical routes, including all schemas/context, discovery/status files, namespace/schema/example/vocabulary indexes, current example documents/records, feeds and release-package surfaces.

Each route declares its exact URL, source path and accepted MIME types. Duplicate/conflicting mappings and an omitted promised probe route fail construction. A supplied inventory must exactly equal the independently rebuilt complete inventory; missing, extra, duplicate or altered entries fail before any requests. Empty inventories cannot pass. Source paths and URL mappings come from existing repository inventories, not guessed record slugs.

Repository release artifacts whose publication URL is on GitHub are listed separately in repository_artifacts with their excluded canonical-route claim. The existing verify-hosted-artifacts CLI remains responsible for full repository release-artifact verification. This verifier covers canonical site endpoints and their source mappings; it does not silently count a GitHub blob page as a canonical endpoint. Controlled canonical resolution remains separate from upstream w3id availability.

## MIME, content and bytes

| Route/document | Accepted canonical MIME |
|---|---|
| Canonical JSON-LD context and other .jsonld documents | application/ld+json |
| JSON Schemas | application/json or application/schema+json |
| Other JSON, including vocabulary terms | application/json |
| Landing/index HTML | text/html |
| Markdown examples/release notes | text/plain or text/markdown |
| Discovery, robots, security and digest text files | text/plain |
| Sitemap XML | application/xml or text/xml |
| RSS feed | application/rss+xml, application/xml or text/xml |
| Atom feed | application/atom+xml, application/xml or text/xml |

Parameters such as charset are normalized by the existing transport. MIME mismatches fail before body acceptance. A successful HTTP status alone is insufficient.

JSON must parse and match the expected source JSON content. The canonical context mapping and schema $id must identify their intended namespace/routes. Vocabulary term targets must be present and well formed. The release manifest must match the reviewed input manifest, including in immutable mode; a bad source manifest cannot become acceptable merely because the served copy agrees with it.

HTML requires the expected source title, HTML doctype and declared canonical-link identity. The schema index must link every schema; the namespace page must retain its context, schema and vocabulary links. The changelog landing page retains its existing GitHub canonical link. These are bounded content checks, not browser rendering or accessibility tests. Other text/XML routes require the exact expected document content; this is not a general XML-schema validator.

Every canonical body must match the expected SHA-256. Parsed JSON content can match while raw bytes fail, for example after a whitespace-only change. Namespace/schema-directory pages and other supplemental artifacts receive byte checks even when they are outside the release manifest. Pinned artifacts additionally retain their manifest digest requirements. Original packages are never regenerated to erase a mismatch.

## Invocation and evidence boundaries

The existing probe-public-endpoints CLI now performs the complete bounded GET verification instead of HEAD-only status checks. Default mode compares against source bytes in its checkout and explicitly labels source identity local-only. It does not establish that the checkout is clean or bind it to a tag; exact candidate/dirty-input binding belongs to F10. Every result distinguishes reachability, MIME, content and byte outcomes. Deployment provenance stays unverified; browser and upstream w3id checks are not run.

--list prints the complete URL inventory without networking. --version selects the package inventory, defaulting to package.json. --json emits JSON evidence to stdout. Exit 0 means every applicable canonical-route check passed, exit 1 means verification failed, and exit 2 indicates invalid usage or unreadable/malformed local inputs. No receipt file is written by the CLI.

For immutable mode, supply both --source-revision (a full 40-hex commit) and --source-tag (v followed by the selected version). The existing source-tag resolver must establish that exact tag/commit association before artifact requests. Expected bytes then come from immutable raw GitHub URLs, with pinned digests checked where applicable and supplemental digests computed from that immutable source. No mutable blob/main URL supplies expected bytes. This proves the tested tag/revision and byte relationships, not a signature attestation or provider deployment provenance.

Requests use manual redirects, 20-second request timeouts, a 2 MiB body limit and a three-redirect limit by default. Unexpected redirects and silently followed/misbound responses fail. An explicitly reviewed exact same-origin redirect can be supplied with --allow-redirect using FROM=TO; query values containing equals signs are outside this CLI spelling. Source redirects are not allowed in immutable mode. Missing Location, redirect loops, network errors, interrupted bodies and exceeded bounds fail. Reusable APIs accept fetchImpl for deterministic fixtures and explicit positive bounds; no network adapter is substituted in a live run.

Do not use a homepage version marker as byte or deployment acceptance. The unchanged Test workflow still invokes this probe only in its dependent main-push post-deploy job, after the existing version-string wait. Once this source change is delivered, that invocation will use the broader GET checks. PR/local tests and manual workflow dispatch do not run that live job. No workflow trigger, job or dispatch was changed here.

## Boundary verification

Run from the repository root. These tests use synthetic responses only.

Literal
```bash
node scripts/test-endpoint-verifier.mjs
```

The 51 cases cover all 108 current routes in good local/immutable runs, omitted/altered inventories, missing routes, MIME errors, 200 error bodies, malformed/mismatched JSON, schema identity, landing/index omissions, same-content byte drift, redirect policy/loops/misbinding, request timeout, body interruption/size, source-tag/revision mismatch, immutable source failures and reviewed-manifest mismatch. CLI inventory/usage paths are checked separately. The existing hosted verifier's regressions remain in use, and the hardening suite imports the new endpoint cases.

The [implementation-only receipt](reviews/canonical-endpoint-verification-2026-12-09.json) binds source hashes and full-suite output. Earlier uncommitted protocol/review documentation retains the known v0.6.7 release-digest mismatch and remains outside this commit. Synthetic verification is not hosted acceptance. Live endpoint runs, provider/browser evidence, final F10 reporting, release preparation and deployment remain separate actions.
