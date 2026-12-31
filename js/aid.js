/* ===================== 加成格（v0.160.0，v0.164.0 起按次数） =====================
   炼法的符、炼体的器具、神识的魂灯不直接拿来修行，改成管若干次的加成（data.js 的 AIDT / ITEMS[x].aid）：那门修行的经验多几成，单独相乘（v0.182）。
   每一类一格：炼法符、炼体器具、魂灯、聚灵符、感悟符、寻材器具、猎妖器具。选好一样，做对应的事时自动用一件，
   做完一次扣一次（斩妖打完一只扣一次，输赢都算；一次超过十秒的每十秒算一次），闲着不扣，用完自动续下一件，闭关也一样；同一格同时只起一件。
   S.aid {格: 物品}，S.aidT {格: {id, left 还剩几次}}；AIDON 是此刻起效的物品，recalc 照它加成。 */
let AIDON=[];
const AIDKS=Object.keys(AIDK);
/* 眼下做的事用不用得上：做的事对得上；加修行经验的（xm）只管自己那段及以下的练法，关隘不算，这门已练到本境上限也不算；渡劫时不算 */
function aidFit(id,A=S.act){const g=(ITEMS[id]||{}).aid;if(!g||!A||TRB||!g.sk.includes(A.sk))return false;
 if(g.k==='xp'&&S.buffs.juling>0)return false;/* 旧版用掉的聚灵符还没过去，先不叠 */
 if(g.k==='sp'&&(S.bt<1||S.xp.cult>=cultCap()&&L('shen')>=lvCap('shen')))return false;/* 修为神识都到顶，或炼气斩妖不长修为：用不上 */
 return !g.xm||!atCap(A.sk)&&aidLvOk(g,ALLACT[A.id])}
const aidLvOk=(g,a)=>!!a&&!a.stg&&a.lv<=LVCAP[g.t];/* 关隘用不上，也不白扣 */
const aidRun=k=>{const c=S.aidT[k];return c&&c.left>0&&ITEMS[c.id]?c:null};
const aidOn=k=>{const c=aidRun(k);return c&&aidFit(c.id)?c.id:null};
/* 这个动作的经验再乘多少（只算本体正在做的那门，分身不沾光）；单独相乘，不进 xp_* 的加法池，也不乘熟练度 */
const aidXId=a=>{const id=(a.sk==='fa'||a.sk==='ti'||a.sk==='shen')&&S.act&&S.act.sk===a.sk?aidOn(a.sk):null;return id&&ITEMS[id].aid.xm&&aidLvOk(ITEMS[id].aid,a)?id:null};
const aidX=a=>{const id=a&&aidXId(a);return id?1+ITEMS[id].aid.xm:1};
/* 某门技艺眼下的倍数：按本体正在做的那件事算 */
const aidXk=k=>S.act&&S.act.sk===k?aidX(ALLACT[S.act.id]):1;
/* 经验明细里的一行 */
const aidXR=a=>{const id=a&&aidXId(a);return id?[{n:ITEMS[id].n,v:1+ITEMS[id].aid.xm}]:[]};
/* 直接服用的丹符（S.buffs，记还剩几次）也只在做对应的事时起效；渡劫不算 */
let BUFSIG='',BUFMUTE=false;
const buffFit=(k,sk)=>k in BUFSK&&(!BUFSK[k]||BUFSK[k].includes(sk)),buffOn=k=>S.buffs[k]>0&&!BUFMUTE&&!TRB&&!!S.act&&buffFit(k,S.act.sk);
const bufSig=()=>Object.keys(BUFSK).filter(buffOn).join();
const BUFOLD={qingxin:'qingxin',juling:'fu_ling'},bufId=k=>BUFOLD[k]||Object.keys(ITEMS).find(i=>ITEMS[i].bf===k),bufIt=k=>ITEMS[bufId(k)]||{n:''};
function aidSync(){const l=AIDKS.map(aidOn).filter(id=>id&&ITEMS[id].aid.b);if(l.join()!==AIDON.join()||bufSig()!==BUFSIG){AIDON=l;recalc()}}
/* 渡劫只看自身本事：推演和开劫前先撤掉，不渡时下一刻自己接上 */
function aidMute(){if(AIDON.length||BUFSIG){AIDON=[];BUFMUTE=true;recalc();BUFMUTE=false}}
/* 空着的格子点上一件 */
function aidFill(k,over=0){const id=S.aid[k];if(!S.aidT[k]&&id&&has(id)&&aidFit(id)){add(id,-1);S.aidT[k]={id,left:Math.max(1,ITEMS[id].aid.uses+over)};dirty=true}}
function aidTick(){for(const k of AIDKS){const c=S.aidT[k];if(c&&!ITEMS[c.id])delete S.aidT[k];aidFill(k)}aidSync()}
/* 本体做完一次：对得上的加成各扣一次。t 是这一次的基础用时，超过十秒的每十秒算一次；A 是刚做完的那件事（做完可能已经停手） */
function cntUse(sk,t,A){if(!A)return;const w=Math.max(1,Math.ceil(t/10)),X={sk,id:A.id};
 /* 六种斗法丹同服：斩一只只扣剩得最多的那一种，一样多照 DOUF 的次序 */const dm=sk==='combat'?DOUF.reduce((a,k)=>(S.buffs[k]||0)>(a?S.buffs[a]:0)?k:a,''):'';
 for(const k in S.buffs)if(S.buffs[k]>0&&buffFit(k,sk)&&(sk!=='combat'||!DOUF.includes(k)||k===dm)){S.buffs[k]=Math.max(0,S.buffs[k]-w);if(!S.buffs[k]){log(`${bufIt(k).n}的药效用完了`,'warn');force=true}}
 for(const k of AIDKS){const c=S.aidT[k];if(!c||!ITEMS[c.id]||!aidFit(c.id,X))continue;c.left-=w;if(c.left<=0){delete S.aidT[k];if(S.aid[k]&&!has(S.aid[k]))log(`${ITEMS[S.aid[k]].n}用完了，这份加成停了`,'warn');aidFill(k,c.left)}}
 aidSync()}
/* 从储物袋「使用」：放进它那一格 */
function aidSet(k,id){S.aid[k]=id||null;if(id)log(`${ITEMS[id].n}已放进加成格：${aidWhen(id)}自动用，${aidFxT(id)}`,'good');force=dirty=true}

/* ---------- 说明 ---------- */
const aidWhen=id=>{const g=ITEMS[id].aid;return g.k==='xp'?g.sk.map(s=>SK[s].n).join('、')+'时':AIDK[g.k].w};
const aidU=g=>g.sk[0]==='combat'?'只':'次',aidCnt=id=>`${ITEMS[id].aid.uses} ${aidU(ITEMS[id].aid)}`;
const aidFxT=id=>{const g=ITEMS[id].aid;return g.xm?`${SK[g.k].n}经验 +${pct(g.xm)}`:g.k==='xp'?`${g.sk.map(s=>SK[s].n).join('、')}经验 +${pct(Object.values(g.b)[0])}`:fxText(g.b)};
const aidUse=id=>{const g=ITEMS[id].aid;return `放进加成格，${aidWhen(id)}自动用上：${aidFxT(id)}，一件管 ${aidCnt(id)}，用完自动续。${g.xm&&S.bt>g.t?`只对 ${LVCAP[g.t]} 级及以下的练法有用。`:''}`};
/* 三种斩妖加成的小图标：修为神识、掉落、双倍 */
const AIDIC={sp:()=>bfi('x'),hp:()=>asi('drop'),wu:()=>bfi('d')};
const aidFxH=id=>{const g=ITEMS[id].aid;return g.xm||g.k==='xp'?`${bfi('x')}经验 +${pct(g.xm||Object.values(g.b)[0])}`:AIDIC[g.k]()+fxText(g.b)};
/* 物品和制作卡片悬停里的一行：图标、效果、次数 */
const aidTag=id=>`${aidFxH(id)}　${CNTI}管 ${aidCnt(id)}`;
const aidItems=k=>Object.keys(ITEMS).filter(i=>ITEMS[i].aid&&ITEMS[i].aid.k===k);
/* 器具图标角上的用途小标：炼体、神识、斩妖；tip 为真时可以单独悬停 */
const AIDWH={ti:()=>[icon(SK.ti.ic,SK.ti.c),'炼体用'],shen:()=>[icon(SK.shen.ic,SK.shen.c),'练神识用'],hp:()=>[icon('cross','#ff9a7a'),'斩妖用'],wu:()=>[icon('cross','#ff9a7a'),'斩妖用']};
/* 过炼体关隘用的针、锤、钉也算炼体用 */
const tiGate=id=>ACT.forge.some(a=>a.out&&a.out[id])&&consOf(id).find(a=>a.sk==='ti'&&a.stg),aidWh=id=>{const g=(ITEMS[id]||{}).aid;return g?g.k:tiGate(id)?'ti':''};
const aidMark=(id,tip)=>{const w=AIDWH[aidWh(id)];if(!w)return '';const [h,n]=w();return `<i class="aidm${tip?' stv':''}" role="img" aria-label="${n}"${tip?` data-tipk="aidm:${id}"`:''}>${h}</i>`};
TIPS.aidm=id=>{const g=ITEMS[id].aid,[h,n]=AIDWH[aidWh(id)]();return tpH(`${h} ${n}`,g?AIDK[g.k].n:'关隘器具')+tpP(g?`放进加成格，${aidWhen(id)}自动用上：${aidFxT(id)}`:`过炼体关隘「${STG.ti[tiGate(id).stg.i].n}」时用`)};
/* 这一格本境界有没有东西可放 */
const aidSee=k=>aidItems(k).some(i=>rOk('i:'+i));
/* 剩余次数的小图标：一叠算筹 */
const CNTI='<svg class="bfi" viewBox="0 0 24 24" role="img" aria-label="剩余次数"><path d="M5 4v16M10 4v16M15 4v16M20 4v16" stroke="#e8c87a" stroke-width="2.600" stroke-linecap="round"/><path d="M2.500 17L22 7" stroke="#ff8a5a" stroke-width="2.400" stroke-linecap="round"/></svg>';
/* 剩余次数：「aid:格」或「buf:药效」。数字由 cntSync 单独改，不必重画整块（右栏重画会打断下拉） */
const cntLeft=s=>{const [t,k]=s.split(':');return t==='aid'?(aidRun(k)||{left:0}).left:S.buffs[k]||0},cntH=s=>`${CNTI}<em data-cn="${s}">${fmt(cntLeft(s))}</em>`;
function cntSync(){document.querySelectorAll('[data-cn]').forEach(e=>{const v=fmt(cntLeft(e.dataset.cn));if(e.textContent!==v)e.textContent=v})}
/* 直接服用的丹符：图标加剩余次数，说明在悬停里 */
const bufFx=k=>k==='wudao'?`${bfi('x')}所有经验 ×1.50`:k==='tongling'?'灵兽契约增长翻倍':k==='shenxing'?bfFx({spd_herb:.25}):k==='juling'?bfFx({xp_cult:.25}):BUFFB[k]?fxText(BUFFB[k]):'';
TIPS.buf=k=>{const I=bufIt(k);return tpH(`${icon(I.ic,I.c)} ${I.n}`,`剩 ${fmt(S.buffs[k]||0)} ${(BUFSK[k]||[])[0]==='combat'?'只':'次'}`)+tpP(bufFx(k))+tpP(`${BUFSK[k]?BUFSK[k].map(s=>s==='combat'?'斩妖':SK[s].n).join('、'):'做任何事'}时起效，做一次扣一次，闲着不扣。`,'hint')};
const bufKs=sk=>Object.keys(BUFSK).filter(k=>S.buffs[k]>0&&buffFit(k,sk));
const bufChip=k=>{const I=bufIt(k);return `<span class="bufc" data-tipk="buf:${k}">${icon(I.ic,I.c)}${cntH('buf:'+k)}</span>`};
/* 右栏「同时在做」本体那一行下面：正在起效的加成 */
function cntNow(){if(!S.act)return '';const l=[...AIDKS.filter(aidOn).map(k=>{const I=ITEMS[aidOn(k)];return `<span class="bufc" data-tipk="aid:${k}">${icon(I.ic,I.c)}${cntH('aid:'+k)}</span>`}),...bufKs(S.act.sk).map(bufChip)];return l.length?`<div class="bufs">${l.join('')}</div>`:''}
TIPS.aid=k=>{const c=aidRun(k),id=S.aid[k],show=c?c.id:id,I=show&&ITEMS[show];
 const src=aidItems(k).filter(i=>rOk('i:'+i)).map(i=>tpR(`${icon(ITEMS[i].ic,ITEMS[i].c)} ${ITEMS[i].n}`,`${aidFxH(i)}`,has(i)?'':'dim')).join('');
 return tpH(`${I?icon(I.ic,I.c)+' ':''}${AIDK[k].n}`,c?`剩 ${fmt(c.left)} ${aidU(ITEMS[c.id].aid)}`:id?'待用':'没放')+(I?tpP(`${I.n}：${aidFxT(show)}，${aidWhen(show)}${ITEMS[show].aid.sk[0]==='combat'?'打完一只':'做一次'}扣一次，闲着不扣。${ITEMS[show].aid.xm?'与其他经验加成相乘。':''}`)+((ITEMS[show].aid.xm||ITEMS[show].aid.k==='xp')&&hasHelper()?tpP('经验用品只对你自己做的事起效，帮手不吃。','hint'):'')+(id&&id!==show?tpP(`用完换上${ITEMS[id].n}。`):!id?tpP('用完不再续。'):tpR('还有',`${fmt(S.bank[id]||0)} 件，每件 ${aidCnt(id)}`)):'')+(src?`<div class="tts">这一格能放</div>${src}`:'')+tpP('点一下换','hint')};
/* 一排加成格：图标、效果、剩余时间条；点开挑选 */
function aidRow(ks,sk){const l=ks.filter(aidSee),bf=bufKs(sk);if(!l.length&&!bf.length)return '';
 return `<div class="aidr">${l.map(k=>{const c=aidRun(k),id=c?c.id:S.aid[k],I=id&&ITEMS[id],n=I?S.bank[S.aid[k]]||0:0,on=!!aidOn(k),out=I&&!c&&!has(id);
  return `<button class="aidb${I?on?' on':out?' out':'':' emp'}" data-slot="aid:${k}|0" data-tipk="aid:${k}" aria-label="${AIDK[k].n}：${I?I.n:'没放'}"><span class="aidi">${I?icon(I.ic,I.c):icon(k==='shen'?'hundeng':{ti:'post',hp:'boneknife',wu:'whistle'}[k]||'fu','#6f7f78')}</span><span class="aidt"><small>${I?I.n:AIDK[k].n}${I&&S.aid[k]?` ×${fmt(n)}`:''}</small><b>${I?aidFxH(id):'＋ 放一样'}${c?`<span class="aidn">${cntH('aid:'+k)}</span>`:''}</b><i class="aidp"><u id="aidp-${k}" style="width:${c?Math.min(100,c.left/ITEMS[c.id].aid.uses*100).toFixed(1):0}%"></u></i></span></button>`}).join('')}${bf.map(bufChip).join('')}</div>`}
/* 选用弹窗里的一张卡 */
const aidCardO=id=>{const I=ITEMS[id];return {n:I.n,ic:icon(I.ic,I.c),c:'#ffffff12',st:[aidFxH(id),`${CNTI}管 ${aidCnt(id)}`],right:`×${fmt(S.bank[id]||0)}`,d:ITEMS[id].aid.xm&&S.bt>ITEMS[id].aid.t?`只对 ${LVCAP[ITEMS[id].aid.t]} 级及以下的练法有用`:''}};
const aidOpts=k=>aidItems(k).filter(i=>has(i)||S.aid[k]===i).sort((a,b)=>ITEMS[b].aid.t-ITEMS[a].aid.t).map(i=>[i,aidCardO(i)]);
/* 没得放时说去哪做 */
const aidHint=k=>{const l=aidItems(k).filter(i=>rOk('i:'+i)),s=[...new Set(l.map(i=>ACT.fu.some(a=>a.out&&a.out[i])?'fu':'forge'))];return `<p class="tool">${l.map(i=>ITEMS[i].n).join('、')}都能放，${s.map(x=>`<a href="#" data-go="${x}">在「${SK[x].n}」做</a>`).join('，')}。</p>`};
