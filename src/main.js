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
 for(let i=0;i<26000;i++){g.globalAlpha=.025+Math.random()*.06;g.fillStyle=Math.random()>.5?accent:'#000';g.fillRect(Math.random()*1024,Math.random()*1024,1+Math.random()*3,1+Math.random()*3);}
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

// Night courtyard: grass lawn, stone path and a cinematic school entrance.
const grassCanvas=document.createElement('canvas'); grassCanvas.width=512; grassCanvas.height=512;
const gg=grassCanvas.getContext('2d'); gg.fillStyle='#243b2b'; gg.fillRect(0,0,512,512);
for(let i=0;i<18000;i++){gg.globalAlpha=.12+Math.random()*.2;gg.fillStyle=Math.random()>.5?'#86a45a':'#101d18';gg.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*3,2+Math.random()*8);}
gg.globalAlpha=1; const grassTex=new THREE.CanvasTexture(grassCanvas); grassTex.wrapS=grassTex.wrapT=THREE.RepeatWrapping; grassTex.repeat.set(8,8); grassTex.colorSpace=THREE.SRGBColorSpace;
const grassMat=new THREE.MeshStandardMaterial({map:grassTex,color:0xffffff,roughness:1});
cube(0,-.25,0,90,.5,90,mat(0x101522));
const lawn=new THREE.Mesh(new THREE.PlaneGeometry(86,76),grassMat); lawn.rotation.x=-Math.PI/2; lawn.position.set(0,.012,8); lawn.receiveShadow=true; scene.add(lawn);
const pathMat=new THREE.MeshStandardMaterial({color:0x34383b,roughness:.24,metalness:.12});
const path=cube(0,.035,-7,8,.07,25,pathMat);
for(let i=0;i<16;i++){const x=(i%4-1.5)*2.1,z=-12-Math.floor(i/4)*3.2;cube(x,.075,z,1.8,.08,2.4,mat(0x59605a,.42,.08));}
for(let side of [-1,1]){cube(side*12,1.1,-13,.25,2.2,10,mat(0x171b1b));for(let z=-17;z< -8;z+=2)light(side*11,2,z,0xd5e4d0,.7,7);}
for(let i=0;i<12;i++){const x=(i%6-2.5)*8,z=12-Math.floor(i/6)*8;const trunk=cube(x,1.1,z,.35,2.2,.35,mat(0x49392a));const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.25,1),mat(0x294b32));crown.position.set(x,3,z);crown.castShadow=true;scene.add(crown);}
for(let side of [-1,1]) cube(side*11,4,-18,2,8,1.2,dark);
// White facade wings frame a real, walk-through central entrance.
cube(-7.3,4,-18,9.4,8,.8,wall); cube(7.3,4,-18,9.4,8,.8,wall);
cube(0,7.45,-18,5.2,1.1,.8,wall);
cube(-2.7,3.7,-17.55,.18,7.2,.35,metal); cube(2.7,3.7,-17.55,.18,7.2,.35,metal);
const glass=new THREE.MeshStandardMaterial({color:0x21333a,roughness:.12,metalness:.65,transparent:true,opacity:.48});
cube(-1.25,1.7,-17.65,2.35,3.4,.12,glass); cube(1.25,1.7,-17.65,2.35,3.4,.12,glass);
cube(0,3.55,-17.5,5.5,.18,.55,metal);
const signCanvas=document.createElement('canvas'); signCanvas.width=1024; signCanvas.height=512;
const sg=signCanvas.getContext('2d'); sg.fillStyle='#e6e5df';sg.fillRect(0,0,1024,512);
sg.fillStyle='#9e2826';sg.fillRect(0,300,1024,18);
sg.fillStyle='#ed614f';sg.font='bold 64px Tahoma';sg.textAlign='center';sg.fillText('مدرسه امام جواد',512,235);
sg.font='bold 58px Arial';sg.fillText('IMAM JAVAD SCHOOL',512,395);
sg.fillRect(280,420,464,8);
const signTex=new THREE.CanvasTexture(signCanvas);signTex.colorSpace=THREE.SRGBColorSpace;
const signBoard=new THREE.Mesh(new THREE.PlaneGeometry(12,4.4),new THREE.MeshStandardMaterial({map:signTex,roughness:.7,emissive:0x17100e,emissiveIntensity:.18}));
signBoard.position.set(0,5.3,-17.48);scene.add(signBoard);
const diamond=new THREE.Mesh(new THREE.OctahedronGeometry(.8,0),new THREE.MeshStandardMaterial({color:0xff604d,emissive:0x8c2118,emissiveIntensity:1,roughness:.35}));
diamond.position.set(0,7.6,-17.35);diamond.scale.set(1,1,.25);scene.add(diamond);
for(let x of [-5.5,5.5]){const beam=new THREE.SpotLight(0xe4f0db,42,18,Math.PI/5,.7,1);beam.position.set(x,7,-15);beam.target.position.set(x*.65,1,-18);scene.add(beam,beam.target);}
light(0,6.8,-15,0xff725e,2.5,12);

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

// Second floor: a level corridor, a small left turn at its far end, then Poyesh 3.
const upperWall=mat(0x858996), upperWood=mat(0x3a2927,.55);
cube(7,4.2,-74,.4,4,25,upperWall); // right corridor wall
cube(-7,4.2,-68,.4,4,13,upperWall);
cube(-7,4.2,-84,.4,4,5,upperWall); // leaves a doorway opening near the end
cube(0,4.2,-61.8,14,.3,.3,trim);
cube(0,4.2,-86.5,14,.3,.3,trim);
for(let z=-65;z>-85;z-=5){cube(0,6.25,z,2.4,.12,3.1,mat(0x252b39,.35,.3));light(0,5.7,z,0xffdfb1,1.5,10);}
for(let z=-66;z>-84;z-=8){cube(-6.75,4.15,z,.15,3.8,1.5,trim);}
const classroomFloor=cube(-14,2.0,-78,14,.4,14,floorMat);
cube(-21,4.2,-78,.4,4,14,upperWall);cube(-14,4.2,-85,14,4,.4,upperWall);cube(-14,4.2,-71,14,4,.4,upperWall);
// Classroom east wall is split around the entrance so the left turn is unobstructed.
cube(-7,4.2,-68,.3,4,6,upperWall);cube(-7,4.2,-84,.3,4,2,upperWall);
const door=cube(-7.15,3.8,-78,.16,3.2,2.5,upperWood);
const classroomSign=cube(-7.35,5.35,-78, .12,.7,3.5,mat(0x29354b));
light(-14,5,-78,0xb28cff,2.2,15);
for(let x=-18;x<=-10;x+=2)for(let z=-82;z<=-74;z+=3){cube(x,2.65,z,1.15,.12,.8,mat(0x4b5262));}


// Party room behind classroom door
const party = new THREE.Group(); scene.add(party);
cube(0,2.2,-83,14,.4,12,mat(0x17152c),party);
cube(0,6.2,-83,14,.3,12,dark,party); cube(-7,4.2,-83,.4,4,12,mat(0x29233f),party); cube(7,4.2,-83,.4,4,12,mat(0x29233f),party);
cube(0,2,-88,5,1.2,1.5,mat(0x211d38),party);
for(let i=0;i<8;i++){const a=i*Math.PI/4; const p=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,1.7,8),mat(i%2?0x00e5ff:0xff2bd6)); p.position.set(Math.cos(a)*3, 3.05, -83+Math.sin(a)*3); party.add(p);}
const colors=[0xff28d7,0x22ddff,0x7dff55,0xffb52e];
const beams=[];
colors.forEach((c,i)=>{const l=new THREE.SpotLight(c,5,20,Math.PI/5,.5,1); l.position.set((i-1.5)*3,6,-80); l.target.position.set(0,0,-83); party.add(l,l.target); beams.push(l);});
party.position.set(-14,0,5); party.visible=false;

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
function updateObjective(){objective.textContent=['از حیاط چمن عبور کن و وارد ساختمان مدرسه شو.','از راهروی اصلی عبور کن و به راه‌پله برس.','از پله‌ها بالا برو؛ کف راهروی طبقه بالا هم‌سطح پاگرد است.','کمی به چپ بپیچ و انتهای راهرو، سمت چپ وارد کلاس پویش ۳ شو.','سورپرایز نیمه‌شب شروع شد! از مهمانی لذت ببر.'][state.stage];}
function interact(){
 if(!state.started)return;
 const p=camera.position;
 if(state.stage===0 && p.z< -16 && Math.abs(p.x)<2.8){state.stage=1;say('وارد مدرسه شدی!');}
 else if(state.stage===1 && p.z< -51){state.stage=2;say('به راه‌پله رسیدی؛ از سطح شیب‌دار بالا برو.');}
 else if(state.stage===2 && p.y>3.5 && p.z< -62){state.stage=3;say('طبقه بالا؛ کمی به چپ بپیچ.');}
 else if(state.stage===3 && p.x< -8 && p.z< -73 && p.z> -84){state.stage=4;party.visible=true;door.position.x=-4; say('🎉 کلاس پویش ۳ را پیدا کردی! مهمانی شروع شد!');}
 else say('کمی جلوتر برو تا به محل مأموریت برسی.');
 updateObjective();
}
document.querySelector('#interact').addEventListener('click',interact);
function beginGame(ev){
 if(state.started) return;
 ev?.preventDefault?.();
 ev?.stopPropagation?.();
 state.started=true;
 const startScreen=document.getElementById('start');
 if(startScreen){
   startScreen.style.display='none';
   startScreen.setAttribute('aria-hidden','true');
   startScreen.style.pointerEvents='none';
 }
 camera.position.set(0,1.7,12);
 updateObjective();
}
const startButton=document.getElementById('startBtn');
if(startButton){
 startButton.disabled=false;
 startButton.addEventListener('pointerdown',beginGame,{passive:false});
 startButton.addEventListener('click',beginGame);
}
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
 let z=THREE.MathUtils.clamp(nextZ,-92,25);
 let x=THREE.MathUtils.clamp(nextX,z< -60.5?-20:-6.25,z< -60.5?6.25:6.25);
 if(z < -17.9 && z > -19.2 && Math.abs(x)>2.35) z=oldZ;

 // The only turn into Poyesh 3 is at the far end of the upper corridor, on the left.
 if(x < -7.0 && (z > -70.8 || z < -85.2)) x=-7.0;
 if(z < -70.8 && z > -85.2 && x < -7.0) x=THREE.MathUtils.clamp(x,-20,-7.0);
 camera.position.x=x; camera.position.z=z;
 // Smoothly follow the full-width ramp; the upper floor stays level at 2.2m.
 let floorY = 2.2 * THREE.MathUtils.clamp((-z - 52.5) / 8.0, 0, 1);
 camera.position.y=1.7+floorY;camera.rotation.order='YXZ';camera.rotation.y=state.yaw;camera.rotation.x=state.pitch;}
 beams.forEach((b,i)=>{b.position.x=Math.sin(now*.001+i*2)*4; b.intensity=4.2+Math.sin(now*.004+i)*1.3;});renderer.render(scene,camera);}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
updateObjective();