import assert from "node:assert/strict";
import { readFile, mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { OF_CONTEXT, loadSchemas } from "./lib/adopter-kit.mjs";
import { authorityBasisWarnings, namespaceWarnings, RECORD_WARNING_CODES as C } from "./lib/record-warnings.mjs";
import { localDocumentLoader, validateJsonLdRecords, validateJsonLdRecordsDetailed } from "./lib/jsonld-contract.mjs";
import { validateAdopterRecordSet, validateAdopterRecordSetDetailed } from "./validate-adopter-records.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const contextDocument = JSON.parse(await readFile(path.join(root, "schema/context.jsonld"), "utf8"));
const originalContext = structuredClone(contextDocument);
const options = { contextDocument, documentLoader: localDocumentLoader(contextDocument) };
const ex = "https://example.org/vocab/", id = "https://example.org/authority";
const base = () => ({ "@context": OF_CONTEXT, "@id": id, "@type": "of:Authority",
  organization: { "@type": "gist:Organization", name: "Synthetic authority" } });
const entry = record => ({ record, rel: "fixture/authority.json" });
const ctx = extra => [OF_CONTEXT, extra];
const withContext = (extra, fields) => ({ ...base(), "@context": ctx(extra), ...fields });
let count = 0;

const namespaceCases = [
  ["known terms and values", { ...base(), source_citation: "private_tag" }, []],
  ["fallback", { ...base(), private_tag: "x" }, ["/private_tag"]],
  ["explicit extension", withContext({ private_tag: `${ex}tag` }, { private_tag: "x" }), []],
  ["explicit implicit-IRI declaration", withContext({ private_tag: {} }, { private_tag: "x" }), []],
  ["null term", withContext({ private_tag: null }, { private_tag: "x" }), []],
  ["compact and full IRI properties", withContext({ ext: ex }, { "ext:tag": "x", [`${ex}tag`]: "x" }), []],
  ["property values", { ...base(), title: ["private_tag", "another_tag"] }, []],
  ["nested fallback", withContext({ node: `${ex}node` }, { node: { private_tag: "x" } }), ["/node/private_tag"]],
  ["property scope isolation", withContext({ node: { "@id": `${ex}node`, "@context": { private_tag: `${ex}tag` } }, plain: `${ex}plain` },
    { node: { private_tag: "x" }, plain: { private_tag: "x" } }), ["/plain/private_tag"]],
  ["nested inline context", withContext({ node: `${ex}node` }, { node: { "@context": { private_tag: `${ex}tag` }, private_tag: "x" } }), []],
  ["type scope and reversion", withContext({ LocalType: { "@id": `${ex}Type`, "@context": { private_tag: `${ex}tag` } }, node_type: "@type", node: `${ex}node` },
    { node_type: "LocalType", private_tag: "x", node: { private_tag: "x" } }), ["/node/private_tag"]],
  ["nonpropagating context", withContext({ node: `${ex}node` }, { node: { "@context": { "@propagate": false, private_tag: `${ex}tag`, child: `${ex}child` },
    private_tag: "x", child: { private_tag: "x" } } }), ["/node/child/private_tag"]],
  ["changed vocabulary", withContext({ "@vocab": ex }, { private_tag: "x" }), []],
  ["cleared context", withContext({ node: `${ex}node` }, { node: { "@context": null, private_tag: "x" } }), []],
  ["JSON-typed property", withContext({ payload: { "@id": `${ex}payload`, "@type": "@json" } }, { payload: { private_tag: { nested_tag: true } } }), []],
  ["JSON literal", withContext({ payload: `${ex}payload` }, { payload: { "@value": { private_tag: "x" }, "@type": "@json" } }), []],
  ["aliased JSON literal", withContext({ payload: `${ex}payload`, value_alias: "@value", type_alias: "@type" },
    { payload: { value_alias: { private_tag: "x" }, type_alias: "@json" } }), []],
  ["language map labels", withContext({ labels: { "@id": `${ex}label`, "@container": "@language" } }, { labels: { en: "private_tag", fr: "x" } }), []],
  ["index map labels and contents", withContext({ items: { "@id": `${ex}items`, "@container": "@index" } },
    { items: { not_a_property: { private_tag: "x" } } }), ["/items/not_a_property/private_tag"]],
  ["ID map labels", withContext({ items: { "@id": `${ex}items`, "@container": "@id" } }, { items: { [id]: { title: "private_tag" } } }), []],
  ["type map scope", withContext({ LocalType: { "@id": `${ex}Type`, "@context": { private_tag: `${ex}tag` } }, items: { "@id": `${ex}items`, "@container": "@type" } },
    { items: { LocalType: { private_tag: "x" } } }), []],
  ["nest scope", withContext({ nested: "@nest" }, { nested: { private_tag: "x" } }), ["/nested/private_tag"]],
  ["graph and list contents", withContext({ items: `${ex}items` }, { "@graph": [{ private_tag: "x" }], items: { "@list": [{ private_tag: "x" }] } }),
    ["/@graph/0/private_tag", "/items/@list/0/private_tag"]],
  ["pointer escaping", { ...base(), "private/tag~": "x" }, ["/private~1tag~0"]],
  ["keyword aliases and reverse node", withContext({ reverse_alias: "@reverse", edge: `${ex}edge` },
    { reverse_alias: { edge: { "@id": "https://example.org/other" } } }), []],
  ["protected property scope", withContext({ "@protected": true, private_tag: `${ex}original`, node: { "@id": `${ex}node`, "@context": { private_tag: `${ex}scoped` } } },
    { node: { private_tag: "x", unknown_tag: "x" } }), ["/node/unknown_tag"]],
];
for (const [name, record, pointers] of namespaceCases) {
  const before = structuredClone(record);
  const warnings = await namespaceWarnings(entry(record), options);
  assert.deepEqual(warnings.map(w => w.pointer).sort(), [...pointers].sort(), name);
  for (const w of warnings) {
    assert.equal(w.severity, "warning"); assert.equal(w.code, C.UNMAPPED_VOCABULARY);
    assert.equal(w.iri, `https://w3id.org/of/v1/${w.term}`); assert.equal(w.rel, "fixture/authority.json");
  }
  assert.deepEqual(record, before, `${name}: input mutated`);
  count++;
}

const basis = instrument_ref => ({ kind: "statutory", instrument_ref });
const authorityCases = [
  ["own fragment", { ...base(), authority_basis: basis(`${id}#basis`) }, ["/authority_basis/instrument_ref"]],
  ["exact self", { ...base(), authority_basis: basis(id) }, ["/authority_basis/instrument_ref"]],
  ["other-document fragment", { ...base(), authority_basis: basis("https://example.org/charter#section-1") }, []],
  ["prefix collision", { ...base(), authority_basis: basis(`${id}-charter#section-1`) }, []],
  ["distinct fragment nodes", { ...base(), "@id": `${id}#authority`, authority_basis: basis(`${id}#charter`) }, []],
  ["invalid URI", { ...base(), authority_basis: basis("not a URI") }, []],
  ["additional citations retained", { ...base(), authority_basis: [basis("https://example.org/charter#s1"), { ...basis(`${id}#basis`), source_citation: "Additional independent support" }] }, ["/authority_basis/1/instrument_ref"]],
  ["citation-only alternative", { ...base(), authority_basis: { kind: "statutory", source_citation: "Act section 1" } }, []],
  ["non-authority", { ...base(), "@type": "of:Instrument", authority_basis: basis(`${id}#basis`) }, []],
];
for (const [name, record, pointers] of authorityCases) {
  const before = structuredClone(record), warnings = authorityBasisWarnings([entry(record)]);
  assert.deepEqual(warnings.map(w => w.pointer), pointers, name);
  for (const w of warnings) {
    assert.equal(w.code, C.AUTHORITY_SELF_REFERENCE); assert.equal(w.severity, "warning");
    assert.doesNotMatch(w.message, /fabricated|insufficient|no other support/);
  }
  assert.deepEqual(record, before); count++;
}

const schemas = await loadSchemas(path.join(root, "schema"));
const valid = { ...base(), private_tag: "x", authority_basis: basis(`${id}#basis`) };
const baseline = validateAdopterRecordSet([entry(base())], schemas), warned = validateAdopterRecordSet([entry(valid)], schemas);
assert.deepEqual(warned.shapeFailures, baseline.shapeFailures); assert.deepEqual(warned.graphFailures, baseline.graphFailures);
const adopterDetailed = await validateAdopterRecordSetDetailed([entry(valid)], schemas, { contextDocument });
assert.deepEqual(adopterDetailed.shapeFailures, warned.shapeFailures);
assert.deepEqual(adopterDetailed.graphFailures, warned.graphFailures);
assert.deepEqual(new Set(adopterDetailed.warnings.map(w => w.code)), new Set(Object.values(C)));
const detailed = await validateJsonLdRecordsDetailed([entry(valid)], { contextDocument });
assert.deepEqual(detailed.failures, await validateJsonLdRecords([entry(valid)], { contextDocument }));
assert.deepEqual(new Set(detailed.warnings.map(w => w.code)), new Set(Object.values(C)));
assert.equal(JSON.parse(JSON.stringify(detailed)).warnings.length, 2); count++;

for (const [name, record, expected] of [
  ["malformed URI", { ...valid, authority_basis: basis("not a URI") }, "shape"],
  ["loaded wrong target", { ...valid, authority_basis: basis(id) }, "graph"],
  ["core remap", { ...valid, "@context": ctx({ issuedBy: `${ex}wrong` }) }, "OF-JSONLD-CORE-TERM-REMAP"],
  ["remote context", { ...valid, "@context": [OF_CONTEXT, "https://example.org/unavailable-context"] }, "OF-JSONLD-REMOTE-CONTEXT"],
]) {
  const result = validateAdopterRecordSet([entry(record)], schemas);
  const observed = await validateAdopterRecordSetDetailed([entry(record)], schemas, { contextDocument });
  assert.deepEqual(observed.shapeFailures, result.shapeFailures, `${name}: shape errors changed`);
  assert.deepEqual(observed.graphFailures, result.graphFailures, `${name}: graph errors changed`);
  if (expected === "shape") assert(result.shapeFailures.length, name);
  else if (expected === "graph") assert(result.graphFailures.length, name);
  const before = await validateJsonLdRecords([entry(record)], { contextDocument });
  const after = await validateJsonLdRecordsDetailed([entry(record)], { contextDocument });
  assert.deepEqual(after.failures, before, `${name}: errors changed`);
  if (expected.startsWith("OF-")) assert(after.failures.some(f => f.code === expected), name);
  count++;
}
const loads = [];
assert.deepEqual(await namespaceWarnings(entry({ ...base(), "@context": [OF_CONTEXT, "https://example.org/forbidden"] }), {
  contextDocument, documentLoader: async url => { loads.push(url); return options.documentLoader(url); },
}), []);
assert(loads.includes("https://example.org/forbidden")); count++;

const temporary = await mkdtemp(path.join(tmpdir(), "of-warning-cli-"));
try {
  const records = path.join(temporary, "records"); await mkdir(records);
  const file = path.join(records, "authority.json");
  for (const cli of ["validate-adopter-records.mjs", "validate-jsonld-roundtrip.mjs"]) {
    const run = () => spawnSync(process.execPath, [path.join(root, "scripts", cli), records], { encoding: "utf8" });
    await writeFile(file, JSON.stringify(base())); const clean = run();
    assert.equal(clean.status, 0, `${cli}: ${clean.stdout}${clean.stderr}`);
    await writeFile(file, JSON.stringify(valid)); const warning = run();
    assert.equal(warning.status, clean.status, `${cli}: warnings changed exit status`);
    for (const code of Object.values(C)) assert(warning.stdout.includes(`warning [${code}]`), `${cli}: missing ${code}`);
    const invalid = cli === "validate-adopter-records.mjs" ? { ...valid, organization: undefined } : { ...valid, "@context": [OF_CONTEXT, "https://example.org/forbidden"] };
    await writeFile(file, JSON.stringify(invalid)); const failure = run();
    assert.equal(failure.status, 1, `${cli}: warnings masked existing error`);
    assert(failure.stdout.includes(`warning [${C.AUTHORITY_SELF_REFERENCE}]`)); count++;
  }
  const empty = path.join(temporary, "empty"); await mkdir(empty);
  for (const cli of ["validate-adopter-records.mjs", "validate-jsonld-roundtrip.mjs"]) {
    const result = spawnSync(process.execPath, [path.join(root, "scripts", cli), empty], { encoding: "utf8" });
    assert.equal(result.status, 1, `${cli}: empty input must still fail`); count++;
  }
} finally { await rm(temporary, { recursive: true, force: true }); }

assert.deepEqual(contextDocument, originalContext, "canonical source context was mutated");
assert.deepEqual(await validateJsonLdRecordsDetailed([entry(valid)], { contextDocument }), detailed, "advisories must be deterministic");

console.log(`Record warning boundaries passed (${count} cases; scoped JSON-LD, authority references, structured diagnostics and unchanged CLI outcomes).`);
