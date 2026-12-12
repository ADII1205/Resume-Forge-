const fieldLimit=4000;
// Nine fields can each require six bytes per escaped UTF-16 code unit.
export const maxDraftBytes=256*1024;
export function normalize(input) {
 const x=input&&typeof input==="object"&&!Array.isArray(input)?input:{};
 const clean=v=>typeof v==="string"?v.trim().slice(0,fieldLimit):"";
 const keys=["name","role","email","location","summary","skills","experience","education","projects"];
 return Object.fromEntries(keys.map(k=>[k,clean(Object.hasOwn(x,k)?x[k]:undefined)]));
}

export function sections(data) {const d=normalize(data);return [["Profile",d.summary],["Experience",d.experience],["Projects",d.projects],["Education",d.education],["Skills",d.skills]].filter(x=>x[1]);}

export function completeness(data){const d=normalize(data);const keys=["name","role","summary","experience","education","skills"];return Math.round(keys.filter(k=>d[k]).length/keys.length*100);}

export function parseDraft(text) {
 const record=JSON.parse(text.replace(/^\uFEFF/,''));
 const draft=normalize(record);
 if(!Object.values(draft).some(Boolean)) throw Error('No resume content found');
 for(const key of Object.keys(draft)){
  if(!Object.hasOwn(record,key)) continue;
  if(typeof record[key]!=='string') throw Error('Invalid text for '+key);
  if(record[key].trim().length>fieldLimit) throw Error(key+' exceeds 4000 characters');
 }
 return draft;
}

export function plainText(input) {
 const draft=normalize(input);
 const contact=[draft.email,draft.location].filter(Boolean).join(' | ');
 const header=[draft.name,draft.role,contact].filter(Boolean).join('\n');
 const blocks=sections(draft).map(([title,body])=>title.toUpperCase()+'\n'+body);
 const text=[header,...blocks].filter(Boolean).join('\n\n');
 return text ? text+'\n' : '';
}
