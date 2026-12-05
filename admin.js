/* admin.js: admin actions. Add a new action = one line in AC: [tab,label,fields,fn] */
const op=a=>a.map(x=>`<option value="${x[0]}">${x[1]}`).join('');
const FD={u:'<input name=u placeholder=User>',n:'<input name=n type=number value=0>',t:'<input name=t placeholder=Text>',d:`<select name=d>${op([['1','Sec'],['60','Min'],['3600','Hours'],['86400','Days'],['31536000','Years']])}</select>`,s:`<select name=s>${STATS.map(s=>`<option>${s}`).join('')}</select>`,b:`<select name=b>${Object.keys(BD).map(s=>`<option>${s}`).join('')}</select>`,p:'<select name=p><option>panel<option>cheat</select>',g:'<select name=g><option>coins<option>gems<option>wins</select>'};
const tg=n=>{if(!U[n])throw'No such user';if(U[n].badges.includes('Owner')&&!isOwner())throw'Cannot target Owner';return U[n]};
const AC=[
['Main','Ban (user, amount, unit)','u n d',v=>{tg(v.u).ban=Date.now()+v.n*v.d*1000;return v.u+' banned'}],
['Main','Unban','u',v=>{tg(v.u).ban=0;return'Unbanned'}],
['Main','Modify (add)','u s n',v=>{tg(v.u)[v.s]+=+v.n;return'Done'}],
['Main','Modify (set)','u s n',v=>{tg(v.u)[v.s]=+v.n;return'Done'}],
['Main','Give badge','u b',v=>{const u=tg(v.u);if(v.b=='Owner'&&!isOwner())throw'Owner only';if(!u.badges.includes(v.b))u.badges.push(v.b);return'Badge given'}],
['Main','Remove badge','u b',v=>{const u=tg(v.u);u.badges=u.badges.filter(b=>b!=v.b);return'Badge removed'}],
['Main','Grant access','u p',v=>{if(!isOwner())throw'Owner only';const u=tg(v.u);if(!u.perm.includes(v.p))u.perm.push(v.p);return'Granted'}],
['Main','Revoke access','u p',v=>{if(!isOwner())throw'Owner only';const u=tg(v.u);u.perm=u.perm.filter(p=>p!=v.p);return'Revoked'}],
['Main','Announce','t',v=>{js('sb_ann',{m:me+': '+v.t,t:Date.now()});return'Sent'}],
['Main','Reset password','u t',v=>{tg(v.u).pw=hp(v.t);return'Password reset'}],
['Main','Give item (id e.g. k_gold)','u t',v=>{const u=tg(v.u);if(!IT.some(i=>i[0]==v.t))throw'Ids: '+IT.map(i=>i[0]);u.items.push(v.t);return'Given'}],
['Main','Delete account','u',v=>{tg(v.u);delete U[v.u];return'Deleted'}],
['Main','Clear chat','',v=>{js('sb_chat',[]);return'Cleared'}],
['Eco','Create code (code, gives, amount, max uses, expires hrs; 0=never)','t g n n n',v=>'Created'],
['Eco','Delete code','t',v=>{const C=jg('sb_codes','{}');delete C[v.t.toUpperCase()];js('sb_codes',C);return'Deleted'}],
['Eco','Give everyone','g n',v=>{Object.values(U).forEach(u=>u[v.g]+=+v.n);return'Given to all'}],
['Eco','Economy reset','',v=>{if(!isOwner())throw'Owner only';Object.values(U).forEach(u=>{u.coins=200;u.gems=5;u.items=['k_blue','b_white'];u.kit='k_blue';u.ball='b_white'});return'Economy reset'}]];
function runA(i){if(!can('panel'))return;const a=AC[i],v={},f=[...document.querySelectorAll(`#a${i} [name]`)];f.forEach(e=>{if(v[e.name]===undefined)v[e.name]=e.value});
 if(a[1].startsWith('Create code')){const ns=f.filter(e=>e.name=='n'),C=jg('sb_codes','{}');if(!v.t)return toast('Enter a code');C[v.t.toUpperCase()]={g:v.g,n:+ns[0].value,max:+ns[1].value,used:[],exp:+ns[2].value?Date.now()+ns[2].value*3600000:0};js('sb_codes',C);return toast('Code created')}
 try{toast(a[3](v));sv()}catch(e){toast('⚠️ '+e)}}
