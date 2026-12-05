/* match.js: 3D pitch, characters, ball physics, bots, camera, controls, rules */
let sc,cam,rd,P,B,G,ca,cp=.5,cd=16,raf,K={},jx=0,jz=0,clk,ballM,cheat,hmsg='';
const R=Math.random;
function mkP(c,sk){const g=new THREE.Group(),m=x=>new THREE.MeshLambertMaterial({color:x}),b=(w,h,d,x,px,py)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m(x));o.position.set(px,py,0);g.add(o);return o};
 g.L=b(.35,.9,.35,0x222222,-.25,.45);g.R=b(.35,.9,.35,0x222222,.25,.45);b(.9,1,.5,c,0,1.4);b(.25,.8,.25,c,-.6,1.4);b(.25,.8,.25,c,.6,1.4);const h=new THREE.Mesh(new THREE.SphereGeometry(.35,12,12),m(sk));h.position.y=2.2;g.add(h);return g}
function go(){const u=U[me],n=+$('pn').value,lv=+$('pd').value,night=$('pm').value==1;cheat=can('cheat');
 $('app').hidden=1;$('game').hidden=0;if('ontouchstart'in window)$('game').classList.add('touch');
 sc=new THREE.Scene();sc.background=new THREE.Color(night?0x070a1a:0x7ec8ff);sc.fog=new THREE.Fog(night?0x070a1a:0xbfe3ff,60,170);
 sc.add(new THREE.HemisphereLight(0xffffff,0x335533,night?.55:.9));const dl=new THREE.DirectionalLight(0xffffff,.6);dl.position.set(20,40,10);sc.add(dl);
 const bx=(w,h,d,x,y,z,c)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));o.position.set(x,y,z);sc.add(o);return o};
 bx(64,.1,40,0,-.05,0,night?0x1d6b2c:0x2e8b3e);bx(.3,.12,40,0,.02,0,0xffffff);bx(64,.12,.3,0,.02,19.8,0xffffff);bx(64,.12,.3,0,.02,-19.8,0xffffff);
 bx(300,.05,300,0,-.2,0,night?0x111522:0x6aa84f);
 [-1,1].forEach(s=>{[-4.3,4.3].forEach(z=>bx(.3,2.6,.3,s*30,1.3,z,0xffffff));bx(.3,.3,8.9,s*30,2.6,0,0xffffff);bx(.1,2.5,8.6,s*32,1.3,0,0xaaaaaa);
  for(let k=0;k<5;k++)bx(3,6+k%2*3,2,k*12-24,3,s*24,[0xbb3333,0x3366cc,0xcccc33][k%3])});
 ballM=new THREE.Mesh(new THREE.SphereGeometry(.5,16,16),new THREE.MeshLambertMaterial({color:col(u.ball)}));sc.add(ballM);
 B={x:0,y:.5,z:0,vx:0,vy:0,vz:0,last:null};P=[];
 for(let t=0;t<2;t++)for(let i=0;i<n;i++){const s=t?1:-1,p={t,i,me:!t&&!i,hx:s*(n==1?8:5+i*7+(i?3:0)),hz:(i-(n-1)/2)*8,x:0,z:0,vx:0,vz:0,ph:0,cd:0,m:mkP(new THREE.Color(t?'#e5383b':col(u.kit)),0xf1c27d)};sc.add(p.m);P.push(p)}
 G={sc:[0,0],t:120,fz:1.2,over:0,gold:0,n,lv};ca=-Math.PI/2;cp=.5;cd=16;kick0();
 if(!rd)rd=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true});rs();clk=new THREE.Clock();cancelAnimationFrame(raf);loop()}
function kick0(){B.x=B.z=B.vx=B.vz=B.vy=0;B.y=.5;P.forEach(p=>{p.x=p.hx*.6;p.z=p.hz*.5;p.vx=p.vz=0});G.fz=1.5}
function rs(){rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.setSize(innerWidth,innerHeight);if(cam){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}else{cam=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,300)}}
addEventListener('resize',()=>rd&&rs());
function shoot(p,tx,tz,pw,lift){const d=Math.hypot(tx-p.x,tz-p.z)||1;B.vx=(tx-p.x)/d*pw;B.vz=(tz-p.z)/d*pw;B.vy=lift;B.last=p;p.cd=.4}
function myKick(pass){if(!G||G.over||G.fz>0)return;const p=P[0];if(p.cd>0||Math.hypot(B.x-p.x,B.z-p.z)>2.6)return;
 if(pass){const m=P.filter(q=>q.t==0&&q!=p).sort((a,b)=>Math.hypot(a.x-B.x,a.z-B.z)-Math.hypot(b.x-B.x,b.z-B.z))[0];if(m)return shoot(p,m.x+m.vx*.5,m.z+m.vz*.5,14,2)}
 const mv=Math.hypot(p.vx,p.vz)>1;shoot(p,mv?p.x+p.vx:30,mv?p.z+p.vz:(R()-.5)*5,26,4+R()*2)}
function step(dt){
 const kd=(a,b)=>(K[a]?1:0)-(K[b]?1:0);let ix=kd('d','a')+kd('arrowright','arrowleft')+jx,iz=kd('w','s')+kd('arrowup','arrowdown')+jz;const il=Math.hypot(ix,iz);if(il>1){ix/=il;iz/=il}
 const near=[0,1].map(t=>P.filter(p=>p.t==t&&!p.me).sort((a,b)=>Math.hypot(a.x-B.x,a.z-B.z)-Math.hypot(b.x-B.x,b.z-B.z))[0]);
 for(const p of P){p.cd-=dt;let mx=0,mz=0,sp=6.5*(p.t?G.lv:.95);
  if(p.me){sp=(K.shift?9:6.5)*(cheat?1.6:1);mx=-Math.sin(ca)*iz+Math.cos(ca)*ix;mz=-Math.cos(ca)*iz-Math.sin(ca)*ix}
  else{const a=p.t?-1:1,gx=a*30;let tx,tz;
   if(near[p.t]==p){tx=B.x+B.vx*.2;tz=B.z+B.vz*.2;if(Math.hypot(B.x-p.x,B.z-p.z)<2.1&&p.cd<=0&&G.fz<=0)shoot(p,gx,(R()-.5)*7*(1.3-G.lv*.7),(18+G.lv*6)*(R()<.2?.6:1),R()*5)}
   else{tx=p.hx+B.x*.5;tz=p.hz+B.z*.4}
   const d=Math.hypot(tx-p.x,tz-p.z);if(d>.6){mx=(tx-p.x)/d;mz=(tz-p.z)/d}}
  if(G.fz>0){mx=mz=0}
  const k=Math.min(1,10*dt);p.vx+=(mx*sp-p.vx)*k;p.vz+=(mz*sp-p.vz)*k;p.x=Math.max(-31,Math.min(31,p.x+p.vx*dt));p.z=Math.max(-19,Math.min(19,p.z+p.vz*dt));
  const sd=Math.hypot(p.vx,p.vz);if(sd>.5)p.m.rotation.y=Math.atan2(p.vx,p.vz);p.ph+=sd*dt*1.8;p.m.position.set(p.x,0,p.z);p.m.L.rotation.x=Math.sin(p.ph)*.8;p.m.R.rotation.x=-Math.sin(p.ph)*.8;
  const dx=B.x-p.x,dz=B.z-p.z,d=Math.hypot(dx,dz);if(d<1.3&&B.y<1.6&&p.cd<=.25&&G.fz<=0){B.vx+=dx/d*2+p.vx*.35;B.vz+=dz/d*2+p.vz*.35;B.last=p;const s=Math.hypot(B.vx,B.vz);if(s>9&&p.cd<=0){B.vx*=9/s;B.vz*=9/s}}}
 if(G.fz>0){G.fz-=dt;ballM.position.set(B.x,B.y,B.z);return}
 B.vy-=22*dt;B.x+=B.vx*dt;B.y+=B.vy*dt;B.z+=B.vz*dt;
 if(B.y<.5){B.y=.5;B.vy=B.vy<-2?-B.vy*.5:0;const f=Math.pow(.45,dt);B.vx*=f;B.vz*=f}
 if(Math.abs(B.z)>19.5){B.z=Math.sign(B.z)*19.5;B.vz*=-.6}
 if(Math.abs(B.x)>30.5){if(Math.abs(B.z)<4.1&&B.y<2.4)return goal(B.x>0?0:1);B.x=Math.sign(B.x)*30.5;B.vx*=-.6}
 ballM.position.set(B.x,B.y,B.z);ballM.rotation.x+=B.vz*dt*2;ballM.rotation.z-=B.vx*dt*2;
 if(!G.gold)G.t-=dt;if(G.t<=0){if(G.sc[0]!=G.sc[1])fin();else G.gold=1}}
function goal(t){G.sc[t]++;G.fz=2.2;B.vx=B.vz=B.vy=0;hm('GOAL! '+(t?'Red':'Blue'));if(B.last&&B.last.me&&B.last.t==t){U[me].goals++;sv()}
 if(G.gold||G.t<=0)return fin();setTimeout(()=>{if(!G.over)kick0()},2000)}
function hm(t){hmsg=t;setTimeout(()=>hmsg='',1800)}
function fin(){if(G.over)return;G.over=1;const u=U[me],w=G.sc[0]-G.sc[1];if(w>0){u.wins++;u.coins+=60}else if(w<0){u.loss++;u.coins+=10}else u.coins+=25;u.coins+=10*G.sc[0];sv()}
function loop(){raf=requestAnimationFrame(loop);const dt=Math.min(clk.getDelta(),.05);if(!G.over)step(dt);
 const p=P[0];cam.position.set(p.x+Math.sin(ca)*Math.cos(cp)*cd,1+Math.sin(cp)*cd,p.z+Math.cos(ca)*Math.cos(cp)*cd);cam.lookAt(p.x,1,p.z);rd.render(sc,cam);
 const t=Math.max(0,Math.ceil(G.t));$('hud').innerHTML=G.over?`<div>${G.sc[0]>G.sc[1]?'🏆 VICTORY':G.sc[0]<G.sc[1]?'DEFEAT':'DRAW'} ${G.sc[0]}-${G.sc[1]}<br><button onclick=quit()>Back to menu</button></div>`:`🔵 ${G.sc[0]} - ${G.sc[1]} 🔴 · ${G.gold?'GOLDEN GOAL':Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}<div>${hmsg}</div>`}
function quit(){if(!G)return;cancelAnimationFrame(raf);$('game').hidden=1;if(!G.over){G.over=1;U[me].loss++;sv()}K={};jx=jz=0;$('app').hidden=0;tab('play')}
$('bq').onclick=quit;$('bs').onpointerdown=()=>myKick(0);$('bp').onpointerdown=()=>myKick(1);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();K[k=='shift'?'shift':k]=1;if(!$('game').hidden){if(k==' '){myKick(0);e.preventDefault()}if(k=='k')myKick(1);if(k=='escape')quit()}});addEventListener('keyup',e=>K[e.key.toLowerCase()]=0);
let dr=null;$('cv').onpointerdown=e=>dr=e.clientX+','+e.clientY;addEventListener('pointerup',()=>dr=null);
$('cv').onpointermove=e=>{if(!dr)return;const[a,b]=dr.split(',').map(Number);ca-=(e.clientX-a)*.008;cp=Math.max(.15,Math.min(1.2,cp+(e.clientY-b)*.004));dr=e.clientX+','+e.clientY};
$('cv').onwheel=e=>{cd=Math.max(8,Math.min(30,cd+e.deltaY*.02))};
const jy=$('joy');function jm(e){const r=jy.getBoundingClientRect(),dx=e.clientX-r.left-60,dy=e.clientY-r.top-60,l=Math.min(1,Math.hypot(dx,dy)/50),a=Math.atan2(dy,dx);jx=Math.cos(a)*l;jz=-Math.sin(a)*l;jy.firstChild.style.transform=`translate(${jx*40}px,${-jz*40}px)`}
jy.onpointerdown=e=>{jy.setPointerCapture(e.pointerId);jm(e)};jy.onpointermove=e=>{if(e.buttons||e.pressure)jm(e)};jy.onpointerup=()=>{jx=jz=0;jy.firstChild.style.transform=''};
