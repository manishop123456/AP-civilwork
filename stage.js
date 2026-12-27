// The 3D stage. One fixed canvas and renderer for the whole visit; each [data-s] section of the page
// drives one scene with its scroll progress. mount(main) connects a page, unmount() lets it go.
import * as T from 'three';
import L from './logo.js';
import {PROJECTS,ONGOING,NO_PHOTO,LOGO_STONE} from './data.js';
import {HEAD,SHARE,SVC} from './timing.js';

/* colours come from the page theme, see the top of style.css */
const css=getComputedStyle(document.documentElement),C=k=>css.getPropertyValue('--'+k).trim(),light=css.colorScheme=='light',METAL=C('gl-metal');
const LOGO=light?'portoro':LOGO_STONE; // white marble would disappear into a light page
const still=location.search.includes('still'), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=document.querySelector('#gl'), fadeEl=document.querySelector('#fade');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, map=(x,a,b)=>clamp((x-a)/(b-a));
const ease=t=>t*t*(3-2*t), out=t=>1-(1-t)**4, rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(41);
// without WebGL 2 the page shows its scenes as text and photos (the nogl class), without an error in the console
const nogl=()=>{document.documentElement.classList.add('nogl');throw 0};
if(!document.createElement('canvas').getContext('webgl2'))nogl();
const phone=matchMedia('(max-width:820px)').matches;
// phones draw at a high pixel density already, so they skip antialiasing, which costs them the most
let R; try{R=new T.WebGLRenderer({canvas:cv,antialias:!phone,powerPreference:'high-performance'})}catch{nogl()}
R.debug.checkShaderErrors=location.hostname=='localhost'; // the check stalls the page while shaders compile
R.setPixelRatio(still?1:Math.min(devicePixelRatio,phone?1.5:2)); R.toneMapping=T.ACESFilmicToneMapping; R.toneMappingExposure=+C('gl-exposure'); R.localClippingEnabled=true;
R.shadowMap.enabled=!phone; R.shadowMap.type=T.PCFShadowMap;
const S=new T.Scene(); S.background=new T.Color(C('bg')); S.fog=new T.Fog(C('bg'),16,34);
const cam=new T.PerspectiveCamera(35,1,.1,90);

/* phones: the studio is rendered straight into a small cube whose mipmaps stand in for the GGX prefilter.
   The full prefilter (desktop) costs a slow phone more than a second; this looks nearly the same at phone size */
const quickEnv=e=>{const n=64,rt=new T.WebGLCubeRenderTarget(n,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,colorSpace:T.LinearSRGBColorSpace});
 new T.CubeCamera(.1,100,rt).update(R,e);
 for(let i=0;i<=Math.log2(n)-2;i++)rt.texture.mipmaps.push({width:n>>i,height:n>>i});rt.texture.isPMREMTexture=true;return rt.texture};
/* studio light: long softboxes give stone and gold something to reflect */
{const e=new T.Scene(),b=(c,i,p,s)=>{const m=new T.Mesh(new T.BoxGeometry(...s),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(...p);e.add(m)};
 e.background=new T.Color(C('gl-room'));
 const cool=C('gl-veins')=='silver',W=(w,n)=>cool?n:w;
 b(W('#fff3dd','#f4f6f8'),9,[0,9,-2],[9,.2,2.2]);b('#ffffff',5,[-10,4,2],[.2,7,1.6]);b(W('#ffd9a0','#cfd4da'),6,[10,3,-3],[.2,5,2.6]);b('#ffffff',3.5,[3,5,11],[7,1.4,.2]);b(W('#fff6e4','#f6f7f8'),1.7,[-5,3.5,12],[4,6,.2]);b(W('#fff4dc','#f4f5f7'),.95,[4,2,12.5],[14,5,.2]);b(W('#ffc56b','#b9bec5'),3,[-4,2,-11],[10,.8,.2]);
 S.environmentIntensity=+C('gl-env');
 S.environment=phone?quickEnv(e):new T.PMREMGenerator(R).fromScene(e,.02,.1,100,{size:256}).texture}
await new Promise(r=>setTimeout(r)); // let the page breathe between the heavy steps
const sun=new T.SpotLight('#fff8ee',+C('gl-sun'),40,.62,.7,2);sun.position.set(-6,10,7);sun.castShadow=!phone;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0012;sun.shadow.normalBias=.07;sun.shadow.intensity=+C('gl-shadow');sun.shadow.radius=light?4:1;S.add(sun,sun.target);
const rim=new T.PointLight(METAL,5,18,2);rim.position.set(5,2.5,-4);S.add(rim);

/* loading */
const bar=document.querySelector('#swr');let n=0;const NAMES=['makrana','portoro','galaxy','jaisalmer','screed','grey'];
const tick=()=>bar.setAttribute('width',7.4*(++n/3));
const img=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src}),stone=k=>img(`tex/${k}.jpg`).then(i=>{if(k!='portoro'||C('gl-veins')!='silver')return i;
 const c=document.createElement('canvas'),x=c.getContext('2d');c.width=i.width;c.height=i.height;x.drawImage(i,0,0);x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,c.width,c.height);return c});
const pics=await Promise.all(NAMES.slice(0,2).map(k=>stone(k).then(i=>(tick(),i))));
const tex=(i,rep=.25)=>{const t=new T.Texture(i);t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.repeat.set(rep,rep);t.anisotropy=8;t.needsUpdate=true;return t};
const tA={value:new T.DataArrayTexture(new Uint8Array(24).fill(90),1,1,6)};tA.value.needsUpdate=true;
const more=async()=>{pics.push(...await Promise.all(NAMES.slice(2).map(stone)));
 const Z=phone?512:1024,buf=new Uint8Array(Z*Z*4*6),c2=new OffscreenCanvas(Z,Z).getContext('2d',{willReadFrequently:true});
 for(const[i,p]of pics.entries()){c2.drawImage(p,0,0,Z,Z);buf.set(c2.getImageData(0,0,Z,Z).data,Z*Z*4*i);if(!still)await new Promise(r=>setTimeout(r))}
 const a=new T.DataArrayTexture(buf,Z,Z,6);a.colorSpace=T.SRGBColorSpace;a.wrapS=a.wrapT=T.MirroredRepeatWrapping;a.minFilter=T.LinearMipmapLinearFilter;a.magFilter=T.LinearFilter;a.generateMipmaps=true;a.anisotropy=8;a.needsUpdate=true;tA.value=a;
 slab.material.map=tex(pics[4],1);slab.material.color.set('#fff');slab.material.needsUpdate=true;
 if(still)return;sun.visible=rim.visible=true;const st=R.compileAsync(stones,cam,S);sun.visible=rim.visible=false;await Promise.all([st,R.compileAsync(hall,cam,S)])}; // ready before the first scroll into them

const gold=(o={})=>new T.MeshStandardMaterial({color:METAL,metalness:1,roughness:.2,...o});
const shiny=(op=.8)=>{const t=tex(pics[NAMES.indexOf(C('gl-floor'))],1);t.repeat.set(9,9);const m=new T.Mesh(new T.PlaneGeometry(70,70),new T.MeshStandardMaterial({map:t,roughness:.16,transparent:true,opacity:op}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;return m};

/* the logo's gold runs dark to bright and back, so the metal carries that gradient */
const sheen=(len,off,up)=>{const c=new OffscreenCanvas(up?4:512,up?512:4),x=c.getContext('2d'),g=x.createLinearGradient(0,0,up?0:512,up?512:0);
 [[0,'m3'],[.16,'m2'],[.34,'m3'],[.52,'m2'],[.7,'m3'],[.86,'m2'],[1,'m1']].forEach(([o,k])=>g.addColorStop(o,C(k)));x.fillStyle=g;x.fillRect(0,0,512,512);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;up?t.repeat.set(1,1/len):t.repeat.set(1/len,1);t.offset[up?'y':'x']=off/len;return t};
/* scene 1: the logo as buildings */
const hero=new T.Group();S.add(hero);
const shape=(p,h=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));h.forEach(k=>s.holes.push(new T.Path(k.map(q=>new T.Vector2(...q)))));return s};
const ext=(s,d)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.022,bevelSize:.014,bevelOffset:-.014,bevelSegments:2,curveSegments:4}).translate(0,0,-d/2);
const marble=new T.MeshStandardMaterial({map:tex(pics[NAMES.indexOf(LOGO)],.2),roughness:.22});
if(LOGO=='portoro'&&!light){marble.color.setScalar(2.1);marble.envMap=S.environment;marble.envMapIntensity=1.5} // lift black stone off the black stage
if(LOGO=='makrana'){marble.color.setScalar(1.25);marble.emissive.set('#fff');marble.emissiveMap=marble.map;marble.emissiveIntensity=+C('gl-white')||0;marble.roughness=.3} // white marble: read as white, veins stay soft grey
const swClip=new T.Plane(new T.Vector3(-1,0,0),-4),parts=[],swMat=gold({color:C('gl-tint'),map:sheen(7.3,2.9),roughness:.26,clippingPlanes:[swClip]});
{const mk=()=>{const g=new T.Group();
  L.black.forEach(o=>{const xs=o.p.map(q=>q[0]),w=Math.max(...xs)-Math.min(...xs),cx=(Math.max(...xs)+Math.min(...xs))/2;
   // the panes are part of the A: same plane, same depth
   const d=o.k!='body'||w>2?1:cx<0?1.9:1.35,m=new T.Mesh(ext(shape(o.p,o.h),d),marble);m.userData={d:.15+(cx+4.3)*.07+(w<1?.25:0)};g.add(m);parts.push(m)});
  const t=new T.Mesh(ext(shape(L.tower),1.5),gold({color:C('gl-tint'),map:sheen(3.9,0,1),roughness:.24}));t.userData={d:.75};parts.push(t);g.add(t);
  g.add(new T.Mesh(ext(shape(L.towerTip),1.5),t.material));
  const s=new T.Mesh(ext(shape(L.swoosh),.34),swMat);s.position.z=.82;g.add(s);
  g.children.forEach(m=>{m.castShadow=m.receiveShadow=true});return g};
 // the reflection shares the geometry and materials, so the logo is extruded once
 const a=mk(),b=a.clone();b.scale.y=-1;b.children.forEach(m=>{m.castShadow=false;if(m.userData.d!=null)parts.push(m)});hero.add(a,b,shiny(.8));hero.position.x=phone?0:.4}

/* scenes 2, 3, 6, 7: one set of 240 stones, rearranged */
await new Promise(r=>setTimeout(r));
const N=240,stones=new T.Group();S.add(stones);
const box=new T.BoxGeometry(1,1,1),at=(k,s)=>{const a=new T.InstancedBufferAttribute(new Float32Array(N*s),s);a.setUsage(T.DynamicDrawUsage);box.setAttribute(k,a);return a};
const aL=at('aL',3),aA=at('aA',4),aB=at('aB',4);
const mat=new T.MeshStandardMaterial({roughness:.3});
mat.onBeforeCompile=s=>{s.uniforms.tA=tA;
 s.vertexShader='attribute vec3 aL;attribute vec4 aA,aB;varying vec3 vL,vP,vH,vB,vX,vY,vZ;varying vec4 vA,vC;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vH=sc*.5;vP=position*sc;vB=normal;vL=aL;vA=aA;vC=aB;
 mat3 tI=mat3(instanceMatrix);vX=normalMatrix*tI[0]/max(sc.x,1e-4);vY=normalMatrix*tI[1]/max(sc.y,1e-4);vZ=normalMatrix*tI[2]/max(sc.z,1e-4);`);
 s.fragmentShader='uniform sampler2DArray tA;varying vec3 vL,vP,vH,vB,vX,vY,vZ;varying vec4 vA,vC;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec2 q=abs(vB.y)>.5?vP.xz:(abs(vB.x)>.5?vP.zy:vP.xy);
 vec3 c0=texture(tA,vec3((q*vA.zw+vA.xy)*.27,vL.x)).rgb,c1=texture(tA,vec3((q*vC.zw+vC.xy)*.27,vL.y)).rgb;
 diffuseColor.rgb=mix(c0,c1,vL.z);`).replace('#include <normal_fragment_maps>',`
 {vec3 bw=max(vec3(.022),fwidth(vP)*1.6);vec3 k=.022/bw*(1.-smoothstep(vec3(0.),bw,vH-abs(vP)))*(1.-abs(vB))*sign(vP);normal=normalize(normal+.75*(k.x*vX+k.y*vY+k.z*vZ));}`)};
const mesh=new T.InstancedMesh(box,mat,N);mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;stones.add(mesh);
const plateM=gold({roughness:.28}),plate=new T.Mesh(new T.BoxGeometry(1,.05,1),plateM),disc=new T.Mesh(new T.CylinderGeometry(1,1,.05,96),plateM);
const slab=new T.Mesh(new T.BoxGeometry(12.9,.3,9.7),new T.MeshStandardMaterial({color:'#6b6864',roughness:.95}));slab.position.y=-.2;slab.receiveShadow=plate.receiveShadow=disc.receiveShadow=true;
const ground=new T.Mesh(new T.PlaneGeometry(80,80),light?new T.ShadowMaterial({opacity:.32}):new T.MeshStandardMaterial({color:C('gl-ground'),roughness:.5}));ground.rotation.x=-Math.PI/2;ground.position.y=-.36;ground.receiveShadow=true;
const laser=new T.Mesh(new T.BoxGeometry(12.9,.012,.03),new T.MeshBasicMaterial({color:C('m2')}));laser.position.y=-.04;
stones.add(plate,disc,slab,ground,laser);
const halo=new T.Mesh(new T.CylinderGeometry(1,1,.08,96).rotateX(Math.PI/2),plateM);halo.position.set(0,3.05,-.04);halo.castShadow=halo.receiveShadow=true;halo.visible=false;stones.add(halo);

const Q=new T.Quaternion,E=new T.Euler,M=new T.Matrix4,V=new T.Vector3,W=new T.Vector3;
const it=(p,s,m,u=[rnd()*9,rnd()*9,1,1],r=[0,0,0])=>({p,s,m,u,q:new T.Quaternion().setFromEuler(E.set(...r))});
const pack=a=>{const n=a.length;a=a.slice(0,N);while(a.length<N){const b=a[a.length%n];a.push({...b,s:[.001,.001,.001]})}return a};
const H=.1,J=.035;
const grid=(nx,nz,f,g=J)=>{const a=[];for(let z=0;z<nz;z++)for(let x=0;x<nx;x++)a.push(it([x-(nx-1)/2,H/2,z-(nz-1)/2],[1-g,H,1-g],f(x,z,nx,nz)));return a};
const herring=f=>{const a=[],w=.62,l=w*3;for(let k=-7;k<=7;k++)for(let i=-7;i<=7;i++){
  // classic 90 degree herringbone, turned 45 degrees
  const x=k*w+i*l,z=k*w-i*l;const put=(cx,cz,r,m)=>{const c=Math.SQRT1_2,X=(cx-cz)*c,Zz=(cx+cz)*c;if(Math.abs(X)<6.9&&Math.abs(Zz)<5.1)a.push(it([X,H/2,Zz],[l-J,H,w-J],m,undefined,[0,-Math.PI/4+r,0]))};
  put(x+l/2,z+w/2,0,f(0));put(x+w/2,z+w+l/2,Math.PI/2,f(1))}return a};
const ring=(n,r0,r1,m,off=0)=>Array.from({length:n},(_,i)=>{const t=(i+off)/n*Math.PI*2,r=(r0+r1)/2;return it([Math.cos(t)*r,H/2,Math.sin(t)*r],[r1-r0-J,H,Math.PI*2*r0/n-J*.6],typeof m=='function'?m(i):m,undefined,[0,-t,0])});
const LAY={
 tile:{it:[...grid(8,6,(x,z)=>(x+z)%2?1:0),...Array.from({length:40},(_,i)=>it([i%8-3.5,.6+(i/8|0),-3.06],[1-J,1-J,H],0)),...Array.from({length:30},(_,i)=>it([-4.06,.6+(i/6|0),i%6-2.5],[H,1-J,1-J],0))],c:[7.6,5.2,8.6],t:[-.6,1.7,-.4],b:[8,6],r:.12},
 // eight book-matched slabs, 4 wide and 2 high: neighbours take the same cut of the block, mirrored,
 // so the veins run on across every joint
 marble:{it:(()=>{const a=[],w=1.56,h=2.3,g=.022;for(let r=0;r<2;r++)for(let c=0;c<4;c++)a.push(it([(c-1.5)*w,h/2+r*h+.02,-1.4],[w-g,h-g,.1],5,[2.3,1.85,c%2?-1.2:1.2,r%2?-1.2:1.2]));return a})(),c:[-2.6,2.6,9.2],t:[0,2.3,-1.4],r:.12},
 granite:{it:[...Array.from({length:9},(_,i)=>[it([0,i*.42+.38,-i*.8+2],[5.4,.09,.9],2),it([0,i*.42+.12,-i*.8+1.62],[5.3,.36,.05],0),it([-2.9,i*.42+.7,-i*.8+2],[.16,1.5,.78],1),it([2.9,i*.42+.7,-i*.8+2],[.16,1.5,.78],1)]).flat()],c:[4.6,2.6,8],t:[0,1.8,-.8],r:.14},
 clad:{it:(()=>{const a=[];for(let y=0;y<23;y++){let x=-3.9+(y%2)*-.3;while(x<3.8){const w=.55+rnd()*.95,d=.16+rnd()*.3;a.push(it([x+w/2,y*.22+.12,d/2],[w-.02,.2,d],rnd()<.07?1:3));x+=w}}return a})(),c:[5.6,1.5,6.6],t:[0,2.45,0],r:.7},
 floor:{it:herring(k=>k?1:0),c:[1.5,6.4,8.4],t:[0,0,.4],b:[12.2,8.6],r:.1}};
/* specialised works: a parametric stone relief. 240 blocks in an oval, their depth following a two-armed
   spiral wave. RUN.services keeps the wave moving while the scene is on screen */
const SWIRL=(x,y)=>Math.sin(Math.hypot(x,y*1.12)*2.05-Math.atan2(y,x)*2),deep=(s,k=0)=>.14+.74*Math.max(0,.5+.5*s+k)**1.35;
const cells=(()=>{const g=.415,a=[];for(let j=-9;j<=9;j++)for(let i=-13;i<=13;i++){const x=i*g,y=j*g;a.push([x,y,Math.hypot(x/4.45,y/2.95)])}return a.sort((p,q)=>p[2]-q[2]).slice(0,N).map(([x,y])=>({x,y,s:SWIRL(x,y)}))})();
LAY.medal={it:cells.map(({x,y,s})=>{const d=deep(s);return it([x,y+3.05,d/2],[.392,.392,d],s>.45?0:s>-.35?5:1,[x,y,1,1])}),c:[3.3,3.8,12.8],t:[0,2.9,.2],halo:[4.72,3.2],r:.16};
/* before the services begin the stones hang in the air, then gather */
const scatter=(l,k=1)=>l.it.map(o=>({...o,p:[o.p[0]*1.9+(rnd()-.5)*5*k,o.p[1]*1.5+rnd()*5-.6,o.p[2]*1.7+(rnd()-.5)*5*k],q:new T.Quaternion().setFromEuler(E.set(rnd()*6,rnd()*6,rnd()*6))}));
LAY.loose={it:scatter(LAY.tile),c:[1,3.4,13],t:LAY.tile.t,r:LAY.tile.r};
// nothing is on screen while the page title shows: the stones appear as they fly in for the first service
LAY.loose.it.forEach(o=>{o.s=[.001,.001,.001]});
/* the clients page: the cladding wall assembles out of the air */
LAY.cladLoose={it:scatter(LAY.clad,1.4)};
Object.values(LAY).forEach(l=>l.it=pack(l.it));
const seq=[LAY.tile,LAY.marble,LAY.granite,LAY.clad,LAY.floor,LAY.medal];
const setAttr=(i,a,b,p)=>{aL.setXYZ(i,a.m,b.m,p);aA.setXYZW(i,...a.u);aB.setXYZW(i,...b.u)};
const flush=()=>{mesh.instanceMatrix.needsUpdate=aL.needsUpdate=aA.needsUpdate=aB.needsUpdate=true};
const phase=Array.from({length:N},()=>rnd()),spin=Array.from({length:N},()=>[rnd()-.5,rnd()-.5,rnd()-.5]);
function morph(A,B,t){for(let i=0;i<N;i++){const a=A.it[i],b=B.it[i],p=ease(map(t,phase[i]*.45,phase[i]*.45+.55)),k=Math.sin(p*Math.PI);
  V.set(...a.p).lerp(W.set(...b.p),p);V.y+=k*(1+phase[i]*1.6);V.z+=k*spin[i][0]*2.4;V.x+=k*spin[i][1]*2;Q.slerpQuaternions(a.q,b.q,p);
  if(k>.001)Q.multiply(new T.Quaternion().setFromEuler(E.set(spin[i][0]*3*k,spin[i][1]*3*k,spin[i][2]*3*k)));
  W.set(lerp(a.s[0],b.s[0],p),lerp(a.s[1],b.s[1],p),lerp(a.s[2],b.s[2],p));mesh.setMatrixAt(i,M.compose(V,Q,W));setAttr(i,a,b,p)}flush()}
const base=(A,B,t)=>{const f=l=>l.b||l.disc;const near=t<.5?A:B,v=t<.5?map(t,.22,0):map(t,.78,1);plate.visible=!!near.b&&v>0;disc.visible=!!near.disc&&v>0;halo.visible=!!near.halo&&v>0;if(near.halo)halo.scale.set(near.halo[0]*v+.001,near.halo[1]*v+.001,1);
  if(near.b){plate.scale.set(near.b[0]*v+.001,1,near.b[1]);plate.position.set(0,.03,0)}if(near.disc){disc.scale.set(near.disc*v+.001,1,near.disc*v+.001);disc.position.y=.03}};
const proc=pack(grid(12,9,(x,z,a,b)=>x==0||z==0||x==a-1||z==b-1?1:0,.045));

/* scene 4: the hall. One gallery for two pages: data-set="done" (completed) or "going" (ongoing) */
const hall=new T.Group(),frames=new T.Group();S.add(hall);hall.add(frames);const HG=5.2,FLOOR=70/9*2;
const SETS={done:()=>PROJECTS.map(([id,n,d,a])=>({n,a:[d,a],src:NO_PHOTO.includes(id)?null:`img/${id}.jpg`})),going:()=>ONGOING.map(([id,n,d,a])=>({n,a:[d==n?'':d,a],src:`img/ongoing/${id}.jpg`}))};
const fl=shiny(.74);fl.position.z=-24;hall.add(fl);
const pane=new T.PlaneGeometry(1,1),edge=new T.BoxGeometry(1,1,.12),rail=gold({roughness:.3}),blank=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);blank.needsUpdate=true;
const picM=()=>new T.MeshBasicMaterial({map:blank,color:light?0xcccccc:0x111111,toneMapped:false});
frames.add(new T.Mesh(pane,picM()),new T.Mesh(edge,rail)); // so the shaders compile before a hall is opened
let LIST=[],hallSet='',hallAt=0,run=0;
function setHall(k){if(k==hallSet)return;hallSet=k;LIST=SETS[k]();hallAt=0;const me=++run;
 frames.traverse(o=>{if(o.isMesh&&o.geometry==pane){if(o.material.map!=blank)o.material.map.dispose();o.material.dispose()}});frames.clear();
 LIST.forEach((o,i)=>{o.spots=[];const s=i%2?1:-1;for(const f of[1,-1]){const g=new T.Group,m=new T.Mesh(pane,picM()),b=new T.Mesh(edge,rail);g.add(b,m);g.position.set(s*(phone?1.35:2.15),0,-i*HG);g.rotation.y=-s*(phone?.5:.42);g.scale.y=f;frames.add(g);
   const size=a=>{const h=a>1.2?2.5:3.3,w=Math.min(h*a,phone?1.95:3.6),hh=w/a;m.scale.set(w,hh,1);m.position.set(0,hh/2+.12,.07);b.scale.set(w+.07,hh+.07,1);b.position.y=hh/2+.12};size(1);o.spots.push({m,size})}});
 loadHall(me)}
// a marble tile with the project's name, for projects without a photo of their own
const nameTile=n=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=900;c.height=675;x.drawImage(pics[0],0,0,1024,768,0,0,900,675);x.fillStyle='#1c1b1a';x.textAlign='center';x.textBaseline='middle';let z=92;do x.font=`680 ${z-=4}px Archivo,Arial,sans-serif`;while(x.measureText(n).width>760);x.fillText(n,450,330);return c};
// one photo at a time, the nearest first, decoded and scaled before upload, so the scroll never waits for them
async function loadHall(me){const left=new Set(LIST),big=phone?640:LIST.length>15?900:1300;
 while(left.size&&me==run){let o=null,bd=1e9;for(const q of left){const d=Math.abs(LIST.indexOf(q)-hallAt);if(d<bd){bd=d;o=q}}left.delete(o);
  try{let c;if(o.src){const im=await img(o.src);await im.decode();const k=Math.min(1,big/Math.max(im.width,im.height));c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height)}else{await document.fonts.load('680 60px Archivo');c=nameTile(o.n)}
   if(!still)await new Promise(requestAnimationFrame);if(me!=run)return;
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=phone?4:8;R.initTexture(t);
   o.spots.forEach((p,k)=>{p.m.material.map=t;p.m.material.color.set(k&&!light?0x999999:0xffffff);p.size(c.width/c.height)});dispatchEvent(new Event('stage'));if(!still)await new Promise(r=>setTimeout(r,40))}catch{}}}

/* camera */
const vw=()=>innerWidth,vh=()=>innerHeight;let mul=1,asp=1;
const size=()=>{asp=vw()/vh();cam.aspect=asp;cam.fov=asp<.8?48:35;mul=asp<1.45?Math.min(2.15,(asp<.8?1.0:1.45)/asp):1;R.setSize(vw(),vh(),false)};size();addEventListener('resize',size);
const ptr={x:0,y:0,sx:0,sy:0};addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){ptr.x=e.clientX/vw()-.5;ptr.y=e.clientY/vh()-.5}},{passive:true});
const P=new T.Vector3,G=new T.Vector3;
function shoot(p,t,m=1,sx=0,sy=0){G.set(...t);P.set(...p).sub(G).multiplyScalar(m).add(G);const d=P.distanceTo(G);
 P.x+=ptr.sx*d*.09;P.y=Math.max(.25,P.y-ptr.sy*d*.06);cam.position.copy(P);cam.lookAt(G);S.fog.near=d+7;S.fog.far=d+26;
 const w=vw(),h=vh();cam.setViewOffset(w,h,-sx*w,sy*h,w,h)}
const path=(k,p)=>{let i=0;while(i<k.length-2&&p>k[i+1][0])i++;const a=k[i],b=k[i+1],t=ease(map(p,a[0],b[0]));return[1,2].map(j=>a[j].map((v,q)=>lerp(v,b[j][q],t)))};
const side=()=>asp>1.1?.17:0,rise=()=>asp>1.1?0:.17;

let intro=calm||still?1:0;
const lastL={it:pack(grid(11,9,(x,z)=>x==5&&z==4?0:1))};
/* process: scroll to scene time. Flat stretches are the holds: each stage stops before the next one starts */
const HOLD=[[0,0],[.09,0],[.19,.17],[.26,.17],[.38,.385],[.44,.385],[.54,.575],[.60,.575],[.70,.75],[.76,.75],[.89,1],[1,1]];
const beatTime=p=>{let i=0;while(i<HOLD.length-2&&p>HOLD[i+1][0])i++;const[a,x]=HOLD[i],[b,y]=HOLD[i+1];return lerp(x,y,map(p,a,b))};
const lights=t=>{sun.position.set(-5,9,8);sun.target.position.set(...t);rim.position.set(5,3,5)};
const built=()=>{parts.forEach(m=>{m.scale.y=1});swClip.constant=5.2};
const RUN={
 hero(p,dt){intro=Math.min(1,intro+dt/3.4);const s=intro*2.4;parts.forEach(m=>{const k=out(map(s,m.userData.d,m.userData.d+1.1));m.scale.y=Math.max(.001,k)});swClip.constant=lerp(-3,5.2,ease(map(s,1.3,2.35)));
  const a=1-out(map(intro,0,1));const[c,t]=path([[0,[1.76,1.3,14.4],[0,1.6,0]],[.28,[8.2,1.2,8],[.2,1.7,0]],[.56,[4.3,.42,4.6],[-.2,2.1,0]],[.82,[7.2,4.2,6.4],[0,1.3,0]],[1,[-.4,9.5,2.2],[0,0,.4]]],p);
  c[0]+=a*4;c[1]+=a*2.4;sun.position.set(-6,10,7);sun.target.position.set(0,1.4,0);rim.position.set(5,2.5,-4);
  const k=map(p,.12,.3);shoot(c,t,lerp(mul,Math.min(mul,1.5),map(p,.1,.35)),side()*lerp(.95,1.15,k)*map(p,.98,.86),asp>1.1?.13*(1-k):lerp(.08,.14,k))},
 process(q){slab.visible=true;halo.visible=false;const p=beatTime(q),dry=map(p,.175,.385),fix=map(p,.39,.57),pol=map(p,.76,.92);
  laser.visible=p<.18;laser.position.z=lerp(-4.8,4.8,ease(map(p,0,.17)));
  for(let i=0;i<N;i++){const a=proc[i],o=((i%12)/12+(i/12|0)/9)/2,h=out(map(dry,o*.7,o*.7+.3)),f=ease(map(fix,o*.75,o*.75+.25)),l=1-f;
   V.set(a.p[0]+spin[i][0]*.13*l,a.p[1]+.02+(1-h)*(5+phase[i]*2)+.17*l*h,a.p[2]+spin[i][1]*.13*l);Q.setFromEuler(E.set(spin[i][0]*(3*(1-h)+.03*l),spin[i][2]*.16*l,spin[i][1]*(3*(1-h)+.03*l)));
   const vis=dry>o*.7||f>0?1:.001;W.set(a.s[0]*vis,a.s[1]*vis,a.s[2]*vis);mesh.setMatrixAt(i,M.compose(V,Q,W));setAttr(i,a,a,0)}flush();
  const br=ease(map(p,.58,.74));plate.visible=br>0;plate.scale.set(12*br+.001,1,9);plate.position.set(-6*(1-br),.085,0);disc.visible=false;
  mat.roughness=lerp(.62,.07,pol);const[c,t]=path([[0,[-7,2.2,8.5],[0,0,0]],[.17,[-5.4,3.4,9.4],[0,.1,0]],[.385,[-1.6,6.2,9.7],[.1,.2,0]],[.575,[3.6,3.2,7.4],[.6,0,.6]],[.75,[5,2.1,4.6],[.6,0,.2]],[1,[1.2,2.3,7.8],[0,.1,-.6]]],p);
  sun.position.set(-7,9,-2);sun.target.position.set(0,0,0);rim.position.set(3,2.6,-7);shoot(c,t,Math.min(mul,1.5),side()*.7,rise()*.8)},
 /* services, timing in timing.js. Inside its own share each service builds from the stones of the one before
    (the first from LAY.loose), holds still, then the camera eases back and the scene moves aside for the photo.
    The stones only lift off for the next service once the photo has gone. */
 services(p){slab.visible=laser.visible=halo.visible=false;
  const x=(p-HEAD)/SHARE,i=clamp(Math.floor(x),0,5),u=x-i,next=u>=SVC.lift&&i<5;
  const A=next?seq[i]:i?seq[i-1]:LAY.loose,B=next?seq[i+1]:seq[i];
  // one changeover runs from .94 of a share to .40 of the next: the lift-off, then the build
  const f=next?map(x,i+SVC.lift,i+1+SVC.built):map(x,i-(1-SVC.lift),i+SVC.built);
  morph(A,B,f);base(A,B,f);const e=ease(f);
  if(B==LAY.medal&&!calm&&f>=1){const k=ease(map(u,SVC.built,SVC.built+.08)),now=still?1.2:performance.now()/1000;busy=true;
   cells.forEach((q,n)=>{const d=deep(q.s,.34*k*Math.sin(now*1.1+Math.hypot(q.x,q.y)*1.5-Math.atan2(q.y,q.x)));mesh.setMatrixAt(n,M.compose(V.set(q.x,q.y+3.05,d/2),Q.identity(),W.set(.392,.392,d)))});mesh.instanceMatrix.needsUpdate=true}
  mat.roughness=lerp(A.r,B.r,e);
  const c=A.c.map((v,k)=>lerp(v,B.c[k],e)),t=A.t.map((v,k)=>lerp(v,B.t[k],e));
  // the photo: 0 while the stones move, 1 while it is fully in
  const ph=next||u<0?0:ease(map(u,SVC.photoIn,SVC.photoFull))*(i==5?1:1-ease(map(u,SVC.photoOut,SVC.lift)));
  lights(t);const wide=asp>1.1;
  shoot(c,t,Math.max(1.12,mul*.95)*(1+.3*ph),wide?lerp(side()*1.1,-side()*.95,ph):0,wide?rise():lerp(rise()*.4,.12,ph))},
 /* about: a slow camera move close along the finished logo */
 about(p){built();const[c,t]=path([[0,[-4.6,1.1,4.4],[-2.3,1.1,0]],[.5,[-.4,3,3.6],[.4,1.8,0]],[1,[4.8,1.5,4.3],[2.5,1.2,0]]],p);
  sun.position.set(-6,10,7);sun.target.position.set(0,1.4,0);rim.position.set(5,2.5,-4);
  shoot(c,t,Math.min(mul,1.35)*1.25,asp>1.1?.12*map(p,.3,.5):0,asp>1.1?0:.1)},
 /* clients: a stone wall assembling course by course */
 wall(p){slab.visible=laser.visible=halo.visible=false;const f=map(p,.04,.62),A=LAY.cladLoose,B=LAY.clad;morph(A,B,f);base(A,B,f);mat.roughness=B.r;
  const e=ease(map(p,0,.7)),c=B.c;lights(B.t);
  shoot([lerp(-1.5,c[0],e),lerp(4.2,c[1],e),lerp(13.5,c[2],e)],B.t,Math.max(1.12,mul*.95),side()*1.1*ease(map(p,.25,.45)),rise())},
 hall(p){const n=LIST.length,z=lerp(15,-(n-1)*HG+3.4,p),u=-z/HG*Math.PI,x=Math.cos(u)*(phone?.6:.3);fl.position.z=-24+Math.round(z/FLOOR)*FLOOR;
  cam.position.set(x+ptr.sx*.5,1.55-ptr.sy*.3,z);cam.lookAt(phone?-1.05*Math.cos(u+2.9):x*.4+ptr.sx*1.6,1.45,z-(phone?4.8:6));S.fog.near=7;S.fog.far=24;cam.setViewOffset(vw(),vh(),0,vh()*.05,vw(),vh());
  const f=(5.7-z)/HG,k=Math.round(f);hallAt=clamp(k,0,n-1);const cap=document.querySelector('#cap');if(!cap)return;const o=k>=0&&k<n?map(Math.abs(f-k),.48,.34):0;cap.style.opacity=o;
  if(o&&cap.dataset.k!=k){cap.dataset.k=k;const r=LIST[k];cap.firstChild.textContent=r.n;cap.lastChild.textContent=r.a.filter(Boolean).join(', ')}},
 last(p){slab.visible=laser.visible=disc.visible=halo.visible=false;const k=4*11+5,d=ease(map(p,.12,.72));for(let i=0;i<N;i++){const a=lastL.it[i];V.set(...a.p);Q.identity();if(i==k){V.y+=(1-d)*2.5;Q.setFromEuler(E.set((1-d)*.9,(1-d)*2.2,(1-d)*.35))}mesh.setMatrixAt(i,M.compose(V,Q,W.set(...a.s)));setAttr(i,a,a,0)}flush();
  plate.visible=true;plate.scale.set(11,1,9);plate.position.set(0,.045,0);mat.roughness=.1;sun.position.set(-5,8,5);sun.target.position.set(0,.5,0);rim.position.set(3,3,-5);
  const[c,t]=path([[0,[3.4,2.6,6.4],[0,1.3,0]],[1,[.6,4.6,5],[0,0,0]]],p);shoot(c,t,Math.min(1.5,Math.max(1,mul*.8)),side(),asp>1.1?0:.12)}};
/* scroll: the sections of the page that is mounted */
let secs=[],ticks=[],act=null,busy=true;const cuts=[.09,.26,.44,.60,.76,.97];
function frame(dt){const h=vh(),mid=h/2;busy=intro<1;let a=null,fd=0;ptr.sx+=((calm?0:ptr.x)-ptr.sx)*(1-Math.exp(-dt*3));ptr.sy+=((calm?0:ptr.y)-ptr.sy)*(1-Math.exp(-dt*3));
 if(!secs.length)return;const rs=secs.map(s=>s.el.getBoundingClientRect());
 secs.forEach((s,i)=>{const r=rs[i];if(!s.s||r.bottom<0||r.top>h)return;const raw=clamp(-r.top/Math.max(1,r.height-h));if(Math.abs(raw-s.p)>2e-5)busy=true;
  s.p=calm||still||Math.abs(raw-s.p)>.5?raw:s.p+(raw-s.p)*(1-Math.exp(-dt*5.5));
  if(r.top<=mid&&r.bottom>mid)a=s;
  // data-r is "in, out" with a short fade, or "in from, in to, out to, out from"
  s.beats.forEach(({b,r:k,shot,title})=>{const o=k.length>2?Math.min(map(s.p,k[0],k[1]),map(s.p,k[2],k[3])):Math.min(map(s.p,k[0]-.012,k[0]+.018),map(s.p,k[1]+.018,k[1]-.012));
   b.style.visibility=o>.002?'visible':'hidden';b.style.setProperty('--o',o.toFixed(4));if(shot)return; // the photo uncovers tile by tile, see style.css
   b.style.opacity=o;if(title)b.classList.toggle('in',r.top<h*.35&&o>.01);b.style.transform=`translateY(${(1-o)*(s.p<(k.length>2?k[1]:k[0]+.02)?26:-26)}px)`});
  const nx=secs[i+1];if(nx?.s)fd=Math.max(fd,1-map(Math.abs(r.bottom-mid),h*.08,h*.5))});
 if(!a){const v=secs.findIndex((s,i)=>s.s&&rs[i].bottom>0&&rs[i].top<h);if(v<0)return;a=secs[v]}
 act=a.s;fadeEl.style.opacity=fd;hero.visible=act=='hero'||act=='about';hall.visible=act=='hall';stones.visible=!hero.visible&&!hall.visible;sun.visible=act!='hall';rim.visible=sun.visible&&!hero.visible;
 if(act=='process')ticks.forEach((t,i)=>{const f=map(a.p,cuts[i],cuts[i+1]);t.style.setProperty('--f',f);t.classList.toggle('on',f>0&&f<1||(i==4&&f==1))});
 RUN[act](a.p,dt);cam.updateProjectionMatrix();R.render(S,cam)}

/* textures: the first scene of a page waits for what it needs, the rest load quietly afterwards */
let moreP=null;const loadMore=()=>moreP??=more();
const STONES=new Set(['process','services','last','wall']);
const first=document.querySelector('main section[data-s]')?.dataset.s;
if(still)await loadMore();
else if(first=='hero'||first=='about'){rim.visible=false;await R.compileAsync(hero,cam,S)} // compile the first scene without blocking, lit as frame() lights it
tick();
let wake=()=>{};
if(still){window.__frame=()=>frame(9);window.__stage={T,R,S,hero,cam,get act(){return act}}}
else{let t0=0,y=-1,w=0,rest=0;wake=()=>{rest=0};for(const e of['resize','pageshow','visibilitychange','stage'])addEventListener(e,wake);
 // the loop skips drawing once the page, the pointer and the scene are all at rest
 R.setAnimationLoop(t=>{const dt=Math.min(.05,(t-t0)/1e3);t0=t;if(document.hidden)return;
  if(scrollY!=y||innerWidth!=w||busy||!calm&&Math.abs(ptr.x-ptr.sx)+Math.abs(ptr.y-ptr.sy)>.0008){y=scrollY;w=innerWidth;rest=0}
  if(rest++<3)frame(dt)});
 // what the other scenes need loads on the first scroll, or when the visitor has been reading for a while
 const later=()=>loadMore().then(wake);addEventListener('scroll',later,{once:true,passive:true});
 // or, for a visitor who is still reading, once the logo has finished and the browser is idle
 setTimeout(()=>(window.requestIdleCallback||setTimeout)(later,{timeout:4000}),10000)}

/* connect a page: its scenes, the stones and photos they need, then the first picture */
export async function mount(main){
 const list=[...main.querySelectorAll(':scope>section')].map(el=>({el,s:el.dataset.s,p:0,beats:[...el.querySelectorAll('.beat')].map(b=>({b,r:b.dataset.r.split(',').map(Number),shot:b.classList.contains('shot'),title:b.classList.contains('title')}))}));
 const top=list.find(s=>s.s)?.s;
 if(list.some(s=>s.s=='hero'))intro=calm||still?1:0;
 if(STONES.has(top)||top=='hall')await loadMore();
 const h=list.find(s=>s.s=='hall');if(h)setHall(h.el.dataset.set);
 secs=list;ticks=[...main.querySelectorAll('.ticks li')];act=null;
 frame(0);wake();document.querySelector('#load').classList.add('done')}
export function unmount(){secs=[];ticks=[]}
