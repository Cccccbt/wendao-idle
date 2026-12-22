/* ===================== 启动与主循环 ===================== */
/* 读档失败（见 save.js）：只弹保护窗口，不再往下启动，免得用空白新档覆盖原存档 */
if(LOADFAIL){failUI();throw new Error('存档保护：读档失败，已停止启动')}
recalc();checkSpells();syncPlots();
if(!S.orders.length)genOrders();
while(S.sect.q.length<3)S.sect.q.push(genQuest());
let achT=0;
let ledT=0;
function sideTick(){achT+=.1;if(achT>3){achT=0;checkAch();smpTick()}ledT+=.1;if(ledT>=20){ledT=0;ledSnap();evTick()}
if(S.sect.missionPay&&S.time>=S.sect.mission){S.sect.missionPay=0;const c=80+S.bt*40;addContrib(c);add('yd'+Math.min(4,S.bt+1),2);log(`带队办差归来：贡献 +${c}，妖丹 ×2`,'good')}
if(S.time%30<.11)checkDao();
}
const NEWSAVE=!S.root.length;
if(NEWSAVE)applyRoot(rollFull());
else{const away=(Date.now()-S.last)/1000;if(away>10&&!S.dead)offline(away,away>60)}
/* 测灵、验骨仪式：对应位没置上就重新弹出（刷新或关页不会丢）；老档只有刚开局时才补，免得误改已成型的灵根 */
{const fresh=NEWSAVE||(S.bt===0&&S.time<3600&&!S.dead);if(!(S.tested&1)){if(fresh)rootModal(true)}else if(!(S.tested&2)&&fresh)bodyModal()}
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
/* 更新后第一次进来：老存档弹「变更说明」（只列和这份存档有关的条目，见 save.js），没有的话弹这期间的更新日志 */
(function(){const lv=S.meta.lastVer||((S.meta.lives>1||L('cult')>1)?'0.46.1':null);S.meta.lastVer=VERSION;{const N=S.meta.migNote;if(N&&!N.shown&&S.root.length){N.shown=1;const show=(n=0)=>{if(!$('#modal').hidden&&n<80){setTimeout(()=>show(n+1),500);return}modal(noteHtml(N))};setTimeout(show,800);return}}if(!lv||lv===VERSION||!S.root.length)return;const list=[];for(const c of CHANGELOG){if(c[0]===lv)break;list.push(c)}if(!list.length)return;
const show=(n=0)=>{if(!$('#modal').hidden&&n<40){setTimeout(()=>show(n+1),500);return}modal(`<h3>本次更新 · v${VERSION}</h3><p class="tool">上次玩的是 v${lv}，之后有这些变化（旧存档可以直接继续）：</p><div class="wnew">${list.slice(0,8).map(c=>`<h4>v${c[0]} <span class="tool">${c[1]}</span></h4><ul class="tl">${c[2].map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}</div>${list.length>8?`<p class="tool">更早的 ${list.length-8} 个版本在玉简里查看。</p>`:''}`)};setTimeout(show,800)})();
/* 悬停说明：替换浏览器自带的 title 提示，用游戏自己的样式显示 */
(function(){const tip=document.createElement('div');tip.id='tip';tip.hidden=true;document.body.appendChild(tip);let cur=null,lp=null,last='';
const mxy={x:0,y:0};document.addEventListener('mousemove',e=>{mxy.x=e.clientX;mxy.y=e.clientY},{passive:true});
const take=el=>{if(el.hasAttribute&&el.hasAttribute('title')){el.dataset.tip=el.getAttribute('title');el.removeAttribute('title')}const t=el.querySelector&&el.querySelector(':scope>title');if(t){el.dataset.tip=t.textContent;t.remove()}return el.dataset&&el.dataset.tip};
const find=n=>{for(let el=n;el&&el!==document.body;el=el.parentNode){if(!el.dataset&&!(el instanceof SVGElement))continue;if((el.dataset&&(el.dataset.tip||el.dataset.tipk))||(el.hasAttribute&&el.hasAttribute('title'))||(el.querySelector&&el.querySelector(':scope>title')))return el}return null};
const show=(el,quiet)=>{const rk=el.dataset&&el.dataset.tipk;const s=rk?tipOf(rk):take(el);if(!s){hide();return}cur=el;last=s;if(rk){tip.innerHTML=s;tip.__h=s}else tip.textContent=s;tip.classList.toggle('rich',!!rk);tip.classList.remove('tall');tip.hidden=false;if(tip.offsetHeight>innerHeight-12)tip.classList.add('tall');if(rk&&typeof maiMiniLines==='function')maiMiniLines(tip);const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,vw=innerWidth;let x=r.left+r.width/2-w/2,y=r.bottom+8;x=Math.max(6,Math.min(vw-w-6,x));if(y+h>innerHeight-6)y=r.top-h-8;tip.style.left=x+'px';tip.style.top=Math.max(6,y)+'px';tip.classList.remove('on');if(!quiet){void tip.offsetWidth;tip.classList.add('on')}};
/* 页面刷新后：浮层里的数字跟着变，内容没变就不动，不重放出现动画 */
window.tipSync=()=>{if(!cur||!cur.isConnected||tip.hidden)return;const rk=cur.dataset&&cur.dataset.tipk,s=rk?tipOf(rk):take(cur);if(!s){hide();return}if(s===last)return;if(tip.classList.contains('rich')!==!!rk){show(cur,true);return}last=s;if(rk){setH(tip,s);if(typeof maiMiniLines==='function')maiMiniLines(tip)}else tip.textContent=s};
const hide=()=>{cur=null;tip.hidden=true};
document.addEventListener('mouseover',e=>{const el=find(e.target);if(el===cur)return;if(el&&cur&&!cur.isConnected&&el.dataset.tipk&&el.dataset.tipk===cur.dataset.tipk){show(el,true);return}if(el&&cur&&!cur.isConnected&&take(el)===cur.dataset.tip){cur=el;return}el?show(el):hide()});
document.addEventListener('focusin',e=>{const el=find(e.target);el?show(el):hide()});
['scroll','mousedown','keydown'].forEach(k=>addEventListener(k,hide,true));
/* 长按期间页面可能已重画，原来的元素不在了：记下手指位置，按位置重新找 */
let lh=0;document.addEventListener('touchstart',e=>{clearTimeout(lp);const t=e.touches&&e.touches[0];if(t){mxy.x=t.clientX;mxy.y=t.clientY}if(find(e.target))lp=setTimeout(()=>{let el=find(e.target);if(el&&!el.isConnected){const n=document.elementFromPoint(mxy.x,mxy.y);el=n&&find(n)}if(!el)return;show(el);clearTimeout(lh);lh=setTimeout(hide,2500)},450)},{passive:true});
['touchend','touchmove'].forEach(k=>document.addEventListener(k,()=>clearTimeout(lp),{passive:true}));
setInterval(()=>{if(cur&&!cur.isConnected){const e=document.elementFromPoint(mxy.x,mxy.y),el=e&&find(e);el?show(el,true):hide()}},120)})();

{const v=document.getElementById('ver');if(v)v.textContent='v'+VERSION+(TESTMODE?' · 测试':'')}

/* 场景：收起状态、减少动画、滚动时缩小 */
document.body.classList.toggle('stcol',!!S.meta.stc);document.body.classList.toggle('rm',!!S.meta.rm);
{let mini=false;const mq=matchMedia('(max-width:760px)');const chk=()=>{const m=mq.matches&&(mini?scrollY>40:scrollY>260);if(m!==mini){mini=m;document.body.classList.toggle('stmini',m)}};addEventListener('scroll',chk,{passive:true});mq.addEventListener('change',chk)}

