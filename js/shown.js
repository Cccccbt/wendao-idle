/* 规格 59：战斗以外的数全部写到界面上。
   一处一个小签或图标，说明放悬停（data-tipk="sv:名字:参数"）。数字一律从代码里取，这里不写死。 */
const SV={};
TIPS.sv=k=>{const [n,...a]=k.split(':');return SV[n]?SV[n](...a):''};
const xch=(key,ic,txt,cls)=>`<span class="vch xch ${cls||''}" data-tipk="sv:${key}">${ic}${txt}</span>`;
/* 拆账：逐行列出，和加成来源悬停一个样 */
const svMax=v=>tpP(`最多 ${v}`,'hint');
const svAt=(on)=>on?icon('seal','#f2b632'):'';

/* ---------- 掉落小签：图标、名字、算上所有加成后的几率、保底 ---------- */
function dropList(x){const R=resB(x),d=B.drop||0,seen=id=>(S.pity||{})[id]||0,L2=[];
 const push=o=>{o.p=Math.min(1,o.p);L2.push(o)};
 if(SPMAT[x.id]){const [id,base]=SPMAT[x.id];push({k:'mat',id,base,p:matP(x),add:[['掉落加成',d],['妖兽研究',R.sp]],pity:pityLeft(x.id),cls:'spd'})}
 if(x.gd){const [g,base]=x.gd;push({k:'yb',id:g,base,p:ybP(x),add:[['掉落加成',d]],pity:Math.max(1,ybNeed(x)-seen('yb:'+g)),cls:'ybd'})}
 dropSee(x).forEach(([id,base,q])=>push({k:'d',id,q,base,p:dropP(x,base),add:[['掉落加成',d],['妖兽研究',R.drop]]}));
 const rare=(k,id,base)=>{const p=Math.min(1,base*R.rare);push({k,id,base,p,x2:R.rare>1,pity:Math.max(1,pityN(p)-seen(id))})};
 if(KEYDROP[x.id]){const [id,base]=KEYDROP[x.id];if(!has(id)&&rOk('i:'+id))push({k:'key',id,base,p:base,pity:Math.max(1,pityN(base)-seen(id))})}
 if(DFDROP[x.id]){const [id,base]=DFDROP[x.id];if(!has(id)&&rOk('i:'+id))rare('df',id,base)}
 if(PUDROP[x.id]){const [id,base]=PUDROP[x.id];if(!has(id)&&rOk('i:'+id))rare('pu',id,base)}
 const t=S.meta.town;
 if(x.boss&&t&&ZZM.ta&&!zzOn(t,'ta')&&!has(ZZM.ta.k)){const [base,pity]=ZZR.boss;push({k:'zz',id:ZZM.ta.k,base,p:base,pity:Math.max(1,pity-seen(ZZM.ta.k))})}
 return L2}
const dropName=o=>o.k==='yb'?`妖宝 · ${GEAR[o.id].n}`:ITEMS[o.id].n+(o.q>1?'×'+o.q:'');
const dropIc=o=>o.k==='yb'?gArtIc(o.id):icon(ITEMS[o.id].ic,ITEMS[o.id].c);
/* 研究不到两级时几率仍是 ?% */
const dropPct=(x,o)=>resPct(x,pct(o.p))+(o.pity?` · 保底 ${o.pity}`:'');
const dropChips=x=>dropList(x).map(o=>`<span class="dch ${o.cls||''}" data-tipk="sv:dp:${x.id}:${o.k}:${o.id}">${dropIc(o)}<i>${dropName(o)}</i><em>${o.x2?icon('star','#f2d36b'):''}${dropPct(x,o)}</em></span>`).join('');
SV.dp=(mid,k,id)=>{const x=MONM[mid],o=x&&dropList(x).find(y=>y.k===k&&y.id===id);if(!o)return '';
 let h=tpH(dropName(o),x.n);
 if(k==='yb')h+=tpP(fxText(GEAR[id].yb));else if(ITEMS[id])h+=tpP(itemUse(id));
 if(resPct(x,'')==='?%')h+=tpP('这种妖兽研究到两级，才看得清掉落几率。','hint');
 else{const add=(o.add||[]).filter(a=>a[1]>0);
  h+=tpR('底',pct(o.base))+add.map(([n,v])=>tpR(n,'+'+pct(v))).join('')+(o.x2?tpR('妖兽研究四级','×2'):'')+tpR('实际几率',pct(o.p));
  if(add.length)h+=tpP(`底 ${pct(o.base)} ×（1＋${add.map(([n,v])=>n+pct(v)).join('＋')}）＝${pct(o.p)}`,'dim')}
 if(o.pity)h+=tpP(`最多再 ${o.pity} ${k==='zz'?'只首领':'只'}必出`);
 if(k==='df'||k==='pu')h+=tpP('妖兽研究四级，几率翻倍','hint');
 return h};

/* ---------- 斩一只得多少修为、神识 ---------- */
function kxChips(m){if(!killXpN(m))return '';const K=kxMul(m);
 return (K.boss>1?xch('kx:'+m.id,crownI,` 首领×${K.boss}`,'y'):'')
  +(K.zone>1?xch('kx:'+m.id,icon('map','#7fd0b8'),`第二处起×${n2(K.zone)}`,'g'):'')
  +(K.low<1?xch('kx:'+m.id,icon('wheel','#ff8a7a'),`低${'一二三四五'[S.bt-MONT[m.id]-1]||''}境×${n2(K.low)}`,'r'):'')}
SV.kx=id=>{const m=MONM[id];if(!m||!killXpN(m))return '';const K=kxMul(m),base=cultDiv()*realmSpan()*KXP*(1+(B.kxp||0))*xpMul('cult');
 let h=tpH('这一只给的修为',m.n)+tpR('普通妖兽的底',n2(base));
 if(K.boss>1)h+=tpR('首领','×'+K.boss);
 if(K.zone>1)h+=tpR('本境界第二处起','×'+n2(K.zone));
 if(K.low<1)h+=tpR('比你境界低','×'+n2(K.low))+tpP(`比你低一个境界的妖兽，修为${KXB.low===.5?'减半':'×'+n2(KXB.low)}，再低再减半`,'hint');
 h+=tpR('这只给',n2(base*K.boss*K.zone*K.low));
 if(S.xp.cult>=cultCap())h+=tpP('修为已圆满，现在不再增长。','hint');
 return h};
SV.shen=()=>tpH('斩妖得神识','')+tpP(`斩妖时神识另得修为的 ${n2(KXB.shen*100)}%，再算神识经验加成。`);

/* ---------- 顿悟（根底里的一格） ---------- */
const dunTile=()=>`<div class="gdt${S.dun?'':' z'}" data-tipk="sv:dun">${icon('star','#f2d36b')}<span>顿悟</span><b>${S.dun?'雷威 -'+pct(S.dun):''}</b></div>`;
SV.dun=()=>tpH('顿悟','')+tpP(`第一次斩首领，或气血不到 ${pct(DUNWU.hp)} 时斩掉妖兽，有 ${pct(DUNWU.p)} 的机会顿悟：得 ${n2(DUNWU.mul)} 倍修为。`)
 +tpP(`修为已满时改成渡劫雷威 -${pct(DUNWU.step)}，最多攒到 -${pct(DUNWU.max)}。渡劫时各种降雷威合起来只认 ${pct(JCMAX)}。`)
 +(S.dun?tpR('已经攒到','-'+pct(S.dun)):'');

/* ---------- 这一场的经验分给灵兽、符、战傀 ---------- */
const SHK={yushou:['beastbook','#c9a46a','御兽'],fu:['fu','#f2d36b','制符'],kui:['puppet','#d9b34a','傀儡术']};
function shareChips(){const l=Object.keys(SHK).filter(k=>LASTSH[k]>=.005);if(!l.length)return '';
 return `<div class="vchips shr">${l.map(k=>xch('sh:'+k,icon(SHK[k][0],SHK[k][1]),Math.round(LASTSH[k]*100)+'%')).join('')}</div>`}
SV.sh=k=>tpH(`上一场分给${SHK[k][2]}`,Math.round((LASTSH[k]||0)*100)+'%')+tpP('这一场的经验，按灵兽、符、战傀各自打出的伤害占比分给驭兽、制符、傀儡术。');

/* ---------- 收服几率 ---------- */
function tameChip(){const x=S.act&&S.act.sk==='combat'?MONM[S.act.id]:MONM[S.meta.lastFoe];if(!x||x.boss||x.yw||x.qy||x.war||x.cc||x.jz)return '';const p=tameCh(x);
 return xch('tame:'+x.id,icon('beastbook','#c9a46a'),svAt(p>=TAME.max)+pct(p),'g')}
SV.tame=id=>{const x=MONM[id];if(!x)return '';const r=resB(x).tame,lv=L('yushou');
 return tpH('收服几率',x.n)+tpR('底',pct(TAME.base))+tpR(`驭兽 ${lv} 级`,'+'+pct(lv*TAME.lv))+(r?tpR('妖兽研究满了','+'+pct(r)):'')+tpR('现在',pct(tameCh(x)))
 +tpP(`${pct(TAME.base)} ＋ 驭兽等级每级 ${pct(TAME.lv)} ＋ 研究满了 ${pct(RTAME)}，最多 ${pct(TAME.max)}`,'dim')};

/* ---------- 宝箱里的东西 ---------- */
const chestP=p=>Math.min(1,p*(1+(B.drop||0)*CHESTK));
const chestHalf=()=>B.drop>0?xch('chest',asi('drop'),'掉落加成 ×'+n2(CHESTK),'dim'):'';
SV.chest=()=>tpH('宝箱和掉落加成','')+tpP(`宝箱里的东西，掉落加成只算${CHESTK===.5?'一半':' ×'+n2(CHESTK)}。`)+tpR('你的掉落加成',pct(B.drop||0))+tpR('宝箱里算',pct((B.drop||0)*CHESTK))+tpP('藏宝、幼崽、残件、图谱不吃掉落加成。','hint');
/* 秘境卡上的宝箱稀罕物 */
function chestChips(d){const l=[],seen=id=>(S.pity||{})[id]||0,c=(key,ic,txt,cls)=>l.push(xch(key,ic,txt,cls));
 const ci=id=>icon(ITEMS[id].ic,ITEMS[id].c);
 if(DGRELIC[d.id]){const id=DGRELIC[d.id];c('relic:'+d.id,ci(id),`${pct(RELIC.p)} · 保底 ${Math.max(1,RELIC.pity-seen(id))}`,'y')}
 if(d.beast&&MONM[d.beast])c('cub:'+d.id,icon('egg','#c9a46a'),pct(CUBP),'g');
 const pu=(key,id,p)=>{if(!has(id)&&rOk('i:'+id))c(key+':'+d.id,ci(id),`${pct(p)} · 保底 ${Math.max(1,pityN(p)-seen(id))}`,'y')};
 if(PUDG[d.id])pu('pudg','pu_taigu',PUDG[d.id]);
 if(ZCDG[d.id]&&!S.gear.some(x=>x.b===ZCDG[d.id]))pu('zcdg','pu_'+ZCDG[d.id],ZCP);
 const h=chestHalf();return l.length||h?`<div class="vchips">${h}${l.join('')}</div>`:''}
SV.relic=did=>{const id=DGRELIC[did];return tpH(ITEMS[id].n,'宝箱深处')+tpP(itemUse(id))+tpR('每趟',pct(RELIC.p))+tpP(`最多再 ${Math.max(1,RELIC.pity-((S.pity||{})[id]||0))} 趟必出`)};
SV.cub=did=>{const d=DGS.find(x=>x.id===did),m=MONM[d.beast];return tpH(`${m.n}幼崽`,'宝箱后')+tpR('每趟',pct(CUBP))+tpP(`身上要有${ITEMS[tameNeed(m)].n}，灵兽栏还要有空位。`)};
const svPu=(id,p,title)=>tpH(title||ITEMS[id].n,'宝箱里')+tpR('每趟',pct(p))+tpP(`最多再 ${Math.max(1,pityN(p)-((S.pity||{})[id]||0))} 趟必出`);
SV.pudg=did=>svPu('pu_taigu',PUDG[did]);
SV.zcdg=did=>svPu('pu_'+ZCDG[did],ZCP,`${GEAR[ZCDG[did]].n}器谱`);

/* ---------- 帮手斩妖不算研究加成 ---------- */
const helpKill=()=>xch('helpkill',asi('drop'),icon('cross','#ff8a7a'),'dim');
SV.helpkill=()=>tpH('帮手斩妖','')+tpP('帮手斩妖，不算妖兽研究给的掉落加成。');

/* ---------- 奇缘机缘 ---------- */
const qyChip=q=>qyLvOk(q)?xch('qy:'+q.id,icon('compass','#c890ff'),'机缘'):'';
SV.qy=id=>{const q=QYCM[id];if(!q)return '';const n=(S.pity||{})['qy_'+q.id]||0;
 return tpH('机缘','')+tpP(`做相关的事时有机会遇上奇缘。越久没遇上，机会越高：每多一次，机会多底数的${QYRAMP===200?'二百分之一':' 1/'+QYRAMP}，到顶必出。`)+tpR('现在每次',pct(Math.min(1,q.p*(1+(n+1)/QYRAMP))))+tpR('最迟再',`${Math.max(1,QYMAX-n)} 次`)};
