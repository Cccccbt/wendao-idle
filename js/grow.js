/* ---- v0.88 培养线（规格 05C）：提纯、淬骨、改命、异变、特殊体质、混沌灵根、先天道体 ----
   全部按「事迹 + 材料」，没有任何几率。界面在「根骨灵根」页（本文件后半）。 */
function gwS(){S.gw=S.gw||{jp:{},sui:0,awk:{},old:{mut:{},body:{}}};const g=S.gw;g.jp=g.jp||{};g.awk=g.awk||{};g.ry=g.ry||{};g.gy=g.gy||{};g.old=g.old||{mut:{},body:{}};S.guP=S.guP||{};S.rootP=S.rootP||{};return g}
function gwAwk(e){const g=gwS();g.awk[e]=(g.awk[e]||0)+1}
const gwHave=id=>id==='gold'?S.gold:(S.bank[id]||0);
/* cost = {bt, items:{id:n}, gold} → 是否付得起 */
function gwCan(c){if(!c)return false;if(S.bt<(c.bt||0))return false;for(const id in c.items)if(gwHave(id)<c.items[id])return false;return S.gold>=(c.gold||0)}
function gwPay(c){for(const id in c.items)add(id,-c.items[id]);S.gold-=c.gold||0}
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
if(k==='puri'){c=puriCost(a);if(!S.root.includes(a)||isHundun()||!gwCan(c))return;gwPay(c);S.rootP[a]=(S.rootP[a]||0)+1;log(`${a}灵根提纯一次（${S.rootP[a]}/3）：${a}系法术 +${pct(GROW.per)}`,'good')}
else if(k==='cui'){c=cuiCost(a);if(!guHas(a)||!gwCan(c))return;gwPay(c);S.guP[a]=(S.guP[a]||0)+1;log(`${a}门淬骨一次（${S.guP[a]}/3）：${a}门武技 +${pct(GROW.per)}`,'good')}
else if(k==='jp'){const e=a;c=jpCraftCost();if(!ELS.includes(e)||!gwCan(c))return;gwPay(c);add(JPOF[e],1);log(`以灵材炼成一枚${ITEMS[JPOF[e]].n}`,'good')}
else if(k==='sui'){const e=a;c=suiCraftCost();if(!ELS.includes(e)||!gwCan(c))return;gwPay(c);add(SUIOF[e],1);log(`以灵材换得一枚${ITEMS[SUIOF[e]].n}`,'good')}
else if(k==='yinling'){const e=a;if(!ELS.includes(e)||S.root.includes(e)||isHundun())return;c=yinlingCost(e);if(!gwCan(c))return;gwPay(c);S.root=ELS.filter(x=>S.root.includes(x)||x===e);log(`引灵入体，添了${e}灵根，如今是${rootName()}`,'good')}
else if(k==='yijin'){const f=a,t=b;if(!guHas(f)||guHas(t)||!MENS.includes(t))return;c=yijinCost();if(!gwCan(c))return;gwPay(c);S.gu=MENS.filter(m=>(m!==f&&guHas(m))||m===t);delete S.guP[f];log(`易筋换骨：${f}门换成${t}门`,'good')}
else if(k==='tongmai'){const t=a;if(!MENS.includes(t)||guHas(t))return;c=tongmaiCost();if(!gwCan(c))return;gwPay(c);S.gu=MENS.filter(m=>guHas(m)||m===t);log(`打通${t}门经脉，根骨通${S.gu.length}门`,'good')}
else if(k==='mut'){if(!ryOk(a))return;gwPay(mutCost(a));g.ry[a]=1;S.meta.ryHad=S.meta.ryHad||[];if(!S.meta.ryHad.includes(a))S.meta.ryHad.push(a);log(`${a}灵根圆满：${YMB[a].d}`,'good');if(!gains)FX.push({k:'insight',t:insT()})}
else if(k==='gy'){if(!gyyOk(a))return;gwPay(gyyCost(a));g.gy[a]=1;S.meta.gyHad=S.meta.gyHad||[];if(!S.meta.gyHad.includes(a))S.meta.gyHad.push(a);log(`${a}门根骨圆满：${GYB[a].d}`,'good');if(!gains)FX.push({k:'insight',t:insT()})}
else if(k==='tz'){if(!tzOk(a))return;gwPay(tzCost(a));S.bodies=S.bodies||[];S.bodies.push(a);if(!body2On())S.body2=a;log(`炼成特殊体质「${TIZHIM[a].n}」：${tzD(a)}`,'good');if(!gains)FX.push({k:'insight',t:insT()})}
else if(k==='hd'){if(S.hd||!hdConds().every(x=>x[1])||!gwCan(hdCost()))return;gwPay(hdCost());S.hd=true;S.root=[...ELS];S.meta.hdHad=1;log('五行归一，灵根化为混沌灵根！','good');modal(`<h3>混沌灵根</h3><p>五系灵根交融归一，化作混沌灵根：所有技艺 +${pct(RB[1])}，五行伤害全部 +30%，渡劫雷威 -10%。</p>`)}
else if(k==='dt'){if(g.dt||!dtConds().every(x=>x[1])||!gwCan(dtCost()))return;gwPay(dtCost());g.dt=1;S.gu=[...MENS];log('肉身蜕变，炼成先天道体！','good');modal(`<h3>先天道体</h3><p>${TZB2.daoti.d}。</p>`)}
else return;recalc();force=dirty=true;save()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gw]');if(!b||b.disabled)return;e.preventDefault();e.stopPropagation();const inModal=!!b.closest('#modal');growAct(b.dataset.gw);if(inModal)$('#modal').hidden=true;render()},true);

/* ===================== 「根骨灵根」页（v0.136.0） =====================
   三签：灵根管法术、根骨管武技、体质管百艺。一系（一门）一张卡：四格进度、当下能做的一步、缺什么、去哪打。
   只管显示，花费与条件全部取自上面的函数。 */
let GWT=null,GWO='';/* 当前签；展开「添这门」的那张未通的卡 */
const GWTAB=[['root','灵根','管法术','root','#8fe0b0'],['gu','根骨','管武技','bone','#e8c56a'],['ti','体质','管百艺','body','#8fc0a0']];
const gwTab=()=>GWT||(GWT=MENS.includes(mainPath())?'gu':'root');
const gwOpen=t=>{GWT=t;S.view='gen';force=dirty=true;window.scrollTo({top:0})};
const MENIC={拳:'fist',掌:'palm',腿:'kick',剑:'sword'};
const CN3=['一','二','三'];
/* 材料来处：优先小怪，其次首领；去不了的地图也照写 */
const GWSRC={};
function gwSrc(id){if(id in GWSRC)return GWSRC[id];let best=null;MAPS.forEach((mp,i)=>[...mp.mons,mp.boss].forEach(k=>{const m=MONM[k],d=m&&(m.drops||[]).find(x=>x[0]===id);if(!d)return;const v=d[1]*d[2]/(m.boss?100:1);if(!best||v>best.v)best={v,i,n:m.n,mp:mp.n,req:mp.req}}));return GWSRC[id]=best}
/* 缺的材料那一行：来处，精魄灵髓还能当场用灵材炼 */
function gwFrom(id){const o=[],e=ITEMS[id].el||ELS.find(x=>SUIOF[x]===id),jp=e&&JPOF[e]===id,sui=e&&SUIOF[e]===id;
 if(id==='xisui')return '<button class="gwgo" data-go="alch">炼丹可得 ›</button>';
 const x=gwSrc(id);
 if(sui)o.push(`<button class="gwgo" data-go="combat"${tipA('每斩十次首领必得一枚灵髓')}>各处首领 ›</button>`);
 else if(x)o.push(S.bt>=x.req?`<button class="gwgo" data-gwmap="${x.i}"${tipA(`${x.mp}${jp?'\n首领首斩必得，之后每五次必得':''}`)}>斩${x.n} ›</button>`:`<span class="gwgo no">${x.n} · ${REALMS[x.req].n}可去</span>`);
 if(jp||sui){const c=jp?jpCraftCost():suiCraftCost(),l=Object.keys(c.items)[0];o.push(`<button class="gwgo" data-gw="${jp?'jp':'sui'}:${e}" ${gwCan(c)?'':'disabled'}${tipA(`用 ${c.items[l]} 个${ITEMS[l].n}换一枚，现有 ${fmt(gwHave(l))} 个`)}>${icon(ITEMS[l].ic,ITEMS[l].c)}${ITEMS[l].n} ${fmt(Math.min(gwHave(l),c.items[l]))}/${c.items[l]} 换</button>`)}
 return o.join('')}
function gwNeeds(c){const o=Object.keys(c.items).map(id=>{const h=gwHave(id),n=c.items[id],ok=h>=n;return `<div class="gwn ${ok?'ok':''}"><span class="gwni" data-tipk="item:${id}">${icon(ITEMS[id].ic,ITEMS[id].c)}${ITEMS[id].n}</span><b>${fmt(Math.min(h,n))}<small>/${fmt(n)}</small></b>${ok?'':`<span class="gwfr">${gwFrom(id)}</span>`}</div>`});
 if(c.gold)o.push(`<div class="gwn ${S.gold>=c.gold?'ok':''}"><span class="gwni">${icon('coin','#f2b632')}灵石</span><b>${fmt(c.gold)}</b></div>`);return o.join('')}
/* 一步：标题、条件、按钮。deed=[事迹说明,进度0~1,数字] */
const gwStep=(t,tip,c,key,lab,deed,ok)=>`<div class="gwst"><div class="gwsh"${tipA(tip)}>${t}</div>${deed?`<div class="gwn ${deed[1]>=1?'ok':''}"><span class="gwni">${icon('seal','#c9a24a')}${deed[0]}</span><b>${deed[2]}</b><i class="vbar"><i style="width:${(deed[1]*100).toFixed(1)}%"></i></i></div>`:''}${gwNeeds(c)}<button class="btn sm ${ok?'gold':''}" data-gw="${key}" ${ok?'':'disabled'}>${ok?lab:'条件未齐'}</button></div>`;
const gwLater=t=>`<div class="gwlt">${t}</div>`;
/* 四格：三次提纯（淬骨）加圆满 */
const gwTrack=(n,full,w,c,tips)=>`<div class="gwtk" style="--c:${c}">${[0,1,2].map(i=>`<span class="${i<n?'on':i===n&&S.bt>=i+1?'nx':''}"${tipA(tips[i])}><i></i><small>${REALMS[i+1].n}</small></span>`).join('<s></s>')}<s></s><span class="fu ${full?'on':n>=2&&S.bt>=2?'nx':''}"${tipA(tips[3])}><i></i><small>圆满</small></span></div>`;
const gwCard=(cls,c,ic,n,st,body)=>`<div class="gwcd ${cls}" style="--c:${c}"><div class="gwhd"><span class="gwic">${ic}</span><b>${n}</b><span class="gwpc">${st}</span></div>${body}</div>`;

/* ---------- 灵根 ---------- */
function gwRootCard(e){const hd=isHundun(),own=S.root.includes(e),n=(S.rootP||{})[e]||0,full=!!gwS().ry[e]&&own,c=ELC[e],m=own&&(S.mut||{})[e],t=elAffT(e),k=(S.st.elKills||{})[e]||0,nx=ELAFF[t];
 const aff=`<div class="gwaf"${tipA(`五行亲和：用${e}系招式斩妖越多，${e}系伤害越高，每档 +4%，没有这系灵根也算\n五档：${ELAFF.join(' / ')} 只`)}><span>${e}系亲和 +${t*4}%</span><b>${fmt(k)}${nx?' / '+fmt(nx):''}</b><i class="vbar"><i style="width:${nx?(k/nx*100).toFixed(1):100}%;background:${c}"></i></i></div>`;
 const sk=['',ELEMSK[e].map(x=>icon(SK[x].ic,SK[x].c)).join('')+' +'+pct(rootB(ELEMSK[e][0])),`${ELEMSK[e].map(x=>SK[x].n).join('、')}的经验加成`,'g'],ic=elDot(e);
 if(hd)return gwCard('full',c,ic,`${e}灵根`,'归一',vChips([sk])+aff);
 if(!own){const y=yinlingCost(e),op=GWO==='r'+e;return gwCard('off',c,ic,`${e}灵根`,'未有',(S.bt<1?gwLater('筑基后可添'):op?gwStep('引灵 · 添这一系','各系加成各算各的，系多不吃亏；已有几系，材料就付几倍',y,'yinling:'+e,'引灵',null,gwCan(y)):`<button class="btn sm" data-gwx="r${e}">添这一系</button>`)+aff)}
 const pc=puriCost(e),nd=mutNeed(e),pr=mutProg(e),mc=mutCost(e),tips=[0,1,2].map(i=>`第${CN3[i]}次提纯：${e}系法术 +${pct(GROW.per)}\n${REALMS[i+1].n}开放，用${ITEMS[GROW.lc[i]].n} ${GROW.n[i]} 与${ITEMS[JPOF[e]].n} 1${i<n?'\n已完成':''}`);
 tips.push(`灵根圆满：${YMB[e].d}\n金丹起，先提纯两次\n${MUTAW[e].d} ${fmt(pr)} / ${fmt(nd)}${full?'\n已圆满':''}`);
 let b='';if(pc)b+=S.bt<pc.bt?gwLater(`${REALMS[pc.bt].n}后可第${CN3[n]}次提纯`):gwStep(`第${CN3[n]}次提纯 · ${e}系法术 +${pct(GROW.per)}`,'',pc,'puri:'+e,'提纯',null,gwCan(pc));
 if(!full&&n>=GROW.mutTi&&S.bt>=2)b+=gwStep(`灵根圆满 · ${YMB[e].d}`,'',mc,'mut:'+e,'圆满',[MUTAW[e].d,pr/nd,`${fmt(pr)}<small>/${fmt(nd)}</small>`],ryOk(e));
 if(!pc&&full)b=gwLater('这一系已养到头');
 return gwCard(full?'full':'',c,ic,m?`${MUT[e].n}灵根`:`${e}灵根`,`+${pct(RTB+GROW.per*n)}`,vChips([['flame',SIGN[e][0]+(full?' · 强':''),`${e}系法术的招牌效果${full?'\n圆满：'+YMB[e].d:''}`,full?'y':'',SIGN[e][1]],sk,m&&['seal','旧 · 异变',mutD(e),'','#c890ff']])+gwTrack(n,full,'提纯',c,tips)+b+aff)}

/* ---------- 根骨 ---------- */
function gwGuCard(m){const own=guHas(m),n=(S.guP||{})[m]||0,full=!!gwS().gy[m]&&own,c=SIGN[m][1],ic=mvi(MENIC[m],c);
 if(!own){const y=tongmaiCost(),op=GWO==='g'+m;return gwCard('off',c,ic,`${m}门`,'未通',S.bt<1?gwLater('筑基后可添'):op?gwStep('通脉 · 添这一门','各门加成各算各的；已通几门，材料就付几倍',y,'tongmai:'+m,'通脉',null,gwCan(y))+(S.bt>=2?`<button class="gwgo" data-gwyj="${m}"${tipA('易筋：拿已通的一门换成这一门，那一门的淬骨次数作废')}>或拿已通的一门来换 ›</button>`:''):`<button class="btn sm" data-gwx="g${m}">添这一门</button>`)}
 const cc=cuiCost(m),p=gyyNeedP(m),gc=gyyCost(m),H=HOUTZ[GYTZ[m]],tips=[0,1,2].map(i=>`第${CN3[i]}次淬骨：${m}门武技 +${pct(GROW.per)}\n${REALMS[i+1].n}开放，用${ITEMS[GROW.gc[i]].n} ${GROW.n[i]} 与${ITEMS[GROW.yd[i]].n} 5${i<n?'\n已完成':''}`);
 tips.push(`根骨圆满：${GYB[m].d}\n金丹起，先淬骨两次\n${H.d}（${Math.floor(p*100)}%）${full?'\n已圆满':''}`);
 let b='';if(cc)b+=S.bt<cc.bt?gwLater(`${REALMS[cc.bt].n}后可第${CN3[n]}次淬骨`):gwStep(`第${CN3[n]}次淬骨 · ${m}门武技 +${pct(GROW.per)}`,'',cc,'cui:'+m,'淬骨',null,gwCan(cc));
 if(!full&&n>=GROW.tzCui&&S.bt>=2)b+=gwStep(`根骨圆满 · ${GYB[m].d}`,'',gc,'gy:'+m,'圆满',[H.d,p,Math.floor(p*100)+'%'],gyyOk(m));
 if(!cc&&full)b=gwLater('这一门已养到头');
 return gwCard(full?'full':'',c,ic,`${m}门`,`+${pct(guMen(m)-1)}`,vChips([['cross',SIGN[m][0]+(full?' · 强':''),`${m}门武技的招牌效果${full?'\n圆满：'+GYB[m].d:''}`,full?'y':'',c]])+gwTrack(n,full,'淬骨',c,tips)+b)}
function gwYijinModal(t){const c=yijinCost();modal(`<h3>易筋 · 换成${t}门</h3><p>选一门换掉，它的淬骨次数作废。</p><div class="gwst">${gwNeeds(c)}</div><div class="acts">${MENS.filter(guHas).map(f=>`<button class="btn" data-gw="yijin:${f}:${t}" ${gwCan(c)?'':'disabled'}>${mvi(MENIC[f],SIGN[f][1])}换掉${f}门（淬骨 ${(S.guP||{})[f]||0} 次）</button>`).join('')}</div>`)}

/* ---------- 尽头：混沌灵根、先天道体 ---------- */
function gwFin(ic,c,n,d,done,rows,cost,key,lab){const all=rows.every(r=>r[1]>=r[2]);
 return `<div class="gwfn ${done?'full':''}" style="--c:${c}"><div class="gwhd"><span class="gwic">${icon(ic,c)}</span><b>${n}</b><span class="gwpc">${done?'已成':S.bt<4?'化神开放':''}</span></div><p>${d}</p>${done?'':`<div class="gwfr2">${rows.map(([t,v,m])=>`<div class="gwn ${v>=m?'ok':''}"><span class="gwni">${t}</span>${vPips(Math.min(v,m),m,c)}<b>${v}<small>/${m}</small></b></div>`).join('')}</div>${S.bt>=4?`<div class="gwst">${gwNeeds(cost)}<button class="btn sm ${all&&gwCan(cost)?'gold':''}" data-gw="${key}" ${all&&gwCan(cost)?'':'disabled'}>${lab}</button></div>`:''}`}</div>`}

/* ---------- 体质 ---------- */
const TZIC={danxin:'pill',lingtong:'eye',fuxin:'fu'};
function gwTiHtml(){const own=S.bodies||[],o=[];
 if(S.body&&TIZHIM[S.body]){const t=TIZHIM[S.body];o.push(gwCard('full',t.c,icon('body',t.c),t.n,'一直生效',`<p>${tzD(S.body)}</p>`))}
 Object.keys(HOUTZ).filter(id=>id!==S.body&&(TZBAIYI.includes(id)||own.includes(id))).forEach(id=>{const t=TIZHIM[id],has=own.includes(id),on=S.body2===id,p=houP(id),c=tzCost(id),ic=icon(TZIC[id]||'body',t.c);
  if(has){o.push(gwCard(on?'full':'',t.c,ic,t.n,on?'运转中':'已炼成',`<p>${tzD(id)}</p><button class="btn sm ${on?'':'pri'}" data-body2="${on?'':id}">${on?'停下':'运转'}</button>`));return}
  const n=Math.max(0,...MENS.map(m=>(S.guP||{})[m]||0));
  o.push(gwCard('',t.c,ic,t.n,'未炼成',`<p>${tzD(id)}</p>${S.bt<2?gwLater('金丹后可炼'):''}<div class="gwn ${tzCuiOk(id)?'ok':''}"><span class="gwni">${icon('bone','#e8c56a')}任一门淬骨</span><b>${Math.min(n,GROW.tzCui)}<small>/${GROW.tzCui}</small></b></div>${S.bt<2?'':gwStep('炼成','',c,'tz:'+id,'炼成',[HOUTZ[id].d,p,Math.floor(p*100)+'%'],tzOk(id))}`))});
 return `<div class="gwgr c3 tz">${o.join('')}</div>`}

const GWHELP={root:'灵根决定哪系法术更强，也给对应技艺加经验。\n每系提纯三次，再求圆满；没有的系可以添。\n想去掉一系，在储物袋用洗灵果。',gu:'根骨决定哪门武技更强。\n每门淬骨三次，再求圆满；没通的门可以添，也可以拿一门去换。',ti:'百艺体质给炼丹、采集、符阵加成，和打斗无关。\n炼成后一直留着，同时只运转一种，可随时换。'};
function vGen(){const t=gwTab();
 const seg=`<div class="gwtb"><div class="seg" role="tablist">${GWTAB.map(([k,n,d,ic,c])=>`<button role="tab" aria-selected="${t===k}" class="${t===k?'on':''}" data-gwt="${k}">${icon(ic,t===k?'#fff':c)}<span>${n}<small>${d}</small></span></button>`).join('')}</div>${t==='root'?`<span class="gwnm">${rootHtml()} ${rootName()}</span>`:''}${vInfo(GWHELP[t])}</div>`;
 if(t==='ti')return seg+gwTiHtml();
 if(t==='root'){const L=[...ELS].sort((a,b)=>S.root.includes(b)-S.root.includes(a));
  return `${seg}<div class="gwgr c5">${L.map(gwRootCard).join('')}</div>${gwFin('lotus','#c890ff','混沌灵根',`所有技艺 +${pct(RB[1])}，五行伤害 +30%，渡劫雷威 -10%`,isHundun(),[['提纯满的系',ELS.filter(e=>S.root.includes(e)&&((S.rootP||{})[e]||0)>=3).length,5],['圆满的系',mutAll().length,GROW.hd.mut]],hdCost(),'hd','炼混沌灵根')}`}
 const L=[...MENS].sort((a,b)=>guHas(b)-guHas(a));
 return `${seg}<div class="gwgr c4">${L.map(gwGuCard).join('')}</div>${gwFin('body','#ffe07a','先天道体','全部经验 +10%，渡劫雷威 -5%',!!((S.gw&&S.gw.dt)||S.body==='daoti'),[['淬骨满的门',MENS.filter(m=>guHas(m)&&((S.guP||{})[m]||0)>=3).length,4],['圆满的门',tzAll().length,GROW.dt.body]],dtCost(),'dt','炼先天道体')}`}
VIEWS.gen=vGen;
/* 修炼、炼体、炼法页上的跳转 */
const GWJ={cult:'root',fa:'root',ti:'gu'};
const gwJump=k=>GWJ[k]?`<button class="gwgo gwj" data-gwt="${GWJ[k]}">${GWJ[k]==='gu'?`${icon('bone','#e8c56a')}根骨 ${(S.gu||[]).join('、')}`:`${icon('root','#8fe0b0')}${rootName()}`} ›</button>`:'';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gwt],[data-gwx],[data-gwmap],[data-gwyj]');if(!b||b.disabled)return;const d=b.dataset;e.preventDefault();e.stopPropagation();
 if(d.gwt){if(S.view==='gen'){GWT=d.gwt;GWO='';force=dirty=true}else gwOpen(d.gwt)}
 else if(d.gwx){GWO=GWO===d.gwx?'':d.gwx;force=dirty=true}
 else if(d.gwyj){gwYijinModal(d.gwyj);return}
 else{S.cmap=+d.gwmap;S.view='combat';force=dirty=true;window.scrollTo({top:0})}render()},true);
