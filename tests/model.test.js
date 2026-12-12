import {test} from 'node:test';import assert from 'node:assert/strict';import {plainText,maxDraftBytes,parseDraft,normalize,sections,completeness} from '../model.js';
test('normalizes and rejects non-string fields',()=>{assert.equal(normalize({name:' Ada ',role:9}).name,'Ada');assert.equal(normalize({role:9}).role,'')});test('omits empty sections',()=>assert.deepEqual(sections({skills:'JS'}),[['Skills','JS']]));test('empty and complete score',()=>{assert.equal(completeness({}),0);assert.equal(completeness({name:'A',role:'B',summary:'C',experience:'D',education:'E',skills:'F'}),100)});test('caps field lengths',()=>assert.equal(normalize({name:'x'.repeat(5000)}).name.length,4000));


test('null inputs and whitespace-only fields remain empty',()=>{
 assert.deepEqual(normalize(null),normalize({}));
 assert.equal(completeness({name:'   ',email:'a@example.test',location:'Test'}),0);
 assert.deepEqual(sections({summary:'  ',projects:'\n'}),[]);
});
test('normalization keeps the supported fields and section order',()=>{
 const input={projects:' P ',summary:' S ',skills:' JS ',experience:' E ',education:' D ',unknown:'ignore'};
 const model=normalize(input);
 assert.equal(Object.hasOwn(model,'unknown'),false);
 assert.deepEqual(sections(input),[['Profile','S'],['Experience','E'],['Projects','P'],['Education','D'],['Skills','JS']]);
 assert.equal(input.projects,' P ');
});

test('normalization ignores inherited fields and non-record arrays',()=>{
 const inherited=Object.create({name:'Inherited',role:'Not supplied'}); inherited.skills=' JavaScript ';
 assert.equal(normalize(inherited).name,'');
 assert.equal(normalize(inherited).role,'');
 assert.equal(normalize(inherited).skills,'JavaScript');
 const invalid=[]; invalid.name='Not a record';
 assert.deepEqual(normalize(invalid),normalize({}));
});

test('imports a complete draft or rejects it before replacement',()=>{
 const valid={name:'Ada',experience:'x'.repeat(4000)};
 assert.deepEqual(parseDraft('\uFEFF'+JSON.stringify(valid)),normalize(valid));
 for(const invalid of [null,[],{name:'  '},{name:'Ada',skills:5},{...valid,experience:valid.experience+'x'}]){
  assert.throws(()=>parseDraft(JSON.stringify(invalid)));
 }
});

test('every full-length multilingual draft fits the import byte limit',()=>{
 for(const ch of ['क','\u0001']){
  const draft=Object.fromEntries(Object.keys(normalize({})).map(k=>[k,ch.repeat(4000)]));
  const raw=JSON.stringify(draft,null,2);
  assert.ok(Buffer.byteLength(raw)>100000);
  assert.ok(Buffer.byteLength(raw)<=maxDraftBytes);
  assert.deepEqual(parseDraft(raw),draft);
 }
});

test('plain text omits preview placeholders and preserves Unicode and line breaks',()=>{
 assert.equal(plainText({}),'');
 assert.equal(plainText({name:'  अमर ',location:'Pune',experience:'One\nTwo',skills:'Go'}),
  'अमर\nPune\n\nEXPERIENCE\nOne\nTwo\n\nSKILLS\nGo\n');
});
