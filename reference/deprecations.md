# Deprecations

## violationOf: new-authoring deprecation selected

Decision date: December 9, 2026. Status: steward-approved documentation for the next release candidate; assigned to the local v0.6.8 draft reference candidate; no publication claimed. The historical v0.6.7 package remains unchanged.

Use `triggers_on_violation_of` on a Reparation to identify the primary Obligation whose violation triggers that secondary duty. For new authoring, do not add `violationOf`. A consumer can traverse the explicit trigger relationship in reverse without a second asserted predicate.

The older documentation called `violationOf` both symmetric and inverse while giving conflicting direction descriptions. This deprecation does not choose a new interpretation for legacy assertions, infer inverse triples, or authorize automatically converting those assertions. A legacy dataset that uses the field needs source-aware review before migration.

Preserve the existing `https://w3id.org/of/v1/violationOf` identifier, context mapping, schema acceptance, vocabulary documentation, fingerprint handling and existing record bytes. No schema rejection, new warning/error, data rewrite, field removal or implementation change is introduced. Removal or stricter acceptance requires a separate compatibility and versioning decision under the protocol and accepted v1 stability contract.

### Compatibility evidence

The [compatibility receipt](reviews/v1-g2-g4-g8-2026-12-09/f02-compatibility.json) records exact fetched revisions and search scope. No assertions were found in current fetched export trees or export-path history reachable from local refs for Obligation-First examples, EveryAILaw, PubLedge and AI Incident Law. No adopter script references were found in the checked current or historical script paths. Obligation-First fingerprint handling retains the field and remains unchanged.

The [live receipt](reviews/v1-g2-g4-g8-2026-12-09/f02-live-compatibility.json) retains URLs, response status, byte lengths and hashes for three indices and all 18 named aggregate files, declaring 1240 records in total. None contains a `violationOf` property. This covers the three known adopters, not every external consumer, unpublished dataset, unreachable historical revision, or separately served record URL. It does not establish a complete hosted byte audit.

The documentation-only decision is compatible within that scope because existing data and acceptance behavior are preserved. It does not claim that the currently missing graph consistency checks have been implemented. The later F05/F07 checks and F10 report runner have their own local receipts; none rewrites or infers legacy violationOf assertions or establishes final G2/G4 acceptance.
