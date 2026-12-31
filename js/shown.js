/* 规格 59：战斗以外的数全部写到界面上。
   一处一个小签或图标，说明放悬停（data-tipk="sv:名字:参数"）。数字一律从代码里取，这里不写死。 */
const SV={};
TIPS.sv=k=>{const [n,...a]=k.split(':');return SV[n]?SV[n](...a):''};
const xch=(key,ic,txt,cls)=>`<span class="vch xch ${cls||''}" data-tipk="sv:${key}">${ic}${txt}</span>`;
/* 拆账：逐行列出，和加成来源悬停一个样 */
const svMax=v=>tpP(`最多 ${v}`,'hint');
const svAt=(on)=>on?icon('seal','#f2b632'):'';

/* ---------- 掉落小签：图标、名字、算上所有加成后的几率、保底 ---------- */
function dropList(x){const R=resB(x),d=B.drop||0,kd=kdDrop(x),KN=x.boss?'首领掉落':'小妖掉落',seen=id=>(S.pity||{})[id]||0,L2=[];
 const push=o=>{o.p=Math.min(1,o.p);L2.push(o)};
 if(SPMAT[x.id]){const [id,base]=SPMAT[x.id];push({k:'mat',id,base,p:matP(x),add:[['掉落加成',d],[KN,kd],['妖兽研究',R.sp]],pity:pityLeft(x.id),cls:'spd'})}
 if(x.gd){const [g,base]=x.gd;push({k:'yb',id:g,base,p:ybP(x),add:[['掉落加成',d],[KN,kd]],pity:Math.max(1,ybNeed(x)-seen('yb:'+g)),cls:'ybd'})}
 const G=x.boss&&x.cls===3&&!x.war&&!x.jz&&!x.qy?gwS():null;
 dropSee(x).forEach(([id,base,q])=>{const o={k:'d',id,q,base,p:dropP(x,base),add:[['掉落加成',d],[KN,kd],['妖兽研究',R.drop]]};
  /* 首领的精魄、灵髓另有保底（growWin） */
  if(G&&BOSSJP[x.id]===id){o.pity=S.kills[x.id]?Math.max(1,GROW.jpPity-(G.jp[x.id]||0)):1;o.note=`首领第一次斩必掉，之后每 ${GROW.jpPity} 次必掉一枚。`}
  if(G&&Object.values(SUIOF).includes(id)){const nx=suiNext(x),left=Math.max(1,GROW.suiPity-(G.sui||0));if(nx===id)o.pity=left;o.note=`每斩 ${GROW.suiPity} 次首领必掉一枚灵髓（各首领一起算，掉过任意一种就重新数）。再斩 ${left} 只还没掉，给${ITEMS[nx].n}。`}
  push(o)});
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
 if(o.note)h+=tpP(o.note,'hint');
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
function tameChip(){const x=S.act&&S.act.sk==='combat'?MONM[S.act.id]:MONM[S.meta.lastFoe];if(!x||x.boss||x.nt||x.yw||x.qy||x.war||x.cc||x.jz)return '';const p=tameCh(x);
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
 const h=chestHalf();return l.length||h?`<div class="vchips chst">${h}${l.join('')}</div>`:''}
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

/* ---------- 做一次动作可能额外得到的东西（副产物、藏宝） ---------- */
function bypList(a){const l=[],seen=id=>(S.pity||{})[id]||0,add2=(id,p,o)=>{if(ITEMS[id]&&rOk('i:'+id))l.push({id,p,...(o||{})})};
 const k=a.sk;
 if(k==='alch'&&a.out&&ITEMS.yaozha)add2('yaozha',BYPD.yaozha*(1-burnP(a)),{note:burnP(a)>0?`炼成才有机会得（${pct(BYPD.yaozha)}），炸炉不给；这里写的是算上炸炉（现在 ${pct(burnP(a))}）以后的几率。`:'炼成才有机会得。'});
 if(a.seed)add2(a.seed,BYPD.seed);
 if(k==='wood')l.push({id:'seed',p:BYPD.wood,n:'灵种',ic:'seed',c:'#8fe0b0',note:'从你种得了的灵种里随一种。'});
 if(k==='mine'){add2('zhusha',BYPD.zhusha);add2('lingjing',ljP(a),{ljf:true})}
 if(k==='shen'&&L('shen')>=30&&!a.stg)add2('lingmai',BYPD.lingmai);
 if(k==='herb'&&!S.meta.lg&&!has('lg_seed')&&L('herb')>=LGS.lv)add2('lg_seed',LGS.p,{pity:Math.max(1,LGS.pity-seen('lg_seed'))});
 const z=ZBAO.find(z=>z.isk===k);if(z&&!has(z.pu)&&!has(z.id)&&L(k)>=ZBS.lv&&(S.st.acts[k]||0)>=z.need)add2(z.pu,ZBS.p,{pity:Math.max(1,ZBS.pity-seen(z.pu))});
 const t=S.meta.town;if(t){const [p,pity]=ZZR.skill;ZZB.filter(z=>(z.sk||[]).includes(k)&&L(k)>=ZZR.lv&&!zzOn(t,z.id)&&!has(z.k)).forEach(z=>add2(z.k,p,{pity:Math.max(1,pity-seen(z.k))}))}
 if(a.gear&&GEAR[a.gear].slot==='weapon'&&k==='forge'&&L('forge')>=60&&!a.gin&&!has('pu_hongchen'))add2('pu_hongchen',HONGP,{pity:Math.max(1,pityN(HONGP)-seen('pu_hongchen'))});
 return l}
const bypN=o=>o.n||ITEMS[o.id].n,bypIc=o=>o.ic?icon(o.ic,o.c):icon(ITEMS[o.id].ic,ITEMS[o.id].c);
const bypChips=a=>{const l=bypList(a);return l.length?`<span class="byps">${l.map(o=>`<span class="vch xch stv" data-tipk="sv:byp:${a.id}:${o.id}" aria-label="${bypN(o)} ${pct(o.p)}">${bypIc(o)}${pct(o.p)}${o.pity?` · 保底 ${o.pity}`:''}</span>`).join('')}</span>`:''};
SV.byp=(aid,id)=>{const a=ALLACT[aid],o=a&&bypList(a).find(x=>x.id===id);if(!o)return '';
 let h=tpH(bypN(o),'做一次可能另得')+tpR('几率',pct(o.p));
 if(o.ljf)h+=tpP(`${pct(BYPD.lingjing)} ×（1＋等级 ${a.lv} × ${pct(BYPD.ljLv)}）${B.lingjing?`×（1＋灵晶加成 ${pct(B.lingjing)}）`:''}＝${pct(o.p)}`,'dim');
 if(o.pity)h+=tpP(`最多再 ${o.pity} 次必出`);
 return h+tpP(o.note||'')};

/* ---------- 熟练度带来的减时、减炸炉 ---------- */
function mastRows(a){const M=mastP(a.id),f=a.sk==='alch';
 return tpP(`前 ${MLK} 级每级用时 -${pct(MSP.a)}${f?`、炸炉 -${pct(MSP.ba)}`:''}；${MLK} 级以后每级 -${pct(MSP.b)}${f?`、-${pct(MSP.bb)}`:''}`,'dim')+(M.lv?tpR('现在合计',`用时 -${pct(mSpd(M.lv))}${f?`，炸炉 -${pct(1-mBurn(a))}`:''}`):'')}

/* ---------- 到顶以后、各种上限 ---------- */
const movkChip=k=>atCap(k)?xch('movk:'+k,icon(SK[k].ic,SK[k].c),`溢出 → 熟练度 ${pct(MOVK)}`,'y'):'';
SV.movk=()=>tpH('等级到顶以后','')+tpP(`等级到顶后，多出来的经验${MOVK===.5?'一半':' ×'+n2(MOVK)}记进正在做的这个动作的熟练度。`);
const svChip=sk=>{const v=B['sv_'+sk]||0;return v>=SVMAX?xch('svmax',icon('seal','#f2b632'),`不耗材 ${pct(SVMAX)}`,'stv'):''};
SV.svmax=()=>tpH('不耗材料','')+[['alch','炼丹'],['forge','炼器'],['fu','制符']].filter(([k])=>B['sv_'+k]>0).map(([k,n])=>tpR(n,pct(Math.min(SVMAX,B['sv_'+k]))+(B['sv_'+k]>=SVMAX?' 到顶':''))).join('')+tpP(`合计最多 ${pct(SVMAX)}，再加也不涨。`);
function burnCapChip(a){if(a.sk!=='alch')return '';const cut=B.burnRed||0;
 return cut>=BURN.redMax?xch('burncap:'+a.id,icon('seal','#f2b632'),'','stv'):''}
SV.burncap=id=>{const a=ALLACT[id];return tpH('炸炉率','到顶')+tpR('底',pct(burnBase(a)))+tpR('各种减免',pct(B.burnRed||0)+((B.burnRed||0)>=BURN.redMax?' 到顶':''))+tpP(`炸炉率的底最多 ${pct(BURN.max)}；各种减免合计最多减掉 ${pct(BURN.redMax)}。`)};
/* 根底里的不耗材料：有才摆 */
const svTile=()=>{const l=[['alch','炼丹'],['forge','炼器'],['fu','制符']].filter(([k])=>B['sv_'+k]>0);if(!l.length)return '';const cap=l.some(([k])=>B['sv_'+k]>=SVMAX);
 return `<div class="gdt" data-tipk="sv:svmax">${icon(cap?'seal':'bag','#f2b632')}<span>不耗材料</span><b>${l.map(([k,n])=>n+' '+pct(Math.min(SVMAX,B['sv_'+k]))).join(' ')}</b></div>`};
/* 灵兽副产物：产量几成 */
const byfChip=b=>{const f=bypF(b);return `<span class="vch xch" data-tipk="sv:byf:${b.u}">${n2(f*10)} 成<i class="hpl g byf"><u style="width:${f*100}%"></u></i></span>`};
SV.byf=u=>{const b=S.beasts.find(x=>x.u===+u);if(!b)return '';const w=(1-BYPK.min)/2*10,lv=clamp((b.lv-1)/BYPK.lv,0,1),ql=clamp(ylqLv(b.sp)/BYPK.ylq,0,1);
 return tpH('副产物产量',`${n2(bypF(b)*10)} 成`)+tpP(`产量从${BYPK.min===.1?'一成':n2(BYPK.min*10)+' 成'}涨到十成：一半看灵兽等级，一半看契约层数。`)+tpR('起步',`${n2(BYPK.min*10)} 成`)+tpR(`等级 ${b.lv}`,`+${n2(w*lv)} 成`)+tpR(`契约 ${ylqLv(b.sp)} 层`,`+${n2(w*ql)} 成`)};
/* 功法自己涨：还要多久涨满 */
const gfEta=id=>{const h=Math.max(0,LAYERXP[9]-(S.gfm[id]||0))/LAYERXP[9]*GFHOUR/mstM();return ' '+xch('gf:'+id,icon('book','#e8c56a'),`约 ${n2(h)} 小时`)};
SV.gf=id=>tpH(`《${GFM[id].n}》涨满还要`,'')+tpP(`学会以后自己慢慢涨，做事就在涨，大约 ${GFHOUR} 小时从零涨满。做事越快涨得越快。`)+(mstM()>1?tpP(`悟道台让它快了 ${pct(mstM()-1)}。`,'dim'):'');
/* 炼丹时偶得的丹方：整门技艺共用一条，摆在页头 */
const dfrollLeft=()=>L('alch')>=15&&DFROLL.some(x=>!has(x)&&rOk('i:'+x)),dfPity=()=>Math.max(1,pityN(BYPD.dfroll)-((S.pity||{}).dfroll||0));
const dfrollChip=()=>dfrollLeft()?' '+xch('dfroll',icon('slip','#c890ff'),`丹方 ${pct(BYPD.dfroll)} · 保底 ${dfPity()}`):'';
SV.dfroll=()=>tpH('丹方','开炉时偶得')+tpP('还没得过的丹方里随一张。')+tpR('每次',pct(BYPD.dfroll))+tpP(`最多再 ${dfPity()} 次必出`);

/* ========== 自建宗门 ========== */
const hasHelper=()=>S.pups.some(p=>p.kind!=='war');
/* 帮手做的这件事，会不会给宗门专属玩法攒点 */
const helpSect=a=>!!a&&((a.sk==='yushou'&&sOn('yl'))||(sOn('ql')&&['alch','herb','forge','zhen','fu','shen'].includes(a.sk))||(a.sk==='fu'&&a.out&&sOn('wf'))||(a.sk==='alch'&&sOn('dd')));
const sectwChip=()=>xch('sectw',icon('puppet','#d9b34a'),`宗门修行 ×${n2(HELPPT)}`,'dim');
const sectwOwn=id=>sOn(id)&&hasHelper()?' '+sectwChip():'';
SV.sectw=()=>tpH('帮手与宗门专属玩法','')+tpP(`帮手替你做事，给宗门专属玩法攒的点只算${HELPPT===.5?'一半':' ×'+n2(HELPPT)}。`);
const xpAidOn=()=>AIDKS.some(k=>{const id=aidOn(k),g=id&&ITEMS[id].aid;return g&&(g.xm||g.k==='xp')});
const selfOnly=()=>hasHelper()&&xpAidOn()?xch('selfonly',icon('body','#e6c7a0'),'只本体','dim'):'';
SV.selfonly=()=>tpH('加成格','')+tpP('加成格里的经验用品只对你自己做的事起效，帮手不吃。');

/* 天时、库银、气运、战力、外敌 */
const skyChip=t=>{const v=tsOf(t),left=TSN-t.tick%TSN;return `<em class="tsx">×${n2(v)} · 余 ${left} 次</em>`};
SV.inc=()=>{const t=S.meta.town;if(!t)return '';const ts=tsOf(t),cities=Object.keys(t.regions).filter(r=>(REGIONS.find(x=>x.id===r)||{}).t==='city').length,q=t.qy>=TINC.qyAt?1:TINC.qyK,va=vassalInc(t);
 let h=tpH('每次结算的收入',fmt(townFlow(t).inc))+tpR('底',TINC.base)+tpR(`弟子 ${t.disc} × ${n2(TINC.disc)} × 天时 ${n2(ts)}${q<1?` × 气运 ${n2(q)}`:''}`,n2(t.disc*TINC.disc*ts*q));
 if(cities)h+=tpR(`城池 ${cities} × ${TINC.city}`,n2(cities*TINC.city));if(t.sw)h+=tpR(`声望 ${fmt(t.sw)} × ${n2(TINC.sw)}`,n2(t.sw*TINC.sw));
 const mul=[];if(t.rk)mul.push(['品阶',t.rk*TINC.rk]);if(allyN(t))mul.push([`盟友 ${allyN(t)} 家`,allyN(t)*TINC.ally]);if(tIdea(t)==='shang')mul.push(['道统',TINC.shang]);if(dtOn(t,'shang',3))mul.push(['传承节点',TINC.dt]);
 if(mul.length)h+=mul.map(([n,v])=>tpR(n,'+'+pct(v))).join('')+tpR('以上合计再 ×',n2(townMul(t)));
 if(va)h+=tpR('附庸上缴','+'+fmt(va));return h};
const qyWarnChips=t=>t.qy>=TINC.qyAt?'':`<div class="vchips">${xch('qylow',icon('coin','#f2b632'),`上缴 ×${n2(TINC.qyK)}`,'r')}${xch('qylow',icon('body','#ff8a7a'),`弟子 -${pct(TINC.qyLeave)}`,'r')}</div>`;
SV.qylow=()=>tpH('气运偏低','')+tpP(`气运不到 ${TINC.qyAt}：弟子上缴打${n2(TINC.qyK*10)}折，每次结算还会走掉 ${pct(TINC.qyLeave)} 的弟子。`);
SV.tpow=()=>{const t=S.meta.town;if(!t)return '';const g=S.beasts.filter(x=>x.role==='guard').length,L2=[];const put=(n,v)=>{if(v)L2.push(tpR(n,n2(v)))};
 put(`演武场 ${t.b.yanwu} 级`,t.b.yanwu*TWPW.yanwu*(dtOn(t,'jian',3)?TWPW.dtJian:1));put(`护山大阵 ${t.b.hushan} 级`,t.b.hushan*TWPW.hushan);put(`弟子 ${t.disc} × ${TWPW.disc}`,t.disc*TWPW.disc);put('核心弟子',dzPower(t));
 put(`守山灵兽 ${g} 只`,g*TWPW.beast*(tSite(t)==='shou'?TWPW.site:1)*(tIdea(t)==='shou'?TWPW.shou:1));put('宗主亲自出手',t.pfight?power():0);
 const mul=[];if(tIdea(t)==='jian')mul.push(['道统',TWPW.jian]);if(t.rk)mul.push(['品阶',t.rk*TWPW.rk]);if(zzOn(t,'jian'))mul.push(['镇宗神剑',TWPW.zz]);
 return tpH('宗门战力',fmt(townPower(t)))+L2.join('')+(mul.length?mul.map(([n,v])=>tpR(n,'+'+pct(v))).join('')+tpR('以上合计再 ×',n2(townPowMul(t))):'')};
const foeChips=t=>`<div class="vchips">${xch('foe',icon('sword','#c890ff'),`第 ${t.ev+1} 次`)}${xch('foelose',icon('fruit','#ff8a7a'),`守不住：气运 -${FOE.qy}，库银丢${n2(FOE.gold*10)}成`,'r')}</div>`;
SV.foe=()=>tpH('外敌','')+tpP(`外敌每来一次强 ${pct(FOE.up-1)}，涨到本境界的上限为止。一半的机会来的是妖兽攻山。`);
SV.foelose=()=>tpH('守不住','')+tpP(`气运 -${FOE.qy}，库银丢${n2(FOE.gold*10)}成。`);
const raidChip=(t,id)=>{const n=(t.raided||{})[id]||0;return n?xch('raid:'+id,icon('sword','#ff8a7a'),`掠夺 ${n} 次 · 战力 ×${n2(1+n*WARK.raid)}`,'r'):''};
SV.raid=()=>tpH('被打过的宗门','')+tpP(`每掠夺它一次，它下次强 ${pct(WARK.raid)}（按原本的战力加）。`);
SV.morale=()=>tpH('胜率','')+tpP(`开战时双方各掷一次士气，×${n2(MORALE[0])} 到 ×${n2(MORALE[1])}，所以胜率不是十成十。`);
SV.wfu=()=>tpH('攻击符','')+tpP(`出征时烧 ${WARK.fuN} 张攻击符，弟子兵力 ×${n2(WARK.fu)}。`);
SV.wpup=()=>tpH('战傀随军','')+tpP(`出战的战傀一起上阵，兵力 ×${n2(WARK.pup)}。`);

/* ========== 坊市 ========== */
const ordOdds=ti=>{const c=[0,...MKTI,1];return c[ti+1]-c[ti]};
const bidMore=o=>{const v=o.items.reduce((a,[id,n])=>a+sellP(id)*n,0);return v>0?mkPay(o)/v-1:0};
const ordChips=o=>`<span class="ordx">${xch('ordq:'+o.ti,icon('coin','#f2b632'),`×${n2(OTIER[o.ti][1])} · ${pct(ordOdds(o.ti))}`)}${bidMore(o)>0?xch('ordm:'+o.s,icon('coin','#8fe0b0'),`比直接卖多 ${Math.round(bidMore(o)*100)}%`,'g'):''}</span>`;
SV.ordq=()=>tpH('收购单品质','')+OTIER.map((x,i)=>tpR(x[0],`${pct(ordOdds(i))} · 报酬 ×${n2(x[1])}`)).join('');
SV.ordm=s=>{const o=mk().ord.find(x=>x.s===+s);if(!o)return '';return tpH('比直接卖多','')+tpR('这单给',fmt(mkPay(o)))+tpR('直接卖掉',fmt(o.items.reduce((a,[id,n])=>a+sellP(id)*n,0)))};
const ordPayTip=o=>{const base=Math.round(o.g/OTIER[o.ti][1]);return `底价 ${fmt(base)}（随你的修为等级涨）× 品质 ×${n2(OTIER[o.ti][1])} ＝ ${fmt(o.g)}${mkPay(o)>o.g?`\n声望等级和别的加成多给 ${pct(mkPay(o)/o.g-1)}`:''}`};

/* 聚灵阵、祭炼按境界另算 */
const lszChip=()=>{const m=LSZM[Math.min(S.bt,4)]||1;return m!==1?xch('lszm',icon('gem','#7fd8ff'),`${REALMS[S.bt].n} ×${n2(m)}`,'y'):''};
SV.lszm=()=>tpH('聚灵阵的价','')+tpP(`耗费随境界提高；${REALMS[S.bt].n}期再 ×${n2(LSZM[Math.min(S.bt,4)]||1)}。`);
const jxHalf=g=>(gT(g)||1)<=JXLOW;

/* ========== 渡劫 ========== */
const trk=(key,ic,c,txt,cls)=>' '+xch(key,icon(ic,c),txt,cls);
const trkZ=()=>trk('trz','pan','#c890ff',`每道最多 ${pct(TRK.zhen)}`);
const trkD=()=>trk('trd','robe','#7fb8f0',`每道最多 ${pct(TRK.def)}`);
const trkF=()=>trk('trf','fu','#f2d36b',`每道最多 ${pct(TRK.fu)}`);
const trkS=()=>shenRed()>=TRK.shen?trk('trs','seal','#f2b632',`到顶 ${pct(TRK.shen)}`):trk('trs','eye','#c890ff',`最多 ${pct(TRK.shen)}`);
SV.trz=()=>tpH('护法阵盘','')+tpP(`阵法每道雷最多吸掉 ${pct(TRK.zhen)}，破甲雷只有 ${pct(TRK.zhenP)}。`);
SV.trd=()=>tpH('法衣','')+tpP(`法衣每道雷最多挡 ${pct(TRK.def)}；破甲雷下防御只算${TRK.defP===.5?'一半':' ×'+n2(TRK.defP)}。`);
SV.trf=()=>tpH('护身符','')+tpP(`护身符的护盾每道雷最多挡 ${pct(TRK.fu)}。`);
SV.trs=()=>tpH('神识','')+tpP(`神识减免心魔，最多 ${pct(TRK.shen)}。`);
/* 打赢宗门战可能带回的藏宝 */
function warLoot(t){const l=[],seen=id=>(S.pity||{})[id]||0,z=ZZM.jian;
 if(!zzOn(t,z.id)&&!has(z.k)){const [p,pity]=ZZR.war;l.push(xch('wjian',icon(ITEMS[z.k].ic,ITEMS[z.k].c),`${ITEMS[z.k].n} ${pct(p)} · 保底 ${Math.max(1,pity-seen(z.k))}`,'y'))}
 if(!has('pu_tiangang')&&rOk('i:pu_tiangang'))l.push(xch('wtg',icon(ITEMS.pu_tiangang.ic,ITEMS.pu_tiangang.c),`${ITEMS.pu_tiangang.n} ${pct(TGP)}`,'y'));
 return l.length?`<div class="vchips">${l.join('')}</div>`:''}
SV.wjian=()=>tpH(ITEMS[ZZM.jian.k].n,'打赢宗门战时')+tpR('几率',pct(ZZR.war[0]))+tpP(`最多再胜 ${Math.max(1,ZZR.war[1]-((S.pity||{})[ZZM.jian.k]||0))} 次必得。`);
SV.wtg=()=>tpH(ITEMS.pu_tiangang.n,'打赢宗门战时')+tpR('几率',pct(TGP));
