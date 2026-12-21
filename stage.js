// The 3D stage. One fixed canvas; each [data-s] section drives one scene with its scroll progress.
import * as T from 'three';
import L from './logo.js';
import {HALL,PROJECTS,JOINTS} from './data.js';
import {floor} from './ui.js';

const still=location.search.includes('still'), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=document.querySelector('#gl'), fadeEl=document.querySelector('#fade');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, map=(x,a,b)=>clamp((x-a)/(b-a));
const ease=t=>t*t*(3-2*t), out=t=>1-(1-t)**4, rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(41);
let R; try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch{document.documentElement.classList.add('nogl');throw 0}
const phone=matchMedia('(max-width:820px)').matches;
R.setPixelRatio(still?1:Math.min(devicePixelRatio,phone?1.6:2)); R.toneMapping=T.ACESFilmicToneMapping; R.toneMappingExposure=1.05; R.localClippingEnabled=true;
R.shadowMap.enabled=!phone; R.shadowMap.type=T.PCFShadowMap;
const S=new T.Scene(); S.background=new T.Color(0); S.fog=new T.Fog(0,16,34);
const cam=new T.PerspectiveCamera(35,1,.1,90);

/* studio light: long softboxes give stone and gold something to reflect */
{const e=new T.Scene(),b=(c,i,p,s)=>{const m=new T.Mesh(new T.BoxGeometry(...s),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(...p);e.add(m)};
 e.background=new T.Color(0x060606);
 b('#fff3dd',9,[0,9,-2],[9,.2,2.2]);b('#ffffff',5,[-10,4,2],[.2,7,1.6]);b('#ffd9a0',6,[10,3,-3],[.2,5,2.6]);b('#ffffff',3.5,[3,5,11],[7,1.4,.2]);b('#fff6e4',1.7,[-5,3.5,12],[4,6,.2]);b('#fff4dc',.95,[4,2,12.5],[14,5,.2]);b('#ffc56b',3,[-4,2,-11],[10,.8,.2]);
 const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.02).texture;S.environmentIntensity=.75}
const sun=new T.SpotLight('#fff8ee',420,40,.62,.7,2);sun.position.set(-6,10,7);sun.castShadow=!phone;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0012;sun.shadow.normalBias=.07;S.add(sun,sun.target);
const rim=new T.PointLight('#ffb64a',5,18,2);rim.position.set(5,2.5,-4);S.add(rim);

/* loading */
const bar=document.querySelector('#swr');let n=0;const NAMES=['makrana','portoro','galaxy','jaisalmer','screed'],need=NAMES.length+1;
const tick=()=>bar.setAttribute('width',7.4*(++n/need));
const img=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
const pics=await Promise.all(NAMES.map(k=>img(`tex/${k}.jpg`).then(i=>(tick(),i))));
const tex=(i,rep=.25)=>{const t=new T.Texture(i);t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.repeat.set(rep,rep);t.anisotropy=8;t.needsUpdate=true;return t};
const Z=phone?512:1024,buf=new Uint8Array(Z*Z*4*5),c2=new OffscreenCanvas(Z,Z).getContext('2d',{willReadFrequently:true});
pics.forEach((p,i)=>{c2.drawImage(p,0,0,Z,Z);buf.set(c2.getImageData(0,0,Z,Z).data,Z*Z*4*i)});
const arr=new T.DataArrayTexture(buf,Z,Z,5);arr.colorSpace=T.SRGBColorSpace;arr.wrapS=arr.wrapT=T.MirroredRepeatWrapping;arr.minFilter=T.LinearMipmapLinearFilter;arr.magFilter=T.LinearFilter;arr.generateMipmaps=true;arr.anisotropy=8;arr.needsUpdate=true;

const gold=(o={})=>new T.MeshStandardMaterial({color:'#e2a03a',metalness:1,roughness:.2,...o});
const shiny=(op=.8)=>{const t=tex(pics[1],1);t.repeat.set(9,9);const m=new T.Mesh(new T.PlaneGeometry(70,70),new T.MeshStandardMaterial({map:t,roughness:.16,transparent:true,opacity:op}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;return m};

/* the logo's gold runs dark to bright and back, so the metal carries that gradient */
const sheen=(len,off,up)=>{const c=new OffscreenCanvas(up?4:512,up?512:4),x=c.getContext('2d'),g=x.createLinearGradient(0,0,up?0:512,up?512:0);
 [[0,'#b98222'],[.16,'#ffe488'],[.34,'#cf9630'],[.52,'#ffeaa0'],[.7,'#bd8426'],[.86,'#fccb5c'],[1,'#94621a']].forEach(q=>g.addColorStop(...q));x.fillStyle=g;x.fillRect(0,0,512,512);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;up?t.repeat.set(1,1/len):t.repeat.set(1/len,1);t.offset[up?'y':'x']=off/len;return t};
/* scene 1: the logo as buildings */
const hero=new T.Group();S.add(hero);
const shape=(p,h=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));h.forEach(k=>s.holes.push(new T.Path(k.map(q=>new T.Vector2(...q)))));return s};
const ext=(s,d)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:.025,bevelSize:.018,bevelOffset:-.018,bevelSegments:2,curveSegments:4}).translate(0,0,-d/2);
const marble=new T.MeshStandardMaterial({map:tex(pics[0],.2),roughness:.22});
const swClip=new T.Plane(new T.Vector3(-1,0,0),-4),parts=[],swMat=gold({color:'#ffe9c4',map:sheen(7.3,2.9),roughness:.26,clippingPlanes:[swClip]});
{const mk=()=>{const g=new T.Group();
  L.black.forEach(o=>{const xs=o.p.map(q=>q[0]),w=Math.max(...xs)-Math.min(...xs),cx=(Math.max(...xs)+Math.min(...xs))/2,win=w<.35&&cx<-1;
   const d=win?.16:w>2?1:cx<0?1.9:1.35;const m=new T.Mesh(ext(shape(o.p,o.h),d),marble);m.userData={d:.15+(cx+4.3)*.07+(w<1?.25:0)};if(win)m.position.z=.3;g.add(m);parts.push(m)});
  const t=new T.Mesh(ext(shape(L.tower),1.5),gold({color:'#ffe9c4',map:sheen(3.9,0,1),roughness:.24}));t.userData={d:.75};parts.push(t);g.add(t);
  const s=new T.Mesh(ext(shape(L.swoosh),.34),swMat);s.position.z=.82;g.add(s);
  g.children.forEach(m=>{m.castShadow=m.receiveShadow=true});return g};
 const a=mk(),b=mk();b.scale.y=-1;b.children.forEach(m=>m.castShadow=false);hero.add(a,b,shiny(.8));}

/* scenes 2, 3, 6, 7: one set of 240 stones, rearranged */
const N=240,stones=new T.Group();S.add(stones);
const box=new T.BoxGeometry(1,1,1),at=(k,s)=>{const a=new T.InstancedBufferAttribute(new Float32Array(N*s),s);a.setUsage(T.DynamicDrawUsage);box.setAttribute(k,a);return a};
const aL=at('aL',3),aA=at('aA',4),aB=at('aB',4);
const mat=new T.MeshStandardMaterial({roughness:.3});
mat.onBeforeCompile=s=>{s.uniforms.tA={value:arr};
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
const slab=new T.Mesh(new T.BoxGeometry(12.9,.3,9.7),new T.MeshStandardMaterial({map:tex(pics[4],1),roughness:.95}));slab.position.y=-.2;slab.receiveShadow=plate.receiveShadow=disc.receiveShadow=true;
const ground=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshStandardMaterial({color:'#0b0b0b',roughness:.5}));ground.rotation.x=-Math.PI/2;ground.position.y=-.36;ground.receiveShadow=true;
const laser=new T.Mesh(new T.BoxGeometry(12.9,.012,.03),new T.MeshBasicMaterial({color:'#ffd27a'}));laser.position.y=-.04;
stones.add(plate,disc,slab,ground,laser);

const Q=new T.Quaternion,E=new T.Euler,M=new T.Matrix4,V=new T.Vector3,W=new T.Vector3;
const it=(p,s,m,u=[rnd()*9,rnd()*9,1,1],r=[0,0,0])=>({p,s,m,u,q:new T.Quaternion().setFromEuler(E.set(...r))});
const pack=a=>{const n=a.length;a=a.slice(0,N);while(a.length<N){const b=a[a.length%n];a.push({...b,s:[.001,.001,.001]})}return a};
const H=.1,J=.035;
const grid=(nx,nz,f,g=J)=>{const a=[];for(let z=0;z<nz;z++)for(let x=0;x<nx;x++)a.push(it([x-(nx-1)/2,H/2,z-(nz-1)/2],[1-g,H,1-g],f(x,z,nx,nz)));return a};
const brick=f=>{const a=[];for(let z=0;z<13;z++)for(let x=0;x<7;x++){const o=z%2?.45:-.45;a.push(it([(x-3)*1.8+o,H/2,(z-6)*.75],[1.8-J,H,.75-J],f(x+z,z)))}return a};
const herring=f=>{const a=[],w=.62,l=w*3;for(let k=-7;k<=7;k++)for(let i=-7;i<=7;i++){
  // classic 90 degree herringbone, turned 45 degrees
  const x=k*w+i*l,z=k*w-i*l;const put=(cx,cz,r,m)=>{const c=Math.SQRT1_2,X=(cx-cz)*c,Zz=(cx+cz)*c;if(Math.abs(X)<6.9&&Math.abs(Zz)<5.1)a.push(it([X,H/2,Zz],[l-J,H,w-J],m,undefined,[0,-Math.PI/4+r,0]))};
  put(x+l/2,z+w/2,0,f(0));put(x+w/2,z+w+l/2,Math.PI/2,f(1))}return a};
const ring=(n,r0,r1,m,off=0)=>Array.from({length:n},(_,i)=>{const t=(i+off)/n*Math.PI*2,r=(r0+r1)/2;return it([Math.cos(t)*r,H/2,Math.sin(t)*r],[r1-r0-J,H,Math.PI*2*r0/n-J*.6],typeof m=='function'?m(i):m,undefined,[0,-t,0])});
const LAY={
 tile:{it:[...grid(8,6,(x,z)=>(x+z)%2?1:0),...Array.from({length:40},(_,i)=>it([i%8-3.5,.6+(i/8|0),-3.06],[1-J,1-J,H],0)),...Array.from({length:30},(_,i)=>it([-4.06,.6+(i/6|0),i%6-2.5],[H,1-J,1-J],0))],c:[7.6,5.2,8.6],t:[-.6,1.7,-.4],b:[8,6],r:.12},
 marble:{it:Array.from({length:8},(_,i)=>{const x=i%4,y=i>>2;return it([(x-1.5)*2.3,y*2.7+1.36,0],[2.28,2.68,.09],0,[3.1,1.35+.02,x%2?-1:1,y%2?-1:1])}),c:[-3.4,2.2,10.6],t:[0,2.7,0],r:.1},
 granite:{it:[...Array.from({length:9},(_,i)=>[it([0,i*.42+.38,-i*.8+2],[5.4,.09,.9],2),it([0,i*.42+.12,-i*.8+1.62],[5.3,.36,.05],0),it([-2.9,i*.42+.7,-i*.8+2],[.16,1.5,.78],1),it([2.9,i*.42+.7,-i*.8+2],[.16,1.5,.78],1)]).flat()],c:[4.6,2.6,8],t:[0,1.8,-.8],r:.14},
 clad:{it:(()=>{const a=[];for(let y=0;y<23;y++){let x=-3.9+(y%2)*-.3;while(x<3.8){const w=.55+rnd()*.95,d=.16+rnd()*.3;a.push(it([x+w/2,y*.22+.12,d/2],[w-.02,.2,d],rnd()<.07?1:3));x+=w}}return a})(),c:[5.6,1.5,6.6],t:[0,2.45,0],r:.7},
 floor:{it:herring(k=>k?1:0),c:[1.5,6.4,8.4],t:[0,0,.4],b:[12.2,8.6],r:.1},
 medal:{it:[...ring(1,.001,.7,1),...ring(16,.75,2.1,i=>i%2?0:3),...ring(32,2.15,2.75,1),...ring(24,2.8,4.2,i=>i%2?0:1),...ring(48,4.25,4.7,i=>i%4?0:3)],c:[.6,8.2,6.4],t:[0,0,.2],disc:4.78,r:.1}};
LAY.medal.it[0]=it([0,H/2,0],[1,H,1],1,undefined,[0,Math.PI/4,0]);
Object.values(LAY).forEach(l=>l.it=pack(l.it));
const seq=[LAY.tile,LAY.marble,LAY.granite,LAY.clad,LAY.floor,LAY.medal];
const setAttr=(i,a,b,p)=>{aL.setXYZ(i,a.m,b.m,p);aA.setXYZW(i,...a.u);aB.setXYZW(i,...b.u)};
const flush=()=>{mesh.instanceMatrix.needsUpdate=aL.needsUpdate=aA.needsUpdate=aB.needsUpdate=true};
const phase=Array.from({length:N},()=>rnd()),spin=Array.from({length:N},()=>[rnd()-.5,rnd()-.5,rnd()-.5]);
function morph(A,B,t){for(let i=0;i<N;i++){const a=A.it[i],b=B.it[i],p=ease(map(t,phase[i]*.45,phase[i]*.45+.55)),k=Math.sin(p*Math.PI);
  V.set(...a.p).lerp(W.set(...b.p),p);V.y+=k*(1+phase[i]*1.6);V.z+=k*spin[i][0]*2.4;V.x+=k*spin[i][1]*2;Q.slerpQuaternions(a.q,b.q,p);
  if(k>.001)Q.multiply(new T.Quaternion().setFromEuler(E.set(spin[i][0]*3*k,spin[i][1]*3*k,spin[i][2]*3*k)));
  W.set(lerp(a.s[0],b.s[0],p),lerp(a.s[1],b.s[1],p),lerp(a.s[2],b.s[2],p));mesh.setMatrixAt(i,M.compose(V,Q,W));setAttr(i,a,b,p)}flush()}
const base=(A,B,t)=>{const f=l=>l.b||l.disc;const near=t<.5?A:B,v=t<.5?map(t,.22,0):map(t,.78,1);plate.visible=!!near.b&&v>0;disc.visible=!!near.disc&&v>0;
  if(near.b){plate.scale.set(near.b[0]*v+.001,1,near.b[1]);plate.position.set(0,.03,0)}if(near.disc){disc.scale.set(near.disc*v+.001,1,near.disc*v+.001);disc.position.y=.03}};
const proc=pack(grid(12,9,(x,z,a,b)=>x==0||z==0||x==a-1||z==b-1?1:0,.045));

/* scene 4: the hall */
const hall=new T.Group();S.add(hall);const spots=[];const HG=5.2;
{const fr=gold({roughness:.3});HALL.forEach((id,i)=>{const s=i%2?1:-1,x=s*(phone?1.35:2.15),z=-i*HG,ry=-s*(phone?.5:.42);
  for(const f of[1,-1]){const g=new T.Group,m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0x111111,toneMapped:false})),b=new T.Mesh(new T.BoxGeometry(1,1,.12),fr);g.add(b,m);g.position.set(x,0,z);g.rotation.y=ry;g.scale.y=f;hall.add(g);
   const size=(a)=>{const h=a>1.2?2.5:3.3,w=Math.min(h*a,phone?1.95:3.6),hh=w/a;m.scale.set(w,hh,1);m.position.set(0,hh/2+.12,.07);b.scale.set(w+.07,hh+.07,1);b.position.y=hh/2+.12};size(1);
   (spots[i]??=[]).push({m,size})}});
 const fl=shiny(.74);fl.position.z=-24;hall.add(fl)}
let hallOn=false;const loadHall=()=>{if(hallOn)return;hallOn=true;HALL.forEach((id,i)=>img(`img/${id}.jpg`).then(im=>{const t=new T.Texture(im);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;spots[i].forEach((o,k)=>{o.m.material.map=t;o.m.material.color.set(k?0x999999:0xffffff);o.m.material.needsUpdate=true;o.size(im.width/im.height)})}).catch(()=>{}))};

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

let intro=calm||still?1:0,yaw=0,yawT=0,sv=-1,cur=LAY.floor,nxt=LAY.floor,mt=1;
const patt=()=>{const{a,b,pat}=floor,f=(x,y=0)=>x%2?b:a;let i;if(pat==0)i=grid(12,9,(x,z,p,q)=>x==0||z==0||x==p-1||z==q-1?b:a);else if(pat==1)i=grid(12,9,(x,z)=>(x+z)%2?b:a);else if(pat==2)i=brick(x=>x%4==3?b:a);else i=herring(k=>k?b:a);
 return{it:pack(i),b:pat==2?[12.7,9.7]:pat==3?[12.2,8.6]:[12,9]}};
const lastL={it:pack(grid(11,9,(x,z)=>x==5&&z==4?0:1))};
const RUN={
 hero(p,dt){intro=Math.min(1,intro+dt/3.4);const s=intro*2.4;parts.forEach(m=>{const k=out(map(s,m.userData.d,m.userData.d+1.1));m.scale.y=Math.max(.001,k)});swClip.constant=lerp(-3,4.5,ease(map(s,1.3,2.35)));
  const a=1-out(map(intro,0,1));const[c,t]=path([[0,[1.6,1.3,13],[0,1.6,0]],[.28,[8.2,1.2,8],[.2,1.7,0]],[.56,[4.3,.42,4.6],[-.2,2.1,0]],[.82,[7.2,4.2,6.4],[0,1.3,0]],[1,[-.4,9.5,2.2],[0,0,.4]]],p);
  c[0]+=a*4;c[1]+=a*2.4;sun.position.set(-6,10,7);sun.target.position.set(0,1.4,0);rim.position.set(5,2.5,-4);
  const k=map(p,.12,.3);shoot(c,t,lerp(mul,Math.min(mul,1.5),map(p,.1,.35)),side()*lerp(.95,1.15,k)*map(p,.98,.86),asp>1.1?.13*(1-k):lerp(.08,.14,k))},
 process(p){slab.visible=true;const dry=map(p,.14,.38),fix=map(p,.39,.57),pol=map(p,.76,.92);
  laser.visible=p<.2;laser.position.z=lerp(-4.8,4.8,ease(map(p,0,.17)));
  for(let i=0;i<N;i++){const a=proc[i],o=((i%12)/12+(i/12|0)/9)/2,h=out(map(dry,o*.7,o*.7+.3)),f=ease(map(fix,o*.75,o*.75+.25)),l=1-f;
   V.set(a.p[0]+spin[i][0]*.13*l,a.p[1]+.02+(1-h)*(5+phase[i]*2)+.17*l*h,a.p[2]+spin[i][1]*.13*l);Q.setFromEuler(E.set(spin[i][0]*(3*(1-h)+.03*l),spin[i][2]*.16*l,spin[i][1]*(3*(1-h)+.03*l)));
   const vis=dry>o*.7||f>0?1:.001;W.set(a.s[0]*vis,a.s[1]*vis,a.s[2]*vis);mesh.setMatrixAt(i,M.compose(V,Q,W));setAttr(i,a,a,0)}flush();
  const br=ease(map(p,.58,.74));plate.visible=br>0;plate.scale.set(12*br+.001,1,9);plate.position.set(-6*(1-br),.085,0);disc.visible=false;plateM.color.set('#e2a03a');
  mat.roughness=lerp(.62,.07,pol);const[c,t]=path([[0,[-7,2.2,8.5],[0,0,0]],[.36,[-2,6.2,9.8],[0,.2,0]],[.57,[3.6,3.2,7.4],[.6,0,.6]],[.75,[5,2.1,4.6],[.6,0,.2]],[1,[1.2,2.3,7.8],[0,.1,-.6]]],p);
  sun.position.set(-7,9,-2);sun.target.position.set(0,0,0);rim.position.set(3,2.6,-7);shoot(c,t,Math.min(mul,1.5),side()*.7,rise()*.8)},
 services(p){slab.visible=laser.visible=false;const x=p*6,i=Math.min(5,x|0),f=i==5?0:map(x-i,.62,1),A=seq[i],B=seq[Math.min(5,i+1)];morph(A,B,f);base(A,B,f);plateM.color.set('#e2a03a');const e=ease(f);
  mat.roughness=lerp(A.r,B.r,e);const w=(x-i-.4)*.5;const c=A.c.map((v,k)=>lerp(v,B.c[k],e)),t=A.t.map((v,k)=>lerp(v,B.t[k],e));c[0]+=(i==5?(x-5.4)*.5:w*(1-f))*1.6;
  sun.position.set(-5,9,8);sun.target.position.set(...t);rim.position.set(5,3,5);shoot(c,t,Math.max(1.12,mul*.95),side()*1.1,rise())},
 hall(p){loadHall();const z=lerp(7.5,-(HALL.length-1)*HG+3.4,p),u=-z/HG*Math.PI,x=Math.cos(u)*(phone?.6:.3);cam.position.set(x+ptr.sx*.5,1.55-ptr.sy*.3,z);cam.lookAt(phone?-1.05*Math.cos(u+2.9):x*.4+ptr.sx*1.6,1.45,z-(phone?4.8:6));S.fog.near=7;S.fog.far=24;cam.setViewOffset(vw(),vh(),0,vh()*.05,vw(),vh());
  const f=(5.7-z)/HG,k=Math.round(f);const cap=document.querySelector('#cap'),o=k>=0&&k<HALL.length?map(Math.abs(f-k),.48,.34):0;cap.style.opacity=o;
  if(o&&cap.dataset.k!=k){cap.dataset.k=k;const r=PROJECTS.find(q=>q[0]==HALL[k]);cap.firstChild.textContent=r[1];cap.lastChild.textContent=[r[2],r[3]].filter(Boolean).join(', ')}},
 studio(p,dt){slab.visible=laser.visible=disc.visible=false;if(sv!=floor.v){const f=sv<0;sv=floor.v;cur=nxt;nxt=patt();mt=f||calm||still?1:0}mt=Math.min(1,mt+dt/1.5);morph(cur,nxt,mt);
  plate.visible=true;plate.scale.set(nxt.b[0],1,nxt.b[1]);plate.position.set(0,.045,0);plateM.color.set(JOINTS[floor.j][1]);plateM.metalness=floor.j?0:1;mat.roughness=.12;
  yaw+=(yawT-yaw)*(1-Math.exp(-dt*6));const a=.35+yaw;sun.position.set(-6,9,-1);sun.target.position.set(0,0,0);rim.position.set(3,3,-7);shoot([Math.sin(a)*8.6,5.4,Math.cos(a)*8.6],[0,0,0],asp>1.1?Math.max(1.1,mul):1.25,side(),asp>1.1?0:.27)},
 last(p){slab.visible=laser.visible=disc.visible=false;const k=4*11+5,d=ease(map(p,.12,.72));for(let i=0;i<N;i++){const a=lastL.it[i];V.set(...a.p);Q.identity();if(i==k){V.y+=(1-d)*2.5;Q.setFromEuler(E.set((1-d)*.9,(1-d)*2.2,(1-d)*.35))}mesh.setMatrixAt(i,M.compose(V,Q,W.set(...a.s)));setAttr(i,a,a,0)}flush();
  plate.visible=true;plate.scale.set(11,1,9);plate.position.set(0,.045,0);plateM.color.set('#e2a03a');mat.roughness=.1;sun.position.set(-5,8,5);sun.target.position.set(0,.5,0);rim.position.set(3,3,-5);
  const[c,t]=path([[0,[3.4,2.6,6.4],[0,1.3,0]],[1,[.6,4.6,5],[0,0,0]]],p);shoot(c,t,Math.min(1.5,Math.max(1,mul*.8)),side(),asp>1.1?0:.12)}};
const pinS=document.querySelector('#studio');let drag=null;
addEventListener('pointerdown',e=>{if(act=='studio'&&!e.target.closest('.panel,header'))drag=e.clientX});addEventListener('pointermove',e=>{if(drag!==null){yawT+=(e.clientX-drag)*.006;drag=e.clientX}},{passive:true});for(const k of['pointerup','pointercancel'])addEventListener(k,()=>drag=null);

/* scroll */
const secs=[...document.querySelectorAll('main>section')].map(el=>({el,s:el.dataset.s,p:0,beats:[...el.querySelectorAll('.beat')].map(b=>({b,r:b.dataset.r.split(',').map(Number)}))}));
const ticks=[...document.querySelectorAll('.ticks li')],cuts=[0,.165,.385,.575,.765,1];let act='hero';
function frame(dt){const h=vh(),mid=h/2;let a=null,fd=0;ptr.sx+=((calm?0:ptr.x)-ptr.sx)*(1-Math.exp(-dt*3));ptr.sy+=((calm?0:ptr.y)-ptr.sy)*(1-Math.exp(-dt*3));
 const rs=secs.map(s=>s.el.getBoundingClientRect());
 secs.forEach((s,i)=>{const r=rs[i];if(!s.s||r.bottom<0||r.top>h)return;const raw=clamp(-r.top/Math.max(1,r.height-h));
  s.p=calm||still||Math.abs(raw-s.p)>.5?raw:s.p+(raw-s.p)*(1-Math.exp(-dt*5.5));
  if(r.top<=mid&&r.bottom>mid)a=s;
  s.beats.forEach(({b,r:[x,y]})=>{const o=Math.min(map(s.p,x-.012,x+.018),map(s.p,y+.018,y-.012));b.style.opacity=o;b.style.visibility=o>.01?'visible':'hidden';b.style.transform=`translateY(${(1-o)*(s.p<x+.02?26:-26)}px)`});
  const nx=secs[i+1];if(nx?.s)fd=Math.max(fd,1-map(Math.abs(r.bottom-mid),h*.08,h*.5))});
 if(!a){const v=secs.findIndex((s,i)=>s.s&&rs[i].bottom>0&&rs[i].top<h);if(v<0)return;a=secs[v]}
 act=a.s;fadeEl.style.opacity=fd;hero.visible=act=='hero';hall.visible=act=='hall';stones.visible=!hero.visible&&!hall.visible;sun.visible=act!='hall';rim.visible=sun.visible&&!hero.visible;plateM.metalness=1;
 if(act=='process')ticks.forEach((t,i)=>{const f=map(a.p,cuts[i],cuts[i+1]);t.style.setProperty('--f',f);t.classList.toggle('on',f>0&&f<1||(i==4&&f==1))});
 RUN[act](a.p,dt);cam.updateProjectionMatrix();R.render(S,cam)}
tick();frame(0);document.querySelector('#load').classList.add('done');
if(still)window.__frame=()=>frame(9);else{let t0=performance.now();R.setAnimationLoop(t=>{const dt=Math.min(.05,(t-t0)/1e3);t0=t;if(!document.hidden)frame(dt)})}
