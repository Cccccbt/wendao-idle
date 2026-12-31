/* ===================== 法宝强化的界面（v0.191.0，规格 46；v0.222.0，规格 69、70） =====================
   炼器炼出来都是凡品、升品只融同件、升阶逐项补差价、祭炼可选养到第几层也能一身一起养、祭炼转到同部位新件。
   规则与数值在 core.js（qlFix、upSame、upPick、gearUp、tuInfo、tierUp、jxNeed、jxAll、jxDo、jxTo、jxMove），这里只管图标、悬停和弹窗。 */
/* 品质印：一枚菱印，凡良上极用各自的颜色，中间一到四点 */
const qIc=q=>`<svg viewBox="0 0 16 16" class="qic" aria-hidden="true"><path d="M8 1l7 7-7 7-7-7z" fill="${QC[q]}33" stroke="${QC[q]}" stroke-width="1.500" stroke-linejoin="round"/>${[[[8,8]],[[6,8],[10,8]],[[8,5.800],[6,9.200],[10,9.200]],[[8,5.200],[5.200,8],[10.800,8],[8,10.800]]][q].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.200" fill="${QC[q]}"/>`).join('')}</svg>`;
/* 升阶：两级台阶加上箭头；转祭炼：一左一右两支箭 */
const tuI='<svg viewBox="0 0 24 24" class="qic" aria-hidden="true"><path d="M3 21v-5h7v-5h7V6h4v15z" fill="#7fb8f0" stroke="#24506e" stroke-width="1.200" stroke-linejoin="round"/><path d="M6.500 10V3.500M3.800 6l2.700-3 2.700 3" fill="none" stroke="#ffd76a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const jxmI='<svg viewBox="0 0 24 24" class="qic" aria-hidden="true"><path d="M3 8h13M12 3.500L17 8l-5 4.500" fill="none" stroke="#f2b632" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 16H8M12 11.500L7 16l5 4.500" fill="none" stroke="#7fd0b8" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const jxChips=k=>`<span class="guc">${icon('coin')}${fmt(k.gold)}</span><span class="guc">${icon(ITEMS.lingjing.ic,ITEMS.lingjing.c)}${k.lj}</span>`;

/* 同件：两枚叠着的菱印，后一枚往前并 */
const sameI='<svg viewBox="0 0 24 24" class="qic" aria-hidden="true"><path d="M8 4l7 8-7 8-7-8z" fill="#7fd0b833" stroke="#7fd0b8" stroke-width="1.600" stroke-linejoin="round"/><path d="M16 4l7 8-7 8-7-8z" fill="#ffd76a" stroke="#8a5a10" stroke-width="1.200" stroke-linejoin="round"/><path d="M5.500 12h6M9.500 9.500l2.500 2.500-2.500 2.500" fill="none" stroke="#fff3c0" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- 炼器品质 ---------- */
/* 炼器页顶上一条：炼出凡品，攒同件一档一档往上升，说明在悬停 */
const qlLadder=()=>`<div class="qll" data-tipk="ql:">${QN.map((n,q)=>`${q?`<i class="qla">${sameI}</i>`:''}<span class="vch" style="color:${QC[q]}">${qIc(q)}${n}<small>${QPN[q]} 件</small></span>`).join('')}</div>`;
/* 动作卡：只有炼出来不是凡品的才写 */
const qlChip=a=>{const q=qlFix(a);return q==null?'':`<span class="stv qlc" data-tipk="ql:${a.id}" style="color:${QC[q]}">${qIc(q)}炼出${QN[q]}</span>`};
TIPS.ql=id=>{const a=id&&ALLACT[id];
 if(a&&qlFix(a)!=null)return tpH(`${qIc(qlFix(a))} 炼出${QN[qlFix(a)]}`,actName(a))+tpP(a.gin?'合铸出来的都是极品。':'这件炼成就是上品，抵 4 件。再炼一件融进去，就是极品。');
 return tpH(`${qIc(3)} 法宝品质`,'')+tpP('炼出来都是凡品。在法宝囊里把闲置的同件融进去就升品，不花别的，必定成功。')+QN.map((n,q)=>tpR(`${qIc(q)} ${n}`,`一共 ${QPN[q]} 件`)).join('')+tpP('融的那件是几品就抵几件，多融的留着算到下一品。','hint')+tpP('珍藏出炉就是上品；一世只给一件的，到手就是极品。','hint')};

/* ---------- 升品 ---------- */
const guN=(id,n)=>tpR(tpI(id,n,has(id,n)),`持有 ${fmt(S.bank[id]||0)}`,has(id,n)?'':'bad');
const guTag=x=>[x.t&&`升到 ${x.t} 阶`,x.jl&&`劫淬 ${x.jl} 次`,(x.mks||[]).length||x.mk?`铭${[...new Set([...(x.mks||[]),x.mk].filter(Boolean))].join('')}`:'',x.jx&&`祭炼 ${x.jx} 层`,x.qp&&`多融 ${x.qp} 件`].filter(Boolean).join(' · ');
/* 同件叫什么：高级法宝写名字，白板写「二阶剑」「二阶发冠」 */
const upNm=g=>upKey(g)===g.b?`「${GEAR[g.b].n}」`:`${SLT[gT(g)]}阶${GEAR[g.b].slot==='weapon'?WT[GEAR[g.b].wt||'剑'].n:GSLOTN[GEAR[g.b].slot]}白板`;
/* 同件从哪来：能炼的给动作，别的写去哪 */
const upAct=g=>{const id=upKey(g)===g.b?g.b:BLKID(GEAR[g.b].slot,gT(g),GEAR[g.b].wt);return Object.values(ALLACT).find(a=>a.gear===id&&!a.gin&&!canDo(a,1))};
const upSrc=g=>{const G=GEAR[g.b];if(G.old)return '这种已经不再出产，只能融手上有的';if(upKey(g)!==g.b){const a=Object.values(ALLACT).find(a=>a.gear===BLKID(G.slot,gT(g),G.wt));return a?`炼器 ${a.lv} 级能炼`:''}const a=Object.values(ALLACT).find(a=>a.gear===g.b&&!a.gin);return a?`${SK[a.sk].n} ${a.lv} 级能炼`:gearSrc(g.b).t};
TIPS.gup=u=>{const g=gearOf(+u);if(!g||g.q>=3)return '';const h=upHave(g),n=upNeed(g),ok=h>=n;
 return tpH(`${qIc(g.q+1)} 升到${QN[g.q+1]}`,`再融 ${n} 件同件`)+tpR(`${gArtIc(g.b)} ${upNm(g)}`,`闲置的抵 ${h} 件`,ok?'':'bad')+(g.qp?tpP(`已经多融了 ${g.qp} 件`,'hint'):'')+gDiff(g,{q:g.q+1})+tpP(ok?'点开选融哪几件，也可以一次升到更高':`还差 ${n-h} 件${upSrc(g)?'：'+upSrc(g):''}`,ok?'hint':'')};
/* 升品弹窗：上面七个点（良 2、上 4、极 7），点品阶一次选够，也能一件件点；下面写升完的数和会没的东西 */
let UPM=null;
function upOpen(u){const g=gearOf(u);if(!g||g.q>=3)return;let q=g.q+1;for(let i=3;i>g.q;i--)if(upPick(g,i)){q=i;break}UPM={u,us:(upPick(g,q)||[]).map(x=>x.u)};upShow()}
function upShow(){const g=UPM&&gearOf(UPM.u);if(!g)return;const L=upSame(g),pick=L.filter(x=>UPM.us.includes(x.u)),n0=gearN(g),n1=n0+pick.reduce((a,x)=>a+gearN(x),0),k=qpAt(n1),up=k.q>g.q,used=pick.filter(gearPut),B=used.reduce((o,x)=>{const b=jxBack(x);o.gold+=b.gold;o.lj+=b.lj;return o},{gold:0,lj:0}),A=upAct(g),all=n0+L.reduce((a,x)=>a+gearN(x),0),miss=Math.max(0,7-all),src=upSrc(g);
 const dot=i=>`<i class="${i<=n0?'on':i<=n1?'nw':''}"></i>`,seg=q=>{const from=q?QPN[q-1]+1:1,ok=q>g.q&&!!upPick(g,q,true);return `<button type="button" class="upq${k.q===q?' on':''}${q<=g.q?' done':''}" data-upq="${q}" ${ok?'':'disabled'} style="--c:${QC[q]}"${tipA(q<=g.q?(q===g.q?'现在就是这一品':'已经过了'):`一共 ${QPN[q]} 件，再融 ${upNeed(g,q)} 件${ok?'\n点一下选够':'\n手上的同件不够'}`)}><span class="upd">${Array.from({length:QPN[q]-from+1},(_,j)=>dot(from+j)).join('')}</span><b>${qIc(q)}${QN[q]}</b></button>`};
 modal(`<h3>${sameI} 融同件升品</h3><div class="guh">${gIc(g,GEAR[g.b].slot)}<b style="color:${QC[g.q]}">${gName(g)}</b><span class="guc"${tipA(`${QN[g.q]}算 ${QPN[g.q]} 件${g.qp?`，另外多融了 ${g.qp} 件`:''}`)}>抵 ${n0} 件</span></div><div class="ups">${[0,1,2,3].map(seg).join('')}</div>
<div class="upl">${L.map(x=>{const on=UPM.us.includes(x.u),t=guTag(x);return `<button type="button" class="upt${on?' on':''}" data-upt="${x.u}" aria-pressed="${on}"${tipA(`${gName(x)}\n抵 ${gearN(x)} 件${t?'\n养过：'+t:''}`)}>${gIc(x,GEAR[x.b].slot)}<b style="color:${QC[x.q]}">${QN[x.q]}</b><small>${gearN(x)} 件</small>${gearPut(x)?`<em>养过</em>`:''}</button>`}).join('')||`<p class="empty">手上没有闲置的${upNm(g)}</p>`}</div>
${pick.length?`<div class="upr">${up?`<div class="tts">${qIc(g.q)}${QN[g.q]} 到 ${qIc(k.q)}${QN[k.q]}</div>${gDiff(g,{q:k.q})}`:tpP(`还不够升品，再融 ${QPN[k.q+1]-n1} 件到${QN[k.q+1]}`,'hint')}${k.qp?tpR(`${sameI} 多出的留着算到下一品`,`${k.qp} 件`):''}${k.over?tpP(`到极品只要 7 件，多出的 ${k.over} 件作废`,'bad'):''}${used.length?tpP(`养过的会没：${used.map(x=>`${gNm(x)}（${guTag(x)}）`).join('、')}`,'bad'):''}${B.gold||B.lj?tpR('祭炼自动取回',jxChips(B)):''}</div>`:''}
${miss?`<div class="upm"${tipA(src)}>${gArtIc(g.b)}<span>升到极品还差 <b>${miss}</b> 件${A?'':`<small>${src}</small>`}</span>${A?`<button type="button" class="btn sm apb" data-upap="${A.id}">${API}安排生产</button>`:''}</div>`:''}
<div class="acts"><button type="button" class="btn pri" data-upgo="1" ${pick.length?'':'disabled'}>${pick.length?(up?`融掉 ${pick.length} 件，升到${QN[k.q]}`:`融掉 ${pick.length} 件`):'选要融的'}</button></div>`)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-upq],[data-upt],[data-upgo],[data-upap],[data-jxn],[data-jxok],[data-jxan],[data-jxaok]');if(!b||b.disabled)return;const d=b.dataset;e.stopPropagation();const close=()=>{$('#modal').hidden=true;force=true};
 if(d.upq){const g=gearOf(UPM.u);UPM.us=(upPick(g,+d.upq,true)||[]).map(x=>x.u);upShow()}
 else if(d.upt){const u=+d.upt;UPM.us=UPM.us.includes(u)?UPM.us.filter(x=>x!==u):[...UPM.us,u];upShow()}
 else if(d.upgo){const m=UPM;UPM=null;close();gearUp(m.u,m.us)}
 else if(d.upap){const g=gearOf(UPM.u),a=ALLACT[d.upap],n=Math.max(1,Math.ceil((7-gearN(g)-upHave(g))/QPN[qlFix(a)||0]));apOpen(a.id,{type:'n',v:n},'')}
 else if(d.jxn){JXM.to=+d.jxn;jxShow()}else if(d.jxok){const m=JXM;close();jxGear(m.u,m.to)}
 else if(d.jxan){JXA=+d.jxan;jxaShow()}else if(d.jxaok){const L=jxAll(JXA).L;close();jxDo(L)}});

/* ---------- 升阶 ---------- */
/* 按钮小字：先写缺的那一样，都齐了写白板 */
function tuFace(k){const x=k.lack[0];if(x==='mk')return `<span class="tno">${gCost(k.mk.k,S.bank[k.mk.k]||0,k.mk.n)}</span>`;if(x==='gold')return `<span class="tno">${icon('coin')}${gNum(k.mk.gold)}</span>`;return `${gArtIc(k.id)}${k.d?1:0}/1`}
/* 升阶以后是什么样：祭炼按带得过去的算，白板品质更高就取高的 */const tuTo=(g,k)=>({t:k.t1,q:Math.max(g.q,k.d?k.d.q:0),jx:k.keep==null?g.jx:k.keep});
TIPS.tup=u=>{const g=gearOf(+u),k=g&&tuInfo(g);if(!k)return '';const TN=['','一','二','三','四','五','六'],l=g.jx||0;
 return tpH(`${tuI} 升到${TN[k.t1]}阶`,'')+tpP(`品质、铭刻${S.bt>0||l?'、祭炼':''}都带过去`)+gDiff(g,tuTo(g,k))+tpR(`${gArtIc(k.id)} ${k.d?gName(k.d):GEAR[k.id].n}`,k.d?'吃掉':'没有闲置的',k.d?'':'bad')
 +(k.d&&k.d.q>g.q?tpP(`这件白板是${QN[k.d.q]}，升完就是${QN[k.d.q]}`,'hint'):'')
 +(k.mk?`<div class="tts">${icon('gear','#f2d36b')} 补铭刻</div>`+guN(k.mk.k,k.mk.n)+(k.mk.gold?tpR(`${icon('coin')} 灵石`,fmt(k.mk.gold),S.gold+k.back.gold>=k.mk.gold?'':'bad'):''):'')
 +(l?`<div class="tts">${icon('ding','#f2b632')} 补祭炼</div>`+tpR(`${icon('coin')} 灵石`,fmt(k.pay))+(k.cf?tpR(`${icon(ITEMS.cuifeng.ic,ITEMS.cuifeng.c)} 淬锋石 ×${k.cf}`,`省 ${fmt(k.save)} 灵石`):'')+(k.lj>0?tpR(`${icon(ITEMS.lingjing.ic,ITEMS.lingjing.c)} 灵晶`,k.lj):'')+(k.keep<l?tpP(`灵石或灵晶不够补全，祭炼保留到第 ${k.keep} 层${k.lj<0?`，多出的灵晶退 ×${-k.lj}`:''}`,'bad'):''):'')
 +(k.lose&&k.lose.length?tpP(`白板上的${k.lose.join('、')}会没`,'bad'):'')};

/* ---------- 祭炼 ---------- */
TIPS.jx=u=>{const g=gearOf(+u);if(!g)return '';const x=g.jx||0,k=jxCost(g),t=jxTop(g);return tpH(`${icon('ding','#f2b632')} 祭炼到第 ${x+1} 层`,`最多 ${JXMAX} 层`)+gDiff(g,{jx:x+1})+jxPayH(k)+(jxHalf(g)?tpP(`一二阶祭炼的灵晶 ×${n2(JXK)}`,'hint'):'')+(g.jl?tpP(`劫淬过 ${g.jl} 次，另算，不占祭炼的层`,'hint'):'')+tpP(t>x+1?`点开选祭到第几层，灵石灵晶够到第 ${t} 层`:'点开选祭到第几层','hint')+tpP('前五层每层贵六成，第六层起每层贵两成半。卖掉、融掉会自动取回八成灵石和全部灵晶','hint')};
const jxPayH=k=>tpR(`${icon('coin')} 灵石`,`${fmt(k.gold)}（有 ${fmt(S.gold)}）`,S.gold>=k.gold?'':'bad')+guN('lingjing',k.lj)+(k.cf?tpR(`${icon(ITEMS.cuifeng.ic,ITEMS.cuifeng.c)} 淬锋石 ×${k.cf}`,`省 ${fmt(k.save)} 灵石`):'');
/* 十格：点到第几层就祭到第几层 */
const jxCells=(on,to,at,ok)=>`<div class="jxc" role="group" aria-label="祭到第几层">${Array.from({length:JXMAX},(_,i)=>i+1).map(i=>`<button type="button" class="${i<=on?'on':i<=to?'nw':''}" data-${at}="${i}" ${i<=on?'disabled':''}${ok(i)?'':' data-no="1"'} aria-label="第 ${i} 层">${i}</button>`).join('')}</div>`;
let JXM=null,JXA=0;
/* 祭炼弹窗：默认停在付得起的最高一层，一层都付不起就停在下一层 */
function jxOpen(u){const g=gearOf(u);if(!g||S.bt<1||(g.jx||0)>=JXMAX)return;JXM={u,to:Math.max(jxTop(g),(g.jx||0)+1)};jxShow()}
function jxShow(){const g=JXM&&gearOf(JXM.u);if(!g)return;const x=g.jx||0,k=jxNeed([[g,JXM.to]]),ok=jxCan(k),t=jxTop(g);
 modal(`<h3>${icon('ding','#f2b632')} 祭炼</h3><div class="guh">${gIc(g,GEAR[g.b].slot)}<b style="color:${QC[g.q]}">${gName(g)}</b><span class="guc">${icon('ding','#f2b632')}${x} → ${JXM.to} 层</span></div>${jxCells(x,JXM.to,'jxn',i=>i<=t)}<div class="upr">${gDiff(g,{jx:JXM.to})}<div class="tts">${k.n} 层一共</div>${jxPayH(k)}</div><div class="acts"><button type="button" class="btn pri" data-jxok="1" ${ok?'':'disabled'}>${ok?`祭炼到第 ${JXM.to} 层`:S.gold<k.gold?'灵石不够':'灵晶不够'}</button></div>`)}
/* 全身祭炼：身上不到这一层的都补上来，付不起就从最低的往上补到哪算哪 */
const jxaL=()=>SLOTS.map(eqG).filter(Boolean);
const jxaBtn=()=>S.bt<1?'':`<button type="button" class="btn sm jxab" data-jxall="1" ${jxaL().some(g=>(g.jx||0)<JXMAX)?'':'disabled'}${tipA('全身祭炼\n选祭到第几层，身上不到的一起补上来，先补层数最低的')}>${icon('ding','#f2b632')}全身祭炼</button>`;
function jxaOpen(){const L=jxaL(),lo=Math.min(...L.map(g=>g.jx||0));if(!L.length||lo>=JXMAX)return;let n=lo+1;for(let i=JXMAX;i>lo;i--)if(jxAll(i).full){n=i;break}JXA=n;jxaShow()}
function jxaShow(){const all=jxaL(),lo=Math.min(...all.map(g=>g.jx||0)),p=jxAll(JXA),to=new Map(p.L.map(([g,l])=>[g.u,l])),k=jxNeed(p.L),F=jxNeed(all.filter(g=>(g.jx||0)<JXA).map(g=>[g,JXA])),ok=k.n>0;
 modal(`<h3>${icon('ding','#f2b632')} 全身祭炼</h3>${jxCells(lo,JXA,'jxan',i=>jxAll(i).full)}<div class="jxl9">${all.map(g=>{const a=g.jx||0,b=to.has(g.u)?to.get(g.u):a;return `<div class="${b>a?'':'off'}" data-tipk="st:g:${g.u}">${gIc(g,GEAR[g.b].slot)}<b>${GSLOTN[GEAR[g.b].slot]}</b><small>${b>a?`${a} → <u>${b}</u>`:a}</small></div>`}).join('')}</div>
<div class="upr">${p.full?'':tpR(`${icon('ding','#f2b632')} 全到第 ${JXA} 层要`,jxChips(F),'bad')+tpP(k.n?'付不起全部，先补层数最低的，补到上面这样':'一层都付不起','bad')}${k.n?`<div class="tts">这次 ${p.L.filter(([g,l])=>l>(g.jx||0)).length} 件 ${k.n} 层</div>${jxPayH(k)}`:''}</div><div class="acts"><button type="button" class="btn pri" data-jxaok="1" ${ok?'':'disabled'}>${ok?p.full?`全到第 ${JXA} 层`:'先补到这样':S.gold<F.gold?'灵石不够':'灵晶不够'}</button></div>`)}
TIPS.jxm=u=>{const g=gearOf(+u);if(!g||!g.jx)return '';return tpH(`${jxmI} 转祭炼`,`现在 ${g.jx} 层`)+tpP('把祭炼转到同部位的另一件，这件归零。灵石折八成，灵晶一颗不少；也可以只取回。')+tpR('取回可得',jxChips(jxBack(g)))+(mkLock()?tpP('首领战中不能转','bad'):'')};
function jxmModal(u){const g=gearOf(u);if(!g||!g.jx)return;if(mkLock()){log('首领战中不能转祭炼','warn');return}
 const L=jxToL(g),row=h=>{const k=jxTo(g,h),ok=k.l>k.l0;return `<button class="eqo guo" data-jxgo="${g.u}:${h.u}" ${ok?'':'disabled'}>${gIc(h,GEAR[h.b].slot)}<span><b style="color:${QC[h.q]}">${gName(h)}${gearFree(h)?'':' <i class="own">身上</i>'}</b><small>${ok&&(k.gold||k.lj)?`还剩 ${jxChips(k)}`:ok?'':'这点祭炼不够再上一层'}</small></span><em class="jxl">${icon('ding','#f2b632')}${k.l0} → ${k.l}</em></button>`};
 modal(`<h3>${jxmI} 转祭炼</h3><div class="guh">${gIc(g,GEAR[g.b].slot)}<b style="color:${QC[g.q]}">${gName(g)}</b><span class="guc">${icon('ding','#f2b632')}${g.jx} 层 → 0</span></div>
<div class="eql jxml">${L.map(row).join('')||`<p class="empty">没有别的${GSLOTN[GEAR[g.b].slot]}可转</p>`}</div>
<div class="eql"><button class="eqo guo" data-jxgo="${g.u}:"><span class="gic">${icon('bag','#d9b07a')}</span><span><b>只取回</b><small>退进储物袋</small></span><em>${jxChips(jxBack(g))}</em></button></div>`,null,'')}
