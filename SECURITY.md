# Security Policy

## Supported versions

<!-- of-version: security-supported -->
The Obligation-First spec is at `v0.6.8`. This local draft does not promise a support period, response time, update cadence, uptime or ongoing maintenance. Reporting channels below remain available without a service guarantee.

## Reporting a vulnerability

For schema-level vulnerabilities (e.g., a class binding that opens a privilege-escalation path in an adopter system), open a GitHub issue tagged `security`. Do not include PII or production data.

For implementation-level issues in adopter projects (PubLedge, EveryAILaw, AI Incident Law), report to those projects directly.

## Integrity

Repository integrity checks are part of the local test suite:
Literal
```bash
npm test
```
For the public assistant guide, Obligation-First provides a GuideCheck provenance sidecar manifest at `https://obligationfirst.org/.well-known/assistant-guide-manifest.txt`. The repository contract validator recomputes the guide SHA-256, byte count, manifest URL, and public repository anchor:
Literal
```bash
npm run validate:contracts
```
GuideCheck conformance is a provenance and form check, not a safety or trust claim.

## Scope

In scope:

- Schema design flaws that allow ambiguous interpretation
- IRI scheme weaknesses
- Crosswalk errors that misrepresent standards

Out of scope:

- Adopter implementation bugs
- Issues in vendored upstream ontologies (report upstream to Semantic Arts for gist)
