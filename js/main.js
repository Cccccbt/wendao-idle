/* ===================== 启动与主循环 ===================== */
recalc();checkSpells();syncPlots();
if(!S.orders.length)genOrders();
while(S.sect.q.length<3)S.sect.q.push(genQuest());
let achT=0;
function sideTick(){achT+=.1;if(achT>3){achT=0;checkAch()}
if(S.sect.missionPay&&S.time>=S.sect.mission){S.sect.missionPay=0;const c=80+S.bt*40;addContrib(c);add('yd'+Math.min(4,S.bt+1),2);log(`带队任务归来：贡献 +${c}，妖丹 ×2`,'good')}
if(S.time%30<.11)checkDao();
}
if(!S.root.length){applyRoot(rollFull());save();rootModal(true)}
else{const away=(Date.now()-S.last)/1000;if(away>10&&!S.dead)offline(away,away>60)}
let lastT=performance.now(),saveT=0;
setInterval(()=>{
const now=performance.now(),dt=(now-lastT)/1000;lastT=now;
if(!S.dead){if(dt>5)offline(dt,dt>60);else{for(let i=0;i<TSPD&&!S.dead;i++){tick(dt);sideTick();goalTick()}}}
if(S.dead&&!render.deadShown){render.deadShown=1;force=true;dirty=true}
if(!S.dead)render.deadShown=0;
lastTickAt=performance.now();
if(dirty)render();fast();
saveT+=dt;if(saveT>5){saveT=0;save()}
},100);
addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
render();fast();
