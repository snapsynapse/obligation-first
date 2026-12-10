import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { OF_CONTEXT, loadSchemas } from "./lib/adopter-kit.mjs";
import { createContinuityBaseline, validateIdentifierContinuity, validateIdentifierContinuityDetailed, CONTINUITY_DIAGNOSTIC_CODES as C } from "./lib/identifier-continuity.mjs";
import { evaluateIdentifierHttpAcceptance, IDENTIFIER_HTTP_CODES as H } from "./lib/identifier-http-acceptance.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const schemas = await loadSchemas(path.join(root, "schema"));
const oldId = "https://example.org/authority/old.json";
const target = "https://example.org/authority/new-location.json";
const record = (id = oldId) => ({ "@context": OF_CONTEXT, "@type": "of:Authority", "@id": id, organization: { "@type": "gist:Organization", name: "Synthetic authority" } });
const tombstone = { "@context": OF_CONTEXT, "@type": "of:Tombstone", "@id": oldId, deprecated: true, former_type: "of:Authority" };
const entries = (...records) => records.map((record, index) => ({ record, rel: `fixture-${index}.json` }));
const original = entries(record());
const baseline = createContinuityBaseline({ adopter: "https://example.org/", release: "fixture-v1", entries: original });
const removed = (replacement_status = "none", extra = {}) => ({ ...structuredClone(baseline), reviewed_retirements: [{ id: oldId, reviewed: "2026-12-09", reason: "Synthetic reviewed retirement", replacement_status, ...extra }] });
let count = 0;
function local(name, current, prior, expected = []) {
  const before = structuredClone({ current, prior });
  const established = validateIdentifierContinuity(current, prior);
  const result = validateIdentifierContinuityDetailed(current, prior);
  assert.deepEqual(result.local.failures, established, `${name}: existing diagnostics changed`);
  assert.deepEqual(result.local.failures.map(item => item.code), expected, name);
  assert.equal(result.local.status, expected.length ? "fail" : "pass", name);
  assert.equal(result.http.status, "unverified", `${name}: local result awarded HTTP acceptance`);
  assert.deepEqual({ current, prior }, before, `${name}: input mutation`);
  count++;
  return result;
}
local("retained record", original, baseline);
local("valid Tombstone", entries(tombstone), baseline);
const noReplacement = local("reviewed removal with none", [], removed());
assert.equal(noReplacement.local.reviewedRemovals[0].disposition, "reviewed-removal");
assert.equal(noReplacement.local.reviewedRemovals[0].scope, "local-only");
assert.equal(noReplacement.local.reviewedRemovals[0].replacement_status, "none");
local("reviewed removal with active replacement", entries(record(target)), removed("replaced", { replaced_by: [target] }));
local("unreviewed removal", [], baseline, [C.REMOVED_ID]);
local("missing replacement target", [], removed("replaced", { replaced_by: [target] }), [C.INVALID_REPLACEMENT]);
local("empty replaced disposition", [], removed("replaced"), [C.INVALID_REPLACEMENT]);
local("none with targets", entries(record(target)), removed("none", { replaced_by: [target] }), [C.INVALID_REPLACEMENT]);
local("unsupported disposition", [], removed("unknown"), [C.INVALID_RETIREMENT]);
local("missing reason", [], removed("none", { reason: "" }), [C.INVALID_RETIREMENT, C.REMOVED_ID]);
local("missing review date", [], removed("none", { reviewed: "" }), [C.INVALID_RETIREMENT, C.REMOVED_ID]);
local("self replacement", [], removed("replaced", { replaced_by: [oldId] }), [C.INVALID_REPLACEMENT]);
local("Tombstone as active replacement", entries({ ...tombstone, "@id": target }), removed("replaced", { replaced_by: [target] }), [C.INVALID_REPLACEMENT]);
local("Tombstone invalid replacement", entries({ ...tombstone, replaced_by: [target] }), baseline, [C.INVALID_REPLACEMENT]);
const tombstoneBaseline = createContinuityBaseline({ adopter: baseline.adopter, release: "fixture-v2", entries: entries(tombstone) });
local("existing Tombstone disappearance", [], tombstoneBaseline, [C.TOMBSTONE_REMOVED]);
local("existing Tombstone reactivation", original, tombstoneBaseline, [C.TOMBSTONE_REACTIVATED]);
local("reviewed exception cannot remove prior Tombstone", [], { ...tombstoneBaseline, reviewed_retirements: removed().reviewed_retirements }, [C.TOMBSTONE_REMOVED]);
local("Tombstone former type drift", entries({ ...tombstone, former_type: "of:Term" }), baseline, [C.TYPE_DRIFT]);
const relocation = { kind: "relocation", id: oldId, destination: target, expectedRecord: record() };
const retirement = { kind: "retirement", id: oldId, expectedRecord: tombstone };
const response = (url, body, status = 200) => ({ requestUrl: url, responseUrl: url, method: "GET", redirectMode: "manual", status, headers: { "content-type": "application/ld+json; charset=utf-8" }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
const relocationEvidence = () => ({ old: { ...response(oldId, undefined, 301), headers: { location: target } }, destination: response(target, record()) });
const retirementEvidence = () => ({ old: response(oldId, tombstone) });
function http(name, claim, observation, status, code, options = { schemas }) {
  const before = structuredClone({ claim, observation });
  const result = evaluateIdentifierHttpAcceptance(claim, observation, options);
  assert.equal(result.scope, "supplied-http-observations");
  assert.equal(result.status, status, `${name}: ${JSON.stringify(result)}`);
  assert.deepEqual(result.diagnostics.map(item => item.code), code ? [code] : [], name);
  assert.deepEqual({ claim, observation }, before, `${name}: input mutation`);
  count++;
  return result;
}
http("direct 301 plus intended destination", relocation, relocationEvidence(), "pass");
http("retirement is a valid Tombstone response", retirement, retirementEvidence(), "pass");
http("local pass is no HTTP observation", relocation, {}, "unverified", H.MISSING);
http("retirement missing live evidence", retirement, {}, "unverified", H.MISSING);
http("reviewed removal is not an HTTP claim", { kind: "reviewed-removal", id: oldId }, {}, "fail", H.CLAIM);
for (const status of [200, 302, 307, 308, 404, 410, 500]) {
  const evidence = relocationEvidence(); evidence.old.status = status;
  http(`old status ${status} cannot prove 301`, relocation, evidence, "fail", H.STATUS);
}
for (const [name, mutate, status, code] of [
  ["missing Location", e => { delete e.old.headers.location; }, "fail", H.LOCATION],
  ["wrong destination", e => { e.old.headers.location = "https://example.org/wrong.json"; }, "fail", H.LOCATION],
  ["missing destination observation", e => { delete e.destination; }, "unverified", H.MISSING],
  ["unresolved destination", e => { e.destination.status = 404; }, "fail", H.STATUS],
  ["destination still redirects", e => { e.destination.status = 301; e.destination.headers.location = "/elsewhere"; }, "fail", H.STATUS],
  ["unavailable old route", e => { e.old = { error: "timeout" }; }, "unverified", H.TRANSPORT],
  ["unavailable destination", e => { e.destination = { error: "unreachable" }; }, "unverified", H.TRANSPORT],
  ["automatically followed old redirect", e => { e.old.responseUrl = target; }, "fail", H.BINDING],
  ["wrong request URL", e => { e.old.requestUrl = target; }, "fail", H.BINDING],
  ["no manual redirect evidence", e => { delete e.old.redirectMode; }, "unverified", H.MISSING],
  ["HEAD does not prove representation", e => { e.destination.method = "HEAD"; }, "unverified", H.MISSING],
  ["missing body", e => { delete e.destination.body; }, "unverified", H.MISSING],
  ["invalid JSON", e => { e.destination.body = "not JSON"; }, "fail", H.REPRESENTATION],
  ["null body record", e => { e.destination.body = "null"; }, "fail", H.REPRESENTATION],
  ["aggregate body", e => { e.destination.body = JSON.stringify([record()]); }, "fail", H.REPRESENTATION],
  ["HTML response", e => { e.destination.headers["content-type"] = "text/html"; }, "fail", H.REPRESENTATION],
  ["wrong record", e => { e.destination.body = JSON.stringify(record(target)); }, "fail", H.REPRESENTATION],
  ["schema-invalid destination", e => { e.destination.body = JSON.stringify({ ...record(), organization: null }); }, "fail", H.REPRESENTATION],
]) {
  const e = relocationEvidence(); mutate(e); http(name, relocation, e, status, code);
}
const relative = relocationEvidence(); relative.old.headers.location = "new-location.json";
http("relative Location resolves to intended destination", relocation, relative, "pass");
http("missing shape validator cannot pass", relocation, relocationEvidence(), "unverified", H.MISSING, {});
http("live Tombstone is not relocation proof", relocation, retirementEvidence(), "fail", H.STATUS);
http("Tombstone cannot be declared a relocated active record", { ...relocation, expectedRecord: tombstone }, relocationEvidence(), "fail", H.CLAIM);
const liveAtRetiredUrl = retirementEvidence(); liveAtRetiredUrl.old.body = JSON.stringify(record());
http("active record is not retirement representation", retirement, liveAtRetiredUrl, "fail", H.REPRESENTATION);
const invalidTombstone = { ...tombstone }; delete invalidTombstone.former_type;
http("invalid intended Tombstone cannot pass", { ...retirement, expectedRecord: invalidTombstone }, { old: response(oldId, invalidTombstone) }, "fail", H.REPRESENTATION);
http("Tombstone must preserve old ID", { ...retirement, expectedRecord: { ...tombstone, "@id": target } }, retirementEvidence(), "fail", H.CLAIM);
http("retirement cannot claim redirect destination", { ...retirement, destination: target }, retirementEvidence(), "fail", H.CLAIM);
const absent = retirementEvidence(); absent.old.status = 404;
http("absent old URL cannot pass retirement", retirement, absent, "fail", H.STATUS);
// Neither HTTP acceptance nor a local exception changes the other's result.
assert.equal(noReplacement.local.status, "pass");
assert.equal(noReplacement.http.status, "unverified");
assert.equal(evaluateIdentifierHttpAcceptance(relocation, relocationEvidence(), { schemas }).status, "pass");
assert.equal(validateIdentifierContinuity([], baseline)[0].code, C.REMOVED_ID);
const temp = await mkdtemp(path.join(tmpdir(), "of-continuity-http-"));
try {
  await mkdir(path.join(temp, "records"));
  await writeFile(path.join(temp, "baseline.json"), JSON.stringify(removed()));
  const run = () => spawnSync(process.execPath, [path.join(root, "scripts/check-identifier-continuity.mjs"), "--records", path.join(temp, "records"), "--baseline", path.join(temp, "baseline.json")], { encoding: "utf8" });
  let cli = run();
  assert.equal(cli.status, 0, cli.stdout + cli.stderr);
  assert(cli.stdout.includes("Reviewed removal (local-only)"));
  assert(cli.stdout.includes("Local identifier continuity matches"));
  assert(cli.stdout.includes("Live HTTP verification: unverified"));
  await writeFile(path.join(temp, "baseline.json"), JSON.stringify(baseline));
  cli = run(); assert.equal(cli.status, 1, cli.stdout + cli.stderr);
  assert(cli.stdout.includes("Live HTTP verification: unverified"));
  assert(cli.stderr.includes(C.REMOVED_ID));
  assert(!cli.stdout.includes("Reviewed removal (local-only)"));
  cli = spawnSync(process.execPath, [path.join(root, "scripts/check-identifier-continuity.mjs"), "--records", path.join(temp, "records"), "--baseline", path.join(temp, "baseline.json"), "--write-baseline", "--adopter", "fixture", "--release", "fixture-v2"], { encoding: "utf8" });
  assert.equal(cli.status, 0, cli.stdout + cli.stderr);
  assert(cli.stdout.includes("Live HTTP verification: unverified"));
} finally { await rm(temp, { recursive: true, force: true }); }
console.log(`Identifier continuity/HTTP boundaries: ${count} fixtures and CLI controls passed (no network).`);
