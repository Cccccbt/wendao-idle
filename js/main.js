/* ===================== 启动与主循环 ===================== */
/* 读档失败（见 save.js）：只弹保护窗口，不再往下启动，免得用空白新档覆盖原存档 */
if(LOADFAIL){failUI();throw new Error('存档保护：读档失败，已停止启动')}
GOTM=!S.root.length;/* 新开局自带的不算新得 */recalc();checkSpells();hbUp();tjUp();wlUp();aoUp();syncPlots();
while(S.sect.q.length<3)S.sect.q.push(genQuest());
let achT=0;
let ledT=0;
function sideTick(){achT+=.1;if(achT>3){achT=0;checkAch();smpTick()}ledT+=.1;if(ledT>=20){ledT=0;ledSnap()}
if(S.sect.missionPay&&S.time>=S.sect.mission){S.sect.missionPay=0;const c=80+S.bt*40;addContrib(c);add('yd'+Math.min(4,S.bt+1),2);log(`带队办差归来：贡献 +${c}，妖丹 ×2`,'good')}
if(S.time%30<.11)checkDao();
}
const NEWSAVE=!S.root.length;
if(NEWSAVE){applyRoot(rollFull());GOTM=false}
else{const away=(Date.now()-S.last)/1000;if(away>10&&!S.dead)offline(away,away>60);if(!document.hidden)awayShow();if(!S.dead)tsBackfill()}
/* 测灵、验骨仪式：对应位没置上就重新弹出（刷新或关页不会丢）；老档只有刚开局时才补，免得误改已成型的灵根 */
{const fresh=NEWSAVE||(S.bt===0&&S.time<3600&&!S.dead);if(!(S.tested&1)){if(fresh)rootModal(true)}else if(!(S.tested&2)&&fresh)bodyModal()}
/* 按住鼠标或手指时先不重绘，免得按钮在按下和松开之间被换掉、点击丢失 */
let PDOWN=false;document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#view,#modal'))PDOWN=true},true);
['pointerup','pointercancel'].forEach(k=>document.addEventListener(k,()=>setTimeout(()=>PDOWN=false,0),true));
let lastT=performance.now(),lastW=Date.now(),saveT=0;
setInterval(()=>{
const now=performance.now(),wall=Date.now();
if(typeof SETTLE!=='undefined'&&SETTLE){lastT=now;lastW=wall;return}/* 测试模式正在结算队列，钟停着 */
let dt=(now-lastT)/1000;const dw=(wall-lastW)/1000;lastT=now;lastW=wall;
/* 有的系统上电脑睡眠时 performance.now 不走，按钟表时间补上 */
if(dw-dt>5)dt=dw;
if(document.hidden&&!S.away)S.away=awayNew();
if(TRB&&dt<=5)tribTick(dt*Math.min(TSPD,10));if(!S.dead){if(dt>5)offline(dt,dt>60);else{/* 页面切到后台时浏览器约一秒才叫一次，战斗要拆回 0.1 秒一步，不然出手变慢 */const n=S.act&&S.act.sk==='combat'?Math.max(1,Math.round(dt/.1)):1;for(let i=0;i<TSPD*n&&!S.dead;i++){tick(dt/n);sideTick();goalTick()}if(S.away)S.away.sec+=dt*TSPD}}
if(S.away&&!document.hidden)awayShow();
if(S.dead&&!render.deadShown){render.deadShown=1;force=true;dirty=true}
if(!S.dead)render.deadShown=0;
lastTickAt=performance.now();
const ae=document.activeElement,typing=ae&&(ae.tagName==='TEXTAREA'||ae.tagName==='INPUT'&&/^(text|number|search)$/.test(ae.type))&&ae.closest&&ae.closest('#view');if(dirty&&!PDOWN&&!typing)render();fast();tribDraw();
saveT+=dt;if(saveT>5){saveT=0;save()}
},100);
addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!S.away)S.away=awayNew();save()}});
ledSnap();render();fast();
/* 更新后第一次进来：老存档弹「变更说明」（只列和这份存档有关的条目，见 save.js），没有的话弹这期间的更新日志 */
(function(){const lv=S.meta.lastVer||((S.meta.lives>1||L('cult')>1)?'0.46.1':null);S.meta.lastVer=VERSION;{const N=S.meta.migNote;if(N&&!N.shown&&S.root.length){N.shown=1;const show=(n=0)=>{if(!$('#modal').hidden&&n<80){setTimeout(()=>show(n+1),500);return}modal(noteHtml(N))};setTimeout(show,800);return}}if(!lv||lv===VERSION||!S.root.length)return;const list=[];for(const c of CHANGELOG){if(c[0]===lv)break;list.push(c)}if(!list.length)return;
const show=(n=0)=>{if(!$('#modal').hidden&&n<40){setTimeout(()=>show(n+1),500);return}modal(`<h3>本次更新 · v${VERSION}</h3><p class="tool">上次玩的是 v${lv}，之后有这些变化（旧存档可以直接继续）：</p><div class="wnew">${list.slice(0,8).map(c=>`<h4>v${c[0]} <span class="tool">${c[1]}</span></h4><ul class="tl">${c[2].map(x=>`<li>${x}</li>`).join('')}</ul>`).join('')}</div>${list.length>8?`<p class="tool">更早的 ${list.length-8} 个版本在玉简里查看。</p>`:''}`)};setTimeout(show,800)})();
/* 悬停说明：替换浏览器自带的 title 提示，用游戏自己的样式显示 */
(function(){const tip=document.createElement('div');tip.id='tip';tip.hidden=true;document.body.appendChild(tip);let cur=null,lp=null,last='';
const mxy={x:0,y:0};document.addEventListener('mousemove',e=>{mxy.x=e.clientX;mxy.y=e.clientY},{passive:true});
const take=el=>{if(el.hasAttribute&&el.hasAttribute('title')){el.dataset.tip=el.getAttribute('title');el.removeAttribute('title')}const t=el.querySelector&&el.querySelector(':scope>title');if(t){el.dataset.tip=t.textContent;t.remove()}return el.dataset&&el.dataset.tip};
const find=n=>{for(let el=n;el&&el!==document.body;el=el.parentNode){if(!el.dataset&&!(el instanceof SVGElement))continue;if((el.dataset&&(el.dataset.tip||el.dataset.tipk))||(el.hasAttribute&&el.hasAttribute('title'))||(el.querySelector&&el.querySelector(':scope>title')))return el}return null};
/* 摆放：在目标四周挑挡住控件最少的一边，紧挨着目标（C 不要停到右下角）；手机长按停在手指对面那一头 */
const CTRL='button,a[href],input,select,textarea,summary,[data-tip],[data-tipk]';
const hit=(a,b)=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;
const box=(x,y,w,h)=>({left:x,top:y,right:x+w,bottom:y+h});
let touchY=null;
/* 目标四周八个位置，数一数各挡住多少控件，挑最少的 */
const nearPos=(el,w,h)=>{const r=el.getBoundingClientRect(),vw=innerWidth,vh=innerHeight,cx=v=>clamp(v,6,Math.max(6,vw-w-6)),cy=v=>clamp(v,6,Math.max(6,vh-h-6)),mx=r.left+r.width/2-w/2,my=r.top+r.height/2-h/2;
 const P=[[cx(mx),r.bottom+8],[cx(mx),r.top-h-8],[r.right+8,cy(my)],[r.left-w-8,cy(my)],[cx(r.left),r.bottom+8],[cx(r.right-w),r.bottom+8],[cx(r.left),r.top-h-8],[cx(r.right-w),r.top-h-8]];
 const m=document.querySelector('#modal:not([hidden])'),O=[...(m||document).querySelectorAll(CTRL)].filter(e=>e!==el&&!e.contains(el)&&!el.contains(e)).map(e=>e.getBoundingClientRect()).filter(q=>q.width&&q.bottom>0&&q.top<vh);
 let best=null;P.forEach(([x,y],i)=>{const b=box(x,y,w,h),out=x<0||y<0||x+w>vw||y+h>vh;const c=(out?1e4:0)+(hit(b,r)?5e3:0)+O.filter(q=>hit(b,q)).length+i*.1;if(!best||c<best[0])best=[c,x,y]});return [cx(best[1]),cy(best[2])]};
const place=el=>{const st=tip.style,tall=()=>{tip.classList.remove('tall');if(tip.offsetHeight>innerHeight-12)tip.classList.add('tall')};
 st.left=st.top=st.bottom='';tip.classList.remove('touch');
 tip.classList.remove('c1','c2');st.maxHeight='';
 if(touchY!=null){/* 让开手指；长按同时打开了弹窗就让开弹窗。地方不够先收脉络，再收效率 */tip.classList.add('touch');const m=document.querySelector('#modal:not([hidden]) .box'),q=m&&m.getBoundingClientRect(),up=(q?q.top-8:touchY-28)-60,dn=innerHeight-10-(q?q.bottom+8:touchY+28),top=up>dn,H=Math.max(up,dn);if(H<90){tip.hidden=true;return}
  for(const c of ['c1','c2'])if(tip.offsetHeight>H)tip.classList.add(c);st.maxHeight=H+'px';st.left=Math.max(8,(innerWidth-tip.offsetWidth)/2)+'px';if(top)st.top='60px';else st.bottom='10px';return}
 tall();let x,y;/* 太高、四边都放不下时，先收脉络，再收效率，别压住目标 */
 for(const c of ['','c1','c2']){if(c)tip.classList.add(c);[x,y]=nearPos(el,tip.offsetWidth,tip.offsetHeight);if(!hit(box(x,y,tip.offsetWidth,tip.offsetHeight),el.getBoundingClientRect()))break}st.left=x+'px';st.top=y+'px'};
const fill=(rk,s)=>{if(rk){tip.innerHTML=s;tip.__h=s}else tip.textContent=s;if(touchY==null&&tip.getBoundingClientRect().bottom>innerHeight-4)place(cur)};
const show=(el,quiet)=>{clearTimeout(wt);want=null;const rk=el.dataset&&el.dataset.tipk;const s=rk?tipOf(rk):take(el);if(!s){hide();return}cur=el;last=s;fill(rk,s);tip.classList.toggle('rich',!!rk);tip.hidden=false;place(el);if(rk&&typeof maiMiniLines==='function')maiMiniLines(tip);tip.classList.remove('on');if(!quiet){void tip.offsetWidth;tip.classList.add('on')}};
/* 打开弹窗：手机让开它，电脑上收起不属于弹窗的说明 */
new MutationObserver(()=>{const m=document.getElementById('modal');if(tip.hidden||!cur||m.hidden||m.contains(cur))return;if(touchY!=null)place(cur);else hide()}).observe(document.getElementById('modal'),{attributes:true,attributeFilter:['hidden']});
/* 停一下才出现：第一次等 180 毫秒；已经在看说明时换到下一个只等 60 毫秒 */
let wt=null,want=null;const ask=el=>{if(el===want)return;clearTimeout(wt);want=el;wt=setTimeout(()=>{want=null;if(el.isConnected&&el.matches(':hover'))show(el);else{const e=document.elementFromPoint(mxy.x,mxy.y),n=e&&find(e);n?show(n):hide()}},tip.hidden?180:60)};
/* 页面刷新后：浮层里的数字跟着变，内容没变就不动，不重放出现动画 */
window.tipSync=pre=>{if(!cur||!cur.isConnected||tip.hidden)return;const rk=cur.dataset&&cur.dataset.tipk;if(pre&&!(rk&&rk.startsWith(pre)))return;const h0=tip.offsetHeight,s=rk?tipOf(rk):take(cur);if(!s){hide();return}if(s===last)return;if(tip.classList.contains('rich')!==!!rk){show(cur,true);return}last=s;if(rk){setH(tip,s);if(typeof maiMiniLines==='function')maiMiniLines(tip);if(pre)grow(h0)}else tip.textContent=s};
/* 战斗状态的说明会随时增减行数：在目标上方时底边不动，放不下了才重新摆 */
const grow=h0=>{const h=tip.offsetHeight;if(h===h0||touchY!=null)return;const b=tip.getBoundingClientRect(),r=cur.getBoundingClientRect();if(b.top<r.top&&b.top+h0<=r.top+1)tip.style.top=b.top+h0-h+'px';const q=tip.getBoundingClientRect();if(q.top<4||q.bottom>innerHeight-4)place(cur)};
const hide=()=>{clearTimeout(wt);want=null;cur=null;tip.hidden=true;touchY=null};
document.addEventListener('mouseover',e=>{const el=find(e.target);if(el===cur){clearTimeout(wt);want=null;return}if(el&&cur&&!cur.isConnected&&el.dataset.tipk&&el.dataset.tipk===cur.dataset.tipk){show(el,true);return}if(el&&cur&&!cur.isConnected&&take(el)===cur.dataset.tip){cur=el;return}if(el){ask(el);return}clearTimeout(wt);want=null;if(!tip.hidden)wt=setTimeout(hide,90)});
/* 键盘切到的才弹；鼠标点出来的焦点不弹，免得刚点完又冒出来挡着 */
document.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const el=find(e.target);el?show(el):hide()});
addEventListener('keydown',hide,true);
/* 滚动时收起；刚停到新目标上、说明还没弹就碰上滚动的尾巴，重新计时，不丢掉这一次。
   在页面最底下时，卡片少一行也会带出一次滚动：鼠标还停在原处就再弹出来；手机长按出来的，只挪几十像素就不收 */
addEventListener('scroll',()=>{if(touchY!=null&&cur&&cur.isConnected&&Math.abs(scrollY-tsY)<40)return;const w=want||(touchY==null&&cur&&cur.isConnected&&cur.matches(':hover')?cur:null);hide();if(w)ask(w)},true);
addEventListener('mousedown',hide,true);
/* 长按期间页面可能已重画，原来的元素不在了：记下手指位置，按位置重新找 */
let lh=0,tsY=0;document.addEventListener('touchstart',e=>{clearTimeout(lp);const t=e.touches&&e.touches[0];if(t){mxy.x=t.clientX;mxy.y=t.clientY}if(find(e.target))lp=setTimeout(()=>{let el=find(e.target);if(el&&!el.isConnected){const n=document.elementFromPoint(mxy.x,mxy.y);el=n&&find(n)}if(!el)return;touchY=mxy.y;tsY=scrollY;show(el);clearTimeout(lh);lh=setTimeout(hide,4000)},450)},{passive:true});
['touchend','touchmove'].forEach(k=>document.addEventListener(k,()=>clearTimeout(lp),{passive:true}));
setInterval(()=>{if(cur&&!cur.isConnected){const e=document.elementFromPoint(mxy.x,mxy.y),el=e&&find(e);el?show(el,true):hide()}},120)})();

{const v=document.getElementById('ver');if(v)v.textContent='v'+VERSION+(TESTMODE?' · 测试':'')}

/* 场景：收起状态、减少动画、滚动时缩小 */
document.body.classList.toggle('stcol',!!S.meta.stc);document.body.classList.toggle('rm',!!S.meta.rm);
{let mini=false;const mq=matchMedia('(max-width:760px)');const chk=()=>{const m=mq.matches&&(mini?scrollY>40:scrollY>260);if(m!==mini){mini=m;document.body.classList.toggle('stmini',m)}};addEventListener('scroll',chk,{passive:true});mq.addEventListener('change',chk)}

