# Legacy hearing and directional inverse boundaries

Scope: F07 records and tests existing acceptance behavior. This tranche changes fixtures and documentation only. It does not change validators, schemas, contexts, adopter records or release-pinned artifacts. Source/legal acceptance and final v1 gates remain separate.

## Hearing and issuance

Proceeding heardBy is the current hearing-authority spelling. Proceeding issuedBy retains its legacy v0.5 hearing-authority meaning. Both accept scalar or array references to loaded Authority records, and both retain the existing missing-target and wrong-type diagnostics. Omitting both hearing predicates still fails the Proceeding schema; malformed URI values still fail shape validation.

The legacy spelling is accepted without rewriting it. Its JSON-LD expansion remains of:issuedBy; heardBy expands as of:heardBy. The graph checks Authority targets for both spellings. These structural checks do not authenticate a body's hearing competence or infer the legal role from the name alone.

Instrument and Determination issuedBy retain issuer/promulgator semantics. Adding heardBy to either produces the existing invalid-field-domain diagnostic; it is not another issuer alias. Their issuedBy target checks remain in force. No dual-spelling reconciliation policy or requirement is added by these fixtures.

## Directional checks

| Published forward field | Required matching target reference | Intended inverse diagnostic | Accepted without the forward field |
|---|---|---|---|
| Instrument hasTerm | Term parent_instrument includes that Instrument | OF-GRAPH-HAS-TERM-INVERSE | A valid Term parent_instrument alone |
| Term creates | Obligation created_by includes that Term | OF-GRAPH-CREATES-INVERSE | A valid Obligation created_by alone |
| Determination recognizes | Obligation recognized_by includes that Determination | OF-GRAPH-RECOGNIZES-INVERSE | A valid Obligation recognized_by alone |
| Determination imposes | Obligation imposed_by includes that Determination | OF-GRAPH-IMPOSES-INVERSE | A valid Obligation imposed_by alone |

These checks run when a forward reference is published. A missing or disagreeing target back-reference fails with the intended inverse diagnostic. Scalar forward references and permitted array back-references retain their existing acceptance. Term parent_instrument remains scalar under its schema.

A missing forward target produces the existing missing-local-reference diagnostic. A wrong-type forward target currently produces both wrong-reference-type and the applicable inverse diagnostic when its back-reference is absent. The fixtures preserve that existing diagnostic combination rather than changing the validator to suppress one error.

A parent/grounding-only assertion does not require the parent/source record to publish a corresponding forward list. Independent checks still apply: local reference resolution and target type, the required Term parent, the Obligation's required grounding and other record shapes. Validators do not infer a missing forward assertion, invent a reciprocal relation or rewrite legacy data.

## Check coverage versus capture

The existing [graph mutation inventory](../tests/fixtures/graph-rule-mutations.mjs) supplies paired cases for all 28 graph diagnostics. Its [runner](../scripts/test-graph-rule-mutations.mjs) requires exact diagnostic-code coverage across shared, example and adopter paths. F07 supplements that inventory with [real-schema boundary fixtures](../scripts/test-legacy-directional-boundaries.mjs), not a replacement graph framework.

The [independent relation coverage test](../scripts/test-relation-coverage.mjs) discovers IRI predicates from schemas/context and requires fingerprint capture or an explicit exclusion. It also mutates captured targets to prove exact-edge digest retention. Fingerprint capture is not evidence that a predicate has generic local domain/range/inverse validation.

Within this F07 scope, issuedBy/heardBy and the four forward/back-reference pairs above receive the graph checks described here. By contrast, grounds, triggers, violationOf, related_to, sameAs and describesSameEntityAs are fingerprint-captured without generic local target resolution by the shared graph validator. The new fixtures preserve that distinction using unresolved synthetic targets. Other tooling may check particular uses separately. This is a bounded classification, not a claim that every captured predicate has identical validation scope; exactMatch, for example, already has a specific category-membership guard.

## Verification

Run the graph mutation gate, which now imports the F07 boundary fixtures.

Literal
```bash
node scripts/test-graph-rule-mutations.mjs
```

The 69 new fixtures use actual repository schemas and run through shared detailed graph validation, adopter shape/graph validation and the example graph path. Positive hearing cases also exercise exact JSON-LD predicate expansion and round trips. Every fixture checks that its input remains unchanged. Missing inverse checks are isolated from unrelated Obligation grounding failures where possible; independent schema failures are asserted explicitly when required fields are removed.

The [implementation-only verification receipt](reviews/legacy-directional-boundaries-2026-12-09.json) binds the tested source and full-suite output. Earlier uncommitted protocol/review edits retain their known v0.6.7 release-digest mismatch and remain excluded from this scoped commit. No hosted, legal-currentness or v1 conformance award follows from these local fixtures.
