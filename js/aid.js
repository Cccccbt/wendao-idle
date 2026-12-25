/* ===================== 加成格（v0.160.0） =====================
   炼法的符、炼体的器具不再直接拿来修行，改成一段时间的加成（data.js 的 AIDT / ITEMS[x].aid）。
   每一类一格：炼法符、炼体器具、聚灵符、法术符、气血器具、武技器具。选好一样，做对应的事时自动用一件，
   做的时候才计时，用完自动续下一件，闭关也一样；同一格同时只起一件。
   S.aid {格: 物品}，S.aidT {格: {id, left 秒}}；AIDON 是此刻起效的物品，recalc 照它加成。 */
let AIDON=[];
const AIDKS=Object.keys(AIDK);
/* 眼下做的事用不用得上：做的事对得上；间隔类只管自己那段及以下的练法；渡劫时不算 */
function aidFit(id){const g=(ITEMS[id]||{}).aid,A=S.act;if(!g||!A||TRB||!g.sk.includes(A.sk))return false;
 if(g.k==='xp'&&S.buffs.juling>0)return false;/* 旧版用掉的聚灵符还没过去，先不叠 */
 return !g.cut||aidLvOk(g,ALLACT[A.id])}
const aidLvOk=(g,a)=>!!a&&a.lv<=LVCAP[g.t];
const aidRun=k=>{const c=S.aidT[k];return c&&c.left>0&&ITEMS[c.id]?c:null};
const aidOn=k=>{const c=aidRun(k);return c&&aidFit(c.id)?c.id:null};
/* 这个动作的间隔打几折（只算本体正在做的那门） */
const aidCutId=a=>{const id=(a.sk==='fa'||a.sk==='ti')&&S.act&&S.act.sk===a.sk?aidOn(a.sk):null;return id&&ITEMS[id].aid.cut&&aidLvOk(ITEMS[id].aid,a)?id:null};
const aidCutF=a=>{const id=aidCutId(a);return id?1-ITEMS[id].aid.cut:1};
function aidSync(){const l=AIDKS.map(aidOn).filter(id=>id&&ITEMS[id].aid.b);if(l.join()!==AIDON.join()){AIDON=l;recalc()}}
/* 渡劫只看自身本事：推演和开劫前先撤掉，不渡时下一刻自己接上 */
function aidMute(){if(AIDON.length){AIDON=[];recalc()}}
function aidTick(dt){for(const k of AIDKS){const c=S.aidT[k];let over=0;
  if(c&&!ITEMS[c.id])delete S.aidT[k];
  else if(c&&aidFit(c.id)){c.left-=dt;if(c.left<=0){over=c.left;delete S.aidT[k];if(S.aid[k]&&!has(S.aid[k]))log(`${ITEMS[S.aid[k]].n}用完了，这份加成停了`,'warn')}}
  const id=S.aid[k];if(!S.aidT[k]&&id&&has(id)&&aidFit(id)){add(id,-1);S.aidT[k]={id,left:Math.max(1,ITEMS[id].aid.sec+over)};dirty=true}}
 aidSync()}
/* 从储物袋「使用」：放进它那一格 */
function aidSet(k,id){S.aid[k]=id||null;if(id)log(`${ITEMS[id].n}已放进加成格：${aidWhen(id)}自动用，${aidFxT(id)}`,'good');force=dirty=true}

/* ---------- 说明 ---------- */
const aidWhen=id=>{const g=ITEMS[id].aid;return g.k==='xp'?g.sk.map(s=>SK[s].n).join('、')+'时':AIDK[g.k].w};
const aidMin=id=>`${Math.round(ITEMS[id].aid.sec/60)} 分钟`;
const aidFxT=id=>{const g=ITEMS[id].aid;return g.cut?`${SK[g.k].n}间隔 -${pct(g.cut)}`:g.k==='xp'?`${g.sk.map(s=>SK[s].n).join('、')}经验 +${pct(Object.values(g.b)[0])}`:fxText(g.b)};
const aidUse=id=>{const g=ITEMS[id].aid;return `放进加成格，${aidWhen(id)}自动用上：${aidFxT(id)}，一件管 ${aidMin(id)}，用完自动续。${g.cut&&S.bt>g.t?`只对 ${LVCAP[g.t]} 级及以下的练法有用。`:''}`};
/* 三种斩妖加成的小图标：法术、气血、武技；其余用五项数值的图标 */
const AIDIC={sp:()=>asi('mp'),hp:()=>asi('hp'),wu:()=>asi('zy')};
const aidFxH=id=>{const g=ITEMS[id].aid;return g.cut?`${bfi('t')}间隔 -${pct(g.cut)}`:g.k==='xp'?`${bfi('x')}经验 +${pct(Object.values(g.b)[0])}`:AIDIC[g.k]()+fxText(g.b)};
const aidItems=k=>Object.keys(ITEMS).filter(i=>ITEMS[i].aid&&ITEMS[i].aid.k===k);
/* 这一格本境界有没有东西可放 */
const aidSee=k=>aidItems(k).some(i=>rOk('i:'+i));
const aidLeftT=s=>s>=60?`${Math.ceil(s/60)} 分`:`${Math.ceil(s)} 秒`;
TIPS.aid=k=>{const c=aidRun(k),id=S.aid[k],show=c?c.id:id,I=show&&ITEMS[show];
 const src=aidItems(k).filter(i=>rOk('i:'+i)).map(i=>tpR(`${icon(ITEMS[i].ic,ITEMS[i].c)} ${ITEMS[i].n}`,`${aidFxH(i)}`,has(i)?'':'dim')).join('');
 return tpH(`${I?icon(I.ic,I.c)+' ':''}${AIDK[k].n}`,c?`剩 ${aidLeftT(c.left)}`:id?'待用':'没放')+(I?tpP(`${I.n}：${aidFxT(show)}，${aidWhen(show)}才计时。`)+(id&&id!==show?tpP(`用完换上${ITEMS[id].n}。`):!id?tpP('用完不再续。'):tpR('还有',`${fmt(S.bank[id]||0)} 件，每件 ${aidMin(id)}`)):'')+(src?`<div class="tts">这一格能放</div>${src}`:'')+tpP('点一下换','hint')};
/* 一排加成格：图标、效果、剩余时间条；点开挑选 */
function aidRow(ks){const l=ks.filter(aidSee);if(!l.length)return '';
 return `<div class="aidr">${l.map(k=>{const c=aidRun(k),id=c?c.id:S.aid[k],I=id&&ITEMS[id],n=I?S.bank[S.aid[k]]||0:0,on=!!aidOn(k),out=I&&!c&&!has(id);
  return `<button class="aidb${I?on?' on':out?' out':'':' emp'}" data-slot="aid:${k}|0" data-tipk="aid:${k}" aria-label="${AIDK[k].n}：${I?I.n:'没放'}"><span class="aidi">${I?icon(I.ic,I.c):icon(k==='ti'||k==='hp'||k==='wu'?'post':'fu','#6f7f78')}</span><span class="aidt"><small>${I?I.n:AIDK[k].n}${I&&S.aid[k]?` ×${fmt(n)}`:''}</small><b>${I?aidFxH(id):'＋ 放一样'}</b><i class="aidp"><u id="aidp-${k}" style="width:${c?(c.left/ITEMS[c.id].aid.sec*100).toFixed(1):0}%"></u></i></span></button>`}).join('')}</div>`}
/* 选用弹窗里的一张卡 */
const aidCardO=id=>{const I=ITEMS[id];return {n:I.n,ic:icon(I.ic,I.c),c:'#ffffff12',st:[aidFxH(id),`${bfi('t')}管 ${aidMin(id)}`],right:`×${fmt(S.bank[id]||0)}`,d:ITEMS[id].aid.cut&&S.bt>ITEMS[id].aid.t?`只对 ${LVCAP[ITEMS[id].aid.t]} 级及以下的练法有用`:''}};
const aidOpts=k=>aidItems(k).filter(i=>has(i)||S.aid[k]===i).sort((a,b)=>ITEMS[b].aid.t-ITEMS[a].aid.t).map(i=>[i,aidCardO(i)]);
/* 没得放时说去哪做 */
const aidHint=k=>{const l=aidItems(k).filter(i=>rOk('i:'+i)),s=[...new Set(l.map(i=>ACT.fu.some(a=>a.out&&a.out[i])?'fu':'forge'))];return `<p class="tool">${l.map(i=>ITEMS[i].n).join('、')}都能放，${s.map(x=>`<a href="#" data-go="${x}">在「${SK[x].n}」做</a>`).join('，')}。</p>`};
