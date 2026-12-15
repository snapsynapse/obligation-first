# G5 source review and mapping limits

Reviewed December 14, 2026 against the [OASIS LegalRuleML Core Specification Version 1.0, 30 August 2021, OASIS Standard, authoritative HTML](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/os/legalruleml-core-spec-v1.0-os.html). This pins the dated standard edition. Section 3 supplies the vocabulary. Section 4 provides non-normative illustrations. Section 7 defines XML conformance. Neither the OF records nor these tests establish XML validity, legal outcomes, endorsement or reasoning-engine interoperability.

## Traceability

| OF assertion | OASIS section and construct | Representable part and boundary |
|---|---|---|
| Requirement | §3.4 Obligation, §4.2.3.1 | Direct at operator level. A reader must return a book. No determination of fulfillment, violation or bearer equivalence. |
| Restriction | §3.4 Prohibition, §4.2.3.1 | Direct at operator level. A reader must refrain from renewing a held book. Preserve polarity when encoding the act. |
| Permission | §3.4 Permission and Right, §4.2.3.1 | Direct for explicit permission to renew. The OF type alone cannot establish weak versus strong permission, a right or a duty on another actor. Silence cannot supply the record. |
| Reparation | §3.4 Reparation, PenaltyStatement and PrescriptiveStatement, §3.6 appliesPenalty, §4.2.3.2 example 10 | Approximation. The OF duty to file a late notice points to the primary return duty. LegalRuleML uses a link from a sanction statement to a prescription. Encoding needs the two statements and their relationship. No one-to-one class equivalent, automatic penalty, ordered fallback or finding of violation follows. |
| defeats | §3.4 Override and OverrideStatement, §4.2.1 example 1 | Approximation. Archive priority over the default is directional. Translate only after identifying the corresponding rules and applicable context. A Term can carry several rules. OF transitivity does not establish an OASIS inference rule. |
| rebuts | §3.4 Override, §4.2.1 | OF refinement. Permission for staff opposes the renewal prohibition. An override alone loses this distinction. No direct subtype mapping established. |
| undercuts | §3.4 Override, §4.2.1 | OF refinement. A closure takes the deadline outside scope. It need not assert an opposite outcome. Preserve the condition explicitly or report loss. No direct subtype mapping established. |

The generic OF Obligation can express an undetermined operator. Translating it to a positive requirement would invent evidence. The published OF crosswalk also calls this class abstract. The concrete unclassified branch in the obligation schema and the protocol's unknown-operator rule govern the current behavior.

## Steward decision and evidence boundary

Sam approved the documentation and attribution corrections on December 14, 2026. Preserve OF semantics, vocabulary, shapes, directional checks and unknown states. The [crosswalk](../../crosswalks/legalruleml.md) records the comparison. The [roadmap](../../../ROADMAP.md#legalruleml-interoperability-for-v1) records the subsequent December 14 approval of the [exchange demonstration](../../legalruleml-exchange/README.md) as a required part of G5. The eight gates remain in effect.

Earlier OF materials cited §5.3 for the quartet and §7.4 for subtypes. Section 5.3 concerns syntax. No §7.4 appears in this edition. Section 4.2.1 illustrates strength and priority separately. A priority pair cannot choose between the two OF refinements. The public v0.6.8 package predates this correction. The [next-package patch](g5-release.patch) carries the changes for files bound to that package. Recheck all current surfaces and hashes on integration.

[Worked tests](alignment.mjs) use 11 synthetic OF records, including an unclassified obligation. They check exact expanded IRIs, shapes, JSON-LD round trips, graph validity and input preservation. Removing the violation trigger, targeting the same duty, dropping a defeat target and introducing three cycles must fail for their respective reasons. The tests cannot determine whether text supports a particular edge or execute rule priority.

## Package integration evidence

The [patch](g5-release.patch) targets PROTOCOL.md, both LLM discovery texts, docs/agents.json and the description in schema/obligation.schema.json at 58f4751. Its SHA-256 is `82737bc67650e9cd81ffbb42cb29fd125cdab6573adde7c2b097f3f6ffa28bc0`. Run this applicability check only at that baseline. The v0.6.9 draft already incorporates the patch.
Literal
```bash
git apply --check --whitespace=error reference/reviews/v1-local-2026-12-14/g5-release.patch
```
In a disposable source copy, the patch applied and the schema mirror was copied from the source. After refreshing MANIFEST.yaml, the mirror, hash, documentation example and alignment checks passed. The schema equals its predecessor after excluding only the top-level description. The JSON-LD context and all historical package bytes stayed unchanged.

The projected contract check correctly failed against v0.6.8. Its only errors were the five changed inputs in both manifest.json and sha256.txt. The v0.6.8 package retains those hashes. The v0.6.9 preparation applied the patch before version synchronization and copied the description into the schema mirror. Repeat the source review if a mapping changes. Preserve the historical notes and dated feeds.

## Approved exchange scope

The [roadmap demonstration](../../../ROADMAP.md#legalruleml-interoperability-for-v1) extends the evidence from documentation to tested exchange. Compact XML checks must cover the pinned schema and §7 conditions 1 and 2, including prefix handling, collection order, expanded identifiers and unique keys. Section 7 also distinguishes implementation conformance. Passing three examples would justify only a bounded exchange claim for the demonstrated subset. A rule engine, full implementation conformance and legal accuracy each need separate evidence.
