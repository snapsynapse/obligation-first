# V1.0 acceptance contract

Decision date: December 8, 2026, America/Denver. Authority: Sam Rogers accepted each of the eight gates in the scope-setting conversation. Scope: Obligation-First standards strategy and release acceptance. This document records accepted criteria, not completed implementation or a release authorization. The released version at the original decision was v0.6.7. The December 14 amendment below extends G5 after v0.6.8.

## Authority and boundaries

This contract supersedes older v1.0 prerequisites in INTENT.md and ROADMAP.md. Released protocol, discovery and package bytes retain their historical state until a separately selected release-compatible preparation tranche reconciles them. Do not alter immutable historical packages to erase earlier commitments. The prior 12-month parallel-maintenance promise must be removed from the new release's normative text.

V1.0 establishes a usable, stable and reproducibly tested contract. It does not establish legal accuracy, applicability, exhaustive corpus coverage, independent endorsement, adoption or certification. Unknown legal states and source-owner qualifications remain explicit. Passing engineering checks does not renew human verification dates.

## Accepted gates

### G1: Reproducible onboarding

Replace the external-adopter prerequisite with a demonstrated clean-checkout workflow. Using only published instructions and public prerequisites, bind a small dataset, validate it, and understand intentionally induced failures without unpublished project knowledge. Retain the input dataset, exact source revision, environment and commands, expected results and actual results. Run the workflow from an environment without preseeded project dependencies. External non-PAICE adoption remains a post-release validation goal and is not claimed by this exercise.

### G2: Versioned conformance suite and report

Replace external certification with an inspectable conformance contract. Map documented requirements to executable checks or explicit manual review. Valid fixtures must pass; deliberately invalid fixtures must fail for their documented reasons. Reports identify specification and validator versions, source revisions and dirty states, tested inputs, outcomes and limitations. Reproduce the results from a clean checkout without private services. Do not call this independent certification. Independent certification remains an optional post-release goal.

### G3: Canonical resolution under project control

Require working canonical context, schema and vocabulary documentation endpoints under https://obligationfirst.org/, with automated endpoint checks. Preserve existing w3id vocabulary identifiers. Clearly disclose their unresolved status while the upstream redirect remains unavailable; tooling must work without fetching those identifiers. Upstream submission, acceptance and deployment remain follow-up goals, not release blockers. Distinguish live reachability, hosted byte identity and deployment provenance.

### G4: Validation coverage without a SHACL dependency

Defer SHACL until an RDF consumer demonstrates a need. Require the existing suite to cover every normative requirement it claims to check automatically. Identify every coverage gap; resolve it or assign an explicit, reproducible manual review. Do not claim SHACL support. G2 defines the evidence and reporting contract; this gate ensures the chosen technology does not leave hidden coverage gaps.

### G5: LegalRuleML alignment and bounded bidirectional exchange

Replace community feedback as a prerequisite with a review against a pinned LegalRuleML standard. Trace the deontic quartet and defeasibility relations to exact source sections. Distinguish direct mappings, approximations and unsupported semantics. Provide worked examples and regression evidence for the behavior claimed. Resolve contradictions affecting the v1.0 contract. Community feedback remains a post-release goal; documented alignment is not LegalRuleML endorsement, certification or execution-engine conformance.

On December 14, 2026 the steward extended G5. V1 requires an [offline bidirectional demonstration](legalruleml-exchange/README.md) between OF JSON-LD and LegalRuleML Core 1.0 Compact XML. Cover Requirement, Restriction and explicit Permission using independently authored inputs in both formats. Validate both sides, including the pinned OASIS schema and applicable §7 constraints. Compare the restored source, Term and rule identifiers, actor, condition, action and polarity with independent expectations. Reject unsupported structures with a location and reason. Retain the fixtures, versions, procedures, results and limits. A missing validation step or silent loss blocks acceptance.

The demonstration is a release requirement for this project. It adds no required adopter fields or new conformance level. Limit the claim to the tested subset and directions. Full interoperability and equivalent reasoning remain unproven.

### G6: GuideCheck released-profile acceptance

Require GuideCheck profile 2.0.0 Level 3 acceptance using pinned verifier software v2.1.0. Record exact verifier revision and guide hash, accurate action boundaries, matching guide and sidecar bytes, and reproducible results. Restructure unbounded actions rather than merely changing the profile declaration. Evaluate the actual guide, inspect achieved level and all findings, and explain any provenance-only failure separately from Level 3 content acceptance. A command exit or the report's Proceed line alone is insufficient evidence.

Neither current reference verifier awards Level 4. Preserve provenance evidence separately without claiming achieved Level 4; resolve any guide metadata that implicitly claims it. Draft profile 3.0.0 is not a release dependency. This replaces the legacy profile exception for v1.0; it does not alter the current v0.6.7 guide or frozen reports.

### G7: Coordinated three-adopter compatibility

Require EveryAILaw, PubLedge and AI Incident Law exports to pass the v1.0 conformance suite. Their naming profiles must declare explicitly tested compatible ranges. Preserve existing identifiers and supported record meanings. Document and reproducibly test any necessary migration. After separately authorized delivery, verify that published naming profiles and exports match the reviewed artifacts. Existing v0.6 federation evidence is a baseline, not v1.0 acceptance. Broader corpus expansion and resolution of every unknown legal fact are not prerequisites.

### G8: Stability with no time-based service commitment

No breaking record, semantic, identifier or conformance changes within v1.x; breaking changes require v2. Released artifacts remain immutable. Document corrections and deprecations. Promise no support period, update cadence, uptime or parallel maintenance. Any future v2 release defines its transition terms when proposed. Artifact immutability prohibits rewriting a release; it does not promise a hosting duration. Remove the old 12-month commitment from new normative release text.

## Release evidence and disposition

Each gate needs an explicit outcome, exact evidence locations and unresolved limitations before release selection. An existing test pass or historical checklist does not automatically complete a new gate. Preserve existing release packaging, applicable validation, review and hosted acceptance requirements. Commit, push, PR, merge, tag, release and deployment decisions remain separately authorized actions; this contract does not grant them.

Deferred external goals are external adoption, independent certification, LegalRuleML community feedback and the live upstream w3id redirect. SHACL is demand-triggered rather than mandatory post-release development. No date or ongoing maintenance obligation is attached to these goals.
