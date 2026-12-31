/* ===================== 规格 12：页面模板（v0.96.0） =====================
   悬停浮层、技艺页卡片模板、斩妖页三栏模板、消息里的物品图标。不改数值和玩法。 */

/* ---------- 悬停浮层的内容（main.js 的 #tip 来取） ---------- */
const TIPS={};TIPS.boab=boTip;
/* v0.98.1 秘境入口：上次结果（通关，或败于哪只、它剩几成气血），让玩家自己判断再不再进 */
TIPS.dg=id=>{const d=DGS.find(x=>x.id===id);if(!d)return '';const L0=((S.dgc||{}).last||{})[id],ago=L0?Math.max(0,S.time-(L0.t||0)):0,agoT=ago<60?'刚才':ago<3600?`${Math.floor(ago/60)} 分钟前`:`${Math.floor(ago/3600)} 小时前`;
return tpH(d.n,`需${REALMS[d.req].n} · 已通关 ${fmt(S.dgc.clears[id]||0)} 次`)+(!L0?tpP('这一世还没闯过。'):L0.ok?tpR('上次',`<b class="tok">通关</b>（${agoT}）`):tpR('上次',`<b class="tno">败于第 ${L0.i} / ${L0.n} 关 ${L0.m}${L0.boss?'（首领）':''}</b>`)+tpR('它还剩',`${pct(L0.mhp)} 气血`)+tpP(`${agoT}。${L0.mhp<=.25?'差一点就过了。':L0.mhp>=.7?'差得还远，先把配装练上去。':''}`))+tpP(`入场令符 ${ITEMS['lf'+(d.req+1)].n} ×${S.bank['lf'+(d.req+1)]||0}，战败撤离不退。`)};
/* v0.109.0 品阶印记：这一世渡的档与加成、历世最高；没到最高档只列更高档的名字，不写做法 */
TIPS.jie=k=>{const i=+k,J=JIE[i],t=jieT(i),mx=Math.max((S.meta.jieMax||{})[i]??-1,t??-1);
return tpH(t==null?TRIB[i].n:J.names[t],t==null?'这一世未渡':`${TRIB[i].n} · 第${'一二三'[t]}档`)+(t==null?'':jieRwd(i,t).map((x,n)=>tpP(n?x:J.d(t))).join(''))+tpR('历世最高',mx<0?'未渡过':J.names[mx])};
TIPS.jies=()=>tpH(realmName(),'突破的品阶')+jieMarks(false);
function tipOf(k){const i=k.indexOf(':'),f=TIPS[k.slice(0,i)];if(!f)return '';try{return f(k.slice(i+1))||''}catch(e){return ''}}
const tpI=(id,n,have)=>{const I=ITEMS[id];return `<span class="tii ${have===false?'no':''}">${icon(I.ic,I.c)}${I.n}${n?' ×'+fmt(n):''}</span>`};
const tpH=(t,sub)=>`<div class="tth"><b>${t}</b>${sub?`<span>${sub}</span>`:''}</div>`;
const tpR=(k,v,cls)=>`<div class="ttr ${cls||''}"><span>${k}</span><span>${v}</span></div>`;
const tpP=(t,cls)=>t?`<p class="ttp ${cls||''}">${t}</p>`:'';
const NAVD={gen:'灵根管法术，根骨管武技，都在这里养；有哪一系、哪一门，才能用那一路的招。',combat:'在山海舆图各处斩妖，收妖丹、材料和灵石。',dg:'一次一闯的秘境，要带令符进去。',yw:'献上引子才会应战，每次只打一场。',get sect(){return S.bt<2?'本宗的职司、宝库与宗门任务。':'本宗、诸宗传承与自建宗门。'},dong:'洞府的设施与灵脉。',gf:'学会即永久生效的功法。',zs:'法术与武技的配置与修习。',dao:'道果与大道。',life:'渡过圆满劫之后，在这里轮回转世。',get bank(){return S.bt<1?'所有材料与丹药。':'所有材料、丹药与符箓。'},gear:'法宝与装备。',shop:'交收购单得灵石和声望，声望换东西。'};

/* 左栏一行：等级与上限、上限何时提高、离下一级多远、现在给的加成、下一个解锁 */
TIPS.qy=v=>{const q=qyOf(v);if(!q)return tpH('奇缘','')+tpP('这门技艺没有奇缘。');const o=(S.qy||{})[q.id];if(!o){const h=qyHint(q);return tpH('奇缘',h.t)+(h.s?tpP(h.s):'')}
 return tpH(`奇缘「${q.n}」`,o.done?'已圆满':`第 ${o.s+1}/${q.steps.length} 步`)+tpP(o.done?q.rd:q.steps[o.s].t)};
TIPS.nav=k=>{if(!gAllow(k)){const e=NAV.find(x=>x[0]===k);return tpH((e&&e[1])||(SK[k]&&SK[k].n)||k,'未开放')+tpP(gLockTip(k),'bad')+(SYSLINE[k]?tpP(sysLine(k)):'')}const h=navTip(k);if(!(S.meta.seen||{})[k]){(S.meta.seen=S.meta.seen||{})[k]=1;dirty=true}return h};
function navTip(k){const fresh=!(S.meta.seen||{})[k],ln=SYSLINE[k]?tpP(sysLine(k),fresh?'new':''):'';
 if(!SK[k]){const d=NAVD[k];const e=NAV.find(x=>x[0]===k);return d?tpH(e?e[1]:k)+ln+tpP(d):'';}
 if(!gateOk(k))return tpH(SK[k].n)+tpP(`要到${REALMS[GATE[k]].n}才能修习`,'bad');
 const lv=L(k),cap=lvCap(k),xp=S.xp[k],nx=xpT(k)[lv],c=k==='cult',cx=c?cultCap():XPT[cap]-1;
 const left=c?Math.max(0,cx-xp):atCap(k)?0:Math.max(0,(lv>=cap?cx:nx)-xp);
 const bon=[];const xm=xpMul(k)*aidXk(k);if(xm!==1)bon.push(`${bfi('x')}经验 ×${xm.toFixed(2)}`);if(B['spd_'+k]||B.spd_all)bon.push(`${bfi('t')}速度 +${pct((B['spd_'+k]||0)+(B.spd_all||0))}`);if(bfDbl(k))bon.push(`${bfi('d')}双倍 ${pct(bfDbl(k))}`);if(cutS(k)||cutF(k)<1)bon.push(`${bfi('t')}间隔 ${[cutS(k)?`-${n2(cutS(k))} 秒`:'',cutF(k)<1?'-'+pct(1-cutF(k)):''].filter(Boolean).join(' ')}`);if(bfYld(k))bon.push(`${bfi('y')}收获量 +${pct(bfYld(k))}`);if(TOOLN[k]&&S.tools[k])bon.push(`${TOOLN[k][S.tools[k]]} +${S.tools[k]*10}%`);
 const nxu=(ACT[k]||[]).filter(a=>!a.zs&&!a.sp&&a.lv>lv&&rAct(a)&&(!a.pu||has(a.pu))).sort((a,b)=>a.lv-b.lv)[0];
 return tpH(SK[k].n,`${lv} / ${cap}`)+ln+tpR(c?'离大圆满':'离下一级',left>0?`${n2(left)} ${c?'修为':'经验'}`:'已到本境上限')+tpR('现在的加成',bon.length?bon.join(' · '):'暂无')+stBrief(k)+(nxu?tpR('下一个解锁',`${actName(nxu)}（${nxu.lv} 级）`):'');
}

/* 动作卡片：产物效果、材料够不够和来源、成功率、经验、操作提示 */
/* 静坐、炼化妖丹：卡上写每小时约多少修为（炼化按动作时间算，不含取妖丹的时间） */
const cultYd=a=>a.sk==='cult'&&Object.keys(a.in||{}).some(i=>/^yd\d$/.test(i));
const cultPh=a=>a.sk==='cult'&&(a.id==='x1'||cultYd(a))?` · 每小时约 ${fmt(Math.round(xpGain(a)/dur(a)*3600))} 修为`:'';
function actLvLeft(a){return a.sk!=='cult'&&L(a.sk)<aLv(a)&&!/境界|感应|宗主/.test(canDo(a,true)||'')?a.lv-L(a.sk):0}
/* 卡片右下角脉络小图的悬停：只讲从哪来、有什么用 */
TIPS.mai=id=>{const a=ALLACT[id];return a?`${tpH(actName(a))}${maiTip('a:'+id,true,'btn')}`:''};
TIPS.act=id=>{const a=ALLACT[id];if(!a)return '';const o=a.out&&Object.keys(a.out)[0],fx=actFx(a,o),why=canDo(a),lack=actLvLeft(a);
 let h=tpH(actName(a),`${SK[a.sk].n} ${a.lv} 级`);
 /* 先说这是什么、有什么用（use.js 现算），法宝和工具再列属性 */
 h+=tpP(actUse(a))+(o&&ITEMS[o].aid?tpP(aidTag(o)):'');if(fx&&(a.gear||a.tool))h+=tpP(fx);
 if(lack)h+=tpP(`还差 ${lack} 级`,'bad')+tpP(`多做「${SK[a.sk].n}」里低级的动作，积累经验升级`,'hint');else if(why&&!/缺少|不足/.test(why))h+=tpP(why,'bad');
 const ins=Object.entries(a.in||{});if(ins.length||(a.gin||[]).length){h+='<div class="tts">材料</div>';
  (a.gin||[]).forEach(b=>{const n=rwHave(b).length;h+=tpR(GEAR[b].n,n?`闲置 ${n}`:'未有',n?'':'bad')});
  ins.forEach(([i,n])=>{const have=S.bank[i]||0;h+=tpR(tpI(i,n,have>=n),fmt(have),have>=n?'':'bad')})}
 const f=a.sk==='alch'?burnP(a):0;if(f>0)h+=tpR('炸炉率',pct(f));
 h+=tpR('每次',`${bfi('t')}${dur(a)>=100?tFmt(dur(a)):dur(a).toFixed(2)+' 秒'} ${bfi('x')}${n2(xpGain(a))+(a.sk==='cult'?' 修为':' 经验')}${mGain(a)&&mEach(a)?` ${bfi('m')}${n2(mEach(a))} 熟练度`:''}`);
 if(a.gear){const q=qlFix(a)||0;h+=tpR('炼出',`<b style="color:${QC[q]}">${qIc(q)} ${QN[q]}</b>`)}
 if(!a.tool&&!a.pup){const M=mastP(a.id);h+=tpR(bfi('m')+'熟练度',`等级 ${M.lv} / ${MLMAX} · ${M.full?'已满级':`${n2(M.cur)} / ${fmt(M.need)} 经验`}`)+`<div class="msb">${bar(M.p,'','ms')}</div>`+tpP(`共做 ${fmt(S.st.acts[a.id]||0)} 次`,'dim')+mastRows(a)}
 const sh=why&&!lack&&/缺少|不足/.test(why);if(!lack&&(!why||sh))h+=tpP(sh?'材料齐了再点开始；右键或长按可先加入队列':'点击开始，右键或长按加入队列','hint');
if(typeof effA==='function'&&!a.tool&&!a.stg)h+='<div class="tts">效率</div>'+effTable(effA(a));if(typeof maiTip==='function')h+=maiTip('a:'+id,1);
return h};

/* 物品：用途简介、持有数；完整的来处去处看脉络 */
TIPS.item=id0=>{const [id,from]=id0.split(':'),I=ITEMS[id];if(!I)return '';const fx=itemUse(id);return tpH(`${icon(I.ic,I.c)} ${I.n}`,`持有 ${fmt(S.bank[id]||0)}`)+(fx?tpP(fx):'')+(I.aid?tpP(aidTag(id)):'')+(typeof effItemTip==='function'?effItemTip(id):'')+(typeof maiTip==='function'?maiTip('i:'+id,0,from):'')};

/* 招式：层数、伤害、出手用时、联动 */
TIPS.mv=id=>{const o=SPLM[id]?spCardO(id):BSM[id]?bsCardO(id):null;if(!o)return '';return tpH(o.n,o.tag)+(o.lv?tpR('层数',o.lv):'')+(o.st&&o.st.length?tpP(o.st.join(' · ')):'')+tpP(o.d||'')+(SPLM[id]&&SPLM[id].dmg?`<div class="tts srh"><span>单次伤害</span><b>约 ${fmt(splDmg(SPLM[id]))}</b></div>`+stHtml(SX.mv(id)).replace(/^<div class="tth">.*?<\/div>/,''):'')};

/* 页头动作时间徽章：先写缩短多少，再列速度的来源 */
/* 灵感四档一览 */
TIPS.pool=k=>{const p=poolPct(k);return tpH(`${SK[k].n} · 灵感`,pct(p))+POOLT(k).map(([t,b])=>tpR(`${p>=t?'✓ ':''}${pct(t)}`,bfFx(b),p>=t?'':'dim')).join('')+tpP('做这门技艺会慢慢攒灵感，到一档就一直有这一档的加成','dim')};
TIPS.bft=k=>{const r=SX.spd(k).real,s=cutS(k);return tpH(`${bfi('t')}${SK[k].n}动作时间`,[s?`-${n2(s)} 秒`:'',r===1?'':r>1?'-'+pct(1-1/r):'+'+pct(1/r-1)].filter(Boolean).join(' ')||'无加成')+tpP('先减固定的秒数，再逐条乘间隔，最后除以（1 + 速度）','dim')+(s?stSec('每次固定减少',sRows('cuts_'+k,v=>`-${n2(v)} 秒`),v=>`-${n2(v)} 秒`):'')+TIPS.st('spd:'+k)};

/* 对手按钮：类别、掉落、最近实测的几秒一只和每小时耗丹、对症（打过才显示） */
TIPS.mon=id=>{const x=MONM[id];if(!x)return '';const t=mstat(id);
 let h=tpH(x.n,`${x.el}属${x.boss?' · 首领':''}`);
 h+=tpR('气血',fmt(x.hp))+tpR('攻击',fmt(x.atk))+tpR('防御',fmt(x.def))+tpR(asi('hit')+'准头',`${hN(foeAcc(x))}${x.acc==null?'<small>攻击 + 10</small>':''}`,'acr')+tpR(asi('eva')+'身法',`${hN(foeEva(x))}${x.eva==null?'<small>防御的七成</small>':''}`,'acr')+tpR('间隔',n2(x.spd)+' 秒');
 if(MONT[x.id]!=null)h+=mxTip(x);
 const dc=cjDch(x.id)+(TSBO[x.id]||[]).map((b,i)=>tsDch(b,i?'再胜，最迟第五次':'首胜')).join('')+dropChips(x);if(dc)h+=`<div class="tts">掉落</div><div class="dchs">${dc}</div>`+(B.drop?tpP('几率已经算上你现在的掉落加成和妖兽研究。','dim'):'');
 h+=tpR('灵石',`${x.gold[0]}~${x.gold[1]}`);if(x.yw)h+=tpP(monInfo(x));
 if(t)h+=tpR('最近实测',`约 ${t.sec.toFixed(2)} 秒一只${t.ph>0?`，每小时耗丹约 ${n2(t.ph)} 颗`:''}`);
 const dz=dzTag(x);if(dz)h+=dz;const pn=penTag(x);if(pn)h+=pn;
 const R=(S.meta.bossRec||{})[x.id];if(x.boss||x.yw){if(R&&R.last)h+=tpR('上次',`${R.last.w?'胜':'败'} · ${R.last.t} 秒 · ${R.last.w?'你剩':'它剩'}气血 ${R.last.h}%`)+(R.best?tpR('最好纪录',R.best+' 秒'):'');else h+=tpP('还没打过','')}
 h+=tpP(`已斩 ${fmt(S.kills[x.id]||0)}`);h+=tpP('五行相克：金克木、木克土、土克水、水克火、火克金。出手五行克制对方，伤害 +30%、法术更易命中；被对方克制则伤害 -20%。','hint');return h};

/* ---------- 技艺页模板 ---------- */
function actCard(a){
if(a.pu&&!has(a.pu)){const P=ITEMS[a.pu];return `<div class="fig pulock"><h3>${icon('slip',P.c)} ${actName(a)} <span class="rwtag">未得器谱</span></h3><p class="tool">需要「${P.n}」。${P.d.split('来源：')[1]?'来源：'+P.d.split('来源：')[1]:''}</p><p class="tool">合铸：${a.gin.map(b=>GEAR[b].n).join('、')}</p></div>`}
const k=a.sk,why=canDo(a),on=S.act&&S.act.id===a.id,o=a.out&&Object.keys(a.out)[0],lack=actLvLeft(a);
const it=a.tool?{n:TOOLN[a.tool.sk][a.tool.t],ic:TOOLIC[a.tool.sk],c:TOOLC[a.tool.t]}:a.gear?{n:GEAR[a.gear].n,h:a.zs&&knowPath(ADVMK[a.gear])?gIc({b:a.gear,q:1,af:[]},GEAR[a.gear].slot):gArtIc(a.gear)}:a.pup?{n:a.pup.kind==='avatar'?'身外化身':(a.pup.corpse?'炼尸傀':PUPN[a.pup.tier]+(PUPK[a.pup.kind]||'')),ic:'puppet',c:['#b9874a','#b9874a','#5c6470','#a8e4ff','#ffd76a','#f2b632'][a.pup.tier]}:o?ITEMS[o]:{n:a.n,ic:SK[k].ic,c:SK[k].c};
const owned=a.pup&&a.pup.kind==='avatar'?`持有 ${avN()} / ${avCap()} 具`:a.gear?(()=>{const n=S.gear.filter(g=>g.b===a.gear).length;return n?'已有 '+n+' 件':null})():a.tool?((S.tools[a.tool.sk]||0)>=a.tool.t?'已有':null):o&&ITEMS[o]?'已有 '+fmt(S.bank[o]||0):null;
const lvLk=!!lack,hardLk=!!why&&!lvLk&&!/缺少|不足/.test(why),short=!!why&&!lvLk&&!hardLk;
const fxl=lvLk||hardLk?'':actFx(a,o),unit=k==='cult'?'修为':'经验';
const mats=a.in||(a.gin&&a.gin.length)?`<span class="ins">${(a.gin||[]).map(b=>{const n=rwHave(b).length;return `<span class="${n?'':'no'}" data-mai="g:${b}">${gArtIc(b)} ${GEAR[b].n}<em>${n?'闲置 '+n:'未有'}</em></span>`}).join('')}${Object.entries(a.in||{}).map(([i,n])=>`<span class="${has(i,n)?'':'no'}" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)} ${ITEMS[i].n} ×${n}<em>${fmt(S.bank[i]||0)}</em></span>`).join('')}</span>`:'';
/* 剩余可做次数写进熟练度那一行（不另起一行，卡片高度不跳） */
const got=/已圆满|已过此关|已拥有|已有一件/.test(why);
const cnd=a.in?(()=>{let n=Infinity;for(const i in a.in)n=Math.min(n,Math.floor((S.bank[i]||0)/a.in[i]));return n>0?` · <span class="cando">可做 ${fmt(n)} 次</span>`:''})():'';
const req=`<span class="req ${lvLk||(hardLk&&!got)?'bad':''}">${lvLk?`还差 ${lack} 级`:hardLk?why:short?'':aLv(a)>1?`${S.bt?RLMIC[rSeg(a.lv)]:''}${SK[k].n} ${a.lv} 级`:''}</span>`;
const body=`<span class="big">${it.h||icon(it.ic,it.c)}${o?aidMark(o,1):''}</span><b>${it.n}${owned!==null?`<i class="own">${owned}</i>`:''}</b>
${req}<span class="meta">${stv('at:'+a.id,bfi('t')+(dur(a)>=100?tFmt(dur(a)):dur(a).toFixed(2)+' 秒'))} ${a.sp?'':stv('ax:'+a.id,`${bfi('x')}${n2(effXpEach(a))} ${unit}`)}${mGain(a)&&!lvLk&&mEach(a)?` <span class="mpl">${bfi('m')}${n2(mEach(a))} 熟练度</span>`:''}${(a.out||a.gear||a.pup)&&!noMul(a)&&bfDbl(k)?` ${stv('dbl:'+k,`${bfi('d')}双倍 ${pct(bfDbl(k))}`)}`:''}${(a.out||a.gear||a.pup)&&!noMul(a)&&(bfYld(k)||a.out&&lowAct(a)&&B['low_'+k])?` ${stv('yn:'+a.id,`${bfi('y')}${n2(a.out?outN(a,Object.keys(a.out)[0]):1+bfYld(k))} 件`)}`:''}${k==='alch'&&burnP(a)>0?` · <b class="rate lo stv" data-tipk="st:ab:${a.id}">成功 ${pct(1-burnP(a))}</b>`:''}${lvLk||hardLk?'':burnCapChip(a)+(a.in&&!a.sp?svChip(k):'')}${a.tool||a.stg||a.pup||a.sp?'':`<span class="ph">每小时 ${n2(effXpEach(a)*3600/dur(a))} ${unit}</span>`}</span>
${a.gear&&!lvLk&&!hardLk?qlChip(a):''}${fxl?`<span class="afx">${fxl}</span>`:''}${lvLk||hardLk?'':bypChips(a)}${mats}${a.tool||a.pup||lvLk?'':a.sp?`<span class="mast">${cnd.replace(' · ','')}</span>`:`<span class="mast">${bfi('m')}${mastTxt(a.id).replace('熟练度 ','<span class="vh">熟练度 </span>')}${cnd}${bar(mastP(a.id).p,'','ms')}</span>`}
${bar(on?S.prog/dur(a)*100:0,on?'ap':'')}
<span class="cta">${lvLk?'继续修炼':hardLk?(got?(/已圆满/.test(why)?'已圆满':/此关/.test(why)?'已过':'已有'):'未解锁'):short?'材料不足':on?(S.goal&&S.goal.id===a.id?`${goalTxt(S.goal)}（${fmt(S.goal.done||0)} 次）`:'进行中 · 点击停止'):'开始'}</span>`;
const tp=`data-tipk="act:${a.id}"`;
const QB=`<button class="qbtn" data-goal="${a.id}" aria-label="设目标或加入队列"><svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 7v4l3 2M8 2h4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></button>`;
if(lvLk||hardLk)return `<div class="cardw" ${tp} data-aid="${a.id}"><div class="card lk">${body}</div>${lvShort(a.id)?QB:''}${maiActSeen(a)?maiBtn(a.id):''}</div>`;/* 只差等级的可以先排进队列 */
const MB=maiBtn(a.id);
return `<div class="cardw" ${tp} data-aid="${a.id}"><button class="card ${on?'on':''} ${short?'sh':''}" data-start="${a.id}" ${short&&!on?'aria-disabled="true"':''}>${body}</button>${QB}${MB}</div>`}

function vSkill(k){
if(k==='farm')return vFarm();if(k==='yushou')return vBeast();
/* 只列本境界做得到的，往后的一件也不提（reach.js） */
const acts=ACT[k].filter(a=>(!a.pu||has(a.pu))&&rAct(a)),top=(TOPS[k]||(()=>''))();
/* 修炼页：等级进度条和其他技艺页一样在最上面，接着是动作卡片，境界卡和说明放到卡片后面 */
/* 修为圆满：渡劫按钮提到最前，境界卡里那个照旧 */
const cs=k==='cult'?checks():[],up=cs.length&&cs.every(c=>c.ok)?`<div class="tribup"><button class="btn gold" data-bt="pre">渡${TRIB[S.bt].n}${S.bt<4?' · '+REALMS[S.bt+1].n:''} ›</button></div>`:'';
return `${k==='cult'?up+skillHead(k)+aidRow(['xp'],k)+actList(k,acts)+top:k==='kui'?skillHead(k)+aidRow([],k)+top+actList(k,acts):skillHead(k)+aidRow({ti:['ti','xp'],fa:['fa'],shen:S.bt>2?['shen','xp']:['shen']}[k]||[],k)+actList(k,acts)+top}${k==='alch'?(()=>{const n=DF.filter(([id])=>!has('df_'+id)&&rOf('i:df_'+id)<=S.bt).length;return n?`<p class="nxtr">还有 ${n} 张丹方散落各处：开炉时偶有所悟，${S.bt?'丹鼎谷藏经阁有售，':''}有的要从妖兽精血里得。</p>`:''})():''}`}

/* 右键、长按卡片：设目标 / 加入队列（点击和浮层各管各的） */
document.addEventListener('contextmenu',e=>{const w=e.target.closest&&e.target.closest('.cardw[data-aid]');if(!w)return;e.preventDefault();if(e.target.closest('.maib')||(matchMedia('(hover:none)').matches&&e.target.closest('.stv'))||!w.querySelector('[data-goal]'))return;goalModal(w.dataset.aid)});
{let lp=null,sx=0,sy=0,fired=false;
 document.addEventListener('touchstart',e=>{fired=false;clearTimeout(lp);const w=e.target.closest&&e.target.closest('.cardw[data-aid]');if(!w)return;const mat=e.target.closest('.ins>[data-tipk],.ins>[data-mai]'),mb=mat||e.target.closest('.maib,.stv');if(!mb&&!w.querySelector('[data-goal]'))return;const t=e.touches[0];sx=t.clientX;sy=t.clientY;lp=setTimeout(()=>{fired=true;if(mat){maiOpen(mat.dataset.mai||'i:'+mat.dataset.tipk.slice(5),true);return}if(mb)return;if(navigator.vibrate)try{navigator.vibrate(15)}catch(_){}goalModal(w.dataset.aid)},520)},{passive:true});
 document.addEventListener('touchmove',e=>{const t=e.touches[0];if(Math.abs(t.clientX-sx)>10||Math.abs(t.clientY-sy)>10)clearTimeout(lp)},{passive:true});
 ['touchend','touchcancel'].forEach(k=>document.addEventListener(k,()=>clearTimeout(lp),{passive:true}));
 /* 长按之后手指抬起会补一个 click，吞掉它，免得又开始做，或点在脉络的空白处把刚弹出的脉络关掉 */
 document.addEventListener('click',e=>{if(fired){fired=false;if(e.target.closest&&e.target.closest('.cardw[data-aid],#maio')){e.stopImmediatePropagation();e.preventDefault()}}},true)}

/* ---------- 斩妖页模板 ---------- */
/* v0.156 最大一击对吃丹线：竖线是吃丹线，条是它的最大一击；绿的丹够就能一直打，红的可能一下打死你 */
const mxOk=x=>mxHit(x)<hpLine();
function mxBar(x){const ok=mxOk(x),r=Math.min(1,mxHit(x)/hpLine()/1.6);return `<span class="mxb ${ok?'ok':'no'}" role="img" aria-label="最大一击${ok?'低于':'高过'}吃丹线"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">${ok?'<path d="M6 1l4.5 1.6v3C10.5 8.5 8.5 10.3 6 11.2 3.5 10.3 1.5 8.5 1.5 5.6v-3z" fill="currentColor"/>':'<path d="M6 1l5.5 10H.5z" fill="currentColor"/>'}</svg><i class="mxt"><u style="width:${(r*100).toFixed(1)}%"></u><s></s></i></span>`}
const mxTip=x=>tpR('最大一击',fmt(mxHit(x)))+tpR('你的吃丹线',`${fmt(hpLine())}（气血 ${potC().hp}%）`)+tpP(mxOk(x)?'最大一击低于吃丹线，疗伤丹够就能一直打。':'最大一击高过吃丹线，丹再多也可能被一下打死。提高气血、防御、减伤能过线。')+(x.boss?'':tpP('没过线或药不够，输一次就停手。','hint'));
/* 最近实测：时钟是几秒一只，丹瓶是每小时耗丹（打过几只才有） */
const mSt=x=>{const t=!x.boss&&(mstat(x.id)||((r=>r&&{sec:r.s,ph:r.ph})(mrec(x.id))));return t?`<span class="mst2"><span${tipA('最近实测，平均几秒一只')} aria-label="约 ${n2(t.sec)} 秒一只">${msi('clock')}${n2(t.sec)}</span>${t.ph>0?`<span${tipA('最近实测，每小时服多少颗疗伤丹')} aria-label="每小时耗丹约 ${n2(t.ph)} 颗">${msi('pill')}${fmt(Math.round(t.ph))}</span>`:''}</span>`:''};
function monBtn(x,lock,inC){
 return `<div class="mbw" data-aid="m:${x.id}"><button class="mbtn ${x.boss?'boss':''} ${inC&&!S.dgRun&&S.act.id===x.id?'on':''}" data-fight="${x.id}" data-tipk="mon:${x.id}" ${lock?'disabled':''}>${sprite(x)}<span><b>${x.n}</b>${x.boss?bossI():''}${loseTag(x.id)}${ELS.includes(x.el)?`<span class="mel">${elDot(x.el)}${keArr(x.el)}</span>`:''}<small>已斩 ${fmt(S.kills[x.id]||0)}</small>${MONT[x.id]!=null?mxBar(x):''}${mSt(x)}</span></button>${fightWhy(x.id)?'':`<button class="qbtn" data-qf="${x.id}" aria-label="${x.n}：设目标、排队" data-tip="设目标、排队">${clockI}<span>排队</span></button>`}</div>`}
/* 地图里的四处地方：一处一张小景，两只妖兽；没打开的蒙着，悬停说怎么打开 */
const ZNART={
焦土原:'<circle cx="74" cy="13" r="7" fill="#ffb03a"/><path d="M0 34l16-8 14 6 18-10 20 9 28-7v32H0z" fill="#6a3226"/><path d="M0 44q24-8 48-2t48-3v17H0z" fill="#3a1f1c"/><path d="M10 50l10-6 8 5 12-7 9 6 13-5 10 5 14-6" stroke="#ff7a2a" stroke-width="2.2" fill="none"/><path d="M22 34V20M22 26l-6-5M22 24l5-6M66 36V24M66 29l6-5" stroke="#2a1614" stroke-width="2.4"/>',
乱石滩:'<path d="M0 30h96v26H0z" fill="#8a6a44"/><path d="M0 40q20-5 44 0t52-2v18H0z" fill="#6a4e34"/><path d="M6 46l4-16 10-6 9 8 3 14zM40 48l3-10 8-4 8 5 2 9zM64 46l3-22 9-7 9 9 5 20z" fill="#a88c66"/><path d="M10 30l9 4 10-2M67 24l10 6 8-4M43 38l8 3 8-2" stroke="#0004" stroke-width="1.5" fill="none"/><path d="M19 24l-3 22M77 17l0 29" stroke="#fff3" stroke-width="1.2"/>',
雷鸣崖:'<path d="M0 0h96v14q-14 8-26 3-10 7-22 1-12 6-22-1Q12 20 0 13z" fill="#4a4a66"/><path d="M56 12L46 28h7l-5 14 14-18h-7l6-12z" fill="#ffe07a"/><path d="M22 14l-5 9h4l-3 8" stroke="#ffe07a" stroke-width="2" fill="none"/><path d="M0 56V34l14-6 10 6 6 22zM96 56V20l-18 3-8 12-6 21z" fill="#3a3450"/><path d="M78 23l-4 33M14 28l3 28" stroke="#0004" stroke-width="1.6"/><path d="M30 52q18-5 34 0v4H28z" fill="#5a5478"/>',
炎龙巢:'<path d="M0 0h96v56H0z" fill="#4a1a16"/><path d="M0 0h24l-4 12-6-4-4 12L0 14zM96 0H70l5 14 6-6 5 12 10-8z" fill="#2a0f10"/><path d="M0 46q20-8 48-6t48-4v20H0z" fill="#ff6a1a"/><path d="M4 50q18-6 40-3t48-4" stroke="#ffe07a" stroke-width="2" fill="none"/><path d="M24 40q-4-16 12-18 14-1 13 8-1 6-8 5M49 30q10-10 22-3 8 6 2 14" stroke="#c8321e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 22l-2-8 7 6M40 21l3-7 2 8" fill="#ffb03a"/>',
冰原:'<path d="M0 32l18-18 12 12 16-20 20 24 12-10 18 14v22H0z" fill="#8ac0e0"/><path d="M18 14l-6 8 6 2 5-4zM46 6l-8 11 8 4 9-5zM78 20l-6 6 7 2 5-3z" fill="#f4fbff"/><path d="M0 42q26-7 50-2t46-3v19H0z" fill="#dff2fc"/><path d="M12 50l10-2M40 47l14 2M70 50l12-3" stroke="#8ac0e0" stroke-width="2"/><circle cx="26" cy="8" r="1.3" fill="#fff"/><circle cx="66" cy="10" r="1.3" fill="#fff"/><circle cx="88" cy="16" r="1.3" fill="#fff"/>',
幽魂渡:'<circle cx="76" cy="12" r="7" fill="#c8c0f0"/><path d="M0 26l22-8 18 8 24-6 32 8v28H0z" fill="#3a3460"/><path d="M0 38h96v18H0z" fill="#2a3a5a"/><path d="M6 46h20M40 50h24M70 44h18" stroke="#8a90d0" stroke-width="1.6"/><path d="M28 38h36l-6 8H35z" fill="#6a4a34"/><path d="M46 38V18" stroke="#8a6a4a" stroke-width="2"/><path d="M46 20h9v9h-9z" fill="#ffd97a"/><path d="M14 34q-5-10 2-12 7 1 3 12-2-2-5 0z" fill="#c8b8ff" opacity=".85"/>',
深渊:'<path d="M0 0h96v56H0z" fill="#16304a"/><path d="M0 0h28q-10 20 2 34-6 12 2 22H0zM96 0H66q12 18 0 32 8 12-2 24h32z" fill="#2c5470"/><path d="M28 0q-10 20 2 34-6 12 2 22M66 0q12 18 0 32 8 12-2 24" stroke="#7fd0f0" stroke-width="1.6" fill="none"/><path d="M38 44q10-8 20 0" stroke="#5ab0d8" stroke-width="2.4" fill="none"/><circle cx="44" cy="26" r="2.4" fill="#7ff0e0"/><circle cx="53" cy="26" r="2.4" fill="#7ff0e0"/><path d="M10 0l3 12 4-12zM80 0l3 14 4-14z" fill="#cfeeff"/>',
玄武殿:'<path d="M0 50h96v6H0z" fill="#1a3a44"/><path d="M14 50V24h68v26z" fill="#2f6a70"/><path d="M6 26Q26 20 48 6q22 14 42 20l-6 3H12z" fill="#1f4a58" stroke="#7fd8c8" stroke-width="1.4"/><path d="M22 28v22M36 28v22M60 28v22M74 28v22" stroke="#9fe0d0" stroke-width="3"/><path d="M42 50V36q6-6 12 0v14z" fill="#0e2028"/><path d="M42 18q6-5 12 0v4H42z" fill="#7fd8c8"/><path d="M0 50l6-10 6 10zM84 50l6-12 6 12z" fill="#cfeeff"/>',
魔域边荒:'<path d="M0 0h96v56H0z" fill="#3a1830"/><circle cx="72" cy="13" r="9" fill="#c0304a"/><circle cx="69" cy="11" r="9" fill="#3a1830"/><path d="M0 36l14-10 14 7 14-13 16 14 14-7 24 9v20H0z" fill="#5a2440"/><path d="M0 46q24-6 48-1t48-3v14H0z" fill="#26101f"/><path d="M12 46V24l-4 3 5-12 4 10-3 2v19zM82 48V30l-3 3 4-11 4 9-3 2v15z" fill="#1a0a16"/><path d="M28 50l8-3 7 3 9-4 8 3" stroke="#ff4a5a" stroke-width="1.8" fill="none"/>',
星陨海:'<path d="M0 0h96v34H0z" fill="#1a1c4a"/><path d="M0 32h96v24H0z" fill="#26407a"/><path d="M58 0L30 26l6 4z" fill="#ffe07a" opacity=".55"/><path d="M88 2L70 20l5 3z" fill="#b9a4ff" opacity=".6"/><path d="M33 18l3.500 7 7.500 1-5.500 5 1.500 7.500-7-3.500-7 3.500 1.500-7.500-5.500-5 7.500-1z" fill="#ffd76a"/><path d="M0 40q12-5 24 0t24 0 24 0 24 0M0 48q12-5 24 0t24 0 24 0 24 0" stroke="#8ab0ff" stroke-width="1.8" fill="none"/><path d="M66 40l6-12 8 3 6 11z" fill="#6a5a9a"/><circle cx="12" cy="9" r="1.400" fill="#fff"/><circle cx="50" cy="16" r="1.200" fill="#fff"/><circle cx="82" cy="12" r="1.400" fill="#fff"/>',
金乌巢:'<path d="M0 0h96v56H0z" fill="#c8541e"/><circle cx="48" cy="20" r="16" fill="#ffd23a"/><circle cx="48" cy="20" r="11" fill="#fff2b0"/><path d="M48 0v3M28 6l3 3M68 6l-3 3M24 22h4M68 22h4" stroke="#ffe07a" stroke-width="2.4" stroke-linecap="round"/><path d="M38 22q5-7 10-1 5-6 10 1-5-1-7 2l-3 5-3-5q-2-3-7-2z" fill="#2a1410"/><path d="M42 56V44Q20 44 14 28M54 56V42q18 0 28-16" stroke="#5a2414" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M24 44q24 14 48 0l-5 9H29z" fill="#7a3a1a"/><path d="M26 46l12 5M70 46l-12 5M40 50h16" stroke="#d8904a" stroke-width="1.800"/>',
魔尊殿:'<path d="M0 0h96v56H0z" fill="#1a0a20"/><path d="M8 56V20l6-12 6 12v36zM76 56V20l6-12 6 12v36z" fill="#4a1a44"/><path d="M22 56V28Q48 2 74 28v28z" fill="#30122e" stroke="#a02a5a" stroke-width="1.800"/><path d="M36 56V36l5-14 7 8 7-8 5 14v20z" fill="#5a1a3a"/><path d="M41 38l5 2-5 3zM55 38l-5 2 5 3z" fill="#ffd23a"/><path d="M30 56h36l-5-6H35z" fill="#7a2a4a"/><path d="M14 20v5M82 20v5" stroke="#ff4a5a" stroke-width="3" stroke-linecap="round"/><path d="M48 12l3 5-3 5-3-5z" fill="#ff4a5a"/>',
青岚山脚:'<path d="M0 44L26 12 44 30 62 8 96 44z" fill="#3f7a5e"/><path d="M0 48q40-14 96-4v12H0z" fill="#5a9a6a"/><path d="M40 56q8-14 20-16t14-12" stroke="#d8c48a" stroke-width="4" fill="none"/>',
翠竹林:'<path d="M0 50h96v6H0z" fill="#2f6a44"/><g stroke="#6ac07a" stroke-width="3.4">'+[8,20,31,45,58,70,84].map((x,i)=>`<path d="M${x} 54V${4+i%3*5}"/>`).join('')+'</g><g fill="#9fe09a">'+[8,31,58,84].map((x,i)=>`<path d="M${x} ${14+i%2*8}q10-6 14 0-8 5-14 0zM${x} ${26-i%2*6}q-10-6-14 0 8 5 14 0z"/>`).join('')+'</g>',
黑风岭:'<path d="M0 52L18 16l12 14L48 6l16 22 12-10 20 34z" fill="#3a3f52"/><path d="M4 22q20-8 34 0t30-2M30 40q20-8 34 0t28-2" stroke="#9aa2c4" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M0 52h96v4H0z" fill="#22262f"/>',
狐王谷:'<circle cx="48" cy="20" r="12" fill="#ffe9b0"/><path d="M0 0h20Q30 30 14 56H0zM96 0H76Q66 30 82 56h14z" fill="#7a4a3a"/><path d="M14 56q34-12 68 0z" fill="#b8663a"/><path d="M42 50q-6-10 0-16 2 6 6 6t6-6q6 6 0 16z" fill="#fff3e6"/>',
落霞谷口:'<path d="M0 0h96v56H0z" fill="#c8683a" opacity=".55"/><circle cx="48" cy="34" r="13" fill="#ffd27a"/><path d="M0 14q24 8 28 42H0zM96 10Q70 20 66 56h30z" fill="#5a3a44"/><path d="M28 56q20-10 38 0z" fill="#7a4a48"/>',
乱葬岗:'<path d="M0 44q24-12 48-4t48-2v18H0z" fill="#4a4438"/><path d="M14 44V26q6-8 12 0v18zM44 42V20q7-9 14 0v22zM74 44V30q5-7 10 0v14z" fill="#8a8a84"/><path d="M17 32h6M48 28h6M77 35h4" stroke="#3a3a36" stroke-width="2"/><path d="M34 16q4-6 8 0-1 7-4 9-3-2-4-9z" fill="#7ff0d0"/>',
黑水潭:'<path d="M0 26q30-16 48-10t48-2v42H0z" fill="#26404a"/><ellipse cx="48" cy="42" rx="42" ry="12" fill="#0e2a38"/><path d="M18 40q12-5 24 0t26 0M30 47q10-4 20 0t18-1" stroke="#5aa8c0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M14 30V10M20 32V16M80 30V8" stroke="#5a7a5a" stroke-width="2.4"/>',
魔将陵:'<path d="M0 50h96v6H0z" fill="#241c2c"/><path d="M12 50V22l36-16 36 16v28z" fill="#4a3f56"/><path d="M8 24L48 4l40 20" stroke="#a88ab8" stroke-width="3" fill="none"/><path d="M38 50V34q10-10 20 0v16z" fill="#140e1a"/><circle cx="44" cy="40" r="1.8" fill="#ff5a4a"/><circle cx="52" cy="40" r="1.8" fill="#ff5a4a"/><path d="M22 50V30M30 50V28M66 50V28M74 50V30" stroke="#7a6a88" stroke-width="3"/>'};
/* 四格刻度：亮几格就是适合这个境界的第几个小阶段 */
const ZST=['初入','中期','后期','圆满'],znPip=(mp,i)=>{const r=REALMS[mp.req].n,t=i?r+ZST[i]:ZST[0]+r;return `<i class="znp" role="img" aria-label="适合${t}"${tipA('适合'+t)}>${ZST.map((_,k)=>`<u${k<=i?' class="on"':''}></u>`).join('')}</i>`};
function znCard(mp,mi,z,i,inC,boss){const op=zOpen(mi,i),here=inC&&!S.dgRun&&(z.mons.includes(S.act.id)||boss&&S.act.id===mp.boss);
 const why=op?'':`打赢${MONM[zKey(mp,i)].n}后打开`;
 return `<div class="zn${here?' on':''}${op?'':' lk'}"${op?'':tipA(why)}><div class="znh"><svg viewBox="0 0 96 56" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="96" height="56" fill="#16262a"/>${ZNART[z.n]||''}</svg><b>${z.n}</b>${znPip(mp,i)}${op?'':'<i class="znl"><svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2" stroke="currentColor" stroke-width="1.6" fill="none"/><rect x="3" y="7" width="10" height="7" rx="1.6" fill="currentColor"/></svg></i>'}</div>${op?z.mons.map(id=>monBtn(MONM[id],false,inC)).join('')+(boss?`<div class="znb">${boss}</div>`:''):`<div class="znw">${z.mons.map(id=>sprite(MONM[id])).join('')}<small>${why}</small></div>`}</div>`}
/* 地点卡：和秘境卡同一套排法，点一下就选中，下面换成那里的妖兽 */
function mapCard(x,i,on,run){const bn=Math.min(BOSSN,bossC(x)),ok=bossOk(x),kn=mapKills(x)+(S.kills[x.boss]||0);
 return `<button class="mpk ${on?'on':''}" data-mapk="${i}" aria-pressed="${!!on}"${tipA(x.d)}><span class="mph"><b>${x.n}</b>${run?'<em>斩妖中</em>':''}</span><small>${REALMS[x.req].n} · 已斩 ${fmt(kn)}</small><span class="waves">${[...(x.zs?x.zs.map(z=>z.mons[0]):x.mons),x.boss].map(id=>`<span>${sprite(MONM[id])}</span>`).join('')}</span><span class="mpb"><i>${ok?'首领已现身':`首领 ${bn} / ${BOSSN}`}</i><span class="bar"><i style="width:${ok?100:bn/BOSSN*100}%"></i></span></span></button>`}
/* 正在哪张地图斩妖；斩妖页摆的是哪张：点过的那张，没点过就是正在斩的，再没有就是去得了的最后一张 */
const cMapOn=()=>S.act&&S.act.sk==='combat'&&!S.dgRun?MAPS.findIndex(mp=>[...mp.mons,mp.boss].includes(S.act.id)):-1,
 cMap=()=>{const cur=cMapOn();return S.cmap!=null&&S.cmap>=0&&MAPS[S.cmap]&&MAPS[S.cmap].req<=S.bt?S.cmap:cur>=0?cur:Math.max(0,MAPS.reduce((a,mp,i)=>mp.req<=S.bt?i:a,0))};
function vCombat(){
const inC=S.act&&S.act.sk==='combat',m=inC?curMon():null,cm=C.mon,cur=cMapOn(),sel=cMap();
const mp=MAPS[sel],lock=S.bt<mp.req,ok=bossOk(mp),cs=cTab3(inC);
const T=[['map','地点','<path d="M8 1.500a4.500 4.500 0 0 1 4.500 4.500c0 3.200-4.500 8.500-4.500 8.500S3.500 9.200 3.500 6A4.500 4.500 0 0 1 8 1.500z" fill="#7fd0b8"/><circle cx="8" cy="6" r="1.700" fill="#10181a"/>'],['fight','战况','<path d="M3 2l8 8M13 2L5 10M2.500 11l2.500 2.500M13.500 11L11 13.500M4 9.500L6.500 12M12 9.500L9.500 12" stroke="#f2c063" stroke-width="1.700" stroke-linecap="round" fill="none"/>'],['cfg','招式配置','<path d="M3 2.500h8.500A1.500 1.500 0 0 1 13 4v9.500H4.500A1.500 1.500 0 0 1 3 12z" fill="#9cc8ff"/><path d="M5.500 5.500h5M5.500 8h5" stroke="#10181a" stroke-width="1.200" stroke-linecap="round"/>']];
const bossN=bossC(mp);
const zl=mp.zs||[{n:mp.n,mons:mp.mons}],bossB=monBtn(MONM[mp.boss],lock||!ok||!mOpen(mp.boss),inC)+(ok?'':`<span class="tool bn">首领：斩此地妖兽 ${bossN}/${BOSSN} 只后现身</span>`);
return `${koBar()}${fqPanel(sel)}<div class="ctabs czt" role="tablist">${T.map(([k,n,p])=>`<button class="${cs===k?'on':''}" data-cs="${k}" role="tab" aria-selected="${cs===k}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">${p}</svg>${n}</button>`).join('')}</div>
<div id="cbody">${cs==='map'?`<div class="mpks" role="group" aria-label="地点">${MAPS.map((x,i)=>x.req<=S.bt?mapCard(x,i,i===sel,i===cur):'').join('')}</div>
${mp.zs?`<div class="zns">${zl.map((z,i)=>znCard(mp,sel,z,i,inC,i===zl.length-1?bossB:'')).join('')}</div>`:`<div class="mbtns">${mp.mons.map(id=>monBtn(MONM[id],lock,inC)).join('')}${bossB}</div>`}${dropsRow(mp)}`
:cs==='fight'?`<div class="c3">${meCol(cm||m||foePick(mp))}${foeCol(m||foePick(mp),cm,inC)}${lootCol(cm)}</div>${skillBar()}${inC?'<div class="ctrl"><button class="btn pri" data-stop="1">撤离</button></div>':''}${blPanel()}${ordMaps()}${statsPanel()}${dpsPanel()}`:battleCfg()}</div>`}
/* 斩妖页三签：从别处进来时，在打就看「战况」，没打就看「地点」；进来以后只跟着你点的走，排队开打、撤离、战败都不自己跳签 */
let cAuto=null;
function cTab3(inC){if(cSec)return cSec==='cfg'||cSec==='map'?cSec:'fight';return cAuto||(cAuto=inC?'fight':'map')}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-go="combat"]'))cSec=cAuto=null},true);
/* 换签后这一签的开头要露出来：往下翻得深时拉回到签栏底下 */
function cTabFit(){const t=$('#view .ctabs.czt'),b=$('#cbody');if(!t||!b)return;const top=(parseFloat(getComputedStyle(t).top)||0)+t.offsetHeight,y=b.getBoundingClientRect().top;if(y<top)window.scrollTo({top:scrollY+y-top})}
/* 斩妖时自动用的三样：疗伤丹、攻击符、护身符。只摆真正会用的（别的护身符只在渡劫时用），点格子换 */
function autoUse(){const p=potC(),cell=(k,n,why,how)=>{const id=S[k],I=id&&ITEMS[id],q=I?S.bank[id]||0:0;
return `<button class="auc${I?q?'':' out':' emp'}" data-slot="${k}|0" aria-label="${n}：${I?I.n+'，剩 '+fmt(q):'没放'}"${tipA(I?`${n} · ${I.n}\n${how(I)}\n${why}${q?'':'\n已用完'}\n点一下换`:`${n}：没放\n${why}\n点一下选`)}>${I?icon(I.ic,I.c):'<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 9v14M9 16h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'}<b>${I?fmt(q):'—'}</b><small>${n}</small></button>`};
return `<div class="aus"><div class="aug"><i>丹药</i>${cell('food','疗伤',`气血低于 ${p.hp}% 时自动服用${p.hk?`，保留 ${p.hk} 颗`:''}`,I=>`回复气血 ${fmt(I.heal||0)}`)}${prepBtn()}</div><div class="aug"><i>符</i>${cell('fuA','攻击','每 6 秒自动用一张，耗 5 点灵力',I=>`威力 ${fmt(I.pw||0)}`)}${cell('fuD','护身','挨打时没有护盾就自动用一张，每下替你挡一半伤害',I=>`护盾 ${fmt(I.pw||0)}`)}</div>${(l=>l.length?`<div class="aug"><i>加成</i>${l.map(aidCell).join('')}</div>`:'')(['sp','wu','hp'].filter(aidSee))}${(l=>l.length?`<div class="aug"><i>药效</i>${l.map(bufChip).join('')}</div>`:'')(bufKs('combat'))}</div>`}
const aidCell=k=>{const c=aidRun(k),id=c?c.id:S.aid[k],I=id&&ITEMS[id];return `<button class="auc${I?c||has(id)?'':' out':' emp'}" data-slot="aid:${k}|0" data-tipk="aid:${k}" aria-label="${AIDK[k].n}：${I?I.n:'没放'}">${I?icon(I.ic,I.c):'<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 9v14M9 16h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'}<b>${c?cntH('aid:'+k):I?fmt(S.bank[id]||0):'—'}</b><small>${{sp:'感悟',wu:'双倍',hp:'掉落'}[k]}</small></button>`};
/* 妖兽准头、身法的来处 */
const FACT=m=>[`准头 ${hN(foeAcc(m))}\n${m.acc==null?`由攻击折算：攻击 ${fmt(m.atk)} 加 10`:'这只妖兽自己的准头'}。准头越高越容易打中你`,`身法 ${hN(foeEva(m))}\n${m.eva==null?`由防御折算：防御 ${fmt(m.def)} 的七成`:'这只妖兽自己的身法'}。身法越高你越难打中它`];
/* 命中条：你手上的招式按法术、武技分开，克制它的单列一条；悬停看由什么组成 */
const hitRow=(n,a,e,p,k,ic='hit')=>`<div class="hitr" data-tipk="st:${k}" role="group" aria-label="${n.replace(/<[^>]*>/g,'')}：准头 ${hN(a)} 对身法 ${hN(e)}，${pct(p)}"><span>${n}</span><span class="htn">${asi(ic)}<u>${hN(a)}</u>对${asi('eva')}<u>${hN(e)}</u></span>${bar(p*100,'','hit')}<b>${pct(p)}</b></div>`;
function hitRows(m){if(!m||!MONM[m.id])return '';const R={},put=(fa,el)=>{const k=fa&&KE[el]===m.el?el:'';R[(fa?'fa':'wu')+':'+k]=[fa,k]};{const b=curBs();put(b.ty==='fa',b.el)}
spOn().forEach(id=>{const x=SPLM[id];put(x.k!=='wu',x.el)});
return `<div class="hits">${Object.keys(R).sort().map(k=>{const [fa,el]=R[k];return hitRow((fa?'法术':'武技')+'命中'+(el?elDot(el):''),hitAcc(fa),foeEva(m),hitCh(m,fa,el),`hit:${fa?'fa':'wu'}:${m.id}:${el}`,fa?'hitfa':'hitwu')}).join('')}</div>`}
function meCol(m){
return `<div class="fig me"><h3 data-tipk="fxs:p">你</h3><p class="tool">${realmName()} · ${stv('power','战力 '+power())}</p>
<div class="row"><span>${asi('hp')}气血</span><span id="phpt" class="stv" data-tipk="st:hp">${Math.ceil(S.hp)} / ${maxHp()}</span></div><div data-tipk="fxs:p">${bar(S.hp/maxHp()*100,'php','hp')}</div>
<div class="row"><span>${asi('mp')}灵力</span><span id="pmpt" class="stv" data-tipk="st:mp">${Math.floor(S.mp)} / ${maxMp()}</span></div>${bar(S.mp/maxMp()*100,'pmp','mp')}
<div class="row"><span>${asi('zy')}战意</span><span id="pzyt" class="stv" data-tipk="st:zy">${Math.floor(C.zy||0)} / ${zyMax()}</span></div>${bar((C.zy||0)/zyMax()*100,'pzy','zy')}
<div class="row"><span id="pbsn">${(BSM[C.bsCur]||curBs()).n}</span><span id="pbst"></span></div>${bar(0,'pt','tm')}
${hitRows(m)}
<div class="pst" id="pst"></div>${shareChips()}
<div class="kv"><span>每秒输出</span><b id="dpsNow">${dpsLine(C.fd||{},C.ft)}</b></div>
${autoUse()}</div>`}
/* 没在打时摆上次打的那只，没打过就摆这里的第一只 */
const foePick=mp=>{const ids=[...mp.mons,mp.boss],l=S.meta.lastFoe;return MONM[ids.includes(l)?l:mp.mons[0]]};
/* 对手信息常驻：换只的空当、还没开打，都照样摆着，不会忽隐忽现 */
function foeCol(m,cm,inC){const x=cm||m;if(!x)return `<div class="fig foe"><h3>对手</h3><p class="empty">……</p></div>`;const live=!!cm;if(live&&inC&&S.act&&x.id===S.act.id&&!x.yw)S.meta.lastFoe=x.id;
const row=(k,n,v,t)=>`<div class="fst"${tipA(t||n)}>${k==='hit'||k==='eva'?asi(k):msi(k)}<span>${n}</span><b>${v}</b></div>`,wk=Object.keys(KE).find(k=>KE[k]===x.el);
return `<div class="fig foe${live?'':' wait'}"><div class="top"${live?' data-tipk="fxs:m"':''}><span class="spr">${sprite(x)}</span><div><h3>${x.n}</h3><p class="tool">${elDot(x.el)}属${clsTag(x)}${S.act&&x.id===S.act.id?fbkChip():''}${live?'':`<em class="fwt">${inC?'逼近中':'未开战'}</em>`}</p></div></div>
<div${live?' data-tipk="fxs:m"':''}><div class="row"><span>${asi('hp')}气血</span><span id="mhpt">${live?'':`${fmt(x.hp)} / ${fmt(x.hp)}`}</span></div>${bar(live?C.mhp/x.hp*100:100,'mhp','hp')}</div>
<div class="row"><span>${asi('spd')}出手</span><span id="mivt">间隔 ${n2(x.spd||2.5)} 秒</span></div>${bar(0,'mt','tm')}
${boAb(x).length?`<div id="mcw" class="mcw" hidden><div class="row"><span id="mcn"></span><span id="mcs"></span></div>${bar(0,'mcb','cast')}</div>`:''}
${MONM[x.id]?`<div class="hits">${hitRow('打中你',foeAcc(x),myEva(),monCh(x),'foehit:'+x.id)}</div>`:''}
<div class="fsts">${row('atk','攻击',fmt(x.atk))}${row('def','防御',fmt(x.def))}${row('hit','准头',hN(foeAcc(x)),FACT(x)[0])}${row('eva','身法',hN(foeEva(x)),FACT(x)[1])}${wk?row('weak','弱点',elDot(wk)):''}</div>
<div class="pst" id="mst"></div>
${resSee(x)?boChips(x):''}<p class="tool">${monInfo(x,1)}</p>${dropList(x).length?`<div class="dchs fdc">${dropChips(x)}</div>`:''}${killXpN(x)?`<p class="tool kxp">${icon(SK.cult.ic,SK.cult.c)} 每只 修为 ${killXpS(x)?'+'+n2(killXpS(x)):'已圆满'} · <span class="stv" data-tipk="sv:shen">${icon(SK.shen.ic,SK.shen.c)} 神识 +${n2(killShS(x))}</span></p><div class="vchips">${kxChips(x)}</div>`:''}${(()=>{const t=mstat(x.id);return t?`<p class="tool">最近实测：约 ${t.sec.toFixed(2)} 秒一只${t.ph>0?`，每小时耗丹约 ${n2(t.ph)} 颗`:''}</p>`:''})()}</div>`}
function lootCol(cm){const L0=S.loot,it=L0&&L0.it?Object.entries(L0.it):[];
 const t=cm&&MSTAT[cm.id]&&MSTAT[cm.id].length>=5?mstat(cm.id):null;const ph=t&&!cm.boss?(()=>{const n=3600/t.sec,g=(cm.gold[0]+cm.gold[1])/2*n;return `按最近实测，一小时约 ${n2(n)} 只，灵石约 ${n2(g)}${killXpS(cm)?`，修为约 ${n2(killXpS(cm)*n)}`:''}，经验约 ${fmt(Math.round(cm.xp*n))}`})():(cm&&!cm.boss?'一小时估算：暂无数据':'');
 return `<div class="fig loot3"><h3>战利品</h3><p class="tool">斩杀 ${L0?L0.n:0} · 灵石 ${fmt(L0?L0.g:0)}<br>掉落已自动入袋</p><div class="lg">${it.length?it.map(([id,n])=>`<span class="cell" data-tipk="item:${id}">${icon(ITEMS[id].ic,ITEMS[id].c)}<b>${fmt(n)}</b></span>`).join(''):'<span class="tool">还没有掉落物</span>'}</div>${ph?`<p class="tool">${ph}</p>`:''}</div>`}
function skillBar(){return `<div class="skb"><b>出招顺序</b><button class="btn sm skcfg" data-cs="cfg">招式配置 ›</button>${ordBar()}${aoBtn()}</div>`}
function dropsRow(mp){const ids=[...mp.mons,mp.boss],seen=new Set(),chips=[];ids.forEach(id=>{dropSee(MONM[id]).forEach(d=>{if(seen.has(d[0]))return;seen.add(d[0]);chips.push(`<span class="cell" data-tipk="item:${d[0]}">${icon(ITEMS[d[0]].ic,ITEMS[d[0]].c)}<i>${ITEMS[d[0]].n}</i></span>`)})});
 return `<div class="cfg dr"><b>${mp.n}掉落一览</b><div class="lootl">${chips.join('')||'<span class="tool">暂无</span>'}</div></div>`}
VIEWS.combat=vCombat;
/* 秘境、妖王、宗门战、斗法都用同一套三栏 */
function combatPanel(m,cm){return `<div class="c3">${meCol(cm||m)}${foeCol(m,cm,true)}${lootCol(cm)}</div>${skillBar()}${blPanel()}`}
function lootBox(){return ''}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mapk]');if(!b)return;S.cmap=+b.dataset.mapk;cTab='mon';force=dirty=true});

/* ---------- 消息里的物品名带图标 ---------- */
const LOGRE=(()=>{const names=Object.values(ITEMS).map(i=>i.n).filter(n=>n&&n.length>=2);const uniq=[...new Set(names)].sort((a,b)=>b.length-a.length);return new RegExp(uniq.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g')})();
const LOGIC=(()=>{const m={};for(const k in ITEMS)if(!m[ITEMS[k].n])m[ITEMS[k].n]=k;return m})();
function logIc(html){return html.replace(/(<[^>]*>)|([^<]+)/g,(s,tag,txt)=>tag?tag:txt.replace(LOGRE,n=>{const k=LOGIC[n],I=k&&ITEMS[k];return I?`<span class="lgi" data-tipk="item:${k}">${icon(I.ic,I.c)}${n}</span>`:n}))}

/* ===================== 规格 13：队列（v0.97.0） ===================== */
/* 设目标弹窗 goalModal、readGoal 在 lvgoal.js */
const goalLvMet=(id,g)=>goalMet({...g,id})||L(ALLACT[id].sk)>=Math.min(g.v,lvCap(ALLACT[id].sk))&&!g.full;
function qSubmit(id,f,go){const g=readGoal();
 if(g.type==='have'&&(S.bank[g.item]||0)>=g.v){$('#modal').hidden=true;modal(`<h3>目标已经达成</h3><p>${ITEMS[g.item].n}现在已有 ${fmt(S.bank[g.item]||0)} 个，不用再凑了。</p>`);return}
 if(g.type==='item'&&(S.bank[g.item]||0)<=g.v){$('#modal').hidden=true;modal(`<h3>目标已经达成</h3><p>${ITEMS[g.item].n}现在只有 ${fmt(S.bank[g.item]||0)} 个，「剩 ${g.v} 个」一开始就满足了。</p>`);return}
 if(g.type==='lv'&&goalLvMet(id,g)){const k=ALLACT[id].sk;$('#modal').hidden=true;modal(`<h3>目标已经达成</h3><p>${SK[k].n}现在 ${L(k)} 级${L(k)>=lvCap(k)?'，已到本境界上限':''}，不用再${goalTxt(g)}了。</p>`);return}
 const nm=f?MONM[id].n:actName(ALLACT[id]);
 if(go){$('#modal').hidden=true;if(!startGoal(id,g,f))log(`「${nm}」现在开始不了：${f?fightWhy(id)||'打不了':canDo(ALLACT[id])||'做不了'}`,'warn');force=true;return}
 if(qAdd({id,g,...(f?{f:1}:{})})){$('#modal').hidden=true;log(`已加入队列：${nm}（${goalTxt(g)}）`,'')}else{$('#modal').hidden=true}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;let hit=true;
 if(d.qgs)qSubmit(d.qgs,+d.f,true);else if(d.qgq)qSubmit(d.qgq,+d.f,false);
 else if(d.qrm!==undefined){S.queue.splice(+d.qrm,1);qFill();qResume()}
 else if(d.qup!==undefined){const i=+d.qup;if(i>0)[S.queue[i-1],S.queue[i]]=[S.queue[i],S.queue[i-1]];qResume()}
 else if(d.qdn!==undefined){const i=+d.qdn;if(i<S.queue.length-1)[S.queue[i+1],S.queue[i]]=[S.queue[i],S.queue[i+1]];qResume()}
 else if(d.qpdel!==undefined){S.pend.splice(+d.qpdel,1)}
 else if(d.qskip){S.goal=null;nextInQueue()}
 else if(d.qclr){S.queue=[];S.pend=[]}
 else hit=false;
 if(hit){e.stopPropagation();force=true;dirty=true}},true);
/* 斩妖页对手按钮：右键、长按也能排队 */
document.addEventListener('contextmenu',e=>{const b=e.target.closest&&e.target.closest('.mbtn[data-fight]');if(!b)return;e.preventDefault();goalModal(b.dataset.fight,1)});
{let lp=null,fired=false;document.addEventListener('touchstart',e=>{fired=false;clearTimeout(lp);const b=e.target.closest&&e.target.closest('.mbtn[data-fight]');if(!b)return;lp=setTimeout(()=>{fired=true;goalModal(b.dataset.fight,1)},520)},{passive:true});
 document.addEventListener('touchmove',()=>clearTimeout(lp),{passive:true});['touchend','touchcancel'].forEach(k=>document.addEventListener(k,()=>clearTimeout(lp),{passive:true}));
 document.addEventListener('click',e=>{if(fired){fired=false;if(e.target.closest&&e.target.closest('.mbtn')){e.stopPropagation();e.preventDefault()}}},true)}

/* 右栏队列：五格，第一格是正在做的 */
function qItem(q,i,cur){if(q&&q.id===FQID)return fqLinkItem(i,false);const g=cur?S.goal:{id:q.id,f:q.f,...q.g};
 const a=g.f?null:ALLACT[g.id],m=g.f?MONM[g.id]:null;if(!a&&!m)return '';
 const [p,tx,eta]=goalProg(g,cur),ic=g.f?sprite(m):sysIcon(a.sk);
 return `<div class="qi2 ${cur?'on':''}"><div class="qh2"><span class="qic2">${ic}</span><b>${goalName(g)}</b><span class="qtg">${goalTxt(g)}${!cur&&g.type==='lv'&&a?` · 还要 ${fmt(lvPlan(a,g.full?'max':Math.min(g.v,lvCap(a.sk))).n)} 次`:''}${!cur&&a&&lvShort(a.id)?`<span class="qlk"${tipA(`${lvShort(a.id)}\n可以先排着；轮到它时还不够就停在这儿`)}>${LGI.lv}还差 ${L(a.sk)<aLv(a)?aLv(a)-L(a.sk):a.shen-L('shen')} 级</span>`:''}</span>
${cur?`<button class="x" data-qskip="1" aria-label="结束这一项，转下一项" data-tip="结束这一项，转下一项">${crossI}</button>`:`<span class="qmv"><button data-qup="${i}" ${i===0?'disabled':''} aria-label="上移">${chev('up')}</button><button data-qdn="${i}" ${i===S.queue.length-1?'disabled':''} aria-label="下移">${chev('dn')}</button></span><button class="x" data-qrm="${i}" aria-label="移出队列">${crossI}</button>`}</div>
${cur?`<div class="qp2"><span class="qb"><i style="width:${Math.round((p||0)*100)}%"></i></span><span class="tool">${tx}${isFinite(eta)?' · 约 '+tFmt(eta):''}</span></div>`:''}</div>`}
function queuePanel(){const cur=S.goal&&goalAlive(S.goal),lk=S.fq.on&&S.fq.lk,n=qSlots();if(!cur&&!lk&&!S.queue.length&&!(S.pend||[]).length&&!fqAddRow()&&!TESTMODE)return '';
 const back=S.qBack&&(S.qBack.f?MONM[S.qBack.id]:ALLACT[S.qBack.id]),bn=back?(S.qBack.f?back.n:actName(back)):'';
 const qe=S.qEnd==='back'&&!back?'cult':S.qEnd;
 return `<div class="qp2w"><div class="qph2">${icon('slip','#7fd0b8')}<b>队列</b>${qHelpBtn()}<span class="tool ${performance.now()-(window.QFL||-9e9)<1600?'qfl':''}">${n} / ${QMAX}</span>${S.queue.length||(S.pend||[]).length?'<button class="btn sm" data-qclr="1">清空</button>':''}</div>${TESTMODE&&typeof tqBar==='function'?tqBar():''}
${lk?fqLinkItem(0,true):cur?qItem(null,0,true):''}${S.queue.map((q,i)=>qItem(q,i,false)).join('')}${fqAddRow()}
${(S.pend||[]).length?`<details class="qpend"><summary>待排 ${S.pend.length} 项（前面的做完自动补进来）</summary>${S.pend.map((q,i)=>{const a=q.f?MONM[q.id]:ALLACT[q.id];return a||q.id===FQID?`<div class="qpi"><span>${goalName(q)}</span><span class="tool">${goalTxt(q.g)}</span><button class="x" data-qpdel="${i}" aria-label="移出待排">${crossI}</button></div>`:''}).join('')}</details>`:''}
<div class="qft2"><label>做完后 <select id="qEnd"><option value="stop" ${qe==='stop'?'selected':''}>停下静候</option><option value="cult" ${qe==='cult'?'selected':''}>回去打坐</option>${back?`<option value="back" ${qe==='back'?'selected':''}>回到原来的事（${bn}）</option>`:''}</select></label>${apBtn()}</div></div>`}

/* ===================== 规格 17：引导（v0.100.0）=====================
   不给下一步：只有左栏光点、悬停说明、页头问号、玉简里的修行指南。
   存档字段（都在 S.meta，随世保留）：seen 已看过的系统、help 已点开过问号的页、lit 已点亮过的规则 */
/* 每个系统一句话（不超过 20 字） */
const SYSLINE={gen:'有哪系灵根哪门根骨，才能用哪路招',cult:'静坐炼化，积累修为，冲击突破',ti:'锻炼肉身，涨气血与减伤',fa:'修习法力，涨灵力与法术威力',shen:'识海修炼，驱使战傀战阵法宝',combat:'山海各处斩妖，收妖丹与材料',dg:'一次一闯的关卡，尽头有宝箱',yw:'镇守一方的妖王，各有独门本事',get herb(){return S.bt<1?'寻灵草，炼丹的原料':'寻灵草，丹药符箓的原料'},wood:'取灵木，炼器造物都要用',mine:'掘灵矿，炼锭打器的原料',farm:'种灵种，定时收灵草',alch:'炼丹药，回血、修炼、破境',forge:'炼锭打法宝，装备从这里来',fu:'画符箓，战斗渡劫的助力',zhen:'炼阵盘，生活阵与战阵',kui:'造傀儡，替你干活或出战',yushou:'收服灵兽，陪战并产副产物',sect:'拜入宗门，接差事换宝物',dong:'开辟洞府，建丹房静室灵泉',gf:'参悟功法，学会即永久加成',zs:'配置法术武技，越用越熟',dao:'凝结道果，装配后永久加成',life:'圆满之后转世，带走传承',get bank(){return S.bt<1?'所有材料丹药都在这里':'所有材料丹药符箓都在这里'},gear:'穿戴与管理法宝',shop:'交收购单，声望换东西',ledger:'灵石进出的去向',ach:'成就与名号',codex:'见闻录与收集',opt:'存档、设置与修行指南'};
/* 说明里提到的东西也跟着境界走：没开放的系统不提 */
const sysLine=k=>k==='shen'&&S.bt<3?(S.bt<2?'识海修炼，涨神识、暴击与躲闪':'识海修炼，驱使战阵与法宝'):SYSLINE[k]||'';
const SYSLINK0={gf:[2,'藏经阁、感悟、首领掉落 → 功法 → 永久小幅加成'],sect:[2,'差事、贡献 → 宗门 → 宝库、弟子代劳'],dong:[2,'灵石、材料 → 洞府 → 静室、丹房']};
const sysLink=k=>{const e=SYSLINK0[k];if(e&&S.bt<e[0])return S.bt<1&&k==='gf'?'感悟、首领掉落 → 功法 → 永久小幅加成':e[1];return SYSLINK[k]||(SK[k]?sysFlow(k):'')};
/* 问号格的线索：只指一类行为，不写条件和数字 */
const DAOCLUE={wanyao:'与长年累月的斩妖有关',leijie:'与天劫中的险境有关',danchi:'与丹炉的失败有关',budong:'与一场苦战有关',wuxing:'与五行法术的均衡有关',bailian:'与反复锻造法宝有关',daoxin:'与化神天劫里的心魔有关',zhengmo:'与两世的修行有关',wanshou:'与驯养灵兽有关',qianji:'与傀儡的制造有关',laonong:'与田间的劳作有关',fuzong:'与符箓的反复使用有关',zhendao:'与布阵有关',shenyou:'与神识出游有关',leiti:'与天雷淬炼肉身有关',tongming:'与心魔劫中的定力有关',zhanlei:'与兵器迎向天劫有关',wanfa:'与灵力护盾对抗天劫有关',nitian:'与逆天的开局有关',wushang:'与一次无损的渡劫有关',shanyuan:'与坊市的收购单有关',shafa:'与斩妖的数量有关',lieshou:'与各地的首领有关'};
const IDCLUE={dan:'与炼丹的精深有关',zhu:'与炼器的精深有关',zong:'与亲手建立的宗门有关',jian:'与剑式战法的精熟有关',wx:'与五行亲和有关',rw:'与集齐人界神兵有关',li:'与炼体的历练有关',shou:'与御兽的精深有关'};
/* 新系统的光点：悬停或进入后记住 */
const seenMark=k=>{S.meta.seen=S.meta.seen||{};if(!S.meta.seen[k]){S.meta.seen[k]=1;dirty=true}};

/* ---- 第一次起作用时点亮 ---- */
const LITFX=[];
function litNote(key,arg){const L0=S.meta.lit=S.meta.lit||{};if(L0[key]||(typeof gains!=='undefined'&&gains))return;L0[key]=1;LITFX.push({key,arg,until:performance.now()+5000});dirty=true}
function litKe(m,txt){if(!S.meta.lit||S.meta.lit.ke||!C.mon||C.mon.id!==m.id||!S.act||S.act.sk!=='combat')return;ft(txt,'#ffd76a');litNote('ke',m.id)}
const LITSEL={ke:a=>`[data-fight="${a}"]`,def:()=>'#now,#sbht',burn:a=>`[data-aid="${a}"] .rate`};
function litApply(){
 const nw=$('#now');if(nw){if(!S.act&&S.ko&&MONM[S.ko.m])nw.dataset.tip=koTip(S.ko);else if(C&&C.heal>0)nw.dataset.tip=S.quit&&S.ko?koTip(S.ko):'养伤中，气血回满再接着打';else delete nw.dataset.tip}
 const t=performance.now();for(let i=LITFX.length-1;i>=0;i--){const f=LITFX[i];if(f.until<t){LITFX.splice(i,1);continue}const sel=LITSEL[f.key];if(sel)document.querySelectorAll(sel(f.arg)).forEach(e=>e.classList.add('litf'))}
 if(LITFX.length&&!litApply.t)litApply.t=setTimeout(()=>{litApply.t=0;document.querySelectorAll('.litf').forEach(e=>e.classList.remove('litf'));LITFX.length=0},5200)}

/* ---- 做不了的卡片：点了不执行，抖一下 ---- */
document.addEventListener('pointerdown',e=>{const w=e.target.closest&&e.target.closest('.cardw');if(!w||e.target.closest('.qbtn,.ins>[data-tipk],.ins>[data-mai]'))return;const c=w.querySelector('.card.lk,button.card[aria-disabled]');if(!c)return;c.classList.remove('shk');void c.offsetWidth;c.classList.add('shk')});

/* ---- 队列的问号 ---- */
/* 问号看过没有：存的是看过的那一版。某页说明大改时把 HELPV 加一，看过旧版的人问号会再亮一次 */
const HELPV={zs:3,gear:3},helpLit=k=>((S.meta.help||{})[k]||0)<(HELPV[k]||1),helpSee=k=>{(S.meta.help=S.meta.help||{})[k]=HELPV[k]||1};
const qHelpBtn=()=>`<button type="button" class="shq ${helpLit('queue')?'lit':''}" data-qhelp="1" aria-label="队列怎么用" title="说明"></button>`;
function qHelp(){helpSee('queue');document.querySelectorAll('.shq.lit[data-qhelp]').forEach(x=>x.classList.remove('lit'));modal(`<h3>队列</h3>${QHELP}`,null,'','关闭')}
const QHELP=`<p>每张动作卡片右上角的 ⏱ 可以设一个停止条件：练到某级（会写出还要做几次、多久、材料够不够）、做几次、凑材料、或剩几个停，再选「马上开始」或「加入队列」。等级还没到的也能先排，轮到它时还不够就停下；前面是不限次数的事时，会一直做到够级再转过去。斩妖也能排：先在斩妖页把妖兽排进战斗队列，再点「加到挂机队列」，轮到「斩妖」就把那条队列斩一轮，斩完接着做下一项。没设目标地做着别的事时，做完手上这一次（斩完这一只）就开始排队的第一项；中途缺材料或打不过，也会接着做下一项。</p><p>队列一项做完自动接下一项，关掉网页也照样离线修行。最多五项（含正在做的），多的进「待排」，前面做完自动补上。底部可选做完后是停下、回去打坐，还是回到原来的事。</p><p>「安排生产」：选一样东西和数量，从采料、斩妖到做成一步步算好，看过再一起排进来，原有的不动。中途斩妖打输了，后面缺料的步骤有多少料做多少。</p>`;

/* ---- 战斗与装备的规则（v0.173）：招式页问号、招式配置问号、法宝囊问号、修行指南都从这里取，改规则只改这一处 ----
   每条 [图标, 名, 说明]；本境界碰不到的不写 */
const rlHtml=L=>`<ul class="tl rlz">${L.filter(Boolean).map(([ic,n,t])=>`<li><i>${ic}</i><b>${n}</b><span>${t}</span></li>`).join('')}</ul>`;
const rlOrd=()=>[
[ori('loop'),'出招顺序','从左到右一招一招放，放完一轮从头来。拖动换先后，点空格排招，同一招可以排几次'],
[ori('fa'),'招位','法位跟炼法长，武位跟炼体长。一类满了还要再排，会自动把另一类的两个空位转化成一位'],
[ori('x'),'转化招位','两个挨着的空位，点中间的按钮就变成一个另一类的位，空着的时候能转回去'],
[ori('hb'),'合并招位',`点一招右边的合并按钮，就把一个空着的同类招位并进来，转化来的位也算；点拆开退回一位。每多一位直接伤害 +${pct(ORD.hb)}，用时、灵力、战意不变；灼烧、中毒这些持续伤害不加，${S.bt>0?'辅助法术不能并':'只有打伤害的招能并'}`],
[ori('bs'),'基础战法','单独选一种，不进顺序、不耗灵力、自己不带状态。灵力或战意不够放下一招时自动打它，武类的打中还攒战意'],
[ori('osb'),'两套顺序','平时斩妖一套，打首领和妖王一套，出场自动换、打完换回。首领那套没单独排过时，跟平时的一样'],
cjGot()&&[ori('dz'),'大招','用首领残卷在招式页参悟，学会后和别的招一样排进顺序'],
[ori('auto'),'自动排招','穿着现在的装备试几百套排法真打一遍，空位也会并好，两套顺序各换上最好的一套。旁边选打谁：木桩看每秒伤害；首领先看胜率再看快慢，打不过的时候用它'],
[asi('hp'),'四张图','「战况」里的伤害、气血、蓝量、战意图都是推算，照现在的顺序打一分钟。伤害、蓝量、战意打的是不分五行的木桩，气血图打选中的妖兽，没选就按上次打的那只。上下对着同一刻看，指着图能看数'],
S.bt>0&&[asi('mp'),'辅助法术','炼法破关悟出，不打伤害，回灵、回血、护身或助攻，不算系，不接环也不断链。学会后要自己排进顺序，每种一轮一次'],
S.bt>0&&[ori('lock'),'未通','有哪系灵根、哪门根骨才能用哪一路的招；缺的到「根骨灵根」补上']];
const rlLu=()=>[
[ori('ring'),'元素链',`排两系以上打伤害的法术，换一系出手接一环，法术 +${pct(lianV('ring'))}；顺着相生接的一环 +${pct(lianV('sheng'))}。排几系最多接几环`],
S.bt>0&&[ori('sheng'),'五行圆转','五系顺着金水木火土接满一圈，补一击，再从头接'],
[ori('poz'),'破绽',`排两门以上武技，妖兽 ${LIAN.pozT} 秒里挨过的门数越多，每多一门武技 +${pct(BAL.poz)}，正在打的这一门也算，与先后无关`],
[ori('deep'),'专精',`整个顺序只排一路，招牌状态每次多叠 ${LIAN.deepN} 层，上限高 ${LIAN.deepC} 层${S.bt>0?"。辅助法术不算":""}`]];
const rlGear=()=>[
[icon('gear','#7fd0b8'),'铭刻','每件法宝可铭一路自己会的招，自带的也能改；铭过的路切回不花钱'],
[ori('deep'),'同路共鸣','同一路穿满三件、五件，那一路变强'],
[tsi('wx'),'五行、四门共鸣','铭满三种不同的系或门也有共鸣，和同路共鸣取强的一种；法术、武技两边各算各的'],
[tsi('all'),'特殊装备','珍藏里带流派小签的，每件一条固定效果；出招顺序对上那个流派，小签亮了才起效'],
[wli('u'),'独特效果','身上每一件，出招顺序对得上就都生效，加伤害的互相加；用不上的那件变灰']];
const rlLose=()=>[
[icon('cross','#ff8a7a'),'战败','野外斩妖输一次就停手，疗伤 20 秒回满；队列里排着别的会接着做。换好装备、招式或丹药再来'],
[LSICO('#e0584a'),'夺宝','对手会夺走身上随机一个部位的法宝，空部位没事，同时最多丢一件。斩了它就夺回，铭刻强化都在']];
const zsHelp=()=>rlHtml([[ori('fa'),'法术','耗灵力，威力看炼法'],[ori('wu'),'武技','耗战意，威力看炼体；战意靠命中、挨打、闪避积累，每场清零'],...rlOrd(),...rlLu(),
[icon('star','#8fe0b0'),'招牌状态','火灼烧、水冰封、木中毒、土护盾、金连击；拳崩解、掌破甲、腿倒地、剑剑意斩'],
[icon('slip','#7fd0b8'),'熟练度',`斩妖时每过 ${BAL.mvs} 秒记 1 点，分给顺序里没满九层的招，占几位拿几份。每层伤害 +${pct(BAL.lay)}、消耗 -${pct(BAL.csl)}，三层起出手用时 -10%${S.bt?'；起手的招九层圆满后进化':''}`]]);
const gearHelp=()=>rlHtml([[icon('body','#d9b07a'),'换装','点人形上的格子'],[ori('fit'),'自动搭配','从手上的法宝和学会的招里一起挑最强的一套，看过再换。「满配」看手上这些都养满时哪套最强，只看不换'],[icon('sword','#e8c56a'),'攻击',`兵器、法器、护腕、玉佩、灵戒各自加固定的攻击点数，兵器最多；${S.bt?'品质、祭炼、劫淬各':'升品'}再加一截。哪一路的兵器都行，加得一样`],[icon('hammer','#d9b07a'),'升品','炼出来都是凡品，融掉闲置的同件就升，不花别的：一共 2 件良品、4 件上品、7 件极品。融的那件是几品就抵几件，多的留着算'],[tuI,'升阶','吃一件高一阶的白板，品质直接带过去，铭过的补铭刻材料的差'],...(S.bt>0?[[icon('ding','#f2b632'),'祭炼','耗灵石和灵晶，一次选好祭到第几层，最多十层，也能一身一起祭；能转到同部位的另一件，卖掉融掉自动取回']]:[]),...rlGear()]);
/* 招式配置旁的问号：和招式页同一份说明，看过一处两处都算看过 */
const cfgHelpBtn=()=>`<button type="button" class="shq ${helpLit('zs')?'lit':''}" data-zshelp="1" aria-label="排招怎么用" title="说明"></button>`;
function cfgHelp(){helpSee('zs');document.querySelectorAll('.shq.lit[data-zshelp]').forEach(x=>x.classList.remove('lit'));modal(`<h3>排招</h3>${zsHelp()}`,null,'','关闭')}

/* 天机录：只记这个存档历世用过的密令，不列没用过的，不给线索；停用的旧密令照旧写当年给过什么 */
function tjLu(){const T=S.meta.tj||{},ks=Object.keys(T).filter(tjOf);
if(!ks.length)return '<h4>天机录</h4><p>入道时写下的话，偶尔会得天机回应。</p>';
const desc=c=>{const o=[];if(c.root)o.push('灵根 '+c.root.join(''));if(c.gu)o.push('根骨 '+c.gu.join('、'));if(c.ni)o.push('灵根根骨由天定，引灵、通脉的材料加倍');if(c.ni==='身无长物')o.push('灵石归零，不带前世遗泽与传承');if(c.ni)o.push(((S.meta.chal||{})[c.ni==='天弃之人'?'ni1':'ni2'])?'逆命已渡，奖励已领':'逆命奖励待渡过圆满劫');else o.push('如今不再回应');return o.join('；')};
return `<h4>天机录</h4><p class="tool">这个存档历世用过的天机。</p><ul class="tl">${ks.map(k=>`<li><b>「${esc(k)}」</b>：${desc(tjOf(k))}<small class="tool">（第 ${T[k].l} 世起用过 ${T[k].n} 次）</small></li>`).join('')}</ul>`}
/* ---- 玉简「修行指南」：按左栏分组，每个系统一行；默认收起 ---- */
const SYSLINK={combat:'兵器、丹药、招式 → 斩妖 → 妖丹、材料、灵石、器谱',dg:'秘境令符 ← 制符 ← 寻灵草、掘灵矿；→ 首破宝藏、宝箱灵石',yw:'同阶配装与对症准备 → 妖王 → 首破道心、见闻录',sect:'差事、贡献 → 宗门 → 传承、宝库、弟子代劳',dong:'灵石、材料 → 洞府 → 静室、丹房、聚灵阵',gf:'秘境首破、藏经阁、感悟 → 功法 → 永久小幅加成',zs:'秘籍 → 招式 → 斩妖输出、法武联动',dao:'特定经历 → 道果 → 永久加成',life:'化神圆满劫 → 轮回 → 道心天赋、传承、来世身份',bank:'各系统的产出汇到这里，各系统的用料从这里取',gear:'炼器与掉落 → 法宝囊 → 穿戴',shop:'采的、做的 → 收购单 → 灵石、声望 → 换独有的货',ledger:'记录灵石的收入与去向',ach:'达成条件 → 成就 → 名号与奖励',codex:'见过、得过的一切都记在这里',opt:'存档、设置、本指南'};
/* 各门技艺的上下游从配方现算：上游＝这门配方的材料从哪来，下游＝做出的东西给谁用，只列用得多的；FLOWEND 是配方之外的去处 */
const FLOWEND={cult:'修为、突破',ti:'气血与减伤（斩妖、渡劫）',fa:'灵力与法术威力（斩妖、渡劫）',get shen(){return ['渡劫心魔','渡劫心魔','渡劫心魔、战阵的驱使'][S.bt]||'道心（渡劫心魔）、战傀战阵的驱使'},get mine(){return S.bt>0?'祭炼':'炼器'},farm:'灵兽饲料',alch:'疗伤、破境',forge:'法宝（斩妖、渡劫）',get fu(){return S.bt<2?'护身符、攻击符':'护身符、攻击符、秘境令符'},zhen:'护法阵盘（渡劫）、生活阵',kui:'战傀出战、劳作傀代劳',yushou:'出战、副产物'};
let FLOWC=null;
function sysFlow(k){if(!FLOWC||FLOWC.bt!==S.bt){const src={},put=(i,x)=>{(src[i]=src[i]||new Set()).add(x)};FLOWC={up:{},dn:{},bt:S.bt};const AL=Object.values(ALLACT).filter(rAct);
  for(const a of AL)for(const o in a.out||{})put(o,a.sk);if(gateOk('farm'))for(const c of Object.values(CROPS))put(c.out,'farm');for(const m of MON)if(rOf('m:'+m.id)<=S.bt)for(const d of m.drops||[])put(d[0],'combat');
  const inc=(o,a,b)=>{const q=o[a]=o[a]||{};q[b]=(q[b]||0)+1};for(const a of AL)for(const i in a.in||{})for(const x of src[i]||[])if(x!==a.sk){inc(FLOWC.up,a.sk,x);inc(FLOWC.dn,x,a.sk)}}
 const nm=x=>x==='combat'?'斩妖':SK[x].n,top=o=>{const l=Object.entries(o||{}).sort((a,b)=>b[1]-a[1]),t=l.reduce((n,x)=>n+x[1],0);return l.filter(x=>x[1]>=t*.06).slice(0,5).map(x=>nm(x[0]))};
 const u=top(FLOWC.up[k]),d=top(FLOWC.dn[k]);if(FLOWEND[k])d.push(FLOWEND[k]);return `${u.length?u.join('、')+' → ':''}${SK[k].n} → ${d.join('、')}`}
function guideWhen(k){if(k==='yw')return '首领斩杀后';if(k==='sect')return '筑基起';if(SK[k]&&SK[k].req)return REALMS[SK[k].req].n+'起';if(GATE[k])return REALMS[GATE[k]].n+'起';return '开局'}
function guideSec(){const shown=k=>k==='opt'||k==='bank'||k==='gear'||k==='shop'||k==='ledger'||k==='ach'||k==='codex'||navVis(k);
 let g='',rows='',gh='';for(const [k,n] of NAV){if(k==='#'||k==='!'){if(rows)g+=`<div class="gsg"><h5>${gh}</h5>${rows}</div>`;gh=n;rows='';continue}
  if(!shown(k))continue;const nm=n||(SK[k]&&SK[k].n)||k;rows+=`<div class="gsr"><span class="gsn">${sysIcon(k)}${nm}</span><span class="gsw">${guideWhen(k)}</span><span class="gsd">${sysLine(k)}<br><small>${sysLink(k)}</small></span></div>`}
 if(rows)g+=`<div class="gsg"><h5>${gh}</h5>${rows}</div>`;
 const lh=!navVis('life')?'':`<h4>轮回会带走什么</h4><p>带走：道心与道心天赋、全部功法及熟练度层数、见闻录（妖兽、灵根圆满、根骨圆满、妖王首破、各次劫的最高档、宗门传承份数）、圆满劫的下一世奖励、自建宗门（建筑降级、弟子库银减半）。清掉：境界与修为、技艺等级（「前世记忆」决定起始等级）、物品与灵石（「遗物」「宿世积蓄」照旧）、灵根根骨的培养进度（来世重新挑一系一门）、夺来的宗门传承。化神大圆满并渡过圆满劫才能轮回，转世页会列出全部清单再确认。</p>`;
 const open=S.meta.gsOpen;return `<details class="fig gsec" data-gs="1" ${open?'open':''}><summary><b>修行指南</b><span class="tool"> · 想查才看；每个系统一句话、何时出现、和谁联动（上游 → 下游）</span></summary>${g}<h4>五行克制</h4><p>金克木、木克土、土克水、水克火、火克金。出手五行克制对方：伤害 +30%、法术更容易命中；被对方克制：伤害 -20%。妖兽卡片上的「弱点」就是克它的五行。</p><h4>出招</h4>${rlHtml(rlOrd())}<h4>流派</h4>${rlHtml(rlLu())}<h4>铭刻与共鸣</h4>${rlHtml(rlGear())}<h4>战败</h4>${rlHtml(rlLose())}<h4>队列</h4>${QHELP}${lh}${tjLu()}</details>`}
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.gs)S.meta.gsOpen=d.open},true);

/* ---------- 傀儡术页：傀儡名册（v0.103.0） ----------
   按用途分三组（劳作、战傀、分身与弟子），差遣拆成「技艺 → 活」两级下拉，
   每具显示正在做什么（产物图标 + 进度）、耐久条；细节放悬停浮层。 */
const PUPC=['#b9874a','#b9874a','#5c6470','#a8e4ff','#ffd76a','#f2b632'];
const PJSK={};/* 每具傀儡在「技艺」下拉里选中的技艺，只是界面状态 */
const pupFree=p=>['avatar','yy','dz'].includes(p.kind);
const pupIc=p=>p.kind==='dz'?icon('flag','#7fd0b8'):p.kind==='yy'?icon('lotus','#c890ff'):p.kind==='avatar'?icon('body','#f2b632'):icon('puppet',p.corpse?'#b3261e':PUPC[p.tier]||'#d9b07a');
const actIt=a=>{const o=a.out&&Object.keys(a.out)[0];return o&&ITEMS[o]?{ic:ITEMS[o].ic,c:ITEMS[o].c}:{ic:SK[a.sk].ic,c:SK[a.sk].c}};
const pupHit=p=>p.tier*20*(1+L('kui')*.03)*rm()*balV(BAL.pup)*(p.corpse?1.5:1)*(1+(B.war||0));
const pupShen=p=>p.corpse?15:p.tier*5;
function pupCard(p){
 const tp=`data-tipk="pup:${p.u}"`;
 const head=`<div class="ph" ${tp}><span class="pic">${pupIc(p)}</span><b>${pupName(p)}</b>`;
 if(p.kind==='war'){const sh=pupShen(p);
  return `<div class="pupc war ${p.fight?'on':''}">${head}<small>神识 ${sh}</small></div>
<div class="pst">每 3 秒一击 · 约 ${fmt(pupHit(p))}</div>
<div class="pact"><span class="${p.fight?'pjob':'pidle'}">${p.fight?'随你出战':'待命'}</span></div></div>`}
 if(p.kind==='avatar')return avCard(p,head);
 if(p.kind==='hufa')return `<div class="pupc">${head}</div><div class="pst">雷威 -5%</div><div class="pact"><span class="pidle">等你渡劫</span></div></div>`;
 const cur=p.job&&ALLACT[p.job];
 const broke=!pupFree(p)&&p.dur<=0;
 const yb=p.kind==='yy'&&cur&&!hasMat(cur)?yyBase(cur.sk):null,ca=yb||cur;
 const st=cur?`<span class="pjob">${icon(actIt(ca).ic,actIt(ca).c)}<span>${SK[cur.sk].n} · ${actName(ca)}${yb?'（缺料）':''}${p.rot?' · 轮修':''}</span></span>${bar(p.prog/dur(ca)*100,'pj'+p.u)}`:`<span class="pidle ${broke?'bad':''}">${broke?'磨损殆尽':p.rot?'轮修 · 三门已齐平':'闲置'}</span>`;
 const durB=pupFree(p)?'':`<span class="pdur ${p.dur<30?'lo':''}" title="耐久 ${Math.round(p.dur)} / 100"><i style="width:${clamp(p.dur,0,100)}%"></i></span>`;
 const rep=!pupFree(p)&&!p.nr&&p.dur<100?`<div class="pact"><button class="btn sm" data-repair="${p.u}" data-tipk="item:tieding" ${has('tieding')?'':'disabled'}>修 · 耐久 ${Math.round(p.dur)}</button></div>`:'';
 return `<div class="pupc ${cur?'on':''}">${head}${durB}</div><div class="pst">${st}</div>${rep}</div>`}
/* v0.106：差遣下拉放在右栏「同时在做」每一行末尾（C 要求），名册卡片只显示状态 */
/* 傀儡要修时，下拉顶部多一项「修理」（耗 1 玄铁锭） */
const pupRep=p=>!pupFree(p)&&p.dur<100?`<option value="__rep" data-ic="ingot|#4a5260" data-sub="耗 1 玄铁锭 · 有 ${fmt(S.bank.tieding||0)}" ${has('tieding')?'':'disabled'}>修理 · 耐久 ${Math.round(p.dur)}</option>`:'';
function pupMenu(p){
 if(p.kind==='war'){const can=p.fight||shenUsed()+pupShen(p)<=shenCap();return `<select data-pwar="${p.u}" data-cls="rdsel" aria-label="${pupName(p)}">${pupRep(p)}<option value="0" data-ic="wheel|#8fb8a8" ${p.fight?'':'selected'}>待命</option><option value="1" data-ic="sword|#7fd0b8" ${p.fight?'selected':''} ${can?'':'disabled'}>随你出战${can?'':' · 神识不足'}</option></select>`}
 if(p.kind==='avatar')return avSelect(p);
 const jobs=pupJobs(p),by={};jobs.forEach(a=>(by[a.sk]=by[a.sk]||[]).push(a));
 let h=pupRep(p)+`<option value="" data-ic="wheel|#8fb8a8" ${!p.rot&&!p.job?'selected':''}>待命</option>`;
 if(p.kind==='yy')h+=`<option value="__rot" data-ic="lotus|#c890ff" data-sub="练最低的一门" ${p.rot?'selected':''}>三门轮修</option>`;
 const cat=a=>{try{return catOf(a)||''}catch(e){return ''}};
 for(const k in by){const l=by[k],co=[];l.forEach(a=>{const c=cat(a);if(!co.includes(c))co.push(c)});
  h+=`<optgroup label="${SK[k].n}" data-ic="${SK[k].ic}|${SK[k].c}">${l.sort((a,b)=>co.indexOf(cat(a))-co.indexOf(cat(b))||a.lv-b.lv).map(a=>{const cap=p.kind==='yy'&&yyCap(a.sk),it=actIt(a);return `<option value="${a.id}" data-ic="${it.ic}|${it.c}" data-cat="${cat(a)}" data-sub="${a.lv} 级${cap?' · 已齐平':''}" ${!p.rot&&p.job===a.id?'selected':''} ${cap?'disabled':''}>${actName(a)}</option>`}).join('')}</optgroup>`}
 if(!jobs.length){const w={labor:'本体亲手采过的才派得动',dz:'本体亲手采过的才派得动',craft:'本体亲手做成过的方子才派得动',dan:'本体亲手做成过的丹符才派得动',qi:'本体亲手做成过的器阵才派得动'}[p.kind]||'';h+=`<option value="__keep" disabled${w?` data-sub="${w}"`:''}>暂无可派的活</option>`}
 return `<select data-pjob="${p.u}" data-cls="rdsel" data-tabs="1" aria-label="${pupName(p)}差遣">${h}</select>`}
function vPups(){if(!S.pups.length)return '';
 const lab=S.pups.filter(pupWork),war=S.pups.filter(p=>p.kind==='war'),huf=S.pups.filter(p=>p.kind==='hufa'),hel=S.pups.filter(pupFree);
 const busy=lab.filter(p=>p.job).length;
 const grp=(t,sub,tip,list,extra)=>list.length?`<div class="pgh"><b ${tip?`data-tipk="${tip}"`:''}>${t}</b><span>${sub}</span>${extra||''}</div><div class="pgrid">${sortBy(list,p=>-(p.tier||0)).map(pupCard).join('')}</div>`:'';
 return `<div class="pupw"><p class="tool">差遣在右栏「同时在做」：每一行末尾的下拉。</p>${grp('干活的傀儡',`在工 ${busy} / ${pupCap()}`,'pupg:lab',lab,busy?'<button class="btn sm" data-pupstop="lab">全部收工</button>':'')}
${grp('战傀',`神识 ${shenUsed()} / ${shenCap()}`,'pupg:war',war)}
${grp('护法傀儡','渡劫时自动上前挡雷，每次用一具','',huf)}
${grp('分身、化身与弟子','不耗灵石，不磨损','',hel)}<div class="pgh"><b>炼制傀儡</b></div></div>`}
/* 灵兽特技：每条是 [一览里的短句, 悬停里的逐行, 补一句]，数字都从实际参数取 */
const BSKT={
shanxiao:K=>[`每击 +${pct((1+.25*K.kw.pierce)*K.m-1)}`,[['每击',`伤害 +${pct((1+.25*K.kw.pierce)*K.m-1)}`],['护盾','七成伤害直接穿过'],['首领骨甲','每击敲碎一层']],'山魈一拳能裂山石。'],
shigui:K=>[`替你挡下 ${pct(K.cut)} 伤害`,[['你挨打时',`它替你挡下 ${pct(K.cut)} 的伤害`],['石壳','挡下的伤害由石壳卸去，它自己不掉血'],['同类','几只一起出战也只算一次']],'石甲厚重，缩成一团挡在你身前。'],
yaoqin:K=>[`残血追猎 +${pct(K.m-1)}`,[[`妖兽气血低于 ${pct(K.hp)}`,`每击 +${pct(K.m-1)}`]],'盘旋在天上，专挑快倒下的扑。'],
chan:K=>[`每 ${K.every} 击给你回血`,[[`每第 ${K.every} 击`,`你回气血上限的 ${pct(K.heal)}`]],'口中寒珠能温养气血。'],
hunya:K=>['每击给你回灵力',[['每击',`你回灵力上限的 ${pct(K.mp)}`],['同类','几只一起出战也只算一只']],'衔来的魂光都化作你的灵力。'],
fox:K=>[`每击灼烧 ${K.kw.burn} 层`,[['每击',`灼烧 +${K.kw.burn} 层`],['满层',`${5+(B.burnCap||0)} 层，灼爆一次`],...(K.m?[['妖兽灼烧时',`每击伤害 +${pct(K.m-1)}`]]:[])],`妖兽身上有灼烧时每秒掉血，层数越多越疼。灵兽给的这几层，照它自己攻击的 ${pct(BAL.pet.burn)} 算。`],
wolf:K=>[`${pct(K.p)} 再咬一口`,[['几率',pct(K.p)],['再咬一口',`威力 ${pct(K.m)}`]],''],
snake:K=>['每击中毒 1 层',[['每击','中毒 +1 层'],['最多',`${WUK.poisCap+(B.poisonCap||0)} 层`],['妖兽中毒时',`每击伤害 +${pct(K.m-1)}`]],`妖兽中毒时每秒掉血，层数越多越疼。灵兽给的这几层，照它自己攻击的 ${pct(BAL.pet.poison)} 算。`],
skel:K=>['挨打时扎回去',[['弹回','所受的全部伤害'],['再加',`自身攻击的 ${pct(K.m)}`]],'妖兽打到白骨魔时触发。'],
jiao:K=>[`每击推迟妖兽 ${n2(K.t)} 秒`,[['每击',`妖兽晚 ${n2(K.t)} 秒出手`],['打首领','减半']],'一浪接一浪，妖兽近不了身。'],
huoling:K=>[`越打越旺，最多 +${pct(K.x*K.max)}`,[['每击后',`伤害 +${pct(K.x)}`],['最多',`${K.max} 层，+${pct(K.x*K.max)}`],['挨打','熄一层']],'换了普通对手，火也不会灭。'],
shixie:K=>['更常替你挡刀',[['替你挡下的几率',`30% → ${pct(K.p)}`],['自己受伤',`-${pct(K.cut)}`]],'多出来的几率都由石蜥来挡。'],
leiying:K=>{const p=K.kw.thunder;return [p<1?`${pct(p)} 引雷`:'每击 +40%',[...(p<1?[['几率',pct(p)]]:[]),[p<1?'引雷':'每击','伤害 +40%'],['感电','+1 层，每层暴击率 +4%'],['最多',`${5+(B.shockCap||0)} 层`]],'感电对你和所有同伴都有用。']},
bingpo:K=>[`${pct(K.p)} 叠寒气`,[['几率',pct(K.p)],['寒气',`+${K.n1} 层`],['冻住',`${n2((WUK.frz+(B.frzT||0))*(K.fz||1))} 秒`]],`每场第一次叠满 ${WUK.chill0} 层就冻住，之后要 5 层。`],
yinhun:K=>[`${pct(K.kw.stun)} 震住妖兽`,[['几率',pct(K.kw.stun)],['震住','1 秒，首领减半']],'震住时妖兽不能出手，之后有一小段抗性。'],
haishou:K=>[`每 ${K.every} 击给你凝盾`,[[`每第 ${K.every} 击`,`你得护盾，气血上限的 ${pct(K.sh)}`],['最多叠到',`气血上限的 ${pct(K.cap)}`]],''],
tianmo:K=>[`吸血 ${pct(K.kw.steal)}，削妖兽攻击`,[['每击',`伤害的 ${pct(K.kw.steal)} 化作你的气血，打首领减半`],['每击',`妖兽攻击 -${pct(K.x)}`],['最多削到',`-${pct(K.max)}`]],'换了对手重新削。'],
xingshou:K=>[`每 ${K.every} 击坠星`,[[`每第 ${K.every} 击`,`威力 ×${n2(K.m)}`]],'引一颗星砸下来，换了普通对手也接着数。'],
huoweixie:K=>[`每 ${K.every} 击尾刺`,[[`每第 ${K.every} 击`,`威力 ×${n2(K.m)}`]],'尾尖攒足了火毒，一下扎进去。'],
chiyanque:K=>[`妖兽灼烧时 +${pct(K.m-1)}`,[['每击',`灼烧 +${K.kw.burn} 层`],['妖兽灼烧时',`每击伤害 +${pct(K.m-1)}`]],'羽毛落处火就不灭。'],
xueao:K=>[`你气血不足 ${pct(K.hp)} 时护主`,[[`你气血低于 ${pct(K.hp)}`,`它替你挡下 ${pct(K.cut)} 的伤害`],['同类','几只一起出战也只算一次']],'主人越险，它越不退。'],
bingjingdie:K=>[`${pct(K.p)} 撒迷粉`,[['每击几率',pct(K.p)],['沾粉的妖兽',`下一次打中你，伤害 -${pct(K.cut)}`],['同类','不叠加']],'冰晶般的翅粉迷住妖兽的眼。'],
shixingchong:K=>[`妖兽越残咬得越重`,[['妖兽每少一成气血',`它的伤害 +${pct(K.x/10)}`],['妖兽将死时',`最多 +${pct(K.x)}`]],'闻见血气，它就停不下嘴。'],
xukongyao:K=>[`每 ${K.every} 击裂空`,[[`每第 ${K.every} 击`,'撕开一道裂隙'],['你下一次出手',`伤害 +${pct(K.add)}`],['同类','几只一起出战也只算一只']],'顺着它撕开的口子打，格外疼。'],
jinwu:K=>[`妖兽气血过半时 +${pct(K.m-1)}`,[['妖兽气血过半',`每击 +${pct(K.m-1)}`]],'烈日当头，先声夺人。']};
/* 以前选过形态的老灵兽，形态给的特技另列（和本种特技重复的不再列） */
const BOLDT={thunder:v=>BSKT.leiying({kw:{thunder:v}}),freeze:()=>BSKT.bingpo({p:1,n1:WUK.chillN}),burn:v=>BSKT.fox({kw:{burn:v}}),steal:v=>[`吸血 ${pct(v)}`,[['每击',`伤害的 ${pct(v)} 化作你的气血，打首领减半`]],''],stun:v=>BSKT.yinhun({kw:{stun:v}})};
const bkList=b=>{const K=bSk(b),own=K.kw||{},old=b.old&&b.old.kw||{};return [{k:'own',n:K.n,ic:mvi(...K.ic),t:BSKT[b.sp](K)},...Object.keys(old).filter(k=>!own[k]&&BOLDT[k]).map(k=>({k,n:KWN[k],ic:KWG[k]?mvi(...KWG[k]):asi(k),t:BOLDT[k](old[k]),old:1}))]};
const bkRows=b=>bkList(b).map(x=>tpR(`${x.ic} ${x.n}`,x.t[0])).join('');
TIPS.bkw=a=>{const [u,k]=a.split(':'),b=S.beasts.find(x=>x.u===+u),x=b&&bkList(b).find(y=>y.k===k);return x?tpH(`${x.ic} ${x.n}`,`${bName(b)} · 出战时生效`)+x.t[1].map(r=>tpR(...r)).join('')+tpP([x.t[2],x.old?'以前选形态得来的，一直保留。':''].filter(Boolean).join(''),'hint'):''};
/* 五阶样子一览：悬停阶位或进化按钮时看，还没到过的阶位显示剪影 */
TIPS.bst=u=>{const b=S.beasts.find(x=>x.u===+u);if(!b)return '';const top=b.tier>=4,f=S.meta.codex.forms;
return tpH(MONM[b.sp].n,`${BTIER[b.tier][0]} · ${b.lv}/${bLvCap(b)} 级`)+`<div class="bs5">${BTIER.map(([n,c],i)=>`<span class="${i===b.tier?'on':''}${i>b.tier&&!f[b.sp+':'+i]?' dim':''}" style="--c:${c}">${bSprite(b.sp,i)}<i>${n}</i></span>`).join('')}</div>`+tpR('攻击、气血',`×${(1+b.tier*.6).toFixed(2)}${top?'':` → ×${(1.6+b.tier*.6).toFixed(2)}`}`)+(top?'':tpR('等级上限',`${bLvCap(b)} → ${bLvCap(b)+10}`)+tpR(`${icon(ITEMS.shoudan.ic,ITEMS.shoudan.c)} 兽丹`,`${evoNeed(b)}（有 ${fmt(S.bank.shoudan||0)}）`,has('shoudan',evoNeed(b))?'':'bad')+tpR('需要等级',`${bLvCap(b)}`,b.lv>=bLvCap(b)?'':'bad'))+bkRows(b)+(mtOpen()&&mtCan(b)?tpR('当坐骑 · 秘境换怪',`1.20 → ${(1.2/(1+mtFx(b))).toFixed(2)} 秒`)+tpR('当坐骑 · 带队办差',`10 → ${n2(misT(mtFx(b))/60)} 分钟`):'')+tpP(bevOf(b.sp).s)+(b.old?tpP('以前选过形态，那时得的特技一直保留。','hint'):'')};
TIPS.pup=u=>{const p=S.pups.find(x=>x.u===+u);if(!p)return '';const cur=p.job&&ALLACT[p.job];
 let h=tpH(pupName(p),p.kind==='war'?'战傀':pupFree(p)?'':`${PUPN[p.tier]||''}`);
 if(p.kind==='war'){const hit=pupHit(p);
  h+=tpR('出手','每 3 秒一击')+tpR('每击',`约 ${fmt(hit)}（未计妖兽防御）`)+tpR('占神识',pupShen(p));
  h+=tpP('随行时算作「战傀随行」，可对上部分妖兽的对症。');return h}
 h+=tpP(pupDuty(p));
 if(p.kind==='avatar')return h+avTip(p);if(p.kind==='hufa')return h+tpP('和护法符、功法一起算，最多降雷威 10%。','hint');
 h+=tpR('效率',`${pct(pupEff(p))}（本体出活速度的倍数）`);
 if(p.kind==='dz')h+=tpR('能做的活','采集 40 级以内（本体做过的）、令符');
 else if(p.kind==='yy')h+=tpR('上限',`各门不超过本体修炼 ${L('cult')} 级`)+tpR('现在',YYSK.map(k=>`${SK[k].n} ${L(k)}`).join(' · '))+tpP('「三门轮修」：自动练三门里等级最低、未到上限的一门，用仓库里有料的最好动作，会用掉仓库里的修行耗材；本体修炼升级后自动继续。缺料时改做该门不耗材的基础动作。','hint');
 else{const c=pupLvCap(p);h+=tpR('能做的活',p.kind==='labor'?`采集 ${c} 级以内（本体做过的）`:`${(PUPW[p.kind]||[]).map(k=>SK[k].n).join('、')} ${c} 级以内（本体做成过的；破境丹除外）`)+tpR('每次耗',`${p.tier} 灵石`)+tpR('耐久',`${Math.round(p.dur)} / 100 · 每次 -0.20`)+(p.dur>0?tpR('还能做',`约 ${fmt(Math.ceil(p.dur/.2))} 次`):'')}
 if(cur){const t=dur(cur)/pupEff(p);h+='<div class="tts">正在做</div>'+tpR(`${icon(actIt(cur).ic,actIt(cur).c)} ${actName(cur)}`,`${t>=100?tFmt(t):t.toFixed(2)+' 秒'}一次`);const w=canDo(cur);if(w)h+=tpP(w,'bad');else if(p.dur>0&&typeof effA==='function')h+='<div class="tts">效率</div>'+effTable(effA(cur,p),false)}
 h+=tpP(pupFree(p)?'经验按原规则计入本体。':'经验减半计入本体。','hint');return h};
TIPS.pupg=k=>k==='lab'?tpH('干活的傀儡',`同时在工上限 ${pupCap()}`)+tpR('洞府 · 傀儡房',`${S.dong.b.kuifang} 具`)+tpR('傀儡术每 20 级',`${Math.floor(L('kui')/20)} 具`)+tpP('劳作、丹房、器室、工匠同算。每做完一次按品阶耗灵石、磨损 0.20 耐久，耐久用玄铁锭修满。')
 :tpH('战傀',`神识 ${shenUsed()} / ${shenCap()}`)+tpP('随行的战傀每具占神识（品阶 ×5，炼尸傀 15），与战斗阵、本命法宝共用神识。')+tpP('招式配置的方案会一起记下哪些战傀随行。','hint');
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.pjsk){PJSK[t.dataset.pjsk]=t.value;force=true;dirty=true}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pupstop]');if(!b)return;S.pups.forEach(p=>{if(pupWork(p))p.job=null});force=true;dirty=true});

/* ---------- 身外化身（规格 19）：历练卡片、悬停、右栏 ---------- */
function avState(p){const v=p.av;if(!v)return null;
 if(v.t==='m'){const m=MONM[v.id],r=mrec(v.id);if(!m||!r)return null;const T=r.s/AVSPD,pause=S.act&&S.act.sk==='combat'&&!S.dgRun&&S.act.id===m.id;return {txt:`历练 · ${m.n}${pause?'（本体在打，暂停）':''}`,pr:v.p/T,T,ic:icon('cross','#f2b632'),sub:`${fmt(v.n)} 只`}}
 const d=DGS.find(x=>x.id===v.id),r=dgRec(v.id);if(!d||!r)return null;const T=r.t/AVSPD;return {txt:`${d.n} 第 ${fmt(v.n+1)} 趟`,pr:v.p/T,T,ic:icon('cross','#c890ff'),sub:''}}
function avSelect(p){const js=avJobs(p);const cur=p.av?p.av.t+':'+p.av.id:'';
 const mpOf=id=>{const mp=MAPS.find(x=>x.mons.includes(id));return mp?mp.n:''};
 const og=(t,lab,gic)=>{const l=js.filter(j=>j.t===t);return l.length?`<optgroup label="${lab}" data-ic="${gic}">${l.map(j=>{const m=t==='m'?MONM[j.id.slice(2)]:null,off=j.why&&cur!==j.id;return `<option value="${j.id}" data-ic="${m?'cross|'+((mrec(m.id)||{}).ph>0?'#ff8a5a':'#9fe0c8'):'portal|#c890ff'}" data-cat="${m?mpOf(m.id):''}" data-sub="${off?j.why:[j.sub,m&&(mrec(m.id)||{}).ph>0?'耗疗伤丹，不影响不服丹':''].filter(Boolean).join(' · ')}" ${cur===j.id?'selected':''} ${off?'disabled':''}>${j.n}</option>`}).join('')}</optgroup>`:''};
 const u=avUse(),uc=u>=.995?'avcap hot':'avcap';
 return `<select data-pjob="${p.u}" data-cls="rdsel" data-tabs="1" aria-label="身外化身历练"><option value="__keep" disabled data-cls="${uc}">化身所得以本体为限，当前已用 ${pct(u)}</option><option value="" data-ic="wheel|#8fb8a8" ${p.av?'':'selected'}>待命</option>${og('m','斩妖','cross|#f2b632')}${og('d','秘境','portal|#c890ff')}</select>`}
function avCard(p,head){const st=avState(p);
 return `<div class="pupc ${st?'on':''}">${head}</div><div class="pst">${st?`<span class="pjob">${st.ic}<span>${st.txt}</span></span>${bar(clamp(st.pr,0,1)*100,'pj'+p.u)}`:'<span class="pidle">待命</span>'}</div></div>`}
function avTip(p){let h=tpR('速度','本体最近实测的一半')+tpR('丹药','本体打它要吃丹的，化身也耗你的疗伤丹；只算化身用，不影响「不服丹」挑战')+tpR('所得','灵石与普通掉落，不得经验和稀有之物（妖宝、玉简等），不计斩妖数');
 const r=avRate();h+=tpR('收益上限',`全部化身合计每小时约 ${n2(r*3600)}（本体斩妖实测）`)+tpR('已用',`${pct(avUse())}`)+tpP('超出上限的部分不发；到顶后仍可再派。',avUse()>=.995?'bad':'hint');
 const st=avState(p);if(st)h+='<div class="tts">正在做</div>'+tpR(st.txt,p.av.t==='m'?`${st.T.toFixed(2)} 秒一只`:`${tFmt(st.T)}一趟`);
 if(p.av&&p.av.t==='m'&&(mrec(p.av.id)||{}).ph>0)h+=tpP('按本体实测耗你配置的疗伤丹；丹不够就改打同图不耗丹的妖兽，没有就待命。','hint');
 if(p.av&&p.av.t==='d')h+=tpP('每趟耗一张令符；不含首破和隐藏宝藏，沿途小怪灵石按本体最近一次的一半。','hint');
 return h}
/* 口粮：右栏帮手下面一行，图标、储量条、投料下拉（按投多少分三页） */
function klRow(){if(S.bt<1||!S.pups.some(klWork))return '';const k=S.kl||0,l=klList(),r=klRate();
 const og=(n,lab)=>`<optgroup label="${lab}">${l.map(x=>{const I=ITEMS[x.id],q=Math.min(S.bank[x.id]||0,n||1e9,Math.floor((KLMAX-Math.floor(k/300)*300)/x.s));return `<option value="${n}:${x.id}" data-ic="${I.ic}|${I.c}" data-cat="${SK[x.k].n}" data-sub="投 ${fmt(q)}，加 ${tFmt(q*x.s)}" ${q<1?'disabled':''}>${I.n}</option>`}).join('')}</optgroup>`;
 return `<div class="rdh rdg klr${k>0?'':' idle'}">${icon('grain',k>0?'#f2d36b':'#8fb8a8')}<span data-tipk="kl:1">口粮</span><small>${k>0?`+${pct(KLB)}`:'没有'}</small><i class="rdp klp"><b style="width:${Math.round(k/KLMAX*100)}%"></b></i><select data-kl="1" data-cls="rdsel" data-tabs="1" aria-label="投口粮"><option value="" disabled selected data-cls="${l.length?'klph':'avcap'}" data-sub="${l.length?'':'低一境的草、木、矿才行'}">${l.length?'投旧材料当口粮':'没有能投的旧材料'}</option>${l.length?og(100,'投 100')+og(1000,'投 1,000')+og(0,'投满'):''}</select></div>`}
TIPS.kl=()=>{const k=S.kl||0,r=klRate();return tpH('口粮','给干活的帮手吃')+tpR('有口粮时',`弟子和干活的傀儡出活 +${pct(KLB)}`)+tpR('储量',`${tFmt(k)} / ${tFmt(KLMAX)}`)+(r?tpR('现在够吃',tFmt(k/r)):tpR('现在','没有帮手在干活，不消耗'))+(r>1?tpR('消耗',`×${n2(r)}（帮手多，吃得快）`):'')+tpR('能投的','低于当前境界的草、木、矿')+tpR('每件折',Array.from({length:Math.max(1,S.bt)},(_,i)=>`${REALMS[i].n} ${KLSEC*(i+1)} 秒`).join('、'))+tpP('离线也照样吃。分身、化身、战傀不吃口粮。','hint')};
/* 右栏「同时在做」：每个帮手一行（图标、在做什么、名字、进度），待命的灰字 */
function pupDoing(p){const n=pupName(p);
 if(p.kind==='avatar'){const st=avState(p);return st?[st.ic,st.txt,n,clamp(st.pr,0,1)]:[pupIc(p),'待命',n,null,1]}
 if(p.kind==='war')return p.fight?[icon('sword','#7fd0b8'),'随你出战',n]:[pupIc(p),'待命',n,null,1];
 const a=p.job&&ALLACT[p.job];if(!a||(!pupFree(p)&&p.dur<=0))return [pupIc(p),!pupFree(p)&&p.dur<=0?'磨损殆尽':p.rot?'轮修 · 已齐平':'待命',n,null,1];
 const ca=p.kind==='yy'&&!hasMat(a)?yyBase(a.sk)||a:a;return [icon(SK[a.sk].ic,SK[a.sk].c),actName(ca),n,p.prog/dur(ca)]}
