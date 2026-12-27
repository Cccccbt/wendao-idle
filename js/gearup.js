/* ===================== 法宝强化的界面（v0.188.0，规格 46） =====================
   炼器品质看熟练度、升品可融同件、升阶逐项补差价、祭炼转到同部位新件。规则与数值在 core.js
   （qlOf、gearUp、tuInfo、tierUp、jxTo、jxMove），这里只管图标、悬停和弹窗。 */
/* 品质印：一枚菱印，凡良上极用各自的颜色，中间一到四点 */
const qIc=q=>`<svg viewBox="0 0 16 16" class="qic" aria-hidden="true"><path d="M8 1l7 7-7 7-7-7z" fill="${QC[q]}33" stroke="${QC[q]}" stroke-width="1.500" stroke-linejoin="round"/>${[[[8,8]],[[6,8],[10,8]],[[8,5.800],[6,9.200],[10,9.200]],[[8,5.200],[5.200,8],[10.800,8],[8,10.800]]][q].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.200" fill="${QC[q]}"/>`).join('')}</svg>`;
/* 升阶：两级台阶加上箭头；转祭炼：一左一右两支箭 */
const tuI='<svg viewBox="0 0 24 24" class="qic" aria-hidden="true"><path d="M3 21v-5h7v-5h7V6h4v15z" fill="#7fb8f0" stroke="#24506e" stroke-width="1.200" stroke-linejoin="round"/><path d="M6.500 10V3.500M3.800 6l2.700-3 2.700 3" fill="none" stroke="#ffd76a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const jxmI='<svg viewBox="0 0 24 24" class="qic" aria-hidden="true"><path d="M3 8h13M12 3.500L17 8l-5 4.500" fill="none" stroke="#f2b632" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 16H8M12 11.500L7 16l5 4.500" fill="none" stroke="#7fd0b8" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const jxChips=k=>`<span class="guc">${icon('coin')}${fmt(k.gold)}</span><span class="guc">${icon(ITEMS.lingjing.ic,ITEMS.lingjing.c)}${k.lj}</span>`;

/* ---------- 炼器品质 ---------- */
const qlTx=v=>`炼器定品质时，熟练度多算 ${n2(v*QLK)} 级`;
/* 炼器页：四档品质各要几级，说明在悬停 */
const qlLadder=()=>`<div class="qll" data-tipk="ql:">${QN.map((n,q)=>`<span class="vch" style="color:${QC[q]}">${qIc(q)}${n}<small>${bfi('m')}${QLV[q]} 级</small></span>`).join('')}</div>`;
/* 动作卡和悬停：这张方子现在炼出什么品质 */
const qlChip=a=>`<span class="stv qlc" data-tipk="ql:${a.id}" style="color:${QC[qlOf(a.id)]}">${qIc(qlOf(a.id))}现在炼出${QN[qlOf(a.id)]}</span>`;
TIPS.ql=id=>{const a=id&&ALLACT[id],up=qlUp();
 if(a&&qlFix(a)!=null)return tpH(`${qIc(qlFix(a))} 炼出${QN[qlFix(a)]}`,actName(a))+tpP(a.gin?'合铸出来的都是极品。':'这件一世只炼一件，固定上品，不看熟练度；想要极品，用磨石升。');
 const row=QN.map((n,q)=>tpR(`${qIc(q)} ${n}`,`熟练度 ${QLV[q]} 级`,a&&qlOf(id)===q?'':'dim')).join(''),src=sRows('quality',v=>`+${n2(v*QLK)} 级`);
 let h=tpH(a?`${qIc(qlOf(id))} 现在炼出${QN[qlOf(id)]}`:'炼器品质',a?actName(a):'')+tpP(a?'':'品质看这张方子的熟练度，不靠运气。品质只影响属性大小，特效照旧。')+row;
 if(a){const x=qlNext(a);h+=tpR('现在',`${bfi('m')}${mlv(id)}${up?` + ${up}`:''} 级`);if(x)h+=tpR('下一档',`再炼 ${fmt(x.n)} 件出${QN[x.q]}`)}
 if(src.length)h+=stSec('熟练度多算',src,v=>`+${n2(v*QLK)} 级`)+tpP('几处加起来，不满一级的零头不算','dim');
 return h};

/* ---------- 升品 ---------- */
const guN=(id,n)=>tpR(tpI(id,n,has(id,n)),`持有 ${fmt(S.bank[id]||0)}`,has(id,n)?'':'bad');
const guTag=x=>[x.t&&`升到 ${x.t} 阶`,x.jl&&`劫淬 ${x.jl} 次`,(x.mks||[]).length||x.mk?`铭${[...new Set([...(x.mks||[]),x.mk].filter(Boolean))].join('')}`:'',x.jx&&`祭炼 ${x.jx} 层`].filter(Boolean).join(' · ');
TIPS.gup=u=>{const g=gearOf(+u);if(!g||g.q>=3)return '';const c=upCost(g);
 return tpH(`${qIc(g.q+1)} 升到${QN[g.q+1]}`,'全部属性再加一成')+guN(c.k,c.n)+(c.d?`<div class="tts">或融掉闲置的同件，磨石减半</div>`+tpR(`${gArtIc(c.d.b)} ${gName(c.d)}`,guTag(c.d)||'闲置')+guN(c.k,c.m)+tpP('点了再选融不融','hint'):tpP('有闲置的同一件时，可以融掉它，磨石减半','hint'))};
function upAsk(g){const c=upCost(g),h=S.bank[c.k]||0,tg=guTag(c.d),B=c.d.jx?jxBack(c.d):null;
 const btn=(m,ic,t,sub,n)=>`<button class="eqo guo" data-gupm="${g.u}:${m}" ${h>=n?'':'disabled'}>${ic}<span><b>${t}</b><small>${sub}</small></span><em class="guc">${icon(ITEMS[c.k].ic,ITEMS[c.k].c)}${fmt(h)}/${n}</em></button>`;
 modal(`<h3>${gName(g)} 升到${QN[g.q+1]}</h3><div class="eql">${btn(0,`<span class="gic">${icon(ITEMS[c.k].ic,ITEMS[c.k].c)}</span>`,'只用磨石','同件留着',c.n)}${btn(1,gIc(c.d,GEAR[c.d.b].slot),`融掉${gName(c.d)}`,`${tg?`<span class="tno">${tg}</span> `:'磨石减半'}`,c.m)}</div>${tg?`<p class="tool">${[(c.d.mk||(c.d.mks||[]).length)&&'铭刻',c.d.jl&&'劫淬',c.d.t&&'升过的阶位'].filter(Boolean).join('、')?`融掉后${[(c.d.mk||(c.d.mks||[]).length)&&'铭刻',c.d.jl&&'劫淬',c.d.t&&'升过的阶位'].filter(Boolean).join('、')}作废。`:''}${B?`祭炼自动取回 ${jxChips(B)}`:''}</p>`:''}`)}

/* ---------- 升阶 ---------- */
/* 按钮小字：先写缺的那一样，都齐了写白板 */
function tuFace(k){const x=k.lack[0];if(x==='st'||x==='mk')return `<span class="tno">${gCost(k[x].k,S.bank[k[x].k]||0,k[x].n)}</span>`;if(x==='gold')return `<span class="tno">${icon('coin')}${gNum(k.mk.gold)}</span>`;return `${gArtIc(k.id)}${k.d?1:0}/1`}
TIPS.tup=u=>{const g=gearOf(+u),k=g&&tuInfo(g);if(!k)return '';const TN=['','一','二','三','四','五','六'],l=g.jx||0;
 return tpH(`${tuI} 升到${TN[k.t1]}阶`,`品质、铭刻${S.bt>0||l?'、祭炼':''}都带过去`)+tpR(`${gArtIc(k.id)} ${k.d?gName(k.d):GEAR[k.id].n}`,k.d?'吃掉':'没有闲置的',k.d?'':'bad')
 +(k.st?`<div class="tts">${qIc(g.q)} 补品质</div>`+guN(k.st.k,k.st.n):g.q&&k.d?`<div class="tts">${qIc(k.d.q)} 白板品质够，免补磨石</div>`:'')
 +(k.mk?`<div class="tts">${icon('gear','#f2d36b')} 补铭刻</div>`+guN(k.mk.k,k.mk.n)+(k.mk.gold?tpR(`${icon('coin')} 灵石`,fmt(k.mk.gold),S.gold+k.back.gold>=k.mk.gold?'':'bad'):''):'')
 +(l?`<div class="tts">${icon('ding','#f2b632')} 补祭炼</div>`+tpR(`${icon('coin')} 灵石`,fmt(k.pay))+(k.lj>0?tpR(`${icon(ITEMS.lingjing.ic,ITEMS.lingjing.c)} 灵晶`,k.lj):'')+(k.keep<l?tpP(`灵石或灵晶不够补全，祭炼保留到第 ${k.keep} 层${k.lj<0?`，多出的灵晶退 ×${-k.lj}`:''}`,'bad'):''):'')
 +(k.d&&g.q&&k.d.q<g.q?tpP(`拿${QN[g.q]}以上的白板来升，不用补磨石`,'hint'):'')};

/* ---------- 祭炼 ---------- */
TIPS.jx=u=>{const g=gearOf(+u);if(!g)return '';const c=jxCost(g),x=g.jx||0;return tpH(`${icon('ding','#f2b632')} 祭炼到第 ${x+1} 层`,`每层全部属性 +${pct(jxK())}，最多 ${JXMAX} 层`)+tpR(`${icon('coin')} 灵石`,fmt(c.gold),S.gold>=c.gold?'':'bad')+guN('lingjing',c.lj)+(c.cf?tpP(`已用淬锋石省两成灵石，耗一颗`):'')+tpP('换了新装备，可以转过去；卖掉、融掉会自动取回八成灵石和全部灵晶','hint')};
TIPS.jxm=u=>{const g=gearOf(+u);if(!g||!g.jx)return '';return tpH(`${jxmI} 转祭炼`,`现在 ${g.jx} 层`)+tpP('把祭炼转到同部位的另一件，这件归零。灵石折八成，灵晶一颗不少；也可以只取回。')+tpR('取回可得',jxChips(jxBack(g)))+(mkLock()?tpP('首领战中不能转','bad'):'')};
function jxmModal(u){const g=gearOf(u);if(!g||!g.jx)return;if(mkLock()){log('首领战中不能转祭炼','warn');return}
 const L=jxToL(g),row=h=>{const k=jxTo(g,h),ok=k.l>k.l0;return `<button class="eqo guo" data-jxgo="${g.u}:${h.u}" ${ok?'':'disabled'}>${gIc(h,GEAR[h.b].slot)}<span><b style="color:${QC[h.q]}">${gName(h)}${gearFree(h)?'':' <i class="own">身上</i>'}</b><small>${ok&&(k.gold||k.lj)?`还剩 ${jxChips(k)}`:ok?'':'这点祭炼不够再上一层'}</small></span><em class="jxl">${icon('ding','#f2b632')}${k.l0} → ${k.l}</em></button>`};
 modal(`<h3>${jxmI} 转祭炼</h3><div class="guh">${gIc(g,GEAR[g.b].slot)}<b style="color:${QC[g.q]}">${gName(g)}</b><span class="guc">${icon('ding','#f2b632')}${g.jx} 层 → 0</span></div>
<div class="eql jxml">${L.map(row).join('')||`<p class="empty">没有别的${GSLOTN[GEAR[g.b].slot]}可转</p>`}</div>
<div class="eql"><button class="eqo guo" data-jxgo="${g.u}:"><span class="gic">${icon('bag','#d9b07a')}</span><span><b>只取回</b><small>退进储物袋</small></span><em>${jxChips(jxBack(g))}</em></button></div>`,null,'')}
