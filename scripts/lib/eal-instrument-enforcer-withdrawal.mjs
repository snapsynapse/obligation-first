import assert from 'node:assert/strict';

// These three withdrawals correct the projection of an authority's general role
// onto a specific instrument. No replacement enforcer is asserted. The owner
// admission digest covers the full packet, including its evidence and limits.
export const EAL_ENFORCER_WITHDRAWAL = 'every-ai-law-instrument-enforcer-withdrawal-v1';
const base = 'https://everyailaw.com/';
const cases = [
  {
    instrument: 'california-ab3030', authority: 'california-dmhc',
    owner: 'data/authorities/california-dmhc.md', unit: 'section:Notes/text',
    sha256: '34183e19a8e0c2056d771d709197f98c39453a1efd9bc889a92c9813190050e4',
  },
  {
    instrument: 'oregon-sb1546', authority: 'oregon-ag',
    owner: 'data/authorities/oregon-ag.md', unit: 'section:Notes/text',
    sha256: '99d04c29d949c6c79d29e5c16ee29bc984180816233d37b1edbd0bfe98ee6f83',
  },
  {
    instrument: 'illinois-hb3773', authority: 'illinois-dol',
    owner: 'data/instruments/illinois-hb3773.md',
    unit: 'section:Prohibition on Discriminatory AI in Employment/subsection:Sources/text',
    sha256: '979cbfbce1b4c5da8a594e31262deb0c6be084466edd974ccc6d34039bec5d3c',
  },
];

function projected(records, id, slug, type, source) {
  const found = records.filter(record => record['@id'] === id);
  assert.equal(found.length, 1, 'Expected one projected record for ' + id);
  const [record] = found;
  assert.equal(record['@type'], type, 'Wrong record type for ' + id);
  assert.equal(record['eal:id'], slug, 'Wrong native identity for ' + id);
  assert.equal(record['eal:source_review_record'], source, 'Wrong native source for ' + id);
  assert.ok(!record.deprecated, 'Retired projection for ' + id);
  return record;
}

// Return only the fixed owner routing. The common migration validator still
// reads and hashes each actual admission and checks its review, unit and dates.
export function enforcerWithdrawalOwners({ entries, records, before, actual }) {
  assert.equal(entries.length, cases.length, 'Expected exactly three enforcer withdrawals');
  const owners = new Map();
  for (const { instrument, authority, owner, unit, sha256 } of cases) {
    const subject = base + 'instrument/' + instrument + '.json';
    const target = base + 'authority/' + authority + '.json';
    const entry = entries.find(item => item.change.subject === subject);
    assert.ok(entry, 'Missing enforcer withdrawal for ' + subject);
    assert.deepEqual(entry.change, {
      kind: 'top', subject, predicate: 'enforcedBy', old_targets: [target], new_targets: [],
    }, 'Only the reviewed enforcedBy removal is allowed for ' + subject);
    assert.deepEqual(entry.source_admission, {
      path: 'data/admission/receipts.json', pointer: '/records/' + owner.replaceAll('/', '~1'),
      sha256, reviewed_units: [unit], relationship_unit: 'adapter:' + EAL_ENFORCER_WITHDRAWAL,
      adapter: { name: EAL_ENFORCER_WITHDRAWAL, instrument_id: instrument, authority_id: authority },
    }, 'Enforcer admission binding drifted for ' + subject);
    const law = projected(records, subject, instrument, 'of:Instrument', 'data/instruments/' + instrument + '.md');
    assert.ok(!Object.hasOwn(law, 'enforcedBy'), 'Instrument retains enforcedBy: ' + subject);
    const body = projected(records, target, authority, 'of:Authority', 'data/authorities/' + authority + '.md');
    assert.deepEqual(body.roles, ['enforcer'], 'General authority role drifted for ' + target);
    owners.set(subject, owner);
  }
  // Ordinary migration discovery ignores purely additive edges. This bounded
  // correction must preserve every other edge, including unrelated statutes.
  assert.equal(before?.adopter, base, 'Expected EveryAILaw comparison fingerprint');
  assert.equal(before.fingerprint_version, 3, 'Expected v3 comparison fingerprint');
  assert.equal(actual.fingerprint_version, 3, 'Expected v3 candidate fingerprint');
  const withdrawn = before.exact_edges.filter(([id, predicate]) => owners.has(id) && predicate === 'enforcedBy');
  const reviewed = entries.map(({ change }) => [change.subject, change.predicate, change.old_targets[0]]);
  assert.deepEqual(withdrawn.sort(), reviewed.sort(), 'Wrong enforcer comparison edges');
  const expected = before.exact_edges.filter(edge => !withdrawn.includes(edge));
  assert.deepEqual(actual.exact_edges, expected, 'Unexpected edge in enforcer withdrawal');
  for (const key of ['adopter', 'nested_edges', 'id_inventory', 'actor_roles', 'provenance_claims', 'provenance_dates']) {
    assert.ok(before[key] != null, 'Missing enforcer comparison field: ' + key);
    assert.deepEqual(actual[key], before[key], 'Enforcer withdrawal changed ' + key);
  }
  return owners;
}
