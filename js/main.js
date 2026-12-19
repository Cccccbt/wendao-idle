/* ===================== 启动与主循环 ===================== */
recalc();checkSpells();syncPlots();
if(!S.orders.length)genOrders();
while(S.sect.q.length<3)S.sect.q.push(genQuest());
let achT=0;
let ledT=0;
function sideTick(){achT+=.1;if(achT>3){achT=0;checkAch()}ledT+=.1;if(ledT>=20){ledT=0;ledSnap();evTick()}
if(S.sect.missionPay&&S.time>=S.sect.mission){S.sect.missionPay=0;const c=80+S.bt*40;addContrib(c);add('yd'+Math.min(4,S.bt+1),2);log(`带队任务归来：贡献 +${c}，妖丹 ×2`,'good')}
if(S.time%30<.11)checkDao();
}
if(!S.root.length){applyRoot(rollFull());save();rootModal(true)}
else{const away=(Date.now()-S.last)/1000;if(away>10&&!S.dead)offline(away,away>60)}
/* 按住鼠标或手指时先不重绘，免得按钮在按下和松开之间被换掉、点击丢失 */
let PDOWN=false;document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#view,#modal'))PDOWN=true},true);
['pointerup','pointercancel'].forEach(k=>document.addEventListener(k,()=>setTimeout(()=>PDOWN=false,0),true));
let lastT=performance.now(),saveT=0;
setInterval(()=>{
const now=performance.now(),dt=(now-lastT)/1000;lastT=now;
if(TRB&&dt<=5)tribTick(dt*Math.min(TSPD,10));if(!S.dead){if(dt>5)offline(dt,dt>60);else{for(let i=0;i<TSPD&&!S.dead;i++){tick(dt);sideTick();goalTick()}}}
if(S.dead&&!render.deadShown){render.deadShown=1;force=true;dirty=true}
if(!S.dead)render.deadShown=0;
lastTickAt=performance.now();
const ae=document.activeElement,typing=ae&&(ae.tagName==='TEXTAREA'||ae.tagName==='INPUT'&&/^(text|number|search)$/.test(ae.type))&&ae.closest&&ae.closest('#view');if(dirty&&!PDOWN&&!typing)render();fast();tribDraw();
saveT+=dt;if(saveT>5){saveT=0;save()}
},100);
addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
ledSnap();render();fast();
/* 悬停说明：替换浏览器自带的 title 提示，用游戏自己的样式显示 */
(function(){const tip=document.createElement('div');tip.id='tip';tip.hidden=true;document.body.appendChild(tip);let cur=null,lp=null;
const take=el=>{if(el.hasAttribute&&el.hasAttribute('title')){el.dataset.tip=el.getAttribute('title');el.removeAttribute('title')}const t=el.querySelector&&el.querySelector(':scope>title');if(t){el.dataset.tip=t.textContent;t.remove()}return el.dataset&&el.dataset.tip};
const find=n=>{for(let el=n;el&&el!==document.body;el=el.parentNode){if(!el.dataset&&!(el instanceof SVGElement))continue;if((el.dataset&&el.dataset.tip)||(el.hasAttribute&&el.hasAttribute('title'))||(el.querySelector&&el.querySelector(':scope>title')))return el}return null};
const show=el=>{const s=take(el);if(!s){hide();return}cur=el;tip.textContent=s;tip.hidden=false;const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,vw=innerWidth;let x=r.left+r.width/2-w/2,y=r.bottom+8;x=Math.max(6,Math.min(vw-w-6,x));if(y+h>innerHeight-6)y=r.top-h-8;tip.style.left=x+'px';tip.style.top=Math.max(6,y)+'px';tip.classList.remove('on');void tip.offsetWidth;tip.classList.add('on')};
const hide=()=>{cur=null;tip.hidden=true};
document.addEventListener('mouseover',e=>{const el=find(e.target);if(el===cur)return;el?show(el):hide()});
document.addEventListener('focusin',e=>{const el=find(e.target);el?show(el):hide()});
['scroll','mousedown','keydown'].forEach(k=>addEventListener(k,hide,true));
document.addEventListener('touchstart',e=>{clearTimeout(lp);const el=find(e.target);if(el)lp=setTimeout(()=>{show(el);setTimeout(()=>{if(cur===el)hide()},2500)},450)},{passive:true});
['touchend','touchmove'].forEach(k=>document.addEventListener(k,()=>clearTimeout(lp),{passive:true}));
setInterval(()=>{if(cur&&!cur.isConnected)hide()},250)})();

{const v=document.getElementById('ver');if(v)v.textContent='v'+VERSION+(TESTMODE?' · 测试':'')}

/* 场景：收起状态、减少动画、滚动时缩小 */
document.body.classList.toggle('stcol',!!S.meta.stc);document.body.classList.toggle('rm',!!S.meta.rm);
{let mini=false;addEventListener('scroll',()=>{const m=mini?scrollY>40:scrollY>260;if(m!==mini){mini=m;document.body.classList.toggle('stmini',m)}},{passive:true})}
