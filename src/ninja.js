const canvas=document.querySelector('#game'),c=canvas.getContext('2d');let W=0,H=0,D=1,ground=0,cam=0,level=1,coins=0,hp=3,playing=false,paused=false,toastTimer=0;const keys={},saveKey='shadow-persia-save-v1';
const saved=(()=>{try{return JSON.parse(localStorage.getItem(saveKey)||'{}')}catch{return {}}})();level=Math.max(1,Math.min(60,saved.level||1));coins=saved.coins||0;
const player={x:100,y:0,vx:0,vy:0,w:34,h:58,face:1,grounded:false,jumps:0,attack:0,dagger:0,inv:0};
let enemies=[],platforms=[],loot=[],particles=[],boss=null,world=0,checkpoint=0;
const chapterName='فصل اول · تخت جمشید';
function resize(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=W*D;canvas.height=H*D;c.setTransform(D,0,0,D,0,0);ground=H-92;if(!playing)player.y=ground-player.h}addEventListener('resize',resize);resize();
function save(){try{localStorage.setItem(saveKey,JSON.stringify({level,coins}))}catch{}}
function say(s){let t=document.querySelector('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),1900)}
function build(){world=2600+level*35;cam=0;player.x=100;player.y=ground-player.h;player.vx=player.vy=0;player.jumps=0;player.inv=0;platforms=[];enemies=[];loot=[];particles=[];boss=null;
 for(let i=0;i<8;i++){let x=340+i*270+(i%2)*45;platforms.push({x,y:ground-105-(i%3)*52,w:125});loot.push({x:x+52,y:platforms.at(-1).y-26,got:false})}
 for(let i=0;i<Math.min(3+Math.floor(level/8),8);i++)enemies.push({x:530+i*310,y:ground-48,w:35,h:48,hp:1,dir:i%2?1:-1,alive:true,range:90,base:530+i*310});
 if(level===60)boss={x:world-260,y:ground-110,w:90,h:110,hp:12,max:12,dir:-1,alive:true};
 document.querySelector('#stage').textContent=chapterName+' · مرحله '+level+'/۶۰';document.querySelector('#coins').textContent=coins.toLocaleString('fa-IR');document.querySelector('#health').textContent='♥ '.repeat(hp)||'♡';}
function nextLevel(){if(level<60){level++;coins+=30;save();build();say('مرحله بعدی · +۳۰ سکه')}else{playing=false;document.querySelector('#overlay').style.display='grid';document.querySelector('.panel').querySelector('h2').textContent='افسانه ادامه دارد';document.querySelector('.subtitle').textContent='تو تخت جمشید را آزاد کردی. فصل‌های بعدی در راه‌اند.';document.querySelector('#start').textContent='بازگشت به بازی';say('پیروزی!')}}
function hurt(){if(player.inv>0)return;hp--;player.inv=95;player.vx=-player.face*5;player.vy=-6;document.querySelector('#health').textContent='♥ '.repeat(Math.max(0,hp))||'♡';if(hp<=0){hp=3;player.x=100;player.y=ground-player.h;player.vy=0;say('از نو برخیز؛ تلاش دوباره!')}else say('ضربه خوردی!')}
function attack(){if(player.attack>0)return;player.attack=17;const hitX=player.x+player.face*60;for(const e of enemies)if(e.alive&&Math.abs(e.x-hitX)<65&&Math.abs(e.y-player.y)<65){e.hp--;if(e.hp<=0){e.alive=false;coins+=10;burst(e.x,e.y,'#e5b35e');save()}}if(boss&&boss.alive&&Math.abs(boss.x-hitX)<95){boss.hp--;burst(boss.x,boss.y,'#e5b35e');if(boss.hp<=0){boss.alive=false;coins+=200;say('نگهبان بزرگ شکست خورد!');save()}}}
function dagger(){if(player.dagger>0)return;player.dagger=55;let x=player.x+player.face*35;for(const e of enemies)if(e.alive&&Math.abs(e.x-x)<210){e.hp--;if(e.hp<=0){e.alive=false;coins+=10}}if(boss?.alive&&Math.abs(boss.x-x)<240){boss.hp-=2;if(boss.hp<=0){boss.alive=false;coins+=200}}}
function burst(x,y,color){for(let i=0;i<9;i++)particles.push({x,y,vx:(Math.random()-.5)*6,vy:-Math.random()*5-1,life:25,color})}
function jump(){if(!playing)return;if(player.jumps<2){player.vy=-12.5;player.grounded=false;player.jumps++}}
function down(k){if(k==='left'||k==='right')keys[k]=true;if(k==='jump')jump();if(k==='attack')attack();if(k==='dagger')dagger()}
function up(k){keys[k]=false}
document.querySelectorAll('[data-key]').forEach(b=>{let k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();down(k)});['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,()=>up(k)))});
addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight',' ','ArrowUp'].includes(e.key))e.preventDefault();if(!keys[e.key]){if(e.key===' '||e.key==='w'||e.key==='ArrowUp')jump();if(e.key==='j'||e.key==='J')attack();if(e.key==='k'||e.key==='K')dagger()}keys[e.key]=true});
addEventListener('keyup',e=>keys[e.key]=false);
function start(){document.querySelector('#overlay').style.display='none';playing=true;paused=false;hp=3;build();say('به تخت جمشید خوش آمدی، جنگجو!')}
document.querySelector('#start').onclick=start;document.querySelector('#ch1').onclick=()=>{level=1;start()};document.querySelector('#ch2').onclick=()=>say('فصل منار جنبان به‌زودی باز می‌شود');document.querySelector('#ch3').onclick=()=>say('فصل پاسارگاد به‌زودی باز می‌شود');
function update(){if(!playing||paused)return;let dir=(keys.right||keys.ArrowRight||keys.d?1:0)-(keys.left||keys.ArrowLeft||keys.a?1:0);player.vx=dir*4.4;if(dir)player.face=dir;player.x+=player.vx;player.vy+=.62;player.y+=player.vy;player.grounded=false;
 if(player.y+player.h>=ground){player.y=ground-player.h;player.vy=0;player.grounded=true;player.jumps=0}
 for(const p of platforms){let old=player.y+player.h-player.vy;if(player.vy>=0&&player.x+player.w>p.x&&player.x<p.x+p.w&&old<=p.y+5&&player.y+player.h>=p.y){player.y=p.y-player.h;player.vy=0;player.grounded=true;player.jumps=0}}
 player.x=Math.max(0,Math.min(world-70,player.x));player.attack=Math.max(0,player.attack-1);player.dagger=Math.max(0,player.dagger-1);player.inv=Math.max(0,player.inv-1);
 for(const e of enemies)if(e.alive){e.x+=e.dir*1.1;if(Math.abs(e.x-e.base)>e.range)e.dir*=-1;if(Math.abs(e.x-player.x)<32&&Math.abs(e.y-player.y)<45)hurt()}
 if(boss?.alive){boss.x+=boss.dir*.7;if(boss.x<world-360||boss.x>world-150)boss.dir*=-1;if(Math.abs(boss.x-player.x)<70&&Math.abs(boss.y-player.y)<90)hurt()}
 for(const l of loot)if(!l.got&&Math.hypot(player.x-l.x,player.y-l.y)<48){l.got=true;coins+=5;save()}
 cam=Math.max(0,Math.min(world-W,player.x-W*.32));if(player.x>world-120&&(!boss||!boss.alive))nextLevel();
 for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.18;p.life--}particles=particles.filter(p=>p.life>0);
 document.querySelector('#coins').textContent=coins.toLocaleString('fa-IR');}
function arch(x,y,w,h){c.fillStyle='#594538';c.fillRect(x,y+h*.35,w,h*.65);c.beginPath();c.arc(x+w/2,y+h*.35,w*.5,Math.PI,0);c.fill();c.fillStyle='#211c20';c.fillRect(x+w*.22,y+h*.37,w*.56,h*.63);c.strokeStyle='#a77a48';c.lineWidth=4;c.strokeRect(x+5,y+5,w-10,h-10)}
function draw(){c.clearRect(0,0,W,H);let sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#111722');sky.addColorStop(.58,'#503a39');sky.addColorStop(1,'#c07b4a');c.fillStyle=sky;c.fillRect(0,0,W,H);
 // distant Persian mountains and palace silhouettes
 for(let i=0;i<8;i++){let x=i*270-(cam*.16%270);c.fillStyle=i%2?'#29252c':'#352a2b';c.beginPath();c.moveTo(x,ground-100);c.lineTo(x+100,ground-290-(i%3)*35);c.lineTo(x+210,ground-100);c.fill();arch(x+35,ground-260,105,160)}
 c.fillStyle='#17171c';c.fillRect(0,ground,W,H-ground);c.fillStyle='#8c6545';c.fillRect(0,ground,W,7);
 for(let i=0;i<platforms.length;i++){let p=platforms[i],x=p.x-cam;c.fillStyle='#5e493c';c.fillRect(x,p.y,p.w,13);c.fillStyle='#c19a64';c.fillRect(x,p.y,p.w,3);c.fillStyle='#30282a';c.fillRect(x+8,p.y+13,8,ground-p.y-13)}
 for(const l of loot)if(!l.got){let x=l.x-cam;c.fillStyle='#e7b65f';c.beginPath();c.arc(x,l.y,9,0,Math.PI*2);c.fill();c.strokeStyle='#fff0ba';c.stroke()}
 for(const e of enemies)if(e.alive){let x=e.x-cam;c.fillStyle='#18151b';c.fillRect(x,e.y,e.w,e.h);c.fillStyle='#a53c32';c.fillRect(x+5,e.y+13,25,5);c.fillStyle='#c49a62';c.fillRect(x+4,e.y+e.h-5,28,5)}
 if(boss?.alive){let x=boss.x-cam;c.fillStyle='#19141b';c.fillRect(x,boss.y,boss.w,boss.h);c.fillStyle='#a7352f';c.fillRect(x+12,boss.y+24,65,8);c.fillStyle='#d5a35b';c.fillRect(x-5,boss.y-16,boss.w+10,7);c.fillStyle='#a63c32';c.fillRect(x-5,boss.y-16,(boss.w+10)*boss.hp/boss.max,7)}
 // Persian warrior silhouette with black cloak and sword
 let px=player.x-cam,py=player.y;c.save();if(player.inv%8>3)c.globalAlpha=.45;c.fillStyle='#08090e';c.beginPath();c.moveTo(px+8,py+18);c.lineTo(px-9,py+player.h);c.lineTo(px+36,py+player.h);c.lineTo(px+29,py+18);c.fill();c.fillStyle='#d5a46c';c.fillRect(px+8,py+4,20,19);c.fillStyle='#101016';c.fillRect(px+5,py+1,26,10);c.fillStyle='#d6b078';c.fillRect(px+25,py+12,7,4);c.strokeStyle='#c8c9ca';c.lineWidth=4;c.beginPath();c.moveTo(px+25,py+30);c.lineTo(px+player.face*(player.attack?78:45),py+ (player.attack?8:18));c.stroke();if(player.dagger>45){c.strokeStyle='#eee';c.lineWidth=2;c.beginPath();c.moveTo(px+player.face*35,py+24);c.lineTo(px+player.face*205,py+4);c.stroke()}c.restore();
 for(const p of particles){c.globalAlpha=p.life/25;c.fillStyle=p.color;c.fillRect(p.x-cam,p.y,5,5)}c.globalAlpha=1;
 // vignette
 let v=c.createRadialGradient(W/2,H/2,H*.2,W/2,H/2,H*.8);v.addColorStop(0,'#0000');v.addColorStop(1,'#05050a99');c.fillStyle=v;c.fillRect(0,0,W,H);
}
function loop(){update();draw();requestAnimationFrame(loop)}build();loop();