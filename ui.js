import {BRAND,EMAIL,WHATSAPP,FOUNDER,PROJECTS,STOPS,GALLERY,ONGOING,CLIENTS,TESTIMONIALS,SERVICES,AWARDS,NO_PHOTO,TEAM_PHOTOS,SITE_PHOTOS} from './data.js';
import {SVC,at} from './timing.js';
import L from './logo.js';
const $=q=>document.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, line=a=>a.filter(Boolean).join(', ');
const css=getComputedStyle(document.documentElement), light=css.colorScheme=='light', q=new URLSearchParams(location.search);
const small=matchMedia('(max-width:820px)'), wide=matchMedia('(min-width:1281px)');

/* text that lives in data.js, for the part of the page given */
const fill=r=>{$$('[data-founder]',r).forEach(e=>e.textContent=FOUNDER);$$('[data-founder-alt]',r).forEach(e=>e.alt=`${FOUNDER}, founder of ${BRAND}`);
  $$('[data-email]',r).forEach(e=>{e.textContent=EMAIL;e.href='mailto:'+EMAIL});};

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
  if(!TESTIMONIALS.length)m('#testimonials')?.remove();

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

  /* project list (Completed and Ongoing): pick a row, or hover it with a mouse, to see the building.
     Completed also has the area filter and photo galleries */
  const frame=m('#frame'),list=m('#list');
  if(frame){const rail=m('#rail'),going=!!m('#ongoing');let stop='All',shown;const plist=m('.plist'),thumbs=frame.querySelector('.thumbs'),im=frame.querySelector('img'),nt=frame.querySelector('.ntile');
    const items=going?ONGOING.map(([id,n,d,a])=>({id,n,d:d==n?'':d,a,src:`img/ongoing/${id}.jpg`}))
      :PROJECTS.map(([id,n,d,a,s])=>({id,n,d,a,stop:s,src:NO_PHOTO.includes(id)?null:`img/${id}.jpg`,g:GALLERY[id]}));
    if(rail)rail.innerHTML=['All',...STOPS].map(s=>`<button type="button" aria-pressed="${s=='All'}" class="${/Beyond|Other|All/.test(s)?'off':''}" data-k="${s}">${s=='All'?'All '+items.length:s}</button>`).join('');
    const show=id=>{const p=items.find(p=>p.id==id),g=p.g;
      if(shown!=id){shown=id;im.hidden=!p.src;nt.hidden=!!p.src;if(!p.src)nt.firstChild.textContent=p.n;else{im.src=p.src;im.alt=line([p.n,p.a||p.d])}frame.querySelector('figcaption').textContent=line([p.n,p.d,p.a]);
        thumbs.innerHTML=g?g.map((c,i)=>thumb(id,i+1,c,i)).join(''):'';thumbs.hidden=!g;if(g)thumbs.onclick=e=>{const b=e.target.closest('button');b&&open(g.map((c,i)=>[`img/${id}/${i+1}.webp`,`${p.n}: ${c}`]),+b.dataset.i)}}
      $$('button[data-id]',list).forEach(b=>{const on=b.dataset.id==id;b.setAttribute('aria-current',on);if(on&&small.matches)b.after(frame)})};
    const draw=()=>{if(!small.matches||frame.parentNode!==plist)plist.append(frame);
      const r=items.filter(p=>stop=='All'||p.stop==stop);
      list.innerHTML=r.map(p=>`<li><button type="button" data-id="${p.id}"><b>${esc(p.n)}</b><span>${esc(line([p.d,p.a]))}</span></button></li>`).join('');show(r[0].id)};
    list.onclick=e=>{const b=e.target.closest('button[data-id]');b&&show(b.dataset.id)};
    list.addEventListener('pointerover',e=>{const b=e.target.closest('button[data-id]');if(b&&e.pointerType=='mouse'&&!small.matches)show(b.dataset.id)});
    if(rail)rail.onclick=e=>{const b=e.target.closest('button');if(!b)return;stop=b.dataset.k;$$('#rail button',main).forEach(x=>x.setAttribute('aria-pressed',x==b));draw()};
    small.addEventListener('change',draw,sig);draw();
    addEventListener('claude:export',e=>e.detail.setRows('#list',items.map(p=>({Project:p.n,Developer:p.d,Location:p.a}))),sig)}

  /* clients: the grid in tier order, and the rolling rows on Home */
  const tile=(c,i)=>`<li style="--i:${i}${c.tile?`;--tile:${c.tile}`:''}"><div>${c.logo?`<img src="img/clients/${c.logo}.webp" alt="${esc(c.name)}" width="${c.w}" height="${c.h}" style="width:${c.s}%" loading="lazy" decoding="async">`:`<span>${esc(c.name)}</span>`}</div></li>`;
  if(m('.tiles.best')){let n=0;['best','better','good'].forEach(t=>{m('.tiles.'+t).innerHTML=CLIENTS.filter(c=>c.tier==t).map((c,i)=>tile(c,i%5+(i/5|0))).join('')})}
  $$('.belt',main).forEach((b,k)=>{const h=Math.ceil(CLIENTS.length/2),l=(k?CLIENTS.slice(h):CLIENTS.slice(0,h)).map(tile).join('');b.innerHTML=`<ul class="tiles roller in">${l}</ul>`+(calm?'':`<ul class="tiles roller in" aria-hidden="true">${l}</ul>`)});

  /* client list (Our Clients): search, sort and pages over CLIENTS. Each client keeps its number in the list */
  const ct=m('#client-list');if(ct){
    const all=CLIENTS.map((c,i)=>({no:i+1,name:c.name})),body=m('#ct-body'),info=m('#ct-info'),pages=m('#ct-pages'),q=m('#ct-q'),size=m('#ct-size'),ths=$$('thead th',ct);
    let key='no',dir=1,page=1;
    const draw=keep=>{
      const s=q.value.trim().toLowerCase(),rows=all.filter(r=>r.name.toLowerCase().includes(s))
        .sort((a,b)=>dir*(key=='no'?a.no-b.no:a.name.localeCompare(b.name,'en',{sensitivity:'base'})));
      const per=size.value=='all'?Math.max(rows.length,1):+size.value,n=Math.max(1,Math.ceil(rows.length/per));page=Math.min(page,n);
      const from=(page-1)*per,shown=rows.slice(from,from+per);
      let html=shown.map(r=>`<tr><td>${r.no}</td><td>${esc(r.name)}</td></tr>`).join('');
      if(!rows.length)html=`<tr class="none"><td colspan="2"><span>No client found for ‘${esc(q.value.trim())}’</span> <button type="button" class="cclear">Clear Search</button></td></tr>`;
      // empty rows keep the table the same height on the last page, so the page does not jump
      // (the no-match row takes the space of two rows, as its message can wrap on a phone)
      if(size.value!='all')html+='<tr class="pad" aria-hidden="true"><td></td><td></td></tr>'.repeat(Math.max(0,per-(rows.length?shown.length:2)));
      body.innerHTML=html;
      info.textContent=`Showing ${rows.length?from+1:0} to ${from+shown.length} of ${rows.length} entries`+(s?` (filtered from ${all.length})`:'');
      const b=(p,t,l,dis)=>`<button type="button" data-p="${p}"${p==page&&!l?' aria-current="page"':''}${l?` aria-label="${l}"`:` aria-label="Page ${p}"`}${dis?' disabled':''}>${t}</button>`;
      pages.innerHTML=b(page-1,'Previous','Previous page',page==1)+Array.from({length:n},(_,i)=>b(i+1,i+1)).join('')+b(page+1,'Next','Next page',page==n);
      ths.forEach(th=>{const k=th.querySelector('button').dataset.k;k==key?th.setAttribute('aria-sort',dir>0?'ascending':'descending'):th.removeAttribute('aria-sort')});
      if(keep)(pages.querySelector(`[data-p="${keep}"]:not([disabled])`)||pages.querySelector('[aria-current]'))?.focus({preventScroll:true})};
    q.addEventListener('input',()=>{page=1;draw()});
    size.addEventListener('change',()=>{page=1;draw()});
    ct.querySelector('thead').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;dir=k==key?-dir:1;key=k;page=1;draw()});
    pages.addEventListener('click',e=>{const t=e.target.closest('button[data-p]');if(!t||t.disabled)return;page=+t.dataset.p;draw(t.dataset.p)});
    body.addEventListener('click',e=>{if(e.target.closest('.cclear')){q.value='';page=1;draw();q.focus()}});
    draw()}

  /* testimonials */
  const qs=m('.quotes');if(qs&&TESTIMONIALS.length){qs.innerHTML=TESTIMONIALS.map(t=>`<li><blockquote>${esc(t.quote)}</blockquote>${t.logo?`<img src="img/clients/${esc(t.logo)}.webp" alt="" loading="lazy">`:''}<p><b>${esc(t.name)}</b>${esc(line([t.role,t.company]))}</p></li>`).join('');
    m('.qnav').hidden=TESTIMONIALS.length<2;m('.qnav').onclick=e=>{const k=+e.target.dataset.d;k&&qs.scrollBy({left:k*(qs.firstElementChild.offsetWidth+24),behavior:calm?'auto':'smooth'})}}

  /* awards */
  const won=m('#won');if(won){won.innerHTML=AWARDS.map(([t,by,p,f,c],i)=>`<li><div class="wtext"><h3>${esc(t)}</h3><p class="by">${esc(by)}</p><p>${esc(p)}</p></div>
    <button type="button" data-i="${i}" aria-label="Open photo: ${esc(c)}"><img src="img/awards/${f}.webp" alt="" loading="lazy" decoding="async"><span class="cov" aria-hidden="true">${Array.from({length:12},(_,k)=>`<i style="--d:${(((k%4)+(k/4|0))/5*.6).toFixed(2)}"></i>`).join('')}</span></button></li>`).join('');
    won.onclick=e=>{const b=e.target.closest('button');b&&open(AWARDS.map(a=>[`img/awards/${a[3]}.webp`,a[4]]),+b.dataset.i)};once($$('li',won),e=>e.classList.add('in'),{threshold:.35})}
  const count=e=>{const n=+e.dataset.n,x=e.dataset.x||'',t0=performance.now(),f=t=>{if(!e.isConnected)return;const k=Math.min(1,Math.max(0,t-t0)/1400);e.textContent=Math.round(n*(1-(1-k)**3))+x;k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
  if(!calm)once($$('.counts dd',main),count,{threshold:.6});
  once($$('.tiles,.solid h2,.gal.six,.mv',main),e=>e.classList.add('in'),{threshold:.15});

  /* enquiry: every field is required, then WhatsApp opens with the enquiry filled in */
  const F=m('#cf');if(F){const said=m('#said'),val=k=>F.elements[k].value.trim();
    const need={name:'Enter your full name.',company:'Enter your company name.',email:'Enter your email address.',phone:'Enter your phone number.',service:'Choose the service you need.',site:'Enter the site location.',message:'Describe the work: area, stone, dates, anything useful.'};
    const form={email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'This email address looks incomplete. Use the form name@example.com.',phone:v=>/^\+?[\d\s()-]+$/.test(v)&&/^\d{10,15}$/.test(v.replace(/\D/g,''))?'':'Enter a phone number with at least 10 digits.'};
    const check=k=>{const e=F.elements[k],v=val(k),msg=v?form[k]?.(v)||'':need[k];e.setAttribute('aria-invalid',!!msg);m('#'+e.getAttribute('aria-describedby')).textContent=msg;return!msg};
    Object.keys(need).forEach(k=>{const e=F.elements[k];e.addEventListener('blur',()=>val(k)&&check(k));e.addEventListener('input',()=>e.getAttribute('aria-invalid')=='true'&&check(k))});
    F.onsubmit=e=>{e.preventDefault();const no=Object.keys(need).filter(k=>!check(k));if(no.length){F.elements[no[0]].focus();return}
      const text=[`Website enquiry for ${BRAND}`,'',...[['Name','name'],['Company','company'],['Email','email'],['Phone','phone'],['Service needed','service'],['Site location','site']].map(([l,k])=>`${l}: ${val(k)}`),'',val('message')].join('\n');
      const url=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,w=window.open(url,'_blank');if(w)w.opener=null;
      said.innerHTML=`${w?'WhatsApp is open in a new tab. Press send there.':'Your browser blocked the new tab.'} <a href="${esc(url)}" target="_blank" rel="noopener">Open WhatsApp</a>`};
    m('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(EMAIL);b.textContent='Copied'}catch{getSelection().selectAllChildren(m('.big a'));b.textContent='Press Ctrl+C to copy'}setTimeout(()=>b.isConnected&&(b.textContent='Copy Email'),2200)}}

  cleanup=()=>{ac.abort();io.forEach(o=>o.disconnect());solids=[]};
  dispatchEvent(new Event('ap:page'))}

export function unmount(){cleanup?.();cleanup=null;if(box.open)box.close();menu(false)}
