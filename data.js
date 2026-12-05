/* Soccer Ballfoot - data.js: helpers, state, badges, shop items (localStorage, no server) */
const $=i=>document.getElementById(i),jg=(k,d)=>JSON.parse(localStorage[k]||d),js=(k,v)=>localStorage[k]=JSON.stringify(v);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let U=jg('sb_u','{}'),me=localStorage.sb_me||'',tn='play',seenA=Date.now(),seenC=Date.now();
const sv=()=>js('sb_u',U),BD={Verified:'✔️',Developer:'💻',Owner:'👑',Admin:'🛡️','Content Creator':'🎬',Tester:'🧪',OG:'🏆'},STATS=['coins','gems','wins','loss','goals'];
const IT=[['k_blue','Kit','Blue Classic','#2a6bff',0,'coins'],['k_green','Kit','Emerald','#18c964',150,'coins'],['k_pink','Kit','Neon Pink','#ff3ea5',300,'coins'],['k_gold','Kit','Gold Elite','#ffc400',20,'gems'],['b_white','Ball','Classic','#ffffff',0,'coins'],['b_orange','Ball','Fire','#ff7a1a',120,'coins'],['b_cyan','Ball','Ice','#3ee8ff',15,'gems']];
const col=id=>(IT.find(i=>i[0]==id)||IT[0])[3];
const toast=t=>{const d=document.createElement('div');d.textContent=t;$('toast').append(d);setTimeout(()=>d.remove(),4000)};
const bdg=u=>(u.badges||[]).map(b=>BD[b]).join('');
const can=p=>(U[me].perm||[]).includes(p),isOwner=()=>me=='Jerron';
