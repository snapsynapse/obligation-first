# Identifier continuity and HTTP verification

Scope: F06 separates local identifier continuity from HTTP acceptance. The reviewed-removal exception and existing baseline/Tombstone protections retain their established outcomes. This tooling adds no hosting duration, uptime, support or maintenance commitment. It does not change adopter data, routes, schemas or historical releases.

## Local result

The established validateIdentifierContinuity function still returns its original failure array. The opt-in validateIdentifierContinuityDetailed function returns two independent fields:
- local contains scope=local-identifier-continuity, status (pass or fail), the unchanged failures and reviewedRemovals.
- http always contains status=unverified and a reason explaining that local continuity performs no live HTTP verification.

When local validation passes, reviewedRemovals labels the baseline's explicit exceptions with disposition=reviewed-removal and scope=local-only, retaining the identifier, review date, reason, replacement disposition and any replacement targets. A failed local run does not label exceptions as accepted. A replacement disposition of none still permits no replacement targets. The replaced disposition still requires different active replacement records. An existing baseline Tombstone cannot disappear or reactivate, including through the reviewed-removal exception.

Local continuity does not infer relocation from IDs, replacement relationships or serving-path changes. A retained record, valid Tombstone or reviewed-removal exception can pass locally while its URL is absent or unverified. An HTTP observation can support a redirect claim while local continuity fails. Neither result overrides the other.

The standalone check-identifier-continuity CLI labels its result as local, prints accepted reviewed removals as local-only, and prints Live HTTP verification: unverified on both validation paths. Writing a baseline likewise supplies no HTTP verification. Existing validation exit statuses are preserved. The composed conformance result exposes identifierContinuity with the same two fields, and its CLI displays the unverified HTTP state. No HTTP check is silently added to the F05 local check inventory.

## HTTP observation evaluator

The reusable evaluateIdentifierHttpAcceptance function in scripts/lib/identifier-http-acceptance.mjs evaluates supplied direct GET observations. It issues no network requests. Its status is pass, fail or unverified, with scope=supplied-http-observations and stable diagnostic codes. A pass is limited to the supplied observations; this function does not authenticate their origin or freshness, make a new live observation, or establish local continuity.

A claim supplies kind (relocation or retirement), the old id and the intended expectedRecord. A relocation also supplies destination. The old and destination serving URLs must use HTTPS without credentials. URL fragments remain part of record identity and the declared redirect destination, but are stripped when matching actual HTTP request URLs. The intended record is an explicit input, not inferred from a redirect or slug.

Observations contain old and, for relocation, destination. Each response supplies requestUrl, responseUrl, method=GET, redirectMode=manual, an integer status and headers with lowercase names. Representation responses also supply the raw body as a string. A transport failure can be recorded as error instead. The caller supplies the existing loaded schema validators through the schemas option. No new record schema is introduced.

Relocation requires a direct 301 at the old URL, a Location resolving exactly to the declared destination, and a separate direct 200 at that destination. Its JSON/JSON-LD representation must be schema-valid and equal to the intended active record. Object property ordering is immaterial; record values and array ordering must agree. A missing/wrong redirect, unintended record, unresolved destination, additional redirect hop or silently followed response cannot pass. This bounded evaluator does not implement general redirect-chain collection.

Retirement requires a direct 200 with a schema-valid Tombstone preserving the old @id and matching the intended Tombstone record. It is checked as retirement evidence, never as proof that a relocation redirect exists. A reviewed-removal disposition is not an HTTP claim and cannot produce HTTP acceptance. A 404/410 at the old URL remains a failed requested route/representation claim even if reviewed removal passes locally.

Missing observations, transport failures, HEAD-only observations, absent manual-redirect evidence, missing representation bodies or missing schema validators remain unverified. Observed wrong statuses, mismatched URL bindings, missing/wrong Location, invalid JSON/MIME/record shapes and unintended representations fail. Neither status is converted to a pass by a local exception.

## Boundaries and verification

F09 owns later live route collection, full endpoint inventories and adopter integration. F10 owns the final report and evidence binding, including input identity, observation provenance/recency, completion and unavailable manual evidence. This F06 change supplies local labels and a bounded reusable evaluator with synthetic fixtures; it does not claim hosted acceptance or complete either later tranche.

Run the existing continuity suite, which now imports the focused HTTP/reporting boundaries.

Literal
```bash
node scripts/test-identifier-continuity.mjs
```

The 57 new boundaries cover local exception compatibility, invalid replacement dispositions/targets, Tombstone protection, independent HTTP states, exact 301/destination checks, missing/unavailable evidence, retirement representations, schema/body/MIME/URL errors, CLI outcome labels and unchanged inputs. The conformance fixtures also assert that successful local runs retain an unverified HTTP result. No network request occurs in these fixtures.

The implementation-only verification receipt is [stored separately](reviews/identifier-continuity-http-2026-12-09.json). Earlier uncommitted protocol/review documentation retains its known v0.6.7 release-digest mismatch and is excluded from that tested candidate and the scoped implementation commit. Historical release packages remain unchanged.
