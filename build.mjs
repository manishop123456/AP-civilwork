// Builds the seven pages: node build.mjs
// Each page in src/pages/ holds its title, description and <main>. This script wraps it in the shared
// head, header, menu and footer from src/layout.html, and writes index.html, about.html ... in this folder.
// Run it after editing anything in src/ or the menu below. data.js needs no build: the pages read it as they load.
import fs from 'node:fs';
import {SERVICES} from './data.js';

const PAGES=[
 {file:'index.html',src:'home',label:'Home'},
 {file:'about.html',src:'about',label:'About Us',sub:[['company','About the Company'],['founder','Founder'],['mission','Mission and Vision'],['why','Why Choose AP Civilworks'],['awards','Awards and Recognition'],['team','Meet the Team']]},
 {file:'services.html',src:'services',label:'Our Services',sub:SERVICES.map(s=>[s[2],s[0]])},
 {file:'process.html',src:'process',label:'Our Process'},
 {file:'portfolio.html',src:'portfolio',label:'Our Portfolio'},
 {file:'partners.html',src:'partners',label:'Our Partners'},
 {file:'contact.html',src:'contact',label:'Contact Us',cta:true}];

const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const menu=now=>'<ul>'+PAGES.map(p=>{const cur=p.file==now?' aria-current="page"':'',a=`<a href="${p.file}"${p.cta?' class="cta"':''}${cur}>${p.label}</a>`;
  if(!p.sub)return`<li>${a}</li>`;const id='m-'+p.src;
  return`<li class="dd">${a}<button type="button" class="dt" aria-expanded="false" aria-controls="${id}" aria-label="${p.label}: show sections"></button>
    <ul class="sub" id="${id}">${p.sub.map(([h,t])=>`<li><a href="${p.file}#${h}">${esc(t)}</a></li>`).join('')}</ul></li>`}).join('\n    ')+'</ul>';
const foot='<ul>'+PAGES.map(p=>`<li><a href="${p.file}">${p.label}</a></li>`).join('')+'</ul>';

const layout=fs.readFileSync('src/layout.html','utf8').replace(/\r\n/g,'\n');
for(const p of PAGES){
  const src=fs.readFileSync(`src/pages/${p.src}.html`,'utf8').replace(/\r\n/g,'\n');
  const m=src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);if(!m)throw Error(`src/pages/${p.src}.html: missing the --- header`);
  const meta=Object.fromEntries(m[1].split('\n').map(l=>{const i=l.indexOf(':');return[l.slice(0,i).trim(),l.slice(i+1).trim()]}));
  const out=layout.replace(/\{\{(\w+)\}\}/g,(_,k)=>({title:esc(meta.title),description:esc(meta.description),search:esc(meta.search||meta.description),
    head:meta.head?fs.readFileSync(`src/${meta.head}`,'utf8').trim():'',page:p.src,menu:menu(p.file),foot,main:m[2].trim()})[k]??(()=>{throw Error('unknown {{'+k+'}}')})());
  fs.writeFileSync(p.file,out);console.log('wrote',p.file)}
