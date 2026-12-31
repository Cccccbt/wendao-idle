/* ===================== 任选等级，看还要做几次（v0.168.0） =====================
   lvPlan(a,t) 是唯一的推算：从现在练到 t 级（'max' 是到本境界经验全满），本体还要做几次、几秒、耗多少料。
   用在：设目标弹窗、场景左下效率框的「到某级」、挂机队列的预计、动作悬停和等级条悬停。
   选过的等级按技艺记在 S.meta.lvt，弹窗和效率框共用。目标 {type:'lv',v,full:1} 是练到圆满。 */
const lvFull=k=>k==='cult'?cultCap():(lvCap(k)>=99?XPT[98]:XPT[lvCap(k)]-1);
const lvEnd=k=>k==='cult'?'大圆满':'本境圆满';
const lvNeed=(k,t)=>t==='max'?lvFull(k):xpT(k)[t-1];
/* 同在做这门技艺的帮手，每秒添多少经验。分身练到和本体修炼齐平就歇；三门轮修时按还没齐平的门数平分 */
function lvHelp(k){let s=0;for(const p of S.pups){if(['avatar','war','hufa'].includes(p.kind)||!(p.dur>0))continue;let x=p.job&&ALLACT[p.job],q=1;
  if(p.kind==='yy'){if(yyCap(k))continue;if(p.rot){if(!YYSK.includes(k))continue;x=yyPick(k);q=1/YYSK.filter(y=>!yyCap(y)).length}}
  if(x&&x.sk===k&&!canDo(x,1))s+=q*effA(x,p).xpH/3600}return s}
/* 逐段往上推：等级或熟练度每升一级，用时、经验、成功率重算一次。临时改 S.xp、S.mxp，算完一定还原 */
function lvPlan(a,t){const k=a.sk,x0=S.xp[k]||0,m0=S.mxp[a.id],end=lvNeed(k,t),r={n:0,t:0,in:{},help:0};if(!(end>x0))return r;const T=xpT(k);
 try{while(S.xp[k]<end){const hp=lvHelp(k),E=effA(a),lv=L(k),nx=lv<99&&T[lv]>S.xp[k]?Math.min(end,T[lv]):end,per=E.xpE+hp*E.d;if(!(per>0))return {n:Infinity,t:Infinity,in:{},help:0};
  let n=Math.ceil((nx-S.xp[k])/per-1e-9);if(E.ml<MLMAX&&E.mE>0)n=Math.min(n,Math.ceil(E.mNext/E.mE));n=Math.max(1,n);
  r.n+=n;r.t+=n*E.d;r.help+=n*hp*E.d;for(const i in E.inp)r.in[i]=(r.in[i]||0)+n*E.inp[i];S.xp[k]+=n*per;S.mxp[a.id]=(S.mxp[a.id]||0)+n*E.mE}}
 finally{S.xp[k]=x0;if(m0===undefined)delete S.mxp[a.id];else S.mxp[a.id]=m0}
 return r}
/* 效率表里「到下一级」「到上限」两行也用它 */
function lvFill(E){const k=E.a.sk,l=L(k);if(l<lvCap(k)){const p=lvPlan(E.a,l+1);E.toNx.n=p.n;E.toNx.t=p.t}const q=lvPlan(E.a,'max');E.toCap.n=q.n;E.toCap.t=q.t;if(l>=lvCap(k)){E.toNx.n=q.n;E.toNx.t=q.t}}
/* 选中的等级；没选过或已经过了，就往上五级 */
const lvPick=k=>{const v=(S.meta.lvt||{})[k],l=L(k),c=lvCap(k);return l>=c||v==='max'?'max':v>l&&v<=c?v:Math.min(c,l+5)};
const lvSet=(k,v)=>{const l=L(k),c=lvCap(k);(S.meta.lvt=S.meta.lvt||{})[k]=v==='max'||v>c||l>=c?'max':Math.max(l+1,Math.floor(v)||0)};
const lvStep=(k,d)=>{const v=lvPick(k);lvSet(k,(v==='max'?lvCap(k)+1:v)+d)};
const lvName=(k,v)=>v==='max'?lvEnd(k):`${v} 级`;
const LGI={left:'<svg viewBox="0 0 28 28" width="28" height="28"><path d="M14 3v13M8.500 11L14 16.500 19.500 11" fill="none" stroke="#ff9a5a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 18v5.500h20V18" fill="none" stroke="#d9b07a" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>',
lv:'<svg viewBox="0 0 28 28" width="28" height="28"><path d="M3 24h6v-6h6v-6h6V6h4" fill="none" stroke="#f2b632" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 11V3M4.500 6.500L8 3l3.500 3.500" fill="none" stroke="#6fe0a8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
n:'<svg viewBox="0 0 28 28" width="28" height="28"><path d="M22 9.500A9.500 9.500 0 1 0 23.500 15" fill="none" stroke="#7fd8ff" stroke-width="2.6" stroke-linecap="round"/><path d="M23 3.500v6.500h-6.500" fill="none" stroke="#7fd8ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
inf:'<svg viewBox="0 0 28 28" width="28" height="28"><path d="M14 14c-3-4.500-5-5.500-7-5.500a5.500 5.500 0 0 0 0 11c2 0 4-1 7-5.500s5-5.500 7-5.500a5.500 5.500 0 0 1 0 11c-2 0-4-1-7-5.500z" fill="none" stroke="#c4bfff" stroke-width="2.6"/></svg>',
hp:'<svg viewBox="0 0 20 20" width="16" height="16"><circle cx="7" cy="6" r="3" fill="#8fd8ea"/><path d="M2 17c0-4 2-6 5-6s5 2 5 6z" fill="#8fd8ea"/><path d="M15 7v6M12 10h6" stroke="#ffe07a" stroke-width="2" stroke-linecap="round"/></svg>'};

/* ---------- 效率框的「到某级」 ---------- */
function lvRow(a){const k=a.sk;if(atCap(k)||a.tool||a.stg)return '';const v=lvPick(k),P=lvPlan(a,v);
 return `<span class="lgp">${LGI.lv}到<button type="button" data-lvs="-1" ${v!=='max'&&v<=L(k)+1||L(k)>=lvCap(k)?'disabled':''} aria-label="低一级">−</button><b>${lvName(k,v)}</b><button type="button" data-lvs="1" ${v==='max'?'disabled':''} aria-label="高一级">+</button></span><b class="lgq">${effT(P.t)} · ${fmt(P.n)} 次</b>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lvs]'),a=b&&S.act&&ALLACT[S.act.id];if(!a)return;e.stopPropagation();lvStep(a.sk,+b.dataset.lvs);
 const x=document.getElementById('sbpe'),o=x&&x.querySelector('.effx');if(o){const t=o.scrollTop;x.innerHTML=effHud();x.dataset.h='';effFit(x,t)}});

/* ---------- 设目标弹窗：图标卡选一种，细项在下面 ---------- */
let AG=null;
const agLv=a=>!a.tool&&!a.stg&&!atCap(a.sk)&&effA(a).xpE>0;
function goalModal(id,f){if(f)return fightGoal(id);/* 斩妖走战斗队列（fightq.js） */
 const a=ALLACT[id];if(!a)return;const o=a.out&&Object.keys(a.out)[0],i=a.in&&Object.keys(a.in)[0];
 AG={id,t:a.sp?'have':agLv(a)?'lv':'n',n:50,out:o,q:a.sp?ZSNEED:100,in:i,left:0};modal(`<div id="agb">${agHtml()}</div>`,null,'','关闭');$('#mx').hidden=false;agSync()}
const AGN=[10,50,100,500];
const agNum=(id,v,u,min=1)=>`<label class="fgn"><input id="${id}" type="number" min="${min}" value="${v}" aria-label="数量"><span>${u}</span></label>`;
const agPick=(key,ids)=>ids.map(i=>`<button type="button" class="fgi ${AG[key]===i?'on':''}" data-ags="${key}:${i}" data-tipk="item:${i}" aria-label="${ITEMS[i].n}">${icon(ITEMS[i].ic,ITEMS[i].c)}<small>${fmt(S.bank[i]||0)}</small></button>`).join('');
const agChip=(key,l)=>l.map(x=>`<button type="button" class="fgc ${AG[key]===x?'on':''}" data-ags="${key}:${x}">${x}</button>`).join('');
function agHtml(){const a=ALLACT[AG.id],k=a.sk,cap=lvCap(k),lv=L(k),t=AG.t,I=actIt(a),outs=Object.keys(a.out||{}),ins=Object.keys(a.in||{});
 const tile=(k,ic,n,tip)=>`<button type="button" class="fgt ${t===k?'on':''}" data-agt="${k}" aria-pressed="${t===k}"${tipA(tip)}>${ic}<b>${n}</b></button>`;
 let sub='';
 if(t==='lv'){const v=lvPick(k),val=v==='max'?cap+1:v;
  sub=`<div class="lgs"><button type="button" class="lgb" data-agd="-1" aria-label="低一级">−</button><div class="lgr"><input type="range" id="agr" min="${Math.min(cap,lv)+1}" max="${cap+1}" value="${val}" aria-label="目标等级"><div class="lgt"><span>${lv<cap?lv+1:''}</span><span>${lvEnd(k)}</span></div></div><button type="button" class="lgb" data-agd="1" aria-label="高一级">+</button><span class="lgv" id="agv"></span></div><div class="fgr" id="agc"></div>`}
 else if(t==='n')sub=`<div class="fgr">${agNum('gv_n',AG.n,'次')}${agChip('n',AGN)}</div>`;
 else if(t==='have')sub=`<div class="fgr">${agPick('out',outs)}</div><div class="fgr">${agNum('gv_hv',AG.q,'个')}${agChip('q',[50,100,300])}</div>`;
 else if(t==='item')sub=`<div class="fgr">${agPick('in',ins)}</div><div class="fgr">${agNum('gv_iv',AG.left,'个就停',0)}</div>`;
 return `<div class="fgh"><span class="lgh">${a.gear?gArtIc(a.gear):icon(I.ic,I.c)}</span><h3>${actName(a)}</h3><span class="lgl">${icon(SK[k].ic,SK[k].c)}${SK[k].n} ${lv} / ${cap}</span></div>
<div class="fgts">${agLv(a)?tile('lv',LGI.lv,'练到某级','练到选定的等级就转下一项'):''}${tile('n',LGI.n,'做几次','做满次数就转下一项')}${outs.length?tile('have',icon('bag','#d9b07a'),'凑材料','储物袋里凑够数就转下一项'):''}${ins.length?tile('item',LGI.left,'剩几个停','材料用到只剩这么多就转下一项'):''}${tile('none',LGI.inf,'不限','一直做下去；后面排了别的，做完手上这一次就转')}</div>
${sub}<div id="ago">${agOut()}</div>
<div class="acts">${lvShort(AG.id)?`<span class="req">${lvShort(AG.id)}</span>`:`<button class="btn pri" data-qgs="${AG.id}" data-f="0">马上开始</button>`}<button class="btn" data-qgq="${AG.id}" data-f="0"${tipA(`队列最多 ${QMAX} 项（含正在做的），多的进「待排」`)}>加入队列 ${qSlots()} / ${QMAX}</button></div>`}
/* 次数、时间、帮手分担和材料 */
function agOut(){const a=ALLACT[AG.id],k=a.sk,t=AG.t;if(t==='none')return '';let P;
 if(t==='lv')P=lvPlan(a,lvPick(k));else{const E=effA(a),n=t==='n'?AG.n:t==='have'?(E.out[AG.out]>0?Math.ceil(Math.max(0,AG.q-(S.bank[AG.out]||0))/E.out[AG.out]):Infinity):(E.inp[AG.in]>0?Math.ceil(Math.max(0,(S.bank[AG.in]||0)-AG.left)/E.inp[AG.in]):Infinity);
  P={n,t:n*E.d,in:{},help:0};if(isFinite(n))for(const i in E.inp)P.in[i]=n*E.inp[i]}
 const mats=t==='item'?'':Object.entries(P.in).filter(([,n])=>n>0).map(([i,n])=>{const h=S.bank[i]||0,q=Math.ceil(n-1e-9);return `<span class="lgm ${h>=q?'':'no'}" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)}<b>${fmt(h)} / ${fmt(q)}</b></span>`}).join('');
 return `<div class="lgo"><div${tipA('按现在的间隔和经验加成算；练等级时也算上熟练度涨上去后变快的部分')}>${LGI.n}<span><small>还要做</small><b>${isFinite(P.n)?fmt(P.n):'—'} 次</b></span></div><div>${bfi('t')}<span><small>大约</small><b>${effT(P.t)}</b></span></div>${P.help>0?`<div${tipA('帮手也在做这门技艺，它们添的经验已从次数里扣掉')}>${LGI.hp}<span><small>帮手分担</small><b>${pct(Math.min(1,P.help/(lvNeed(k,lvPick(k))-(S.xp[k]||0))))}</b></span></div>`:''}</div>${mats?`<div class="lgms"><span class="lgk"${tipA('现有 / 一共要用；红色是不够')}>${icon('bag','#c9a26a')}</span>${mats}${/lgm no/.test(mats)?apFill(a):''}</div>`:''}`}
/* 等级变了只换数字，不重画滑块，拖着才不会断 */
function agSync(){const e=$('#ago');if(!e||!AG)return;e.innerHTML=agOut();if(AG.t!=='lv')return;const k=ALLACT[AG.id].sk,v=lvPick(k),lv=L(k),cap=lvCap(k),val=v==='max'?cap+1:v,r=$('#agr');
 if(+r.value!==val)r.value=val;r.style.setProperty('--p',(lv>=cap?100:(val-lv-1)/(cap-lv)*100)+'%');r.setAttribute('aria-valuetext',lvName(k,v));
 $('#agv').innerHTML=v==='max'?`<b class="s">${lvEnd(k)}</b>`:`<input type="number" id="gv_lv" value="${v}" min="${lv+1}" max="${cap}" aria-label="目标等级"><small>级</small>`;
 const st=[...new Set([lv+1,lv+5,Math.ceil((lv+2)/10)*10,cap])].filter(x=>x>lv&&x<=cap).sort((a,b)=>a-b);
 $('#agc').innerHTML=[...st.map(x=>[x,x===lv+1?`下级 ${x}`:x]),['max',lvEnd(k)]].map(([x,t])=>`<button type="button" class="fgc ${v===x?'on':''}" data-agl="${x}">${t}</button>`).join('')}
const agDraw=()=>{const e=$('#agb');if(e&&AG){e.innerHTML=agHtml();agSync()}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#agb button');if(!b||!AG)return;const d=b.dataset,k=ALLACT[AG.id].sk;
 if(d.agt){AG.t=d.agt;agDraw()}
 else if(d.ags){const i=d.ags.indexOf(':'),x=d.ags.slice(0,i),v=d.ags.slice(i+1);AG[x]=x==='n'||x==='q'?+v:v;agDraw()}
 else if(d.agd){lvStep(k,+d.agd);agSync()}
 else if(d.agl){lvSet(k,d.agl==='max'?'max':+d.agl);agSync()}});
document.addEventListener('input',e=>{const t=e.target;if(!AG||!t.closest||!t.closest('#agb'))return;
 if(t.id==='agr'){lvSet(ALLACT[AG.id].sk,+t.value);agSync();return}
 const key={gv_n:'n',gv_hv:'q',gv_iv:'left'}[t.id];if(!key)return;AG[key]=Math.max(+t.min,Math.floor(+t.value)||0);$('#ago').innerHTML=agOut();document.querySelectorAll(`#agb [data-ags^="${key}:"]`).forEach(x=>x.classList.toggle('on',x.dataset.ags===`${key}:${AG[key]}`))});
/* 等级输入框打完再算，打到一半的「3」不当成 3 级 */
document.addEventListener('change',e=>{if(AG&&e.target.id==='gv_lv'){const k=ALLACT[AG.id].sk;lvSet(k,Math.min(lvCap(k),+e.target.value||0));agSync()}});
function readGoal(){const t=AG.t;if(t==='lv'){const k=ALLACT[AG.id].sk,v=lvPick(k);return v==='max'?{type:'lv',v:lvCap(k),full:1}:{type:'lv',v}}
 return t==='n'?{type:'n',v:AG.n}:t==='have'?{type:'have',item:AG.out,v:AG.q}:t==='item'?{type:'item',item:AG.in,v:AG.left}:{type:'none'}}
