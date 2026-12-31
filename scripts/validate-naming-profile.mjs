#!/usr/bin/env node
/**
 * Validate the NamingProfile standard:
 *   - schema/naming-profile.schema.json compiles under AJV 2020-12
 *   - every worked profile under examples/naming-profiles/*.jsonld validates
 *     against it
 *   - every void:uriRegexPattern compiles as a regular expression, anchors
 *     end-to-end, and accepts its own void:uriSpace as a prefix
 *   - each profile's *-manifest.txt sidecar parses as a flat key:value file,
 *     carries the required fields, and its profile-sha256 / profile-bytes
 *     match the actual profile bytes (tamper-evidence, mirroring the
 *     assistant-guide manifest check)
 *
 * Run via `npm run validate:naming-profile`.
 */

import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { profileRange } from "./lib/version-range.mjs";
import { parseKeyValueManifest } from "./lib/manifest.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const profilesDir = path.join(repoRoot, "examples/naming-profiles");

export const REQUIRED_MANIFEST_KEYS = [
  "profile-path",
  "profile-version",
  "profile-sha256",
  "profile-bytes",
  "adopter",
  "spec",
  "spec-version-range",
  "canonical-url",
];

async function listProfiles() {
  let entries;
  try {
    entries = await readdir(profilesDir);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
  return entries.filter((f) => f.endsWith(".jsonld")).sort();
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function checkEntityPatterns(profile, file, failures) {
  for (const [entity, ep] of Object.entries(profile.entities || {})) {
    const pattern = ep["void:uriRegexPattern"];
    if (!Object.hasOwn(ep, "crosswalks")) failures.push(`${file}: ${entity}: crosswalks must be declared, even when empty`);
    if (!Object.hasOwn(ep, "uriTemplate") && entity !== "Tombstone") failures.push(`${file}: ${entity}: missing uriTemplate`);
    const space = ep["void:uriSpace"];
    let re;
    try {
      re = new RegExp(pattern);
    } catch (err) {
      failures.push(`${file}: ${entity}: void:uriRegexPattern does not compile (${err.message})`);
      continue;
    }
    if (!pattern.startsWith("^") || !pattern.endsWith("$")) {
      failures.push(`${file}: ${entity}: void:uriRegexPattern must anchor with ^ and $`);
    }
    // The pattern must literally namespace its own uriSpace: after the ^
    // anchor it begins with the regex-escaped uriSpace.
    if (space && !pattern.replace(/^\^/, "").startsWith(escapeRegex(space))) {
      failures.push(
        `${file}: ${entity}: void:uriRegexPattern does not begin with the escaped void:uriSpace (${space})`,
      );
    }
    const template = ep.uriTemplate;
    if (template !== undefined) {
      if (space && !template.startsWith(space)) {
        failures.push(`${file}: ${entity}: uriTemplate must start with void:uriSpace (${space})`);
      }
      if (!/\{[^}]+\}/.test(template)) {
        failures.push(`${file}: ${entity}: uriTemplate has no RFC 6570 expansion ({...})`);
      } else {
        // A slug expanded from the template must satisfy the descriptive
        // regex — template (generative) and pattern (descriptive) agree.
        const sample = template.replace(/\{[^}]+\}/g, "sample-slug");
        if (!re.test(sample)) {
          failures.push(`${file}: ${entity}: uriTemplate expansion does not match void:uriRegexPattern`);
        }
      }
    }
  }
}

const profilePath = '/.well-known/obligation-first-naming-profile.jsonld';

export function hasCanonicalProfileLocation(manifest, adopter) {
  try {
    const origin = new URL(adopter);
    return origin.protocol === 'https:' && !origin.hostname.startsWith('www.') &&
      manifest['profile-path'] === profilePath &&
      manifest['canonical-url'] === origin.origin + profilePath;
  } catch {
    return false;
  }
}

async function checkManifest(profileFile, profileBytes, profile, failures) {
  const manifestFile = profileFile.replace(/\.jsonld$/, "-manifest.txt");
  const manifestPath = path.join(profilesDir, manifestFile);
  let raw;
  try {
    raw = await readFile(manifestPath, "utf8");
  } catch {
    failures.push(`${profileFile}: missing manifest sidecar ${manifestFile}`);
    return;
  }
  let manifest;
  try {
    manifest = parseKeyValueManifest(raw);
  } catch (err) {
    failures.push(`${manifestFile}: ${err.message}`);
    return;
  }
  for (const key of REQUIRED_MANIFEST_KEYS) {
    if (!(key in manifest)) failures.push(`${manifestFile}: missing required field ${key}`);
  }
  const { adopter } = profile;
  if (raw.split(/\r?\n/).filter(line => line.trim()).length !== Object.keys(manifest).length)
    failures.push(manifestFile + ": duplicate manifest key");
  if (manifest.adopter !== adopter || manifest.spec !== "obligation-first" || manifest["profile-version"] !== profile.profileVersion)
    failures.push(manifestFile + ": profile identity mismatch");
  const declaration = profile.appliesTo?.match(/^obligation-first\s+(.+)$/i);
  const expected = declaration && profileRange(declaration[1]);
  if (!expected || profileRange(manifest["spec-version-range"])?.display !== expected.display)
    failures.push(manifestFile + ": profile version range mismatch");
  if (!hasCanonicalProfileLocation(manifest, adopter)) {
    failures.push(`${manifestFile}: noncanonical profile path or URL`);
  }
  const sha = createHash("sha256").update(profileBytes).digest("hex");
  if (manifest["profile-sha256"] !== sha) {
    failures.push(`${manifestFile}: profile-sha256 stale — expected ${sha}`);
  }
  if (manifest["profile-bytes"] !== String(profileBytes.length)) {
    failures.push(`${manifestFile}: profile-bytes stale — expected ${profileBytes.length}`);
  }
}

// Reuse the worked-profile rules for adopter-supplied profiles without copying
// files into this repository's examples directory.
function profileFailure(file, error) {
  const field = error.keyword === 'required' && error.params.missingProperty;
  const entity = error.instancePath.match(/^\/entities\/([^/]+)$/)?.[1];
  if (entity && field === 'uriTemplate') return `${file}: ${entity}: missing uriTemplate`;
  if (entity && field === 'crosswalks') return `${file}: ${entity}: crosswalks must be declared, even when empty`;
  return `${file}: ${error.instancePath || "/"} ${error.message}`;
}

export async function validateNamingProfileDocument(profile, file = "profile", { schemaRoot = repoRoot } = {}) {
  const ajv = new Ajv2020({ strict: false, allErrors: true });
  addFormats(ajv);
  const common = JSON.parse(await readFile(path.join(schemaRoot, "schema/common.schema.json"), "utf8"));
  ajv.addSchema(common, common.$id);
  const validate = ajv.compile(JSON.parse(await readFile(path.join(schemaRoot, "schema/naming-profile.schema.json"), "utf8")));
  const failures = [];
  if (!validate(profile)) {
    for (const error of validate.errors) failures.push(profileFailure(file, error));
  } else {
    checkEntityPatterns(profile, file, failures);
    for (const [entity, rule] of Object.entries(profile.entities)) {
      if (!rule.uriTemplate) continue;
      const expressions = rule.uriTemplate.match(/\{[^{}]+\}/g) || [];
      const remainder = rule.uriTemplate.replace(/\{[^{}]+\}/g, "");
      if (/[{}]/.test(remainder) || expressions.some(expression => !/^\{[+#./;?&]?[A-Za-z0-9_%]+(?::[1-9][0-9]{0,3}|\*)?(?:,[A-Za-z0-9_%]+(?::[1-9][0-9]{0,3}|\*)?)*\}$/.test(expression))) {
        failures.push(`${file}: ${entity}: malformed uriTemplate expression`);
      }
    }
  }
  return failures;
}

export async function validateNamingProfiles() {
  const failures = [];
  const profiles = await listProfiles();
  if (profiles.length === 0) {
    failures.push("examples/naming-profiles: no *.jsonld worked profile found");
    return failures;
  }

  for (const file of profiles) {
    const fullPath = path.join(profilesDir, file);
    const bytes = await readFile(fullPath);
    let profile;
    try {
      profile = JSON.parse(bytes.toString("utf8"));
    } catch (err) {
      failures.push(`${file}: invalid JSON (${err.message})`);
      continue;
    }
    const errors = await validateNamingProfileDocument(profile, file);
    if (errors.length) {
      failures.push(...errors);
      continue;
    }
    await checkManifest(file, bytes, profile, failures);
  }

  return failures;
}

async function main() {
  const failures = await validateNamingProfiles();
  if (failures.length > 0) {
    console.log("Naming-profile validation failed:");
    for (const f of failures) console.log(`- ${f}`);
    process.exit(1);
  }
  console.log("Naming profile schema, worked profiles, and manifests are valid.");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
