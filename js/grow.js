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
/* 逆命开局（规格 68）这两样材料加倍：S.nb */
const yinlingCost=e=>{const k=Math.max(1,(S.root||[]).length)*(S.nb||1);return {bt:1,items:{[JPOF[e]]:GROW.yinling.jp*k,[GROW.lc[gwTier()]]:GROW.yinling.n*k}}};
const yijinCost=()=>({bt:2,items:{[GROW.yijin.m]:GROW.yijin.n,xisui:1}});
const tongmaiCost=()=>{const k=Math.max(1,(S.gu||[]).length)*(S.nb||1);return {bt:1,items:{[GROW.gc[gwTier()]]:GROW.tongmai.n*k,[GROW.tmBy[gwTier()]]:k}}};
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
/* 每十次首领保底给哪一种灵髓：先补自己灵根里还缺的，没有就给这只首领同系的 */
function suiNext(m){const want=ELS.filter(e=>S.root.includes(e)&&!gwS().ry[e]&&!gwHave(SUIOF[e]));return SUIOF[want.length?want[0]:(MONM[m.id]&&MONM[m.id].el)||'金']}
function growWin(m,first,g0){if(!g0)return;const g=gwS();
if(g0.jp){const got=gwHave(g0.jp)>g0.jp0;g.jp[m.id]=(g.jp[m.id]||0)+1;if(got)g.jp[m.id]=0;else if(first||g.jp[m.id]>=GROW.jpPity){g.jp[m.id]=0;add(g0.jp,1);if(!gains){FX.push({k:'item',id:g0.jp});log(`${m.n}遗下${ITEMS[g0.jp].n}（保底）`,'good')}}}
const sGot=Object.values(SUIOF).reduce((a,id)=>a+gwHave(id),0)>g0.sui0;g.sui=(g.sui||0)+1;if(sGot)g.sui=0;else if(g.sui>=GROW.suiPity){g.sui=0;
const id=suiNext(m);add(id,1);if(!gains){FX.push({k:'item',id});log(`${m.n}遗下${ITEMS[id].n}（每十次首领保底）`,'good')}}}

/* 操作 */
function growAct(key){const [k,a,b]=key.split(':'),g=gwS();let c;
if(k==='puri'){c=puriCost(a);if(!S.root.includes(a)||isHundun()||!gwCan(c))return;gwPay(c);S.rootP[a]=(S.rootP[a]||0)+1;log(`${a}灵根提纯一次（${S.rootP[a]}/3）：${a}系法术 +${pct(GROW.per)}，法术准头 +${BAL.wl.zt.per}`,'good')}
else if(k==='cui'){c=cuiCost(a);if(!guHas(a)||!gwCan(c))return;gwPay(c);S.guP[a]=(S.guP[a]||0)+1;log(`${a}门淬骨一次（${S.guP[a]}/3）：${a}门武技 +${pct(GROW.per)}，武技准头 +${BAL.wl.zt.per}`,'good')}
else if(k==='jp'){const e=a;c=jpCraftCost();if(!ELS.includes(e)||!gwCan(c))return;gwPay(c);add(JPOF[e],1);log(`以灵材炼成一枚${ITEMS[JPOF[e]].n}`,'good')}
else if(k==='sui'){const e=a;c=suiCraftCost();if(!ELS.includes(e)||!gwCan(c))return;gwPay(c);add(SUIOF[e],1);log(`以灵材换得一枚${ITEMS[SUIOF[e]].n}`,'good')}
else if(k==='yinling'){const e=a;if(!ELS.includes(e)||S.root.includes(e)||isHundun())return;c=yinlingCost(e);if(!gwCan(c))return;gwPay(c);S.root=ELS.filter(x=>S.root.includes(x)||x===e);log(`引灵入体，添了${e}灵根，如今是${rootName()}`,'good')}
else if(k==='yijin'){const f=a,t=b;if(!guHas(f)||guHas(t)||!MENS.includes(t))return;c=yijinCost();if(!gwCan(c))return;gwPay(c);S.gu=MENS.filter(m=>(m!==f&&guHas(m))||m===t);delete S.guP[f];log(`易筋换骨：${f}门换成${t}门`,'good')}
else if(k==='tongmai'){const t=a;if(!MENS.includes(t)||guHas(t))return;c=tongmaiCost();if(!gwCan(c))return;gwPay(c);S.gu=MENS.filter(m=>guHas(m)||m===t);log(`打通${t}门经脉，根骨通${S.gu.length}门`,'good')}
else if(k==='mut'){if(!ryOk(a))return;gwPay(mutCost(a));g.ry[a]=1;S.meta.ryHad=S.meta.ryHad||[];if(!S.meta.ryHad.includes(a))S.meta.ryHad.push(a);log(`${a}灵根圆满：${gwFull(a)}`,'good');if(!gains)FX.push({k:'insight',t:insT()})}
else if(k==='gy'){if(!gyyOk(a))return;gwPay(gyyCost(a));g.gy[a]=1;S.meta.gyHad=S.meta.gyHad||[];if(!S.meta.gyHad.includes(a))S.meta.gyHad.push(a);log(`${a}门根骨圆满：${gwFull(a)}`,'good');if(!gains)FX.push({k:'insight',t:insT()})}
else if(k==='tz'){if(!tzOk(a))return;gwPay(tzCost(a));S.bodies=S.bodies||[];S.bodies.push(a);if(!body2On())S.body2=a;log(`炼成特殊体质「${TIZHIM[a].n}」：${tzD(a)}`,'good');if(!gains)FX.push({k:'insight',t:insT()})}
else if(k==='hd'){if(S.hd||!hdConds().every(x=>x[1])||!gwCan(hdCost()))return;gwPay(hdCost());S.hd=true;S.root=[...ELS];S.meta.hdHad=1;log('五行归一，灵根化为混沌灵根！','good');modal(`<h3>混沌灵根</h3><p>五系灵根交融归一，化作混沌灵根：所有技艺 +${pct(RB[1])}，渡劫雷威 -10%。五系都算修着，哪一系的法术都能放。</p>`)}
else if(k==='dt'){if(g.dt||!dtConds().every(x=>x[1])||!gwCan(dtCost()))return;gwPay(dtCost());g.dt=1;S.gu=[...MENS];log('肉身蜕变，炼成先天道体！','good');modal(`<h3>先天道体</h3><p>${TZB2.daoti.d}。</p>`)}
else return;recalc();force=dirty=true;save()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gw]');if(!b||b.disabled)return;e.preventDefault();e.stopPropagation();const inModal=!!b.closest('#modal');growAct(b.dataset.gw);if(inModal)$('#modal').hidden=true;render()},true);

/* ===================== 「根骨灵根」页（v0.136.0） =====================
   三签：灵根管法术、根骨管武技、体质管百艺。一系（一门）一张卡：四格进度、当下能做的一步、缺什么、去哪打。
   只管显示，花费与条件全部取自上面的函数。 */
let GWT=null,GWF={};/* 当前签；同时能淬骨又能求圆满时，哪些卡切到了圆满那一步 */
const GWTAB=[['root','灵根','管法术','root','#8fe0b0'],['gu','根骨','管武技','bone','#e8c56a'],['ti','体质','管百艺','body','#8fc0a0']];
/* 只摆本境界做得到的步骤：灵根根骨筑基起，体质、圆满、易筋金丹起，混沌道体化神起；手上已有的照常显示 */
const gwTiOn=()=>S.bt>=2||(S.bodies||[]).length>0||!!(S.body&&TIZHIM[S.body]);
/* 水系圆满要在寒渊斩妖，寒渊元婴才去得了 */
const mutBt=e=>e==='水'?MAPS.find(m=>m.n==='寒渊').req:2;
const gwAny=()=>{const g=S.gw||{},on=o=>Object.values(o||{}).some(Boolean);return gwTiOn()||isHundun()||!!g.dt||S.body==='daoti'||[S.rootP,S.guP,S.mut,g.ry,g.gy].some(on)};
const gwTab=()=>{if(!GWT)GWT=MENS.includes(mainPath())?'gu':'root';return GWT==='ti'&&!gwTiOn()?'root':GWT};
const gwOpen=t=>{GWT=t;S.view='gen';force=dirty=true;window.scrollTo({top:0})};
const MENIC={拳:'fist',掌:'palm',腿:'kick',剑:'sword'};
const CN3=['一','二','三'];
/* 材料来处：优先小怪，其次首领；去不了的地图不写 */
const GWSRC={};
function gwSrc(id){if(id in GWSRC)return GWSRC[id];let best=null;MAPS.forEach((mp,i)=>[...mp.mons,mp.boss].forEach(k=>{const m=MONM[k],d=m&&(m.drops||[]).find(x=>x[0]===id);if(!d)return;const v=d[1]*d[2]/(m.boss?100:1);if(!best||v>best.v)best={v,i,n:m.n,mp:mp.n,req:mp.req}}));return GWSRC[id]=best}
/* 缺的材料第二行：来处，精魄灵髓还能当场用灵材炼 */
function gwFrom(id){const o=[],e=ITEMS[id].el||ELS.find(x=>SUIOF[x]===id),jp=e&&JPOF[e]===id,sui=e&&SUIOF[e]===id;
 if(id==='xisui')return '<button class="gwgo" data-go="alch">炼丹可得 ›</button>';
 const x=gwSrc(id);
 if(sui)o.push(`<button class="gwgo" data-go="combat"${tipA('每斩十次首领必得一枚灵髓')}>斩首领 ›</button>`);
 else if(x&&S.bt>=x.req)o.push(`<button class="gwgo" data-gwmap="${x.i}"${tipA(`${x.mp}${jp?'\n首领首斩必得，之后每五次必得':''}`)}>斩${x.n} ›</button>`);
 if(jp||sui){const c=jp?jpCraftCost():suiCraftCost(),l=Object.keys(c.items)[0];o.push(`<button class="gwgo" data-gw="${jp?'jp':'sui'}:${e}" ${gwCan(c)?'':'disabled'}${tipA(`用 ${c.items[l]} 个${ITEMS[l].n}换一枚，现有 ${fmt(gwHave(l))} 个`)}>${icon(ITEMS[l].ic,ITEMS[l].c)}${fmt(Math.min(gwHave(l),c.items[l]))}/${c.items[l]} 换</button>`)}
 return o.join('')}
/* 一行材料固定两层：上层名字与数量，下层来处（齐了写「已备齐」），每行一样高 */
const gwRow=(ok,ic,n,v,sub,x='')=>`<div class="gwn ${ok?'ok':''}"><span class="gwni"${x}>${ic}<span>${n}</span></span><b>${v}</b><span class="gwfr">${ok?'已备齐':sub}</span></div>`;
function gwNeeds(c){const o=Object.keys(c.items).map(id=>{const h=gwHave(id),n=c.items[id],ok=h>=n;return gwRow(ok,icon(ITEMS[id].ic,ITEMS[id].c),ITEMS[id].n,`${fmt(Math.min(h,n))}<small>/${fmt(n)}</small>`,ok?'':gwFrom(id),` data-tipk="item:${id}"`)});
 if(c.gold)o.push(gwRow(S.gold>=c.gold,icon('coin','#f2b632'),'灵石',fmt(c.gold),`还差 ${fmt(c.gold-S.gold)}`));return o.join('')}
/* 一步 = 标题行、材料区、按钮，三块各占一层，同排的卡互相对齐。deed=[事迹,进度0~1,数字] */
const gwDeed=d=>`<div class="gwn dd ${d[1]>=1?'ok':''}"><span class="gwni">${icon('seal','#c9a24a')}<span>事迹</span></span><b>${d[2]}</b><span class="gwdt"${tipA(d[0])}>${d[0]}</span><i class="vbar"><i style="width:${(d[1]*100).toFixed(1)}%"></i></i></div>`;
const gwStep=(t,tip,side,rows,key,lab,ok)=>`<div class="gwsh"><b${tipA(tip)}>${t}</b>${side||''}</div><div class="gwns">${rows}</div><button class="btn sm ${ok?'gold':''}" data-gw="${key}" ${ok?'':'disabled'}>${lab}</button>`;
const gwLater=(t,sub,btn)=>`<div class="gwsh"><b>${t}</b></div><div class="gwns"><p>${sub||''}</p></div><button class="btn sm" disabled>${btn}</button>`;
const gwInfo=L=>`<div class="gwif">${L.map(([k,v,tip])=>`<span${tipA(tip)}><small>${k}</small>${v}</span>`).join('')}</div>`;
/* 三次提纯（淬骨）加圆满，只画到本境界；前世带来的多出几次也照画 */
const gwTrack=(n,full,w,c,tips,fb=2)=>`<div class="gwtk" style="--c:${c}">${[0,1,2].filter(i=>i<n||S.bt>=i+1).map(i=>`<span class="${i<n?'on':i===n?'nx':''}"${tipA(tips[i])}><i></i><small>${REALMS[i+1].n}</small></span>`).join('<s></s>')}${S.bt>=fb||full?`<s></s><span class="fu ${full?'on':n>=2?'nx':''}"${tipA(tips[3])}><i></i><small>圆满</small></span>`:''}</div>`;
const gwCard=(cls,c,ic,n,st,body)=>`<div class="gwcd ${cls}" style="--c:${c}"><div class="gwhd"><span class="gwic">${ic}</span><b>${n}</b><span class="gwpc">${st}</span></div>${body}</div>`;
/* 眼下做哪一步：能淬骨（提纯）先淬骨；同时也能求圆满时，标题右边可以切换 */
function gwPick(k,c,full,n,lab,fb=2){const a=c&&S.bt>=c.bt,f=!full&&n>=2&&S.bt>=fb;if(a&&f){const on=!!GWF[k];return [on?'f':'a',`<button class="gwgo" data-gwx="${k}">${on?lab:'圆满'} ›</button>`]}return [a?'a':f?'f':c?'w':full?'z':'w2','']}

/* 逆命这一世添系添门的材料加倍，卡上写明 */
const gwNbT=()=>S.nb>1?`\n逆命：再乘 ${S.nb}`:'',gwNb=()=>S.nb>1?`<span class="gwnb"${tipA(`逆命「${S.ni}」：这一世引灵、通脉的材料都是 ${S.nb} 倍`)}>${icon('eye','#c890ff')}材料 ×${S.nb}</span>`:'';
/* ---------- 灵根 ---------- */
/* 圆满给什么（v0.210.0：不再是招牌加强一档） */const gwFull=p=>FA5.includes(p)?`${p}系法术伤害 +${pct(BAL.wl.rt.full)}，法术准头 +${BAL.wl.zt.full}`:`${p}门武技伤害 +${pct(BAL.wl.rt.full)}，武技准头 +${BAL.wl.zt.full}`;
function gwRootCard(e){const hd=isHundun(),own=S.root.includes(e),n=own?(S.rootP||{})[e]||0:0,full=!!gwS().ry[e]&&own,c=ELC[e],m=own&&(S.mut||{})[e],t=elAffT(e),k=(S.st.elKills||{})[e]||0,nx=ELAFF[t],ic=elDot(e);
 const aff=`<div class="gwaf"${tipA(`五行亲和：用${e}系招式斩妖越多，${e}系伤害越高，每档 +4%，没有这系灵根也算\n五档：${ELAFF.join(' / ')} 只`)}><span>亲和 +${t*4}%</span><b>${fmt(k)}${nx?' / '+fmt(nx):''}</b><i class="vbar"><i style="width:${nx?(k/nx*100).toFixed(1):100}%;background:${c}"></i></i></div>`;
 const pr=mutProg(e),nd=mutNeed(e),tips=[0,1,2].map(i=>`第${CN3[i]}次提纯：${e}系法术 +${pct(GROW.per)}，法术准头 +${BAL.wl.zt.per}\n准头只算最高的一系\n用${ITEMS[GROW.lc[i]].n} ${GROW.n[i]} 与${ITEMS[JPOF[e]].n} 1${i<n?'\n已完成':''}`);
 tips.push(`灵根圆满：${gwFull(e)}\n先提纯两次\n${MUTAW[e].d} ${fmt(pr)} / ${fmt(nd)}${full?'\n已圆满':''}`);
 const inf=gwInfo([['招牌',`<b style="color:${SIGN[e][1]}">${SIGN[e][0]}</b>`,`${e}系法术的招牌效果`],['技艺',`${ELEMSK[e].filter(gateOk).map(x=>icon(SK[x].ic,SK[x].c)).join('')}<b>${own||hd?'+'+pct(rootB(ELEMSK[e][0])):''}</b>`,`${ELEMSK[e].filter(gateOk).map(x=>SK[x].n).join('、')}的经验加成`]]);
 const wrap=(cls,nm,st,b)=>gwCard(cls,c,ic,nm,st,inf+gwTrack(hd?3:n,hd||full,'提纯',c,tips,mutBt(e))+b+aff);
 if(hd)return wrap('full',`${e}灵根`,'归一',gwLater('已归入混沌灵根','','已养到头'));
 if(!own){const y=yinlingCost(e);return wrap('off',`${e}灵根`,gwNb()||'未有',gwStep('引灵 · 添这一系','各系加成各算各的，系多不吃亏；已有几系，材料就付几倍'+gwNbT(),'',gwNeeds(y),'yinling:'+e,'引灵',gwCan(y)))}
 const pc=puriCost(e),mc=mutCost(e),[w,side]=gwPick('r'+e,pc,full,n,'提纯',mutBt(e));
 const b=w==='a'?gwStep(`第${CN3[n]}次提纯`,`${e}系法术 +${pct(GROW.per)}，准头 +${BAL.wl.zt.per}`,side,gwNeeds(pc),'puri:'+e,`提纯 · 法术 +${pct(GROW.per)}`,gwCan(pc))
  :w==='f'?gwStep('求圆满',gwFull(e),side,gwDeed([MUTAW[e].d,pr/nd,`${fmt(pr)}<small>/${fmt(nd)}</small>`])+gwNeeds(mc),'mut:'+e,`圆满 · 伤害 +${pct(BAL.wl.rt.full)}`,ryOk(e))
  :w==='z'?gwLater('这一系已养到头','','已圆满'):gwLater(n?`已提纯 ${n} 次`:'尚未提纯','','本境界已养足');
 return wrap(full?'full':'',m?`${MUT[e].n}灵根`:`${e}灵根`,`<span${tipA(m?'旧 · 异变：'+mutD(e):'')}>+${pct(RTB+GROW.per*n)}</span>`,b)}

/* ---------- 根骨 ---------- */
function gwGuCard(m){const own=guHas(m),n=own?(S.guP||{})[m]||0:0,full=!!gwS().gy[m]&&own,c=SIGN[m][1],ic=mvi(MENIC[m],c),p=gyyNeedP(m),H=HOUTZ[GYTZ[m]];
 const tips=[0,1,2].map(i=>`第${CN3[i]}次淬骨：${m}门武技 +${pct(GROW.per)}，武技准头 +${BAL.wl.zt.per}\n准头只算最高的一门\n用${ITEMS[GROW.gc[i]].n} ${GROW.n[i]} 与${ITEMS[GROW.yd[i]].n} 5${i<n?'\n已完成':''}`);
 tips.push(`根骨圆满：${gwFull(m)}\n先淬骨两次\n${H.d}（${Math.floor(p*100)}%）${full?'\n已圆满':''}`);
 const wrap=(cls,st,b)=>gwCard(cls,c,ic,`${m}门`,st,gwInfo([['招牌',`<b style="color:${c}">${SIGN[m][0]}</b>`,`${m}门武技的招牌效果`]])+gwTrack(n,full,'淬骨',c,tips)+b);
 if(!own){const y=tongmaiCost();return wrap('off',gwNb()||'未通',gwStep('通脉 · 添这一门','各门加成各算各的；已通几门，材料就付几倍'+gwNbT(),S.bt>=2?`<button class="gwgo" data-gwyj="${m}"${tipA('易筋：拿已通的一门换成这一门，那一门的淬骨次数作废')}>拿一门换 ›</button>`:'',gwNeeds(y),'tongmai:'+m,'通脉',gwCan(y)))}
 const cc=cuiCost(m),gc=gyyCost(m),[w,side]=gwPick('g'+m,cc,full,n,'淬骨');
 const b=w==='a'?gwStep(`第${CN3[n]}次淬骨`,`${m}门武技 +${pct(GROW.per)}，准头 +${BAL.wl.zt.per}`,side,gwNeeds(cc),'cui:'+m,`淬骨 · 武技 +${pct(GROW.per)}`,gwCan(cc))
  :w==='f'?gwStep('求圆满',gwFull(m),side,gwDeed([H.d,p,Math.floor(p*100)+'%'])+gwNeeds(gc),'gy:'+m,`圆满 · 伤害 +${pct(BAL.wl.rt.full)}`,gyyOk(m))
  :w==='z'?gwLater('这一门已养到头','','已圆满'):gwLater(n?`已淬骨 ${n} 次`:'尚未淬骨','','本境界已养足');
 return wrap(full?'full':'',`+${pct(GUB+GROW.per*n)}`,b)}
function gwYijinModal(t){const c=yijinCost();modal(`<h3>易筋 · 换成${t}门</h3><p>选一门换掉，它的淬骨次数作废。</p><div class="gwns">${gwNeeds(c)}</div><div class="acts">${MENS.filter(guHas).map(f=>`<button class="btn" data-gw="yijin:${f}:${t}" ${gwCan(c)?'':'disabled'}>${mvi(MENIC[f],SIGN[f][1])}换掉${f}门（淬骨 ${(S.guP||{})[f]||0} 次）</button>`).join('')}</div>`)}

/* ---------- 尽头：混沌灵根、先天道体 ---------- */
function gwFin(ic,c,n,d,done,rows,cost,key,lab){if(!done&&S.bt<4)return '';const all=rows.every(r=>r[1]>=r[2]),ok=all&&gwCan(cost);
 return `<div class="gwfn ${done?'full':''}" style="--c:${c}"><div class="gwhd"><span class="gwic">${icon(ic,c)}</span><b>${n}</b><span class="gwfd">${d}</span><span class="gwpc">${done?'已成':''}</span></div>${done?'':`<div class="gwfr2">${rows.map(([t,v,m])=>`<span class="${v>=m?'ok':''}"><small>${t}</small>${vPips(Math.min(v,m),m,c)}<b>${v}/${m}</b></span>`).join('')}</div><div class="gwns wide">${gwNeeds(cost)}</div><button class="btn sm ${ok?'gold':''}" data-gw="${key}" ${ok?'':'disabled'}>${lab}</button>`}</div>`}

/* ---------- 体质 ---------- */
const TZIC={danxin:'pill',lingtong:'eye',fuxin:'fu'};
function gwTiHtml(){const own=S.bodies||[],o=[];
 const card=(cls,t,ic,st,id,b)=>gwCard(cls,t.c,ic,t.n,st,`<p>${tzD(id)}</p>`+b);
 if(S.body&&TIZHIM[S.body]){const t=TIZHIM[S.body];o.push(card('full',t,icon('body',t.c),'一直生效',S.body,gwLater('先天体质','','不用运转')))}
 Object.keys(HOUTZ).filter(id=>id!==S.body&&(S.bt>=2&&TZBAIYI.includes(id)||own.includes(id))).forEach(id=>{const t=TIZHIM[id],has=own.includes(id),on=S.body2===id,p=houP(id),c=tzCost(id),ic=icon(TZIC[id]||'body',t.c);
  if(has){o.push(card(on?'full':'',t,ic,on?'运转中':'已炼成',id,`<div class="gwsh"><b>已炼成，一直留着</b></div><div class="gwns"></div><button class="btn sm ${on?'':'pri'}" data-body2="${on?'':id}">${on?'停下':'运转'}</button>`));return}
  const n=Math.max(0,...MENS.map(m=>(S.guP||{})[m]||0));
  o.push(card('',t,ic,'未炼成',id,gwStep('炼成','','',gwDeed([HOUTZ[id].d,p,Math.floor(p*100)+'%'])+gwRow(tzCuiOk(id),icon('bone','#e8c56a'),'任一门淬骨',`${Math.min(n,GROW.tzCui)}<small>/${GROW.tzCui}</small>`,`<button class="gwgo" data-gwt="gu">去淬骨 ›</button>`)+gwNeeds(c),'tz:'+id,'炼成',tzOk(id))))});
 return `<div class="gwgr c3 gwbd">${o.join('')}</div>`}

const GWHELP={get root(){return `灵根决定哪系法术更强，也给对应技艺加经验。${S.bt>0?'\n每突破一次可再提纯一次；没有的系可以添。':''}${S.bt>1?'\n提纯两次后可求圆满。想去掉一系，在储物袋用洗灵果。':''}`},get gu(){return `根骨决定哪门武技更强。${S.bt>0?'\n每突破一次可再淬骨一次；没通的门可以添。':''}${S.bt>1?'\n淬骨两次后可求圆满，也可以拿一门去换。':''}`},ti:'百艺体质给炼丹、采集、符阵加成，和打斗无关。\n炼成后一直留着，同时只运转一种，可随时换。'};
function vGen(){const t=gwTab();
 const seg=`<div class="gwtb"><div class="seg" role="tablist">${GWTAB.filter(([k])=>k!=='ti'||gwTiOn()).map(([k,n,d,ic,c])=>`<button role="tab" aria-selected="${t===k}" class="${t===k?'on':''}" data-gwt="${k}">${icon(ic,t===k?'#fff':c)}<span>${n}<small>${d}</small></span></button>`).join('')}</div>${t==='root'?`<span class="gwnm">${rootHtml()} ${rootName()}</span>`:''}${vInfo(GWHELP[t])}</div>`;
 if(t==='ti')return seg+gwTiHtml();
 if(t==='root'){const L=ELS.filter(e=>S.bt>0||S.root.includes(e)||isHundun()).sort((a,b)=>S.root.includes(b)-S.root.includes(a));
  return `${seg}<div class="gwgr c5">${L.map(gwRootCard).join('')}</div>${gwFin('lotus','#c890ff','混沌灵根',`所有技艺 +${pct(RB[1])}，五行伤害 +30%，渡劫雷威 -10%`,isHundun(),[['提纯满的系',ELS.filter(e=>S.root.includes(e)&&((S.rootP||{})[e]||0)>=3).length,5],['圆满的系',mutAll().length,GROW.hd.mut]],hdCost(),'hd','炼混沌灵根')}`}
 const L=MENS.filter(m=>S.bt>0||guHas(m)).sort((a,b)=>guHas(b)-guHas(a));
 return `${seg}<div class="gwgr c4">${L.map(gwGuCard).join('')}</div>${gwFin('body','#ffe07a','先天道体','全部经验 +10%，渡劫雷威 -5%',!!((S.gw&&S.gw.dt)||S.body==='daoti'),[['淬骨满的门',MENS.filter(m=>guHas(m)&&((S.guP||{})[m]||0)>=3).length,4],['圆满的门',tzAll().length,GROW.dt.body]],dtCost(),'dt','炼先天道体')}`}
VIEWS.gen=vGen;
/* 修炼、炼体、炼法页上的跳转 */
const GWJ={cult:'root',fa:'root',ti:'gu'};
const gwJump=k=>GWJ[k]&&navVis('gen')?`<button class="gwgo gwj" data-gwt="${GWJ[k]}">${GWJ[k]==='gu'?`${icon('bone','#e8c56a')}根骨 ${(S.gu||[]).join('、')}`:`${icon('root','#8fe0b0')}${rootName()}`} ›</button>`:'';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gwt],[data-gwx],[data-gwmap],[data-gwyj]');if(!b||b.disabled)return;const d=b.dataset;e.preventDefault();e.stopPropagation();
 if(d.gwt){if(S.view==='gen'){GWT=d.gwt;force=dirty=true}else gwOpen(d.gwt)}
 else if(d.gwx){GWF[d.gwx]=!GWF[d.gwx];force=dirty=true}
 else if(d.gwyj){gwYijinModal(d.gwyj);return}
 else{S.cmap=+d.gwmap;cSec='map';S.view='combat';force=dirty=true;window.scrollTo({top:0})}render()},true);
