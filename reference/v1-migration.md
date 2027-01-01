# Development migration checks

This is an unpublished working draft. Earlier release packages retain their original requirements.

- A profile declaring a minimum of 0.5.0 while emitting Party or Tombstone fails the vocabulary check. Test against actual inputs and raise the minimum to at least 0.6.0. Summary-only Allegations require at least 1.0.0. Never extend the upper bound without testing the owner outputs.
- A supplied manifest pointing at a local checkout path fails. Use `/.well-known/obligation-first-naming-profile.jsonld` and its absolute URL at the adopter origin, then regenerate the matching byte count, digest and range.
- An entity declaration without crosswalks fails. Declare an empty array when none are promised. Supply an RFC 6570 template for every minting type. Tombstones keep the old identifier.
- Instead of copying an account of the entire matter into Allegation.text, isolate the claim in summary. Use text only for exact wording with a reproducible passage. Separate outcomes and remedies. Preserve unsupported mappings for explicit owner disposition.
- Use triggers_on_violation_of on new Reparations. Do not mechanically reverse or rewrite existing violationOf data.

## Offline exercises

Follow the [fictional notice register](synthetic-register/README.md) from a requirement back to its issuer. The four-record kit runs without a service or access to an adopter repository.

The [retained Colorado v0.6 fixture](migration-v1/colorado-allegation-v0.6.json) contains editorial wording. The v1 example moves that exact sentence from text to summary. The companion test verifies the old digest, permits only this field rename and compares the served copy. This migration adds no source evidence.
