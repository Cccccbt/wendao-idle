/* ---- v0.88 培养线（规格 05C）：提纯、淬骨、改命、异变、特殊体质、混沌灵根、先天道体 ----
   全部按「事迹 + 材料」，没有任何几率。灵根培养在灵根弹窗里，根骨与体质培养在炼体页。 */
function gwS(){S.gw=S.gw||{jp:{},sui:0,awk:{},old:{mut:{},body:{}}};const g=S.gw;g.jp=g.jp||{};g.awk=g.awk||{};g.ry=g.ry||{};g.gy=g.gy||{};g.old=g.old||{mut:{},body:{}};S.guP=S.guP||{};S.rootP=S.rootP||{};return g}
function gwAwk(e){const g=gwS();g.awk[e]=(g.awk[e]||0)+1}
const gwHave=id=>id==='gold'?S.gold:(S.bank[id]||0);
/* cost = {bt, items:{id:n}, gold} → 是否付得起 */
function gwCan(c){if(!c)return false;if(S.bt<(c.bt||0))return false;for(const id in c.items)if(gwHave(id)<c.items[id])return false;return S.gold>=(c.gold||0)}
function gwPay(c){for(const id in c.items)add(id,-c.items[id]);S.gold-=c.gold||0}
/* 材料清单：缺的标红并写来源 */
function gwList(c){const o=[];for(const id in c.items){const h=gwHave(id),n=c.items[id],ok=h>=n;o.push(`<span class="${ok?'gwok':'gwno'}"${ITEMS[id]?` data-tipk="item:${id}"`:''}>${ITEMS[id]?icon(ITEMS[id].ic,ITEMS[id].c)+ITEMS[id].n:id} ${fmt(Math.min(h,n))}/${fmt(n)}${ok?'':GSRC[id]?`<small>（${GSRC[id]}）</small>`:''}</span>`)}
if(c.gold)o.push(`<span class="${S.gold>=c.gold?'gwok':'gwno'}">灵石 ${fmt(c.gold)}</span>`);if(c.bt&&S.bt<c.bt)o.push(`<span class="gwno">${REALMS[c.bt].n}开放</span>`);return o.join(' · ')}
const gwBtn=(key,c,lab,extra='')=>`<button class="btn sm ${gwCan(c)?'gold':''}" data-gw="${key}" ${gwCan(c)?'':'disabled'} ${extra}>${lab}</button>`;
const gwTier=()=>Math.min(Math.max(S.bt,1),4)-1; /* 同阶灵材：按当前境界，炼气按筑基算 */
/* 提纯与淬骨：第 i 次在 筑基/金丹/元婴 开放 */
function puriCost(e){const i=(S.rootP||{})[e]||0;if(i>=3)return null;return {bt:i+1,items:{[GROW.lc[i]]:GROW.n[i],[JPOF[e]]:1},gold:GROW.gold[i]}}
function cuiCost(m){const i=(S.guP||{})[m]||0;if(i>=3)return null;return {bt:i+1,items:{[GROW.gc[i]]:GROW.n[i],[GROW.yd[i]]:5},gold:GROW.gold[i]}}
const jpCraftCost=()=>({bt:1,items:{[GROW.lc[gwTier()]]:GROW.jpCraft}});
const suiCraftCost=()=>({bt:1,items:{[GROW.lc[gwTier()]]:GROW.suiCraft}});
/* v0.113 添系（引灵）、添门（通脉）筑基开放；按已有系数（门数）阶梯涨价：添第二/三/四/五系为基准 1/2/3/4 倍，添第二/三/四门 1/2/3 倍；材料用当前境界的灵材、骨材 */
const yinlingCost=e=>{const k=Math.max(1,(S.root||[]).length);return {bt:1,items:{[JPOF[e]]:GROW.yinling.jp*k,[GROW.lc[gwTier()]]:GROW.yinling.n*k}}};
const yijinCost=()=>({bt:2,items:{[GROW.yijin.m]:GROW.yijin.n,xisui:1}});
const tongmaiCost=()=>{const k=Math.max(1,(S.gu||[]).length);return {bt:1,items:{[GROW.gc[gwTier()]]:GROW.tongmai.n*k,[GROW.tmBy[gwTier()]]:k}}};
/* v0.113 灵根圆满（取代异变）：原异变的事迹 + 该系灵髓 1 + 该系已提纯两次；奖励 = 本系招牌加强一档。前世觉醒过该系异变或圆满过的，事迹减半 */
const ryHad=()=>[...new Set([...(S.meta.mutHad||[]),...(S.meta.ryHad||[])])];
const mutNeed=e=>Math.ceil(MUTAW[e].n/(ryHad().includes(e)?2:1));
const mutProg=e=>{let p=0;try{p=MUTAW[e].p()}catch(x){}return Math.min(p,mutNeed(e))};
const mutCost=e=>({bt:2,items:{[SUIOF[e]]:1}});
const ryOn=e=>!!(gwS().ry[e])&&S.root.includes(e);
const ryOk=e=>!isHundun()&&S.root.includes(e)&&!gwS().ry[e]&&mutProg(e)>=mutNeed(e)&&((S.rootP||{})[e]||0)>=GROW.mutTi&&gwCan(mutCost(e));
const mutOk=ryOk;
/* 根骨圆满（取代特殊体质）：沿用该门对应体质的事迹与首领本源 3 + 该门淬骨两次；奖励 = 本门招牌加强一档。前世炼成过该门体质或圆满过的，事迹减半 */
const gyyHad=m=>(S.meta.gyHad||[]).includes(m)||(S.meta.bodyHad||[]).some(id=>TZREQ[id]&&TZREQ[id][0]===m);
const gyyNeedP=m=>{const id=GYTZ[m];let p=0;try{p=HOUTZ[id].p(S)}catch(e){}return Math.min(1,p*(gyyHad(m)?2:1))};
const gyyCost=m=>({bt:2,items:{['by_'+TZREQ[GYTZ[m]][1]]:GROW.tzBy}});
const gyyOn=m=>!!(gwS().gy[m])&&guHas(m);
const gyyOk=m=>guHas(m)&&!gwS().gy[m]&&gyyNeedP(m)>=1&&((S.guP||{})[m]||0)>=GROW.tzCui&&gwCan(gyyCost(m));
/* 百艺类体质仍可炼成（事迹 + 首领本源 + 任一门淬骨两次） */
const tzCost=id=>({bt:2,items:{['by_'+TZREQ[id][1]]:GROW.tzBy}});
const tzCuiOk=id=>{const m=TZREQ[id][0],P=S.guP||{};return m?(P[m]||0)>=GROW.tzCui:MENS.some(x=>(P[x]||0)>=GROW.tzCui)};
const tzOk=id=>TZBAIYI.includes(id)&&!(S.bodies||[]).includes(id)&&houP(id)>=1&&tzCuiOk(id)&&gwCan(tzCost(id));
/* 混沌灵根 / 先天道体（化神，一世内可得）：五系（四门）全 + 三系（三门）圆满 + 原定材料 */
const mutAll=()=>Object.keys(gwS().ry).filter(e=>S.root.includes(e));
const tzAll=()=>Object.keys(gwS().gy).filter(guHas);
const hdCost=()=>({bt:4,items:{[GROW.hd.m]:GROW.hd.n,...Object.fromEntries(ELS.map(e=>[SUIOF[e],1]))}});
const hdConds=()=>[[`五系灵根俱全且都提纯满（${ELS.filter(e=>S.root.includes(e)&&((S.rootP||{})[e]||0)>=3).length}/5）`,ELS.every(e=>S.root.includes(e)&&((S.rootP||{})[e]||0)>=3)],[`三系灵根圆满（${mutAll().length}/3）`,mutAll().length>=GROW.hd.mut]];
const dtCost=()=>({bt:4,items:{[GROW.dt.m]:GROW.dt.n,[GROW.dt.by]:GROW.dt.byn}});
const dtConds=()=>[[`四门根骨俱通且都淬骨满（${MENS.filter(m=>guHas(m)&&((S.guP||{})[m]||0)>=3).length}/4）`,MENS.every(m=>guHas(m)&&((S.guP||{})[m]||0)>=3)],[`三门根骨圆满（${tzAll().length}/3）`,tzAll().length>=GROW.dt.body]];

/* 首领掉落保底：精魄首斩必掉、之后每五次必掉；灵髓每十次首领必掉 */
function growPre(m){if(!m||!m.boss||m.cls!==3||m.war||m.jz||m.qy)return null;const jp=BOSSJP[m.id];return {jp,jp0:jp?gwHave(jp):0,sui0:Object.values(SUIOF).reduce((a,id)=>a+gwHave(id),0)}}
function growWin(m,first,g0){if(!g0)return;const g=gwS();
if(g0.jp){const got=gwHave(g0.jp)>g0.jp0;g.jp[m.id]=(g.jp[m.id]||0)+1;if(got)g.jp[m.id]=0;else if(first||g.jp[m.id]>=GROW.jpPity){g.jp[m.id]=0;add(g0.jp,1);if(!gains){FX.push({k:'item',id:g0.jp});log(`${m.n}遗下${ITEMS[g0.jp].n}（保底）`,'good')}}}
const sGot=Object.values(SUIOF).reduce((a,id)=>a+gwHave(id),0)>g0.sui0;g.sui=(g.sui||0)+1;if(sGot)g.sui=0;else if(g.sui>=GROW.suiPity){g.sui=0;
const want=ELS.filter(e=>S.root.includes(e)&&!gwS().ry[e]&&!gwHave(SUIOF[e]));const e=want.length?want[0]:(MONM[m.id]&&MONM[m.id].el)||'金';const id=SUIOF[e];add(id,1);if(!gains){FX.push({k:'item',id});log(`${m.n}遗下${ITEMS[id].n}（每十次首领保底）`,'good')}}}

/* 操作 */
function growAct(key){const [k,a,b]=key.split(':'),g=gwS();let c;
if(k==='puri'){c=puriCost(a);if(!S.root.includes(a)||isHundun()||!gwCan(c))return;gwPay(c);S.rootP[a]=(S.rootP[a]||0)+1;log(`${a}灵根提纯一次（${S.rootP[a]}/3）：${a}系法术 +${Math.round(GROW.per*100)}%`,'good')}
else if(k==='cui'){c=cuiCost(a);if(!guHas(a)||!gwCan(c))return;gwPay(c);S.guP[a]=(S.guP[a]||0)+1;log(`${a}门淬骨一次（${S.guP[a]}/3）：${a}门武技 +${Math.round(GROW.per*100)}%`,'good')}
else if(k==='jp'){const e=$('#gwEl')&&$('#gwEl').value;c=jpCraftCost();if(!ELS.includes(e)||!gwCan(c))return;gwPay(c);add(JPOF[e],1);log(`以灵材炼成一枚${ITEMS[JPOF[e]].n}`,'good')}
else if(k==='sui'){const e=$('#gwEl')&&$('#gwEl').value;c=suiCraftCost();if(!ELS.includes(e)||!gwCan(c))return;gwPay(c);add(SUIOF[e],1);log(`以灵材换得一枚${ITEMS[SUIOF[e]].n}`,'good')}
else if(k==='yinling'){const e=$('#gwYl')&&$('#gwYl').value;if(!ELS.includes(e)||S.root.includes(e)||isHundun())return;c=yinlingCost(e);if(!gwCan(c))return;gwPay(c);S.root=ELS.filter(x=>S.root.includes(x)||x===e);log(`引灵入体，添了${e}灵根，如今是${rootName()}`,'good')}
else if(k==='yijin'){const f=$('#gwYf')&&$('#gwYf').value,t=$('#gwYt')&&$('#gwYt').value;if(!guHas(f)||guHas(t)||!MENS.includes(t))return;c=yijinCost();if(!gwCan(c))return;gwPay(c);S.gu=MENS.filter(m=>(m!==f&&guHas(m))||m===t);delete S.guP[f];log(`易筋换骨：${f}门换成${t}门`,'good')}
else if(k==='tongmai'){const t=$('#gwTm')&&$('#gwTm').value;if(!MENS.includes(t)||guHas(t))return;c=tongmaiCost();if(!gwCan(c))return;gwPay(c);S.gu=MENS.filter(m=>guHas(m)||m===t);log(`打通${t}门经脉，根骨通${S.gu.length}门`,'good')}
else if(k==='mut'){if(!ryOk(a))return;gwPay(mutCost(a));g.ry[a]=1;S.meta.ryHad=S.meta.ryHad||[];if(!S.meta.ryHad.includes(a))S.meta.ryHad.push(a);log(`${a}灵根圆满：${YMB[a].d}`,'good');if(!gains)FX.push({k:'insight',t:insT()})}
else if(k==='gy'){if(!gyyOk(a))return;gwPay(gyyCost(a));g.gy[a]=1;S.meta.gyHad=S.meta.gyHad||[];if(!S.meta.gyHad.includes(a))S.meta.gyHad.push(a);log(`${a}门根骨圆满：${GYB[a].d}`,'good');if(!gains)FX.push({k:'insight',t:insT()})}
else if(k==='tz'){if(!tzOk(a))return;gwPay(tzCost(a));S.bodies=S.bodies||[];S.bodies.push(a);if(!body2On())S.body2=a;log(`炼成特殊体质「${TIZHIM[a].n}」：${tzD(a)}`,'good');if(!gains)FX.push({k:'insight',t:insT()})}
else if(k==='hd'){if(S.hd||!hdConds().every(x=>x[1])||!gwCan(hdCost()))return;gwPay(hdCost());S.hd=true;S.root=[...ELS];S.meta.hdHad=1;log('五行归一，灵根化为混沌灵根！','good');modal(`<h3>混沌灵根</h3><p>五系灵根交融归一，化作混沌灵根：所有技艺 +${pct(RB[1])}，五行伤害全部 +30%，渡劫雷威 -10%。</p>`)}
else if(k==='dt'){if(g.dt||!dtConds().every(x=>x[1])||!gwCan(dtCost()))return;gwPay(dtCost());g.dt=1;S.gu=[...MENS];log('肉身蜕变，炼成先天道体！','good');modal(`<h3>先天道体</h3><p>${TZB2.daoti.d}。</p>`)}
else return;recalc();force=dirty=true;save()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gw]');if(!b||b.disabled)return;e.preventDefault();e.stopPropagation();const inModal=!!b.closest('#modal');growAct(b.dataset.gw);if(inModal&&!$('#modal').hidden&&$('#mbody').querySelector('.gwroot'))growRootModal()},true);

/* 灵根弹窗 */
const GWSEL={};document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.gwsel){GWSEL[t.dataset.gwsel]=t.value;if(t.closest('#modal'))growRootModal()}});
function growRootModal(){modal(`<h3>灵根与体质</h3>${rootDesc()}${guDesc()}${bodyDesc()}<div class="gwroot">${growRootHtml()}</div>`)}
function growRootHtml(){const o=[];const hd=isHundun();
if(!hd){o.push(`<h5 class="mh">提纯 · 每次该系法术 +${Math.round(GROW.per*100)}%</h5><p class="tool">三次分别在筑基、金丹、元婴开放，用该境界灵材和该系精魄。</p><div class="gwl">${S.root.map(e=>{const n=(S.rootP||{})[e]||0,c=puriCost(e);
return `<div class="gwr"><span class="el" style="background:${ELC[e]};width:20px;height:20px;font-size:11px">${e}</span><b>${n}/3</b><span class="gwc">${c?gwList(c):'已提纯满'}</span>${c?gwBtn('puri:'+e,c,'提纯'):''}</div>`}).join('')}</div>`)}
const t=gwTier(),lc=GROW.lc[t];
o.push(`<h5 class="mh">炼精魄 · 换灵髓</h5><p class="tool">精魄：首领首斩必掉，之后每五次必掉。灵髓：每十次首领必掉。也可以用同阶灵材（现为${ITEMS[lc].n}，有 ${fmt(gwHave(lc))}）炼：精魄 ${GROW.jpCraft} 个、灵髓 ${GROW.suiCraft} 个。</p>
<div class="gwr"><select id="gwEl">${ELS.map(e=>`<option value="${e}">${e}系</option>`).join('')}</select>${gwBtn('jp',jpCraftCost(),'炼精魄')}${gwBtn('sui',suiCraftCost(),'换灵髓')}</div>
<p class="tool">已有：${ELS.map(e=>`${e}精魄 ${gwHave(JPOF[e])} · ${ITEMS[SUIOF[e]].n} ${gwHave(SUIOF[e])}`).join('；')}</p>`);
if(!hd){const miss=ELS.filter(e=>!S.root.includes(e));
o.push(`<h5 class="mh">添系（筑基开放）</h5><p class="tool">引灵添一系：目标系精魄与当前境界灵材，已有几系就付几倍。各系加成各算各的，系多不吃亏。洗灵果去一系（在储物袋使用）。</p>${miss.length?(()=>{const y=miss.includes(GWSEL.yl)?GWSEL.yl:miss[0];return `<div class="gwr"><select id="gwYl" data-gwsel="yl">${miss.map(e=>`<option value="${e}" ${e===y?'selected':''}>添${e}灵根</option>`).join('')}</select><span class="gwc">${gwList(yinlingCost(y))}</span>${gwBtn('yinling',yinlingCost(y),'引灵')}</div>`})():'<p class="tool">五系俱全。</p>'}`);
const aw=S.root.filter(e=>!gwS().ry[e]);
o.push(`<h5 class="mh">灵根圆满（金丹起）</h5><p class="tool">事迹做满 + 该系灵髓 1 + 该系已提纯两次，本系招牌加强一档。前世觉醒或圆满过的，事迹减半。</p><div class="gwl">${S.root.map(e=>{if(gwS().ry[e])return `<div class="gwr"><span class="el" style="background:${ELC[e]};width:20px;height:20px;font-size:11px">${e}</span><span class="gwc"><b class="gwok">${e}灵根圆满</b>：${YMB[e].d}</span></div>`;const nd=mutNeed(e),pr=mutProg(e),ti=(S.rootP||{})[e]||0;
return `<div class="gwr"><span class="el" style="background:${ELC[e]};width:20px;height:20px;font-size:11px">${e}</span><span class="gwc"><b>${e}灵根圆满</b>：${YMB[e].d}<br><span class="${pr>=nd?'gwok':'gwno'}">${MUTAW[e].d} ${fmt(pr)}/${fmt(nd)}</span> · <span class="${ti>=GROW.mutTi?'gwok':'gwno'}">提纯 ${ti}/${GROW.mutTi}</span> · ${gwList(mutCost(e))}</span>${ryOk(e)?gwBtn('mut:'+e,mutCost(e),'圆满'):'<button class="btn sm" disabled>圆满</button>'}</div>`}).join('')}</div>`)}
if(!hd||S.bt>=4){const cs=hdConds();o.push(`<h5 class="mh">混沌灵根（化神）</h5>${hd?'<p class="tool">已成混沌灵根。</p>':`<ul class="tl tool">${cs.map(([t,ok])=>`<li class="${ok?'gwok':'gwno'}">${t}</li>`).join('')}<li>${gwList(hdCost())}</li></ul>${cs.every(x=>x[1])&&gwCan(hdCost())?gwBtn('hd',hdCost(),'炼混沌灵根'):''}`}`)}
return o.join('')}

/* 炼体页：根骨培养与特殊体质 */
function growGuHtml(){const o=[];const P=S.guP||{};
o.push(`<div class="rlm cmp gwroot"><div class="row"><h3>根骨培养</h3><span>通${['','一','两','三','四','五'][(S.gu||[]).length]}门 · ${MENS.filter(guHas).map(m=>`${m}门 +${Math.round((guMen(m)-1)*100)}%`).join(' · ')}</span></div>
<h5 class="mh">淬骨 · 每次该门武技 +${Math.round(GROW.per*100)}%</h5><p class="tool">三次分别在筑基、金丹、元婴开放，用该境界骨材和妖丹。</p><div class="gwl">${MENS.filter(guHas).map(m=>{const c=cuiCost(m);
return `<div class="gwr"><span class="tz" style="border-color:#e8c56a;color:#e8c56a">${m}</span><b>${P[m]||0}/3</b><span class="gwc">${c?gwList(c):'已淬骨满'}</span>${c?gwBtn('cui:'+m,c,'淬骨'):''}</div>`}).join('')}</div>`);
const own=MENS.filter(guHas),no=MENS.filter(m=>!guHas(m));
o.push(`<h5 class="mh">添门（筑基开放）· 易筋（金丹开放）</h5>${no.length?`<div class="gwr"><span>易筋</span><select id="gwYf">${own.map(m=>`<option value="${m}">${m}门</option>`).join('')}</select><span>换成</span><select id="gwYt">${no.map(m=>`<option value="${m}">${m}门</option>`).join('')}</select><span class="gwc">${gwList(yijinCost())}</span>${gwBtn('yijin',yijinCost(),'易筋')}</div><p class="tool">换掉的那一门淬骨次数作废。</p>
<div class="gwr"><span>通脉</span><select id="gwTm">${no.map(m=>`<option value="${m}">添${m}门</option>`).join('')}</select><span class="gwc">${gwList(tongmaiCost())}</span>${gwBtn('tongmai',tongmaiCost(),'通脉')}</div><p class="tool">通脉用当前境界的骨材与首领本源，已通几门就付几倍。各门加成各算各的。</p>`:'<p class="tool">四门皆通。</p>'}`);
o.push(`<h5 class="mh">根骨圆满（金丹起）</h5><p class="tool">事迹做满 + 首领本源 ${GROW.tzBy} + 该门淬骨两次，本门招牌加强一档。前世炼成过该门体质或圆满过的，事迹减半。</p><div class="gwl">${own.map(m=>{if(gwS().gy[m])return `<div class="gwr"><span class="tz" style="border-color:#e8c56a;color:#e8c56a">${m}</span><span class="gwc"><b class="gwok">${m}门根骨圆满</b>：${GYB[m].d}</span></div>`;const p=gyyNeedP(m),ti=P[m]||0;
return `<div class="gwr"><span class="tz" style="border-color:#e8c56a;color:#e8c56a">${m}</span><span class="gwc"><b>${m}门根骨圆满</b>：${GYB[m].d}<br><span class="${p>=1?'gwok':'gwno'}">${HOUTZ[GYTZ[m]].d}（${Math.floor(p*100)}%）</span> · <span class="${ti>=GROW.tzCui?'gwok':'gwno'}">淬骨 ${ti}/${GROW.tzCui}</span> · ${gwList(gyyCost(m))}</span>${gyyOk(m)?gwBtn('gy:'+m,gyyCost(m),'圆满'):'<button class="btn sm" disabled>圆满</button>'}</div>`}).join('')}</div>`);
o.push(houHtml());
if(!(S.gw&&S.gw.dt)&&S.body!=='daoti'){const cs=dtConds();o.push(`<h5 class="mh">先天道体（化神）</h5><p class="tool">${TZB2.daoti.d}。</p><ul class="tl tool">${cs.map(([t,ok])=>`<li class="${ok?'gwok':'gwno'}">${t}</li>`).join('')}<li>${gwList(dtCost())}</li></ul>${cs.every(x=>x[1])&&gwCan(dtCost())?gwBtn('dt',dtCost(),'炼先天道体'):''}`)}
else o.push(`<h5 class="mh">先天道体</h5><p class="tool">已成：${TZB2.daoti.d}。</p>`);
return o.join('')+'</div>'}

/* 特殊体质列表（覆盖界面里的旧版） */
function houHtml(){const own=S.bodies||[];const ids=Object.keys(HOUTZ).filter(id=>id!==S.body&&(TZBAIYI.includes(id)||(S.bodies||[]).includes(id))&&(!TIZHIM[id].demon||S.demon));
const aff=ELS.map(e=>{const k=(S.st.elKills||{})[e]||0,t=elAffT(e),nx=ELAFF[t];return `<span class="zchip" style="--c:${ELC[e]}" title="${nx?`下一档：该系斩妖 ${nx}`:'已满'}"><span class="el" style="background:${ELC[e]};width:18px;height:18px;font-size:11px">${e}</span>+${t*4}%<small> ${fmt(k)}${nx?'/'+fmt(nx):''}</small></span>`}).join('');
return `<h5 class="mh">百艺体质 · 运转一种（金丹起炼成）</h5><p class="tool">事迹做满 + 对应首领本源 ${GROW.tzBy} + 任一门已淬骨两次。前世炼成过的，事迹减半。炼成后永久保留，可随时换着运转。战斗类体质已改为根骨圆满，旧存档已有的照旧可运转。</p><div class="hzl">${ids.map(id=>{const t=TIZHIM[id],has=own.includes(id),on=S.body2===id;const p=houP(id),[mn]=TZREQ[id]||[''];
if(has)return `<button class="hz ${on?'on':''}" data-body2="${on?'':id}"><span><b style="color:${t.c}">${t.n}</b>${on?' <i>运转中</i>':''}<small>${tzD(id)}</small></span><em>${on?'停下':'运转'}</em></button>`;
const ok=tzOk(id);return `<div class="hz lk gwtz"><span><b style="color:${t.c}">${t.n}</b><small>${tzD(id)}</small><small class="hzc ${p>=1?'gwok':''}">事迹：${HOUTZ[id].d}（${Math.floor(p*100)}%）</small><span class="hzb"><span style="width:${Math.round(p*100)}%"></span></span><small class="hzc"><span class="${tzCuiOk(id)?'gwok':'gwno'}">${mn?mn+'门':'任一门'}淬骨两次</span> · ${gwList(tzCost(id))}</small></span>${ok?gwBtn('tz:'+id,tzCost(id),'炼成'):`<em>${Math.floor(p*100)}%</em>`}</div>`}).join('')}</div>
<h5 class="mh">五行亲和</h5><div class="zrow">${aff}</div><p class="tool">用某系招式斩妖越多，该系伤害越高：${ELAFF.join(' / ')} 只各 +4%。没有这系灵根也能靠它补上差距。</p>`}
