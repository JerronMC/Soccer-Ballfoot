/* chat.js: global chat (this device only), mentions, code blocks, headings, polls */
const fmt=s=>esc(s).replace(/```([\s\S]*?)```/g,(m,c)=>`<pre>${c}<button onclick="navigator.clipboard.writeText(this.parentNode.firstChild.textContent)">Copy</button></pre>`).replace(/^# (.*)$/gm,'<h3>$1</h3>').replace(/@(\w+)/g,'<span class=m>@$1</span>');
const key=b=>b.toLowerCase().split(' ')[0];
function mentions(m,from){const u=U[me],f=U[from]||{badges:[]},adm=f.badges.some(b=>b=='Owner'||b=='Admin'),r=[...m.matchAll(/@(\w+)/g)].map(x=>x[1].toLowerCase());return r.includes(me.toLowerCase())||(adm&&r.includes('everyone'))||r.some(x=>u.badges.map(key).includes(x))}
function chatR(force){const L=jg('sb_chat','[]');if(tn=='chat'&&$('cl')){$('cl').innerHTML=L.map((m,i)=>`<div><b>${bdg(U[m.u]||{})} ${esc(m.u)}</b>: ${m.poll?`📊 <b>${esc(m.poll.q)}</b><br>`+m.poll.o.map((o,j)=>`<button class=alt onclick=vote(${i},${j})>${esc(o)} (${Object.values(m.poll.v).filter(v=>v==j).length})</button>`).join(' '):fmt(m.m)}</div>`).join('');if(force)$('cl').scrollTop=1e9}
 L.filter(m=>m.t>seenC&&m.u!=me&&m.m&&mentions(m.m,m.u)).forEach(m=>toast(`${m.u} mentioned you`));seenC=Date.now()}
function say(){const t=$('ci').value.trim();if(!t)return;const L=jg('sb_chat','[]'),m={u:me,t:Date.now()};
 if(t.startsWith('/poll ')){if(!can('panel'))return toast('Owner/admin only');const p=t.slice(6).split('|');m.poll={q:p[0],o:p.slice(1,5),v:{}};if(m.poll.o.length<2)return toast('/poll Question|A|B')}else m.m=t;
 L.push(m);js('sb_chat',L.slice(-60));$('ci').value='';chatR(1)}
function vote(i,j){const L=jg('sb_chat','[]');L[i].poll.v[me]=j;js('sb_chat',L);chatR()}
