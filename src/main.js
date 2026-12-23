import * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050817);
scene.fog = new THREE.Fog(0x050817, 18, 75);
const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.08, 220);
camera.position.set(0, 1.7, 12);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0x8097cb, 0x171323, 1.2));
const moon = new THREE.DirectionalLight(0x9aafff, 1.5);
moon.position.set(-8, 15, 5); moon.castShadow=true; moon.shadow.mapSize.set(2048,2048); scene.add(moon);

function surfaceTexture(base, accent, floor=false) {
 const c=document.createElement('canvas'); c.width=1024; c.height=1024;
 const g=c.getContext('2d'); g.fillStyle=base; g.fillRect(0,0,1024,1024);
 for(let i=0;i<26000;i++){g.globalAlpha=.025+Math.random()*.06;g.fillStyle=Math.random()>.5?accent:'#000';g.fillRect(Math.random()*1024,Math.random()*512,1+Math.random()*3,1+Math.random()*3);}
 g.globalAlpha=.18;g.strokeStyle=accent;g.lineWidth=2;
 if(floor){for(let i=0;i<=1024;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i,1024);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(1024,i);g.stroke();}}
 g.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
}
const wallTexture=surfaceTexture('#777b89','#c4c9d2');
const floorTexture=surfaceTexture('#343744','#858b9b',true);
const mat = (color, roughness=.8, metalness=0) => {
 const m=new THREE.MeshStandardMaterial({color,roughness,metalness});
 if(color===0x777b8a)m.map=wallTexture;
 if(color===0x343744)m.map=floorTexture;
 return m;
};
const wall = mat(0x777b8a), floorMat = mat(0x343744), dark = mat(0x171b2b), trim = mat(0x9da4b6);
function cube(x,y,z,w,h,d,m, parent=scene) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m); o.position.set(x,y,z); o.castShadow=true; o.receiveShadow=true; parent.add(o); return o;
}
function light(x,y,z,color,intensity=2,range=12) {
  const l = new THREE.PointLight(color,intensity,range); l.position.set(x,y,z); scene.add(l); return l;
}

// Courtyard and school exterior
cube(0,-.25,0,90,.5,90,mat(0x101522));
for(let i=0;i<24;i++){ const x=(i%6-2.5)*5, z= -10-Math.floor(i/6)*5; cube(x,.02,z,1.3,.04,1.3,mat(0x252b3b)); }
cube(0,4,-18,24,8,2,wall); cube(0,1.7,-16.9,5,3.4,.2,dark);
cube(-8,2,-16.8,3,4,.2,dark); cube(8,2,-16.8,3,4,.2,dark);
const sign = cube(0,6.3,-16.8,10,1.2,.25,mat(0x26324d));
light(0,7,-14,0x789dff,3,18);

// Main corridor, floors and walls
cube(0,0,-38,14,.4,42,floorMat);
cube(-7,2.1,-38,.4,4.2,42,wall); cube(7,2.1,-38,.4,4.2,42,wall);
cube(0,4.2,-38,14,.3,42,dark);
for(let z=-20;z>-58;z-=7){ cube(-6.75,2,z,.2,3.7,1.8,trim); cube(6.75,2,z,.2,3.7,1.8,trim); light(0,3.8,z,0xffdca0,1.1,9); }
for(let z=-25;z>-55;z-=10){ cube(-6.78,1.7,z, .12,2.8,2.4,mat(0x26344a)); cube(6.78,1.7,z,.12,2.8,2.4,mat(0x26344a)); }

// Detailed school corridor: classroom doors, glass panels, wall lights and ceiling panels.
const wood=mat(0x342b31,.62), metal=mat(0x9ca8b8,.32,.72);
for(let z=-24;z>-53;z-=9){
 for(const side of [-1,1]){
  cube(side*6.72,1.55,z,.16,3.05,2.25,wood);
  cube(side*6.61,1.7,z-.68,.08,1.8,.72,new THREE.MeshStandardMaterial({color:0x9bc7df,roughness:.16,metalness:.25,transparent:true,opacity:.32}));
  cube(side*6.59,1.55,z+.72,.07,.12,.12,metal);
  const lamp=new THREE.PointLight(0xffd5a0,1.0,5);lamp.position.set(side*6.1,2.7,z-1.4);scene.add(lamp);
  cube(side*6.35,1.25,z-3.1,.55,2.5,1.1,mat(0x3c4658,.42,.45));
 }
 cube(0,4,z,2.8,.12,3.8,mat(0x252b39,.35,.3));
}
const dustGeo=new THREE.BufferGeometry(), dust=[];
for(let i=0;i<220;i++)dust.push((Math.random()-.5)*12,Math.random()*3.5+.2,-18-Math.random()*48);
dustGeo.setAttribute('position',new THREE.Float32BufferAttribute(dust,3));
const dustPoints=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xd9e6ff,size:.035,transparent:true,opacity:.42}));
scene.add(dustPoints);

// Stairwell and second floor landing
cube(0,2,-59,14,.4,12,floorMat); cube(0,4.2,-59,14,.3,12,dark);
// A continuous, wide ramp replaces the narrow stair collision trap.
const ramp = new THREE.Mesh(new THREE.BoxGeometry(14,.22,8.35), floorMat);
ramp.position.set(0,1.1,-56.5);
ramp.rotation.x = Math.atan2(2.2,8);
ramp.receiveShadow = true; ramp.castShadow = true; scene.add(ramp);
// Safe low handrails along the ramp edges.
for (const side of [-1,1]) {
  cube(side*6.45,1.45,-56.5,.18,1.0,8.4,metal);
  cube(side*6.45,2.0,-56.5,.24,.12,8.4,trim);
}
cube(0,2.0,-74.5,14,.4,29,floorMat);
light(0,3.4,-61,0xffc46a,1.8,12);

// Classroom at second floor
cube(0,2.2,-73,14,.4,12,floorMat); cube(-7,4.2,-73,.4,4,12,wall); cube(7,4.2,-73,.4,4,12,wall); cube(0,6.2,-73,14,.3,12,dark);
const door = cube(0,3.8,-67,2.5,3.2,.25,mat(0x44362e));
cube(0,5.4,-66.8,5,.3,.2,trim);
for(let x=-4;x<=4;x+=2) cube(x,.8,-77,.9,1.6,.7,mat(0x4b5262));
light(0,3,-74,0x9c6dff,1.5,12);

// Party room behind classroom door
const party = new THREE.Group(); scene.add(party);
cube(0,2.2,-83,14,.4,12,mat(0x17152c),party);
cube(0,6.2,-83,14,.3,12,dark,party); cube(-7,4.2,-83,.4,4,12,mat(0x29233f),party); cube(7,4.2,-83,.4,4,12,mat(0x29233f),party);
cube(0,2,-88,5,1.2,1.5,mat(0x211d38),party);
for(let i=0;i<8;i++){const a=i*Math.PI/4; const p=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,1.7,8),mat(i%2?0x00e5ff:0xff2bd6)); p.position.set(Math.cos(a)*3, 3.05, -83+Math.sin(a)*3); party.add(p);}
const colors=[0xff28d7,0x22ddff,0x7dff55,0xffb52e];
const beams=[];
colors.forEach((c,i)=>{const l=new THREE.SpotLight(c,5,20,Math.PI/5,.5,1); l.position.set((i-1.5)*3,6,-80); l.target.position.set(0,0,-83); party.add(l,l.target); beams.push(l);});
party.visible=false;

// Decorative stars
for(let i=0;i<100;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.035,6,6),new THREE.MeshBasicMaterial({color:0x9baeff})); s.position.set((Math.random()-.5)*70,Math.random()*18+2,-Math.random()*70); scene.add(s);}

const state={started:false, stage:0, yaw:0, pitch:0, forward:0, side:0, running:false, opened:false, flashlight:true};
const flashlight = new THREE.SpotLight(0xfff1cf, 42, 27, Math.PI/7, .42, 1.4);
flashlight.position.set(0,0,0); flashlight.target.position.set(0,0,-1);
camera.add(flashlight, flashlight.target); scene.add(camera);
const flashGlow = new THREE.PointLight(0xffdfaa, 1.1, 4); camera.add(flashGlow);
function toggleFlashlight(){state.flashlight=!state.flashlight;flashlight.visible=flashGlow.visible=state.flashlight;const b=document.querySelector('#flashlight');if(b)b.textContent=state.flashlight?'چراغ‌قوه روشن':'چراغ‌قوه خاموش';}
document.querySelector('#flashlight')?.addEventListener('click',toggleFlashlight);
const objective=document.querySelector('#objective'), toast=document.querySelector('#toast');
function say(t){toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2200);}
function updateObjective(){objective.textContent=['به ورودی مدرسه نزدیک شو و دکمه E را بزن.','از راهرو عبور کن و به راه‌پله برس.','از پله‌ها بالا برو و کلاس پویش ۳ را پیدا کن.','جلوی در کلاس پویش ۳ دکمه E را بزن.','سورپرایز نیمه‌شب شروع شد! از مهمانی لذت ببر.'][state.stage];}
function interact(){
 if(!state.started)return;
 const p=camera.position;
 if(state.stage===0 && p.z< -12){state.stage=1;say('وارد مدرسه شدی!');}
 else if(state.stage===1 && p.z< -51){state.stage=2;say('راه‌پله را پیدا کردی.');}
 else if(state.stage===2 && p.z< -64){state.stage=3;say('کلاس پویش ۳ همین‌جاست.');}
 else if(state.stage===3 && p.z< -64 && p.z>-71){state.stage=4;party.visible=true;door.position.x=4; say('🎉 سورپرایز! مهمانی شروع شد!');}
 else say('کمی جلوتر برو تا به محل مأموریت برسی.');
 updateObjective();
}
document.querySelector('#interact').addEventListener('click',interact);
document.querySelector('#startBtn').addEventListener('click',()=>{state.started=true;document.querySelector('#start').style.display='none';updateObjective();});
document.querySelector('#run').addEventListener('touchstart',e=>{e.preventDefault();state.running=true;});
document.querySelector('#run').addEventListener('touchend',()=>state.running=false);
document.querySelector('#run').addEventListener('mousedown',()=>state.running=true);
document.querySelector('#run').addEventListener('mouseup',()=>state.running=false);

const joy=document.querySelector('#joystick'), stick=document.querySelector('#stick');
let joyId=null, lookId=null, lastX=0,lastY=0;
joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);moveJoy(e);});
joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)moveJoy(e);});
function moveJoy(e){const r=joy.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),k=Math.min(1,48/(len||1));stick.style.transform=`translate(${dx*k}px,${dy*k}px)`;state.side=dx*k/48;state.forward=-dy*k/48;}
function resetJoy(){joyId=null;state.side=state.forward=0;stick.style.transform='translate(0,0)';}
joy.addEventListener('pointerup',resetJoy);joy.addEventListener('pointercancel',resetJoy);
renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX>innerWidth*.42){lookId=e.pointerId;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(lookId);}});
renderer.domElement.addEventListener('pointermove',e=>{if(e.pointerId===lookId){state.yaw-=(e.clientX-lastX)*.006;state.pitch=Math.max(-.8,Math.min(.8,state.pitch-(e.clientY-lastY)*.004));lastX=e.clientX;lastY=e.clientY;}});
renderer.domElement.addEventListener('pointerup',e=>{if(e.pointerId===lookId)lookId=null;});
addEventListener('keydown',e=>{if(e.key==='w'||e.key==='ArrowUp')state.forward=1;if(e.key==='s'||e.key==='ArrowDown')state.forward=-1;if(e.key==='a')state.side=-1;if(e.key==='d')state.side=1;if(e.key==='Shift')state.running=true;if(e.key.toLowerCase()==='e')interact();if(e.key.toLowerCase()==='f')toggleFlashlight();});
addEventListener('keyup',e=>{if(['w','s','ArrowUp','ArrowDown'].includes(e.key))state.forward=0;if(['a','d'].includes(e.key))state.side=0;if(e.key==='Shift')state.running=false;});
let last=performance.now();
function animate(now){requestAnimationFrame(animate);const dt=Math.min(.04,(now-last)/1000);last=now;
 if(state.started){const speed=state.running?6.2:3.0;const dir=new THREE.Vector3(Math.sin(state.yaw),0,-Math.cos(state.yaw));const right=new THREE.Vector3(Math.cos(state.yaw),0,Math.sin(state.yaw));
 const oldX=camera.position.x, oldZ=camera.position.z;
 const nextX=oldX+(dir.x*state.forward+right.x*state.side)*speed*dt;
 const nextZ=oldZ+(dir.z*state.forward+right.z*state.side)*speed*dt;
 let x=THREE.MathUtils.clamp(nextX,-6.25,6.25), z=THREE.MathUtils.clamp(nextZ,-89,14);
 if(z < -17.9 && z > -19.2 && Math.abs(x)>2.35) z=oldZ;
 const stairZone=z < -52.7 && z > -60.4 && x > .7 && x < 5.3;
 if(z < -52.7 && z > -60.4 && !stairZone) { x=oldX; z=oldZ; }
 if(z < -66.65 && z > -67.35 && Math.abs(x)>1.35 && z<oldZ) z=oldZ;
 camera.position.x=x; camera.position.z=z;
 let floorY=0;
 if(z < -53.0 && z > -60.0 && x > .7 && x < 5.3){const progress=THREE.MathUtils.clamp((-z-53.0)/7.0,0,1);floorY=2.2*progress;} else if(z <= -59.6) floorY=2.2;
 camera.position.y=1.7+floorY;camera.rotation.order='YXZ';camera.rotation.y=state.yaw;camera.rotation.x=state.pitch;}
 beams.forEach((b,i)=>{b.position.x=Math.sin(now*.001+i*2)*4; b.intensity=4.2+Math.sin(now*.004+i)*1.3;});renderer.render(scene,camera);}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
updateObjective();