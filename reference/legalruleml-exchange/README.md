# LegalRuleML exchange for G5

The December 14, 2026 amendment to the [v1 acceptance contract](../v1-acceptance-contract.md) requires an offline demonstration in both directions. This local profile covers a single synthetic policy with one rule per Term. It introduces no fields, requirements or new inference for adopters.

## Mapping used in the demonstration

Inputs use the existing canonical JSON-LD context and LegalRuleML Core 1.0 Compact XML. Each supported rule has one concrete Party, one unary positive condition and one unary action involving that same Party. All identifiers below use the reserved example.org origin. Only ASCII lowercase slugs separated by hyphens are admitted.

| OF input | XML input | Comparison |
|---|---|---|
| One Instrument at /policy/slug | LegalSource with key source and sameAs | Preserve the complete policy IRI. Associate the source explicitly to each statement. |
| Term at /term/slug with parent_instrument | PrescriptiveStatement with key slug, targeted by the Association | One Term per statement. Keys are unique. Each Term belongs to that Instrument. |
| Rule record at /rule/slug with created_by | Rule with an absolute key under the statement | Preserve the rule IRI and the Term reference. |
| Requirement, Restriction, explicit Permission | Obligation, Prohibition, Permission | Preserve must, must not or may. No inference from silence. |
| Single duty_holders entry naming a Party at /party/slug | Bearer slot and both Atom individuals | Require all three XML identities to agree. |
| applicability and content | Condition and action Rel IRIs | The two OF strings contain full controlled identifiers under /condition/ and /action/. No free text parsing. |

Only the local profile uses these string conventions. Display labels derive from identifiers and modality. Party name and Instrument title use the capitalized slug with spaces. Rule title uses the action label. Term summary uses the exact template "When CONDITION, PARTY MODAL ACTION." with lowercase condition and action labels and capitalized party name. The reversible check rejects any other labels or unrepresented fields. The only permitted normalization is ordering of the flat record set, ordering of statement and association pairs, insignificant XML whitespace, attribute order and namespace aliases.

The XML profile admits no Prefix declarations, CURIE values, indexed edges or RDF serialization. Prefix expansion is therefore the identity operation. All rule keys and IRI attributes must match the controlled absolute form. Statement keys are local identifiers and key references are local fragments. The source key is reserved. The OASIS schema and the additional mapping restrictions are both required.

## Run the demonstration

Use a clean checkout with the locked Node dependencies installed as in the project README, Python 3.10 or newer, curl and xmllint with XML Schema and catalog support. The [recorded run](result.json) used Python 3.15.3, Node 26.15.0 and libxml2 2.9.13. The Python scripts use the standard library.

From the repository root, prepare the five schema files once with internet access. Keep the shell open. The script requires a new directory, checks every download against [pinned SHA-256 values](schema.py) and never installs software. For an offline machine, transfer the verified directory with its relative paths intact. Keep this cache outside the repository.
Literal
```bash
g5_dir="$PWD/reference/legalruleml-exchange"
g5_run="$(mktemp -d)" &&
python3 -B "$g5_dir/schema.py" prepare "$g5_run/schemas"
```
After preparation the following block runs offline. The first two commands create converted artifacts in the new temporary directory. The replay prints a JSON receipt only after all comparisons and controls succeed.
Literal
```bash
python3 -B "$g5_dir/exchange.py" to-xml "$g5_dir/fixtures/library.jsonld" "$g5_run/schemas" > "$g5_run/from-of.lrml" &&
python3 -B "$g5_dir/exchange.py" to-of "$g5_dir/fixtures/library.lrml" "$g5_run/schemas" > "$g5_run/from-xml.jsonld" &&
python3 -B "$g5_dir/replay.py" "$g5_run/schemas"
```
The converter accepts a flat JSON-LD array or plain ASCII XML without declarations, processing instructions, comments or DTDs. The input limit is 128 KiB and the policy limit is 32 rules. On an unsupported input it exits nonzero and reports the location and reason on standard error. Discard partial or empty output after any failure.

## Expected results and review

The [OF fixture](fixtures/library.jsonld) and [XML fixture](fixtures/library.lrml) were authored separately. They order the rules differently. Both represent the same nine records and the following three rules.

| Term | Condition | Actor | Expected result |
|---|---|---|---|
| returns | A loan is due | Alex | Must return the book |
| holds | A hold is active | Alex | Must not renew the loan |
| access | The library is open | Sam | May use the archive |

The [replay](replay.py) compares each translation with the opposite fixture, checks the explicit answers and then round-trips both inputs. In 19 rejection cases it requires a specific diagnostic for unsupported OF data, missing qualifications, XML errors or changed schema bytes. Four additional cases alter actor, condition, action or polarity while remaining valid. The new values must survive both directions. No original payload is carried through as a fallback.

The [OASIS standard](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/os/legalruleml-core-spec-v1.0-os.html) §7 conditions 1 and 2 govern this XML check. The [Compact XSD](https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/os/xsd-schema/compact/lrml-compact.xsd), its companion RuleML and datatype files and two W3C imports are verified locally for every invocation. A private XML catalog resolves the imports with xmllint network access disabled. The OF side runs the repository shape, graph, warning and JSON-LD checks with the Node network guard. The separate macOS replay on December 14, 2026 denied network access to the whole process tree and reproduced result.json byte for byte.

For release review, run this check separately from npm test against the actual candidate. Record the source revision, dirty state, dependency installation, schema pins, environment, results and any differences from the [local receipt](result.json). Attach the fresh receipt and the [source review](../reviews/v1-local-2026-12-14/alignment.md) to the manual G5 disposition. Missing prerequisites, missing evidence and unexplained differences block acceptance. The dated local receipt does not grant final v1 acceptance.

Reparations, unknown operators, multiple rules per Term, defeat relations, additional actors and unrepresented source, temporal or legal qualifications are outside this mapping. This fixture shows structural exchange with controlled identifiers. It provides no evidence of general LegalRuleML implementation conformance, legal applicability or equivalent reasoning.
