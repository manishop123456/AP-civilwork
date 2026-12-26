import {EMAIL,FORM_KEY,FOUNDER,PHONE,GSTIN,HOURS,PROJECTS,GALLERY,ONGOING,CLIENTS,TESTIMONIALS,SERVICES,AWARDS,AWARD_PHOTOS,NO_PHOTO,TEAM_PHOTOS,TEAM,SITE_PHOTOS} from './data.js';
import {SVC,at} from './timing.js';
import L from './logo.js';
const $=q=>document.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, line=a=>a.filter(Boolean).join(', ');
const css=getComputedStyle(document.documentElement), light=css.colorScheme=='light', q=new URLSearchParams(location.search);
const small=matchMedia('(max-width:820px)'), wide=matchMedia('(min-width:1121px)');

/* text that lives in data.js, for the part of the page given */
const fill=r=>{$$('[data-founder]',r).forEach(e=>e.textContent=FOUNDER);$$('[data-founder-alt]',r).forEach(e=>e.alt=`${FOUNDER}, founder of AP Civilworks`);
  $$('[data-email]',r).forEach(e=>{e.textContent=EMAIL;e.href='mailto:'+EMAIL});
  $$('[data-if]',r).forEach(e=>{const v={PHONE,GSTIN,HOURS}[e.dataset.if];v?e.querySelector('p').textContent=v:e.remove()})};

/* full-screen photos */
const box=$('#box');let set=[],at0=0;
const open=(s,i)=>{set=s;at0=(i+s.length)%s.length;const[src,cap]=set[at0],im=box.querySelector('img');im.src=src;im.alt=cap;box.querySelector('figcaption').textContent=cap;box.querySelectorAll('[data-d="-1"],[data-d="1"]').forEach(b=>b.hidden=s.length<2);box.open||box.showModal()};
const thumb=(dir,n,cap,i)=>`<button type="button" data-i="${i}" aria-label="Open photo: ${esc(cap)}"><img src="img/${dir}/${n}-s.webp" alt="" loading="lazy" decoding="async"></button>`;
const gallery=(el,dir,list)=>{if(!el)return;el.innerHTML=list.map(([n,c],i)=>`<li>${thumb(dir,n,c,i)}</li>`).join('');
  el.onclick=e=>{const b=e.target.closest('button');b&&open(list.map(([n,c])=>[`img/${dir}/${n}.webp`,c]),+b.dataset.i)}};

/* the menu: one dropdown open at a time. It closes after a click, with Escape, and when the pointer leaves */
const nav=$('#nav'),mb=$('#mb'),hd=$('header');
const drop=(li,focus)=>{$$('.dd',nav).forEach(d=>{const on=d==li;d.classList.toggle('open',on);d.querySelector('.dt').setAttribute('aria-expanded',on)});if(li&&focus)li.querySelector('.sub a').focus()};
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';document.documentElement.style.overflow=o?'hidden':'';if(!o)drop(null)};
let solids=[],keep=0; // a scroll the menu started is not the visitor scrolling down: the menu stays in view

export function init(){
  /* theme: logo and browser bar follow the page colour; the picker shows only with ?preview */
  if(light)$$('.logo').forEach(i=>i.src='img/logo-black.webp');
  $('meta[name=theme-color]').content=css.getPropertyValue('--bg').trim();
  if(q.has('preview')){const now=document.documentElement.dataset.theme||'0',b=document.createElement('div');b.id='pick';b.setAttribute('role','group');b.setAttribute('aria-label','Colour theme preview');
    b.innerHTML=['Current','Ivory & Champagne','Black & Silver','Beige & Brown','White & Platinum'].map((n,i)=>`<button type="button" data-t="${i}" aria-pressed="${i==now}">${esc(n)}</button>`).join('');document.body.append(b);
    try{const y=sessionStorage.apY;if(y){delete sessionStorage.apY;requestAnimationFrame(()=>scrollTo({top:+y,behavior:'instant'}))}}catch{}
    b.onclick=e=>{const t=e.target.dataset.t;if(!t)return;try{sessionStorage.apY=scrollY}catch{}const u=new URLSearchParams(location.search);u.set('theme',t);location.search=u}}
  fill($('footer'));$('#yr').textContent=new Date().getFullYear();
  /* loader mark */
  const d='M'+L.swoosh.map(([x,y])=>`${x} ${(1.5-y).toFixed(3)}`).join('L')+'Z'; $('#sw0').setAttribute('d',d); $('#sw1').setAttribute('d',d);

  mb.onclick=()=>menu(!nav.classList.contains('open'));
  nav.addEventListener('click',e=>{const t=e.target.closest('.dt');if(t){const li=t.parentNode;
    // a click on a dropdown that the pointer has just opened keeps it open
    if(li.dataset.hover){delete li.dataset.hover;drop(li);return}drop(li.classList.contains('open')?null:li);return}if(e.target.closest('a'))menu(false)});
  nav.addEventListener('keydown',e=>{const li=e.target.closest('.dd');if(!li)return;const items=$$('.sub a',li),k=items.indexOf(e.target);
    if(e.key=='ArrowDown'){e.preventDefault();if(k<0)drop(li,true);else items[(k+1)%items.length].focus()}
    else if(e.key=='ArrowUp'&&k>=0){e.preventDefault();k?items[k-1].focus():li.querySelector('.dt').focus()}
    else if(e.key=='Escape'&&li.classList.contains('open')){e.stopPropagation();drop(null);li.querySelector('.dt').focus()}});
  nav.addEventListener('focusout',e=>{const li=e.target.closest('.dd');if(li&&wide.matches&&!li.contains(e.relatedTarget)&&li.classList.contains('open'))drop(null)});
  $$('.dd',nav).forEach(li=>{let t;li.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse'&&wide.matches){clearTimeout(t);if(!li.classList.contains('open'))li.dataset.hover=1;drop(li)}});
    li.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse'&&wide.matches){delete li.dataset.hover;t=setTimeout(()=>li.classList.contains('open')&&drop(null),220)}})});
  addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

  let ly=0;const scrolled=()=>{const y=scrollY;if(performance.now()<keep){ly=y;hd.classList.remove('up')}if(Math.abs(y-ly)>8){hd.classList.toggle('up',y>ly&&y>300&&!nav.classList.contains('open')&&!nav.querySelector('.dd.open'));ly=y}
    hd.classList.toggle('tint',solids.some(s=>{const r=s.getBoundingClientRect();return r.top<60&&r.bottom>60}));
    $('#line').style.transform=`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`};
  addEventListener('scroll',scrolled,{passive:true});addEventListener('ap:page',scrolled);requestAnimationFrame(scrolled);hd.addEventListener('focusin',()=>hd.classList.remove('up'));

  box.onclick=e=>{const k=e.target.dataset.d;if(k=='0'||e.target==box)box.close();else if(k)open(set,at0+ +k)};
  box.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];k&&open(set,at0+k)};
}

/* the menu marks the page that is open */
export function current(file){$$('#nav a:not(.sub a),#fnav a').forEach(a=>a.getAttribute('href')==file?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}

/* scroll to #id. Inside a pinned scene the target is a point of its scroll, kept in data-at */
export function go(hash,smooth){let el=null;try{el=hash&&hash.length>1?document.getElementById(decodeURIComponent(hash.slice(1))):null}catch{}if(!el)return false;
  const pin=el.dataset.at&&el.closest('.pin'),nogl=document.documentElement.classList.contains('nogl');
  const y=pin&&!nogl?pin.getBoundingClientRect().top+scrollY+ +el.dataset.at*(pin.offsetHeight-innerHeight):el.getBoundingClientRect().top+scrollY-(el.matches('.solid')?0:90);
  keep=performance.now()+(smooth&&!calm?1500:300);document.querySelector('header').classList.remove('up');scrollTo({top:Math.max(0,y),behavior:smooth&&!calm?'smooth':'instant'});return el}

let cleanup=null;
/* everything one page needs. Window and media listeners share one signal, so unmount() removes them all */
export function mount(main){unmount();
  const ac=new AbortController(),sig={signal:ac.signal},io=[],m=s=>main.querySelector(s);
  const once=(els,f,o)=>{const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ob.unobserve(e.target);f(e.target)}}),o);els.forEach(e=>e&&ob.observe(e));io.push(ob)};
  fill(main);solids=[...$$('.solid',main),$('footer')];

  /* sections that wait for content are removed */
  if(!ONGOING.length)m('#ongoing')?.remove();if(!TESTIMONIALS.length)m('#testimonials')?.remove();

  /* services: per service the text, then the photo once the stones have built and settled (timing in timing.js).
     data-r: in from, in to, out to, out from (section progress) */
  const svc=m('#svc');if(svc){const o=(i,a,b,c,d)=>(i==5?[at(i,a),at(i,b),3,2]:[at(i,a),at(i,b),at(i,c),at(i,d)]).map(v=>+v.toFixed(4)).join(',');
    svc.insertAdjacentHTML('beforeend',SERVICES.map(([t,p,f,c],i)=>`<div class="beat say" id="${f}" data-at="${at(i,SVC.mark).toFixed(4)}" data-r="${o(i,SVC.text-.02,SVC.text+.03,SVC.photoOut+.04,SVC.photoOut)}"><h2>${esc(t)}</h2><p>${esc(p)}</p></div>
<figure class="beat shot" data-r="${o(i,SVC.photoIn,SVC.photoFull,SVC.photoGone,SVC.photoOut)}"><img src="img/service/${f}.webp" srcset="img/service/${f}-s.webp 760w,img/service/${f}.webp 1400w" sizes="(max-width:820px) 92vw,48vw" alt="${esc(c)}" width="1400" height="1050" loading="lazy" decoding="async"><span class="cov" aria-hidden="true">${Array.from({length:12},(_,k)=>`<i style="--d:${(((k%4)+(k/4|0))/5*.6).toFixed(2)}"></i>`).join('')}</span></figure>`).join(''));
    // the photos start covered, which stops lazy loading, so fetch them as the section gets near
    once([m('#services')],()=>$$('.shot img',main).forEach(i=>i.loading='eager'),{rootMargin:'150% 0px'})}
  const sel=m('#c-service');if(sel)sel.innerHTML='<option value="">Choose a service</option>'+[...SERVICES.map(s=>s[0]),'Other'].map(s=>`<option>${esc(s)}</option>`).join('');
  gallery(m('#sitepics'),'sites',SITE_PHOTOS);
  gallery(m('#crew'),'team',TEAM_PHOTOS);
  const ppl=m('#people');if(ppl){ppl.innerHTML=TEAM.map(t=>`<li><b>${esc(t.name)}</b><span>${esc(t.role||'')}</span></li>`).join('');ppl.hidden=!TEAM.length}

  /* completed projects */
  const frame=m('#frame'),list=m('#list');
  if(frame){const stops=[...new Set(PROJECTS.map(p=>p[4]))];let stop='All',shown;const plist=m('.plist'),thumbs=frame.querySelector('.thumbs'),im=frame.querySelector('img'),nt=frame.querySelector('.ntile');
    m('#rail').innerHTML=['All',...stops].map(s=>`<button type="button" aria-pressed="${s=='All'}" class="${/Beyond|Other|All/.test(s)?'off':''}" data-k="${s}">${s=='All'?'All '+PROJECTS.length:s}</button>`).join('');
    const show=id=>{const p=PROJECTS.find(p=>p[0]==id),g=GALLERY[id],none=NO_PHOTO.includes(id);
      if(shown!=id){shown=id;im.hidden=none;nt.hidden=!none;if(none)nt.firstChild.textContent=p[1];else{im.src=`img/${id}.jpg`;im.alt=line([p[1],p[3]||p[2]])}frame.querySelector('figcaption').textContent=line([p[1],p[2],p[3]]);
        thumbs.innerHTML=g?g.map((c,i)=>thumb(id,i+1,c,i)).join(''):'';thumbs.hidden=!g;if(g)thumbs.onclick=e=>{const b=e.target.closest('button');b&&open(g.map((c,i)=>[`img/${id}/${i+1}.webp`,`${p[1]}: ${c}`]),+b.dataset.i)}}
      $$('button[data-id]',list).forEach(b=>{const on=b.dataset.id==id;b.setAttribute('aria-current',on);if(on&&small.matches)b.after(frame)})};
    const draw=()=>{if(!small.matches||frame.parentNode!==plist)plist.append(frame);
      const r=PROJECTS.filter(p=>stop=='All'||p[4]==stop);
      list.innerHTML=r.map(p=>`<li><button type="button" data-id="${p[0]}"><b>${esc(p[1])}</b><span>${esc(line([p[2],p[3]]))}</span></button></li>`).join('');show(r[0][0])};
    list.onclick=e=>{const b=e.target.closest('button[data-id]');b&&show(b.dataset.id)};
    list.addEventListener('pointerover',e=>{const b=e.target.closest('button[data-id]');if(b&&e.pointerType=='mouse'&&!small.matches)show(b.dataset.id)});
    m('#rail').onclick=e=>{const b=e.target.closest('button');if(!b)return;stop=b.dataset.k;$$('#rail button',main).forEach(x=>x.setAttribute('aria-pressed',x==b));draw()};
    small.addEventListener('change',draw,sig);draw();
    addEventListener('claude:export',e=>e.detail.setRows('#list',PROJECTS.map(p=>({Project:p[1],Developer:p[2],Location:p[3]}))),sig)}

  /* ongoing projects */
  const going=m('.going');if(going)going.innerHTML=ONGOING.map(p=>`<li><img src="img/ongoing/${esc(p.photo)}" alt="${esc(line([p.name,p.location]))}" loading="lazy"><h3>${esc(p.name)}</h3><p>${esc(line([p.developer,p.location]))}</p><p class="state">Under execution</p></li>`).join('');

  /* partners, in tier order */
  if(m('.tiles.best')){const tile=(c,i)=>`<li style="--i:${i}${c.tile?`;--tile:${c.tile}`:''}">${c.logo?`<img src="img/clients/${c.logo}.webp" alt="${esc(c.name)}" width="${c.w}" height="${c.h}" style="width:${c.s}%" loading="lazy" decoding="async">`:`<span>${esc(c.name)}</span>`}</li>`;
    const tier=t=>CLIENTS.filter(c=>c.tier==t).map(tile).join('');
    m('.tiles.best').innerHTML=tier('best');m('.tiles.better').innerHTML=tier('better');
    m('.belt').innerHTML=`<ul class="tiles good">${tier('good')}</ul>`+(calm?'':`<ul class="tiles good" aria-hidden="true">${tier('good')}</ul>`)}

  /* testimonials */
  const qs=m('.quotes');if(qs&&TESTIMONIALS.length){qs.innerHTML=TESTIMONIALS.map(t=>`<li><blockquote>${esc(t.quote)}</blockquote>${t.logo?`<img src="img/clients/${esc(t.logo)}.webp" alt="" loading="lazy">`:''}<p><b>${esc(t.name)}</b>${esc(line([t.role,t.company]))}</p></li>`).join('');
    m('.qnav').hidden=TESTIMONIALS.length<2;m('.qnav').onclick=e=>{const k=+e.target.dataset.d;k&&qs.scrollBy({left:k*(qs.firstElementChild.offsetWidth+24),behavior:calm?'auto':'smooth'})}}

  /* awards */
  const time=m('#time');if(time)time.innerHTML=AWARDS.map(([d,t,b])=>`<li><time>${d}</time><b>${esc(t)}</b><span>${esc(b)}</span></li>`).join('');
  gallery(m('#awardpics'),'awards',AWARD_PHOTOS);
  const count=e=>{const n=+e.dataset.n,x=e.dataset.x||'',t0=performance.now(),f=t=>{if(!e.isConnected)return;const k=Math.min(1,Math.max(0,t-t0)/1400);e.textContent=Math.round(n*(1-(1-k)**3))+x;k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
  if(!calm)once($$('.counts dd',main),count,{threshold:.6});
  once($$('.tiles,.time,.solid h2',main),e=>e.classList.add('in'),{threshold:.15});

  /* enquiry: posts to the form service, or opens the visitor's email app while there is no key */
  const F=m('#cf');if(F){const send=m('#send'),said=m('#said'),val=k=>F.elements[k].value.trim();
    const fields=()=>[['Name','name'],['Company','company'],['Email','email'],['Phone','phone'],['Service needed','service'],['Site location','site']].map(([l,k])=>[l,val(k)]).filter(r=>r[1]);
    const mailto=()=>`mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry from '+val('name'))}&body=${encodeURIComponent(fields().map(r=>r.join(': ')).join('\r\n')+'\r\n\r\n'+val('message'))}`;
    const bad={name:v=>v?'':'Enter your full name.',email:v=>!v?'Enter your email address so we can reply.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'This email address looks incomplete. Use the form name@example.com.',message:v=>v?'':'Describe the work: area, stone, dates, anything useful.'};
    const check=k=>{const e=F.elements[k],msg=bad[k](val(k));e.setAttribute('aria-invalid',!!msg);m('#'+e.getAttribute('aria-describedby')).textContent=msg;return!msg};
    const label=(t,off)=>{send.textContent=t;send.disabled=!!off};
    Object.keys(bad).forEach(k=>{F.elements[k].addEventListener('blur',()=>val(k)&&check(k));F.elements[k].addEventListener('input',()=>F.elements[k].getAttribute('aria-invalid')=='true'&&check(k))});
    F.addEventListener('input',()=>{if(send.textContent!='Send Enquiry'&&!send.disabled){label('Send Enquiry');said.textContent=''}});
    F.onsubmit=async e=>{e.preventDefault();if(send.disabled)return;const no=Object.keys(bad).filter(k=>!check(k));if(no.length){F.elements[no[0]].focus();return}
      if(val('botcheck'))return;
      if(!FORM_KEY){location.href=mailto();said.innerHTML=`Your email app should open with this enquiry filled in. Press send there. If nothing opened, write to <a href="mailto:${EMAIL}">${EMAIL}</a>.`;return}
      const to=val('email');label('Sending…',true);said.textContent='';
      try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},signal:AbortSignal.timeout(20000),
          body:JSON.stringify({access_key:FORM_KEY,subject:`Website enquiry from ${val('name')}`,from_name:'AP Civilworks website',replyto:to,botcheck:'',...Object.fromEntries(fields().map(([l,v])=>[l=='Email'?'email':l=='Name'?'name':l,v])),message:val('message')})});
        const j=await r.json().catch(()=>({}));if(!r.ok||!j.success)throw Error(j.message||`the form service answered with error ${r.status}`);
        F.reset();label('Enquiry sent');said.textContent=`We'll reply to ${to} soon.`}
      catch(x){label('Send Enquiry');const why=x.name=='TimeoutError'?'the form service took too long to answer':x instanceof TypeError?'there is no connection to the form service':x.message;
        said.innerHTML=`Your enquiry was not sent: ${esc(why)}. <a href="${esc(mailto())}">Send it from your email app instead</a>.`}};
    m('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(EMAIL);b.textContent='Copied'}catch{getSelection().selectAllChildren(m('.big a'));b.textContent='Press Ctrl+C to copy'}setTimeout(()=>b.isConnected&&(b.textContent='Copy Email'),2200)}}

  cleanup=()=>{ac.abort();io.forEach(o=>o.disconnect());solids=[]};
  dispatchEvent(new Event('ap:page'))}

export function unmount(){cleanup?.();cleanup=null;if(box.open)box.close();menu(false)}
