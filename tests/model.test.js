import {test} from 'node:test';import assert from 'node:assert/strict';import {normalize,sections,completeness} from '../model.js';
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
