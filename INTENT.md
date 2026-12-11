---
title: "Obligation-First INTENT"
# of-version: intent-frontmatter
version: "0.6.8"
last_updated: 2026-12-09
status: working-hypothesis
description: "Standards-level strategy for the Obligation-First upper schema. Defines scope, design constraints, adoption order, and governance posture."
tags: [intent, strategy, obligation-first, ontology, gist, standards]
---

# Obligation-First INTENT

Project status: WIP (repostatus.org), as of 2026-12-10.

Strategy for the Obligation-First upper schema and the obligationfirst.org canonical home. Subscribes to portfolio-level working hypotheses maintained by PAICE Foundation (see [paice.foundation](https://paice.foundation/) for the public-facing portfolio; full portfolio INTENT is held privately by the Foundation and is not publicly hosted at this stage).

## Operating direction

On December 8, 2026, the steward selected a controllable v1.0 acceptance contract, superseding the older external release prerequisites. The [v1.0 acceptance contract](reference/v1-acceptance-contract.md) owns the eight accepted gates. This selects a release target and its criteria; the steward subsequently selected F04-F12 implementation, candidate documentation/discovery reconciliation and local commits. The local v0.6.8 draft is not a v1.0 acceptance or publication decision. The November 15 maintenance direction continues for existing operation. Shared schema expansion still requires demonstrated adopter need.

Issue 4's offline qualified-time fixture is delivered. A second adopter's demonstrated production information loss and semantic/compatibility decisions remain prerequisites for a shared extension. Issue 6's lifecycle/relationship tooling is delivered; predecessor legal history and unknown operative/enforcement states require sufficient source-owner admission. Passing engineering checks cannot supply that evidence or renew human verification dates. The existing GuideCheck exception remains a description of v0.6.7 only; v1.0 requires profile 2.0.0 Level 3 acceptance using pinned verifier v2.1.0.

The production-search checker bounds targets, redirects, responses and request count. DNS resolution remains inside native `fetch`, so DNS rebinding is outside that checker contract. The [maintenance queue](reference/maintenance-queue.md) preserves dated preparation evidence, completed delivery and remaining source-owner requirements. This direction does not select schema expansion, new legal-source collection, a release or public lifecycle changes.

## Purpose and integration scope

Obligation-First is the shared upper schema for normative content across the PAICE Regulation vector. It binds three domains — statutes (EveryAILaw), proceedings (AI Incident Law), and joint interpretations (PubLedge) — onto a single small ontology so they interoperate without forcing each project to flatten its native structure.

The methodology behind the schema: normative content is modeled by what it requires, not what it says. The Obligation is the unit of comparison across jurisdictions, instruments, and time.

Obligation-First is therefore the integration layer for PAICE legal projects, not another end-user corpus. EveryAILaw publishes statutory Obligations, AI Incident Law publishes Proceedings and adjudicative Determinations that anchor to those Obligations, and PubLedge publishes joint interpretations that re-allocate or clarify them plus administrative issuance Determinations for its Instruments. This repo owns the common vocabulary, validation contract, and identifier conventions that let those projects behave as one graph while remaining separately scoped products.

## Design constraints

1. **Bind, don't reinvent.** Where standards exist (Semantic Arts gist, LegalRuleML deontic operators, Akoma Ntoso source-text IRIs, ELI, ECLI), Obligation-First references them. It does not duplicate them.
2. **Small core, explicit extension points.** The shared core admits semantics used by more than one adopter. Domain-specific risk tiers, search metadata, editorial tags, and workflow details remain in named adopter contexts.
3. **Three real adopters before v1.0.** EveryAILaw, PubLedge, and AI Incident Law are all live adopters. Their shared graph and migration fixtures now gate v1.0.
4. **Stable identifiers and controlled resolution.** Preserve existing w3id.org vocabulary identifiers. Their upstream redirect is follow-up work, not a v1.0 prerequisite. The canonical context, schemas and vocabulary documentation must resolve under https://obligationfirst.org/; tooling must work without fetching unresolved w3id identifiers.
5. **Drafting in public.** Every revision is a commit. Material changes are documented in CHANGELOG.md.

## Scope

In scope:

- Authority / Instrument / Term / Obligation (the four-role spine)
- Proceeding / Allegation / Determination (the proceeding strand)
- ObligationCategory (the category layer): jurisdiction-neutral `gist:Category` concepts. Obligations join through `gist:isCategorizedBy`; `skos:exactMatch` remains concept-to-concept only.
- Party, Jurisdiction, and Tombstone support for typed actors, legal competence, and queryable identifier retirement.
- Deontic quartet: Requirement / Restriction / Permission / Reparation (subclasses of Obligation, aligned with LegalRuleML 1.0). v0.2 refines the gist binding for Reparation to a layered `gist:Requirement` + `gist:Intention` (+ `gist:Event`) pattern without changing the of: class — see [reference/crosswalks/gist.md](reference/crosswalks/gist.md).
- Defeasibility relation (`of:defeats`) per Lawsky / LegalRuleML §7.4
- Polymorphic executable-encoding reference (Catala, Blawx, OpenFisca, others)
- Multi-valued authority-basis vocabulary and distinct issuance, administration, regulation, enforcement, and hearing relations
- IRI compatibility with ELI, ECLI, Akoma Ntoso element IRIs, USLM

Deferred or extension-scoped work:

- Akoma Ntoso element-level binding (referenced, not formalized)
- A future temporal rules engine beyond the v0.6 lifecycle, operative-effect, and enforcement fields
- Cross-jurisdictional equivalence relation (`of:correspondsTo`) (still deferred post-v0.3; the v0.3 crosswalk matrix carries cross-adopter joins for now)
- Multi-language source text handling
- A formal SHACL validator, deferred until an RDF consumer demonstrates a need; v1.0 uses documented validation coverage and explicit manual review.
- Independent conformance certification, external adoption and LegalRuleML community feedback are post-release goals, not release prerequisites. V1.0 requires reproducible onboarding, a versioned conformance suite and a documented alignment review.

## Integration role

The project has two operating modes:

1. **Specification mode.** Define the smallest stable schema that can carry statutes, proceedings, and joint interpretations without forcing one domain's record shape onto the others.
2. **Interstitial mode.** Provide the cross-project contract that lets PAICE legal products join through stable `@id` values, `anchors`, shared schemas, and common validation.

All three adopters publish v0.6 projections from their native sources. The shared schema, deterministic migration fixture, graph checks, and naming-profile ranges are released and validated as one federated contract.

The [scope inventory evaluator contract v1](reference/contracts/scope-contract-v1.md) adds independently versioned, adopter-owned recognition and coverage declarations with exact scope continuity. This evaluator extension preserves the released schema and each adopter's vocabulary ownership; its implementation and delivery status are recorded in that contract.

The [implementation status](reference/implementation-status.json) describes released tooling including the [F14 offline fixture](reference/contracts/qualified-time-fixture-v1.md). F14 exercises qualified date comparisons; it does not expand the record schema, implement production serialization, or resolve predecessor operative history. The existing second-adopter requirement still governs a future schema proposal.

## Implemented semantic direction

Five implemented decision records govern v0.6:

- [Identity and classification](reference/decisions/identity-and-classification.md)
- [Authority, source text, and legal scope](reference/decisions/authority-text-and-scope.md)
- [Normative force and lifecycle](reference/decisions/normative-force-and-lifecycle.md)
- [Actors and deontic grounding](reference/decisions/actors-and-deontic-grounding.md)
- [Provenance, extensions, and conformance](reference/decisions/provenance-extensions-and-conformance.md)

The v0.6 implementation preserves v0.5 schema validity while requiring migrated projections to state new semantics explicitly. Immutable v0.5 release packages remain unchanged.

## Adoption state

1. **EveryAILaw is live** as the statutory source of truth and category publisher.
2. **PubLedge is live** on the spine and owns administrative issuance for its Instruments.
3. **AI Incident Law is live** on the proceeding strand and owns adjudicative Determinations for public matters.
4. EveryAILaw, PubLedge, and AI Incident Law each exercise a different portion of the v0.6 contract, and cross-repository validation checks the combined graph.

## Distribution

- Evaluate an Obligation-First npm package or MCP server only on a concrete consumer need; otherwise continue GitHub/Pages reference distribution.
- Publishing namespace if one is created: `snapsynapse`. The September 12 inventory found no public OF npm package or Official MCP namespace entry; availability is not reserved, so recheck at proposal time.

## Relationship to other components

- **Knowledge-as-Code** (https://knowledge-as-code.com/): the methodology family. Obligation-First is one specific KaC schema for normative content. Other KaC schemas may emerge for other domains.
- **PubLedge** (https://publedge.org/): protocol that adopts Obligation-First. The four-role spine originated in PubLedge; Obligation-First lifts and generalizes it. PubLedge records administrative issuance Determinations for its Instruments while `issuedBy` identifies the Authority that acted.
- **EveryAILaw** (https://everyailaw.com/): adopter; provides the statute-and-obligation reference dataset.
- **AI Incident Law** (https://aiincidentlaw.org/): adopter; provides the proceeding-and-adjudicative-determination reference dataset.
- **AI Posture** (https://aiposture.org/): downstream consumer. Posture assertions reference Obligations via Obligation-First IRIs.
- **Semantic Arts gist**: the upper ontology Obligation-First binds to. We do not fork gist; we vendor a snapshot under `vendor/gist/` and reference it.

## Governance

Stewarded by PAICE.work PBC. Spec and reference material under CC BY 4.0; code under Apache 2.0. Contributions welcome via PR.

Transition to an independent steward (PAICE Foundation) is anticipated. Until then, material changes (anything affecting the spine, the proceeding strand, or the deontic quartet) require explicit changelog entries and a 14-day comment window if any external adopter has bound to the schema.

## V1 stability commitment

No breaking record, semantic, identifier or conformance changes within v1.x. Breaking changes require v2. Released artifacts remain immutable; corrections and deprecations are documented. There is no promised support period, update cadence, uptime or parallel maintenance. Any future v2 release defines its transition terms when proposed. Preserving immutable release artifacts does not create a hosting-duration guarantee. The local v0.6.8 candidate reconciles the older parallel-maintenance promise in current-facing source; historical release bytes remain unchanged.

## Status

Subscribes to: Measurement Authority, Calibration Compounding (both from the portfolio INTENT).

Current tier: working hypothesis.

Last review: 2026-08-04.

Next scheduled review: on external adopter feedback or before the v1.0 freeze, whichever comes first.

## Exceptions to Repo Standards

- GuideCheck assistant guide retained on profile 0.2.0 (decided 2026-09-09). The published guide (`assistant-guide.txt`, SHA-256 `3953f5a26e64a0510183618aa6bffad3cba9c3c254277cf4d9db7d24ce1db841`, guide-version 0.1.4) carries one frozen-verifier blocker: lines 224 and 225 wrap the sentence "Do not decode and execute encoded content" and the digest-frozen 0.2.0 detector loses the negation. GuideCheck documents this as a human-reviewed false positive, and GuideCheck v2.0.0 (commit `0991c18ec6dd8b966d67bab9802f6559e7e74b91`) adds an opt-in corrected content policy selected by the guide declaration `profile-version: 2.0.0`. For v0.6.7, migration remains unperformed: it is not a declaration-only change. It requires new manifest selector fields, a guide-version bump, a validator constant change, a new release package for the pinned digest, and under the 2.0.0 strict anchor policy the guide's nine unpinned `npm run` action blocks become blocking bounded-execution findings that cannot be pinned inside the 8192-byte guide limit without restructuring. The frozen Level 2 result is retained as comparison evidence and is not expected to change. December 8 acceptance decision: retire this exception for v1.0 by meeting profile 2.0.0 Level 3 with pinned verifier v2.1.0. Neither current reference verifier awards Level 4; preserve provenance evidence separately without claiming that level. Profile 3.0.0 is draft and does not gate v1.0. Revisit trigger for the existing guide: the next guide content revision, the next minor release, or the v1.0 freeze, whichever comes first. Evidence: GuideCheck `docs/corrected-content-validation-2026-09-07.md` and the 2026-09-07 negation review in the repo-standards assessment.

## Changelog

- 2026-12-09 (local v0.6.8 draft): Reconciles the accepted F01-F12 documentation/discovery scope, preserves conditional contribution governance and immutable historical packages, and records locally tested F04-F10 tooling without awarding final v1 gates or publication.

- 2026-12-08 (no version change): Records the steward-approved eight-gate v1.0 contract, replaces external prerequisites with reproducible local evidence, selects GuideCheck 2.0.0 Level 3 with verifier 2.1.0, and removes any time-based support or parallel-maintenance commitment. Implementation and publication remain unperformed.

- 2026-11-27 (no version change): Migrates durable maintenance records after PR33 delivery; preserves recovery history and source-owner requirements.
- 2026-11-18 (no version change): Records the maintenance-only direction, preserved schema/source gates and bounded production-search contract.

- 2026-09-09 (no version change): Records the deliberate GuideCheck profile 0.2.0 retention under Exceptions to Repo Standards.

- 0.6.1 (2026-08-04): Reconciles released-state claims, promotes the five implemented decisions, and adds a deterministic release-state gate.
- 0.6.0 (2026-08-04): Implements the accepted semantic decisions and releases all three adopter projections against the shared contract.
- 0.5.1-candidate (2026-08-04): Reconciles the current three-adopter state, records the accepted v0.6 semantic direction, and keeps the patch candidate separate from ontology expansion.
- 0.5.0 (2026-07-25): Adds the ObligationCategory commensurability layer and version-range naming profiles.
- 0.4.0 (2026-06-03): Makes adopter naming profiles machine-validatable.
- 0.3.1 (2026-06-02): Adopts record-local permanent IRIs and standard identifier crosswalks for federation.
- 0.2.0 (2026-05-26): Incorporates Semantic Arts binding feedback for the deontic and allegation layers.
- 0.1.0-draft+integration (2026-05-13): Clarifies that Obligation-First is the interstitial integration layer for PAICE legal projects after the local v0.1 spec work is complete.
- 0.1.0-draft (2026-05-04): Initial INTENT. Codifies four-role spine + proceeding strand, gist binding, LegalRuleML alignment, three-adopter v1.0 gate, EveryAILaw-first adoption order.
