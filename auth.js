/* auth.js: login, signup, ban screen */
function auth(m='in'){$('auth').hidden=0;$('auth').innerHTML=`<div class=card><h1>⚽ Soccer Ballfoot</h1><div class=row><button class=alt onclick="auth('in')">Log in</button><button class=alt onclick="auth('up')">Sign up</button></div><input id=un placeholder=Username maxlength=16 autocomplete=username><input id=pw type=password placeholder=Password autocomplete=current-password>${m=='up'?'<label class=dim>Birthday<input id=bd type=date></label>':''}<button onclick="${m=='up'?'signup()':'login()'}">${m=='up'?'Create account':'Enter'}</button><p id=er class=dim></p></div>`}
const er=t=>$('er').textContent=t,hp=s=>btoa(unescape(encodeURIComponent(s)));
function signup(){const n=$('un').value.trim(),p=$('pw').value,b=$('bd').value;
 if(!/^\w{3,16}$/.test(n))return er('Username: 3-16 letters/numbers/_');if(p.length<4)return er('Password min 4 chars');if(!b)return er('Pick your birthday');
 if(Object.keys(U).some(k=>k.toLowerCase()==n.toLowerCase()))return er('Name taken');
 const age=Math.floor((Date.now()-new Date(b))/31557600000);if(age<8||age>100)return er('Invalid age (min 8)');
 const c=Object.keys(U).length,bd=[];if(c<3)bd.push('OG');if(c<10)bd.push('Tester');
 U[n]={pw:hp(p),bday:b,age,dn:n,bio:'',tt:'',coins:200,gems:5,wins:0,loss:0,goals:0,badges:bd,perm:[],items:['k_blue','b_white'],kit:'k_blue',ball:'b_white',friends:[],ban:0};
 if(n=='Jerron'){Object.assign(U[n],{badges:['Owner','Developer'],perm:['panel','cheat'],coins:99999,gems:999})}sv();enter(n)}
function login(){const n=Object.keys(U).find(k=>k.toLowerCase()==$('un').value.trim().toLowerCase());if(!n||U[n].pw!=hp($('pw').value))return er('Wrong username or password');enter(n)}
function enter(n){me=n;localStorage.sb_me=n;$('auth').hidden=1;if(!chkBan()){$('app').hidden=0;nav();tab('play')}}
function out(){me='';localStorage.sb_me='';$('app').hidden=1;$('ban').hidden=1;auth()}
function chkBan(){const u=U[me];if(u&&u.ban>Date.now()){$('app').hidden=1;$('game').hidden=1;$('ban').hidden=0;const s=Math.ceil((u.ban-Date.now())/1000);$('ban').innerHTML=`<div class=card><h2>🚫 You are banned</h2><p>Time left: ${s>3e9?'permanent':s>86400?Math.ceil(s/86400)+' days':s>3600?Math.ceil(s/3600)+' hours':s+' sec'}</p><button class=x onclick=out()>Log out</button></div>`;return 1}$('ban').hidden=1;return 0}
