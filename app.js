// Starts a page: the menu and page content (ui.js), the 3D stage (stage.js), and page changes without reloads (router.js).
import * as ui from './ui.js';
import {start} from './router.js';
const file=u=>u.pathname.split('/').pop()||'index.html';
const hide=()=>document.querySelector('#load').classList.add('done');

ui.init();ui.current(file(location));ui.mount(document.querySelector('main'));
let stage=null;
// without WebGL stage.js adds the nogl class and stops; the page then shows its scenes as plain text and photos
// the 3D starts once the page has painted, so the words are on screen first
const painted=new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));
const ready=painted.then(()=>import('./stage.js')).then(m=>{stage=m;return m.mount(document.querySelector('main'))}).catch(e=>{document.documentElement.classList.add('nogl');hide();if(e!==0)console.error(e)});
setTimeout(hide,9000); // never leave the loader up
ready.then(()=>location.hash&&ui.go(location.hash));
addEventListener('ap:hash',e=>ui.go(e.detail,true));

start({
  leave(){ui.unmount();stage?.unmount()},
  async enter(main,f,hash,y){ui.current(f);ui.mount(main);
    // the new scene gets up to 3 s to load what it needs while the stones still cover the screen
    if(stage)await Promise.race([stage.mount(main),new Promise(r=>setTimeout(r,3000))]);
    const t=hash?ui.go(hash):null;if(!t&&y)scrollTo({top:y,behavior:'instant'});return t}});
