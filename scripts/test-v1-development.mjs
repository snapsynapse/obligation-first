import assert from 'node:assert/strict';
import {loadSchemas} from './lib/adopter-kit.mjs';
import {validateNamingProfileDocument} from './validate-naming-profile.mjs';
import {parseAppliesTo, parseVersion} from './lib/version-range.mjs';
import {readFileSync} from 'node:fs';
import path from 'node:path';
const {ajv}=await loadSchemas(path.resolve('schema'));
const check=ajv.getSchema('https://obligationfirst.org/v1/schema/allegation.schema.json');
const subject={'@type':'of:Allegation','@id':'https://example.org/claim/book'};
for(const [fields,ok] of [[{},false],[{text:' '},false],[{summary:'\n'},false],[{summary:'Issue',text:' '},false],[{text:'Claim',summary:3},false],[{text:'Claim'},true],[{summary:'Issue'},true],[{text:'Claim',summary:'Issue'},true]]){
  assert.equal(check({...subject,...fields}),ok,JSON.stringify(fields));
}
console.log('Eight Allegation shape controls passed. Quotation and attribution need source review.');
for(const owner of ['every-ai-law','publedge','ai-incident-law']){
  const root=path.resolve(process.argv[2],owner);
  const read=file=>JSON.parse(readFileSync(path.join(root,file)));
  const profile=read(read('.of-conformance.json').profile);
  assert.deepEqual(await validateNamingProfileDocument(profile),[]);
  assert(!parseAppliesTo(profile.appliesTo).test(parseVersion('1.0.0')));
  for(const [key,value] of Object.entries(profile.entities)){
    const noList=structuredClone(profile);
    delete noList.entities[key].crosswalks;
    assert((await validateNamingProfileDocument(noList)).some(s=>s.includes('crosswalks')));
    const noTemplate=structuredClone(profile);
    delete noTemplate.entities[key].uriTemplate;
    const errors=await validateNamingProfileDocument(noTemplate);
    if(key==='Tombstone')assert.deepEqual(errors,[]);
    else assert(errors.some(s=>s.includes('uriTemplate')));
  }
  const trial=structuredClone(profile);
  trial.appliesTo='obligation-first >=1.0.0 <1.0.1';
  const range=parseAppliesTo(trial.appliesTo);
  for(const version of ['0.6.9','1.0.0','1.0.1','2.0.0'])assert.equal(range.test(parseVersion(version)),version==='1.0.0');
  console.log(owner,profile.appliesTo,'excludes v1. Template, crosswalk and trial range controls passed.');
}
