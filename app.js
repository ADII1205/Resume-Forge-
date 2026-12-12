import {plainText,maxDraftBytes,parseDraft,normalize,sections,completeness} from './model.js';
const $=id=>document.getElementById(id), form=$('form'), paper=$('paper'), key='resume-forge-v1';
let data=normalize({});try{data=normalize(JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
const sample={name:'Aarav Example',role:'Product engineering intern',email:'aarav@example.com',location:'Pune, India',summary:'Curious builder focused on accessible web applications and clear documentation.',experience:'Example internship | 2025\nBuilt a responsive dashboard and documented setup steps.',projects:'Task board — browser-based project organizer',education:'Example University | 2024–2028',skills:'JavaScript, HTML, CSS, Git'};
function node(tag,value,cls){const n=document.createElement(tag);n.textContent=value;if(cls)n.className=cls;return n}
function render(){$('text').disabled=!Object.values(data).some(Boolean);paper.replaceChildren(node('h1',data.name||'Your name'),node('p',data.role||'Professional headline','headline'),node('p',[data.email,data.location].filter(Boolean).join(' • '),'contact'));for(const [title,body] of sections(data)){const s=document.createElement('section');s.append(node('h2',title),node('p',body));paper.append(s)}const score=completeness(data);$('meter').value=score;$('progress').textContent=score+'% filled';paper.className='paper '+$('theme').value;}
function save(){try{localStorage.setItem(key,JSON.stringify(data));$('status').textContent='Draft saved on this device.'}catch{$('status').textContent='Storage unavailable. Export JSON to save.'}render()}
function fill(){for(const k of Object.keys(data))form.elements.namedItem(k).value=data[k];render()}
form.addEventListener('input',()=>{data=normalize(Object.fromEntries(new FormData(form)));save()});$('theme').addEventListener('change',render);$('sample').onclick=()=>{if(Object.values(data).some(Boolean)&&!confirm('Replace current draft with example?'))return;data=normalize(sample);fill();save()};$('clear').onclick=()=>{if(confirm('Clear this local draft?')){data=normalize({});fill();save()}};$('print').onclick=()=>window.print();
function download(content,type,filename){
 const url=URL.createObjectURL(new Blob([content],{type}));
 const a=document.createElement('a');
 a.href=url;
 a.download=filename;
 a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('text').onclick=()=>download(plainText(data),'text/plain;charset=utf-8','resume.txt');
$('export').onclick=()=>download(JSON.stringify(data,null,2),'application/json','resume.json');
$('chooseDraft').onclick=()=>$('import').click();
$('import').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>maxDraftBytes)throw Error('File exceeds 256 KiB');const draft=parseDraft(await f.text());if(Object.values(data).some(Boolean)&&!confirm('Replace current draft?'))return;data=draft;fill();save()}catch(err){$('status').textContent='Import failed: '+err.message}finally{e.target.value=''}};fill();