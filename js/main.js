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
/* 更新后第一次进来：弹出这期间的更新内容 */
(function(){const lv=S.meta.lastVer||((S.meta.lives>1||L('cult')>1)?'0.46.1':null);S.meta.lastVer=VERSION;if(!lv||lv===VERSION||!S.root.length)return;const list=[];for(const c of CHANGELOG){if(c[0]===lv)break;list.push(c)}if(!list.length)return;
const show=(n=0)=>{if(!$('#modal').hidden&&n<40){setTimeout(()=>show(n+1),500);return}modal(`<h3>本次更新 · v${VERSION}</h3><p class="tool">上次玩的是 v${lv}，之后有这些变化（旧存档可以直接继续）：</p><div class="wnew">${list.slice(0,8).map(c=>`<h4>v${c[0]} <span class="tool">${c[1]}</span></h4><ul class="tl">${c[2].map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}</div>${list.length>8?`<p class="tool">更早的 ${list.length-8} 个版本在玉简里查看。</p>`:''}`)};setTimeout(show,800)})();
/* v0.90 突破与劫：老存档读档时说明一次（品阶补记、旧品阶加成作废、道心补偿） */
(function(){const M=S.jieMig;if(!M||M.shown||!M.bt)return;M.shown=1;const show=(n=0)=>{if(!$('#modal').hidden&&n<80){setTimeout(()=>show(n+1),500);return}modal(`<h3>突破与劫</h3><p>五次突破现在都要渡劫（筑基、金丹为小劫，化神圆满后还有圆满劫，渡过才能轮回）。渡劫前可选三档，品阶只看渡过的那一档，根基评分取消。</p><p>你已突破的 ${M.bt>=4?4:M.bt} 个境界按第一档补记品阶：${[0,1,2,3].filter(i=>jieT(i)!=null).map(i=>JIE[i].names[jieT(i)]).join('、')}。原来按根基分得的品阶加成作废。</p>${M.c?`<p>作为补偿，按原来的品阶一次性发给你 <b>${M.c} 道心</b>：${M.rows.filter(r=>r[1]).map(r=>`${r[0]} ${r[1]}`).join('、')}。</p>`:'<p>原来的品阶都是最低一级，没有道心补偿。</p>'}<p class="tool">修为获取从这一版起在筑基、金丹、元婴、化神分别除以 ${CULTK.slice(1).join('、')}，已有修为不扣。</p>`)};setTimeout(show,1200)})();
/* v0.95 轮回：退还作废的道心天赋，说明一次 */
(function(){const M=S.meta.lhMig;if(!M||M.shown)return;M.shown=1;const show=(n=0)=>{if(!$('#modal').hidden&&n<80){setTimeout(()=>show(n+1),500);return}modal(`<h3>轮回改动</h3><p>前世传承改为只影响下一世的培养进度，不再改变测灵结果。「灵根改良」「定向灵根」作废，已买的按原价退还 <b>${M.c} 道心</b>：${M.rows.map(r=>`${r[0]} ${r[1]}`).join('、')}。</p><p>新的前世传承（灵根传承、根骨传承、体质传承）在轮回页购买，轮回时三选一。功法现在全部跨世保留。</p>`)};setTimeout(show,1800)})();
/* v0.89 功法改造：老存档读档时说明一次 */
(function(){if(S.meta.gfNote||!S.root.length||!S.gf.length)return;S.meta.gfNote=1;const show=(n=0)=>{if(!$('#modal').hidden&&n<80){setTimeout(()=>show(n+1),500);return}modal('<h3>功法改造</h3><p>功法不再需要运转，学会即永久生效。熟练会随斩妖、修炼、技艺自动增长，同类加成有上限，详见「功法」页。魔修的吞噬与吸血现在是入魔后自带的。</p>')};setTimeout(show,1500)})();
/* 悬停说明：替换浏览器自带的 title 提示，用游戏自己的样式显示 */
(function(){const tip=document.createElement('div');tip.id='tip';tip.hidden=true;document.body.appendChild(tip);let cur=null,lp=null;
const mxy={x:0,y:0};document.addEventListener('mousemove',e=>{mxy.x=e.clientX;mxy.y=e.clientY},{passive:true});
const take=el=>{if(el.hasAttribute&&el.hasAttribute('title')){el.dataset.tip=el.getAttribute('title');el.removeAttribute('title')}const t=el.querySelector&&el.querySelector(':scope>title');if(t){el.dataset.tip=t.textContent;t.remove()}return el.dataset&&el.dataset.tip};
const find=n=>{for(let el=n;el&&el!==document.body;el=el.parentNode){if(!el.dataset&&!(el instanceof SVGElement))continue;if((el.dataset&&(el.dataset.tip||el.dataset.tipk))||(el.hasAttribute&&el.hasAttribute('title'))||(el.querySelector&&el.querySelector(':scope>title')))return el}return null};
const show=(el,quiet)=>{const rk=el.dataset&&el.dataset.tipk;const s=rk?tipOf(rk):take(el);if(!s){hide();return}cur=el;if(rk)tip.innerHTML=s;else tip.textContent=s;tip.classList.toggle('rich',!!rk);tip.hidden=false;const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,vw=innerWidth;let x=r.left+r.width/2-w/2,y=r.bottom+8;x=Math.max(6,Math.min(vw-w-6,x));if(y+h>innerHeight-6)y=r.top-h-8;tip.style.left=x+'px';tip.style.top=Math.max(6,y)+'px';tip.classList.remove('on');if(!quiet){void tip.offsetWidth;tip.classList.add('on')}};
const hide=()=>{if(window.__dbg)console.log('HIDE',new Error().stack.split('\n').slice(1,4).join('<'));cur=null;tip.hidden=true};
document.addEventListener('mouseover',e=>{const el=find(e.target);if(el===cur)return;if(el&&cur&&!cur.isConnected&&el.dataset.tipk&&el.dataset.tipk===cur.dataset.tipk){show(el,true);return}if(window.__dbg&&!el)console.log('HIDE tgt '+e.target.outerHTML.slice(0,120));el?show(el):hide()});
document.addEventListener('focusin',e=>{const el=find(e.target);el?show(el):hide()});
['scroll','mousedown','keydown'].forEach(k=>addEventListener(k,hide,true));
document.addEventListener('touchstart',e=>{clearTimeout(lp);const el=find(e.target);if(el)lp=setTimeout(()=>{show(el);setTimeout(()=>{if(cur===el)hide()},2500)},450)},{passive:true});
['touchend','touchmove'].forEach(k=>document.addEventListener(k,()=>clearTimeout(lp),{passive:true}));
setInterval(()=>{if(cur&&!cur.isConnected){const e=document.elementFromPoint(mxy.x,mxy.y),el=e&&find(e);el?show(el,true):hide()}},120)})();

{const v=document.getElementById('ver');if(v)v.textContent='v'+VERSION+(TESTMODE?' · 测试':'')}

/* 场景：收起状态、减少动画、滚动时缩小 */
document.body.classList.toggle('stcol',!!S.meta.stc);document.body.classList.toggle('rm',!!S.meta.rm);
{let mini=false;addEventListener('scroll',()=>{const m=mini?scrollY>40:scrollY>260;if(m!==mini){mini=m;document.body.classList.toggle('stmini',m)}},{passive:true})}

/* v0.91 老存档读档送的令符：说明一次 */
(function(){const G=S.lfGift;if(!G||G.shown)return;G.shown=1;const show=(n=0)=>{if(!$('#modal').hidden&&n<80){setTimeout(()=>show(n+1),500);return}modal(`<h3>秘境令符</h3><p>从这一版起，进一趟秘境（打到宝箱为止）要耗一张同阶的秘境令符，没有令符进不去；令符在制符页制作，配方要用到斩妖、采集、布阵和制符，可以交给傀儡或弟子代工，不能买卖。</p><p>作为补偿，已按你当前的境界送了你 <b>${G.n} 张${ITEMS[G.k].n}</b>。秘境宝箱里的灵石和普通掉落也相应提高了，算上做令符的时间，刷秘境的收益是同阶野外的两倍半左右。</p>`)};setTimeout(show,1200)})();
