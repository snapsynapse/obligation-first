import { isDeepStrictEqual } from "node:util";
import { validateRecordShapes } from "./adopter-kit.mjs";

export const IDENTIFIER_HTTP_CODES = Object.freeze({
  CLAIM: "OF-ID-HTTP-CLAIM",
  MISSING: "OF-ID-HTTP-MISSING-EVIDENCE",
  TRANSPORT: "OF-ID-HTTP-TRANSPORT",
  BINDING: "OF-ID-HTTP-RESPONSE-BINDING",
  STATUS: "OF-ID-HTTP-STATUS",
  LOCATION: "OF-ID-HTTP-LOCATION",
  REPRESENTATION: "OF-ID-HTTP-REPRESENTATION",
});
const C = IDENTIFIER_HTTP_CODES;

function httpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) throw new Error("missing URL");
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password) throw new Error("requires an HTTPS URL without credentials");
  return url;
}
function requestUrl(value) {
  const url = httpsUrl(value);
  url.hash = ""; // Fragments identify nodes, but are not sent in HTTP requests.
  return url.href;
}

/**
 * Evaluate supplied, direct GET observations, without fetching anything.
 * A pass is bounded to those observations, not freshness, authenticity, local
 * identity continuity, uptime or the later endpoint/report acceptance gates.
 */
export function evaluateIdentifierHttpAcceptance(claim, observations = {}, { schemas } = {}) {
  const result = { scope: "supplied-http-observations", kind: claim?.kind, status: "unverified", diagnostics: [] };
  const stop = (status, code, message) => {
    result.status = status;
    result.diagnostics.push({ code, message });
    return result;
  };
  let oldUrl, destination;
  try {
    if (!["relocation", "retirement"].includes(claim?.kind)) throw new Error("claim kind must be relocation or retirement; reviewed removal is a local exception");
    oldUrl = requestUrl(claim.id);
    if (claim.kind === "relocation") {
      destination = requestUrl(claim.destination);
      if (destination === oldUrl) throw new Error("relocation destination must differ from the old serving URL");
    } else if (claim.destination !== undefined) throw new Error("retirement is not a relocation claim");
    const record = claim.expectedRecord;
    if (!record || typeof record !== "object" || Array.isArray(record) || typeof record["@id"] !== "string") throw new Error("claim requires the intended expectedRecord");
    if (claim.kind === "retirement" && (record["@type"] !== "of:Tombstone" || record["@id"] !== claim.id)) throw new Error("retirement requires the intended Tombstone at the old identifier");
    if (claim.kind === "relocation" && record["@type"] === "of:Tombstone") throw new Error("a Tombstone is retirement evidence, not a relocated active representation");
  } catch (error) { return stop("fail", C.CLAIM, error.message); }

  function responseProblem(response, expectedUrl) {
    if (!response) return ["unverified", C.MISSING, `No direct GET observation for ${expectedUrl}`];
    if (response.error) return ["unverified", C.TRANSPORT, `GET observation unavailable for ${expectedUrl}: ${response.error}`];
    if (response.method !== "GET" || response.redirectMode !== "manual" || !Number.isInteger(response.status) || response.status < 100 || response.status > 599) {
      return ["unverified", C.MISSING, "Observation needs GET, manual redirects and a valid HTTP status"];
    }
    try {
      if (httpsUrl(response.requestUrl).href !== expectedUrl || httpsUrl(response.responseUrl).href !== expectedUrl) return ["fail", C.BINDING, "Observation is for a different URL or silently followed a redirect"];
    } catch { return ["fail", C.BINDING, "Observation has invalid request/response URLs"]; }
    return null;
  }
  const old = observations?.old;
  let problem = responseProblem(old, oldUrl);
  if (problem) return stop(...problem);
  let representation = old;
  if (claim.kind === "relocation") {
    if (old.status !== 301) return stop("fail", C.STATUS, `Relocation requires a direct 301 at the old URL; observed ${old.status}`);
    try {
      const location = old.headers?.location;
      if (typeof location !== "string" || !location.trim()) throw new Error("missing Location");
      const target = new URL(location, oldUrl);
      // Compare the full declared target, including any node fragment.
      if (target.href !== httpsUrl(claim.destination).href) throw new Error("Location differs from the intended destination");
    } catch (error) { return stop("fail", C.LOCATION, error.message); }
    representation = observations?.destination;
    problem = responseProblem(representation, destination);
    if (problem) return stop(...problem);
  }
  if (representation.status !== 200) return stop("fail", C.STATUS, `Intended representation requires a direct 200; observed ${representation.status}`);
  const contentType = String(representation.headers?.["content-type"] || "").split(";", 1)[0].trim().toLowerCase();
  if (!["application/json", "application/ld+json"].includes(contentType)) return stop("fail", C.REPRESENTATION, "Intended representation must have a JSON or JSON-LD content type");
  if (typeof representation.body !== "string") return stop("unverified", C.MISSING, "No representation body was supplied; HEAD is insufficient");
  let record;
  try { record = JSON.parse(representation.body); } catch { return stop("fail", C.REPRESENTATION, "Representation body is not JSON"); }
  if (!record || typeof record !== "object" || Array.isArray(record)) return stop("fail", C.REPRESENTATION, "Representation must be one JSON record");
  if (!schemas?.ajv || !schemas?.schemaByFile) return stop("unverified", C.MISSING, "Schema validator is required for representation acceptance");
  const failures = validateRecordShapes([{ rel: "http-representation", record }], schemas);
  if (failures.length || !isDeepStrictEqual(record, claim.expectedRecord)) return stop("fail", C.REPRESENTATION, "Representation is invalid or differs from the intended record");
  result.status = "pass";
  return result;
}
