# Obligation-First and LegalRuleML 1.0

This crosswalk compares the OF record model with the [OASIS LegalRuleML Core Specification Version 1.0, 30 August 2021](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/os/legalruleml-core-spec-v1.0-os.html). Section 3 defines vocabulary. The examples in §4 illustrate it. Section 7 sets separate requirements for XML conformance.

Use the mappings below to identify candidate correspondences. A Term may express several rules, and a summary may omit conditions. A record alone cannot always supply the rule structure needed for conversion. The [v1 roadmap](../../ROADMAP.md#legalruleml-interoperability-for-v1) describes the required v1 exchange test.

## Deontic operator alignment

| OF record | LegalRuleML construct | What carries across |
|---|---|---|
| `of:Requirement` | `lrml:Obligation` | Direct operator correspondence for a duty to act. |
| `of:Restriction` | `lrml:Prohibition` | Direct operator correspondence for a duty to refrain. Preserve the polarity of the act. |
| `of:Permission` | `lrml:Permission` | Direct operator correspondence for explicit permission. Its strength and any associated rights need separate evidence. |
| `of:Reparation` | `lrml:Reparation` with a prescription and a penalty statement | Approximation. OF records a secondary duty. LegalRuleML links two statements. |

See §§3.4 and 4.2.3.1 for the first three rows. A generic `of:Obligation` can represent a concrete position whose operator is unknown. Preserve that uncertainty. Mapping it to `lrml:Obligation` by name would turn it into a positive duty.

For example, a library requires a book to be returned and requires a late notice if that duty is violated. The OF notice duty points to the return duty through `triggers_on_violation_of`. To encode the relationship in LegalRuleML, identify the original prescription and the penalty statement, then link them through `lrml:Reparation` using `appliesPenalty` and `toPrescriptiveStatement` (§§3.4, 3.6 and 4.2.3.2, example 10). The trigger alone establishes neither a violation nor an applied penalty. The [gist binding](gist.md#reparation-gist-binding-v02) remains unchanged.

## Defeasibility alignment

LegalRuleML `lrml:Override` orders rules (§3.4 and §4.2.1, example 1). A translator must identify which rules correspond to the two Terms, which takes priority and when the conflict applies. Rule strength and priority are distinct.

| OF relation from A to B | Example | Limit of the mapping |
|---|---|---|
| `of:defeats` | Archive loan terms take priority over general loan terms. | Approximate rule priority only where A and B identify the relevant rules. OF transitivity does not establish a LegalRuleML inference rule. |
| `of:rebuts` | Staff may renew a held book despite a general prohibition. | OF specifies an opposing conclusion. Priority alone loses that distinction. |
| `of:undercuts` | A closure suspends application of a deadline. | OF specifies an exception to applicability. It does not assert the opposite conclusion. |

The last two relations each entail `of:defeats` under OF. A generic override does not tell a reader which refinement to restore. Preserve the distinction explicitly or report the loss. OF checks cycles across all three predicates. It does not infer legal conflicts from text.

## Proceeding strand

This comparison leaves proceedings, allegations, determinations, temporal qualifications and authority evidence unmapped. Preserve the originating record and its qualifications. An encoding link supplies no evidence that a claim was adjudicated or a remedy imposed.

## Recommended interop pattern

A Term or Obligation can already reference a separately available encoding with `executableEncoding`, `kind` set to `lrml` and a `uri`. The optional version can identify a revision. A pointer does not establish that the XML is available, valid or equivalent. A dedicated predicate remains deferred under roadmap item 14.

The synthetic Term below illustrates a different option, an adopter-defined link. Its JSON-LD context defines the extension locally. The XML namespace cannot serve as a remote JSON-LD context. The example checks the Term in isolation. A complete graph also needs the parent Instrument.

Literal
<!-- executable-example:start id="legalruleml-term" classification="synthetic-current" schema="term.schema.json" jsonld="roundtrip" -->
```json
{
  "@context": [
    "https://obligationfirst.org/v1/context.jsonld",
    {
      "lrml_encoded_as": {
        "@id": "https://example.com/vocab/legalRuleMLEncoding",
        "@type": "@id"
      }
    }
  ],
  "@type": "of:Term",
  "@id": "https://example.com/term/t1",
  "parent_instrument": "https://example.com/instrument/i1",
  "summary": "Synthetic provision with an adopter-owned LegalRuleML encoding link.",
  "lrml_encoded_as": "https://example.com/rules/r1.xml"
}
```
<!-- executable-example:end id="legalruleml-term" -->

The Term retains its permanent local identifier. The linked encoding has its own identity. The URL is illustrative.

## Evidence and limits

The [G5 review](../reviews/v1-local-2026-12-14/alignment.md) traces each claim to the dated standard. The [synthetic tests](../reviews/v1-local-2026-12-14/alignment.mjs) exercise OF validation, graph direction and JSON-LD round trips. The [separate exchange demonstration](../legalruleml-exchange/README.md) tests three operators under a restricted mapping. Broader interchange, equivalent rule execution, OASIS endorsement and independent certification remain unproven.

## Current status of the original questions

The early questions below predate the source review. The second question assumed a LegalRuleML rebuttal and undercut distinction. The reviewed standard did not substantiate that attribution. OF introduced these refinements in v0.2.

<!-- executable-snippet:start id="legalruleml-original-questions" classification="historical" -->
1. Should Obligation-First formalize a `of:legalRuleMLEncoding` predicate in v0.1 (parallel to `of:executableEncoding`), or defer to v0.2?
2. LegalRuleML has richer defeasibility constructs than `of:defeats` alone (priority hierarchies, rebut/undercut distinction). Should `of:defeats` carry sub-types, or stay binary?

The original note records that both questions were forwarded to the LegalRuleML community for review; it is not evidence of a response or external acceptance.
<!-- executable-snippet:end id="legalruleml-original-questions" -->
