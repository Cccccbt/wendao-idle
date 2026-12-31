/* ===================== 手机外壳（v0.224.0）=====================
   右滑拉出左边的系统菜单，左滑拉出电脑版右栏（队列、同时在做、消息和获得）；页面底下常驻一条，写着手上在做什么、排了几件，点一下就到。
   iPhone 浏览器从屏幕最边缘右滑是系统的「返回」：贴边 22 像素先拦下来当成拉菜单（iOS 13.4 起拦得住，页面还在惯性滚动时拦不住），
   没拦住的由 history 里垫的一层接着，返回也只是拉出菜单；菜单开着再返回一次才真的离开。
   只在 ≤760 像素起作用，电脑版一概不动。 */
const MEDGE=22;
function sideOpen(k){if(!MOB.matches)return;closeDrawer();document.body.classList.add('rpan');dockSync();const e=k&&$('#'+k);const s=$('#rside');s.scrollTop=e?Math.max(0,e.offsetTop-62):0}
function sideClose(){document.body.classList.remove('rpan')}
const sideOn=()=>document.body.classList.contains('rpan'),drawOn=()=>document.body.classList.contains('drawer');

/* ---- 底下那条 ---- */
{const r=$('#rside'),h=document.createElement('div');h.id='rsh';h.innerHTML=`<b>手上的事</b><button type="button" data-dk="x" aria-label="关闭">${crossI}</button>`;r.prepend(h);
 const b=document.createElement('div');b.id='rsideBg';r.after(b);b.addEventListener('click',sideClose);
 const d=document.createElement('div');d.id='dock';document.body.appendChild(d)}
/* 正在做的：图标、名字；进度条由 smoothBars、fast 逐帧推进 */
function dockNow(){const a=S.act&&ALLACT[S.act.id];if(S.act&&S.act.sk==='combat'){const m=MONM[S.act.id];if(S.dgRun)return [icon('portal','#b48cff'),DGS.find(d=>d.id===S.dgRun.id).n,'秘境'];return C.heal>0?[icon('heart','#e2483a'),'疗伤中',m.n]:[sprite(m),m.n,'斩妖']}
 return a?[icon(SK[a.sk].ic,SK[a.sk].c),actName(a),SK[a.sk].n]:[icon('wheel','#7fd0b8'),'静候中','没在做事']}
function dockQ(){const l=S.queue.slice(0,2).map(q=>q.id===FQID?icon('cross','#7fd0b8'):q.f?sprite(MONM[q.id]):ALLACT[q.id]?sysIcon(ALLACT[q.id].sk):'').join('');return l||icon('slip','#7fd0b8')}
function dockSync(){const d=$('#dock');if(!d||!MOB.matches||!S||!S.root)return;const [ic,n,sk]=dockNow(),help=S.pups.filter(p=>p.job||p.kind==='avatar'&&p.av&&avState(p)).length,g=S.meta.gotN||0;
 d.hidden=!S.root.length||!!S.dead;
 setH(d,`<button type="button" data-dk="nav" aria-label="打开菜单"><span class="dki"><svg viewBox="0 0 24 24" class="dkm"><path d="M4 7h16M4 12h16M4 17h16"/></svg></span><small>菜单</small></button>
<button type="button" class="dkn" data-dk="rdo" aria-label="同时在做"><span class="dki">${ic}</span><span class="dkt"><b>${n}</b><small>${sk}${help?` · 帮手 ${help}`:''}</small></span><i class="dkb${S.act&&S.act.sk==='combat'?' foe':''}"><u id="dkp"></u></i></button>
<button type="button" data-dk="rq" aria-label="队列"><span class="dki dkq">${dockQ()}</span><small>队列 ${qSlots()}/${QMAX}</small></button>
<button type="button" data-dk="rmsg" aria-label="消息和获得"><span class="dki">${icon('paper','#e8c56a')}${g?`<em>${g>9?'9+':g}</em>`:''}</span><small>消息</small></button>`)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;const b=t.closest('[data-dk]');if(b){const k=b.dataset.dk;if(k==='nav')openDrawer();else if(k==='x')sideClose();else sideOpen(k);return}
 /* 在右栏里点了去别的页：收起来看那一页 */
 if(sideOn()&&t.closest('#rside')){const v=S.view;setTimeout(()=>{if(S.view!==v)sideClose()},0)}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')sideClose()});
MOB.addEventListener('change',()=>{sideClose();dockSync()});

/* 场景里妖兽的血条只有半屏宽：上万就用「万」写，两头同一个单位，免得后半截被切掉看成小十倍的数 */
function hpShort(v,m){v=Math.max(0,Math.round(v));if(m<1e4)return v+' / '+m;const d=m<1e6?1:0,w=x=>+(x/1e4).toFixed(d);return `${v>0&&!w(v)?.1:w(v)} / ${w(m)}万`}

/* ---- 手势：跟着手指走，松手看过没过三成或甩得快不快 ---- */
{const UP='#modal:not([hidden]),.pick,#maio:not([hidden]),#who:not([hidden]),#warv,#tribo,.btcut';let G=null;
/* 手指底下能横着滚的（分类条、最近去过）还滚得动，就让它自己滚 */
const canX=(el,dx)=>{for(let e=el;e&&e!==document.body;e=e.parentElement){if(e.scrollWidth>e.clientWidth+2&&/auto|scroll/.test(getComputedStyle(e).overflowX)&&(dx>0?e.scrollLeft>1:e.scrollLeft<e.scrollWidth-e.clientWidth-1))return true}return false};
const paint=p=>{const L=G.side==='l',el=L?$('#nav'):$('#rside'),bg=L?$('#drawerBg'):$('#rsideBg');G.p=p;el.style.transition='none';el.style.visibility='visible';el.style.transform=`translateX(${(L?-1:1)*(1-p)*102}%)`;bg.style.cssText=`display:block;transition:none;opacity:${p}`};
const wipe=()=>{for(const q of ['#nav','#rside']){const s=$(q).style;s.transition=s.transform=s.visibility=''}$('#drawerBg').style.cssText=$('#rsideBg').style.cssText=''};
document.addEventListener('touchstart',e=>{if(G&&G.side)wipe();G=null;if(!MOB.matches||e.touches.length>1||document.querySelector(UP))return;const t=e.touches[0];if(t.target.closest&&t.target.closest('textarea,input,select'))return;
 const edge=t.clientX<MEDGE&&!drawOn();if(edge&&e.cancelable)e.preventDefault();
 G={x:t.clientX,y:t.clientY,ly:t.clientY,lx:t.clientX,t:performance.now(),v:0,el:t.target,edge:edge&&e.cancelable,ax:''}},{passive:false,capture:true});
document.addEventListener('touchmove',e=>{if(!G)return;const t=e.touches[0],dx=t.clientX-G.x,dy=t.clientY-G.y;
 if(!G.ax){if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;if(document.querySelector('.ot.drag')){G=null;return}G.ax=Math.abs(dx)>Math.abs(dy)*1.3?'x':'y';
  if(G.ax==='x'){const o=drawOn()?'l':sideOn()?'r':'';if(o){if(o==='l'?dx>0:dx<0){G=null;return}G.side=o;G.p0=1}else{if(!G.edge&&canX(G.el,dx)){G=null;return}G.side=dx>0?'l':'r';G.p0=0;if(G.side==='r')dockSync()}G.x=t.clientX}
  else if(!G.edge){G=null;return}}
 if(G.ax==='y'){scrollBy(0,G.ly-t.clientY);G.ly=t.clientY;return}/* 贴边那一条被拦下来了，竖着滑照样能翻页 */
 if(e.cancelable)e.preventDefault();const n=performance.now(),w=(G.side==='l'?$('#nav'):$('#rside')).offsetWidth||300;G.v=(t.clientX-G.lx)/Math.max(1,n-G.t);G.lx=t.clientX;G.t=n;
 paint(Math.max(0,Math.min(1,G.p0+(G.side==='l'?1:-1)*(t.clientX-G.x)/w)))},{passive:false});
const done=e=>{const g=G;G=null;if(!g)return;if(!g.side){/* 贴边那一条里的轻点补回来 */if(g.edge&&!g.ax&&e.type==='touchend'&&performance.now()-g.t<400){const el=document.elementFromPoint(g.x,g.y);if(el)el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:g.x,clientY:g.y}))}return}
 const v=(g.side==='l'?1:-1)*g.v,p=g.p==null?g.p0:g.p,on=e.type==='touchcancel'?!!g.p0:Math.abs(v)>.35?v>0:g.p0?p>.7:p>.3;wipe();
 if(g.side==='l')on?drawOn()||openDrawer():closeDrawer();else on?sideOn()||sideOpen():sideClose()};
document.addEventListener('touchend',done);document.addEventListener('touchcancel',done);

/* ---- 返回键、没拦住的边缘返回 ---- */
const arm=()=>{if(!MOB.matches||drawOn())return;try{if(!(history.state&&history.state.wd)){history.scrollRestoration='manual';history.pushState({wd:1},'')}}catch(e){}};
document.addEventListener('touchend',()=>setTimeout(arm,0),{passive:true});document.addEventListener('click',()=>setTimeout(arm,0));
addEventListener('popstate',e=>{if(!MOB.matches||e.state&&e.state.wd)return;
 if(document.querySelector(UP)){/* 先收最上面的那层；入道、渡劫这类必须走完的窗口不收 */const p=document.querySelector('.pick'),q=['#maio','#who'].map(s=>document.querySelector(s+':not([hidden])')).find(Boolean),x=document.querySelector('#modal:not([hidden]) [data-x=mclose]:not([hidden]),#modal:not([hidden]) [data-x=mno]');if(p)closePicker();else if(q)q.dispatchEvent(new MouseEvent('click',{bubbles:true}));else if(x)x.click();setTimeout(arm,0);return}
 if(sideOn()){sideClose();setTimeout(arm,0);return}if(drawOn()){closeDrawer();setTimeout(arm,0);return}openDrawer()})}
