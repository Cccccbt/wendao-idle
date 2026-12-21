/* ===================== 规格 12：页面模板（v0.96.0） =====================
   悬停浮层、技艺页卡片模板、斩妖页三栏模板、消息里的物品图标。不改数值和玩法。 */

/* ---------- 悬停浮层的内容（main.js 的 #tip 来取） ---------- */
const TIPS={};
/* v0.98.1 秘境入口：上次结果（通关，或败于哪只、它剩几成气血），让玩家自己判断再不再进 */
TIPS.dg=id=>{const d=DGS.find(x=>x.id===id);if(!d)return '';const L0=((S.dgc||{}).last||{})[id],ago=L0?Math.max(0,S.time-(L0.t||0)):0,agoT=ago<60?'刚才':ago<3600?`${Math.floor(ago/60)} 分钟前`:`${Math.floor(ago/3600)} 小时前`;
return tpH(d.n,`需${REALMS[d.req].n} · 已通关 ${fmt(S.dgc.clears[id]||0)} 次`)+(!L0?tpP('这一世还没闯过。'):L0.ok?tpR('上次',`<b class="tok">通关</b>（${agoT}）`):tpR('上次',`<b class="tno">败于第 ${L0.i} / ${L0.n} 关 ${L0.m}${L0.boss?'（首领）':''}</b>`)+tpR('它还剩',`${Math.round(L0.mhp*100)}% 气血`)+tpP(`${agoT}。${L0.mhp<=.25?'差一点就过了。':L0.mhp>=.7?'差得还远，先把配装练上去。':''}`))+tpP(`入场令符 ${ITEMS['lf'+(d.req+1)].n} ×${S.bank['lf'+(d.req+1)]||0}，战败撤离不退。`)};
function tipOf(k){const i=k.indexOf(':'),f=TIPS[k.slice(0,i)];if(!f)return '';try{return f(k.slice(i+1))||''}catch(e){return ''}}
const tpI=(id,n,have)=>{const I=ITEMS[id];return `<span class="tii ${have===false?'no':''}">${icon(I.ic,I.c)}${I.n}${n?' ×'+fmt(n):''}</span>`};
const tpH=(t,sub)=>`<div class="tth"><b>${t}</b>${sub?`<span>${sub}</span>`:''}</div>`;
const tpR=(k,v,cls)=>`<div class="ttr ${cls||''}"><span>${k}</span><span>${v}</span></div>`;
const tpP=(t,cls)=>t?`<p class="ttp ${cls||''}">${t}</p>`:'';
const NAVD={combat:'在山海舆图各处斩妖，收妖丹、材料和灵石。',dg:'一次一闯的秘境，要带令符进去。',yw:'镇守一方的妖王，每只考一个系统。',sect:'本宗、诸宗传承与自建宗门。',dong:'洞府的设施与灵脉。',gf:'学会即永久生效的功法。',zs:'法术与武技的配置与修习。',dao:'道果与大道。',life:'渡过圆满劫之后，在这里轮回转世。',bank:'所有材料、丹药与符箓。',gear:'法宝与装备。',shop:'坊市买卖。'};

/* 左栏一行：等级与上限、上限何时提高、离下一级多远、现在给的加成、下一个解锁 */
TIPS.nav=k=>{
 if(!SK[k]){const d=NAVD[k];const e=NAV.find(x=>x[0]===k);return d?tpH(e?e[1]:k)+tpP(d):'';}
 if(!gateOk(k))return tpH(SK[k].n)+tpP(`要到${REALMS[GATE[k]].n}才能修习`,'bad');
 const lv=L(k),cap=lvCap(k),xp=S.xp[k],nx=XPT[lv],c=k==='cult',cx=c?cultCap():XPT[cap]-1;
 const capUp=S.bt<4?`突破${REALMS[S.bt+1].n}后提高到 ${c?REALMS[S.bt+1].cap:LVCAP[S.bt+1]}`:'已是最高上限';
 const left=c?Math.max(0,cx-xp):atCap(k)?0:Math.max(0,(lv>=cap?cx:nx)-xp);
 const bon=[];const xm=xpMul(k);if(xm!==1)bon.push(`经验 ×${xm.toFixed(2)}`);if(B['spd_'+k])bon.push(`速度 +${pct(B['spd_'+k])}`);if(B['dbl_'+k])bon.push(`双倍 ${pct(B['dbl_'+k])}`);if(TOOLN[k]&&S.tools[k])bon.push(`${TOOLN[k][S.tools[k]]} +${S.tools[k]*10}%`);
 const nxu=(ACT[k]||[]).filter(a=>a.lv>lv&&!a.demon&&(!a.pu||has(a.pu))).sort((a,b)=>a.lv-b.lv)[0];
 return tpH(SK[k].n,`${lv} / ${cap}`)+tpR('上限',capUp)+tpR(c?'离大圆满':'离下一级',left>0?`${fmt(left)} ${c?'修为':'经验'}`:'已到本境上限')+tpR('现在的加成',bon.length?bon.join(' · '):'暂无')+(nxu?tpR('下一个解锁',`${actName(nxu)}（${nxu.lv} 级）`):'');
};

/* 动作卡片：产物效果、材料够不够和来源、成功率、经验、操作提示 */
function actLvLeft(a){return a.sk!=='cult'&&L(a.sk)<a.lv&&!/境界|感应|魔修|宗主/.test(canDo(a,true)||'')?a.lv-L(a.sk):0}
TIPS.act=id=>{const a=ALLACT[id];if(!a)return '';const o=a.out&&Object.keys(a.out)[0],fx=actFx(a,o),why=canDo(a),lack=actLvLeft(a);
 let h=tpH(actName(a),`${SK[a.sk].n} ${a.lv} 级`);
 if(fx)h+=tpP(fx);else if(a.d)h+=tpP(a.d);
 if(lack)h+=tpP(`还差 ${lack} 级${a.lv>lvCap(a.sk)?`（本境界上限 ${lvCap(a.sk)}，${NEXTN()}后可达）`:''}`,'bad');else if(why&&!/缺少|不足/.test(why))h+=tpP(why,'bad');
 const ins=Object.entries(a.in||{});if(ins.length||(a.gin||[]).length){h+='<div class="tts">材料</div>';
  (a.gin||[]).forEach(b=>{const n=S.gear.filter(g=>g.b===b&&gearFree(g)).length;h+=tpR(GEAR[b].n,n?`闲置 ${n}`:RWSRC(b),n?'':'bad')});
  ins.forEach(([i,n])=>{const have=S.bank[i]||0,s=have<n?itemSrc(i):null;h+=tpR(tpI(i,n,have>=n),`${fmt(have)}${s?` · ${s.t}`:''}`,have>=n?'':'bad')})}
 const f=a.sk==='alch'?burnP(a):0;if(f>0)h+=tpR('炸炉率',pct(f));
 h+=tpR('每次',`${dur(a)>=100?tFmt(dur(a)):dur(a).toFixed(2)+' 秒'} · ${a.blood?'以煞化修为':Math.round(xpGain(a))+(a.sk==='cult'?' 修为':' 经验')}`);
 if(!a.tool&&!a.pup)h+=tpR('熟练度',`${mlv(a.id)} / 30 · 已做 ${fmt(S.mast[a.id]||0)} 次`);
 const sh=why&&!lack&&/缺少|不足/.test(why);if(!lack&&(!why||sh))h+=tpP(sh?'材料齐了再点开始；右键或长按可先加入队列':'点击开始，右键或长按加入队列','hint');
return h};

/* 物品：用途、持有数、来源 */
TIPS.item=id=>{const I=ITEMS[id];if(!I)return '';const fx=itemFx(id),s=itemSrc(id);return tpH(`${icon(I.ic,I.c)} ${I.n}`,`持有 ${fmt(S.bank[id]||0)}`)+tpP(fx||I.d||'')+(s?tpR('来源',s.t):'')};

/* 招式：层数、伤害、冷却、联动 */
TIPS.mv=id=>{const o=SPLM[id]?spCardO(id):BSM[id]?bsCardO(id):null;if(!o)return '';return tpH(o.n,o.tag)+(o.lv?tpR('层数',o.lv):'')+(o.st&&o.st.length?tpP(o.st.join(' · ')):'')+tpP(o.d||'')};

/* 对手按钮：类别、掉落、最近实测的几秒一只和每小时耗丹、对症（打过才显示） */
TIPS.mon=id=>{const x=MONM[id];if(!x)return '';const t=mstat(id);
 let h=tpH(x.n,`${x.el}属${x.boss?' · 首领':x.cls===2?' · 耗资源':x.cls===1?' · 轻松':''}`);
 h+=tpR('气血',fmt(x.hp))+tpR('攻击',fmt(x.atk))+tpR('间隔',x.spd+' 秒');
 const dc=dropChips(x);if(dc)h+=`<div class="tts">掉落</div><div class="dchs">${dc}</div>`;
 h+=tpR('灵石',`${x.gold[0]}~${x.gold[1]}`);if(x.yw)h+=tpP(monInfo(x));
 if(t)h+=tpR('最近实测',`约 ${t.sec.toFixed(1)} 秒一只${x.cls===2?`，每小时耗丹约 ${Math.round(t.ph)} 颗`:''}`);
 const dz=dzTag(x);if(dz)h+=dz;const pn=penTag(x);if(pn)h+=pn;
 const R=(S.meta.bossRec||{})[x.id];if(x.boss||x.yw){if(R&&R.last)h+=tpR('上次',`${R.last.w?'胜':'败'} · ${R.last.t} 秒 · ${R.last.w?'你剩':'它剩'}气血 ${R.last.h}%`)+(R.best?tpR('最好纪录',R.best+' 秒'):'');else h+=tpP('还没打过','')}
 h+=tpP(`已斩 ${fmt(S.kills[x.id]||0)}`);return h};

/* ---------- 技艺页模板 ---------- */
function actCard(a){
if(a.pu&&!has(a.pu)){const P=ITEMS[a.pu];return `<div class="fig pulock"><h3>${icon('slip',P.c)} ${actName(a)} <span class="rwtag">未得器谱</span></h3><p class="tool">需要「${P.n}」。${P.d.split('来源：')[1]?'来源：'+P.d.split('来源：')[1]:''}</p><p class="tool">合铸：${a.gin.map(b=>GEAR[b].n).join('、')}</p></div>`}
const k=a.sk,why=canDo(a),on=S.act&&S.act.id===a.id,o=a.out&&Object.keys(a.out)[0],lack=actLvLeft(a);
const it=a.tool?{n:TOOLN[a.tool.sk][a.tool.t],ic:TOOLIC[a.tool.sk],c:TOOLC[a.tool.t]}:a.gear?{n:GEAR[a.gear].n,ic:GEAR[a.gear].slot==='weapon'?'sword':'robe',c:GEAR[a.gear].c}:a.pup?{n:a.pup.kind==='avatar'?'身外化身':(a.pup.corpse?'炼尸傀':PUPN[a.pup.tier]+(a.pup.kind==='war'?'·战傀':'·劳作')),ic:'puppet',c:['#b9874a','#b9874a','#5c6470','#a8e4ff','#ffd76a','#f2b632'][a.pup.tier]}:o?ITEMS[o]:{n:a.n,ic:SK[k].ic,c:SK[k].c};
const owned=a.gear?(()=>{const n=S.gear.filter(g=>g.b===a.gear).length;return n?'已有 '+n+' 件':null})():a.tool?((S.tools[a.tool.sk]||0)>=a.tool.t?'已有':null):o&&ITEMS[o]?'已有 '+fmt(S.bank[o]||0):null;
const lvLk=!!lack,hardLk=!!why&&!lvLk&&!/缺少|不足/.test(why),short=!!why&&!lvLk&&!hardLk;
const fxl=lvLk||hardLk?'':actFx(a,o),unit=k==='cult'?'修为':'经验';
const mats=a.in||(a.gin&&a.gin.length)?`<span class="ins">${(a.gin||[]).map(b=>{const n=S.gear.filter(g=>g.b===b&&gearFree(g)).length;return `<span class="${n?'':'no'}">${slotIc('weapon',GEAR[b].c)} ${GEAR[b].n}<em>${n?'闲置 '+n:RWSRC(b)}</em></span>`}).join('')}${Object.entries(a.in||{}).map(([i,n])=>`<span class="${has(i,n)?'':'no'}" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)} ${ITEMS[i].n} ×${n}<em>${fmt(S.bank[i]||0)}</em></span>`).join('')}</span>`:'';
const req=`<span class="req ${lvLk||hardLk?'bad':''}">${lvLk?`还差 ${lack} 级`:hardLk?why:short?'':a.lv>1?`${SK[k].n} ${a.lv} 级`:''}</span>`;
const body=`<span class="big">${icon(it.ic,it.c)}</span><b>${it.n}${a.demon?'<span class="demon">魔道</span>':''}${owned!==null?`<i class="own">${owned}</i>`:''}</b>
${req}<span class="meta">${dur(a)>=100?tFmt(dur(a)):dur(a).toFixed(2)+' 秒'} · ${a.blood?'以煞化修为':`${Math.round(xpGain(a))} ${unit}`}</span>
${fxl?`<span class="afx">${fxl}</span>`:''}${mats}${a.tool||a.pup||lvLk?'':`<span class="mast">熟练度 ${mlv(a.id)}/30 · ${fmt(S.mast[a.id]||0)} 次</span>`}
${bar(on?S.prog/dur(a)*100:0,on?'ap':'')}
<span class="cta">${lvLk?(a.lv>lvCap(k)?`本境界上限 ${lvCap(k)} 级`:'继续修炼'):hardLk?'未解锁':short?'材料不足':on?(S.goal&&S.goal.id===a.id?`进行中 · 目标：${goalTxt(S.goal)}（${S.goal.done||0} 次）`:'进行中 · 点击停止'):'开始'}</span>`;
const tp=`data-tipk="act:${a.id}"`;
const QB=`<button class="qbtn" data-goal="${a.id}" aria-label="设目标或加入队列"><svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 7v4l3 2M8 2h4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></button>`;
if(lvLk||hardLk)return `<div class="cardw" ${tp} data-aid="${a.id}"><div class="card lk ${a.demon?'dm':''}">${body}</div></div>`;
return `<div class="cardw" ${tp} data-aid="${a.id}"><button class="card ${on?'on':''} ${a.demon?'dm':''} ${short?'sh':''}" data-start="${a.id}" ${short&&!on?'disabled':''}>${body}</button>${QB}</div>`}

const hiOpen={};
function vSkill(k){
if(k==='farm')return vFarm();if(k==='yushou')return vBeast();
const all=ACT[k].filter(a=>(!a.demon||S.demon)&&(!a.pu||has(a.pu))),top=(TOPS[k]||(()=>''))(),nc=S.bt<4?LVCAP[S.bt+1]:99;
const far=a=>k!=='cult'&&(a.lv>nc||(a.req&&a.req>S.bt+1)),acts=all.filter(a=>!far(a)),hi=all.filter(far);
/* v0.98.1 修炼页：动作卡片排在场景画下面第一块，境界卡和说明放到卡片后面 */
const hiH=hi.length?`<button class="hibar" data-hiact="${k}">${hiOpen[k]?'▾':'▸'} 更高境界（${hi.length} 项）</button>${hiOpen[k]?`<div class="grid">${hi.map(actCard).join('')}</div>`:''}`:'';
return `${k==='cult'?actList(k,acts)+hiH+top+skillHead(k):skillHead(k)+actList(k,acts)+hiH+top}${k==='alch'?(()=>{const n=DF.filter(([id])=>!has('df_'+id)).length;return n?`<p class="nxtr">还有 ${n} 张丹方散落各处：开炉时偶有所悟，丹鼎谷藏经阁有售，有的要从妖兽精血里得。</p>`:''})():''}${k==='kui'&&S.bt>=3?vPups():''}`}
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('[data-roadex]');if(r){S.meta.roadOpen=!S.meta.roadOpen;force=true;dirty=true;return}const b=e.target.closest&&e.target.closest('[data-hiact]');if(b){hiOpen[b.dataset.hiact]=!hiOpen[b.dataset.hiact];force=true;dirty=true}});

/* 右键、长按卡片：设目标 / 加入队列（点击和浮层各管各的） */
document.addEventListener('contextmenu',e=>{const w=e.target.closest&&e.target.closest('.cardw[data-aid]');if(!w)return;e.preventDefault();if(!w.querySelector('[data-goal]'))return;goalModal(w.dataset.aid)});
{let lp=null,sx=0,sy=0,fired=false;
 document.addEventListener('touchstart',e=>{fired=false;clearTimeout(lp);const w=e.target.closest&&e.target.closest('.cardw[data-aid]');if(!w||!w.querySelector('[data-goal]'))return;const t=e.touches[0];sx=t.clientX;sy=t.clientY;lp=setTimeout(()=>{fired=true;if(navigator.vibrate)try{navigator.vibrate(15)}catch(_){}goalModal(w.dataset.aid)},520)},{passive:true});
 document.addEventListener('touchmove',e=>{const t=e.touches[0];if(Math.abs(t.clientX-sx)>10||Math.abs(t.clientY-sy)>10)clearTimeout(lp)},{passive:true});
 ['touchend','touchcancel'].forEach(k=>document.addEventListener(k,()=>clearTimeout(lp),{passive:true}));
 /* 长按之后手指抬起会补一个 click，吞掉它，免得又开始做 */
 document.addEventListener('click',e=>{if(fired){fired=false;if(e.target.closest&&e.target.closest('.cardw[data-aid]')){e.stopPropagation();e.preventDefault()}}},true)}

/* ---------- 斩妖页模板 ---------- */
function monBtn(x,lock,inC){const t=x.boss?'首领':x.cls===2?'耗资源':x.cls===1?'轻松':'';
 return `<button class="mbtn ${x.boss?'boss':''} ${inC&&!S.dgRun&&S.act.id===x.id?'on':''}" data-fight="${x.id}" data-tipk="mon:${x.id}" ${lock?'disabled':''}>${sprite(x)}<span><b>${x.n}</b>${t?`<em class="mc${x.boss?3:x.cls}">${t}</em>`:''}<small>已斩 ${fmt(S.kills[x.id]||0)}</small></span></button>`}
function vCombat(){
const inC=S.act&&S.act.sk==='combat',m=inC?curMon():null,cm=C.mon;
const cur=inC&&!S.dgRun?MAPS.findIndex(mp=>[...mp.mons,mp.boss].includes(S.act.id)):-1;
const sel=S.cmap!=null&&S.cmap>=0&&MAPS[S.cmap]&&MAPS[S.cmap].req<=S.bt?S.cmap:cur>=0?cur:Math.max(0,MAPS.reduce((a,mp,i)=>mp.req<=S.bt?i:a,0));
const mp=MAPS[sel],lock=S.bt<mp.req,ok=bossOk(mp),cs=cSec||'fight';
const T=[['fight','战况'],['cfg','招式配置'],['data','属性统计']];
const maps=MAPS.map((x,i)=>x.req<=S.bt?`<option value="${i}" ${i===sel?'selected':''}>${x.n}${i===cur?' · 斩妖中':''}</option>`:'').join('');
const bossN=Math.min(mapKills(mp),BOSSN);
return `<div class="cbar"><label class="cmap">地点 <select id="cmapSel">${maps}</select></label><span class="tool cmd">${mp.d}</span></div>
<div class="mbtns">${mp.mons.map(id=>monBtn(MONM[id],lock,inC)).join('')}${monBtn(MONM[mp.boss],lock||!ok,inC)}${ok?'':`<span class="tool bn">首领：斩此地妖兽 ${bossN}/${BOSSN} 只后现身</span>`}</div>
<div class="ctabs">${T.map(([k,n])=>`<button class="${cs===k?'on':''}" data-cs="${k}">${n}</button>`).join('')}</div>
${cs==='fight'?`<div class="c3">${meCol()}${foeCol(m,cm,inC)}${lootCol(cm)}</div>${skillBar()}${dropsRow(mp)}${inC?'<div class="ctrl"><button class="btn pri" data-stop="1">撤离</button></div>':''}`:cs==='cfg'?battleCfg():statsPanel()+dpsPanel()}`}
function meCol(){const f=S.food,mf=S.mpFood;const w=eqG('weapon'),a=eqG('armor');
return `<div class="fig me"><h3>你</h3><p class="tool">${realmName()} · 战力 ${power()}</p>
<div class="row"><span>气血</span><span id="phpt">${Math.ceil(S.hp)} / ${maxHp()}</span></div>${bar(S.hp/maxHp()*100,'php','hp')}
<div class="row"><span>灵力</span><span id="pmpt">${Math.floor(S.mp)} / ${maxMp()}</span></div>${bar(S.mp/maxMp()*100,'pmp','mp')}
<div class="row"><span>战意</span><span id="pzyt">${Math.floor(C.zy||0)} / ${zyMax()}</span></div>${bar((C.zy||0)/zyMax()*100,'pzy','zy')}
<div class="row"><span id="pbsn">${(BSM[C.bsCur]||BSM[curBsId()]).n}</span><span id="pbst"></span></div>${bar(0,'pt','tm')}
<div class="pst" id="pst"></div>
<div class="kv"><span>每秒输出</span><b id="dpsNow">${dpsLine(C.fd||{},C.ft)}</b></div>
<div class="kv"><span>减伤</span><b>${pct(redT())}</b><span>闪避</span><b>${pct(B.dodge||0)}</b></div>
<div class="kv"><span>兵器</span><b>${w?gName(w):'徒手'}</b><span>法衣</span><b>${a?gName(a):'粗布道袍'}</b></div>
<div class="kv bag"><span>带着</span>${f&&has(f)?`<span class="tii" data-tipk="item:${f}">${icon(ITEMS[f].ic,ITEMS[f].c)}${ITEMS[f].n} ${fmt(S.bank[f])}</span>`:'<span class="tool">未带疗伤丹</span>'}${mf&&has(mf)?`<span class="tii" data-tipk="item:${mf}">${icon(ITEMS[mf].ic,ITEMS[mf].c)}${ITEMS[mf].n} ${fmt(S.bank[mf])}</span>`:''}${fuDefs().map(k=>S.bank[k]?`<span class="tii" data-tipk="item:${k}">${icon(ITEMS[k].ic,ITEMS[k].c)}${ITEMS[k].n} ${fmt(S.bank[k])}</span>`:'').join('')}</div></div>`}
function foeCol(m,cm,inC){
return `<div class="fig foe">${cm?`<div class="top"><span class="spr">${sprite(cm)}</span><div><h3>${cm.n}</h3><p class="tool">${elDot(cm.el)}属${clsTag(cm)}</p></div></div>${monStats(cm)}
<div class="row"><span>气血</span><span id="mhpt"></span></div>${bar(C.mhp/cm.hp*100,'mhp','hp')}
<div class="row"><span>出手</span><span>间隔 ${cm.spd} 秒</span></div>${bar(0,'mt','tm')}
<div class="pst" id="mst"></div>
${BOSSM[cm.id]&&BOSSM[cm.id].cn?`<div id="mcw" class="mcw" hidden><div class="row"><span id="mcn"></span><span id="mcs"></span></div>${bar(0,'mcb','cast')}</div>`:''}
<p class="tool">${monInfo(cm)}</p>${(()=>{const t=mstat(cm.id);return t?`<p class="tool">最近实测：约 ${t.sec.toFixed(1)} 秒一只${cm.cls===2?`，每小时耗丹约 ${Math.round(t.ph)} 颗`:''}</p>`:''})()}`
 :m?`<p class="empty">${m.n}正在逼近……</p>`:inC?'<p class="empty">……</p>':'<p class="empty">选一个对手开打。</p>'}</div>`}
function lootCol(cm){const L0=S.loot,it=L0&&L0.it?Object.entries(L0.it):[];
 const t=cm&&MSTAT[cm.id]&&MSTAT[cm.id].length>=5?mstat(cm.id):null;const ph=t&&!cm.boss?(()=>{const n=3600/t.sec,g=(cm.gold[0]+cm.gold[1])/2*n;return `按最近实测，一小时约 ${fmt(Math.round(n))} 只，灵石约 ${fmt(Math.round(g))}，经验约 ${fmt(Math.round(cm.xp*n))}`})():(cm&&!cm.boss?'一小时估算：暂无数据':'');
 return `<div class="fig loot3"><h3>战利品</h3><p class="tool">斩杀 ${L0?L0.n:0} · 灵石 ${fmt(L0?L0.g:0)}<br>掉落已自动入袋</p><div class="lg">${it.length?it.map(([id,n])=>`<span class="cell" data-tipk="item:${id}">${icon(ITEMS[id].ic,ITEMS[id].c)}<b>${fmt(n)}</b></span>`).join(''):'<span class="tool">还没有掉落物</span>'}</div>${ph?`<p class="tool">${ph}</p>`:''}</div>`}
function skillBar(){const n=spellSlots();
 return `<div class="skb"><b>招式</b><button class="btn sm skcfg" data-cs="cfg">招式配置 ›</button><div class="cdr">${Array.from({length:n},(_,i)=>{const id=S.spells[i],x=id&&SPLM[id];return x&&S.spl.includes(id)?`<button class="cdi" data-cdi="${i}" id="cdi${i}" data-tipk="mv:${id}" aria-label="${x.n}">${moveIcon(x)}<i class="cdm" id="cdm${i}"></i><b id="cds${i}"></b><em>${x.n}<small>${LAYERN[splLv(id)]}</small></em></button>`:`<span class="cdi emp"></span>`}).join('')}</div></div>`}
function dropsRow(mp){const ids=[...mp.mons,mp.boss],seen=new Set(),chips=[];ids.forEach(id=>{(MONM[id].drops||[]).forEach(d=>{if(seen.has(d[0]))return;seen.add(d[0]);chips.push(`<span class="cell" data-tipk="item:${d[0]}">${icon(ITEMS[d[0]].ic,ITEMS[d[0]].c)}<i>${ITEMS[d[0]].n}</i></span>`)})});
 return `<div class="cfg dr"><b>${mp.n}掉落一览</b><div class="lootl">${chips.join('')||'<span class="tool">暂无</span>'}</div></div>`}
VIEWS.combat=vCombat;
/* 秘境、妖王、宗门战、斗法都用同一套三栏 */
function combatPanel(m,cm){return `<div class="c3">${meCol()}${foeCol(m,cm,true)}${lootCol(cm)}</div>${skillBar()}`}
function lootBox(){return ''}
document.addEventListener('change',e=>{const s=e.target;if(s.id==='cmapSel'){S.cmap=+s.value;cTab='mon';force=true;dirty=true}});

/* ---------- 消息里的物品名带图标 ---------- */
const LOGRE=(()=>{const names=Object.values(ITEMS).map(i=>i.n).filter(n=>n&&n.length>=2);const uniq=[...new Set(names)].sort((a,b)=>b.length-a.length);return new RegExp(uniq.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g')})();
const LOGIC=(()=>{const m={};for(const k in ITEMS)if(!m[ITEMS[k].n])m[ITEMS[k].n]=k;return m})();
function logIc(html){return html.replace(/(<[^>]*>)|([^<]+)/g,(s,tag,txt)=>tag?tag:txt.replace(LOGRE,n=>{const k=LOGIC[n],I=k&&ITEMS[k];return I?`<span class="lgi" data-tipk="item:${k}">${icon(I.ic,I.c)}${n}</span>`:n}))}

/* ===================== 规格 13：队列（v0.97.0） ===================== */
/* 设目标：下拉选三种目标（做 N 次、练到 N 级、凑够 N 个某物），另保留「不限」和旧的「用到剩几个」 */
function goalModal(id,f){
 const a=f?null:ALLACT[id],m=f?MONM[id]:null;if(!a&&!m)return;
 const nm=f?m.n:actName(a),ins=a&&a.in?Object.keys(a.in):[];
 const outs=f?[...new Set((m.drops||[]).map(d=>d[0]))]:(a.out?Object.keys(a.out):[]);
 const ty=f?[['kill',m.boss?'斩 N 次':'斩 N 只']]:[['n','做 N 次'],['lv','练到 N 级']];
 if(outs.length)ty.push(['have','凑够 N 个某物']);
 if(ins.length&&!f)ty.push(['item','用到剩 N 个']);
 ty.unshift(['none','不限，一直做']);
 const why=f?fightWhy(id):'';
 modal(`<h3>${nm}</h3>${why?`<p class="tool bad">${why}</p>`:''}<p class="tool">选一个目标，可以马上开始，也可以排进队列。</p>
<div class="gm"><label>目标 <select id="gtype" data-ui="">${ty.map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select></label>
<label class="gr" data-g="n" hidden>做 <input id="gv_n" type="number" min="1" value="50" style="width:72px"> 次</label>
<label class="gr" data-g="kill" hidden>斩 <input id="gv_k" type="number" min="1" value="${f&&m.boss?3:50}" style="width:72px"> ${f&&m.boss?'次':'只'}</label>
${f?'':`<label class="gr" data-g="lv" hidden>练到 <input id="gv_lv" type="number" min="1" max="99" value="${Math.min(lvCap(a.sk),L(a.sk)+5)}" style="width:60px"> 级（当前 ${L(a.sk)}，上限 ${lvCap(a.sk)}）</label>`}
<label class="gr" data-g="have" hidden>凑够 <input id="gv_hv" type="number" min="1" value="100" style="width:72px"> 个 <select id="gv_hi" data-ui="">${outs.map(i=>`<option value="${i}">${ITEMS[i].n}（现有 ${fmt(S.bank[i]||0)}）</option>`).join('')}</select></label>
<label class="gr" data-g="item" hidden><select id="gv_it" data-ui="">${ins.map(i=>`<option value="${i}">${ITEMS[i].n}</option>`).join('')}</select> 剩 <input id="gv_iv" type="number" min="0" value="0" style="width:60px"> 个就停</label></div>
<div class="acts"><button class="btn pri" data-qgs="${id}" data-f="${f?1:0}">马上开始</button><button class="btn" data-qgq="${id}" data-f="${f?1:0}">加入队列${qSlots()>=QMAX?'（已满）':''}</button></div>
<p class="tool">队列最多 ${QMAX} 项（含正在做的），多的进「待排」。</p>`,null,'','关闭');
 gtShow()}
function gtShow(){const t=$('#gtype');if(!t)return;document.querySelectorAll('#mbody .gr').forEach(e=>{e.hidden=e.dataset.g!==t.value})}
document.addEventListener('change',e=>{if(e.target.id==='gtype')gtShow()});
function readGoal(){const t=($('#gtype')||{}).value||'none';
 if(t==='n')return {type:'n',v:Math.max(1,+$('#gv_n').value||1)};if(t==='kill')return {type:'kill',v:Math.max(1,+$('#gv_k').value||1)};
 if(t==='lv')return {type:'lv',v:clamp(+$('#gv_lv').value||1,1,99)};if(t==='have')return {type:'have',item:$('#gv_hi').value,v:Math.max(1,+$('#gv_hv').value||1)};
 if(t==='item')return {type:'item',item:$('#gv_it').value,v:Math.max(0,+$('#gv_iv').value||0)};return {type:'none'}}
function qSubmit(id,f,go){const g=readGoal();
 if(g.type==='have'&&(S.bank[g.item]||0)>=g.v){$('#modal').hidden=true;modal(`<h3>目标已经达成</h3><p>${ITEMS[g.item].n}现在已有 ${fmt(S.bank[g.item]||0)} 个，不用再凑了。</p>`);return}
 if(g.type==='item'&&(S.bank[g.item]||0)<=g.v){$('#modal').hidden=true;modal(`<h3>目标已经达成</h3><p>${ITEMS[g.item].n}现在只有 ${fmt(S.bank[g.item]||0)} 个，「剩 ${g.v} 个」一开始就满足了。</p>`);return}
 const nm=f?MONM[id].n:actName(ALLACT[id]);
 if(go){$('#modal').hidden=true;if(!startGoal(id,g,f))log(`「${nm}」现在开始不了：${f?fightWhy(id)||'打不了':canDo(ALLACT[id])||'做不了'}`,'warn');force=true;return}
 if(qAdd({id,g,...(f?{f:1}:{})})){$('#modal').hidden=true;log(`已加入队列：${nm}（${goalTxt(g)}）`,'')}else{$('#modal').hidden=true}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;const d=b.dataset;let hit=true;
 if(d.qgs)qSubmit(d.qgs,+d.f,true);else if(d.qgq)qSubmit(d.qgq,+d.f,false);
 else if(d.qrm!==undefined){S.queue.splice(+d.qrm,1);qFill()}
 else if(d.qup!==undefined){const i=+d.qup;if(i>0)[S.queue[i-1],S.queue[i]]=[S.queue[i],S.queue[i-1]]}
 else if(d.qdn!==undefined){const i=+d.qdn;if(i<S.queue.length-1)[S.queue[i+1],S.queue[i]]=[S.queue[i],S.queue[i+1]]}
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
function qItem(q,i,cur){const g=cur?S.goal:{id:q.id,f:q.f,...q.g};
 const a=g.f?null:ALLACT[g.id],m=g.f?MONM[g.id]:null;if(!a&&!m)return '';
 const [p,tx,eta]=goalProg(g,cur),ic=g.f?sysIcon('combat'):sysIcon(a.sk);
 return `<div class="qi2 ${cur?'on':''}"><div class="qh2"><span class="qic2">${ic}</span><b>${goalName(g)}</b><span class="qtg">${goalTxt(g)}</span>
${cur?`<button class="x" data-qskip="1" aria-label="结束这一项，转下一项" data-tip="结束这一项，转下一项">×</button>`:`<span class="qmv"><button data-qup="${i}" ${i===0?'disabled':''} aria-label="上移">▲</button><button data-qdn="${i}" ${i===S.queue.length-1?'disabled':''} aria-label="下移">▼</button></span><button class="x" data-qrm="${i}" aria-label="移出队列">×</button>`}</div>
${cur?`<div class="qp2"><span class="qb"><i style="width:${Math.round((p||0)*100)}%"></i></span><span class="tool">${tx}${isFinite(eta)?' · 约 '+tFmt(eta):''}</span></div>`:''}</div>`}
function queuePanel(){const cur=S.goal&&goalAlive(S.goal),n=qSlots();if(!cur&&!S.queue.length&&!(S.pend||[]).length)return '';
 const back=S.qBack&&(S.qBack.f?MONM[S.qBack.id]:ALLACT[S.qBack.id]),bn=back?(S.qBack.f?back.n:actName(back)):'';
 const qe=S.qEnd==='back'&&!back?'cult':S.qEnd;
 return `<div class="qp2w"><div class="qph2">${icon('slip','#7fd0b8')}<b>队列</b><span class="tool ${performance.now()-(window.QFL||-9e9)<1600?'qfl':''}">${n} / ${QMAX}</span>${S.queue.length||(S.pend||[]).length?'<button class="btn sm" data-qclr="1">清空</button>':''}</div>
${cur?qItem(null,0,true):''}${S.queue.map((q,i)=>qItem(q,i,false)).join('')}
${(S.pend||[]).length?`<details class="qpend"><summary>待排 ${S.pend.length} 项（前面的做完自动补进来）</summary>${S.pend.map((q,i)=>{const a=q.f?MONM[q.id]:ALLACT[q.id];return a?`<div class="qpi"><span>${goalName(q)}</span><span class="tool">${goalTxt(q.g)}</span><button class="x" data-qpdel="${i}" aria-label="移出待排">×</button></div>`:''}).join('')}</details>`:''}
<div class="qft2"><label>做完后 <select id="qEnd"><option value="stop" ${qe==='stop'?'selected':''}>停下静候</option><option value="cult" ${qe==='cult'?'selected':''}>回去打坐</option>${back?`<option value="back" ${qe==='back'?'selected':''}>回到原来的事（${bn}）</option>`:''}</select></label></div></div>`}
