/* main.js: background timers (ban check, announcements, chat, leaderboard refresh) and boot */
setInterval(()=>{if(!me||!U[me])return;U=jg('sb_u','{}');if(!U[me])return out();if(chkBan())return;const a=jg('sb_ann','null');if(a&&a.t>seenA){seenA=a.t;$('ann').hidden=0;$('ann').textContent=a.m;setTimeout(()=>$('ann').hidden=1,7000)}chatR()},1500);
setInterval(()=>{if(me&&U[me]&&tn=='rank'&&!$('app').hidden)tab('rank')},5000);
if(me&&U[me])enter(me);else auth();
