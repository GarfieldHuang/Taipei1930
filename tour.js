import * as T from './vendor/three.module.min.js';
const $=s=>document.querySelector(s),canvas=$('canvas'),status=$('#status'),V=T.Vector3;
const C=Math.cos(Math.PI/36),S=Math.sin(Math.PI/36);
function street(e,n){return [-536+C*e-S*n,909+S*e+C*n]}
function local(x,y){return [(x+536)*C+(y-909)*S,(y-909)*C-(x+536)*S]}
const map=$('#map');
$('#geo').onclick=()=>map.showModal();
$('#back').onclick=()=>map.close();
map.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{map.close();go(+b.dataset.go).catch(fail)});
$('#north').onclick=()=>{yaw=-Math.PI/36;pitch=.028};
const places=[
 ['臺北驛',-7,-26,1.72,0,0,5.3,'第二代站房與車寄'],
 ['鐵道旁',6,27.9,2.35,-5,21.5,2.13,'500 形蒸汽機車'],
 ['表町通',-4,-74,1.66,-10,-55,3.65,'旅館與寫真館'],
 ['永樂町市場',...street(-.95,-128.1),1.62,...street(4.4,-125.2),2.65,'永樂町市場'],
 ['廟口',...street(.12,-.6),1.65,...street(11,0),2.87,'霞海城隍廟'],
 ['鳥瞰',-3,-94,20,0,-46,3.4,'站前商街']
];
let current=0,yaw=0,pitch=0,playing=true,x=-7,ready=false,sequence=0;
const keys=new Set(),scene=new T.Scene(),cam=new T.PerspectiveCamera(64,1,.045,310),sun=new T.DirectionalLight(0xffe5bd,2.45);
cam.up.set(0,0,1);scene.background=new T.Color(0x9dc3de);scene.fog=new T.FogExp2(0xd0d7db,.008);
scene.add(new T.HemisphereLight(0xe6f1ff,0xbba084,1.72),sun,sun.target);scene.children[0].position.set(0,0,1);
sun.castShadow=true;sun.shadow.mapSize.setScalar(innerWidth<700?1024:2048);sun.shadow.bias=-.00035;
Object.assign(sun.shadow.camera,{left:-39,right:39,top:39,bottom:-39,near:1,far:180});sun.shadow.camera.updateProjectionMatrix();
const clouds=new T.TextureLoader().load('assets/sky.jpg');
const dome=new T.Mesh(new T.SphereGeometry(214,64,32),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{clouds:{value:clouds}},
 vertexShader:'varying vec2 st;void main(){ st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D clouds;varying vec2 st;void main(){
 vec3 sky=texture2D(clouds,st).rgb;
 gl_FragColor=vec4(mix(vec3(.74,.815,.87),sky*.86+.105,smoothstep(.48,.76,st.y)),1.);
 #include <colorspace_fragment>
 }`}));
dome.rotation.x=Math.PI/2;dome.renderOrder=-1;scene.add(dome);
const smoke=new T.Group();scene.add(smoke);
for(let i=0;i<26;i++){
 const puff=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,
 uniforms:{opacity:{value:0},seed:{value:i*3.2}},
 vertexShader:'varying vec2 st;void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 st;uniform float opacity,seed;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 f=fract(p),a=f*f*(3.-2.*f);vec2 b=floor(p);return mix(mix(hash(b),hash(b+vec2(1,0)),a.x),mix(hash(b+vec2(0,1)),hash(b+vec2(1,1)),a.x),a.y);}
 void main(){float n=noise(st*5.+seed)*.65+noise(st*13.+seed)*.35;
 float a=1.-smoothstep(.04,.49,length(st-.5)+(.5-n)*.24);
 gl_FragColor=vec4(vec3(.68+.17*n),opacity*a*n);}`}));
 smoke.add(puff);
}
const groups={},promises={},textures=['grey_plaster','rough_wood','red_brick_03','worn_asphalt'].map(name=>{
 let t=new T.TextureLoader().load('assets/'+name+'.jpg');t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t;
});
const mat=new T.MeshPhongMaterial({flatShading:true,side:T.DoubleSide,shininess:17,specular:0x171815});
mat.onBeforeCompile=sh=>{
 textures.forEach((v,i)=>sh.uniforms['surface'+i]={value:v});
 sh.vertexShader='attribute vec4 tint; varying vec4 paint;varying vec3 localP;\n'+sh.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal = vec3(0.,0.,1.);').replace('#include <begin_vertex>','#include <begin_vertex>\npaint=tint;localP=position;');
 sh.fragmentShader='varying vec4 paint;varying vec3 localP;uniform sampler2D surface0,surface1,surface2,surface3;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
 vec3 q=abs(normalize(cross(dFdx(localP),dFdy(localP))));
 vec2 tile=(q.z>.68)?localP.xy:(q.x>q.y?localP.yz:localP.xz);
 float k=floor(paint.a*255.+.5);
 vec3 base=pow(paint.rgb,vec3(2.2));
 vec3 stone=texture2D(surface0,tile*.52).rgb;
 if(k==6.){vec3 road=texture2D(surface3,tile*.117).rgb; float wet=smoothstep(.37,.58,texture2D(surface0,tile*.093).r-.16+road.g*.28);base=mix(road*road*.87,road*road*.28+vec3(.035,.055,.075),wet);}
 else if(k==4.)base*=pow(texture2D(surface2,tile*.42).rgb*2.66,vec3(1.52));
 else if(k==1.)base*=pow(texture2D(surface1,tile*.62).rgb*2.38,vec3(1.36));
 else if(k==3.)base+=vec3(.025,.038,.047);
 else base*=stone*1.96;
 diffuseColor.rgb=base;`);
};
function decode(buffer,offset,count,axes){
 const size=count*axes,bytes=new Uint8Array(buffer,offset,size*4),arr=axes===1?new Uint32Array(size):new Float32Array(size);
 for(let a=0;a<axes;a++){
  let n=0;for(let i=0;i<count;i++){let j=a*count+i;n+=bytes[j]|bytes[j+size]<<8|bytes[j+2*size]<<16|bytes[j+3*size]<<24;arr[i*axes+a]=axes===1?n:n/2000;}
 }return arr;
}
async function fetchScene(zone){
 const r=await fetch('assets/'+zone+'.bin');if(!r.ok)throw Error(zone);
 const buf=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 let p=4+new DataView(buf).getUint32(0,true);
 const head=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,p-4))),group=new T.Group();
 for(let [name,n,l,loc] of head){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(decode(buf,p,n,3),3));p+=12*n;
  g.setAttribute('tint',new T.BufferAttribute(new Uint8Array(buf,p,4*n).slice(),4,true));p+=4*n;
  g.setIndex(new T.BufferAttribute(decode(buf,p,l,1),1));p+=4*l;
  const mesh=new T.Mesh(g,mat);mesh.name=name;mesh.castShadow=zone!=='ground';mesh.receiveShadow=true;mesh.position.fromArray(loc);group.add(mesh);
 }
 group.visible=false;groups[zone]=group;scene.add(group);
}
function need(z){return promises[z]??=fetchScene(z)}
function pose(){
 const [,a,b,h,tx,ty,tz]=places[current];cam.position.set(a,b,h);
 yaw=Math.atan2(tx-a,ty-b);pitch=Math.atan2(tz-h,Math.hypot(tx-a,ty-b));
 if(current===1)x=-8;
}
async function go(i){
 const seq=++sequence;ready=false;keys.clear();status.textContent='正在載入'+places[i][0]+'…';
 const market=i===3||i===4;
 await Promise.all((market?['dadaocheng']:['ground','city','train']).map(need));if(seq!==sequence)return;
 current=i;pose();for(let [n,g] of Object.entries(groups))g.visible=(n==='dadaocheng')===market;
 $('#location').textContent=places[i][0];$('#caption').textContent=places[i][7];
 $('#play').hidden=i!==1;$('#north').hidden=!market;
 $('#geo').textContent=market?'大稻埕　·　查看兩區位置 ↗':'站前　·　往西北約 1 公里到大稻埕 ↗';
 [...$('#dest').children].forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
 status.textContent='';ready=true;history.replaceState(null,'','#'+(i+1));
}
function fail(e){console.error(e);status.textContent='無法載入 3D 街景，請重新整理或使用支援 WebGL 2 的瀏覽器。'}
places.forEach((a,i)=>{let b=document.createElement('button');b.textContent=a[0];b.onclick=()=>go(i).catch(fail);$('#dest').append(b)});
$('#reset').onclick=pose;$('#play').onclick=()=>{playing=!playing;$('#play').textContent=playing?'暫停列車':'播放列車'};
let drag;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e;$('#hint').style.opacity=0};
canvas.onpointermove=e=>{if(!drag||drag.pointerId!==e.pointerId)return;yaw-=(e.clientX-drag.clientX)*.005;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag.clientY)*.005,-1.34,1.22);drag=e};
canvas.onlostpointercapture=()=>drag=null;
for(let b of document.querySelectorAll('[data-key]')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)};b.onlostpointercapture=()=>keys.delete(b.dataset.key);
}
function key(e){return ({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'})[e.key]||e.key.toLowerCase()}
window.onkeydown=e=>{if(map.open)return;if(['w','a','s','d'].includes(key(e))){e.preventDefault();keys.add(key(e))}};
window.onkeyup=e=>keys.delete(key(e));window.onblur=()=>keys.clear();
function move(dt){
 const f=keys.has('w')-keys.has('s'),r=keys.has('d')-keys.has('a'),step=dt*(current===5?9:2.65)/Math.max(1,Math.hypot(f,r)),p=cam.position;
 let a=p.x+step*(f*Math.sin(yaw)+r*Math.cos(yaw)),b=p.y+step*(f*Math.cos(yaw)-r*Math.sin(yaw));
 const clamp=T.MathUtils.clamp;
 if(current===1){a=clamp(a,-36,36);b=clamp(b,26.99,28.37)}
 else if(current===3||current===4){
  let [e,n]=local(a,b);n=clamp(n,-164,29);
  let w=n<-98&&n>-148?1.52:3.18;
  [a,b]=street(clamp(e,-w,Math.abs(n)<4?7:w),n);
  const zone=n<-107?'永樂町市場':Math.abs(n)<13?'霞海城隍廟':'永樂町通';
  const note=Math.abs(n)<6?'廟門朝西略偏南，市場在南方':n<0?'向北至廟口約 '+Math.round(-n)+' 公尺':'向南至廟口約 '+Math.round(n)+' 公尺';
  if($('#location').textContent!==zone)$('#location').textContent=zone;
  if($('#caption').textContent!==note)$('#caption').textContent=note;
 }
 else{b=clamp(b,-110,current===5?-14:-5.4);let w=b<-39?7.19:23;a=clamp(a,-w,w)}
 p.x=a;p.y=b;cam.lookAt(a+Math.sin(yaw)*Math.cos(pitch),b+Math.cos(yaw)*Math.cos(pitch),p.z+Math.sin(pitch));
}
function train(dt){
 if(playing)x+=dt*3.96;if(x>112)x=-55;
 smoke.children.forEach((p,i)=>{const t=((x+120)*.42+i)%26/26; p.position.set(x+3.46-14*t,21.5+t*.8+Math.sin(i)*t,4.28+5.6*t);p.scale.setScalar(.56+4.5*t);p.quaternion.copy(cam.quaternion);p.material.uniforms.opacity.value=.66*(1-t)**1.6;});
 const g=groups.train;g.position.set(x,21.5,0);
 for(const m of g.children){
  if(m.name.startsWith('Wheelset'))m.rotation.y=x/(m.position.z-.316);
  else if(m.name!=='loco'){
   let phase=x/.8+(m.name.includes('.')?0:Math.PI/2),dx=.298*Math.cos(phase),dz=-.298*Math.sin(phase);
   m.position.set(dx,0,1.116+dz);
   if(m.name.startsWith('主'))m.rotation.y=Math.asin(dz/2.84);
   if(m.name.startsWith('十'))m.position.set(dx+Math.sqrt(2.84**2-dz*dz),0,1.116);
  }
 }
}
async function start(){
 let renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 window.onhashchange=()=>go(Math.max(0,Math.min(5,(parseInt(location.hash.slice(1))||1)-1))).catch(fail);window.onresize=()=>{renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<.85?83:61;cam.updateProjectionMatrix()};onresize();
 await go(Math.max(0,Math.min(5,(parseInt(location.hash.slice(1))||1)-1)));let last=performance.now();
 setTimeout(()=>$('#hint').style.opacity=0,6000);
 renderer.setAnimationLoop(now=>{
  let dt=Math.min(.09,(now-last)/1000);last=now;if(!ready||map.open)return;
  move(dt);dome.position.copy(cam.position);smoke.visible=!!groups.train?.visible;if(groups.train?.visible)train(dt);
  sun.target.position.copy(cam.position);sun.target.position.z=0;
  sun.position.copy(sun.target.position).add(new V(29,current===1?46:-39,60));renderer.render(scene,cam);
 });
}
start().catch(fail);

