import {EMAIL,FORM_KEY,FOUNDER,PHONE,GSTIN,HOURS,PROJECTS,GALLERY,ONGOING,CLIENTS,TESTIMONIALS,SERVICES,AWARDS,AWARD_PHOTOS} from './data.js';
import L from './logo.js';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, line=a=>a.filter(Boolean).join(', ');
const css=getComputedStyle(document.documentElement), light=css.colorScheme=='light', q=new URLSearchParams(location.search);

/* theme: logo and browser bar follow the page colour; the picker shows only with ?preview */
if(light)$$('.logo').forEach(i=>i.src='img/logo-black.png');
$('meta[name=theme-color]').content=css.getPropertyValue('--bg').trim();
if(q.has('preview')){const now=document.documentElement.dataset.theme||'0',b=document.createElement('div');b.id='pick';b.setAttribute('role','group');b.setAttribute('aria-label','Colour theme preview');
  b.innerHTML=['Current','Ivory & Champagne','Black & Silver','Beige & Brown','White & Platinum'].map((n,i)=>`<button type="button" data-t="${i}" aria-pressed="${i==now}">${esc(n)}</button>`).join('');document.body.append(b);
  try{const y=sessionStorage.apY;if(y){delete sessionStorage.apY;requestAnimationFrame(()=>scrollTo({top:+y,behavior:'instant'}))}}catch{}
  b.onclick=e=>{const t=e.target.dataset.t;if(!t)return;try{sessionStorage.apY=scrollY}catch{}q.set('theme',t);location.search=q}}

/* text that lives in data.js */
$$('[data-founder]').forEach(e=>e.textContent=FOUNDER);$$('[data-founder-alt]').forEach(e=>e.alt=`${FOUNDER}, founder of AP Civilworks`);
$$('[data-email]').forEach(e=>{e.textContent=EMAIL;e.href='mailto:'+EMAIL});$('#yr').textContent=new Date().getFullYear();
$$('[data-if]').forEach(e=>{const v={PHONE,GSTIN,HOURS}[e.dataset.if];v?e.querySelector('p').textContent=v:e.remove()});

/* sections that wait for content are removed, together with their menu entries */
const need=(id,n)=>{const a=$(`#nav a[href="#${id}"]`);n?a.hidden=false:($('#'+id).remove(),a.remove())};
need('ongoing',ONGOING.length);need('testimonials',TESTIMONIALS.length);
$('#fnav').innerHTML=$$('#nav a').map(a=>`<a href="${a.getAttribute('href')}">${a.textContent}</a>`).join('');

/* loader mark */
const d='M'+L.swoosh.map(([x,y])=>`${x} ${(1.5-y).toFixed(3)}`).join('L')+'Z'; $('#sw0').setAttribute('d',d); $('#sw1').setAttribute('d',d);

/* menu */
const nav=$('#nav'),mb=$('#mb'),hd=$('header');
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';document.documentElement.style.overflow=o?'hidden':''};
mb.onclick=()=>menu(!nav.classList.contains('open')); nav.onclick=e=>e.target.closest('a')&&menu(false); addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
const solids=$$('main .solid'); let ly=0; const scrolled=()=>{const y=scrollY; if(Math.abs(y-ly)>8){hd.classList.toggle('up',y>ly&&y>300&&!nav.classList.contains('open'));ly=y}
  hd.classList.toggle('tint',solids.some(s=>{const r=s.getBoundingClientRect();return r.top<60&&r.bottom>60}));
  $('#line').style.transform=`scaleX(${y/(document.documentElement.scrollHeight-innerHeight)})`};
addEventListener('scroll',scrolled,{passive:true});requestAnimationFrame(scrolled); hd.addEventListener('focusin',()=>hd.classList.remove('up'));
/* the section crossing the middle of the screen is the active one */
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#nav a').forEach(a=>a.getAttribute('href')=='#'+e.target.dataset.nav?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-50% 0px -50% 0px'});
$$('main>section').forEach(s=>spy.observe(s));

/* services: text, then the photograph. h = share of the scroll the heading takes, same number in stage.js */
const h=.11,w=(1-h)/6;
$('#svc').insertAdjacentHTML('beforeend',SERVICES.map(([t,p,f,c],i)=>{const a=h+i*w;return`<div class="beat say" data-r="${a+.09*w},${i==5?2:a+.68*w}"><h3>${esc(t)}</h3><p>${esc(p)}</p></div>
<figure class="beat shot" data-r="${a+.24*w},${i==5?2:a+.66*w}"><img src="img/service/${f}.webp" srcset="img/service/${f}-s.webp 760w,img/service/${f}.webp 1400w" sizes="(max-width:820px) 92vw,48vw" alt="${esc(c)}" width="1400" height="1050" loading="lazy" decoding="async"></figure>`}).join(''));
$('#c-service').innerHTML='<option value="">Choose a service</option>'+[...SERVICES.map(s=>s[0]),'Other'].map(s=>`<option>${esc(s)}</option>`).join('');

/* full-screen photos */
const box=$('#box');let set=[],at=0;
const open=(s,i)=>{set=s;at=(i+s.length)%s.length;const[src,cap]=set[at],im=box.querySelector('img');im.src=src;im.alt=cap;box.querySelector('figcaption').textContent=cap;box.querySelectorAll('[data-d="-1"],[data-d="1"]').forEach(b=>b.hidden=s.length<2);box.open||box.showModal()};
box.onclick=e=>{const k=e.target.dataset.d;if(k=='0'||e.target==box)box.close();else if(k)open(set,at+ +k)};
box.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];k&&open(set,at+k)};
const thumb=(dir,n,cap,i)=>`<button type="button" data-i="${i}" aria-label="Open photo: ${esc(cap)}"><img src="img/${dir}/${n}-s.webp" alt="" loading="lazy" decoding="async"></button>`;

/* completed projects */
const stops=[...new Set(PROJECTS.map(p=>p[4]))]; let stop='All';
$('#rail').innerHTML=['All',...stops].map(s=>`<button type="button" aria-pressed="${s=='All'}" class="${/Beyond|Other|All/.test(s)?'off':''}" data-k="${s}">${s=='All'?'All '+PROJECTS.length:s}</button>`).join('');
const frame=$('#frame'),list=$('#list'),small=matchMedia('(max-width:820px)'),thumbs=frame.querySelector('.thumbs');let shown;
const show=id=>{const p=PROJECTS.find(p=>p[0]==id),g=GALLERY[id];
  if(shown!=id){shown=id;const im=frame.firstElementChild;im.src=`img/${id}.jpg`;im.alt=line([p[1],p[3]||p[2]]);frame.querySelector('figcaption').textContent=line([p[1],p[2],p[3]]);
    thumbs.innerHTML=g?g.map((c,i)=>thumb(id,i+1,c,i)).join(''):'';thumbs.hidden=!g;if(g)thumbs.onclick=e=>{const b=e.target.closest('button');b&&open(g.map((c,i)=>[`img/${id}/${i+1}.webp`,`${p[1]}: ${c}`]),+b.dataset.i)}}
  $$('#list button[data-id]').forEach(b=>{const on=b.dataset.id==id;b.setAttribute('aria-current',on);if(on&&small.matches)b.after(frame)})};
const draw=()=>{if(!small.matches||frame.parentNode!==$('.plist'))$('.plist').append(frame);
  const r=PROJECTS.filter(p=>stop=='All'||p[4]==stop);
  list.innerHTML=r.map(p=>`<li><button type="button" data-id="${p[0]}"><b>${esc(p[1])}</b><span>${esc(line([p[2],p[3]]))}</span></button></li>`).join('');show(r[0][0])};
list.onclick=e=>{const b=e.target.closest('button[data-id]');b&&show(b.dataset.id)};
list.addEventListener('pointerover',e=>{const b=e.target.closest('button[data-id]');if(b&&e.pointerType=='mouse'&&!small.matches)show(b.dataset.id)});
$('#rail').onclick=e=>{const b=e.target.closest('button');if(!b)return;stop=b.dataset.k;$$('#rail button').forEach(x=>x.setAttribute('aria-pressed',x==b));draw()};
small.addEventListener('change',draw);draw();
addEventListener('claude:export',e=>e.detail.setRows('#list',PROJECTS.map(p=>({Project:p[1],Developer:p[2],Location:p[3]}))));

/* ongoing projects */
if(ONGOING.length)$('.going').innerHTML=ONGOING.map(p=>`<li><img src="img/ongoing/${esc(p.photo)}" alt="${esc(line([p.name,p.location]))}" loading="lazy"><h3>${esc(p.name)}</h3><p>${esc(line([p.developer,p.location]))}</p><p class="state">Under execution</p></li>`).join('');

/* partners */
const tile=(c,i)=>`<li style="--i:${i}${c.tile?`;--tile:${c.tile}`:''}">${c.logo?`<img src="img/clients/${c.logo}.webp" alt="${esc(c.name)}" width="${c.w}" height="${c.h}" style="width:${c.s}%" loading="lazy" decoding="async">`:`<span>${esc(c.name)}</span>`}</li>`;
const tier=t=>CLIENTS.filter(c=>c.tier==t).map(tile).join('');
$('.tiles.best').innerHTML=tier('best');$('.tiles.better').innerHTML=tier('better');
$('.belt').innerHTML=`<ul class="tiles good">${tier('good')}</ul>`+(calm?'':`<ul class="tiles good" aria-hidden="true">${tier('good')}</ul>`);

/* testimonials */
if(TESTIMONIALS.length){const qs=$('.quotes');qs.innerHTML=TESTIMONIALS.map(t=>`<li><blockquote>${esc(t.quote)}</blockquote>${t.logo?`<img src="img/clients/${esc(t.logo)}.webp" alt="" loading="lazy">`:''}<p><b>${esc(t.name)}</b>${esc(line([t.role,t.company]))}</p></li>`).join('');
  $('.qnav').hidden=TESTIMONIALS.length<2;$('.qnav').onclick=e=>{const k=+e.target.dataset.d;k&&qs.scrollBy({left:k*(qs.firstElementChild.offsetWidth+24),behavior:calm?'auto':'smooth'})}}

/* achievements */
$('#time').innerHTML=AWARDS.map(([d,t,b])=>`<li><time>${d}</time><b>${esc(t)}</b><span>${esc(b)}</span></li>`).join('');
$('#awards').innerHTML=AWARD_PHOTOS.map(([n,c],i)=>`<li>${thumb('awards',n,c,i)}</li>`).join('');
$('#awards').onclick=e=>{const b=e.target.closest('button');b&&open(AWARD_PHOTOS.map(([n,c])=>[`img/awards/${n}.webp`,c]),+b.dataset.i)};
const count=e=>{const n=+e.dataset.n,x=e.dataset.x||'',t0=performance.now(),f=t=>{const k=Math.min(1,Math.max(0,t-t0)/1400);e.textContent=Math.round(n*(1-(1-k)**3))+x;k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};

/* things that arrive once, as they come into view */
const once=(els,f,o)=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);f(e.target)}}),o);els.forEach(e=>io.observe(e))};
if(!calm)once($$('.counts dd'),count,{threshold:.6});
// the service photos start clipped, which stops lazy loading, so fetch them as the section gets near
once([$('#services')],()=>$$('.shot img').forEach(i=>i.loading='eager'),{rootMargin:'150% 0px'});
once($$('.tiles,.time,.solid h2'),e=>e.classList.add('in'),{threshold:.15});

/* enquiry: posts to the form service, or opens the visitor's email app while there is no key */
const F=$('#cf'),send=$('#send'),said=$('#said'),val=k=>F.elements[k].value.trim();
const fields=()=>[['Name','name'],['Company','company'],['Email','email'],['Phone','phone'],['Service needed','service'],['Site location','site']].map(([l,k])=>[l,val(k)]).filter(r=>r[1]);
const mailto=()=>`mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry from '+val('name'))}&body=${encodeURIComponent(fields().map(r=>r.join(': ')).join('\r\n')+'\r\n\r\n'+val('message'))}`;
const bad={name:v=>v?'':'Enter your full name.',email:v=>!v?'Enter your email address so we can reply.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'This email address looks incomplete. Use the form name@example.com.',message:v=>v?'':'Describe the work: area, stone, dates, anything useful.'};
const check=k=>{const e=F.elements[k],m=bad[k](val(k));e.setAttribute('aria-invalid',!!m);$('#'+e.getAttribute('aria-describedby')).textContent=m;return!m};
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
$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(EMAIL);b.textContent='Copied'}catch{getSelection().selectAllChildren($('.big a'));b.textContent='Press Ctrl+C to copy'}setTimeout(()=>b.textContent='Copy Email',2200)};
