# A fictional AI notice register

A town library is trying a kiosk that suggests books. The library board adopts this rule on September 20, 2026, effective October 15, 2026.

> Before displaying an automated recommendation, the kiosk operator must tell the reader that the recommendation is automated.

Can a September 30 inventory include the rule? Yes, as an adopted rule with a future effective date. Does this record show that a duty was already in force on September 30? No. Does it identify an enforcement body? No. Issuing a rule does not establish that role.

Follow the requirement to its source Term, then the instrument and the board. The Term contains the exact sentence above. The requirement gives an editorial interpretation. The compact CSV lists the same four identifiers and the link to follow from each. All identifiers use example.org and require no network access.

From this directory, use Node.js 20 or later to check the links, the quotation, the dates and two deliberately broken copies. No installation is required.
Literal
```bash
node check.mjs
```
Expect four records, a future start, unknown enforcement and two rejected mutations. A missing parent must fail. Replacing the source with a paraphrase must also fail, even if the new value is a valid string.

For the full schema and graph check, run this from the Obligation-First checkout root after the documented dependency installation.
Literal
```bash
node scripts/validate-adopter-records.mjs reference/synthetic-register/records
```
This example contains only invented material. It includes no EveryAILaw records, service, extraction pipeline or rights to any other collection. It gives no legal advice.

## Reuse

The scripts and example files use Apache-2.0. This guide uses CC BY 4.0. Attribute the guide to the Obligation-First contributors, “A fictional AI notice register”, https://obligationfirst.org/ and note changes. Include LICENSE-APACHE and LICENSE-CC-BY-4.0 from the repository root when copying the kit.
