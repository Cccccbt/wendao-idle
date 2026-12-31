/* ===================== 法宝强化的界面（v0.191.0，规格 46） =====================
   炼器炼出来都是凡品、升品可融同件、升阶逐项补差价、祭炼转到同部位新件。规则与数值在 core.js
   （qlFix、gearUp、tuInfo、tierUp、jxTo、jxMove），这里只管图标、悬停和弹窗。 */
/* 品质印：一枚菱印，凡良上极用各自的颜色，中间一到四点 */
const qIc=q=>`<svg viewBox="0 0 16 16" class="qic" aria-hidden="true"><path d="M8 1l7 7-7 7-7-7z" fill="${QC[q]}33" stroke="${QC[q]}" stroke-width="1.500" stroke-linejoin="round"/>${[[[8,8]],[[6,8],[10,8]],[[8,5.800],[6,9.200],[10,9.200]],[[8,5.200],[5.200,8],[10.800,8],[8,10.800]]][q].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.200" fill="${QC[q]}"/>`).join('')}</svg>`;
/* 升阶：两级台阶加上箭头；转祭炼：一左一右两支箭 */
const tuI='<svg viewBox="0 0 24 24" class="qic" aria-hidden="true"><path d="M3 21v-5h7v-5h7V6h4v15z" fill="#7fb8f0" stroke="#24506e" stroke-width="1.200" stroke-linejoin="round"/><path d="M6.500 10V3.500M3.800 6l2.700-3 2.700 3" fill="none" stroke="#ffd76a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const jxmI='<svg viewBox="0 0 24 24" class="qic" aria-hidden="true"><path d="M3 8h13M12 3.500L17 8l-5 4.500" fill="none" stroke="#f2b632" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 16H8M12 11.500L7 16l5 4.500" fill="none" stroke="#7fd0b8" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const jxChips=k=>`<span class="guc">${icon('coin')}${fmt(k.gold)}</span><span class="guc">${icon(ITEMS.lingjing.ic,ITEMS.lingjing.c)}${k.lj}</span>`;

/* ---------- 炼器品质 ---------- */
const qlTx=v=>`升品时磨石效力 +${pct(v*QLK)}`;
/* 炼器页顶上一条：炼出凡品，一档一档往上升，说明在悬停 */
const qlLadder=()=>`<div class="qll" data-tipk="ql:">${QN.map((n,q)=>`${q?`<i class="qla">${tuI}</i>`:''}<span class="vch" style="color:${QC[q]}">${qIc(q)}${n}<small>${q?`防血 +${q*10}%`:'炼成'}</small></span>`).join('')}</div>`;
/* 动作卡：只有炼出来不是凡品的才写 */
const qlChip=a=>{const q=qlFix(a);return q==null?'':`<span class="stv qlc" data-tipk="ql:${a.id}" style="color:${QC[q]}">${qIc(q)}炼出${QN[q]}</span>`};
const qlSrc=()=>{const src=sRows('quality',v=>`+${pct(v*QLK)}`);return src.length?stSec('磨石效力',src,v=>`+${pct(v*QLK)}`)+tpP(`合计 +${pct(qlDiv()-1)}：升品要的磨石 ÷ ${n2(qlDiv())}，进一，最少一颗`,'dim')+tpP(`炼器品质每 1% 折成磨石效力 ${pct(QLK*.01)}`,'dim'):''};
TIPS.ql=id=>{const a=id&&ALLACT[id];
 if(a&&qlFix(a)!=null)return tpH(`${qIc(qlFix(a))} 炼出${QN[qlFix(a)]}`,actName(a))+tpP(a.gin?'合铸出来的都是极品。':'这件一世只炼一件，炼成就是上品；想要极品，用磨石升。');
 return tpH(`${qIc(3)} 法宝品质`,'')+tpP('炼出来都是凡品，在法宝囊里用磨石升品，必定成功。每升一品，兵器、法器、玉佩、护腕、灵戒的伤害再加 3%，防御、气血再加一成，发冠、法器、护腕的准头再加 10%，特效照旧。')+tpP('珍藏例外，出炉就是上品。','hint')+tpP('同一件多炼一件，升品时融掉它，磨石减半。','hint')+qlSrc()};

/* ---------- 升品 ---------- */
const guN=(id,n)=>tpR(tpI(id,n,has(id,n)),`持有 ${fmt(S.bank[id]||0)}`,has(id,n)?'':'bad');
const guTag=x=>[x.t&&`升到 ${x.t} 阶`,x.jl&&`劫淬 ${x.jl} 次`,(x.mks||[]).length||x.mk?`铭${[...new Set([...(x.mks||[]),x.mk].filter(Boolean))].join('')}`:'',x.jx&&`祭炼 ${x.jx} 层`].filter(Boolean).join(' · ');
/* 发冠、法器、护腕：准头从多少到多少 */const accTo=(g,o)=>{const a=gAcc(g);return a?tpR(`${asi(ACCI[GEAR[g.b].slot])}${gAccN(g)}`,`+${hN(a)} 到 +${hN(gAcc({...g,...o}))}`):''};
TIPS.gup=u=>{const g=gearOf(+u);if(!g||g.q>=3)return '';const c=upCost(g);
 return tpH(`${qIc(g.q+1)} 升到${QN[g.q+1]}`,gHasD(g.b)?`伤害 ${wlP(wlG(g))} 到 ${wlP(wlGto(g,{q:g.q+1}))}`:'')+tpP(gHasD(g.b)?'防御、气血再加一成':'防御、气血、闪避再加一成')+accTo(g,{q:g.q+1})+guN(c.k,c.n)+(c.d?`<div class="tts">或融掉闲置的同件，磨石减半</div>`+tpR(`${gArtIc(c.d.b)} ${gName(c.d)}`,guTag(c.d)||'闲置')+guN(c.k,c.m)+tpP('点了再选融不融','hint'):tpP(c.n>c.m?'有闲置的同一件时，可以融掉它，磨石减半':'只要一颗磨石，不用融同件','hint'))+(c.n<c.b?tpP(`原要 ${c.b} 颗，磨石效力 +${pct(qlDiv()-1)} 省了 ${c.b-c.n} 颗`,'dim'):'')};
function upAsk(g){const c=upCost(g),h=S.bank[c.k]||0,tg=guTag(c.d),B=c.d.jx?jxBack(c.d):null;
 const btn=(m,ic,t,sub,n)=>`<button class="eqo guo" data-gupm="${g.u}:${m}" ${h>=n?'':'disabled'}>${ic}<span><b>${t}</b><small>${sub}</small></span><em class="guc">${icon(ITEMS[c.k].ic,ITEMS[c.k].c)}${fmt(h)}/${n}</em></button>`;
 modal(`<h3>${gName(g)} 升到${QN[g.q+1]}</h3><div class="eql">${btn(0,`<span class="gic">${icon(ITEMS[c.k].ic,ITEMS[c.k].c)}</span>`,'只用磨石','同件留着',c.n)}${btn(1,gIc(c.d,GEAR[c.d.b].slot),`融掉${gName(c.d)}`,`${tg?`<span class="tno">${tg}</span> `:'磨石减半'}`,c.m)}</div>${tg?`<p class="tool">${[(c.d.mk||(c.d.mks||[]).length)&&'铭刻',c.d.jl&&'劫淬',c.d.t&&'升过的阶位'].filter(Boolean).join('、')?`融掉后${[(c.d.mk||(c.d.mks||[]).length)&&'铭刻',c.d.jl&&'劫淬',c.d.t&&'升过的阶位'].filter(Boolean).join('、')}作废。`:''}${B?`祭炼自动取回 ${jxChips(B)}`:''}</p>`:''}`)}

/* ---------- 升阶 ---------- */
/* 按钮小字：先写缺的那一样，都齐了写白板 */
function tuFace(k){const x=k.lack[0];if(x==='st'||x==='mk')return `<span class="tno">${gCost(k[x].k,S.bank[k[x].k]||0,k[x].n)}</span>`;if(x==='gold')return `<span class="tno">${icon('coin')}${gNum(k.mk.gold)}</span>`;return `${gArtIc(k.id)}${k.d?1:0}/1`}
/* 升阶以后这一件的伤害：祭炼按带得过去的算 */const tuDmg=(g,k)=>wlGto(g,{t:k.t1,jx:k.keep==null?g.jx:k.keep});
TIPS.tup=u=>{const g=gearOf(+u),k=g&&tuInfo(g);if(!k)return '';const TN=['','一','二','三','四','五','六'],l=g.jx||0;
 return tpH(`${tuI} 升到${TN[k.t1]}阶`,gHasD(g.b)?`伤害从 ${wlP(wlG(g))} 到 ${wlP(tuDmg(g,k))}`:'')+tpP(`品质、铭刻${S.bt>0||l?'、祭炼':''}都带过去，防御、气血换成高一阶的底`)+accTo(g,{t:k.t1,jx:k.keep==null?g.jx:k.keep})+tpR(`${gArtIc(k.id)} ${k.d?gName(k.d):GEAR[k.id].n}`,k.d?'吃掉':'没有闲置的',k.d?'':'bad')
 +(k.st?`<div class="tts">${qIc(g.q)} 补品质</div>`+guN(k.st.k,k.st.n):g.q&&k.d?`<div class="tts">${qIc(k.d.q)} 白板品质够，免补磨石</div>`:'')
 +(k.mk?`<div class="tts">${icon('gear','#f2d36b')} 补铭刻</div>`+guN(k.mk.k,k.mk.n)+(k.mk.gold?tpR(`${icon('coin')} 灵石`,fmt(k.mk.gold),S.gold+k.back.gold>=k.mk.gold?'':'bad'):''):'')
 +(l?`<div class="tts">${icon('ding','#f2b632')} 补祭炼</div>`+tpR(`${icon('coin')} 灵石`,fmt(k.pay))+(k.cf?tpR(`${icon(ITEMS.cuifeng.ic,ITEMS.cuifeng.c)} 淬锋石 ×${k.cf}`,`省 ${fmt(k.save)} 灵石`):'')+(k.lj>0?tpR(`${icon(ITEMS.lingjing.ic,ITEMS.lingjing.c)} 灵晶`,k.lj):'')+(k.keep<l?tpP(`灵石或灵晶不够补全，祭炼保留到第 ${k.keep} 层${k.lj<0?`，多出的灵晶退 ×${-k.lj}`:''}`,'bad'):''):'')
 +(k.d&&g.q&&k.d.q<g.q?tpP(`拿${QN[g.q]}以上的白板来升，不用补磨石`,'hint'):'')};

/* ---------- 祭炼 ---------- */
TIPS.jx=u=>{const g=gearOf(+u);if(!g)return '';const c=jxCost(g),x=g.jx||0;return tpH(`${icon('ding','#f2b632')} 祭炼到第 ${x+1} 层`,gHasD(g.b)?`伤害 ${wlP(wlG(g))} 到 ${wlP(wlGto(g,{jx:x+1}))}`:'')+tpP(`防御、气血每层 +${pct(jxK())}，最多 ${jxCap(g)} 层${g.jl?`（劫淬 ${g.jl} 次，当作 ${g.jl} 层祭炼）`:''}`)+accTo(g,{jx:x+1})+tpR(`${icon('coin')} 灵石`,fmt(c.gold),S.gold>=c.gold?'':'bad')+guN('lingjing',c.lj)+(jxHalf(g)?tpP(`一二阶祭炼的灵晶 ×${n2(JXK)}`,'hint'):'')+(c.cf?tpP(`已用淬锋石省两成灵石，耗一颗`):'')+tpP('换了新装备，可以转过去；卖掉、融掉会自动取回八成灵石和全部灵晶','hint')};
TIPS.jxm=u=>{const g=gearOf(+u);if(!g||!g.jx)return '';return tpH(`${jxmI} 转祭炼`,`现在 ${g.jx} 层`)+tpP('把祭炼转到同部位的另一件，这件归零。灵石折八成，灵晶一颗不少；也可以只取回。')+tpR('取回可得',jxChips(jxBack(g)))+(mkLock()?tpP('首领战中不能转','bad'):'')};
function jxmModal(u){const g=gearOf(u);if(!g||!g.jx)return;if(mkLock()){log('首领战中不能转祭炼','warn');return}
 const L=jxToL(g),row=h=>{const k=jxTo(g,h),ok=k.l>k.l0;return `<button class="eqo guo" data-jxgo="${g.u}:${h.u}" ${ok?'':'disabled'}>${gIc(h,GEAR[h.b].slot)}<span><b style="color:${QC[h.q]}">${gName(h)}${gearFree(h)?'':' <i class="own">身上</i>'}</b><small>${ok&&(k.gold||k.lj)?`还剩 ${jxChips(k)}`:ok?'':'这点祭炼不够再上一层'}</small></span><em class="jxl">${icon('ding','#f2b632')}${k.l0} → ${k.l}</em></button>`};
 modal(`<h3>${jxmI} 转祭炼</h3><div class="guh">${gIc(g,GEAR[g.b].slot)}<b style="color:${QC[g.q]}">${gName(g)}</b><span class="guc">${icon('ding','#f2b632')}${g.jx} 层 → 0</span></div>
<div class="eql jxml">${L.map(row).join('')||`<p class="empty">没有别的${GSLOTN[GEAR[g.b].slot]}可转</p>`}</div>
<div class="eql"><button class="eqo guo" data-jxgo="${g.u}:"><span class="gic">${icon('bag','#d9b07a')}</span><span><b>只取回</b><small>退进储物袋</small></span><em>${jxChips(jxBack(g))}</em></button></div>`,null,'')}
