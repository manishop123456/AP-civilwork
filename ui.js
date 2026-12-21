import {PHONE,PROJECTS,CLIENTS,SERVICES,STONES,PATTERNS,JOINTS} from './data.js';
import L from './logo.js';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wa=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;

/* loader mark */
const d='M'+L.swoosh.map(([x,y])=>`${x} ${(1.5-y).toFixed(3)}`).join('L')+'Z'; $('#sw0').setAttribute('d',d); $('#sw1').setAttribute('d',d);

/* menu */
const nav=$('#nav'),mb=$('#mb'),hd=$('header');
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';document.documentElement.style.overflow=o?'hidden':''};
mb.onclick=()=>menu(!nav.classList.contains('open')); nav.onclick=()=>menu(false); addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
let ly=0; addEventListener('scroll',()=>{const y=scrollY; if(Math.abs(y-ly)>8){hd.classList.toggle('up',y>ly&&y>300&&!nav.classList.contains('open'));ly=y}
  hd.classList.toggle('tint',$$('.solid').some(s=>{const r=s.getBoundingClientRect();return r.top<60&&r.bottom>60}));
  $('#line').style.transform=`scaleX(${y/(document.documentElement.scrollHeight-innerHeight)})`},{passive:true});

/* services text */
$('#svc').insertAdjacentHTML('beforeend',SERVICES.map(([t,p],i)=>`<div class="beat" data-r="${i?i/6+.012:-1},${i==5?2:(i+1)/6-.055}"><h3>${t}</h3><p>${p}</p></div>`).join(''));
$('#c-work').innerHTML=SERVICES.map(s=>`<option>${s[0]}</option>`).join('')+'<option>Not sure yet</option>';

/* projects */
const stops=[...new Set(PROJECTS.map(p=>p[4]))]; let stop='All';
$('#rail').innerHTML=['All',...stops].map(s=>`<button type="button" aria-pressed="${s=='All'}" class="${/Beyond|Other|All/.test(s)?'off':''}" data-k="${s}">${s=='All'?'All 31':s}</button>`).join('');
const frame=$('#frame'),list=$('#list'),small=matchMedia('(max-width:820px)');
const show=(id,tap)=>{const p=PROJECTS.find(p=>p[0]==id);frame.firstElementChild.src=`img/${id}.jpg`;frame.firstElementChild.alt=`${p[1]}, ${p[3]||p[2]}`;frame.lastElementChild.textContent=[p[1],p[2],p[3]].filter(Boolean).join(', ');
  $$('#list button').forEach(b=>{const on=b.dataset.id==id;b.setAttribute('aria-current',on);if(on&&small.matches)b.after(frame)})};
const draw=()=>{if(!small.matches||frame.parentNode!==$('.plist'))$('.plist').append(frame);
  const r=PROJECTS.filter(p=>stop=='All'||p[4]==stop);
  list.innerHTML=r.map(p=>`<li><button type="button" data-id="${p[0]}"><b>${esc(p[1])}</b><span>${esc([p[2],p[3]].filter(Boolean).join(', '))}</span></button></li>`).join('');show(r[0][0])};
list.onclick=e=>{const b=e.target.closest('button');b&&show(b.dataset.id)};
list.addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b&&e.pointerType=='mouse'&&!small.matches)show(b.dataset.id)});
$('#rail').onclick=e=>{const b=e.target.closest('button');if(!b)return;stop=b.dataset.k;$$('#rail button').forEach(x=>x.setAttribute('aria-pressed',x==b));draw()};
small.addEventListener('change',draw);draw();
addEventListener('claude:export',e=>e.detail.setRows('#list',PROJECTS.map(p=>({Project:p[1],Developer:p[2],Location:p[3]}))));

/* clients: a light moving over engraved names */
const wall=$('#wall'),names=CLIENTS.map(c=>`<span>${esc(c)}</span>`).join('');wall.innerHTML=`<div>${names}</div><div aria-hidden="true">${names}</div>`;
const lit=wall.lastElementChild; let held=0;
$('#clients').addEventListener('pointermove',e=>{const r=wall.getBoundingClientRect();held=performance.now();lit.style.setProperty('--x',e.clientX-r.left+'px');lit.style.setProperty('--y',e.clientY-r.top+'px')});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let on=false;new IntersectionObserver(e=>{on=e[0].isIntersecting;on&&requestAnimationFrame(roam)}).observe(wall);
  function roam(t){if(!on)return;if(t-held>2500){lit.style.setProperty('--x',50+42*Math.sin(t/2600)+'%');lit.style.setProperty('--y',50+40*Math.sin(t/1700)+'%')}requestAnimationFrame(roam)}}

/* floor designer */
export const floor={pat:3,a:1,b:0,j:0,v:0};
const radio=(id,k,items,html)=>{$(id).innerHTML=items.map((x,i)=>`<label title="${html?x[1]:x}"><input type="radio" id="${id.slice(1)}-${i}" name="${k}" value="${i}" ${floor[k]==i?'checked':''}><span ${html?`style="background-image:url(tex/${x[0]}.jpg)"`:''}>${html?x[1]:x}</span></label>`).join('')};
radio('#f-pat','pat',PATTERNS);radio('#f-a','a',STONES,1);radio('#f-b','b',STONES,1);radio('#f-j','j',JOINTS.map(j=>j[0]));
const fl=()=>{$('#fsend').href=wa(`Hello AP Civilworks, I designed a floor on your website.\nPattern: ${PATTERNS[floor.pat]}\nMain stone: ${STONES[floor.a][1]}\nSecond stone: ${STONES[floor.b][1]}\nJoint: ${JOINTS[floor.j][0]}\nPlease share options and a quote.`)};
$('#fs').addEventListener('change',e=>{floor[e.target.name]=+e.target.value;floor.v++;fl()});$('#fs').onsubmit=e=>e.preventDefault();fl();

/* enquiry, drafts kept in this tab */
const F=['c-name','c-work','c-site','c-msg'].map(i=>$('#'+i));
try{const s=JSON.parse(sessionStorage.apDraft||'[]');F.forEach((f,i)=>s[i]&&(f.value=s[i]))}catch{}
const en=()=>{const[n,w,s,m]=F.map(f=>f.value.trim());$('#csend').href=wa(`Hello AP Civilworks${n?`, this is ${n}`:''}.\nWork: ${w}${s?`\nSite: ${s}`:''}${m?`\n${m}`:''}`);try{sessionStorage.apDraft=JSON.stringify(F.map(f=>f.value))}catch{}};
$('#cf').addEventListener('input',en);$('#cf').onsubmit=e=>{e.preventDefault();$('#csend').click()};en();
