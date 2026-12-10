# Record warning diagnostics

Scope: F04 namespace hygiene and F12 authority-basis self-reference. These diagnostics are advisory. They do not reject records, change schema/graph/JSON-LD failure arrays, authenticate sources, or decide evidence adequacy. The default vocabulary, accepted schemas, existing errors and all record bytes remain unchanged.

## Entry points and structured results

The adopter record CLI and JSON-LD round-trip CLI print each advisory as `warning [CODE]` separately from failures. Warnings do not contribute to their failure counts or exit status. Empty inputs and existing invalid records retain their prior failures.

`validateAdopterRecordSetDetailed` returns the existing shapeFailures and graphFailures plus a warnings array. `validateJsonLdRecordsDetailed` returns failures and warnings separately. Each warning carries severity=warning, a stable code, record-relative rel, JSON Pointer and message, plus the expanded iri/term or reference target where relevant. These results are JSON-serializable building blocks for the later conformance report, not a new report format or conformance award.

The established synchronous validateAdopterRecordSet and failure-array validateJsonLdRecord/validateJsonLdRecords APIs retain their original return shapes and behavior. Their detailed counterparts explicitly opt into advisory collection. Shape-only and graph-only checks do not become full JSON-LD validators merely because their CLI also displays warnings.

## F04: OF-WARN-UNMAPPED-VOCABULARY

Warn when an undeclared JSON-LD property key expands by fallback through the canonical Obligation-First default vocabulary. Explicit term definitions, compact/absolute IRI keys and explicitly mapped extensions do not receive this warning. Report the expanded IRI and escaped property pointer.

Effective node, property-scoped, type-scoped and nonpropagating contexts determine mappings. Map labels, JSON-LD keywords, property values and JSON literal contents are not treated as property names. Context processing uses the installed jsonld processor's context and ContextResolver helpers, with boundary tests covering scope/reversion, maps and protected terms. This intentionally depends on those helpers in the lockfile-resolved jsonld version; dependency upgrades must run the boundary suite. No new dependency or network context retrieval is introduced.

Only the existing canonical context loader is used. If context processing is invalid or unsupported, the advisory scan does not guess mappings; the established JSON-LD validator retains responsibility for its original failure. Absence of this advisory is not proof of complete context or semantic validity. Existing core-remap and unsupported-remote-context errors are not suppressed or downgraded.

## F12: OF-WARN-AUTHORITY-SELF-REFERENCE

Inspect authority_basis.instrument_ref on compact of:Authority records. A syntactically valid absolute reference warns when it exactly equals the Authority ID, or attaches a fragment to that same fragmentless ID using exact string identity. IDs already identifying a fragment are not conflated with different fragment-identified nodes in the same document. Different documents, prefix collisions and ordinary document-section fragments are not self-references under this comparison. URI aliases are not inferred or normalized into identity.

The warning asks for source review and explicitly does not determine evidence adequacy. Additional citations and alternate basis entries remain preserved and do not become an assertion that support is absent. Existing malformed URI/shape and loaded-target-type errors retain their severity. No document is fetched, no evidence is labelled fabricated, and no legacy field is rewritten.

## Boundary proof

The record-warning regression script is imported by the existing hardening suite. It exercises effective contexts, explicit mappings and null terms, literal values, language/index/ID/type maps, graph/list/nest contents, pointer escaping, exact/self-fragment versus legitimate references, preserved independent failures, structured result serialization and both CLI exit-status paths. It also checks that inputs are not mutated. The original review counterexamples remain historical evidence of the previously missing diagnostics.

Run from the repository root.

Literal
```bash
node scripts/test-record-warnings.mjs
```

Implementation verification is recorded separately from the earlier documentation walkthrough. The existing uncommitted protocol corrections cause the known v0.6.7 release-digest mismatch; an implementation-only candidate must be validated against the unchanged committed protocol/release package before a scoped commit. Historical packages must not be edited to erase that mismatch. No report runner, schema expansion, hosted verification, source-owner acceptance or v1 release is supplied here.
