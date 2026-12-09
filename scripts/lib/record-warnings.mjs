// Advisory diagnostics only. Existing validators retain ownership of errors.
// Context processing uses the installed jsonld processor's own scope semantics;
// boundary tests guard this dependency on its context/ContextResolver helpers.
import context from "jsonld/lib/context.js";
import ContextResolver from "jsonld/lib/ContextResolver.js";

export const RECORD_WARNING_CODES = Object.freeze({
  UNMAPPED_VOCABULARY: "OF-WARN-UNMAPPED-VOCABULARY",
  AUTHORITY_SELF_REFERENCE: "OF-WARN-AUTHORITY-SELF-REFERENCE",
});

const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
const values = value => Array.isArray(value) ? value : value == null ? [] : [value];
const pointerPart = key => String(key).replaceAll("~", "~0").replaceAll("/", "~1");

export function authorityBasisWarnings(entries) {
  const warnings = [];
  for (const { record, rel } of entries) {
    if (!values(record?.["@type"]).includes("of:Authority")) continue;
    const id = record["@id"];
    if (typeof id !== "string") continue;
    try { new URL(id); } catch { continue; }
    for (const [i, basis] of values(record.authority_basis).entries()) {
      const target = basis?.instrument_ref;
      if (typeof target !== "string") continue;
      try { new URL(target); } catch { continue; }
      // Distinct fragment-identified nodes in the same document are not self.
      if (target !== id && (id.includes("#") || target.split("#")[0] !== id)) continue;
      const pointer = `/authority_basis${Array.isArray(record.authority_basis) ? `/${i}` : ""}/instrument_ref`;
      warnings.push({
        severity: "warning", code: RECORD_WARNING_CODES.AUTHORITY_SELF_REFERENCE,
        rel, pointer, target,
        message: `${rel}: ${pointer} refers to this Authority's own identifier/document; review the supporting source. This warning does not determine evidence adequacy.`,
      });
    }
  }
  return warnings;
}

export async function namespaceWarnings(entry, { contextDocument, documentLoader }) {
  const warnings = [];
  const vocabulary = contextDocument["@context"]["@vocab"];
  const options = {
    base: "", processingMode: "json-ld-1.1", documentLoader,
    contextResolver: new ContextResolver({ sharedCache: new Map() }),
  };
  const expand = (ctx, key) => context.expandIri(ctx, key, { vocab: true }, options);
  const scoped = (ctx, key) => context.getContextValue(ctx, key, "@context");
  const apply = (ctx, localCtx, extra = {}) => context.process({ activeCtx: ctx, localCtx, options, ...extra });

  async function visit(value, incoming, pointer = "", property = null, insideIndex = false) {
    if (Array.isArray(value)) {
      for (const [i, item] of value.entries()) await visit(item, incoming, `${pointer}/${i}`, property, insideIndex);
      return;
    }
    if (!object(value)) return;
    let ctx = incoming;
    const propertyScope = scoped(ctx, property);
    const keys = Object.keys(value).sort();
    // Non-propagating/type scopes survive value objects and node references,
    // but revert for child nodes, exactly as in the processor's expansion.
    const retainsScope = !Object.hasOwn(value, "@context") && keys.length <= 2 &&
      keys.some(key => expand(ctx, key) === "@value" || (keys.length === 1 && expand(ctx, key) === "@id"));
    if (!insideIndex && !retainsScope) ctx = ctx.revertToPreviousContext();
    if (propertyScope !== undefined) ctx = await apply(ctx, propertyScope, { propagate: true, overrideProtected: true });
    if (Object.hasOwn(value, "@context")) ctx = await apply(ctx, value["@context"]);
    const beforeTypes = ctx;
    for (const key of keys) {
      if (expand(ctx, key) !== "@type") continue;
      for (const type of [...values(value[key])].sort()) {
        const typeScope = scoped(beforeTypes, type);
        if (typeScope !== undefined) ctx = await apply(ctx, typeScope, { propagate: false });
      }
    }
    await properties(value, ctx, pointer, property);
  }

  async function properties(node, ctx, pointer, property) {
    // @value contents (including aliased @json value objects) are literals.
    if (Object.keys(node).some(key => expand(ctx, key) === "@value")) return;
    for (const key of Object.keys(node).sort()) {
      if (key === "@context") continue;
      const at = `${pointer}/${pointerPart(key)}`;
      const iri = expand(ctx, key);
      if (!key.startsWith("@") && !key.includes(":") && !ctx.mappings.has(key) &&
          ctx["@vocab"] === vocabulary && iri === `${vocabulary}${key}`) {
        warnings.push({
          severity: "warning", code: RECORD_WARNING_CODES.UNMAPPED_VOCABULARY,
          rel: entry.rel, pointer: at, term: key, iri,
          message: `${entry.rel}: ${JSON.stringify(at)} is undeclared and expands through the default vocabulary to ${JSON.stringify(iri)}; explicitly map adopter extension properties.`,
        });
      }
      if (iri === null || typeof iri !== "string") continue;
      if (iri === "@nest") {
        for (const [i, item] of values(node[key]).entries()) {
          if (object(item)) await properties(item, ctx, `${at}${Array.isArray(node[key]) ? `/${i}` : ""}`, property);
        }
        continue;
      }
      if (["@id", "@type", "@value", "@language", "@direction", "@index"].includes(iri)) continue;
      const mapping = ctx.mappings.get(key);
      if (mapping?.["@type"] === "@json") continue;
      const container = mapping?.["@container"] || [];
      if (container.includes("@language")) continue;
      const propertyScope = scoped(ctx, key);
      let childCtx = propertyScope === undefined ? ctx :
        await apply(ctx, propertyScope, { propagate: true, overrideProtected: true });
      if (["@index", "@id", "@type"].some(kind => container.includes(kind)) && object(node[key])) {
        if (container.includes("@type")) childCtx = childCtx.revertToPreviousContext();
        for (const label of Object.keys(node[key]).sort()) {
          if (container.includes("@type")) {
            const typeScope = scoped(childCtx, label);
            if (typeScope !== undefined) childCtx = await apply(childCtx, typeScope, { propagate: false });
          }
          await visit(node[key][label], childCtx, `${at}/${pointerPart(label)}`, key, true);
        }
      } else {
        const childProperty = ["@list", "@set"].includes(iri) ? property : iri === "@included" ? null : key;
        await visit(node[key], childCtx, at, childProperty);
      }
    }
  }

  try {
    await visit(entry.record, context.getInitialContext(options));
  } catch {
    // Invalid/unsupported contexts remain the existing JSON-LD validator's
    // responsibility. Do not guess mappings or change a validation outcome.
    return [];
  }
  return warnings;
}

export async function collectRecordWarnings(entries, options) {
  return [...authorityBasisWarnings(entries), ...(await Promise.all(
    entries.map(entry => namespaceWarnings(entry, options)),
  )).flat()];
}

export function printRecordWarnings(warnings) {
  for (const warning of warnings) console.log(`  warning [${warning.code}] ${warning.message}`);
}
