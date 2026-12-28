// Builds the pages: node build.mjs
// Each page in src/pages/ holds its title, description and <main>. This script wraps it in the shared
// head, header, menu and footer from src/layout.html, and writes index.html, about.html ... in this folder.
// Run it after editing anything in src/ or the menu below. data.js needs no build: the pages read it as they load.
import fs from 'node:fs';
import {SERVICES,ONGOING,CLIENTS} from './data.js';

const PAGES=[
 {file:'index.html',src:'home',label:'Home'},
 {file:'about.html',src:'about',label:'About Us',sub:[['company','About the Company'],['founder','Founder'],['mission','Mission and Vision'],['why','Why Choose APCIVILWORKS'],['awards','Awards and Recognition'],['team','The People Behind Every Build']]},
 {file:'services.html',src:'services',label:'Our Services',sub:SERVICES.map(s=>[s[2],s[0]])},
 {file:'process.html',src:'process',label:'Our Process'},
 {file:'completed-projects.html',src:'completed',label:'Completed Projects'},
 {file:'ongoing-projects.html',src:'ongoing',label:'Ongoing Projects'},
 {file:'clients.html',src:'clients',label:'Our Clients'},
 {file:'contact.html',src:'contact',label:'Contact Us',cta:true},
 {file:'privacy.html',src:'privacy',label:'Privacy Policy',legal:true},
 {file:'terms.html',src:'terms',label:'Terms and Conditions',legal:true}];
// old addresses that may have been shared
const MOVED={'portfolio.html':'completed-projects.html','partners.html':'clients.html'};

const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const menu=now=>'<ul>'+PAGES.filter(p=>!p.legal).map(p=>{const cur=p.file==now?' aria-current="page"':'',a=`<a href="${p.file}"${p.cta?' class="cta"':''}${cur}>${p.label}</a>`;
  if(!p.sub)return`<li>${a}</li>`;const id='m-'+p.src;
  return`<li class="dd">${a}<button type="button" class="dt" aria-expanded="false" aria-controls="${id}" aria-label="${p.label}: show sections"></button>
    <ul class="sub" id="${id}">${p.sub.map(([h,t])=>`<li><a href="${p.file}#${h}">${esc(t)}</a></li>`).join('')}</ul></li>`}).join('\n    ')+'</ul>';
const fsvc='<ul>'+SERVICES.map(s=>`<li><a href="services.html#${s[2]}">${esc(s[0])}</a></li>`).join('')+'</ul>';
const foot='<ul>'+PAGES.filter(p=>!p.legal).map(p=>`<li><a href="${p.file}">${p.label}</a></li>`).join('')+'</ul>';

// the numbers, shown on Home and About Us
const COUNTS=`<dl class="counts">
      <div><dt>Completed projects, pan-India</dt><dd data-n="120" data-x="+">120+</dd></div>
      <div><dt>Ongoing projects</dt><dd data-n="${ONGOING.length}">${ONGOING.length}</dd></div>
      <div><dt>Esteemed clients</dt><dd data-n="${CLIENTS.length}">${CLIENTS.length}</dd></div>
      <div><dt>Years of experience</dt><dd data-n="34" data-x="+">34+</dd></div>
    </dl>`;
const layout=fs.readFileSync('src/layout.html','utf8').replace(/\r\n/g,'\n');
for(const p of PAGES){
  const src=fs.readFileSync(`src/pages/${p.src}.html`,'utf8').replace(/\r\n/g,'\n');
  const m=src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);if(!m)throw Error(`src/pages/${p.src}.html: missing the --- header`);
  const meta=Object.fromEntries(m[1].split('\n').map(l=>{const i=l.indexOf(':');return[l.slice(0,i).trim(),l.slice(i+1).trim()]}));
  const out=layout.replace(/\{\{(\w+)\}\}/g,(_,k)=>({title:esc(meta.title),description:esc(meta.description),search:esc(meta.search||meta.description),
    head:meta.head?fs.readFileSync(`src/${meta.head}`,'utf8').trim():'',page:p.src,menu:menu(p.file),foot,fsvc,main:m[2].trim().replace('{{counts}}',()=>COUNTS)})[k]??(()=>{throw Error('unknown {{'+k+'}}')})());
  fs.writeFileSync(p.file,out);console.log('wrote',p.file)}

for(const[from,to]of Object.entries(MOVED))fs.writeFileSync(from,`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>APCIVILWORKS</title><meta name="robots" content="noindex"><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0;url=${to}"><a href="${to}">This page has moved</a></html>\n`);
