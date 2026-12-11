export function normalize(input) {
 const x=input&&typeof input==="object"&&!Array.isArray(input)?input:{};
 const clean=v=>typeof v==="string"?v.trim().slice(0,4000):"";
 const keys=["name","role","email","location","summary","skills","experience","education","projects"];
 return Object.fromEntries(keys.map(k=>[k,clean(Object.hasOwn(x,k)?x[k]:undefined)]));
}

export function sections(data) {const d=normalize(data);return [["Profile",d.summary],["Experience",d.experience],["Projects",d.projects],["Education",d.education],["Skills",d.skills]].filter(x=>x[1]);}

export function completeness(data){const d=normalize(data);const keys=["name","role","summary","experience","education","skills"];return Math.round(keys.filter(k=>d[k]).length/keys.length*100);}