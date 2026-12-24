import * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x182431);
scene.fog = new THREE.Fog(0x182431, 14, 42);
const camera = new THREE.PerspectiveCamera(72, innerWidth/innerHeight, .1, 80);
camera.rotation.order='YXZ';
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.05;
document.body.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xc8d8f0,0x35303a,1.35));
const sun=new THREE.DirectionalLight(0xffe3b5,1.6);sun.position.set(-5,12,8);sun.castShadow=true;scene.add(sun);
const textureLoader = new THREE.TextureLoader();
function materialTexture(name, repeatX=2, repeatY=2){
 const texture=textureLoader.load(`/textures/${name}.jpg`,()=>console.info(`[آخرین زنگ] بافت بارگذاری شد: ${name}`),undefined,error=>console.warn(`[آخرین زنگ] بارگذاری بافت ناموفق بود: ${name}`,error));
 texture.colorSpace=THREE.SRGBColorSpace;
 texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
 texture.repeat.set(repeatX,repeatY);
 texture.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);
 return texture;
}
const mats={
 wall:new THREE.MeshStandardMaterial({map:materialTexture('plaster',3,2),color:0xffffff,roughness:.94}),
 floor:new THREE.MeshStandardMaterial({map:materialTexture('terrazzo',5,5),color:0xffffff,roughness:.86}),
 dark:new THREE.MeshStandardMaterial({map:materialTexture('ceiling',4,4),color:0xffffff,roughness:.9}),
 wood:new THREE.MeshStandardMaterial({map:materialTexture('oak',2,2),color:0xffffff,roughness:.78}),
 door:new THREE.MeshStandardMaterial({map:materialTexture('dark_wood',2,2),color:0xffffff,roughness:.82}),
 gold:new THREE.MeshStandardMaterial({map:materialTexture('metal',1,1),color:0xd9aa4d,metalness:.45,roughness:.35}),
 blue:new THREE.MeshStandardMaterial({map:materialTexture('paint_blue',2,2),color:0xffffff,roughness:.7}),
 white:new THREE.MeshStandardMaterial({map:materialTexture('tile',2,2),color:0xffffff,roughness:.82}),
};port * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x182431);
scene.fog = new THREE.Fog(0x182431, 14, 42);
const camera = new THREE.PerspectiveCamera(72, innerWidth/innerHeight, .1, 80);
camera.rotation.order='YXZ';
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.05;
document.body.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xc8d8f0,0x35303a,1.35));
const sun=new THREE.DirectionalLight(0xffe3b5,1.6);sun.position.set(-5,12,8);sun.castShadow=true;scene.add(sun);
const mats={
 wall:new THREE.MeshStandardMaterial({color:0xb8b8b0,roughness:.9}),
 floor:new THREE.MeshStandardMaterial({color:0x777b80,roughness:.85}),
 dark:new THREE.MeshStandardMaterial({color:0x303743,roughness:.8}),
 wood:new THREE.MeshStandardMaterial({color:0x684b37,roughness:.75}),
 door:new THREE.MeshStandardMaterial({color:0x4c382e,roughness:.8}),
 gold:new THREE.MeshStandardMaterial({color:0xd9aa4d,metalness:.45,roughness:.35}),
 blue:new THREE.MeshStandardMaterial({color:0x385c79,roughness:.65}),
 white:new THREE.MeshStandardMaterial({color:0xe9e5d9,roughness:.8}),
};
function box(x,y,z,w,h,d,mat,parent=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function point(x,y,z,color=0xffd69a,intensity=1.4,dist=10){const l=new THREE.PointLight(color,intensity,dist);l.position.set(x,y,z);scene.add(l);}
const floor=box(0,-.18,-10,16,.35,38,mats.floor);
box(0,3.3,-10,16,.25,38,mats.dark);
box(-8,1.55,-10,.3,3.2,38,mats.wall);box(8,1.55,-10,.3,3.2,38,mats.wall);
// Main hallway, classroom and prayer room.
for(let z=5;z>-27;z-=7){box(0,3.05,z,1.1,.12,1.8,mats.white);point(0,2.85,z,0xffd7a0,1.5,9);}
function doorOn(side,z,label){box(side*7.78,1.25,z,.16,2.5,2.2,mats.door);box(side*7.65,2.65,z,.1,.4,2.3,mats.blue);const knob=box(side*7.58,1.1,z+.72,.12,.12,.12,mats.gold);return knob;}
doorOn(-1,-3);doorOn(-1,-11);doorOn(1,-5);doorOn(1,-15);
for(let z=3;z>-28;z-=8){box(-7.72,1.2,z,.12,2.4,.15,mats.white);box(7.72,1.2,z,.12,2.4,.15,mats.white);}
point(0,2.7,-8);point(0,2.7,-20);
// Classroom at the far end, with desks and a backpack.
box(-5,1.5,-29,6,3,.3,mats.wall);box(5,1.5,-29,6,3,.3,mats.wall);box(0,-.05,-31,16,.2,9,mats.floor);box(0,3.2,-31,16,.2,9,mats.dark);
for(let x=-5;x<=5;x+=3){for(let z=-29;z>=-33;z-=2){box(x,.8,z,1.3,.12,.8,mats.wood);box(x,.4,z, .1,.8,.1,mats.dark);}}
box(-.2,1.2,-31.6,1.1,.9,.45,mats.blue); // school bag
const bag=box(-.2,1.15,-31.6,.75,.9,.42,new THREE.MeshStandardMaterial({color:0x244d75,roughness:.8}));
const bagTag=box(-.2,1.18,-31.37,.25,.18,.04,mats.gold);
// Prayer room and key area beyond hallway's right-hand turn.
box(18,1.5,-13, .3,3,22,mats.wall);box(10,1.5,-13,.3,3,22,mats.wall);
box(14,-.05,-13,8,.2,22,new THREE.MeshStandardMaterial({color:0x786a55,roughness:.9}));
box(14,3.15,-13,8,.2,22,mats.dark);
for(let z=-5;z>-23;z-=4){box(14,.22,z,6,.12,1.4,mats.blue);}
const key= new THREE.Group();scene.add(key);
const ring=new THREE.Mesh(new THREE.TorusGeometry(.22,.055,8,18),mats.gold);ring.rotation.x=Math.PI/2;key.add(ring);
const shaft=box(0,0,0,.12,.65,.1,mats.gold,key);shaft.position.y=-.3;
key.position.set(13.5,1.1,-13);key.visible=false;
const exitDoor=box(14,1.35,-24.6,2.6,2.7,.18,mats.wood);
box(14,2.85,-24.6,3,.18,.35,mats.gold);
point(13.5,2,-13,0xffd36b,2.2,8);

// First-person player and simple collision against hallway boundaries.
const player={x:0,z:7,yaw:Math.PI,pitch:0};
camera.position.set(0,1.65,7);scene.add(camera);
const state={started:false,stage:0,forward:0,side:0,run:false,lookId:null,lastX:0,lastY:0};
const task=document.getElementById('objective'),toast=document.getElementById('toast');
function message(t){toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2800);}
const objectives=['به کلاس برو و کیفت را بردار.','مسئول پایه متوجه حضورت شد… رویت را باز می‌کنی و در نمازخانه‌ای.','کلید را در نمازخانه پیدا کن و بردار.','به در خروجی برو و از مدرسه خارج شو.'];
function updateTask(){task.textContent=objectives[state.stage]||'بازی تمام شد!';}
function beginGame(e){e?.preventDefault?.();if(state.started)return;state.started=true;const cover=document.getElementById('start');cover.style.display='none';cover.setAttribute('aria-hidden','true');camera.position.set(0,1.65,7);message('بازی شروع شد! به کلاس برو و کیفت را بردار.');updateTask();}
const start=document.getElementById('startBtn');start.addEventListener('click',beginGame);start.addEventListener('pointerup',beginGame);
function interact(){
 if(!state.started)return;
 const x=camera.position.x,z=camera.position.z;
 if(state.stage===0 && Math.hypot(x+.2,z+31.6)<3){
   bag.visible=false;state.stage=1;
   message('کیفت را برداشتی. مسئول پایه سر رسید و به تو ضربه زد…');
   setTimeout(()=>{camera.position.set(14,1.65,-13);player.x=14;player.z=-13;player.yaw=0;state.yaw=0;key.visible=true;message('چشم باز کردی؛ در نمازخانه‌ای! کلید را پیدا کن.');state.stage=2;updateTask();},1700);
 }else if(state.stage===2 && Math.hypot(x-13.5,z+13)<2.4){
   key.visible=false;state.stage=3;message('کلید را برداشتی! حالا به خروجی برو.');updateTask();
 }else if(state.stage===3 && z< -22 && Math.abs(x-14)<2.5){
   state.stage=4;updateTask();document.getElementById('ending').style.display='grid';
 }else message('به آن نزدیک‌تر شو و دوباره تعامل را بزن.');
}
document.getElementById('interact').addEventListener('click',interact);
const joy=document.getElementById('joystick'),stick=document.getElementById('stick');
let joyId=null;
joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);joyMove(e);});
joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyMove(e);});
function joyMove(e){const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,k=Math.min(1,48/(Math.hypot(dx,dy)||1));stick.style.transform=`translate(${dx*k}px,${dy*k}px)`;state.side=dx*k/48;state.forward=-dy*k/48;}
function joyEnd(){joyId=null;state.side=state.forward=0;stick.style.transform='translate(0,0)';}
joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX>innerWidth*.42){state.lookId=e.pointerId;state.lastX=e.clientX;state.lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);}});
renderer.domElement.addEventListener('pointermove',e=>{if(e.pointerId===state.lookId){player.yaw-=(e.clientX-state.lastX)*.006;player.pitch=Math.max(-.7,Math.min(.7,player.pitch-(e.clientY-state.lastY)*.004));state.lastX=e.clientX;state.lastY=e.clientY;}});
renderer.domElement.addEventListener('pointerup',e=>{if(e.pointerId===state.lookId)state.lookId=null;});
document.getElementById('run').addEventListener('pointerdown',()=>state.run=true);['pointerup','pointercancel','pointerleave'].forEach(ev=>document.getElementById('run').addEventListener(ev,()=>state.run=false));
addEventListener('keydown',e=>{if(e.key==='w'||e.key==='ArrowUp')state.forward=1;if(e.key==='s'||e.key==='ArrowDown')state.forward=-1;if(e.key==='a')state.side=-1;if(e.key==='d')state.side=1;if(e.key==='e'||e.key===' ')interact();if(e.key==='Shift')state.run=true;});
addEventListener('keyup',e=>{if(['w','s','ArrowUp','ArrowDown'].includes(e.key))state.forward=0;if(['a','d'].includes(e.key))state.side=0;if(e.key==='Shift')state.run=false;});
let last=performance.now();
function animate(now){requestAnimationFrame(animate);const dt=Math.min(.04,(now-last)/1000);last=now;
 if(state.started&&state.stage!==4){
  const speed=state.run?5.3:2.7, f=state.forward*speed*dt, s=state.side*speed*dt;
  const dx=Math.sin(player.yaw)*f+Math.cos(player.yaw)*s,dz=-Math.cos(player.yaw)*f+Math.sin(player.yaw)*s;
  let nx=player.x+dx,nz=player.z+dz;
  if(state.stage===2||state.stage===3){nx=THREE.MathUtils.clamp(nx,10.5,17.5);nz=THREE.MathUtils.clamp(nz,-24, -2);}
  else {nx=THREE.MathUtils.clamp(nx,-6.8,6.8);nz=THREE.MathUtils.clamp(nz,-34,9);}
  // Enter classroom through the opening at its near side.
  if(state.stage===0&&nz< -28&&Math.abs(nx)>1.5)nz=player.z;
  player.x=nx;player.z=nz;camera.position.set(nx,1.65,nz);camera.rotation.set(player.pitch,player.yaw,0,'YXZ');
 }
 key.rotation.y=now*.0018;renderer.render(scene,camera);
}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
updateTask();
