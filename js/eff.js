/* ===================== 规格 23：效率显示（v0.111.0） =====================
   一个统一的效率函数：动作 + 执行者（本体或某个帮手），按「现在的状态」和实际结算同一套公式算。
   只摆数字，不做对比、不标「最优」。放在：动作卡片悬停、卡片正面一行、场景画状态框、右栏帮手悬停、
   技艺页头等级条悬停、储物袋物品悬停；队列预计时间也改用它。 */
const effT=t=>{if(!isFinite(t)||t<0)return '—';if(t<60)return Math.ceil(t)+' 秒';if(t<3600){const m=Math.ceil(t/60);return m<60?m+' 分':'1 时'}const h=Math.floor(t/3600),m=Math.round((t-h*3600)/60);return m>=60?`${h+1} 时`:m?`${h} 时 ${m} 分`:`${h} 时`};
const effN=n2;
const EFFU={cult:'修为'};
/* 重修旧路（轮回天赋）的经验加成：和 gainXp 里一致 */
const effChong=k=>k!=='cult'&&L(k)<((S.meta.bestLv||{})[k]||0)?1+.1*((S.meta.perks||{}).chongxiu||0):1;
/* 每次实得经验（按成功率取期望）：和 complete() → gainXp() 一致 */
function effXpEach(a,w){const k=a.sk,W=w?.5:1,mul=xpMul(k)*effChong(k)*(w?1:aidX(a));
 const base=axp(a)*W*mul;if(k!=='alch'||!a.out)return base;const s=1-burnP(a);return s*base+(1-s)*1*mul}
function effA(a,w){if(!a)return null;const k=a.sk,spd=w?pupEff(w):1,d=dur(a)/Math.max(.01,spd),nH=3600/d;
 const succ=k==='alch'&&a.out?1-burnP(a):1,xpE=effXpEach(a,w);
 const sv=a.in&&!a.sp?Math.min(SVMAX,B['sv_'+k]||0):0,inp={},out={};
 for(const i in a.in||{})inp[i]=a.in[i]*(1-sv);
 for(const o in a.out||{})out[o]=outE(a,o)*succ;
 if(k==='alch'&&a.out&&ITEMS.yaozha)out.yaozha=(out.yaozha||0)+.25*succ;
 if(a.seed)out[a.seed]=(out[a.seed]||0)+.03;
 if(k==='mine'){out.zhusha=(out.zhusha||0)+.06;out.lingjing=(out.lingjing||0)+.012*(1+a.lv*.18)*(1+(B.lingjing||0))}
 let left=Infinity;for(const i in a.in||{})left=Math.min(left,Math.floor((S.bank[i]||0)/a.in[i]));
 const xp=S.xp[k]||0,lv=L(k),cap=k==='cult'?cultCap():(lvCap(k)>=99?XPT[98]:XPT[lvCap(k)]-1),nx=k==='cult'?Math.min(XPC[lv]||Infinity,cap):(lv<lvCap(k)?XPT[lv]:cap);
 const toNx=Math.max(0,nx-xp),toCap=Math.max(0,cap-xp),per=Math.max(1e-9,xpE);
 const M=mastP(a.id),ml=M.lv,xg=xpMul(k)*effChong(k)*axp(a)*(w?.5:1)*(k==='alch'&&a.out?1-burnP(a):1),over=toCap>0?0:mOver(a,xg),mG=mGain(a),mNext=M.need-M.cur;
 const fee=w&&!['avatar','yy','dz'].includes(w.kind)?w.tier:0;
 return {a,w,d,nH,succ,xpE,xpH:xpE*nH,unit:k==='cult'?'修为':'经验',mE:mG+over,mO:over,mH:nH*(mG+over),mNext,ml,out,inp,left,leftT:left*d,
  toNx:{n:Math.ceil(toNx/per),t:Math.ceil(toNx/per)*d,lv:lv+1},toCap:{n:Math.ceil(toCap/per),t:Math.ceil(toCap/per)*d,cap:k==='cult'?null:lvCap(k)},atCap:toCap<=0,feeH:fee*nH}}
/* 现在做一次得多少熟练度（到顶后含多出来的经验折的） */
const mEach=a=>mlv(a.id)>=MLMAX?0:effA(a).mE;
/* 斩妖：最近实测（不足 5 只时只说还要打几只） */
function effM(id){const m=MONM[id];if(!m)return null;const a=MSTAT[id]||[];if(a.length<5)return {m,need:5-a.length};const t=mstat(id),kph=3600/t.sec,dm=1+(B.drop||0)+((typeof resB==='function'?resB(m).drop:0)||0),drops={};
 (m.drops||[]).forEach(([i,p,q])=>drops[i]=(drops[i]||0)+p*q*dm*(1+killD(i))*kph);const food=S.food&&ITEMS[S.food]?S.food:null;
 return {m,kph,sec:t.sec,xpH:m.xp*kph,goldH:(m.gold[0]+m.gold[1])/2*kph,drops,pillH:t.ph,food,foodT:food&&t.ph>0?(S.bank[food]||0)/t.ph*3600:Infinity}}

/* ---------- 浮层里的效率表（两列） ---------- */
const effR=(k,v,ic)=>`<span>${ic||''}${k}</span><b>${v}</b>`;
/* 效率表每行前的小图标：次数用所属技艺的图标，经验和熟练度几行用 viz.js 的 bfi，物品用物品图标 */
const EFI={hr:k=>icon(SK[k].ic,SK[k].c),ok:()=>icon('ding','#f2b632'),gem:()=>icon('gem','#7fe0c0'),bag:()=>icon('bag','#c9a26a'),up:()=>icon('star','#f2b632'),it:i=>icon(ITEMS[i].ic,ITEMS[i].c),sw:()=>icon('sword','#e0584a'),pill:()=>icon('pill','#f28aa0')};
function effTable(E,full){if(!E)return '';if(!E.w&&!E.atCap)lvFill(E);const k=E.a.sk,H=EFI.hr(k),r=[effR('每小时',`${effN(E.nH)} 次`,H)];
 if(E.xpE>0)r.push(effR(`每次${E.unit}`,effN(E.xpE),bfi('x')),effR(`每小时${E.unit}`,effN(E.xpH)+(E.succ<1?'<small>（已计成功率）</small>':''),bfi('x')));
 if(!E.a.tool&&!E.a.pup&&!E.a.stg){r.push(effR('每次熟练度',effN(E.mE)+(E.mO?`<small>（含多出经验折的 ${effN(E.mO)}）</small>`:''),bfi('m')),effR('每小时熟练度',effN(E.mH),bfi('m')));if(E.ml<MLMAX)r.push(effR(`熟练度到 ${E.ml+1} 级`,`${effT(Math.ceil(E.mNext/E.mE)*E.d)} · ${fmt(Math.ceil(E.mNext/E.mE))} 次`,bfi('m')))}
 if(E.succ<1)r.push(effR('成功率',pct(E.succ),EFI.ok()));
 const oi=Object.entries(E.out).filter(([i,n])=>n>0&&rOk('i:'+i));if(oi.length)r.push(...oi.map(([i,n])=>effR(`产 ${ITEMS[i].n}`,`每小时 ${effN(n*E.nH)}`,EFI.it(i))));
 const ii=Object.entries(E.inp);if(ii.length)r.push(...ii.map(([i,n])=>effR(`耗 ${ITEMS[i].n}`,`每小时 ${effN(n*E.nH)}`,EFI.it(i))));
 if(E.feeH)r.push(effR('耗灵石',`每小时 ${effN(E.feeH)}`,EFI.gem()));
 r.push(effR('剩余可做',isFinite(E.left)?`${fmt(E.left)} 次`:'不限',EFI.bag()));if(isFinite(E.left))r.push(effR('材料可撑',effT(E.leftT),EFI.bag()));
 if(!E.atCap){r.push(effR('到下一级',`${effT(E.toNx.t)} · ${fmt(E.toNx.n)} 次`,EFI.up()));if(full!==false)r.push(effR(E.a.sk==='cult'?'到大圆满':`到本境上限 ${E.toCap.cap}`,`${effT(E.toCap.t)} · ${fmt(E.toCap.n)} 次`,EFI.up()))}else r.push(effR('等级','已到本境上限',EFI.up()));
 return `<div class="eff">${r.join('')}</div>`}
function effMTable(X){if(!X)return '';if(X.need)return `<p class="ttp hint">再打 ${X.need} 只才有数据</p>`;const H=EFI.sw();
 const r=[effR('每小时',`${effN(X.kph)} 只`,H),effR('每只用时',X.sec.toFixed(2)+' 秒',H),effR('每小时经验',effN(X.xpH)+'<small>（未计加成）</small>'),effR('每小时灵石',effN(X.goldH),EFI.gem())];
 Object.entries(X.drops).forEach(([i,n])=>r.push(effR(`掉 ${ITEMS[i].n}`,`每小时 ${effN(n)}`,EFI.it(i))));
 if(X.pillH>0){r.push(effR('每小时耗丹',effN(X.pillH),EFI.pill()));if(X.food)r.push(effR(`${ITEMS[X.food].n}可撑`,effT(X.foodT),EFI.it(X.food)))}
 return `<div class="eff">${r.join('')}</div>`}

/* ---------- 正在做的事：连续做了多久、多少次（只在内存里） ---------- */
let EFFRUN=null;const EFFLAST={};
function effRunTick(){const a=S.act&&S.act.sk!=='combat'&&ALLACT[S.act.id];if(!a){EFFRUN=null;return}EFFLAST[a.sk]=a.id;
 if(!EFFRUN||EFFRUN.id!==a.id)EFFRUN={id:a.id,t0:S.time,m0:S.st.acts[a.id]||0}}
function effHud(){const a=S.act&&S.act.sk!=='combat'&&ALLACT[S.act.id];if(!a)return '';effRunTick();const E=effA(a),open=!!S.meta.effOpen;
 let h=`<button class="effh" data-effh="1" aria-expanded="${open}">${open?'▾':'▸'} ${EFI.hr(a.sk)}每小时 ${effN(E.nH)} 次 · ${E.unit} ${effN(E.xpH)}</button>`;
 if(open){const R=EFFRUN,g=S.goal&&S.goal.id===a.id?goalProg(S.goal,true):null;
  h+=`<div class="effx">${effTable(E).replace('<div class="eff">','<div class="eff">'+lvRow(a))}<div class="eff">${effR('已连续',`${effT(S.time-R.t0)} · ${fmt((S.st.acts[a.id]||0)-R.m0)} 次`,EFI.hr(a.sk))}${g&&isFinite(g[2])?effR('距目标',effT(g[2]),EFI.up()):''}</div></div>`}
 return h}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-effh]');if(!b)return;e.stopPropagation();S.meta.effOpen=!S.meta.effOpen;const x=document.getElementById('sbpe');if(x){x.innerHTML=effHud();x.dataset.h='';effFit(x,0)}});
/* 展开的效率表：框往上长到场景画顶边，放不下再内部滚动；高度取整行，不出现半截行 */
function effFit(pe,st){const x=pe&&pe.querySelector('.effx'),stg=document.getElementById('stage');if(!x||!stg)return;x.style.maxHeight='none';
 const box=pe.closest('.sbl')||pe,full=x.scrollHeight;
 const cap=Math.max(54,stg.clientHeight-52-(box.offsetHeight-x.offsetHeight));let h=full;
 if(full>cap){const t0=x.getBoundingClientRect().top;h=0;x.querySelectorAll('.eff>*').forEach(e=>{const bt=e.getBoundingClientRect().bottom-t0;if(bt<=cap&&bt>h)h=bt})}
 x.style.maxHeight=Math.ceil(h)+'px';x.scrollTop=st||0}

/* ---------- 储物袋物品：本体和所有帮手正在耗/产它的速度 ---------- */
function effItemRate(id){let use=0,gain=0;const jobs=[];const a=S.act&&S.act.sk!=='combat'&&ALLACT[S.act.id];if(a)jobs.push([a,null]);
 S.pups.forEach(p=>{if(p.job&&p.dur>0&&ALLACT[p.job]&&!['avatar','war','hufa'].includes(p.kind))jobs.push([ALLACT[p.job],p])});
 jobs.forEach(([x,w])=>{if(canDo(x,1))return;const E=effA(x,w);if(E.inp[id])use+=E.inp[id]*E.nH;if(E.out[id])gain+=E.out[id]*E.nH});
 if(S.act&&S.act.sk==='combat'){const X=effM(S.act.id);if(X&&!X.need){if(X.drops[id])gain+=X.drops[id];if(X.food===id)use+=X.pillH}}
 return use||gain?{use,gain,net:gain-use}:null}
function effItemTip(id){const r=effItemRate(id);if(!r)return '';const have=S.bank[id]||0;
 return `<div class="tts">效率</div><div class="eff e2">${effR('按现在的进出',`每小时 ${r.net>=0?'+':'-'}${effN(Math.abs(r.net))}`,EFI.it(id))}${r.net<0?effR('可用',effT(have/(-r.net)*3600),EFI.bag()):''}</div>`}

/* ---------- 技艺页头的等级条悬停 ---------- */
TIPS.lvl=k=>{const cur=S.act&&ALLACT[S.act.id]&&ALLACT[S.act.id].sk===k?ALLACT[S.act.id]:null,id=cur?cur.id:EFFLAST[k],a=id&&ALLACT[id];
 let h=tpH(`${SK[k].n} ${L(k)} 级`,k==='cult'?'':`本境上限 ${lvCap(k)}`);if(!a)return h+tpP(`还没在这里做过事，做起来后这里会算到下一级要多久`,'hint');
 const E=effA(a);if(!E.atCap)lvFill(E);h+=tpP(`${cur?'按正在做的':'按上一次在本页做的'}「${actName(a)}」估算`,'hint');
 if(E.atCap)return h+`<div class="eff e2">${effR('等级','已到本境上限',EFI.up())}</div>`+tpP(`多出来的经验会转成正在做的动作的熟练度`,'dim');return h+`<div class="eff e2">${effR('到下一级',`${effT(E.toNx.t)} · ${fmt(E.toNx.n)} 次`,EFI.up())}${effR(k==='cult'?'到大圆满':'到本境上限',`${effT(E.toCap.t)} · ${fmt(E.toCap.n)} 次`,EFI.up())}</div>`};
