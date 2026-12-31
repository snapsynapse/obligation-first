import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import {
  OF_CONTEXT, loadSchemas, validateRecordShapes, validateRecordGraphDetailed,
  GRAPH_DIAGNOSTIC_CODES as C,
} from "./lib/adopter-kit.mjs";
import { validateAdopterRecordSet } from "./validate-adopter-records.mjs";
import { validateExampleRecordSet } from "./validate-example-graphs.mjs";
import { validateJsonLdRecord, validateJsonLdRecordsDetailed } from "./lib/jsonld-contract.mjs";
import { RELATION_FIELDS } from "./lib/adopter-fingerprint.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const schemas = await loadSchemas(path.join(root, "schema"));
const contextDocument = JSON.parse(await readFile(path.join(root, "schema/context.jsonld"), "utf8"));
const id = name => `https://example.org/f07/${name}`;
const entry = (name, type, fields = {}) => ({ rel: `fixture/${name}.json`, record: { "@context": OF_CONTEXT, "@id": id(name), "@type": `of:${type}`, ...fields } });
function corpus() {
  return [
    entry("authority", "Authority", { organization: { "@type": "gist:Organization", name: "Synthetic hearing/issuing authority" } }),
    entry("instrument-a", "Instrument", { title: "Synthetic instrument A" }),
    entry("instrument-b", "Instrument", { title: "Synthetic instrument B" }),
    entry("term-a", "Term", { parent_instrument: id("instrument-a"), summary: "Synthetic term A" }),
    entry("term-b", "Term", { parent_instrument: id("instrument-b"), summary: "Synthetic term B" }),
    entry("determination-a", "Determination", { issuedBy: id("authority"), decides: [], disposition: "issued", target_instrument: id("instrument-a") }),
    entry("determination-b", "Determination", { issuedBy: id("authority"), decides: [], disposition: "issued", target_instrument: id("instrument-b") }),
    entry("obligation", "Requirement", { title: "Synthetic duty", created_by: id("term-b") }),
  ];
}
const get = (records, name) => records.find(entry => entry.record["@id"] === id(name)).record;
const sorted = values => [...values].sort();
const textCodes = failures => sorted(failures.map(message => /^\[([^\]]+)\]/.exec(message)?.[1]));
let count = 0;
function check(name, records, expected = [], shapeFailures = 0) {
  const before = structuredClone(records);
  const detailed = validateRecordGraphDetailed(records);
  assert.deepEqual(sorted(detailed.map(item => item.code)), sorted(expected), `${name}: graph diagnostics`);
  assert.equal(validateRecordShapes(records, schemas).length, shapeFailures, `${name}: real-schema failures`);
  const adopter = validateAdopterRecordSet(records, schemas);
  assert.equal(adopter.shapeFailures.length, shapeFailures, `${name}: adopter schema failures`);
  assert.deepEqual(textCodes(adopter.graphFailures), sorted(expected), `${name}: adopter graph path`);
  assert.deepEqual(textCodes(validateExampleRecordSet("/fixture/records", records).failures), sorted(expected), `${name}: example graph path`);
  assert.deepEqual(records, before, `${name}: validator rewrote records or inferred a reciprocal list`);
  count++;
}
for (const field of ["heardBy", "issuedBy"]) {
  for (const array of [false, true]) {
    const records = corpus();
    const hearing = entry("proceeding", "Proceeding", { title: "Synthetic proceeding", [field]: array ? [id("authority")] : id("authority") });
    records.push(hearing);
    check(`${field} ${array ? "array" : "scalar"} hearing`, records);
    const original = structuredClone(hearing);
    assert.deepEqual(await validateJsonLdRecord(hearing, { contextDocument, expectedIris: [`https://w3id.org/of/v1/${field}`] }), [], `${field}: JSON-LD predicate and round trip`);
    assert.deepEqual(hearing, original);
    assert(!Object.hasOwn(hearing.record, field === "heardBy" ? "issuedBy" : "heardBy"), "hearing spelling was rewritten");
    for (const [label, target, code] of [["missing", "absent", C.MISSING_LOCAL_REFERENCE], ["wrong type", "instrument-a", C.WRONG_REFERENCE_TYPE]]) {
      const changed = structuredClone(records); get(changed, "proceeding")[field] = array ? [id(target)] : id(target);
      check(`${field} ${label} authority`, changed, [code]);
    }
  }
}
{
  const records = corpus(); records.push(entry("proceeding", "Proceeding", { title: "Missing hearing authority" }));
  check("no hearing predicate still fails schema", records, [], 1);
  for (const field of ["heardBy", "issuedBy"]) {
    const invalid = structuredClone(records); get(invalid, "proceeding")[field] = "not-a-uri";
    check(`${field} URI shape remains enforced`, invalid, [C.MISSING_LOCAL_REFERENCE], 1);
  }
}
for (const name of ["instrument-a", "determination-a"]) {
  const records = corpus(); get(records, name).issuedBy = id("authority");
  check(`${name} issuedBy issuer remains valid`, records);
  const misplaced = structuredClone(records); get(misplaced, name).heardBy = id("authority");
  check(`${name} heardBy is not an issuer alias`, misplaced, [C.INVALID_FIELD_DOMAIN]);
  for (const [target, code] of [["absent", C.MISSING_LOCAL_REFERENCE], ["instrument-b", C.WRONG_REFERENCE_TYPE]]) {
    const invalid = structuredClone(records); get(invalid, name).issuedBy = id(target);
    check(`${name} issuedBy target ${target}`, invalid, [code]);
  }
}
const inverseRules = [
  { forward: "hasTerm", reverse: "parent_instrument", source: "instrument-a", target: "term-a", alternate: "instrument-b", code: C.HAS_TERM_INVERSE },
  { forward: "creates", reverse: "created_by", source: "term-a", target: "obligation", alternate: "term-b", code: C.CREATES_INVERSE },
  { forward: "recognizes", reverse: "recognized_by", source: "determination-a", target: "obligation", alternate: "determination-b", code: C.RECOGNIZES_INVERSE },
  { forward: "imposes", reverse: "imposed_by", source: "determination-a", target: "obligation", alternate: "determination-b", code: C.IMPOSES_INVERSE },
];
for (const { forward, reverse, source, target, alternate, code } of inverseRules) {
  function valid() {
    const records = corpus();
    get(records, source)[forward] = [id(target)];
    get(records, target)[reverse] = id(source);
    // Keep independent obligation grounding valid when testing a missing
    // created_by back-reference, so the intended graph failure is isolated.
    if (forward === "creates") get(records, target).recognized_by = id("determination-b");
    return records;
  }
  check(`${forward}: matching inverse`, valid());
  const scalar = valid(); get(scalar, source)[forward] = id(target);
  check(`${forward}: scalar forward reference`, scalar);
  if (reverse !== "parent_instrument") {
    const array = valid(); get(array, target)[reverse] = [id(source), id(alternate)];
    check(`${forward}: backlink array includes source`, array);
  }
  const missing = valid(); delete get(missing, target)[reverse];
  check(`${forward}: missing inverse`, missing, [code], reverse === "parent_instrument" ? 1 : 0);
  const disagreeing = valid(); get(disagreeing, target)[reverse] = id(alternate);
  check(`${forward}: disagreeing inverse`, disagreeing, [code]);
  const missingTarget = valid(); get(missingTarget, source)[forward] = [id("absent")];
  check(`${forward}: missing forward target`, missingTarget, [C.MISSING_LOCAL_REFERENCE]);
  const wrongTarget = valid(); get(wrongTarget, source)[forward] = [id("authority")];
  check(`${forward}: wrong forward target`, wrongTarget, [C.WRONG_REFERENCE_TYPE, code]);
  const parentOnly = valid(); delete get(parentOnly, source)[forward];
  if (target === "obligation") {
    for (const field of ["created_by", "recognized_by", "imposed_by"]) {
      if (field !== reverse) delete get(parentOnly, target)[field];
    }
    assert.deepEqual(["created_by", "recognized_by", "imposed_by"].filter(field => Object.hasOwn(get(parentOnly, target), field)), [reverse]);
  }
  check(`${reverse}: parent/grounding-only acceptance`, parentOnly);
  for (const [reference, expected] of [["absent", C.MISSING_LOCAL_REFERENCE], ["authority", C.WRONG_REFERENCE_TYPE]]) {
    const invalid = structuredClone(parentOnly); get(invalid, target)[reverse] = id(reference);
    check(`${reverse}: parent-only target ${reference}`, invalid, [expected]);
  }
}
{
  const records = corpus(); delete get(records, "obligation").created_by;
  check("ungrounded obligation still fails schema without forward lists", records, [], 1);
}
// These predicates are retained by fingerprints, but do not receive generic
// local domain/range/inverse checking. Do not infer that coverage from capture.
for (const field of ["grounds", "triggers", "violationOf", "related_to", "sameAs", "describesSameEntityAs"]) {
  assert(RELATION_FIELDS.includes(field), `${field}: no longer fingerprint-captured`);
  const records = corpus(); get(records, "obligation")[field] = [id("absent")];
  check(`${field}: capture alone does not imply a local target check`, records);
}
{
  const records = corpus();
  const duty = records.find(e => e.record['@id'] === id('obligation'));
  duty.record.violationOf = [id('primary')];
  const original = structuredClone(records);
  check('legacy violationOf stays accepted', records);
  const opts = { contextDocument, expectedIris: ['https://w3id.org/of/v1/violationOf'] };
  assert.deepEqual(await validateJsonLdRecord(duty, opts), []);
  const result = await validateJsonLdRecordsDetailed([duty], opts);
  assert.deepEqual(result.failures, []);
  assert.deepEqual(result.warnings, []);
  assert.deepEqual(records, original);
  assert.equal(contextDocument['@context'].violationOf['@id'], 'of:violationOf');
  assert.equal(contextDocument['@context'].violationOf['@reverse'], undefined);
}
console.log(`Legacy hearing/directional inverse boundaries: ${count} real-schema fixtures passed across shared, adopter and example graph paths; hearing JSON-LD round trips preserved.`);
