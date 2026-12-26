// Page changes without a reload: the next page is fetched, its <main> replaces this one, and the same
// canvas and renderer keep running. If anything fails, the browser loads the page the normal way.
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const file=u=>u.pathname.split('/').pop()||'index.html';
const dir=u=>u.pathname.slice(0,u.pathname.lastIndexOf('/')+1);

/* the stones that close over the screen: a grid of marble tiles with gold joints */
const cover=document.querySelector('#cover');let tiles=[];
const lay=()=>{const n=innerWidth<700?[4,7]:[8,5],w=100/n[0],h=100/n[1];cover.style.setProperty('--cols',n[0]);
  cover.innerHTML=Array.from({length:n[0]*n[1]},(_,i)=>{const x=i%n[0],y=i/n[0]|0;return`<i style="--x:${x};--y:${y};left:${x*w}%;top:${y*h}%;width:${w}%;height:${h}%;background-position:${-x*w}vw ${-y*h}vh"></i>`}).join('');
  tiles=[...cover.children]};
const play=async up=>{if(calm)return;if(!tiles.length)lay();cover.classList.add('on');
  const n=+cover.style.getPropertyValue('--cols'),r=()=>Math.random();
  await Promise.all(tiles.map(t=>{const x=+t.style.getPropertyValue('--x'),y=+t.style.getPropertyValue('--y'),d=(up?(n-1-x)*14+(4-y)*11:x*12+y*9)+r()*40; // about 1 s in all: .45 s up, .5 s down
    return t.animate(up?[{transform:`translateY(${105+y*8}vh) rotate(${(r()-.5)*14}deg)`},{transform:'none'}]:[{transform:'none'},{transform:`translateY(${105+(4-y)*8}vh) rotate(${(r()-.5)*16}deg)`}],
      {duration:up?300:340,delay:d,easing:up?'cubic-bezier(.2,.8,.25,1)':'cubic-bezier(.55,0,.8,.4)',fill:'both'}).finished}));
  if(!up){cover.classList.remove('on');tiles.forEach(t=>t.getAnimations().forEach(a=>a.cancel()))}};

export function start({leave,enter}){
  if(!window.fetch||!history.pushState||!window.DOMParser)return;
  history.scrollRestoration='manual';
  let busy=false,next=null,here=location.href;
  const go=async(url,push,y)=>{if(busy){next=[url,push,y];return}busy=true;
    try{const u=new URL(url);
      const closing=play(true),res=await fetch(u.pathname+u.search,{headers:{Accept:'text/html'}});
      if(!res.ok)throw Error(res.status);
      const doc=new DOMParser().parseFromString(await res.text(),'text/html'),nm=doc.querySelector('main');if(!nm)throw Error('no main');
      await closing;
      if(push){history.replaceState({...history.state,y:scrollY},'');history.pushState({y:0},'',u.href)}
      here=u.href;leave();
      document.querySelector('main').replaceWith(document.adoptNode(nm));
      document.title=doc.title;
      for(const k of['description','claude:search'])document.querySelector(`meta[name="${k}"]`).content=doc.querySelector(`meta[name="${k}"]`)?.content||'';
      scrollTo({top:0,behavior:'instant'});
      const t=await enter(nm,file(u),u.hash,y);
      // focus moves to the new page, or the section it was opened at, without scrolling
      const f=t&&t.nodeType?t:nm.querySelector('h1');if(f){if(!f.hasAttribute('tabindex'))f.setAttribute('tabindex','-1');f.focus({preventScroll:true})}
      await play(false)}
    catch(e){location.assign(url);return}
    busy=false;if(next){const n=next;next=null;go(...n)}};

  document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest('a[href]');if(!a||a.target&&a.target!='_self'||a.hasAttribute('download'))return;
    const u=new URL(a.href,location.href),now=new URL(location.href);
    if(u.origin!=now.origin||!/(\.html|\/)$/.test(u.pathname)||dir(u)!=dir(now))return;
    // keep a ?theme preview while moving around
    if(!u.search&&now.search)u.search=now.search;
    e.preventDefault();
    if(file(u)==file(now)&&u.search==now.search){if(u.hash){history.pushState({y:0},'',u.href);here=u.href;dispatchEvent(new CustomEvent('ap:hash',{detail:u.hash}))}else scrollTo({top:0,behavior:calm?'instant':'smooth'});return}
    go(u.href,true)});
  addEventListener('popstate',e=>{const u=new URL(location.href),h=new URL(here);here=u.href;
    if(file(u)==file(h)&&u.search==h.search){u.hash?dispatchEvent(new CustomEvent('ap:hash',{detail:u.hash})):scrollTo({top:e.state?.y||0,behavior:'instant'});return}
    go(u.href,false,e.state?.y)});
  addEventListener('resize',()=>{tiles=[]},{passive:true});
}
