/* ===================== 界面 ===================== */
const $=s=>document.querySelector(s);
let sel=null,mOk=null,mCancel=null;
function modal(html,ok,okL='确定',noL='取消',onNo){$('#mbody').innerHTML=html;mOk=ok||null;mCancel=onNo||null;const own=/class="(acts|sll2|eql)/.test(html),flow=/data-(palm|bodytest|bodyroll|rebody|reroll)=/.test(html);$('#mbtn').innerHTML=ok?`<button class="btn" data-x="mno">${noL}</button><button class="btn pri" data-x="mok">${okL}</button>`:own?'':'<button class="btn pri" data-x="mclose">好</button>';$('#mx').hidden=!!ok||!own||flow;$('#modal').hidden=false}
const bar=(p,id,cls='')=>`<span class="bar ${cls}"><i ${id?`id="${id}"`:''} style="width:${clamp(p,0,100)}%"></i></span>`;
const itn=(id,n)=>`${icon(ITEMS[id].ic,ITEMS[id].c)} ${ITEMS[id].n}${n?' ×'+fmt(n):''}`;
const NAV=[['#','修行'],['cult'],['ti'],['fa'],['shen'],['#','历练'],['combat','斩妖','cross'],['dg','秘境','portal'],['yw','妖王','cross'],['#','采集'],['herb'],['wood'],['mine'],['farm'],['#','百艺'],['alch'],['forge'],['fu'],['zhen'],['kui'],['yushou'],['#','宗门'],['sect','宗门','flag'],['dong','洞府','house'],['#','道途'],['gf','功法','book'],['zs','招式','sword'],['dao','道果','fruit'],['life','轮回','wheel'],['#','行囊'],['bank','储物袋','bag'],['gear','法宝囊','gear'],['shop','坊市','coin'],
['!','工具'],['ledger','账簿','hetu'],['ach','成就','seal'],['codex','见闻录','codex'],['opt','玉简','slip'],...(TESTMODE?[['test','测试','gear']]:[])];

/* ---------- 技艺页 ---------- */
const BTPILL=['zhuji','jinyuan','ningying','huashen'];let CONS=null;
function consOf(id){if(!CONS){CONS={};for(const k in ACT)ACT[k].forEach(a=>Object.keys(a.in||{}).forEach(i=>{(CONS[i]=CONS[i]||[]).push(a)}))}return CONS[id]||[]}
function itemFx(o){const it=ITEMS[o],r=[];if(it.heal)r.push(`回复气血 ${it.heal}`);if(it.mp)r.push(`战斗中回复灵力 ${it.mp}`);if(it.pw)r.push(`${it.fk==='atk'?'伤害':'护盾'} ${it.pw}`);if(it.zb)r.push(fxText(it.zb));if(BTPILL.includes(o))r.push('渡劫时自动服用，雷伤 -15%');
if(!r.length){const c=consOf(o),eat=c.find(a=>['cult','ti','fa','shen'].includes(a.sk));if(eat)r.push(`${SK[eat.sk].n}「${eat.n||it.n}」中服用`);else if(it.d)r.push(it.d);else if(c.length)r.push(`材料 · 用于 ${c.length} 个方子`)}return r.join(' · ')}
function actFx(a,o){if(a.gear){const G=GEAR[a.gear];return `${GSLOTN[G.slot]} · ${gStatTxt({b:a.gear,q:0,af:[]})}${G.fx?` · <b class="arch">特效</b> ${fxText(G.fx)}`:''}${RWUSE[a.gear]?` · <span class="rwtag">合剑材料 · ${GEAR[RWUSE[a.gear].gear].n}</span>`:''}${GEAR[a.gear].rw===2?' · 万剑归宗：每 2 秒，得到过的每种飞剑化作剑影追击（随境界解封）；人道之力：按见闻录人界总收集加伤害，最多 +30%':''}`}if(a.tool)return `${SK[a.tool.sk].n}速度 +${a.tool.t*10}%`;if(o&&a.sk!=='cult'&&!['herb','wood','mine'].includes(a.sk))return itemFx(o);return ''}
function catOf(a){const k=a.sk,o=a.out&&Object.keys(a.out)[0],it=o&&ITEMS[o],ins=Object.keys(a.in||{});if(a.zbao)return '至宝';if(a.stg)return '关隘';
if(['cult','ti','fa','shen'].includes(k)){if(!ins.length)return '徒手';if(ins.some(i=>/^yy\d/.test(i)))return '妖元丹';if(ins.some(i=>/^yd\d/.test(i)))return '妖丹';if(ins.some(i=>ACT.alch.some(x=>x.out&&x.out[i])))return '服丹';return '天材地宝'}
if(['herb','wood','mine'].includes(k))return '';
if(k==='alch'){if(!it)return '其他';if(it.heal)return '疗伤';if(it.mp)return '回灵';if(BTPILL.includes(o))return '破境';if(/^yy\d/.test(o))return '妖元丹';const c=consOf(o).find(x=>['cult','ti','fa','shen'].includes(x.sk));return c?{cult:'修炼',ti:'炼体',fa:'炼法',shen:'神识'}[c.sk]:'杂丹'}
if(k==='forge'){if(a.tool)return '法器';if(a.gear){const sl=GEAR[a.gear].slot;return sl==='weapon'?'兵器':['neck','ring','off'].includes(sl)?'饰物':'护具'}return '熔炼'}
if(k==='fu'){if(!it)return '其他';if(it.fk==='atk')return '攻伐';if(it.fk==='def')return '护身';if(!it.use&&consOf(o).some(x=>x.sk==='fu'))return '材料';return '辅助'}
if(k==='zhen'){if(!it||!it.zl)return consOf(o).some(x=>x.sk==='zhen')?'材料':'破阵护法';return it.zl==='war'?'杀阵':'生息阵'}
return ''}
let actF={};
function actList(k,acts){const cats=[];acts.forEach(a=>{const c=catOf(a);if(c&&!cats.includes(c))cats.push(c)});if(cats.length<2)return `<div class="grid">${acts.map(actCard).join('')}</div>`;
const f=cats.includes(actF[k])?actF[k]:'all',cnt=c=>{const l=acts.filter(a=>catOf(a)===c);return `${l.filter(a=>L(a.sk)>=a.lv).length}/${l.length}`};
let h=`<div class="catbar"><button class="zchip ${f==='all'?'on':''}" data-actf="${k}:all">全部</button>${cats.map(c=>`<button class="zchip ${f===c?'on':''}" data-actf="${k}:${c}">${c} <small>${cnt(c)}</small></button>`).join('')}</div>`;
for(const c of cats){if(f!=='all'&&f!==c)continue;h+=`${f==='all'?`<h4 class="cath">${c}</h4>`:''}<div class="grid">${acts.filter(a=>catOf(a)===c).map(actCard).join('')}</div>`}return h}
function RWSRC(b){const a=ACT.forge.find(x=>x.gear===b);if(a)return `炼器 ${a.lv} 级`;const G=GEAR[b];if(G.from)return `斩${MONM[G.from].n}`;if(G.sect)return `${SECTM[G.sect].n}宝库/拍卖`;return '未有'}
function actCard(a){
if(a.pu&&!has(a.pu)){const P=ITEMS[a.pu];return `<div class="fig pulock"><h3>${icon('slip',P.c)} ${actName(a)} <span class="rwtag">未得器谱</span></h3><p class="tool">需要「${P.n}」。${P.d.split('来源：')[1]?'来源：'+P.d.split('来源：')[1]:''}</p><p class="tool">合铸：${a.gin.map(b=>GEAR[b].n).join('、')}</p></div>`}
const k=a.sk,why=canDo(a),on=S.act&&S.act.id===a.id,o=a.out&&Object.keys(a.out)[0];
const it=a.tool?{n:TOOLN[a.tool.sk][a.tool.t],ic:TOOLIC[a.tool.sk],c:TOOLC[a.tool.t]}:a.gear?{n:GEAR[a.gear].n,ic:GEAR[a.gear].slot==='weapon'?'sword':'robe',c:GEAR[a.gear].c}:a.pup?{n:a.pup.kind==='avatar'?'身外化身':(a.pup.corpse?'炼尸傀':PUPN[a.pup.tier]+(a.pup.kind==='war'?'·战傀':'·劳作')),ic:'puppet',c:['#b9874a','#b9874a','#5c6470','#a8e4ff','#ffd76a','#f2b632'][a.pup.tier]}:o?ITEMS[o]:{n:a.n,ic:SK[k].ic,c:SK[k].c};
const ins=a.in?`<span class="ins"><small class="insh">消耗 · 可做 ${fmt(Math.min(...Object.entries(a.in).map(([i,n])=>Math.floor((S.bank[i]||0)/n))))} 次</small>${(a.gin||[]).map(b=>{const n=S.gear.filter(g=>g.b===b&&gearFree(g)).length;return `<span class="${n?'':'no'}">${gArtIc(b)} ${GEAR[b].n}<em>${n?'闲置 '+n:RWSRC(b)}</em></span>`}).join('')}${Object.entries(a.in).map(([i,n])=>`<span class="${has(i,n)?'':'no'}">${icon(ITEMS[i].ic,ITEMS[i].c)} ${ITEMS[i].n} ×${n}<em>已有 ${fmt(S.bank[i]||0)}</em></span>`).join('')}</span>`:'';
const ex='',fxl=actFx(a,o);const owned=a.gear?(()=>{const n=S.gear.filter(g=>g.b===a.gear).length;return n?'已有 '+n+' 件':null})():a.tool?((S.tools[a.tool.sk]||0)>=a.tool.t?'已有':null):o&&ITEMS[o]?'已有 '+fmt(S.bank[o]||0):null;

const unit=k==='cult'?'修为':'经验';
const btn=`<button class="card ${on?'on':''}" data-start="${a.id}" ${why&&!on?'disabled':''}>
<span class="big">${icon(it.ic,it.c)}</span><b>${it.n}${owned!==null?`<i class="own" title="已有">${owned}</i>`:''}</b>${a.d?`<span class="meta">${a.d}</span>`:''}
${fxl?`<span class="afx">${fxl}</span>`:''}${why?`<span class="req">${why}</span>`:''}<span class="meta">${dur(a)>=100?tFmt(dur(a)):dur(a).toFixed(2)+' 秒'} · <span class="xpt" title="${xpBreak(a)}">${Math.round(xpGain(a))} ${unit}</span>${ex}</span>
${ins}${a.tool||a.pup?'':`<span class="mast">熟稔 ${mlv(a.id)}/30 · ${fmt(S.mast[a.id]||0)} 次</span>`}
${bar(on?S.prog/dur(a)*100:0,on?'ap':'')}
<span class="cta">${why&&!on?(/缺少|不足/.test(why)?'条件不足':'未解锁'):on?(S.goal&&S.goal.id===a.id?`进行中 · 目标：${goalTxt(S.goal)}（${S.goal.done||0} 次）`:'进行中 · 点击停止'):'开始'}</span></button>`;
return why&&!/缺少|不足/.test(why)?btn:`<div class="cardw">${btn}<button class="qbtn" data-goal="${a.id}" aria-label="设目标或加入队列" title="设目标 / 加入队列"><svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 7v4l3 2M8 2h4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></button></div>`}
const atCap=k=>k==='cult'?S.xp.cult>=cultCap():L(k)>=lvCap(k)&&(lvCap(k)>=99||S.xp[k]>=XPT[lvCap(k)]-1);
function stgHead(k){const G=STG[k],c=(S.stg||{})[k]||0,nx=G[c],ti=k==='ti';
const top=ti?`<h3>${c?G[c-1].n:'凡体'}</h3><span>${stv('hp','气血 +'+(L('ti')*8+c*30))} · ${stv('red','减伤 '+pct(redT()))} · ${stv('zy','战意上限 '+zyMax())}</span>`:`<h3>${c?G[c-1].n:'凡识'}</h3><span>${stv('shen',`神识占用 ${shenUsed()} / ${shenCap()}`)}</span></div><div class="row"><span>${stv('crit','暴击 +'+pct(L('shen')*.001))} · ${stv('dodge','躲闪 +'+pct(L('shen')*.001))} · 炸炉 -${pct(L('shen')*.004)} · 战傀、战阵、本命法宝占用 · 20 级、50 级悟出神魂法术</span>`;
return `<div class="rlm cmp"><div class="row">${top}</div><div class="steps">${(ti?['凡体']:['凡识']).concat(G.map(g=>g.n)).map((n,j)=>`<span class="${j<c?'d':j===c?'c':''}" title="${j?fxText(G[j-1].b):''}">${n}</span>`).join('')}</div><p class="tool" style="margin-top:6px">${nx?`下一关「${nx.n}」：${SK[k].n} ${nx.lv} 级${L(k)>=nx.lv?' ✓':`（现 ${L(k)}）`}，${Object.entries(nx.in).map(([i,n])=>`${ITEMS[i].n} ${fmt(Math.min(S.bank[i]||0,n))}/${n}`).join('、')}${nx.bt?`，须渡过${REALMS[nx.bt].n}劫`:''}；破关得 ${fxText(nx.b)}${k==='shen'&&c===5?'，身外化身上限 +1':''}${ti?`，${nx.n}起气血 +30、战意上限 +20、寿元 +15`:''}。在下方「关隘」里破关`:'六关已破'}${c?`<br>已得：${fxText(sumB(G.slice(0,c)))}${k==='shen'&&c>=6?'，身外化身上限 +1':''}`:''}</p></div>`}
const sumB=L=>{const o={};L.forEach(g=>{for(const k in g.b)o[k]=(o[k]||0)+g.b[k]});return o};
function zbLine(k){const z=ZBAO.find(z=>z.isk===k);if(!z)return '';
if(has(z.id))return `<p class="zbl on">${icon(ITEMS[z.id].ic,z.c)}<span><b>至宝 · ${z.n}</b>（已炼成）<br><span class="tool">${fxText(z.b)}</span></span></p>`;
if(has(z.pu))return `<p class="zbl">${icon(ITEMS[z.id].ic,z.c)}<span><b>至宝 · ${z.n}</b>（已得图谱）<br><span class="tool">去${SK[z.sk].n}（${z.lv} 级）炼制${L(z.sk)<z.lv?`，当前 ${L(z.sk)} 级`:''}</span></span></p>`;
if(L(k)<60)return '';const n=S.st.acts[k]||0;return `<p class="zbl dim">${icon('slip','#777')}<span><b>至宝 · ？？？</b><br><span class="tool">${SK[k].n}达 75 级${L(k)>=75?' ✓':`（${L(k)}）`}，累计 ${fmt(Math.min(n,z.need))}/${fmt(z.need)} 次${n>=z.need?' ✓':''}后，或有所悟</span></span></p>`}
function skillHead(k){const lv=L(k),T=xpT(k),xp=S.xp[k],cur=T[lv-1]||0,nx=T[lv],p=lv>=99?100:(xp-cur)/(nx-cur)*100;
const ex=[];if(TOOLN[k])ex.push(`工具：${TOOLN[k][S.tools[k]]}（+${S.tools[k]*10}%）`);
const xm=xpMul(k);if(xm!==1)ex.push(stv('xp:'+k,`经验 ×${xm.toFixed(2)}`));if(B['spd_'+k]||B.spd_all)ex.push(stv('spd:'+k,`速度 +${pct((B['spd_'+k]||0)+(B.spd_all||0))}`));if(B['dbl_'+k])ex.push(stv('dbl:'+k,`双倍 ${pct(B['dbl_'+k])}`));
const pp=poolPct(k);
return `<div class="sh"><span class="big">${icon(SK[k].ic,SK[k].c)}</span><div><h2>${SK[k].n}</h2><p>等级 ${lv} / ${lvCap(k)} · ${fmt(xp)} ${k==='cult'?'修为':'经验'}${atCap(k)?(S.bt<4?` · 已达${REALMS[S.bt].n}上限，突破${REALMS[S.bt+1].n}后可至 ${k==='cult'?REALMS[S.bt+1].cap:LVCAP[S.bt+1]}`:' · 已满级'):lv>=lvCap(k)?(()=>{const cx=k==='cult'?cultCap():XPT[lvCap(k)]-1,rem=Math.max(0,cx-xp),ca=S.act&&ALLACT[S.act.id]&&ALLACT[S.act.id].sk===k?ALLACT[S.act.id]:null;return ` · 距${k==='cult'?'大圆满':'本境上限'}还差 ${fmt(rem)}${ca?`，约 ${tFmt(rem/Math.max(1,xpGain(ca))*dur(ca))}`:''}`})():lv<99?` / 下一级 ${fmt(nx)}`:''}</p><span class="lvb" data-tipk="lvl:${k}">${atCap(k)?(lv>=99?'':bar(100,'','pool')):bar(p)}</span>
<p style="margin-top:4px">灵感 ${pct(pp)}<span class="tool">${(()=>{const T=[[.1,'经验 +5%'],[.25,'速度 +5%'],[.5,'双倍 +5%'],[.95,'经验与速度再提升']].find(t=>pp<t[0]);return T?` · 下一档 ${pct(T[0])}：${T[1]}`:' · 已满'})()}</span></p>${bar(pp*100,'','pool')}${zbLine(k)}</div></div>${ex.length?`<p class="tool">${ex.join(' · ')}</p>`:''}`}
/* 劫档品阶：每次突破渡过的那一档 */
/* 一枚印记：未渡=虚线空圈，第一档=灰白细环，第二档=青色实心，第三档=金色带光晕 */
function jieMark(t){const c='cx="20" cy="20"';return `<svg class="jmk j${t==null?'n':t}" viewBox="0 0 40 40" aria-hidden="true">${t==null?`<circle ${c} r="11" fill="none" stroke="#8fb0a8" stroke-width="1.4" stroke-dasharray="3 3.4" opacity=".7"/>`
:t===0?`<circle ${c} r="11" fill="none" stroke="#d5dee0" stroke-width="1.6"/>`
:t===1?`<circle ${c} r="11.5" fill="#35c3cf"/><circle ${c} r="8" fill="none" stroke="#c9fbff" stroke-width="1.2" opacity=".75"/>`
:`<circle ${c} r="19" fill="#ffc83a" opacity=".16"/><circle ${c} r="15.5" fill="#ffc83a" opacity=".3"/><circle ${c} r="11.5" fill="#f7bd2c"/><circle ${c} r="8" fill="none" stroke="#fff6cf" stroke-width="1.4"/><circle ${c} r="3" fill="#fff6cf"/>`}</svg>`}
const JIEB=['筑基','金丹','元婴','化神','圆满'];
/* 五枚印记一排；tip=false 用在悬停浮层里 */
function jieMarks(tip=true){const cur=jieCur();return `<div class="jmr">${JIEB.map((n,i)=>{const t=jieT(i);return `<span class="jm${i===cur?' cur':''}${t==null?' no':' t'+t}"${tip?` data-tipk="jie:${i}"`:''}>${jieMark(t)}<small>${t==null?n:JIE[i].names[t]}</small></span>`}).join('')}</div>`}
function gradeRow(){
const yy=S.pups.find(p=>p.kind==='yy');
const yyh=yy?`<div class="row"><span data-tipk="pup:${yy.u}">元婴分身（效率 ${pct(pupEff(yy))}）</span><span class="tool">${(()=>{const r=pupDoing(yy);return r?r[1]:''})()} · 在右栏「同时在做」差遣</span></div>`:'';
const law=S.bt>=2?(S.law?`<div class="row"><span>${S.bt<3?'大道雏形':S.bt<4?'大道':'法则'} · ${lawIcon(S.law,26)}<b style="color:${LAWM[S.law].c}">${LAWM[S.law].n}</b> ${lawPts()}/5 层${S.bt<3?' · 元婴前可改道':''}</span><button class="rootb" data-lawinfo="1">详情 ›</button></div>`:`<div class="row"><button class="btn gold sm" data-lawinfo="1">参悟大道雏形 ›</button>${S.bt>=4&&atCap('cult')?'':'<span class="tool">金丹已成，可以选一条大道了</span>'}</div>`):'';
return jieMarks()+yyh+law}
function helperPanel(k){const hs=S.pups.filter(p=>['dz','labor'].includes(p.kind));
const tip=S.bt<1?'筑基后可在宗门差遣弟子代劳；元婴后可造劳作傀儡。':(dzCap()?'':'宗门内门弟子以上可差遣弟子代劳。');
const self=ACT[k].filter(a=>a.self).map(a=>a.lv);
return `<div class="rlm cmp"><div class="row"><b>差遣</b><span class="tool">${tip}${self.length?` ${self[0]} 级以上的材料须亲自出手，以神识感应。`:''}</span></div>${hs.map(p=>{const jobs=pupJobs(p).filter(a=>a.sk===k);const cur=p.job&&ALLACT[p.job];return `<div class="row"><span>${pupName(p)}<span class="tool">（${stv('pe:'+p.u,'效率 '+pct(pupEff(p)))}${cur&&cur.sk!==k?` · 正在${SK[cur.sk].n}`:''}）</span></span><span class="tool">${cur?actName(cur):'闲置'}</span></div>`}).join('')||''}${hs.length?'<p class="tool">差遣在右栏「同时在做」。</p>':''}</div>`}
const TOPS={herb:()=>helperPanel('herb'),wood:()=>helperPanel('wood'),mine:()=>helperPanel('mine'),
cult:()=>{const cs=checks(),ok=cs.filter(c=>c.ok).length,all=cs.length&&ok===cs.length;
return `<div class="rlm cmp"><div class="row"><h3${S.ni?` data-tip="逆命：${S.ni}。${S.ni==='身无长物'?'灵石归零，不带前世遗泽与传承':'五灵根，根骨只通一门'}；渡过化神圆满劫时道心与成就各发一次"`:''}>${realmName()}${S.ni?' <small class="tj">逆命</small>':''}</h3>${S.daohao?`<span class="dhn">「${esc(S.daohao)}」</span>`:''}<span>${stv('rm','伤害 ×'+rm().toFixed(1))} · ${stv('hp','气血 '+maxHp())} · ${stv('mp','灵力 '+maxMp())} · ${stv('power','战力 '+power())} · ${stv('life','寿元 '+fmt(lifespan()))}</span></div>
<div class="row"><div class="steps">${REALMS.map((r,i)=>`<span class="${i<S.bt?'d':i===S.bt?'c':''}">${r.n}</span>`).join('')}</div>
${!cs.length?'<span>圆满劫已渡，可去轮回页轮回转世</span>':all?`<button class="btn gold sm" data-bt="pre">渡${TRIB[S.bt].n}${S.bt<4?' · '+REALMS[S.bt+1].n:''} ›</button>`:`<span class="tool">修为圆满后可渡${TRIB[S.bt].n}</span>`}</div>
${gradeRow()}<div class="row">${(S.tested&1)||S.bt>0||S.time>=3600?`<button class="rootb" data-rootinfo="1">灵根 ${rootHtml()} ${rootName()} ›</button>`:''}</div></div>`},
ti:()=>stgHead('ti')+growGuHtml(),
fa:()=>{const i=faIdx(),nx=FABODY[i+1];return `<div class="rlm cmp"><div class="row"><h3>${FABODY[i].n}</h3><span>${stv('mp','灵力上限 '+maxMp())} · ${stv('spell','法术威力 '+SX.spell().v)}${FABODY.slice(1,i+1).filter(b=>b.d).map(b=>' · '+b.d).join('')}${nx?` · 炼法 ${nx.lv} 级成${nx.n}`:''}</span></div><div class="steps">${FABODY.map((b,j)=>`<span class="${j<i?'d':j===i?'c':''}">${b.n}</span>`).join('')}</div></div>`},
shen:()=>stgHead('shen'),
zhen:()=>zhenPanel(),kui:()=>S.bt<3?'<div class="rlm cmp"><div><h3>尚未解锁</h3><p>元婴境界后方可修习傀儡术。部件（傀儡躯干、关节）在炼器里打造。</p></div></div>':'',
forge:()=>`<p class="tool">每件法宝的属性和特效都是固定的，品质只影响数值大小。同名法宝可以融进另一件里升品。器室和《天工开物》能提高出炉品质。</p>`,
alch:()=>`<ul class="tl tool"><li>等级低时可能炸炉${L('shen')>=3?`；神识 ${L('shen')} 级让炸炉率 -${pct(L('shen')*.004)}`:''}</li><li>炸炉与成丹都会产出药渣（灵田肥料）</li></ul>`};
const fxChips=o=>{const t=fxText(o);return t?`<span class="fxc">${t.split('，').map(x=>`<span>${x}</span>`).join('')}</span>`:'<span class="tool">无</span>'};
const KWS=k=>Object.keys(k||{}).map(x=>KWN[x]).join('、');
const splDmg=x=>{const lv=splLv(x.id),k=(1+lv*.15)*(lv>=9?1.3:1)*rmP(x.k!=='wu',x.k==='wu'?menOf(x):x.el);return Math.round(x.k==='wu'?(spBase(x)+(x.wq?wAtk()*2:fistAtk()*(armed()?1:2)+(armed()?0:wAtk()*2)))*(!x.wq&&!armed()?1.25:1)*(1+L('ti')*.03)*k*wuP()*guMul(x):spBase(x)*(1+L('fa')*.03)*k*(1+(B.spell||0)+gSum('sp')+(x.soul?(B.soul||0):0))*(x.id==='wuxingmie'?wxmMul():1)*(S.spells.includes(x.id)?spReso(x):1))};
function shtSlotsHtml(){const n=spellSlots(),own=S.spl.map(id=>SPLM[id]).filter(x=>x&&!x.gone);
return Array.from({length:n},(_,i)=>`<label>招式 ${i+1} <select data-spslot="${i}"><option value="">空</option>${own.map(x=>`<option value="${x.id}" ${S.spells[i]===x.id?'selected':''}>${x.n}（${x.k==='wu'?'武技':x.el}）</option>`).join('')}</select></label>`).join('')}
function vZs(){const n=spellSlots();
const src=x=>x.src==='start'?'开局自带':x.src==='evo'?`由「${SPL.find(y=>y.evo===x.id).n}」九层圆满进化`:x.src==='skill'?`${SK[x.sk].n} ${x.lv} 级必定悟出`:`秘籍 · ${x.from}（参悟需${x.k==='wu'?'炼体':'炼法'} ${x.need} 级）`;
const card=x=>{const lk=lkText(x),own=S.spl.includes(x.id),lv=splLv(x.id),m=S.shm[x.id]||0,eq=S.spells.slice(0,n).includes(x.id),wu=x.k==='wu';
const cw=canwu(x.id);const qb=own&&!eq?`<div class="acts"><button class="chip on" data-zsq="${x.id}">装上</button></div>`:own&&eq?`<div class="acts"><span class="chip on" style="opacity:.7">已装备</span></div>`:'';
return `<div class="fig ${eq?'on':''}"><h3 class="hi">${moveIcon(x)}${x.n}<span class="tool">${wu?'武技 · '+(x.men?x.men+'门':'无门')+(x.men&&guHas(x.men)?'（同门 +'+Math.round(GUB*100)+'%）':''):'法术 · '+(x.el||'通用')+(hasEl(x.el)?'（同系 +'+Math.round(RTB*100)+'%）':'')}${x.soul?' · 神魂':''}</span></h3>
${vChips([wu?['flame',`战意 ${x.zy}`,'出招耗战意','','#ff9a5a']:['gem',`灵力 ${spCost(x)}`,'出招耗灵力','','#7fd8ff'],['wheel',`${x.cd} 秒`,'冷却','','#9fb8b0'],KWS(x.kw)&&['',KWS(x.kw),'附带效果','y'],x.wq&&['sword','吃兵器','威力吃兵器攻击','','#bfe8ff'],wu&&x.dmg&&!x.wq&&['body','吃肉身','威力吃肉身（炼体等级 × 炼体关数），空手 ×1.25，持兵器时肉身加成减半','','#e6c7a0'],x.d&&(x.d.length<=10?['',x.d,'','']:['','特性',x.d,'']),lk&&['star','状态',lk,'g','#8fe0b0'],!wu&&keTag(x.el)])}
${own?`<p class="vrow" style="gap:6px;flex-wrap:wrap"><b${tipA(lv<9?`熟稔 ${fmt(m)}/${MOVEXP[lv+1]}`:'')}>${LAYERN[lv]}</b>${x.dodge?'':`<span class="vch stc1" data-tipk="st:mv:${x.id}">${icon('sword','#ff9a7a')}${fmt(splDmg(x))}</span>`}${lv>=9&&x.evo?'<span class="vch g">已进化</span>':''}</p><div class="fbot">${bar(lv>=9?100:(m-MOVEXP[lv])/(MOVEXP[lv+1]-MOVEXP[lv])*100)}<p class="tool evo">${x.evo&&lv<9?`九层圆满后进化为「${SPLM[x.evo].n}」`:''}</p>${qb}</div>`
:`<p>获取：${src(x)}</p>${cw?`<div class="acts"><button class="btn pri" data-canwu="${x.id}" ${cw==='ok'?'':'disabled'}>${cw==='ok'?'参悟玉简':cw}</button></div>`:''}`}</div>`};
const grp=(t,f)=>{const a=SPL.filter(x=>!x.gone&&f(x));return a.length?`<h4>${t}</h4><div class="shop">${a.map(card).join('')}</div>`:''};
return `<div class="sh"><span class="big">${icon('sword','#7fd0b8')}</span><div><h2>招式</h2><ul class="tl"><li><b>法术</b>耗灵力，威力看炼法</li><li><b>武技</b>耗战意，威力看炼体；战意靠命中、挨打、闪避积累，每场清零</li><li><b>熟稔</b>三层冷却 -10% · 六层消耗 -25% · 九层伤害 ×1.3</li><li>基础招式九层圆满自动进化</li><li><b>状态</b>每系每门一个招牌：火灼烧、水冰封、木中毒、土护盾、金连击、拳崩解、掌破甲、腿倒地、剑剑意斩（招式卡上有说明）</li><li><b>专精</b>招式栏里同一系（同一门）每多一招，该系（门）伤害 +8%，最多 +25%</li></ul></div></div>
<div class="zsbar"><div class="zshd"><b>招式栏</b><span>${n} / 6 格 · 战斗中冷却好了就依次出手</span></div><div class="slg">${Array.from({length:6},(_,i)=>{if(i>=n)return `<div class="slc emp lk"><span class="slic">${icon('star','#4f6360')}</span><span class="slb"><b>招式 ${i+1}</b><small>${REALMS[Math.min(4,i-1)].n}解锁</small></span></div>`;const id=S.spells[i];return slCard(id&&SPLM[id]?{...spCardO(id),attr:`data-slot="sp|${i}"`}:{n:`招式 ${i+1} · 空`,attr:`data-slot="sp|${i}"`})}).join('')}</div></div>
${grp('已习得 · 法术',x=>S.spl.includes(x.id)&&x.k==='fa')}${grp('已习得 · 武技',x=>S.spl.includes(x.id)&&x.k==='wu')}
${grp('未习得 · 法术',x=>!S.spl.includes(x.id)&&x.k==='fa'&&x.src!=='evo')}${grp('未习得 · 武技',x=>!S.spl.includes(x.id)&&x.k==='wu'&&x.src!=='evo')}`}
/* 斗法配置：一处设好所有战斗相关选项，斩妖与秘境共用 */
const MPSTD={jq:'灵力见底就停手聚气，回到六成再出招',keep:'不停手：灵力低于三成时边打边调息（回灵比聚气慢），耗灵的战法打不起就换普通攻击，武技照打',swap:'同样边打边调息；耗灵战法打不起时换成你选的备用战法，灵力回到设定比例再换回',pill:'灵力不够先吃回灵丹（不看服用阈值），丹药用完再按「自动切换」处理'};
const curBsId=()=>{const b=BSM[S.bs];return b&&bsHas(b.id)?b.id:'pugong'};
const CFGT=[['zs','战法'],['eq','装备'],['fu','丹符'],['pet','伙伴'],['zc','战阵'],['ot','其他']];
const SLOTSVG={head:'<path d="M4 17l2-9 4 5 2-7 2 7 4-5 2 9z"/>',neck:'<path d="M6 3q6 9 12 0" fill="none"/><circle cx="12" cy="15" r="4"/>',back:'<path d="M7 4h10l3 16-8-3-8 3z"/>',weapon:'<path d="M12 2l2 3v11h-4V5z"/><path d="M7 16h10v2H7zM11 18h2v4h-2z"/>',armor:'<path d="M8 3L4 7l2 4 2-1v11h8V10l2 1 2-4-4-4-4 3z"/>',off:'<circle cx="12" cy="7" r="3"/><circle cx="12" cy="16" r="5"/>',hand:'<path d="M7 6h10v12H7z"/><path d="M7 10h10M7 14h10" fill="none" stroke="#0005"/>',ring:'<circle cx="12" cy="14" r="6" fill="none" stroke-width="2.5"/><path d="M9 5h6l-3 4z"/>',feet:'<path d="M8 3h5v10l7 4v4H8z"/>'};
/* v0.114 九种兵器各一个轮廓 */
const WTSVG={火:'<path d="M12 21L3 9a12 12 0 0 1 18 0z"/><path d="M12 21V8M12 21L7 10M12 21l5-11" fill="none" stroke="#0006"/>',水:'<circle cx="12" cy="10" r="6"/><path d="M8 19h8l-1 3H9z"/><circle cx="10" cy="8" r="1.6" fill="#fff8" stroke="none"/>',木:'<path d="M11 9h2v13h-2z"/><path d="M12 1c3 2 4 5 1 8h-2C8 6 9 3 12 1z"/>',土:'<path d="M5 13h14v8H5z"/><path d="M9 13V9h6v4"/><circle cx="12" cy="6" r="2.5"/>',金:'<circle cx="12" cy="12" r="7.5" fill="none" stroke-width="3"/><path d="M12 1l1.5 3h-3zM12 23l-1.5-3h3zM1 12l3-1.5v3zM23 12l-3 1.5v-3z"/><circle cx="12" cy="12" r="2.2"/>',拳:'<path d="M5 10h14v6a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z"/><path d="M5 10V6h3.5v4M8.5 10V5H12v5M12 10V5h3.5v5M15.5 10V6H19v4"/>',掌:'<path d="M7 22v-9L4.5 8.5l1.8-1 2.7 3.5V3h2v7V2h2v8V3h2v7.5l2.5-3 1.6 1.2L16 14v8z"/>',腿:'<path d="M6.5 2h11l-1.6 17.5L12 22l-3.9-2.5z"/><path d="M7 7h10M7.5 12h9M8 16.5h8" fill="none" stroke="#0006"/><path d="M12 3v17" fill="none" stroke="#fff5"/>'};
const slotIc=(sl,c,wt)=>`<svg viewBox="0 0 24 24" class="sic" fill="${c||'none'}" stroke="${c?'#0006':'currentColor'}" stroke-width="${c?1:1.4}" stroke-linejoin="round">${sl==='weapon'&&WTSVG[wt]?WTSVG[wt]:SLOTSVG[sl]}</svg>`;
/* 法宝图标：轮廓分部位与兵器种类；铭过的加该路颜色的描边和一个路名徽记；
   高级法宝金框，每件有自己的图（js/gearart.js），角上刻点 = 阶位；人王另有流光 */
const gArtIc=(b,p,c)=>{const G=GEAR[b],a=gearArt(b,p||G.wt);return a?`<svg viewBox="0 0 32 32" class="sic ga" stroke="#0009" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${a}</svg>`:slotIc(G.slot,c||G.c,p||G.wt)};
const isAdv=b=>{const G=GEAR[b];return !(mkBlank(b)&&!G.from&&G.yw==null)};
const gIc=(g,sl)=>{if(!g)return slotIc(sl);const G=GEAR[g.b],m=gMk(g),t=gT(g);return `<span class="gic${m?' mk':''}${isAdv(g.b)?' adv':''}${isZC(g.b)?' zc':''}${G.rw===2?' rw':''}"${m?` style="--mk:${PCOL[m]}"`:''}>${gArtIc(g.b,wtOf(g))}<i class="gtp">${'•'.repeat(Math.min(6,t||0))}</i>${m?`<b class="gmk">${m}</b>`:''}</span>`};
const mkTip=(sl,p)=>{const c=MKCAT[sl],v=mkVal(c,p);return `${MKCATN[c]}：${mkDesc(c,p,v)}`};
const MKD={rate:{火:'灼烧多叠一层几率',水:'寒气多叠一层几率',木:'中毒多叠一层几率',土:'每次凝盾 +',金:'连击几率 +',拳:'震伤多叠一层几率',掌:'破甲多叠一层几率',腿:'倒地抗性 -',剑:'剑意积累 +'},cap:{火:'灼爆、引爆伤害 +{p}',水:'冰封 +{s} 秒',木:'中毒上限 +{n} 层',土:'护盾上限 +{p} 气血',金:'连击那一下伤害 +{p}',拳:'崩解伤害 +{p}',掌:'破甲上限 +{n} 层',腿:'倒地 +{s} 秒',剑:'剑意斩伤害 +{p}'},pre:{火:'{n} 层灼烧',水:'{n} 层寒气',木:'{n} 层毒',土:'{p} 气血的护盾',金:'连击开场即满',拳:'{n} 层震伤',掌:'{n} 层破甲',腿:'第一次倒地 +{n} 秒',剑:'{n} 点剑意'},heal:{火:'灼爆、引爆',水:'冰封',木:'毒满时每次再叠',土:'凝盾',金:'连击',拳:'崩解',掌:'每叠一层破甲',腿:'倒地',剑:'剑意斩'}};
const mkDesc=(c,p,v)=>c==='dmg'?`${p}伤害 +${pct(v)}`:c==='cost'?`${p}的招${FA5.includes(p)?'灵耗':'战意耗'} -${pct(v)}`:c==='cd'?`${p}的招冷却 -${pct(v)}`:c==='rate'?MKD.rate[p]+' '+pct(v):c==='heal'?`${MKD.heal[p]}时回气血上限 ${(v*100).toFixed(2)}%`:(MKD[c][p]||'').replace('{n}',v).replace('{s}',v).replace('{p}',pct(v));
const mkSel=g=>{const G=GEAR[g.b];if(G.rw===2)return `<select class="chip" data-rwf="${g.u}" title="人王随时可在九种形态间切换，不花任何东西；首领战中不能切">${P9.map(p=>`<option value="${p}" ${wtOf(g)===p?'selected':''}>${RWN[p]}</option>`).join('')}</select>`;
if(!mkBlank(g.b))return '';const ps=mkPaths(g).filter(knowPath),c=mkCost(g),mkd=p=>(g.mks||[]).includes(p)?1:0;if(!ps.length&&!g.mk)return '';return `<select class="chip mksel" data-mk="${g.u}" title="铭刻：会这一路的任意一招就能铭。铭过的路切回不花钱。\n${ps.map(p=>p+' · '+mkTip(G.slot,p)).join('\n')}"><option value="">${g.mk?'不铭':'铭刻 …'}</option>${[...ps].sort((a,b)=>mkd(b)-mkd(a)).map(p=>`<option value="${p}" ${g.mk===p?'selected':''} data-cls="pk-mk" data-cat="${mkd(p)?'铭过，切回不花钱':`首次铭刻 · ${ITEMS[c.k].n} ${fmt(S.bank[c.k]||0)}/${c.n} · ${fmt(c.gold)} 灵石`}" data-sub="${mkDesc(MKCAT[G.slot],p,mkVal(MKCAT[G.slot],p))}">铭刻 · ${p}</option>`).join('')}</select>`};
/* 第一次铭这一路要花材料和灵石：先确认；不铭、切回已铭过的路直接生效 */
function mkAsk(u,p){const g=gearOf(u);if(!g)return;if(!p||(g.mks||[]).includes(p)||mkLock()||!knowPath(p)){mkDo(u,p);return}
force=true;/* 取消时把下拉画回原样 */
const c=mkCost(g),k=MKCAT[GEAR[g.b].slot],m=has(c.k,c.n),q=S.gold>=c.gold;
modal(`<h3>铭刻 · ${p}</h3><p>${gName(g)}</p><ul class="tl"><li><b>${MKCATN[k]}</b>${mkDesc(k,p,mkVal(k,p))}</li><li class="${m?'':'tno'}"><b>${ITEMS[c.k].n}</b>${fmt(S.bank[c.k]||0)} / ${c.n}</li><li class="${q?'':'tno'}"><b>灵石</b>${fmt(S.gold)} / ${fmt(c.gold)}</li></ul><p class="tool">铭过的路以后切回不花钱。</p>`,m&&q?()=>{mkDo(u,p);render()}:null,'铭上')}
const gStatTxt=g=>{const st=gStat(g),o=[(['','一','二','三','四','五','六'][gT(g)]||'')+'阶'];if(st.atk)o.push('攻 '+Math.round(st.atk));if(st.def)o.push('防 '+Math.round(st.def));if(st.hp)o.push('血 '+Math.round(st.hp));if(st.mp)o.push('灵力 '+Math.round(st.mp));if(st.sp)o.push('法术 +'+pct(st.sp));if(st.wsp)o.push('武技 +'+pct(st.wsp));if(st.crit)o.push('暴击 +'+pct(st.crit));if(st.dodge)o.push('闪避 +'+pct(st.dodge));if(st.el)o.push(st.el+'属');return o.join(' · ')};
/* 共鸣格子条：每一路一条，三格、五格处有刻度 */
const resoBar=()=>{const ps=P9.filter(p=>MKC[p]);if(!ps.length)return '';return `<div class="reso">${ps.map(p=>{const n=MKC[p];return `<span class="rs${n>=5?' r5':n>=3?' r3':''}"${tipA(`${p} · 穿着 ${n} 件铭${p}的法宝\n三件：${SIGN[p][0]}效果 +${pct(RES3[p])}${n>=3?'（已生效）':''}\n五件：${RES5T[p]}${RES5D[p]?`，本路伤害再 +${pct(RES5D[p])}`:''}${n>=5?'（已生效）':''}`)}>${sigIc(p)}<b>${p}</b>${vPips(Math.min(5,n),5,PCOL[p])}<em>${n} 件</em></span>`}).join('')}</div>`};
const RES5T={火:'引爆之后留下一半层数',水:'妖兽解冻后出手慢一会儿',木:'妖兽死时一半毒层带到下一只身上',土:'盾被打破时反震一次',金:'连击多出来的那一下还能再连一次',拳:'崩解之后留下两层震伤',掌:'妖兽死时一半破甲带到下一只身上',腿:'妖兽倒地期间自己出手更快',剑:'剑意斩之后返还两层剑痕'};
function dollHtml(){return `<div class="dollw"><div class="doll">${SLOTS.map(sl=>{const g=eqG(sl),G=g&&GEAR[g.b];return `<button class="ds ds-${sl} ${g?'on':''}${gHl(sl)?' gdhl':''}" data-eqslot="${sl}" style="${g?`border-color:${QC[g.q]}`:''}">${gIc(g,sl)}<small>${g?gNm(g):GSLOTN[sl]}</small></button>`}).join('')}</div>
<div class="dsum"><b>装备合计</b>${[['atk','攻击',Math.round(gSum('atk'))],['def','防御',Math.round(gSum('def'))],['hp','气血',Math.round(gSum('hp'))],['mp','灵力',Math.round(gSum('mp'))],['sp','法术威力','+'+pct(gSum('sp'))],['wsp','武技强度','+'+pct(gSum('wsp'))],['crit','暴击','+'+pct(gSum('crit')+aff('crit'))],['dodge','闪避','+'+pct(gSum('dodge'))]].map(([s,k,v])=>`<i>${asi({sp:'spell',wsp:'wu'}[s]||s)}${k}</i><em class="stv" data-tipk="st:gs:${s}">${v}</em>`).join('')}</div></div>${resoBar()}`}
function eqSlotModal(sl){const list=S.gear.filter(g=>GEAR[g.b].slot===sl).sort((a,b)=>gT(b)-gT(a)||b.q-a.q),cur=S.eq[sl];
modal(`<h3>${GSLOTN[sl]}</h3><div class="eql">${list.map(g=>`<button class="eqo ${cur===g.u?'on':''}" data-eqpick="${sl}:${cur===g.u?'':g.u}">${gIc(g,sl)}<span><b style="color:${QC[g.q]}">${gName(g)}${gMk(g)?` · 铭${gMk(g)}`:''}</b><small data-tipk="st:g:${g.u}"><span class="stv">${gStatTxt(g)}</span></small>${g.af.length?`<small class="af">${g.af.map(affText).join('，')}</small>`:''}${GEAR[g.b].yb?`<small class="ybx">妖宝 · ${fxText(GEAR[g.b].yb)}</small>`:''}</span><em>${cur===g.u?'卸下':'装备'}</em></button>`).join('')||`<p class="empty">没有${GSLOTN[sl]}，去炼器打造，或斩妖碰碰妖宝。</p>`}</div>`)}
const SLC={wu:'#d9a07a'};
function slCard(o){return `<button class="slc ${o.ic?'':'emp'} ${o.cur?'cur':''}${o.hl?' gdhl':''}" ${o.attr}>${o.ic?`<span class="slic" style="--c:${o.c}">${o.ic}</span><span class="slb"><b>${o.n}${o.tag?`<i>${o.tag}</i>`:''}</b>${o.lv!=null?`<span class="sll"><span>${o.lv}</span><span class="slbar"><span style="width:${Math.round(o.p*100)}%"></span></span></span>`:''}${o.st&&o.st.length?`<span class="sls">${o.st.map(x=>`<span>${x}</span>`).join('')}</span>`:''}${o.d?`<small>${o.d}</small>`:''}</span>`:`<span class="slic">＋</span><span class="slb"><b>${o.n}</b></span>`}${o.right?`<em>${o.right}</em>`:'<em class="chev">›</em>'}</button>`}
function spCardO(id){const x=SPLM[id],lv=splLv(id),xp=S.shm[id]||0,wu=x.k==='wu',p=lv>=9?1:(xp-MOVEXP[lv])/(MOVEXP[lv+1]-MOVEXP[lv]);
const st=[x.dodge?`闪避 ${x.dodge}秒`:`伤害 ${x.dmg}`,wu?`战意 ${x.zy}`:`灵力 ${spCost(x)}`,`冷却 ${x.cd}秒`];if(x.wq)st.push('吃兵器');if(!wu){const t=keTag(x.el);if(t)st.push(t[1]+(t[1]==='×1.3'?' 克制':' 被克'))}
return {n:x.n,tag:wu?'武技·'+(x.men||'无门')+(x.men&&guHas(x.men)?'·同门':''):x.el?x.el+'系':'通用',ic:moveIcon(x),c:'transparent',lv:LAYERN[lv],p,st,d:(sigLine(x)||x.d||'')+(x.evo&&lv<9?` · 九层进阶为${SPLM[x.evo].n}`:'')}}
function bsCardO(id){const b=BSM[id],w=eqG('weapon'),bb=wBsb(w),bon=bb[id]||bb[b.adv]||0,c=bsCost(b),lv=bsLv(id),xp=(S.bsm||{})[id]||0,p=lv>=9?1:(xp-BSXP[lv])/(BSXP[lv+1]-BSXP[lv]);
const st=[`间隔 ${+bsIv(b).toFixed(2)}秒`,`倍率 ${Math.round(b.mul*100)}%`,c?`灵力 ${c}`:b.hpc?'耗气血 1%':'不耗灵力',b.ty==='fa'?(b.el?b.el+'系法术':'法术'):'吃兵器'];if(b.wq)st.push('需持剑');if(bon)st.push(`${GEAR[w.b].n} +${Math.round(bon*100)}%`);
if(lv)st.push(`伤害 +${lv*3}%`);const nx=lv>=9?'':lv<3?'三层出手快 5%':lv<6?'六层灵耗 -25%、剑意战意 +25%':b.evo?`圆满进阶为${BSM[b.evo].n}`:'圆满';
return {n:b.n,tag:(b.adv?'进阶战法':'基础战法')+(b.ty==='wu'?'·'+menOf(b)+(guHas(menOf(b))?'·同门':''):''),ic:moveIcon(b),c:'transparent',lv:bsHas(id)?LAYERN[lv]:null,p,st,d:b.d+(b.jy?` · 每击剑意 ${b.jy}`:'')+(bsHas(id)?(nx?` · ${nx}`:''):` · 未领悟：${b.src}`)}}
function gfCardO(id){const g=GFM[id],lv=gfMl(id),xp=S.gfm[id]||0,p=lv>=9?1:(xp-LAYERXP[lv])/(LAYERXP[lv+1]-LAYERXP[lv]);
return {n:g.n,tag:SLOTN[g.slot],ic:gfIcon(g),c:'#10181a',lv:LAYERN[lv],p,st:fxText(gfScl(g.p,gfMult(id))).split('，'),d:'永久：九层时 '+fxText(gfScl(g.p,2))}}
/* 丹药服用规则面板 */
function potPanel(){const p=potC(),sel=(k,vals,u)=>`<select data-pot="${k}">${vals.map(v=>`<option value="${v}" ${p[k]===v?'selected':''}>${v}${u}</option>`).join('')}</select>`;
return `<div class="potp"><div><b>疗伤丹</b> 气血低于 ${sel('hp',[20,30,40,50,60],'%')} 时服用，保留 ${sel('hk',[0,5,10,20,50],' 颗')}</div><div><b>回灵丹</b> 灵力低于 ${sel('mp',[10,20,30,40,50],'%')} 时服用，保留 ${sel('mk',[0,5,10,20,50],' 颗')} <label><input type="checkbox" data-pot="mb" ${p.mb?'checked':''}> 只在首领战用</label></div><div><b>疗伤丹用尽时</b> <select data-potout="1">${[['easy','退去打本图轻松的妖兽'],['stop','停手静候'],['hard','继续硬打']].map(([k,t])=>`<option value="${k}" ${(p.out||'easy')===k?'selected':''}>${t}</option>`).join('')}</select></div><p class="tool">保留的那几颗不会被自动吃掉，留给首领、秘境或渡劫。</p></div>`}
/* 系统图标：技艺用自己的图标，其余取导航栏图标 */
function sysIcon(k){if(SK[k])return icon(SK[k].ic,SK[k].c);const n=NAV.find(x=>x[0]===k);return icon(n&&n[2]||'codex','#e8c56a')}
function itCardO(k,kind){const it=ITEMS[k];const st=kind==='mpFood'?[`回复灵力 ${it.mp}`]:kind==='food'?[`回复气血 ${it.heal}`]:[it.fk==='atk'?`伤害 ${it.pw}`:`护盾 ${it.pw}`].concat(it.el?[it.el+'系']:[]);
return {n:it.n,ic:icon(it.ic,it.c),c:'#ffffff12',st,right:`×${fmt(S.bank[k]||0)}`,d:kind==='mpFood'?`灵力低于 ${potC().mp}% 时自动服用${potC().mb?'（只在首领战）':''}`:kind==='food'?`气血低于 ${potC().hp}% 时自动服用`:kind==='fuA'?'冷却好了就自动祭出':'受到重击前自动激发'}}
function slotOpts(kind){if(kind==='bs'||kind==='bs2')return BASIC.filter(b=>bsHas(b.id)&&(kind==='bs'||(!bsCost(b)&&!b.hpc))).map(b=>[b.id,bsCardO(b.id)]);
if(kind==='sp')return S.spl.filter(id=>SPLM[id]&&!SPLM[id].gone).map(id=>[id,spCardO(id)]);
if(kind.startsWith('gf'))return GF.filter(g=>S.gf.includes(g.id)&&g.slot===kind.split(':')[1]).map(g=>[g.id,gfCardO(g.id)]);
if(kind==='mpFood')return Object.keys(ITEMS).filter(k=>ITEMS[k].mp&&has(k)).map(k=>[k,itCardO(k,'mpFood')]);
if(kind==='food')return Object.keys(ITEMS).filter(k=>ITEMS[k].heal&&has(k)).map(k=>[k,itCardO(k,'food')]);
return Object.keys(ITEMS).filter(k=>ITEMS[k].fk===(kind==='fuA'?'atk':'def')&&has(k)).map(k=>[k,itCardO(k,kind)])}
function setSlot(kind,i,v){v=v||null;
if(kind==='sp'){S.spells=S.spells.slice(0,spellSlots());while(S.spells.length<=i)S.spells.push(null);if(v&&S.spells.includes(v))S.spells[S.spells.indexOf(v)]=null;S.spells[i]=v;S.spells=S.spells.map(x=>x||null)}
else if(kind.startsWith('gf')){const sl=kind.split(':')[1];if(v)['main','aux','move'].forEach(s=>S.gfe[s]=S.gfe[s].map(x=>x===v?null:x));S.gfe[sl][i]=v;recalc()}
else if(kind==='bs'){S.bs=v||'pugong';C.pt=0;C.bsSw=false}else S[kind]=v}
function slotModal(kind,i){const cur=kind==='sp'?S.spells[i]:kind.startsWith('gf')?S.gfe[kind.split(':')[1]][i]:S[kind];const T={bs:'基础战法 · 自动循环出手',bs2:'备用战法 · 灵力不足时换用（只列不耗灵力的）',sp:`招式 ${i+1}`,food:'疗伤丹',mpFood:`回灵丹 · 灵力低于 ${potC().mp}% 时自动服用`,fuA:'攻击符',fuD:'护身符'}[kind]||SLOTN[kind.split(':')[1]];
const opts=slotOpts(kind);const lockd=kind==='bs'?BASIC.filter(b=>!bsHas(b.id)&&(!b.adv||bsHas(b.adv))):[];modal(`<h3>${T}</h3>${kind==='bs'?'<p class="tool">基础战法不占招式栏，按自己的间隔一直出手；武技和法术照旧各自冷却。</p>':''}<div class="sll2">${opts.map(([k,o])=>slCard({...o,cur:k===cur,attr:`data-slset="${kind}|${i}|${k===cur?'':k}"`,right:k===cur?'卸下':o.right?o.right:(kind==='sp'&&S.spells.includes(k)?'换过来':'选用')})).join('')||'<p class="empty">还没有可用的。</p>'+(SLOTHINT[kind]||(kind.startsWith('gf')?'<p class="tool">功法来自宗门藏经阁、坊市、秘境和首领掉落，某些技艺练久了也会顿悟出功法。学会后在「功法」页查看。<a href="#" data-go="gf">前往功法</a></p>':''))}</div>${lockd.length?`<p class="sk2">未领悟</p><div class="sll2 lkd">${lockd.map(b=>slCard({...bsCardO(b.id),attr:'disabled',right:'未得'})).join('')}</div>`:''}`)}
function battleCfg(){
const tab=CFGT.some(t=>t[0]===S.cfgTab)?S.cfgTab:'zs',cnt=(k)=>fmt(S.bank[k]||0);
const sel=(attr,none,opts,v)=>`<select data-pk="1" ${attr}><option value="">${none}</option>${opts.map(([k,t])=>`<option value="${k}" ${v==k?'selected':''}>${t}</option>`).join('')}</select>`;
const row=(k,ctl,info='')=>`<div class="sr"><span class="sk">${k}</span><div class="sc">${ctl}</div>${info?`<span class="si">${info}</span>`:''}</div>`;
let body='';
if(tab==='zs'){const stg=S.mpStrat||'jq',b2=S.bs2&&BSM[S.bs2];body=`<p class="sk2">基础战法 · 自动循环，不占招式栏</p><div class="slg">${slCard({...bsCardO(curBsId()),attr:'data-slot="bs|0"'})}${stg==='swap'||stg==='pill'?slCard(b2?{...bsCardO(S.bs2),tag:'备用战法',attr:'data-slot="bs2|0"'}:{n:'备用战法 · 普通攻击',attr:'data-slot="bs2|0"'}):''}</div>
${row('灵力不足',`<select data-mpst="1">${[['jq','自动聚气'],['keep','持续作战'],['swap','自动切换'],['pill','丹药优先']].map(([k,t])=>`<option value="${k}" ${stg===k?'selected':''}>${t}</option>`).join('')}</select>${stg!=='jq'?` 灵力回到 <select data-pot="sw">${[30,50,70,90].map(v=>`<option value="${v}" ${potC().sw===v?'selected':''}>${v}%</option>`).join('')}</select> 换回`:''}`,MPSTD[stg])}
${row('战意',`<select data-zyst="1">${[['now','有就放'],['full','攒满再放']].map(([k,t])=>`<option value="${k}" ${(S.zyStrat||'now')===k?'selected':''}>${t}</option>`).join('')}</select>`,(S.zyStrat||'now')==='full'?'武技先攒战意，战意满了再连着放，直到放不起再攒；满战意那一招 +30% 并多叠两层状态':'武技战意够了就放；战意满时下一招 +30% 并多叠两层状态')}
<div class="kerow">${keRing()}<span class="vchips">${tfChip()}</span></div><p class="sk2">招式 · 各自冷却</p><div class="slg">${Array.from({length:spellSlots()},(_,i)=>{const id=S.spells[i];return slCard(id?{...spCardO(id),attr:`data-slot="sp|${i}"`}:{n:`招式 ${i+1} · 空`,attr:`data-slot="sp|${i}"`})}).join('')}</div><a class="lnk more" href="#" data-go="zs">招式页 · 熟稔与获取 ›</a>`}
else if(tab==='eq'){body=dollHtml()+`<a class="lnk more" href="#" data-go="gear">法宝囊 · 升品与祭炼 ›</a>`}
else if(tab==='fu'){body=`<div class="slg">${[['food','疗伤丹'],['mpFood','回灵丹'],['fuA','攻击符'],['fuD','护身符']].map(([k,n])=>{const v=S[k];return slCard(v&&ITEMS[v]?{...itCardO(v,k),tag:n,attr:`data-slot="${k}|0"`,hl:gHl(k)&&!has(v)}:{n:`${n} · 不用`,attr:`data-slot="${k}|0"`,hl:gHl(k)})}).join('')}</div>${potPanel()}`}
else if(tab==='pet'){const fb=S.beasts.filter(b=>b.role==='fight').length,wars=S.pups.filter(p=>p.kind==='war');
body=`<p class="sk2">出战灵兽 ${fb}/${fightBeastCap()}</p><div class="chips">${S.beasts.map(b=>`<button class="chip ${b.role==='fight'?'on':''}" data-bfight="${b.u}" ${b.inj>S.time?'disabled':''}><span class="ci">${bSprite(b.sp,b.tier)}</span>${bName(b)}${b.inj>S.time?' · 重伤':b.role!=='fight'&&b.role!=='idle'?' · 忙':''}</button>`).join('')||'<span class="si">还没有灵兽</span>'}</div>
<p class="sk2">随行战傀</p><div class="chips">${wars.map(p=>`<button class="chip ${p.fight?'on':''}" data-pupfight="${p.u}"><span class="ci">${icon('puppet','#d9b34a')}</span>${pupName(p)}</button>`).join('')||'<span class="si">元婴后可在傀儡术造战傀</span>'}</div>`}
else if(tab==='zc'){const pans=Object.keys(ITEMS).filter(k=>ITEMS[k].zl&&ITEMS[k].zl!=='life'&&has(k));
body=(S.zc.map(z=>row(`<span class="ci">${icon('pan',ITEMS[z.id].c)}</span>`+ITEMS[z.id].n,`<span class="sv">余 ${z.ch} 次</span>`,'每斩一妖耗 1 次')).join('')||row('战阵','<span class="sv">未布</span>','占 5 神识'))+`<p class="sk2">可布阵盘</p><div class="chips">${pans.map(k=>`<button class="chip" data-zhen="${k}"><span class="ci">${icon('pan',ITEMS[k].c)}</span>布 ${ITEMS[k].n} ×${S.bank[k]}</button>`).join('')||'<span class="si">没有战斗阵盘，去阵法里炼制</span>'}</div>`}
else{body=row('自动撤离',sel('id="retreat"','不撤离',[[.1,'气血 <10%'],[.2,'气血 <20%'],[.3,'气血 <30%'],[.5,'气血 <50%']],+S.retreat||''))+row('收服',`<button class="chip ${S.tame?'on':''}" data-tame="1">${S.tame?'开':'关'}</button>`,`御兽符 ${S.bank.fu_yushou||0} · 击败非首领时有几率收服`)}
return `<div class="cfg bc"><div class="cfgh"><b>招式配置</b><span>${stv('shen',`神识 ${shenUsed()}/${shenCap()}`)}</span></div>
<div class="psets">${S.presets.map((P,i)=>P?`<span class="pset"><button class="chip on" data-pload="${i}">${P.n}</button><button class="chip ic" data-pmenu="${i}" aria-label="方案选项">⋯</button></span>`:`<button class="chip dash" data-psave="${i}">＋存方案${i+1}</button>`).join('')}</div>
<div class="tabs" role="tablist">${CFGT.map(([k,n])=>`<button role="tab" class="${tab===k?'on':''}" data-ctab="${k}">${n}</button>`).join('')}</div>
<div class="tbody">${body}</div></div>`}
function zhenPanel(){const pans=Object.keys(ITEMS).filter(k=>ITEMS[k].zl&&has(k));const ls=lifeSlots();
const chip=z=>`<span class="zchip" style="--c:${ITEMS[z.id].c}">${icon('pan',ITEMS[z.id].c)}${ITEMS[z.id].n}<i>余 ${z.ch}</i></span>`;
const emp=t=>`<span class="zchip emp">${icon('pan','#6f7f78')}${t}</span>`;
return `<div class="rlm cmp zp"><div class="row"><b>生活阵</b><span class="tool">${S.zl.length}/${ls} · 每次行动耗 1 次</span></div><div class="zrow">${S.zl.map(chip).join('')}${Array.from({length:Math.max(0,ls-S.zl.length)},()=>emp('空阵位')).join('')}</div>
<div class="row"><b>战斗阵</b><span class="tool">占 5 神识 · 每斩一妖耗 1 次</span></div><div class="zrow">${S.zc.map(chip).join('')||emp('未布阵')}</div>
<div class="row"><b>可布阵盘</b><span class="tool">点一下布阵</span></div><div class="zrow">${pans.map(k=>`<button class="chip" data-zhen="${k}" data-tipk="item:${k}">${icon('pan',ITEMS[k].c)}<span>${ITEMS[k].n}</span><small>×${fmt(S.bank[k])}</small></button>`).join('')||'<span class="tool">储物袋里没有阵盘，先在下面炼制。</span>'}</div></div>`}
function vSkill(k){
if(k==='farm')return vFarm();if(k==='yushou')return vBeast();
const allA=ACT[k].filter(a=>(!a.pu||has(a.pu))),acts=allA.filter(a=>a.lv<=lvCap(k)),hid=allA.length-acts.length;
return `${(TOPS[k]||(()=>''))()}${skillHead(k)}${actList(k,acts)}${hid?`<p class="nxtr">突破到${NEXTN()}后，还有 ${hid} 项会陆续解锁。</p>`:''}${k==='alch'?(()=>{const n=DF.filter(([id])=>!has('df_'+id)).length;return n?`<p class="nxtr">还有 ${n} 张丹方散落各处：开炉时偶有所悟，丹鼎谷藏经阁有售，有的要从妖兽精血里得。</p>`:''})():''}${k==='kui'&&S.bt>=3?vPups():''}`}

/* ---------- 灵田 ---------- */
function vFarm(){syncPlots();const seeds=Object.keys(CROPS).filter(s=>has(s)&&L('farm')>=CROPS[s].lv);
return `${skillHead('farm')}<div class="ctrl"><button class="btn pri" data-hall="1">一键收获并补种</button><span class="tool">灵种来自寻灵草、取灵木的副产物或坊市。药渣施肥增产五成。${B.farm?`当前增产 ${pct(B.farm)}`:''}</span></div>
<div class="shop">${S.farm.map((p,i)=>{if(!p.seed)return `<div class="fig plt"><div class="top emp">${icon('field','#6f7f78')}<div><h3>空地</h3><span class="row">第 ${i+1} 块</span></div></div>${bar(0)}<select data-pseed="${i}" aria-label="选择种子"><option value="" data-ic="seed|#8fb8a8">选择种子…</option>${seeds.map(s=>`<option value="${s}" data-ic="${ITEMS[CROPS[s].out].ic}|${ITEMS[CROPS[s].out].c}">${ITEMS[s].n}（${S.bank[s]}）</option>`).join('')}</select></div>`;
const c=CROPS[p.seed],f=clamp(p.t/c.t,0,1);return `<div class="fig plt"><div class="top">${icon(ITEMS[c.out].ic,ITEMS[c.out].c)}<div><h3>${ITEMS[c.out].n}</h3><span class="row">${f>=1?'已成熟':`还需 ${Math.ceil((c.t-p.t)/60)} 分钟`}</span></div></div>${bar(f*100,'fp'+i)}<div class="acts"><button class="btn ${f>=1?'pri':''}" data-harv="${i}" ${f>=1?'':'disabled'}>收获</button><button class="btn" data-fert="${i}" ${!p.fert&&has('yaozha')?'':'disabled'}>${p.fert?'已施肥':'施药渣'}</button></div></div>`}).join('')}</div>
<h4>可种作物</h4><div class="grid">${Object.entries(CROPS).map(([s,c])=>`<div class="card" style="cursor:default"><span class="big">${icon(ITEMS[c.out].ic,ITEMS[c.out].c)}</span><b>${ITEMS[c.out].n}</b><span class="${L('farm')>=c.lv?'meta':'req'}">需要灵田 ${c.lv} 级 · ${c.t/60} 分钟 · ${c.xp} 经验</span><span class="meta">持有种子 ${S.bank[s]||0}</span></div>`).join('')}</div>`}

/* ---------- 御兽 ---------- */
function vBeast(){
return `${skillHead('yushou')}<div class="ctrl"><span>灵兽 ${S.beasts.length}/${beastCap()} · 出战 ${S.beasts.filter(b=>b.role==='fight').length}/${fightBeastCap()}</span><span class="tool">斩妖时开启「收服」并带御兽符，击败非首领妖兽时有几率收服。</span></div>
<div class="grid">${ACT.yushou.map(actCard).join('')}</div>
<div class="ctrl"><button class="btn gold" data-bypall="1" ${S.beasts.some(b=>(b.byp||0)>=1)?'':'disabled'}>全部收取副产物</button><span class="tool">每种灵兽养着就按小时产出一种副产物，出战与否都产，离线也产，每只最多攒 24 小时。</span></div>
<div class="shop bsg">${S.beasts.map(bstCard).join('')||'<p class="empty">还没有灵兽。</p>'}</div>`}
/* 灵兽卡：每一行固定占位（名号、等级、攻血、副产物、特技、职责、喂养、进化），同排各卡行行对齐，不留空缺 */
const BTIER=[['凡兽','#9fb0a8'],['灵兽','#7fd0b8'],['妖兽','#8fb8ff'],['圣兽','#c890ff'],['神兽','#f2b632']];
const BROLE={idle:['休息','wheel|#8fb8a8'],fight:['出战','sword|#7fd0b8'],mount:['坐骑','step|#e8c56a'],guard:['守山','house|#8fb8ff']};
function bstCard(b){const m=MONM[b.sp],inj=b.inj>S.time,cap=bLvCap(b),top=b.tier>=4,full=b.lv>=cap,[tn,tc]=BTIER[b.tier],by=BYP[b.sp],bi=by&&ITEMS[by[0]];
const roles=['idle','fight','mount',...(hasTown()?['guard']:[])],mx=by?bypRate(b)*BYPCAP:0,bk=Math.floor(b.byp||0);
const need=evoNeed(b),ok=full&&!top&&has('shoudan',need),nx=BTIER[Math.min(4,b.tier+1)];
return `<div class="fig bst${b.role!=='idle'?' on':''}"><div class="bsh"><span class="spr t${b.tier}" style="--c:${tc}" data-tipk="bst:${b.u}">${bSprite(b.sp,b.tier)}</span><div><h3 title="${bName(b)}">${bName(b)}</h3><div class="bsb"><span class="vch" style="color:${tc}">${icon('paw',tc)}${tn}</span><span class="vch el" title="${m.el}系">${elDot(m.el)}</span>${inj?'<span class="vch bad" title="重伤休养中">伤</span>':''}</div></div></div>
<div class="bsl" title="${full?(top?'已到最高等级':'这一阶已满级'):`经验 ${fmt(b.xp)} / ${fmt(b.lv*50)}`}"><small>${b.lv}/${cap} 级</small>${bar(full?100:b.xp/(b.lv*50)*100)}</div>
<div class="bs2"><span class="bsv" data-tipk="st:ba:${b.u}">${asi('atk')}${fmt(Math.round(bAtk(b)))}</span><span class="bsv" data-tipk="st:bh:${b.u}">${asi('hp')}${fmt(Math.round(b.hp))}<i class="hpl"><u style="width:${clamp(b.hp/bMaxHp(b),0,1)*100}%"></u></i></span></div>
<div class="bsp" title="${by?`副产物「${bi.n}」：满级满契约每小时 ${by[1]} 个（值亲自斩这种妖兽每小时副产物的四分之一）；灵兽等级与契约阶段各占一半，一级未结契是满值的一成；最多攒 24 小时`:'没有副产物'}">${by?`${icon(bi.ic,bi.c)}<span>${bi.n}<small>${bypRate(b).toFixed(1)}/时</small></span><b>${fmt(bk)}</b><i class="hpl g"><u style="width:${mx?clamp(bk/mx,0,1)*100:0}%"></u></i>`:'<span>无副产物</span>'}</div>
<div class="bsk">${bkList(b).map(x=>`<span data-tipk="bkw:${b.u}:${x.k}">${x.ic}${x.n}</span>`).join('')}</div>
<select data-brole="${b.u}" aria-label="职责">${roles.map(v=>`<option value="${v}" data-ic="${BROLE[v][1]}" ${b.role===v?'selected':''}>${BROLE[v][0]}</option>`).join('')}</select>
<div class="bsf">${['linggu','yaorou','shoudan'].map(f=>`<button class="btn" data-feed="${b.u}:${f}" data-tipk="item:${f}" aria-label="喂${ITEMS[f].n}" ${has(f)?'':'disabled'}>${icon(ITEMS[f].ic,ITEMS[f].c)}<span>喂${ITEMS[f].n}</span></button>`).join('')}</div>
<div class="bse">${top?`<span class="done">${icon('paw',tc)}已至神兽</span>`:`<button class="btn${ok?' gold':''}" data-bevo="${b.u}" data-tipk="bst:${b.u}" aria-label="进化为${nx[0]}" ${ok?'':'disabled'}><span class="nx">${bSprite(b.sp,b.tier+1)}</span><span>进化</span><span class="cost${has('shoudan',need)?'':' bad'}">${icon(ITEMS.shoudan.ic,ITEMS.shoudan.c)}${need}</span></button>`}</div></div>`}
/* v0.113 每路唯一招牌，一句话说明（数字取自 WUK，调数后自动跟着变） */
const SIGN={火:['灼烧','#ff7a4a'],水:['冰封','#8fd3ff'],木:['中毒','#7fd46a'],土:['护盾','#d9b07a'],金:['连击','#f2d36b'],拳:['崩解','#e8b06a'],掌:['破甲','#e89a7a'],腿:['倒地','#e8c56a'],剑:['剑意斩','#cfe8ff']};
function sigText(p){const W=new Proxy({},{get:(_,k)=>SGK[k]?wk(k):WUK[k]}),P=v=>Math.round(v*100)+'%';return ({
火:`叠灼烧（每场第一次多叠 ${W.burn0} 层），每秒烧血，满 5 层自爆；引爆招每层再 +${P(W.det)}`,
水:`叠寒气，每层让妖兽出手慢 ${P(W.chill)}，满 5 层（每场第一次 ${W.chill0} 层）冰封 ${+W.frz.toFixed(1)} 秒；水法打中冰封的妖兽碎冰 ×${W.sui}`,
木:`叠中毒，毒不消退、越叠越深；每层毒让木法伤害 +${P(W.dushi)}`,
土:`命中凝护盾（每次气血上限 ${P(W.shK)}，最多 ${P(W.shMax)}）；护盾挡下攻击时反震 ${P(W.tuRf)} 土法伤害`,
金:`有几率连打追击（每下 ${P(W.comboR)} 伤害，最多再打两下）；开战 ${W.comboRamp} 秒内几率逐渐打满`,
拳:`叠震伤，每层武技伤害 +${P(W.zhen)}；满 5 层（每场第一次 ${W.beng0} 层）崩解，补一击 ${P(W.beng)}`,
掌:`叠破甲（第一掌多叠 ${W.pojia0} 层），每层受武技伤害 +${P(W.pojia)}（最多 5 层）；掌法无视 ${P(W.zhangPc)} 护甲与护体`,
腿:`叠失衡，每层让妖兽出手慢 ${P(W.shiheng)}；满 5 层踢倒 ${W.down} 秒，之后 ${W.downImm} 秒抗性`,
剑:`攒满剑意斩出剑意斩；每层剑痕让剑意斩 +${P(W.jianhen)}`}[p]||'')}
const sigPath=x=>!x?'':x.k==='fa'?(x.tong?'':x.el):(x.k==='wu'?(x.tong?'':x.men||''):(x.ty==='fa'?x.el:menOf(x)));
const sigIc=p=>SIGN[p]?`<svg viewBox="0 0 12 12" class="sigi"><path d="M6 .8l1.6 3.4 3.6.4-2.7 2.5.8 3.6L6 8.9 2.7 10.7l.8-3.6L.8 4.6l3.6-.4z" fill="${SIGN[p][1]}"/></svg>`:'';
const sigLine=x=>{const p=sigPath(x);if(!p||!SIGN[p])return x.tong?'通用招，不入系、不计专精':'';return `${sigIc(p)}<b class="sign" style="color:${SIGN[p][1]}">${SIGN[p][0]}</b> ${sigText(p)}`};
function lkText(x){const o=[],p=sigPath(x);if(SIGN[p])o.push(`${SIGN[p][0]}：${sigText(p)}`);else if(x.tong)o.push('通用招，不入系、不计专精');
if(x.det)o.push(`引爆目标身上全部灼烧，每层伤害 +${Math.round(WUK.det*100)}%`);if(x.wq)o.push('命中 +5 剑意');if((x.kw||{}).steal)o.push('满血时吸血一半化作血盾');
return o.join('；')}
const KWN={burn:'灼烧',freeze:'冰封',thunder:'雷击',poison:'中毒',steal:'吸血',reflect:'反震',combo:'连击',stun:'震魂',crit:'暴击',devour:'吞噬',pierce:'破防'};

/* ---------- 斩妖 ---------- */
function vCombat(){
const inC=S.act&&S.act.sk==='combat',m=inC?curMon():null,cm=C.mon;
const foods=Object.keys(ITEMS).filter(k=>ITEMS[k].heal);
const opt=(arr,v,none)=>`<option value="">${none}</option>`+arr.map(k=>`<option value="${k}" ${v===k?'selected':''}>${ITEMS[k].n}（${fmt(S.bank[k]||0)}）</option>`).join('');
const w=eqG('weapon'),a=eqG('armor');
return `<div class="sh"><span class="big">${icon('cross','#7fd0b8')}</span><div><h2>斩妖</h2><p>${realmName()} · 战力 ${power()} · 兵器 ${w?gName(w):'徒手'} · 法衣 ${a?gName(a):'粗布道袍'}</p><ul class="tl"><li><b>战斗经验</b>神魂法术→神识 · 灵兽→御兽 · 符箓→制符 · 战傀→傀儡术（炼体、炼法只能自己修行）</li><li><b>五行克制</b><span class="wxc">${['金','木','土','水','火'].map(e=>elDot(e)).join('<i>克</i>')}<i>克</i>${elDot('金')}</span>克制对方伤害 +30%、法术更易命中；被克 -20%</li><li>掉落的妖丹拿去修炼页炼化</li></ul></div></div>
${(()=>{const cs=cSec||(inC?'fight':'map');const T=[['fight','战况'],['map','地点'],['cfg','招式配置'],['data','根底']];
return `<div class="ctabs">${T.map(([k,n])=>`<button class="${cs===k?'on':''}" data-cs="${k}">${n}</button>`).join('')}</div><div class="cwrap cs-${cs}"><div class="csec" data-cs="fight">${combatPanel(m,cm)}${lootBox()}${inC?'<div class="ctrl"><button class="btn pri" data-stop="1">撤离</button></div>':''}${!inC&&!cm?'<p class="tool csh">还没开打。去「地点」选一处，挑妖兽开打。</p>':''}</div><div class="csec" data-cs="map">${mapPick(inC)}</div><div class="csec" data-cs="cfg">${battleCfg()}</div><div class="csec" data-cs="data">${statsPanel()}${dpsPanel()}</div></div>`})()}`}
let cSec=null;
const WPOS=[[70,232,'#7fcf7a','岚'],[160,176,'#ff9a5a','霞'],[268,214,'#ff5a3a','焚'],[300,112,'#9fdcff','渊'],[172,58,'#b78aff','魔']];
const DPOS={luoxia:[112,272],wangu:[112,138],fentian:[318,262],hanyuan:[336,62],tianwai:[230,30],zudi:[28,180],xuehe:[214,124]};
function worldMap(cur){const pts=WPOS.map(p=>p[0]+','+p[1]).join(' ');
const terr=`<g opacity=".55">
<path d="M20 262l22-34 14 18 18-40 26 56z" fill="#2f6b4a"/><path d="M48 270l18-26 16 26z" fill="#3d8059"/><path d="M70 228l4 6M58 238l3 5" stroke="#9fe0c8" stroke-width="1"/>
<path d="M118 196q42-40 84 0" fill="none" stroke="#c0603a" stroke-width="10" stroke-linecap="round" opacity=".6"/><circle cx="160" cy="160" r="10" fill="#ffb070" opacity=".5"/>
<path d="M232 240c6-14 10-6 12-18 4 10 10 8 8 20zM288 236c4-10 8-4 9-14 4 8 8 6 6 16zM256 250c3-8 6-3 7-10 3 6 6 5 4 12z" fill="#ff6a3a"/><path d="M220 252h96" stroke="#7a2a1a" stroke-width="6" stroke-linecap="round" opacity=".6"/>
<path d="M272 92l10 18-10 18-10-18zM320 96l7 13-7 13-7-13zM296 138l6 10-6 10-6-10z" fill="#bfe8ff" opacity=".8"/><path d="M262 128q38 22 76-6" fill="none" stroke="#5aa0d8" stroke-width="4" opacity=".6"/>
<circle cx="172" cy="56" r="34" fill="none" stroke="#7a4ad8" stroke-width="2" stroke-dasharray="3 5"/><circle cx="172" cy="56" r="24" fill="#2a1a4a" opacity=".7"/><path d="M150 40q22-20 44 0M146 72q26 18 52 0" fill="none" stroke="#b78aff" stroke-width="1.5"/></g>
<path d="M0 200q90-30 140 10t220-30" fill="none" stroke="#2c5e74" stroke-width="5" opacity=".5"/>`;
const dg=DGS.filter(d=>(!d.clue||S.clue)&&!d.theme).map(d=>{const [x,y]=DPOS[d.id]||[0,0],lock=S.bt<d.req;return `<g class="wmd ${lock?'lk':''}" data-go="dg" role="button" tabindex="0"><title>${d.n}${lock?' · 需'+REALMS[d.req].n:''}</title><path d="M${x} ${y-7}l7 7-7 7-7-7z"/><text x="${x}" y="${y+18}" text-anchor="middle">${d.n}</text></g>`}).join('');
const nodes=MAPS.map((mp,i)=>{const [x,y,c,g]=WPOS[i],lock=S.bt<mp.req,on=i===cur;return `<g class="wmn ${lock?'lk':''} ${on?'on':''}" ${lock?'':`data-cmap="${i}" role="button" tabindex="0"`}><title>${mp.n} · ${lock?'需'+REALMS[mp.req].n+'境界':mp.d}</title>${on?`<circle cx="${x}" cy="${y}" r="26" class="pulse" fill="none" stroke="${c}"/>`:''}<circle cx="${x}" cy="${y}" r="19" fill="#10181a" stroke="${lock?'#3a4a48':c}" stroke-width="2.5"/><text x="${x}" y="${y+7}" text-anchor="middle" class="g" fill="${lock?'#4f6360':c}">${lock?'锁':g}</text><text x="${x}" y="${y+36}" text-anchor="middle" class="n">${mp.n}</text><text x="${x}" y="${y+49}" text-anchor="middle" class="s">${lock?'需'+REALMS[mp.req].n:on?'斩妖中':'已斩 '+fmt([...mp.mons,mp.boss].reduce((a,id)=>a+(S.kills[id]||0),0))}</text></g>`}).join('');
return `<div class="wmap"><svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid meet"><defs><radialGradient id="wmbg" cx="50%" cy="55%" r="75%"><stop offset="0" stop-color="#1d3230"/><stop offset="1" stop-color="#0c1414"/></radialGradient></defs><rect width="360" height="300" rx="14" fill="url(#wmbg)"/>${terr}<polyline points="${pts}" fill="none" stroke="#e8d9a8" stroke-width="1.5" stroke-dasharray="2 6" opacity=".45"/>${dg}${nodes}<text x="14" y="22" class="tt">山海舆图</text><text x="346" y="292" text-anchor="end" class="lg">◆ 秘境　○ 斩妖之地</text></svg></div>`}
/* 妖兽属性图标 */
const MSI={hp:'<path d="M8 13.5S2 10 2 6.2A3.1 3.1 0 0 1 8 4.6a3.1 3.1 0 0 1 6 1.6C14 10 8 13.5 8 13.5z" fill="#e2483a"/>',
atk:'<path d="M12.5 1.5l2 2-7.5 7.5-2-2z" fill="#f2c063"/><path d="M4 9.5l2.5 2.5-1 1-1-1-1.8 1.8-1-1L3.5 11l-1-1z" fill="#c9a46a"/>',
def:'<path d="M8 1.5l5.5 2v4c0 3.4-2.4 5.9-5.5 7-3.1-1.1-5.5-3.6-5.5-7v-4z" fill="#7fb8f0"/><path d="M8 3.5v10" stroke="#10181a" stroke-opacity=".35"/>',
spd:'<path d="M9.5 1L3 9h4l-1 6 6.5-8.5h-4z" fill="#c890ff"/>',
weak:'<circle cx="8" cy="8" r="6" fill="none" stroke="#ff8a5a" stroke-width="1.6"/><circle cx="8" cy="8" r="2.4" fill="#ff8a5a"/>'};
const msi=k=>`<svg viewBox="0 0 16 16" class="msi">${MSI[k]}</svg>`;
const elDot=e=>`<span class="el msd" style="background:${ELC[e]||'#9fb8b0'}">${e}</span>`;
/* v0.112 五行相克画出来：克它的那一系、相克环、对当前目标的倍数 */
const keBy=e=>Object.keys(KE).find(a=>KE[a]===e);
const keArr=e=>{const a=keBy(e);return a?`<span class="kearr"${tipA(`${a}系法术克${e}：伤害 ×1.3，更易命中；${e}系法术被${KE[e]}属妖兽抵消 ×0.8`)}><i>‹</i>${elDot(a)}</span>`:''};
const keTgt=()=>C.mon||(S.act&&S.act.sk==='combat'&&!S.dgRun?MONM[S.act.id]:null);
const keTag=el=>{const m=keTgt();if(!m||!el||!ELS.includes(el)||!ELS.includes(m.el))return null;if(KE[el]===m.el)return ['seal','×1.3',`克制${m.n}（${m.el}属）`,'g','#8fe0b0'];if(KE[m.el]===el)return ['seal','×0.8',`被${m.n}（${m.el}属）克制`,'r','#ff8a6a'];return null};
function keRing(){const O=['金','木','土','水','火'],on=new Set(S.spells.slice(0,spellSlots()).map(id=>SPLM[id]).filter(x=>x&&x.k==='fa'&&ELS.includes(x.el)).map(x=>x.el)),P=O.map((e,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return [60+42*Math.cos(a),60+42*Math.sin(a)]});
 const ar=O.map((e,i)=>{const [x1,y1]=P[i],[x2,y2]=P[(i+1)%5],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,sx=x1+ux*14,sy=y1+uy*14,ex=x2-ux*16,ey=y2-uy*16;return `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${on.has(e)?ELC[e]:'#3a4a48'}" stroke-width="${on.has(e)?2.2:1.4}" marker-end="url(#kehd${on.has(e)?'1':'0'})"/>`}).join('');
 const nd=O.map((e,i)=>`<g${tipA(`${e}克${KE[e]}：${e}系法术打${KE[e]}属 ×1.3；打${keBy(e)}属 ×0.8`)}><circle cx="${P[i][0].toFixed(1)}" cy="${P[i][1].toFixed(1)}" r="12" fill="${on.has(e)?ELC[e]:'#1a2624'}" stroke="${ELC[e]}" stroke-width="1.6" opacity="${on.has(e)?1:.75}"/><text x="${P[i][0].toFixed(1)}" y="${(P[i][1]+4.5).toFixed(1)}" text-anchor="middle" font-size="13" fill="${on.has(e)?'#10181a':ELC[e]}">${e}</text></g>`).join('');
 return `<div class="kering"${tipA('五行相克：箭头指向被克的一方。克 ×1.3、被克 ×0.8，只对法术。亮着的是你招式栏里带着的法术')}><svg viewBox="0 0 120 120" width="120" height="120"><defs><marker id="kehd0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="#3a4a48"/></marker><marker id="kehd1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" fill="#cfe7e0"/></marker></defs>${ar}${nd}</svg><span class="tool">五行相克</span></div>`}
const tfChip=()=>{const v=tfHe();return `<span class="vch ${v?'g':''}"${tipA(`体法合一：炼体与炼法取低者，每十级 +${Math.round(WUK.tfh*100)}%（炼体 ${L('ti')} · 炼法 ${L('fa')}）`)}>${icon('body','#cfe7e0')}体法合一 +${pct(v)}</span>`};
function monGrid(x){const weak=Object.keys(KE).find(k=>KE[k]===x.el);const c=(k,t,v)=>`<span title="${t}">${msi(k)}<i>${t}</i><b>${v}</b></span>`;return `<span class="mgrid">${c('hp','气血',fmt(x.hp))}${c('atk','攻击',x.atk)}${c('def','防御',x.def)}${c('spd','出手',(x.spd||2.5)+'秒')}${weak?`<span title="弱点">${msi('weak')}<i>弱点</i><b>${elDot(weak)}</b></span>`:''}</span>`}
function monStats(x){const weak=Object.keys(KE).find(k=>KE[k]===x.el);return `<span class="msts"><span title="属性">${elDot(x.el)}</span><span title="气血">${msi('hp')}${fmt(x.hp)}</span><span title="攻击">${msi('atk')}${x.atk}</span><span title="防御">${msi('def')}${x.def}</span>${x.spd?`<span title="出手间隔">${msi('spd')}${x.spd}秒</span>`:''}${weak?`<span title="弱点">${msi('weak')}${elDot(weak)}</span>`:''}</span>`}
const ybPct=p=>p<.1?(p*100).toFixed(1)+'%':Math.round(p*100)+'%';
const dropChips=x=>(SPMAT[x.id]?(()=>{const [id,p]=SPMAT[x.id],it=ITEMS[id];return `<span class="dch spd" title="${it.n}：${it.d}">${icon(it.ic,it.c)}<i>${it.n}</i><em>${resPct(x,Math.round(p*100)+'%')} · 保底 ${pityLeft(x.id)}</em></span>`})():'')+(x.gd?`<span class="dch ybd" title="妖宝 · ${GEAR[x.gd[0]].n}：${fxText(GEAR[x.gd[0]].yb)}">${gArtIc(x.gd[0])}<i>妖宝 · ${GEAR[x.gd[0]].n}</i><em>${resPct(x,ybPct(x.gd[1]*(1+(B.drop||0))))}</em></span>`:'')+(x.drops||[]).map(d=>`<span class="dch" title="${ITEMS[d[0]].n}${d[2]>1?' ×'+d[2]:''} · ${resPct(x,Math.round(d[1]*100)+'%')}">${icon(ITEMS[d[0]].ic,ITEMS[d[0]].c)}<i>${ITEMS[d[0]].n}${d[2]>1?'×'+d[2]:''}</i><em>${resPct(x,Math.round(d[1]*100)+'%')}</em></span>`).join('');
let cTab='mon';
const TIERN=['','一阶','二阶','三阶','四阶','五阶','六阶'];
function penTag(x){const t=monTier(x);if(!t)return '';const p=gearPen(x);return `<span class="pen ${p.dw||p.da?'bad':'ok'}">${x.boss?'首领罡气':'妖威'} · 需${TIERN[t]}法宝${p.dw||p.da?`：${p.dw?`兵器差 ${p.dw} 阶，伤害 ×${p.out.toFixed(2)}`:''}${p.dw&&p.da?'；':''}${p.da?`法衣差 ${p.da} 阶，受伤 ×${p.inn.toFixed(2)}`:''}`:' ✓'}</span>`}
function resTag(x){if(RESX.has(x.id))return '';const l=resLv(x),n=resNext(x);return ` · <span class="rs r${l}" title="${l?`研究「${RESN[l]}」：${RESD.slice(0,l).join('；')}`:'尚未研究'}${n?`\n下一层「${RESN[l+1]}」（累计斩 ${n}）：${RESD[l]}`:''}">研究·${RESN[l]}${n?` ${fmt(resK(x.id))}/${fmt(n)}`:''}</span>`}
const CLSN={1:'轻松',2:'苦战',3:'首领',4:'妖王'};
/* 退怪标记：一直挂着，悬停看从哪只退回、为什么 */
function fbkChip(){const f=fbkNow();return f?` <em class="fbk" data-tip="${fbkTip(f)}">${f.w==='丹'?'缺丹退回':'连败退回'}</em>`:''}
function clsTag(x){return x.cls?`<em class="cls c${x.cls}">${CLSN[x.cls]}</em>`:x.boss?'<em>首领</em>':''}
function mstatTag(x){const t=mstat(x.id);return t?`<span class="pen ok" title="最近 20 只的滚动平均，不进存档">实测 · 约 ${t.sec.toFixed(1)} 秒一只${x.cls===2?`，每小时耗丹约 ${Math.round(t.ph)} 颗`:''}</span>`:''}
function dzTag(x){const z=DZK[x.id];if(!z||!S.kills[x.id])return '';const cut=dzCut(x),on=cut>0;return `<span class="pen ${on?'ok':''}" title="带着下面任意一样，受${x.n}的伤害降低，两样不叠加（取高的）：\n${z.map(([c,w])=>(DZN[c]||c.startsWith('el:')&&c.slice(3)+'系灵兽出战')+' -'+Math.round(dzW(c)*100)+'% · '+w).join('\n')}">对症 · ${z.map(([c])=>(DZN[c]||c.slice(3)+'系灵兽')+' -'+Math.round(dzW(c)*100)+'%').join(' / ')}${on?` ✓ 已带 -${Math.round(cut*100)}%`:''}</span>`}
function monCard(x,dis,inC){return `<button class="mon ${x.boss?'boss':''} ${inC&&!S.dgRun&&S.act.id===x.id?'on':''}" data-fight="${x.id}" ${dis?'disabled':''}><span class="mhd">${sprite(x)}<span><b>${x.n}</b><span class="mtag">${elDot(x.el)}属${keArr(x.el)}${clsTag(x)}</span></span></span>${monGrid(x)}${mstatTag(x)}${penTag(x)}${dzTag(x)}<span class="mlb">掉落</span><span class="dchs">${dropChips(x)}${SPL.filter(y=>y.boss===x.id).map(y=>`<span class="dch" title="《${y.n}》 · ${Math.round(y.p*100)}%">${icon('book','#e8c56a')}<i>《${y.n}》</i><em>${Math.round(y.p*100)}%</em></span>`).join('')}</span><small class="mk">已斩 ${fmt(S.kills[x.id]||0)}${resTag(x)}</small></button>`}
function mapPick(inC){
const cur=inC&&!S.dgRun?MAPS.findIndex(mp=>[...mp.mons,mp.boss].includes(S.act.id)):-1;
const sel=S.cmap!=null?S.cmap:cur;
if(sel<0||!MAPS[sel]){const hidM=MAPS.filter(mp=>mp.req>S.bt).length;return `<h4>选择地点</h4><div class="maps">${MAPS.map((mp,i)=>{if(mp.req>S.bt)return '';const lock=S.bt<mp.req,all=[...mp.mons,mp.boss];return `<button class="mapc ${i===cur?'on':''}" data-cmap="${i}" ${lock?'disabled':''}><b>${mp.n}${i===cur?' · 斩妖中':''}</b><small>${lock?`需${REALMS[mp.req].n}境界`:mp.d}</small><span class="mini">${all.map(id=>sprite(MONM[id])).join('')}</span><small>妖兽 ${mp.mons.length} · 首领 ${MONM[mp.boss].n}${lock?'':` · 已斩 ${fmt(all.reduce((a,id)=>a+(S.kills[id]||0),0))}`}</small></button>`}).join('')}</div>${hidM?`<p class="nxtr">突破到${NEXTN()}后，还有 ${hidM} 处斩妖之地开放。</p>`:''}`}
const mp=MAPS[sel],lock=S.bt<mp.req;
return `<div class="maphd"><button class="btn sm" data-cmap="-1">‹ 地点</button><h4>${mp.n}<span class="tool"> · ${lock?`需${REALMS[mp.req].n}境界`:mp.d}</span></h4></div>
<div class="catbar"><button class="zchip ${cTab!=='boss'?'on':''}" data-mtab="mon">妖兽</button><button class="zchip ${cTab==='boss'?'on':''}" data-mtab="boss">首领挑战 <small>${bossOk(mp)?'已现身':Math.min(mapKills(mp),BOSSN)+'/'+BOSSN}</small></button></div>
${cTab==='boss'?(()=>{const k=mapKills(mp),ok=bossOk(mp);return `<ul class="tl"><li>首领镇守一方，不在寻常斩妖之列</li><li>在此地斩杀妖兽满 ${BOSSN} 只，首领才会现身；斩了首领要重新攒${ok?' · 已现身 ✓':`（${bossC(mp)}/${BOSSN}）`}</li><li>挑战首领后会自动转斩本地妖兽，攒满了自动再战首领</li></ul><div class="mons">${monCard(MONM[mp.boss],lock||!ok,inC)}</div>`})():`<div class="mons">${mp.mons.map(id=>monCard(MONM[id],lock,inC)).join('')}</div>`}</div>`}
/* 战斗状态图标：k 图标形状，c 颜色 */
const STI={zhen:['fist','#e8b06a'],pojia:['palm','#d9b07a'],shiheng:['kick','#e8c56a'],jianhen:['sword','#e8f6ff'],down:['kick','#ffd76a'],jieshi:['step','#9fe0c8'],burn:['ball','#ff8a3a'],poison:['vine','#7fcf7a'],shock:['bolt','#ffe07a'],chill:['shard','#9cc8ff'],frozen:['shard','#e6f6ff'],stun:['soul','#c890ff'],chain:['circle','#e8c56a'],imm:['ring','#9fb8b0'],msh:['ring','#d9b07a'],sh:['ring','#7fb8f0'],jy:['sword','#e8f6ff'],armor:['ring','#d8c8a8'],shell:['circle','#7ff0d0'],rage:['ball','#ff4a4a'],zy:['fist','#e8b06a'],tx:['ring','#7fb8f0']};
const stChip=(k,t,n,tip)=>`<span class="stc" title="${tip||t}"><svg viewBox="0 0 32 32">${(MVG[STI[k][0]]||MVG.ball)(STI[k][1])}</svg>${t}${n!=null&&n!==''?`<b>${n}</b>`:''}</span>`;
function cdRow(){const n=spellSlots();return `<div class="cdr">${Array.from({length:n},(_,i)=>{const id=S.spells[i],x=id&&SPLM[id];return x&&S.spl.includes(id)?`<button class="cdi" data-cdi="${i}" id="cdi${i}" aria-label="${x.n}">${moveIcon(x)}<i class="cdm" id="cdm${i}"></i><b id="cds${i}"></b></button>`:`<span class="cdi emp"></span>`}).join('')}</div>`}
function combatPanel(m,cm){
return `<div class="arena"><div class="fig"><h3>你</h3><div class="row"><span>气血</span><span id="phpt">${Math.ceil(S.hp)} / ${maxHp()}</span></div>${bar(S.hp/maxHp()*100,'php','hp')}<div class="row"><span>灵力</span><span id="pmpt">${Math.floor(S.mp)} / ${maxMp()}</span></div>${bar(S.mp/maxMp()*100,'pmp','mp')}<div class="row"><span>战意</span><span id="pzyt">${Math.floor(C.zy||0)} / ${zyMax()}</span></div>${bar((C.zy||0)/zyMax()*100,'pzy','zy')}<div class="row"><span id="pbsn">${(BSM[C.bsCur]||BSM[curBsId()]).n}</span><span id="pbst"></span></div>${bar(0,'pt','tm')}${cdRow()}<div class="pst" id="pst"></div></div>
<div class="fig">${cm?`<h3>${cm.n}</h3>${monStats(cm)}<p class="tool">${monInfo(cm)}</p><div class="dchs">${dropChips(cm)||'<span class="tool">无掉落</span>'}</div><p class="tool">灵石 ${cm.gold[0]}~${cm.gold[1]}${killXpS(cm)?` · 斩之得修为 ${fmt(Math.round(killXpS(cm)))}`:''}</p><div class="row"><span>气血</span><span id="mhpt"></span></div>${bar(C.mhp/cm.hp*100,'mhp','hp')}<div class="row"><span id="mst"></span><span>间隔 ${cm.spd} 秒</span></div>${bar(0,'mt','tm')}${BOSSM[cm.id]&&BOSSM[cm.id].cn?`<div id="mcw" class="mcw" hidden><div class="row"><span id="mcn"></span><span id="mcs"></span></div>${bar(0,'mcb','cast')}</div>`:''}`:m?`<p class="empty">${m.n}正在逼近……</p>`:S.act&&S.act.sk==='combat'?'<p class="empty">……</p>':'<p class="empty">选择妖兽或秘境开始。</p>'}</div></div>`}
/* ---------- 妖王（规格 09A） ---------- */
function ywChips(){const Y=C.yw,y=ywCur();if(!Y||!y)return [];const t=C.ft||0;return [Y.bl?stChip('burn','流血',Y.bl,`每层每秒掉 ${pct(y.mech.bleed)} 气血；服回复丹清 ${y.mech.pillClr} 层`):'',Y.sh>0?stChip('sh','水盾',fmt(Math.round(Y.sh)),`先挡伤害；有盾时它攻击 +${pct(y.mech.shAtk)}；攻击符打盾 ×${y.mech.fuK}`):'',Y.hun.length?stChip('stun','分魂',Y.hun.length,`本体受伤 -${pct(y.mech.hunCut)}；灵兽、战傀优先打分魂`):'',y.mech.dual&&ywDualOn()?stChip('chain','法武交加','',`法术状态与武技状态同在，受到伤害 +${pct(y.mech.dual)}`):'',Y.zs?stChip('burn','灼身',Y.zs,`每层每秒掉 ${pct(y.mech.burnP)} 气血；每 ${y.mech.detEvery} 秒引爆`):'',y.mech.jsMax?stChip('chain','剑势',Y.js||0,`满 ${y.mech.jsMax} 层后下一剑 ×${y.mech.jsMul}`):'',Y.xh?stChip('rage','血河','',`下一击 ×${y.mech.xhMul} 并吸血`):'',Y.rage?stChip('rage','狂暴','×'+ywRageM(),`攻击 ×3 起，每 ${y.mech.rageStep||10} 秒再 +1 倍；不再受 60% 单次上限`):stChip('rage','狂暴倒数',Math.max(0,Math.ceil(y.rage-t))+'秒',`开战 ${y.rage} 秒后攻击 ×3，每 ${y.mech.rageStep||10} 秒再 +1 倍`)]}
function ywCard(y,on){const m=MONM[y.id],mp=MAPS[y.map],w=ywWhy(y),n=S.kills[y.id]||0,cur=on&&S.act.id===y.id,shown=S.bt>=mp.req;
const yin=y.yin.map(([k,q])=>`<span class="dch ${has(k,q)?'':'no'}" title="${ITEMS[k].n}：${ITEMS[k].d||''}">${icon(ITEMS[k].ic,ITEMS[k].c)}<i>${ITEMS[k].n}</i><em>${fmt(S.bank[k]||0)}/${q}</em></span>`).join('')+`<span class="dch ${S.gold>=YWYIN[y.map]?'':'no'}" title="一小时的同阶收入">${icon('coin','#f2c063')}<i>灵石</i><em>${fmt(YWYIN[y.map])}</em></span>`;
return `<button class="mon boss ${cur?'on':''}" data-yw="${y.id}" ${w&&!cur?'disabled':''} data-tipk="mon:${y.id}">
<span class="mhd">${sprite(m)}<span><b>${y.n}</b><span class="mtag">${elDot(m.el)}属${keArr(m.el)}<em class="cls c3">${mp.n}</em></span></span></span>${shown?monGrid(m):''}
${shown?`<span class="vchips"><span class="vch y"${tipA(`机制：${y.tip}`)}>${icon('seal','#ffd76a')}${y.tip.split(/[：；，]/)[0]}</span></span>`:'<small class="tool">境界不够，看不清它的底细</small>'}
${ywOpen(y)?`<span class="mlb">引子（每次挑战）</span><span class="dchs">${yin}</span>`:''}
<span class="mlb">首破</span><span class="dchs"><span class="dch">${icon('book','#e8c56a')}<i>《${GFM[y.gf].n}》</i><em>${S.gf.includes(y.gf)?'已得':'功法'}</em></span><span class="dch">${icon('slip','#ff9a3a')}<i>${ITEMS[y.pu].n}</i><em>${has(y.pu)?'已得':'器谱'}</em></span><span class="dch" title="角色大境界不高于${REALMS[mp.req].n}时首破，另给道心并记入见闻录">${icon('seal','#c890ff')}<i>同阶首破 道心 ${YWDX[y.map]}</i><em>${(S.meta.ywT||{})[y.i]?'见闻录已记':S.bt>mp.req?'已越阶':''}</em></span></span>
<span class="mlb">之后每次</span><span class="dchs"><span class="dch">${icon(ITEMS['by_'+mp.boss].ic,ITEMS['by_'+mp.boss].c)}<i>${ITEMS['by_'+mp.boss].n}×3</i></span><span class="dch">${icon(ITEMS[y.sui].ic,ITEMS[y.sui].c)}<i>${ITEMS[y.sui].n}</i><em>每第三次</em></span></span>
<small class="mk">${cur?'挑战中 · 再点撤离':w?w:`已胜 ${n} 次 · 点此献上引子挑战`}</small></button>`}
function vYw(){const on=!!(S.act&&S.act.sk==='combat'&&MONM[S.act.id]&&MONM[S.act.id].yw);
return `<div class="sh"><span class="big">${icon('cross','#ff6a3a')}</span><div><h2>妖王</h2><ul class="tl"><li>每张地图一只，本图首领本世斩满 ${YWOPEN} 次后开启</li><li>每次挑战献上一份引子；胜负都只打这一场</li><li>各有独门本事，准备不对路很难打过；拖久了会狂暴</li><li>不挑战境界：越阶回来打也行，同阶首破另有道心；闭关时不挑战</li></ul></div></div>
${on?combatPanel(curMon(),C.mon)+`<div class="ctrl"><button class="btn pri" data-stop="1">撤离</button></div>`:''}
<div class="mons">${YW.map(y=>ywCard(y,on)).join('')}</div>${battleCfg()}`}
function vDg(){const inC=S.act&&S.act.sk==='combat';
/* v0.98.1 秘境列表排在场景画下面第一块（闯关中先显示战况），斗法配置和说明挪到列表后面 */
return `${S.dgRun?combatPanel(curMon(),C.mon)+lootBox()+`<div class="ctrl"><b>${DGS.find(d=>d.id===S.dgRun.id).n}</b><span>第 ${S.dgRun.i+1} 关</span><button class="btn pri" data-stop="1">撤离</button></div>`:''}
<div class="shop dgg">${DGS.filter(d=>(!d.clue||S.clue)&&(!d.key||has(d.key))&&d.req<=S.bt).map(d=>{const on=S.dgRun&&S.dgRun.id===d.id,lock=S.bt<d.req;return `<div class="fig dgk ${on?'on':''}"><div class="top">${icon('portal',d.clue?'#b3261e':d.theme?'#f2b632':'#c890ff')}<div${tipA(d.d)}><h3>${d.n}</h3><span class="row">需${REALMS[d.req].n} · 通关 ${S.dgc.clears[d.id]||0}</span></div></div>
<div class="waves">${d.list.map(id=>`<span>${sprite(MONM[id])}</span>`).join('')}</div>
${dgChips(d)}
<div class="dgft"><button class="btn ${on?'':'pri'}" data-tipk="dg:${d.id}" data-dg="${d.id}" ${(lock||!has('lf'+(d.req+1)))&&!on?'disabled':''}>${on?'退出':'进入'}</button>${dgLf(d)}</div></div>`}).join('')}</div>
${battleCfg()}${statsPanel()}${dpsPanel()}
<div class="sh"><span class="big">${icon('portal','#c890ff')}</span><div><h2>秘境</h2><ul class="tl"><li>连闯数关，最后是首领</li><li>中途倒下，已得的东西保留</li><li>神识够高能发现隐藏关卡；坐骑加快闯关</li></ul></div></div>`}

/* ---------- 宗门 ---------- */
const SECTLOC=[['dian','宗门大殿',180,62,'殿','晋升、宗主之位'],['renwu','差事堂',84,128,'差','接取宗门差事换贡献'],['baoku','宝库',276,128,'宝','用贡献兑换宝物'],['yanwu','演武场',112,212,'武','宗门小比 / 大比',1],['feng','拜师',250,214,'峰','拜师',1],['waiwu','外务堂',300,58,'务','带外门弟子外出办差',2],['shanmen','山门',180,262,'门','自立门户']];
function sectMap(tab){const s=S.sect;
const lines=SECTLOC.map(([k,,x,y])=>`<line x1="180" y1="150" x2="${x}" y2="${y}" stroke="#e8d9a8" stroke-width="1.2" stroke-dasharray="2 5" opacity=".35"/>`).join('');
const terr=`<g opacity=".5"><path d="M0 120l40-50 30 34 40-66 40 60 30-30 40 40 40-70 50 60 50-40 0 60z" fill="#1f3d36"/><path d="M0 300V250q90-30 180 0t180-10v60z" fill="#173230"/><path d="M150 300q30-40 30-80" fill="none" stroke="#e8d9a8" stroke-width="10" opacity=".25"/><circle cx="60" cy="40" r="2" fill="#e8d9a8"/><circle cx="320" cy="200" r="2" fill="#e8d9a8"/></g><path d="M0 172q70 20 120-6t240 10" fill="none" stroke="#2c5e74" stroke-width="4" opacity=".45"/>`;
const nodes=SECTLOC.map(([k,n,x,y,g,d,rk])=>{const lock=rk&&s.rank<rk,on=tab===k;return `<g class="wmn ${lock?'lk':''} ${on?'on':''}" ${lock?'':`data-stab="${k}" role="button" tabindex="0"`}><title>${n} · ${lock?'需'+RANKS[rk].n:d}</title>${on?`<circle cx="${x}" cy="${y}" r="25" class="pulse" fill="none" stroke="#f2d36b"/>`:''}<rect x="${x-19}" y="${y-19}" width="38" height="38" rx="9" fill="#10181a" stroke="${lock?'#3a4a48':on?'#f2d36b':'#2f8f7a'}" stroke-width="2.5"/><text x="${x}" y="${y+7}" text-anchor="middle" class="g" fill="${lock?'#4f6360':on?'#f2d36b':'#9fe0c8'}">${lock?'锁':g}</text><text x="${x}" y="${y+35}" text-anchor="middle" class="n">${n}</text>${lock?`<text x="${x}" y="${y+47}" text-anchor="middle" class="s">需${RANKS[rk].n}</text>`:''}</g>`}).join('');
return `<div class="wmap"><svg viewBox="0 0 360 300"><rect width="360" height="300" rx="14" fill="url(#wmbg)"/><defs><radialGradient id="wmbg" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#1d3230"/><stop offset="1" stop-color="#0c1414"/></radialGradient></defs>${terr}${lines}<circle cx="180" cy="150" r="5" fill="#e8d9a8" opacity=".6"/>${nodes}<text x="14" y="22" class="tt">青岚宗</text></svg></div>`}
function sectVault(x){const m=new Map(VBASE);(x.v||[]).forEach(([id,c])=>m.set(id,c));return [...m.entries()]}
function sectCard(x){const why=sectReq(x),aff=x.el&&S.root.includes(x.el),ms=MASTERS.filter(m=>m.sect===x.id);
return `<div class="fig sectc" style="--c:${x.c}"><div class="top">${icon('flag',x.c)}<div><h3>${x.n}</h3><span class="row">${x.tag}</span></div></div><p>${x.d}</p>
<div class="fxr"><span class="fxl">门人</span>${fxChips(x.b)}</div>
${x.el?`<div class="fxr"><span class="fxl">亲和</span><span class="zchip zwp ${aff?'on':''}">${x.el}灵根 · ${fxText(sectAff(x))}${aff?' ✓':''}</span></div>`:''}
<div class="fxr"><span class="fxl">师承</span>${ms.map(m=>`<span class="zchip">${m.n}</span>`).join('')}</div>
<div class="fxr"><span class="fxl">考核</span><span class="zchip ${why?'':'on'}">${sectReqTxt(x)}${why?'':' ✓'}</span></div>
${why?`<p class="tool">${why}</p>`:''}<div><button class="btn pri" data-join="${x.id}" ${why?'disabled':''}>拜入${x.n}</button></div></div>`}
/* 宗门专属玩法 */
function jzArt(z){const L=Math.min(z.L,JZMAX),sw=(x,y,h,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0v-${h}" stroke="${c}" stroke-width="2.4"/><path d="M-5 -${h*.28}h10" stroke="#6a5a3a" stroke-width="2.4"/><path d="M0 -${h}l-1.6 4h3.2z" fill="${c}"/></g>`;
let tiers='';for(let i=0;i<JZMAX;i++){const n=i+1,y=210-i*19,w=300-i*28,done=n<z.L,cur=n===z.L;tiers+=`<path d="M${180-w/2} ${y}h${w}l-10 -15h-${w-20}z" fill="${cur?'#3a4a5a':done?'#2a3440':'#1c2228'}" stroke="${cur?'#bfe8ff':done?'#5a7080':'#2a3238'}" stroke-width="${cur?1.6:1}"/>`;
for(let k=0;k<Math.max(2,9-i);k++){const x=180-w/2+14+k*((w-28)/Math.max(1,8-i)),r=((k*37+i*11)%30)-15;tiers+=sw(x,y-6,10+((k+i)%3)*3,r,done?'#a8c8e0':'#5a6a74')}
tiers+=`<text x="${180+w/2+6}" y="${y-4}" class="jzn ${cur?'on':''}">${['一','二','三','四','五','六','七','八','九'][i]}</text>`}
const g=jzBm(),fl=z.in&&g;
return `<svg class="jzsvg" viewBox="0 0 360 230"><defs><radialGradient id="jzbg" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="#26323c"/><stop offset="1" stop-color="#0c1014"/></radialGradient><radialGradient id="jzgl"><stop offset="0" stop-color="#bfe8ff" stop-opacity=".9"/><stop offset="1" stop-color="#bfe8ff" stop-opacity="0"/></radialGradient></defs><rect width="360" height="230" rx="12" fill="url(#jzbg)"/>
<path d="M0 120l40-40 30 20 40-50 30 30 20-20 40 40 30-30 50 50 40-30 40 40V230H0z" fill="#141a20"/>${tiers}
${fl?`<g class="jzsw"><circle cx="180" cy="${200-(L-1)*19-40}" r="34" fill="url(#jzgl)"/><g transform="translate(180 ${200-(L-1)*19-18})">${sw(0,0,46,0,'#e8f6ff')}</g></g>${Array.from({length:10},(_,i)=>`<circle class="jzq" cx="${150+i*6}" cy="${200-(L-1)*19}" r="1.6" fill="#bfe8ff" style="animation-delay:${(i*.37).toFixed(2)}s"/>`).join('')}`:''}
<text x="14" y="22" class="jzt">剑冢</text></svg>`}
function jzPanel(){const z=jzS(),w=jzWhy(),g=jzBm(),c=jzCap(Math.min(z.L,JZMAX)),b=jzB(),full=z.jy>=c,done=z.L>JZMAX;
return `<div class="jzp"><div class="jzl">${jzArt(z)}</div><div class="jzr"><h3>剑冢 · ${done?'九层已破':`第${['一','二','三','四','五','六','七','八','九'][z.L-1]}层`}</h3>
${w?`<p class="tno">${w}</p>`:`<p>${z.in?'正在温养':'剑在手中'}：<b style="color:${QC[g.q]}">${gName(g)}</b></p>`}
<div class="jzbar"><i style="width:${(clamp(z.jy/c,0,1)*100).toFixed(1)}%"></i><span>剑意 <b id="jzjy">${fmt(Math.floor(z.jy))}</b> / ${fmt(c)}</span></div>
<p class="tool">${z.in&&!full?`每小时 +${fmt(jzRate())}，约 ${tFmt((c-z.jy)/jzRate()*3600)} 满`:full&&!done?'剑意已满，挑战守灵后上限才会提高':z.in?'':`温养时每小时 +${fmt(jzRate())}（剑品越高越快）`}</p>
<div class="jzfx"><span>攻击（近战与武技）<b>+${pct(b.melee)}</b></span><span>暴击 <b>+${pct(b.crit)}</b></span><span>飞剑御法 <b>+${pct(b.sp)}</b></span><span>兵器斩雷 <b>+${pct(b.cut)}</b></span></div>
<p class="tool">加成随剑意增长，出剑后也一直有效。温养期间兵器不在身边：飞剑御法、渡劫斩雷暂停。</p>
<div class="acts"><button class="btn ${z.in?'':'pri'}" data-jzin="1" ${w&&!z.in?'disabled':''}>${z.in?'出剑':'入冢温养'}</button><button class="btn gold" data-jzgo="1" ${w||done||!full||z.in?'disabled':''}>挑战第${['一','二','三','四','五','六','七','八','九'][Math.min(z.L,JZMAX)-1]}层守灵</button></div>
${!done?(()=>{const m=jzGuard(Math.min(z.L,JZMAX));return `<p class="tool">守灵：气血 ${fmt(m.hp)} · 攻 ${m.atk} · 防 ${m.def} · 金。胜则得灵晶 ×${z.L}</p>`})():''}</div></div>`}
function dfArt(){const lit=S.act&&S.act.sk==='alch';return `<svg class="dfsvg" viewBox="0 0 720 150"><defs><radialGradient id="dfbg" cx="50%" cy="60%" r="80%"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#140c08"/></radialGradient><linearGradient id="dfcu" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c8904a"/><stop offset="1" stop-color="#6a4220"/></linearGradient></defs><rect width="720" height="150" rx="12" fill="url(#dfbg)"/><g transform="translate(180 0)">
${[[40,40,-8],[300,34,6],[70,96,4],[286,96,-5]].map(([x,y,r],i)=>`<g class="dfsc" style="animation-delay:${i*.7}s" transform="translate(${x} ${y}) rotate(${r})"><rect x="-22" y="-12" width="44" height="24" rx="2" fill="#e8d8b0" stroke="#8a6a3a"/><path d="M-16 -5h32M-16 0h26M-16 5h30" stroke="#8a6a3a" stroke-width="1"/><rect x="-26" y="-13" width="4" height="26" rx="2" fill="#6a4220"/><rect x="22" y="-13" width="4" height="26" rx="2" fill="#6a4220"/></g>`).join('')}
<g transform="translate(180 118)">${lit?`<g class="dffl">${[-22,-8,6,20].map((x,i)=>`<path d="M${x} 14c-6-10 2-14 0-24 8 8 10 16 4 24z" fill="${i%2?'#ffb03a':'#ff7a2a'}" opacity=".9"/>`).join('')}</g>`:''}<path d="M-40 -38h80l-8 40h-64z" fill="url(#dfcu)" stroke="#3a2416" stroke-width="2"/><path d="M-46 -42h92v6h-92z" fill="#a8743a" stroke="#3a2416" stroke-width="2"/><path d="M-30 2l-6 14M30 2l6 14M0 2v14" stroke="#6a4220" stroke-width="5" stroke-linecap="round"/><path d="M-50 -30c-10 0-10 14 0 14M50 -30c10 0 10 14 0 14" stroke="#a8743a" stroke-width="4" fill="none"/><text y="-14" text-anchor="middle" font-size="16" fill="#3a2416" font-weight="900">丹</text>
${lit?Array.from({length:6},(_,i)=>`<circle class="dfsm" cx="${-20+i*8}" cy="-46" r="${5+i%3*2}" fill="#d8c8b0" opacity=".25" style="animation-delay:${(i*.45).toFixed(2)}s"/>`).join(''):''}</g></g><text x="14" y="22" class="dft">丹方参悟</text></svg>`}
function dfPanel(){const on=dfOn(),why=on?'':!inSect()||S.sect.id!=='dd'?'丹鼎谷门人方可参悟丹方':S.sect.rank<1?'内门弟子方可参悟丹方':'';
const D=S.dfy||{},all=(ACT.alch||[]).filter(a=>a.out&&(L('alch')>=a.lv||D[a.id])).sort((x,y)=>(D[y.id]||0)-(D[x.id]||0)||y.lv-x.lv),list=S.dfAll?all:all.slice(0,Math.max(6,all.filter(a=>D[a.id]).length));
const fx=l=>{const e=DFE[l],o=[];if(e.burn<1)o.push(`炸炉 -${pct(1-e.burn)}`);if(e.save)o.push(`${pct(e.save)} 不耗材料`);if(e.more)o.push(`${pct(e.more)} 多出一炉`);if(e.xp)o.push(`经验 +${pct(e.xp)}`);return o.join(' · ')||'暂无'};
return `<div class="dfp">${dfArt()}${why?`<p class="tool"><span class="tno">${why}</span></p>`:vInfo('每炼成一炉得 1 点心得，炸炉也得 2 点（失败亦是心得）；弟子与傀儡代炼得一半。心得够了，这张丹方就升一层。')}
<div class="dfl">${list.map(a=>{const p=(S.dfy||{})[a.id]||0,l=dfLv(a.id),nx=DFT[l],p0=l?DFT[l-1]:0,o=Object.keys(a.out)[0],it=ITEMS[o];return `<div class="dfc ${l>=5?'max':''}"><div class="row">${icon(it.ic,it.c)}<b>${it.n}</b><span class="dfst">${'◆'.repeat(l)}<i>${'◇'.repeat(5-l)}</i></span></div><small class="dfln">${DFN[l]}${l<5?` · 心得 ${fmt(Math.floor(p))}/${nx}`:''}</small><div class="dfbar"><i style="width:${l>=5?100:(clamp((p-p0)/(nx-p0),0,1)*100).toFixed(1)}%"></i></div><small>${fx(l)}</small>${l<5?`<small class="tool">下一层「${DFN[l+1]}」：${fx(l+1)}</small>`:''}</div>`}).join('')||'<p class="tool">炼丹术还没学会任何丹方。</p>'}</div>${all.length>list.length||S.dfAll?`<button class="btn sm" data-dfall="1">${S.dfAll?'只看参悟中的丹方':`展开全部 ${all.length} 张丹方`}</button>`:''}</div>`}
function sWhy(id,n){if(ccP(id))return '';return !inSect()||S.sect.id!==id?`${n}门人方可修行`:S.sect.rank<1?'内门弟子起方可修行':''}
function qlPanel(){const why=sWhy('ql','青岚宗'),mn=Math.min(...Object.keys(QLF).map(qlLv));
return `<div class="rlm cmp">${why?`<p class="tool"><span class="tno">${why}</span></p>`:vInfo('青岚三峰并立。做对应的事就在那一峰积累修行，每峰五层；三峰同修，最低那一峰每层再给全部经验 +2%。离开青岚宗后修行保留，加成要回来才生效。')}<div class="rwt">${Object.entries(QLF).map(([k,f])=>{const p=(S.qlf||{})[k]||0,l=qlLv(k),nx=QLT[l],p0=l?QLT[l-1]:0;return `<div class="rwb ${l>=5?'on':''}"><div class="rwh"><b>${f.n}</b><span class="tool">第 ${l}/5 层${l<5?` · ${fmt(Math.floor(p))}/${fmt(nx)}`:''}</span></div>${bar(l>=5?100:clamp((p-p0)/(nx-p0),0,1)*100)}<p class="tool">${f.sk}积累修行 · 每层 ${fxText(f.b)}${l?` · 已得 ${fxText(Object.fromEntries(Object.entries(f.b).map(([a,v])=>[a,v*l])))}`:''}</p></div>`}).join('')}<div class="rwb king ${mn>=5?'on':''}"><div class="rwh"><b>三峰同修</b><span class="tool">最低 ${mn} 层 · 全部经验 +${mn*2}%</span></div></div></div></div>`}
function wfPanel(){const why=sWhy('wf','万符门'),l=wfLv(),p=S.wfr||0,nx=WFT[l],p0=l?WFT[l-1]:0;
return `<div class="rlm cmp">${why?`<p class="tool"><span class="tno">${why}</span></p>`:vInfo('每制成一张符得 1 点研究，战斗中用掉一张符得 2 点（代劳减半）。研究够了符文领悟更深一层，效果累加。离开万符门后研究保留，加成要回来才生效。')}<div class="row"><h3>${WFN[l]}</h3><span>${l<5?`研究 ${fmt(Math.floor(p))}/${fmt(nx)}`:'已至圆满'}</span></div>${bar(l>=5?100:clamp((p-p0)/(nx-p0),0,1)*100)}<div class="steps">${WFN.slice(1).map((n,i)=>`<span class="${i<l?'d':i===l?'c':''}" title="${fxText(WFB[i])}">${n}</span>`).join('')}</div><ul class="tl tool">${WFB.map((b,i)=>`<li class="${i<l?'':'dim'}">${i<l?'✓ ':''}${WFN[i+1]}（${fmt(WFT[i])}）：${fxText(b)}</li>`).join('')}</ul></div>`}
function ylPanel(){const why=sWhy('yl','御灵山'),q=S.ylq||{},sp=[...new Set([...S.beasts.map(b=>b.sp),...Object.keys(q)])].filter(x=>MONM[x]);
return `<div class="rlm cmp">${why?`<p class="tool"><span class="tno">${why}</span></p>`:vInfo('御灵山以契约御兽。每种灵兽单独积累契约：出战时每次出手 +1，御兽练习时出战灵兽各 +3，喂养 +5。契约越深，这种灵兽越强。离开御灵山后契约保留，加成要回来才生效。')}${sp.length?`<div class="rwt">${sp.map(s=>{const p=q[s]||0,l=ylqLv(s),nx=YLQT[l],p0=l?YLQT[l-1]:0;return `<div class="rwb"><div class="row"><b>${MONM[s].n}</b><span>${YLQN[l]}${l<5?` · ${fmt(Math.floor(p))}/${fmt(nx)}`:''}</span></div>${bar(l>=5?100:clamp((p-p0)/(nx-p0),0,1)*100)}<p class="tool">${(()=>{const D=YLQD.map((x,i)=>i===4?x.replace('此系（妖兽五行）',(MONM[s].el||'')+'系'):x);return (l?`已得：${D.slice(0,l).join('；')}`:'尚未结契')+(l<5?`<br>下一层「${YLQN[l+1]}」：${D[l]}`:'')})()}</p></div>`}).join('')}</div>`:'<p class="tool">还没有灵兽。斩妖时带御兽符收服一只，出战后就开始积累契约。</p>'}<ul class="tl tool">${YLQN.slice(1).map((n,i)=>`<li>${n}（${fmt(YLQT[i])}）：${YLQD[i]}</li>`).join('')}</ul></div>`}
const SECTPLAY={tj:()=>`<h4>剑冢</h4>${jzPanel()}`,dd:()=>`<h4>丹方参悟</h4>${dfPanel()}`,ql:()=>`<h4>三峰轮修</h4>${qlPanel()}`,wf:()=>`<h4>符文研究</h4>${wfPanel()}`,yl:()=>`<h4>灵兽契约</h4>${ylPanel()}`};
function vSect(){
const s=S.sect,t=S.meta.town,x=curSect();
const pg=S.bt>=CCOPEN[0]?(S.sectPg||'main'):'main',tabs=S.bt>=CCOPEN[0]?`<div class="tabs" role="tablist"><button role="tab" class="${pg==='main'?'on':''}" data-spg="main">${t&&s.own?'自建宗门':inSect()?'本宗':'拜山'}</button><button role="tab" class="${pg==='cc'?'on':''}" data-spg="cc">诸宗传承</button></div>`:'';
if(pg==='cc')return `<div class="sh"><span class="big">${icon('flag','#c0303a')}</span><div><h2>诸宗传承</h2><ul class="tl"><li>金丹起可上门夺取各宗传承：真传弟子（兵器谱）→ 传功长老（一招一方）→ 宗主（专属玩法），必须按顺序打</li><li>论道：先献礼、打完冷却 2 小时，没有后果；强夺：不献礼、可连打、每场多拿一件宝库藏品，但会被记仇，此宗山门与宝库对你关闭</li><li>一世最多夺 ${CCMAX} 家，转世清空；自建宗门后会有被夺之宗来犯，守不住就封存一份</li></ul></div></div>${tabs}${ccPanel()}`;
if(t&&s.own)return `<div class="sh"><span class="big">${icon('flag','#2f8f7a')}</span><div><h2>${t.name}</h2><p>你是一宗之主。</p></div></div>`+tabs+vTown(t);
if(!inSect()){let h=`<div class="sh"><span class="big">${icon('flag','#2f8f7a')}</span><div><h2>拜山入宗</h2><ul class="tl"><li>每个宗门擅长的方向不同，门人加成、师父、藏经阁、宝库、差事都不一样</li><li>灵根和宗门亲和另有加成（多为全部经验 +3%）</li><li>可以改投他宗，但身份和贡献清零，叛出的宗门不会再收你</li></ul></div></div>`;
h+=tabs+`<div class="shop sectg">${SECTS.map(sectCard).join('')}</div>`;
if(S.bt>=2)h+=`<div class="ctrl"><span>或者不入任何宗门，自立门户，在大地图上开宗立派。</span><button class="btn" data-zili="1">自立门户</button></div>`;return h}
let h=`<div class="sh"><span class="big">${icon('flag',x.c)}</span><div><h2>${x.n} <span class="tool">${x.tag}</span></h2><p>身份 <b>${RANKS[s.rank].n}</b> · 可用贡献 ${fmt(s.contrib)} · 累计 ${fmt(s.ctotal)}</p><div class="fxr"><span class="fxl">门人</span>${fxChips(x.b)}${x.el&&S.root.includes(x.el)?`<span class="zchip on" data-tip="${x.el}灵根亲和：${fxText(sectAff(x))}">${x.el}灵根亲和</span>`:''}</div></div></div>`;
h+=tabs;if(SECTPLAY[x.id])h+=SECTPLAY[x.id]();
for(const [tab,nm,,,,,rk] of SECTLOC){if(rk&&s.rank<rk)continue;h+=`<h4>${nm}</h4>`;
if(tab==='dian'){h+=`<div class="ctrl">${s.rank<4?`<span>晋升${RANKS[s.rank+1].n}：累计贡献 ${fmt(RANKS[s.rank+1].at)}，境界${REALMS[RANKS[s.rank+1].bt].n}</span><button class="btn gold" data-promote="1" ${canPromote()?'':'disabled'}>晋升</button>`:'<span>你已是长老。</span>'}</div>`;
if(s.rank>=3)h+=`<p class="tool">${s.rank>=4?'长老':'执事'}每 10 分钟自动得 ${s.rank>=4?50:20} 贡献。</p>`;
if(s.rank>=4)h+=`<div class="rlm cmp"><div><p>宗主之位</p><p>继任：累计贡献 15000 并在宗门大比中击败首席。</p><button class="btn gold" data-jiren="1" ${s.ctotal>=15000&&S.bt>=4?'':'disabled'}>挑战大比首席</button></div><div><p>篡位：拉拢 3 位长老（每位 1500 贡献，已拉拢 ${s.faction}），然后逼宫。</p><button class="btn" data-faction="1" ${s.contrib>=1500&&s.faction<3?'':'disabled'}>拉拢一位长老</button> <button class="btn pri" data-cuan="1" ${s.faction>=3?'':'disabled'}>逼宫</button></div></div>`;
}
if(tab==='renwu'){h+=`<div class="shop">${s.q.map((q,i)=>{const p=qProg(q),done=p>=q.n,isI=q.t==='item',nm=isI?ITEMS[q.id].n:MONM[q.id].n;return `<div class="fig"><h3>${isI?'上交':'斩杀'} ${nm} ×${q.n}</h3><span class="row">进度 ${fmt(Math.min(p,q.n))}/${q.n}</span>${bar(Math.min(1,p/q.n)*100)}<p>报酬：贡献 ${q.c} · 灵石 ${fmt(q.g)}</p><div class="acts"><button class="btn pri" data-q="${i}" ${done?'':'disabled'}>交付</button><button class="btn" data-qx="${i}">换一个（20 灵石）</button></div></div>`}).join('')}</div>`}
if(tab==='baoku'){h+=`<div class="shop">${sectVault(x).map(([id,c])=>`<div class="fig"><h3>${GEAR[id]?`${gIc({b:id,q:2},GEAR[id].slot)} ${gNm({b:id})} <span class="rwtag">珍藏</span>`:itn(id)}</h3>${GEAR[id]?`<p class="tool">${gStatTxt({b:id,q:2,af:[]})} · ${fxText(GEAR[id].fx)}</p>`:''}<p>${c} 贡献</p><div><button class="btn pri" data-vault="${id}" ${s.contrib>=c?'':'disabled'}>兑换</button></div></div>`).join('')}</div>`}
if(tab==='yanwu')h+=`<div class="ctrl"><span>${s.rank>=2?'宗门大比':'宗门小比'}：与同门切磋，胜者得贡献与奖励。</span><button class="btn pri" data-xiaobi="1" ${S.time<s.bijiT?'disabled':''}>${s.rank>=2?'参加大比':'参加小比'}${S.time<s.bijiT?`（${Math.ceil((s.bijiT-S.time)/60)} 分钟后）`:''}</button></div>`;
if(tab==='feng'){const ms=MASTERS.filter(m=>m.sect===x.id);h+=`<div class="shop">${ms.map(m=>`<div class="fig ${s.master===m.id?'on':''}"><h3>${m.n}${s.master===m.id?' · 你的师父':''}</h3><div class="fxr"><span class="fxl">师承</span>${fxChips(m.b)}</div>${m.gf?`<p>传《${GFM[m.gf].n}》</p>`:''}${s.master?'':`<div><button class="btn pri" data-master="${m.id}">拜师</button></div>`}</div>`).join('')}</div>${s.master?'':'<p class="tool">只能拜一位师父。</p>'}`}
if(tab==='waiwu')h+=`<div class="ctrl"><span>带外门弟子外出办差，10 分钟后回来领贡献。</span><button class="btn pri" data-mission="1" ${s.mission>S.time?'disabled':''}>${s.mission>S.time?`带队中（${Math.ceil((s.mission-S.time)/60)} 分钟）`:'出发'}</button></div>`;
if(tab==='shanmen')h+=`<div class="ctrl"><span>改投他宗：身份、贡献、师承清零，${x.n}不再收你。</span><button class="btn" data-leave="1">离开${x.n}</button></div>`+(S.bt>=2?`<div class="ctrl"><span>自立门户：叛出${x.n}，在大地图上开宗立派。</span><button class="btn" data-zili="1">自立门户</button></div>`:'<p class="tool">金丹之后可在此自立门户。</p>');
}
return h}
const TPOS={zushi:[180,52],cangjing:[100,70],yanwu:[260,72],dantang:[60,140],qitang:[300,140],juchu:[130,130],shoufeng:[230,130],kuidian:[180,180],tianfeng:[60,232],linchang:[130,250],kuangmai:[300,232],hushan:[230,250]};
const TG={juchu:'居',tianfeng:'田',kuangmai:'矿',linchang:'林',dantang:'丹',qitang:'器',cangjing:'经',yanwu:'武',hushan:'阵',zushi:'祖',shoufeng:'兽',kuidian:'傀'};
function townMap(t,tab){const nodes=TOWNB.map(b=>{const [x,y]=TPOS[b.id]||[180,150],l=t.b[b.id],on=tab===b.id;return `<g class="wmn ${on?'on':''} ${l?'':'dim'}" data-ttab="${b.id}" role="button" tabindex="0"><title>${b.n} · ${l} 级</title><rect x="${x-18}" y="${y-18}" width="36" height="36" rx="9" fill="#10181a" stroke="${on?'#f2d36b':l?'#2f8f7a':'#3a4a48'}" stroke-width="2.5"/><text x="${x}" y="${y+7}" text-anchor="middle" class="g" fill="${on?'#f2d36b':l?'#9fe0c8':'#5f7672'}">${TG[b.id]||b.n[0]}</text><text x="${x}" y="${y+32}" text-anchor="middle" class="n">${b.n}</text><text x="${x+14}" y="${y-12}" text-anchor="middle" class="lvb">${l}</text></g>`}).join('');
return `<div class="wmap"><svg viewBox="0 0 360 290"><defs><radialGradient id="wmbg2" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#1d3230"/><stop offset="1" stop-color="#0c1414"/></radialGradient></defs><rect width="360" height="290" rx="14" fill="url(#wmbg2)"/><g opacity=".5"><path d="M0 110l50-60 40 40 50-70 40 50 40-30 50 50 40-40 50 60v-100H0z" fill="#1f3d36"/><ellipse cx="180" cy="150" rx="150" ry="110" fill="none" stroke="#c890ff" stroke-width="1.5" stroke-dasharray="4 6" opacity="${t.b.hushan?.8:.25}"/></g>${nodes}<text x="14" y="22" class="tt">${t.name}</text></svg></div>`}
/* 疆域舆图：纸本设色风格 */
const RMP={c:[320,236],r1:[118,118],r2:[506,300],r3:[96,318],r4:[548,112],r5:[226,358],r6:[462,374],v1:[332,82],v2:[166,214],v3:[574,214]};
function rmMtn(x,y,s,c1,c2){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 0C-34-10-26-30-14-44c6-7 10-8 14-2 6 8 10 18 18 22 6-10 12-14 18-8 8 8 12 20 16 32z" fill="${c1}"/><path d="M-14-44c4 14 2 30-6 44M0-42c-2 12 4 26 14 42M18-24c-2 8 0 16 6 24" stroke="${c2}" stroke-width="1.6" fill="none" opacity=".7"/><path d="M-46 0C-34-10-26-30-14-44c6-7 10-8 14-2 6 8 10 18 18 22 6-10 12-14 18-8 8 8 12 20 16 32" stroke="#3a2e22" stroke-width="1.4" fill="none" opacity=".75"/></g>`}
function rmTree(x,y,n){let o='';for(let i=0;i<n;i++){const dx=(i%3)*9-9,dy=Math.floor(i/3)*7;o+=`<g transform="translate(${x+dx} ${y+dy})"><path d="M0 -14L6 -2H-6z M0 -9L7 3H-7z" fill="#5a7a4e" stroke="#2e3e26" stroke-width=".8"/><path d="M0 3v3" stroke="#4a3a28" stroke-width="1.4"/></g>`}return o}
const rmCloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity=".85"><path d="M-40 6c-8 0-10-12 0-13 0-9 12-12 17-5 4-8 18-8 20 1 8-4 17 2 14 9 9 0 10 9 1 9z" fill="#f6eedc" stroke="#b8a27a" stroke-width="1.2"/><path d="M-22 0c4-4 10-4 12 1M2 -1c4-3 9-2 10 2" stroke="#b8a27a" stroke-width="1" fill="none"/></g>`;
function rmIcon(o,st){const c={r:{lingmai:o.id==='r4'?'#e0603a':'#3aa8a0',city:'#8a6a48',nest:'#4a3a3a'}[o.t],v:'#a8323a'}[o.k]||'#8a6a48';
if(o.k==='v'){const ruin=st==='ruin';return `<g ${ruin?'opacity=".55"':''}><path d="M-22 6h44" stroke="#3a2e22" stroke-width="2"/><rect x="-14" y="-12" width="28" height="18" fill="#efe2c4" stroke="#3a2e22" stroke-width="1.4"/><path d="M-22 -10L0 -22 22 -10z" fill="#3a3030" stroke="#3a2e22" stroke-width="1.2"/><rect x="-9" y="-30" width="18" height="10" fill="#efe2c4" stroke="#3a2e22" stroke-width="1.2"/><path d="M-16 -28L0 -40 16 -28z" fill="#3a3030" stroke="#3a2e22" stroke-width="1.2"/><path d="M-4 6v-10h8v10" fill="#3a2e22"/>${ruin?'<path d="M-18 -30l36 34M18 -34l-30 38" stroke="#7a1a1a" stroke-width="2.4"/>':`<path d="M18 -12v-34" stroke="#3a2e22" stroke-width="1.6"/><path class="rmflag" d="M18 -46h18l-5 6 5 6h-18z" fill="${st==='ally'?'#2f8f7a':st?'#2f8f7a':c}"/>`}</g>`}
if(o.t==='city')return `<g><path d="M-24 8h48" stroke="#3a2e22" stroke-width="2"/><path d="M-22 8v-20h4v-4h4v4h6v-4h4v4h8v-4h4v4h6v-4h4v4h4v20z" fill="#e4d2ac" stroke="#3a2e22" stroke-width="1.4"/><path d="M-6 8v-9a6 6 0 0 1 12 0v9z" fill="#3a2e22"/><path d="M-12 -16L0 -26 12 -16z" fill="#7a4a30" stroke="#3a2e22" stroke-width="1.2"/></g>`;
if(o.t==='lingmai')return `<g>${rmMtn(0,8,.62,'#b9c4a0','#6a7a5a')}<path d="M0 -26l6 10-6 12-6-12z" fill="${c}" stroke="#3a2e22" stroke-width="1"/><circle class="rmglow" cx="0" cy="-16" r="10" fill="${c}" opacity=".35"/></g>`;
return `<g>${rmMtn(0,8,.58,o.id==='r6'?'#9a5a40':'#8a8a78','#4a4a40')}<path d="M-9 8a9 10 0 0 1 18 0z" fill="#1e1814"/><circle cx="-3" cy="2" r="1.6" fill="#e0402a"/><circle cx="3" cy="2" r="1.6" fill="#e0402a"/>${o.id==='r6'?'<path class="rmglow" d="M-4 -22c2-6 6-8 4-14 6 4 6 10 4 14z" fill="#e0603a"/>':''}</g>`}
function realmMap(t){const pw=townPower(t),P=RMP;
const all=[...REGIONS.map(R=>({...R,k:'r',got:t.regions[R.id]})),...RIVALS.map(V=>({...V,pow:rivalPow(t,V),k:'v',got:relOf(t,V.id)}))];
const road=(id,i)=>{const [x,y]=P[id],[cx,cy]=P.c,mx=(x+cx)/2+((i%2)?28:-28),my=(y+cy)/2+((i%3)-1)*18;return `M${cx} ${cy}Q${mx} ${my} ${x} ${y}`};
const terr=[P.c,...all.filter(o=>o.got&&o.got!=='ruin'&&o.got!=='ally').map(o=>P[o.id])];
const BGM=[[40,70,.9,'#a9b48e'],[200,60,1.1,'#9fae88'],[260,96,.8,'#b0b896'],[430,70,1,'#a3b08c'],[610,90,.8,'#c49a7a'],[470,130,.7,'#c8a080'],[30,200,.8,'#a9b48e'],[600,330,.8,'#a9b48e'],[380,190,.6,'#b4bc9a'],[150,400,.7,'#a9b48e'],[560,420,.9,'#b08a6a'],[260,270,.55,'#b4bc9a']];
return `<div class="wmap rmap"><svg viewBox="0 0 640 440"><defs>
<radialGradient id="rmpaper" cx="50%" cy="48%" r="70%"><stop offset="0" stop-color="#f1e6cc"/><stop offset=".7" stop-color="#e4d3ad"/><stop offset="1" stop-color="#c9b083"/></radialGradient>
<filter id="rmgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .27  0 0 0 0 .18  0 0 0 .09 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="rmsoft"><feGaussianBlur stdDeviation="14"/></filter>
<linearGradient id="rmriver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0b0"/><stop offset="1" stop-color="#5a8f9a"/></linearGradient></defs>
<rect width="640" height="440" fill="url(#rmpaper)"/><rect width="640" height="440" fill="#000" filter="url(#rmgrain)" pointer-events="none"/>
<g filter="url(#rmsoft)" opacity=".45">${terr.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="70" fill="#4f9a78"/>`).join('')}</g>
<path d="M420 0C400 50 340 80 356 140S430 220 412 268 320 300 300 350 240 400 246 440" stroke="url(#rmriver)" stroke-width="14" fill="none" stroke-linecap="round" opacity=".85"/><path d="M420 0C400 50 340 80 356 140S430 220 412 268 320 300 300 350 240 400 246 440" stroke="#e9f2ee" stroke-width="2" fill="none" stroke-dasharray="6 14" opacity=".6"/>
<ellipse cx="150" cy="280" rx="38" ry="16" fill="#7fb0b0" opacity=".8" stroke="#5a8f9a"/><path d="M130 280h14M156 284h10" stroke="#e9f2ee" stroke-width="1.4"/>
${BGM.map(m=>rmMtn(...m,'#5a5a48')).join('')}${rmTree(60,370,6)}${rmTree(280,400,5)}${rmTree(420,250,4)}${rmTree(200,150,4)}${rmTree(590,380,5)}
${all.map((o,i)=>`<path d="${road(o.id,i)}" stroke="${o.got&&o.got!=='ruin'?'#2f7a5a':'#7a5a3a'}" stroke-width="${o.got?2.4:1.6}" fill="none" stroke-dasharray="${o.got?'':'5 5'}" opacity="${o.got?.9:.55}"/>`).join('')}
${rmCloud(70,30,1)}${rmCloud(560,30,.9)}${rmCloud(600,270,.8)}${rmCloud(40,250,.7)}
<g class="wmn ctr" transform="translate(${P.c[0]} ${P.c[1]})"><path d="M-38 12h76" stroke="#3a2e22" stroke-width="2.4"/><rect x="-26" y="-14" width="52" height="26" fill="#f4e8cc" stroke="#3a2e22" stroke-width="1.6"/><path d="M-36 -12L0 -32 36 -12z" fill="#2e4a40" stroke="#3a2e22" stroke-width="1.4"/><rect x="-14" y="-44" width="28" height="14" fill="#f4e8cc" stroke="#3a2e22" stroke-width="1.4"/><path d="M-24 -42L0 -58 24 -42z" fill="#2e4a40" stroke="#3a2e22" stroke-width="1.4"/><path d="M-6 12v-14h12v14z" fill="#3a2e22"/><path d="M30 -14v-50" stroke="#3a2e22" stroke-width="2"/><path class="rmflag" d="M30 -64h26l-7 8 7 8h-26z" fill="#2f8f7a"/><text x="43" y="-52" text-anchor="middle" font-size="11" fill="#fff" font-weight="800">${esc((t.name||'宗')[0])}</text>
<g transform="translate(0 34)"><rect x="-52" y="-13" width="104" height="34" rx="4" fill="#3a2e22"/><text y="2" text-anchor="middle" class="rmn big">${esc(t.name)}</text><text y="16" text-anchor="middle" class="rms lt">宗门战力 ${fmt(pw)}</text></g></g>
${all.map(o=>{const [x,y]=P[o.id],can=!o.got&&pw>=o.pow,st=o.k==='v'?o.got:null,lk=!o.got&&!can&&o.k==='r',tag=o.got?(o.k==='v'?RELN[o.got]||'已吞并':'已占领'):o.k==='v'?'兵力 '+fmt(o.pow):'需战力 '+fmt(o.pow);
return `<g class="wmn rmn-g ${lk?'lk':''} ${can?'can':''} ${o.k==='v'&&!o.got?'foe':''}" data-terr="${o.id}" role="button" tabindex="0" transform="translate(${x} ${y})"><title>${o.n}</title><rect x="-46" y="-46" width="92" height="92" fill="transparent"/>${can||(o.k==='v'&&!o.got)?`<circle class="pulse" r="30" fill="none" stroke="${o.k==='v'?'#c0303a':'#d9a52a'}" stroke-width="2"/>`:''}<g class="rmic">${rmIcon(o,st)}</g>
${o.got&&o.k==='r'?'<g transform="translate(18 -18)"><path d="M0 0v-20" stroke="#3a2e22" stroke-width="1.4"/><path d="M0 -20h12l-3 4 3 4h-12z" fill="#2f8f7a"/></g>':''}
<g transform="translate(0 26)"><rect x="-44" y="-11" width="88" height="30" rx="4" fill="${o.k==='v'&&!o.got?'#f6e4d8':'#f6eedc'}" stroke="${o.got?'#2f7a5a':o.k==='v'?'#a8323a':can?'#b8862a':'#9a8a6a'}" stroke-width="1.4"/><text y="3" text-anchor="middle" class="rmn">${o.n}</text><text y="15" text-anchor="middle" class="rms ${o.got?'ok':''}">${tag}</text></g>
${o.got&&o.k==='v'&&o.got!=='ruin'?`<g transform="translate(26 -30) rotate(-12)"><rect x="-13" y="-13" width="26" height="26" rx="3" fill="none" stroke="#b8262a" stroke-width="2"/><text y="5" text-anchor="middle" class="rmseal">${{annex:'吞',vassal:'附',ally:'盟'}[o.got]||'服'}</text></g>`:''}</g>`}).join('')}
<g transform="translate(26 22)"><rect width="128" height="40" rx="3" fill="#f6eedc" stroke="#3a2e22" stroke-width="1.6"/><rect x="3" y="3" width="122" height="34" rx="2" fill="none" stroke="#3a2e22" stroke-width=".8"/><text x="50" y="27" text-anchor="middle" class="rmt">疆域舆图</text><g transform="translate(108 20) rotate(6)"><rect x="-11" y="-11" width="22" height="22" rx="2" fill="#b8262a"/><text y="5" text-anchor="middle" class="rmseal w">${esc((t.name||'宗')[0])}</text></g></g>
<g transform="translate(596 396)" opacity=".8"><circle r="22" fill="#f6eedc" stroke="#3a2e22" stroke-width="1.2"/><path d="M0 -20L5 0 0 20-5 0z" fill="#3a2e22"/><path d="M-20 0L0 4 20 0 0-4z" fill="#8a7a5a"/><text y="-26" text-anchor="middle" class="rms">北</text></g>
<g transform="translate(26 412)" class="rmlg"><circle cx="6" cy="0" r="5" fill="none" stroke="#d9a52a" stroke-width="2"/><text x="16" y="4">可占领</text><circle cx="72" cy="0" r="5" fill="none" stroke="#c0303a" stroke-width="2"/><text x="82" y="4">可征伐</text><rect x="134" y="-5" width="10" height="10" fill="#4f9a78" opacity=".6"/><text x="150" y="4">本宗疆土</text></g>
<rect x="5" y="5" width="630" height="430" rx="8" fill="none" stroke="#6a5232" stroke-width="3"/><rect x="11" y="11" width="618" height="418" rx="5" fill="none" stroke="#6a5232" stroke-width="1"/></svg></div>`}
/* 核心弟子面板 */
function dzCard(d,t){const nx=Math.min(99,REALMS[Math.min(4,S.bt)].cap),p=d.lv>=nx?1:clamp((d.xp-(XPD[d.lv-1]||0))/((XPD[d.lv]||1)-(XPD[d.lv-1]||0)),0,1);
return `<div class="fig dzc ${d.heir?'heir':''}"><div class="row"><b>${esc(d.n)}</b>${d.heir?'<span class="otag">继承人</span>':''}${t.lead===d.id?'<span class="otag">现任掌门</span>':''}<span class="tool">${d.age} 岁</span></div>
<p>${dzRealm(d)} ${d.root.map(elDot).join('')} · 悟性 ${d.wx}</p><div class="dzbar"><i style="width:${p*100}%"></i></div>
<div class="dzt">${d.tl.map(x=>`<span class="chip" title="${DZTM[x].d}">${DZTM[x].n}</span>`).join('')}${d.gf?`<span class="chip">《${GFM[d.gf].n}》</span>`:''}${d.gp?`<span class="chip">法宝 +${d.gp} 战力</span>`:''}</div>
<label class="tool">职责 <select data-dzrole="${d.id}">${DZR.map(([k,n,x])=>`<option value="${k}" ${d.role===k?'selected':''}>${n}（${x}）</option>`).join('')}</select></label>
<div class="acts"><button class="btn sm" data-dzpill="${d.id}">赐丹</button><button class="btn sm" data-dzgear="${d.id}">赐宝</button><button class="btn sm" data-dzgf="${d.id}">传功</button><button class="btn sm ${d.heir?'gold':''}" data-dzheir="${d.id}">${d.heir?'已立为继承人':'立为继承人'}</button></div></div>`}
function dzPanel(t){const dz=t.dz||[],cap=dzCapN(t);
return `<h4>核心弟子 <span class="tool">${dz.length}/${cap}（品阶升到六品、三品时各多一个名额）</span></h4>${dz.length?`<div class="dzg">${dz.map(d=>dzCard(d,t)).join('')}</div>`:'<p class="tool">还没有亲传弟子。去升仙大会挑一个吧。</p>'}
<h4>升仙大会 <span class="tool">${(dzEnsure(t),tFmt(Math.max(0,t.cAt-S.time)))}后换一批 · 收徒 ${fmt(dzCost(t))} 库银</span></h4><div class="dzg">${(t.cands||[]).map((c,i)=>`<div class="fig dzc cand"><div class="row"><b>${esc(c.n)}</b><span class="tool">${c.age} 岁</span></div><p>${c.root.map(elDot).join('')} · 悟性 ${c.wx}</p><div class="dzt">${c.tl.map(x=>`<span class="chip" title="${DZTM[x].d}">${DZTM[x].n}</span>`).join('')}</div><p class="tool">${c.tl.map(x=>DZTM[x].d).join('；')}</p><div class="acts"><button class="btn pri sm" data-dzrec="${i}" ${dz.length>=cap||(t.gold||0)<dzCost(t)?'disabled':''}>收为弟子</button></div></div>`).join('')||'<p class="tool">下一场升仙大会还没开。</p>'}</div>`}
function dzPick(kind,did){const t=S.meta.town,d=(t.dz||[]).find(x=>x.id===did);if(!d)return;
if(kind==='pill'){const ids=Object.keys(S.bank).filter(k=>S.bank[k]>0&&ITEMS[k]&&cultVal(k)>0).sort((a,b)=>cultVal(b)-cultVal(a));modal(`<h3>赐丹给${esc(d.n)}</h3><p class="tool">拿你修炼用的丹药、妖丹给弟子，按八成修为折给她。</p><div class="sll2">${ids.map(k=>`<button class="slc" data-dzgp="${did}:${k}"><span class="slic">${icon(ITEMS[k].ic,ITEMS[k].c)}</span><span class="slb"><b>${ITEMS[k].n}<i>×${fmt(S.bank[k])}</i></b><small>每颗 +${fmt(Math.round(cultVal(k)*.8))} 修为</small></span></button>`).join('')||'<p class="tool">储物袋里没有能修炼的丹药。</p>'}</div>`)}
if(kind==='gear'){const gs=S.gear.filter(gearFree).sort((a,b)=>gearPrice(b)-gearPrice(a)).slice(0,40);modal(`<h3>赐宝给${esc(d.n)}</h3><p class="tool">闲置的法宝赐给弟子，提高她的战力（守山时更明显）。赐出后法宝归她。</p><div class="sll2">${gs.map(g=>`<button class="slc" data-dzgg="${did}:${g.u}"><span class="slic">${gArtIc(g.b,wtOf(g))}</span><span class="slb"><b style="color:${QC[g.q]}">${gName(g)}</b><small>战力 +${Math.round(gearPrice(g)/20)}</small></span></button>`).join('')||'<p class="tool">没有闲置的法宝。</p>'}</div>`)}
if(kind==='gf'){const gs=S.gf.filter(id=>GFM[id]);modal(`<h3>传功给${esc(d.n)}</h3><p class="tool">传一门你会的功法，弟子成长 +20%（只能传一门，可以换）。</p><div class="sll2">${gs.map(id=>`<button class="slc ${d.gf===id?'cur':''}" data-dzgt="${did}:${id}"><span class="slic">${gfIcon(GFM[id])}</span><span class="slb"><b>${GFM[id].n}</b><small>${fxText(GFM[id].p)}</small></span></button>`).join('')}</div>`)}}
/* 转世重逢 */
function dzReunion(t){const h=(t.dz||[]).find(d=>d.id===t.lead);if(!h)return;t.reunion=0;modal(`<h3>故人</h3><p class="fdtx">行至山下，你望着山门上「${esc(t.name)}」几个大字，心中忽然涌起一阵熟悉之感。<br>山门前，${esc(h.n)}注视着你，神色渐渐变得惊疑不定——<br>「你……与祖师画像中的人，为何如此相像？」</p><p>${esc(h.n)}如今已是${dzRealm(h)}，替你执掌宗门多年。</p>`,()=>{t.lead=null;h.heir=false;log(`你显露前世信物，重归${t.name}。${h.n}率众拜见祖师。`,'good');force=true},'显露信物，重归宗门','暂且隐瞒',()=>{log(`你没有相认。${h.n}依旧执掌${t.name}，你以宗主之名暗中照看。`,'');force=true})}
/* 宗门战面板 */
let WARFU=true;
function warModal(vid){const t=S.meta.town,V=RIVALS.find(x=>x.id===vid),rel=relOf(t,vid);if(t.warWin===vid){warResModal(vid);return}if(t.march){const M=t.march,MV=RIVALS.find(x=>x.id===M.vid);modal(`<h3>宗门战</h3><p>${M.mode==='self'?'你正亲征':'弟子正在征讨'}${MV.n}。</p>${marchCard()}`);return}if(rel){modal(`<h3>${V.n}</h3><p>${RELN[rel]}。${rel==='vassal'?`每次结算上缴库银 ${fmt(Math.round(V.pow*.04))}。`:rel==='ally'?'宗门收入 +10%，外敌来犯时助战。':''}</p>`);return}
const ep=rivalPow(t,V),cd=(t.warCd||0)>S.time,fuOk=warFuN()>=5,my=warPow(t,WARFU&&fuOk),ch=warChance(my,ep),f=1+((t.raided||{})[vid]||0)*.3,ros=['d','z','b'].map(k=>{const m=MONM[warMonId(vid,k)],b=m._b||[m.hp,m.atk,m.def];return `<span class="wros${k==='b'?' b':''}"><b>${m.n}</b>${k==='d'?' ×3':k==='z'?' ×2':''}<small>气血 ${fmt(Math.round(b[0]*f))} · 攻 ${Math.round(b[1]*f)} · 防 ${Math.round(b[2]*f)} · ${m.el}</small></span>`}).join('');
modal(`<h3>宗门战 · ${V.n}</h3><div class="wvs2"><span>我方弟子兵力 <b>${fmt(my)}</b></span><span>敌方兵力 <b>${fmt(ep)}</b>${f>1?'（被掠夺过，戒备更严）':''}</span></div>
<p class="tool">两军对垒，每息互有杀伤，谁的兵力先耗尽谁输；出征时各有一次士气起落，所以弱的一方也有机会。</p>
<div class="ctrl"><span><b>派遣弟子</b> · 胜率 <b class="${ch>=.7?'tok':ch>=.4?'':'tno'}">${pct(ch)}</b> · 约 ${tFmt(warEstT(my,ep))}<small class="tool">军资 ${fmt(warCost(V))} 库银；你照常修行</small></span><button class="btn pri sm" data-wargo="${vid}:dz" ${cd||(t.gold||0)<warCost(V)?'disabled':''}>出征</button></div>
<div class="ctrl"><span><b>宗主亲征</b> · 你亲自上阵，挨个迎战敌将<small class="tool">斩一名精英弟子削敌兵力 8%，斩长老削 12%，斩宗主即刻得胜；你在阵中时弟子杀伤 +20%。期间不能做别的事；你倒下或离阵，弟子兵力 -20% 并独自苦战</small></span><button class="btn gold sm" data-wargo="${vid}:self" ${cd?'disabled':''}>亲征</button></div>
<p class="tool">敌宗出战：</p><div class="wrosl">${ros}</div>
<label class="tool"><input type="checkbox" data-warfu="1" ${WARFU?'checked':''} ${fuOk?'':'disabled'}> 消耗 5 张攻击符（弟子兵力 +15%${fuOk?'':'，攻击符不足'}）</label>${S.pups.some(x=>x.fight)?'<p class="tool">出战的战傀随军：兵力 +10%</p>':''}${cd?`<p class="tno">宗门元气未复，${tFmt(t.warCd-S.time)}后才能再战</p>`:''}<p class="tool">输了：气运 -15、声望 -5、折损更多弟子，宗门要歇半小时。赢了可以吞并、收为附庸、掠夺、结盟或覆灭。</p>`)}
function warResModal(vid){warFx(true,vid)}
const WARG={annex:'吞',vassal:'附',raid:'掠',ally:'盟',ruin:'灭'};
function warFx(win,vid){const t=S.meta.town,V=RIVALS.find(x=>x.id===vid),L=t.lastWar&&t.lastWar.vid===vid?t.lastWar:{ch:0,ep:V.pow,my:0,mode:'dz'};if(win&&t.warWin!==vid)return;
let o=document.getElementById('warv');if(o)o.remove();o=document.createElement('div');o.id='warv';o.className=win?'win':'lose';const rm=!!S.meta.rm||RM.matches;
const conf=win&&!rm?Array.from({length:40},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i%10)*.12}s;background:${['#f2b632','#ffe9a0','#e0703c','#fff'][i%4]}"></i>`).join(''):'';
o.innerHTML=`<div class="wvbg"></div><div class="wvconf">${conf}</div><div class="wvx">
<svg class="wvflags" viewBox="0 0 320 120"><g class="wvfb"><path d="M220 118V20" stroke="#5a3a22" stroke-width="4"/><path d="M220 22h50v30h-50z" fill="#a8323a"/><text x="245" y="43" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${V.n[0]}</text></g><g class="wvfa"><path d="M100 118V10" stroke="#5a3a22" stroke-width="4"/><path d="M100 12h-56v34h56z" fill="#2f8f7a"/><text x="72" y="36" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${(t.name||'我')[0]}</text></g></svg>
<div class="wvt">${win?'大捷':'兵败'}</div><div class="wvs">${win?`${t.name} 破 ${V.n}`:`${t.name} 败于 ${V.n}`}</div>
<div class="wvst"><span>${L.mode==='self'?'宗主亲征':'弟子出征'}</span><span>我方兵力 <b>${fmt(L.my||0)}</b></span><span>敌方兵力 <b>${fmt(L.ep||V.pow)}</b></span><span>胜率 <b>${pct(L.ch||0)}</b></span>${L.dur?`<span>鏖战 <b>${tFmt(L.dur)}</b></span>`:''}${L.kills&&L.kills.length?`<span>阵斩敌将 <b>${L.kills.length}</b></span>`:''}<span>折损弟子 <b class="tno">${L.lost||0}</b></span></div>
${win?`<p class="wvq">败宗听候发落——</p><div class="wvch">${WARRES.map(([k,n,g,c])=>`<button class="wvc" data-warres="${vid}:${k}"><em>${WARG[k]}</em><b>${n}</b><small>${g}</small><small class="tno">${c}</small></button>`).join('')}</div>`
:`<p class="wvq">气运 -15 · 声望 -5${L.mode==='self'?' · 你身受重伤':''} · 宗门半个时辰后才能再战</p><button class="btn" data-wvclose="1">收兵回山</button>`}</div>`;
document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'))}
function warDone(k,vid,gn){gn=gn||{};const sp=[gn.g>0?`库银 +${fmt(gn.g)}`:'',gn.l>0?`灵晶 ×${gn.l}`:'',gn.d>0?`弟子 +${gn.d}`:''].filter(Boolean);const o=document.getElementById('warv');const V=RIVALS.find(x=>x.id===vid),n=(WARRES.find(x=>x[0]===k)||[])[1];if(!o)return;o.querySelector('.wvx').innerHTML=`<div class="wvt sm">${WARG[k]}</div><div class="wvs">${V.n} · ${n}</div><p class="wvq">${({annex:'山门换了旗号，弟子尽数收编',vassal:'对方奉上降表，从此按期纳贡',raid:'库房搬空，满载而归',ally:'歃血为盟，从此守望相助',ruin:'山门化为焦土，此宗从此除名'})[k]}</p>${sp.length?`<div class="wvst wvsp">${sp.map(x=>`<span><b>${x}</b></span>`).join('')}</div>`:''}<button class="btn gold" data-wvclose="1">回山</button>`}
/* 出征卡逐帧刷新：时间、兵力 */
function jzLive(){const e=document.getElementById('jzjy');if(e&&S.jz)e.textContent=fmt(Math.floor(S.jz.jy))}
function marchLive(){jzLive();const t=S.meta&&S.meta.town,M=t&&t.march;if(!M)return;const e=document.getElementById('mcT');if(!e)return;const el=Math.max(0,S.time-M.t0);e.textContent=tFmt(Math.floor(el));
const a=document.getElementById('mcA'),b=document.getElementById('mcB');if(a)a.textContent=fmt(Math.max(0,Math.round(M.hpA)));if(b)b.textContent=fmt(Math.max(0,Math.round(M.hpB)));
const ab=document.getElementById('mcAb'),bb=document.getElementById('mcBb');if(ab)ab.style.width=(clamp(M.hpA/M.hpAm,0,1)*100).toFixed(1)+'%';if(bb)bb.style.width=(clamp(M.hpB/M.hpBm,0,1)*100).toFixed(1)+'%'}
function marchCard(){const t=hasTown()&&S.meta.town;if(!t)return '';if(t.warWin){const V=RIVALS.find(x=>x.id===t.warWin);return `<div class="evcard march"><b>宗门战</b><p>${V.n}已败，等你处置。</p><button class="btn gold sm" data-warpick="${V.id}">处置败宗</button></div>`}
if(!t.march)return '';const M=t.march,V=RIVALS.find(x=>x.id===M.vid),fa=clamp(M.hpA/M.hpAm,0,1),fb=clamp(M.hpB/M.hpBm,0,1),fi=warFighting(),cm=fi?curMon():null;
return `<div class="evcard march${M.mode==='self'&&!M.out?' self':''}"><b>${M.mode==='self'?'宗主亲征':'弟子出征'} · ${V.n}</b><span class="tool"> · 已战 <b id="mcT" class="mcn">${tFmt(S.time-M.t0)}</b></span>
<div class="warr"><span>我方兵力 <b id="mcA" class="mcn">${fmt(Math.max(0,M.hpA))}</b></span><div class="mbar a"><i id="mcAb" style="width:${(fa*100).toFixed(1)}%"></i></div></div><div class="warr"><span>${V.n} <b id="mcB" class="mcn">${fmt(Math.max(0,M.hpB))}</b></span><div class="mbar b"><i id="mcBb" style="width:${(fb*100).toFixed(1)}%"></i></div></div>
${M.kills.length?`<p class="tool">已斩：${M.kills.join('、')}</p>`:''}${fi?`<p>你正迎战 <b>${cm.n}</b>（${WARSEQ.length-M.seq} 名敌将待斩）。其他事都做不了</p>${S.view!=='combat'?combatPanel(cm,C.mon):''}`:M.mode==='self'?`<p class="tno">${M.out===2?'你已重伤退阵':'你已离阵'}，弟子独自苦战</p>`:''}<button class="btn sm" data-marchx="1">撤兵</button></div>`}
function dtPanel(t){const D=DT[t.idea],own=t.dt||{};
const sel=`<div class="trs"><label>宗门理念 <select id="ideaSel">${IDEAS.filter(x=>DT[x.id]).map(x=>`<option value="${x.id}" ${x.id===t.idea?'selected':''}>${x.n} · ${DT[x.id].n}${own[x.id]?` · ${DTN[dtLv(t,x.id)]}`:''}</option>`).join('')}</select></label></div><div class="acts"><button class="btn sm" data-idea="1">${t.idea?`改易理念（库银 ${fmt(ideaCost(t))}）`:'定下理念'}</button></div>`;
if(!D)return `<h4>道统</h4><div class="rlm cmp"><p class="tool">宗门还没有理念。定下理念后，宗门沿着对应的道统长期积累，越往后加成越大。</p>${sel}</div>`;
const l=dtLv(t),p=own[t.idea]||0,nx=DTT[l],p0=l?DTT[l-1]:0,rn=(DZR.find(r=>r[0]===D.role)||[])[1],t5=fxText(Object.fromEntries(Object.entries(D.t5).filter(([k])=>k!=='cap')))+(D.t5.cap?`，灵兽园上限 +${D.t5.cap}`:'');
const tiers=[`每层：${fxText(D.pb)}（宗主本人）`,'',D.t3,`道统长老：职责为「${rn}」的亲传弟子效果 ×1.5、成长 +20%`,t5];
const tt=tiers.map((x,i)=>`${DTN[i+1]}（道统 ${fmt(DTT[i])}）\n${i===0?x:i===1?`再得一层 ${fxText(D.pb)}`:`再得一层，并且${x}`}`),per=Math.round(D.pts(t)+(t.dz||[]).reduce((a,d)=>a+(d.role===D.role?d.lv/10:0),0));
return `<h4>道统 · ${D.n}</h4><div class="rlm cmp"><div class="row"${tipA(`理念「${IDEAS.find(x=>x.id===t.idea).n}」。每次结算按${D.src}积累道统，职责为「${rn}」的亲传弟子按等级另外贡献。\n改易理念后各路道统保留，只有当前理念的那一路积累和生效。`)}><h3>${DTN[l]}</h3><span>${l<5?`道统 ${fmt(Math.floor(p))}/${fmt(nx)} · 每次结算约 +${fmt(per)}`:'已至圆满'}</span></div>${bar(l>=5?100:clamp((p-p0)/(nx-p0),0,1)*100)}${vTrack(DTN.slice(1),l,tt)}${l?vChips(Object.entries(D.pb).map(([k,v])=>['',fxText({[k]:v*l}),'现有加成（层数 × 每层）','g'])):''}${sel}</div>`}
function zzPanel(t){const own=ZZB.filter(z=>zzOn(t,z.id)||has(z.k)),hid=ZZB.length-own.length,done=ZZB.filter(z=>zzOn(t,z.id)).length;
return `<h4${tipA(hid?`${own.length?'另有':'共有'} ${hid} 件镇宗之宝尚未现世。信物要在宗门战、首领、百艺高阶中偶然得到，得到后显示在这里。`:'')}>镇宗之宝 · ${done}/${ZZB.length}</h4>${vPips(done,ZZB.length,'var(--gold)')}${own.length?`<div class="bldg zzg">${own.map(z=>{const on=zzOn(t,z.id),pb=vSplit(fxText(z.b),'g');if(on)return `<div class="bld max"><div class="bhd"${tipA(z.d)}>${icon(z.ic,z.c)}<b>${z.n}</b><em class="vch y">已立</em></div><div class="fx">${z.d}</div><small class="tool">宗主</small>${pb}</div>`;
const g=z.cost.gold,okG=(t.gold||0)+S.gold>=g,okR=(t.rk||0)>=z.rk,it=Object.entries(z.cost.items),ok=okG&&okR&&it.every(([i,n])=>has(i,n));
return `<div class="bld"><div class="bhd"${tipA(z.d)}>${icon(z.ic,z.c)}<b>${z.n}</b></div><div class="fx">${z.d}</div><small class="tool">宗主</small>${pb}<span class="vchips"><span class="vch ${has(z.k)?'g':'r'}"${tipA(`信物「${z.key}」，建造时用掉`)}>${icon(z.kic||'seal','#ffd76a')}${z.key}</span><span class="vch ${okR?'':'r'}"${tipA(`要宗门品阶 ${TRANK[z.rk][0]}，现 ${TRANK[t.rk||0][0]}`)}>${icon('flag','#f2b632')}${TRANK[z.rk][0]}</span><span class="vch ${okG?'':'r'}"${tipA('先用库银，不够用你的灵石')}>${icon('coin','#f2b632')}${fmt(g)}</span>${it.map(([i,n])=>`<span class="vch ${has(i,n)?'':'r'}" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)}×${n}</span>`).join('')}</span><div class="ft"><button class="btn gold sm" data-zzb="${z.id}" ${ok?'':'disabled'}>建造</button></div></div>`}).join('')}</div>`:''}`}
function vTown(t){if(t.reunion&&!gains)setTimeout(()=>{if($('#modal').hidden)dzReunion(t)},300);const phase=['平常','灵潮','灵气枯竭'][Math.floor(t.tick/15)%3],tab=S.townTab||'juchu';
const rk=t.rk||0,nx=rk<8?trCheck(t,rk+1):null,st=SITES.find(x=>x.id===t.site),id=IDEAS.find(x=>x.id===t.idea);
return townTop(t,rk,nx,st,id,phase)+dtPanel(t)+`<h4>建筑</h4>`+townBldg(t)+zzPanel(t)+dzPanel(t)+`<h4>扩张</h4>${realmMap(t)}<p class="tool">点疆域图上的地点派遣占领或发动宗门战。</p>`}
/* ---------- 洞府 ---------- */
function lszPanel(){if(S.bt<2)return '';const l=S.lsz||0;return `<h4>灵石聚灵</h4><div class="ctrl"${tipA(`以灵石为阵眼，在洞府里聚灵，加全部经验。\n耗费随境界提高；离线也照常消耗，灵石不够一小时的量时自动降到付得起的最高档，耗尽自动熄阵。${lszMaxTier()<5?'\n静室（洞府设施）升到 9 级后多出一档，元婴后再多一档。':''}`)}><span>${icon('gem','#7fd8ff')} 聚灵</span><select id="lszSel" aria-label="灵石聚灵档位">${LSZN.map((n,i)=>!i||lszAvail(i)||i===l?`<option value="${i}" ${i===l?'selected':''}>${n}${i?`（经验 +${pct(LSZB[i])}）`:''}</option>`:'').join('')}</select>${l?vChips([['star',`全部经验 +${pct(LSZB[l])}`,'','g','#f2b632'],['coin',`${fmt(lszCost(l))} / 小时`,'每小时耗费','','#f2b632'],['wheel',`约够 ${tFmt(S.gold/lszCost(l)*3600)}`,'按现有灵石算',S.gold<lszCost(l)*3?'r':'','#9fb8b0']]):vChips([['coin','不开时不耗灵石','','dim','#f2b632']])}</div>`}
function vDong(){const d=S.dong,mx=dongMax();
return `<div class="sh"><span class="big">${icon('house','#2f8f7a')}</span><div><h2>洞府 · ${DONGG[d.g]}</h2><p>品阶决定设施等级上限（当前 ${mx}）。迁居灵脉（灵脉图）或原地升级都能提升品阶。</p></div></div>
${d.g<3?`<div class="ctrl"><span>原地升级到${DONGG[d.g+1]}：${fmt(5000*4**d.g)} 灵石，核心阵纹 ×${5*(d.g+1)}，灵晶 ×${3*(d.g+1)}</span><button class="btn gold" data-dmove="1">升级</button>${has('lingmai')?'<button class="btn pri" data-use="lingmai">按灵脉图迁居</button>':''}</div>`:''}
${lgPanel()}${lszPanel()}<h4>设施</h4>${dongFac(d,mx)}`}
function dongCost(f,l){const [m1,m2]=DONGMAT[Math.min(3,Math.floor(l/3))],q=10+l*5,it=[[m1,q],[m2,q]];if(f.x)it.push([f.x,2+l*2]);return {c:Math.round(600*1.8**l),it}}
function lgPanel(){const g=S.meta.lg,l=lgLv();if(!g)return has('lg_seed')?`<h4>洞天灵根</h4><div class="rlm cmp"><p>你有一枚洞天灵种。种下后它一直生长（离线也长），转世不会枯萎；静室、灵泉越高长得越快。</p><div class="acts"><button class="btn gold" data-use="lg_seed">种下洞天灵种</button></div></div>`:'';
const nx=LGT[l],p0=l?LGT[l-1]:0,r=lgRate();return `<h4>洞天灵根</h4><div class="rlm cmp"><div class="row"${tipA('灵根一直生长，离线也长；静室、灵泉越高长得越快。\n跨世保留，转世后照样生长。')}><h3>${LGN[l]}</h3><span>${l<5?`还需约 ${tFmt((nx-g.p)/r)}（生长 ×${r.toFixed(1)}，来自静室与灵泉）`:'已至万年'}</span></div>${bar(l>=5?100:clamp((g.p-p0)/(nx-p0),0,1)*100)}${vTrack(LGN.slice(1),l,LGD.map((x,i)=>`${LGN[i+1]}\n${x}`))}</div>`}

/* ---------- 功法 / 道果 / 轮回 ---------- */
const GFGRP=[['fa','法术伤害（含五行）'],['melee','武技近战伤害'],['hpp','气血'],['red','减伤'],['bossDmg','对首领伤害'],['mobDmg','对普通妖兽伤害'],['critDmg','暴击伤害'],['xp_cult','修为经验'],['xp_all','全部经验'],['bt','渡劫降雷威'],['mvcd','身法武技冷却']];
const gfGrpOf=g=>{const k=Object.keys(g.p)[0];return k==='spell'||k.startsWith('el_')?'fa':k};
function gfGrpName(k){const f=GFGRP.find(x=>x[0]===k);if(f)return f[1];if(k.startsWith('xp_')&&SK[k.slice(3)])return SK[k.slice(3)].n+'经验';if(k.startsWith('spd_')&&SK[k.slice(4)])return SK[k.slice(4)].n+'速度';return '其他'}
const gfScl=(o,m)=>{const r={};for(const k in o)r[k]=k==='sha2xp'?o[k]:o[k]*m;return r};
function gfSrcText(g){if(g.src==='vault')return `宗门藏经阁（需${REALMS[g.req].n}，${g.cost} 贡献）`;if(g.src==='master'){const m=typeof MASTERS!=='undefined'&&MASTERS.find(x=>x.id===g.m);return `拜师${m?'：'+m.n:''}`}if(g.src==='dungeon'){const d=DGS.find(x=>x.id===g.dg);return `${d?d.n:'秘境'}首破`}if(g.src==='insight')return `${SK[g.isk].n}积累感悟`;if(g.src==='boss')return `斩${MONM[g.boss]?MONM[g.boss].n:'首领'}${g.nth>1?'第 '+g.nth+' 次':'首斩'}必得`;if(g.src==='qy')return `奇缘「${QYCM[g.qy].n}」`;if(g.src==='start')return '开局即会';if(g.src==='gfevo')return `《${GFM[g.from].n}》九层圆满悟出`;if(g.src==='book'&&g.mv){const x=SPLM[g.mv];return `《${x.n}》玉简（${x.boss&&MONM[x.boss]?MONM[x.boss].n+'掉落':x.from}）`}if(g.src==='jie')return `渡${TRIB[g.jt].n}第三档`;if(g.src==='yw')return `${YW[g.yw].n}首破（妖王页）`;return ''}
function vGf(){
const raw=gfRaw(),capd=gfCapped(raw),grp={};
GF.forEach(g=>{const k=gfGrpOf(g);(grp[k]=grp[k]||[]).push(g)});
const keys=[...GFGRP.map(x=>x[0]).filter(k=>grp[k]),...Object.keys(grp).filter(k=>!GFGRP.some(x=>x[0]===k))];
const head=k=>{let cur=0,cap=null;if(k==='fa'){const ks=Object.keys(raw).filter(x=>x.startsWith('el_'));cur=(raw.spell||0)+Math.max(0,...ks.map(x=>raw[x]));cap=GFCAPSPELL}else{cur=raw[k]||0;cap=gfCapOf(k)}
return cap==null?'':`<span class="tool"> · 当前 ${pct(cur)} / 上限 ${pct(cap)}${cur>cap+1e-9?'（超出部分不生效）':''}</span>`};
const card=g=>{const own=S.gf.includes(g.id);if(!own)return `<div class="fig"><h3>${gfIcon(g)}《${g.n}》<span class="tool"> · ${SLOTN[g.slot]} · 未得</span></h3><p>${g.d}</p><p class="tool">来源：${gfSrcText(g)}</p><div class="fxr"><span class="fxl">九层</span>${fxChips(gfScl(g.p,2))}</div></div>`;
const ml=gfMl(g.id);return `<div class="fig on"><h3 class="hi">${gfIcon(g)}《${g.n}》<span class="tool">${SLOTN[g.slot]}</span></h3><p>${g.d} · ${LAYERN[ml]}${ml<9?`（${fmt(S.gfm[g.id]||0)}/${LAYERXP[ml+1]}）`:''} · ${gfKind(g)==='war'?'随斩妖增长':gfKind(g)==='cult'?'随修炼增长':'随'+SK[gfKind(g)].n+'增长'}</p><div class="fxr"><span class="fxl">当前</span>${fxChips(gfScl(g.p,gfMult(g.id)))}</div><div class="fxr"><span class="fxl">九层</span>${fxChips(gfScl(g.p,2))}</div></div>`};
return `<div class="sh"><span class="big">${icon('book','#c890ff')}</span><div><h2>功法</h2><ul class="tl"><li><b>永久生效</b>参悟后即刻生效，不用装备或运转</li><li><b>熟稔</b>随斩妖、修炼、技艺动作自动增长；每三层加成多三分之一，九层圆满翻倍</li><li><b>上限</b>同一类别的加成合计有上限，超出不生效</li></ul></div></div>
<p class="tool">已得功法 ${gfCnt()}。</p>
${keys.map(k=>`<h4>${gfGrpName(k)}${head(k)}</h4><div class="shop">${grp[k].map(card).join('')}</div>`).join('')}
<h4>藏经阁${inSect()?` · ${curSect().n} · 可用贡献 ${fmt(S.sect.contrib)}`:' · 尚未拜入宗门'}</h4><div class="shop">${GF.filter(g=>g.src==='vault'&&(!inSect()||curSect().gf.includes(g.id))).map(g=>{const own=S.gf.includes(g.id),lock=S.bt<g.req;return `<div class="fig"><h3 class="hi">${gfIcon(g)}《${g.n}》</h3><p>${SLOTN[g.slot]} · ${g.d} · 加成：${fxText(g.p)}</p><p>${own?'已参悟':`需${REALMS[g.req].n} · ${g.cost} 贡献`}</p>${own?'':`<div><button class="btn pri" data-gfbuy="${g.id}" ${!lock&&inSect()&&S.sect.contrib>=g.cost?'':'disabled'}>参悟</button></div>`}</div>`}).join('')}</div>
${(()=>{const bs=GF.filter(g=>g.src==='boss'&&!S.gf.includes(g.id)&&MONM[g.boss]&&(S.kills[g.boss]||0)>0);return bs.length?`<p class="tool">${bs.length?`传闻${[...new Set(bs.map(g=>MONM[g.boss].n))].join('、')}的遗藏里还有功法，首次斩杀和第十次斩杀必得。`:''}</p>`:''})()}<h4>感悟</h4><div class="shop">${GF.filter(g=>g.src==='insight').map(g=>{const p=(S.st.acts[g.isk]||0)/g.need,own=S.gf.includes(g.id);return `<div class="fig"><h3>${own||p>=.2?`《${g.n}》`:'《？？？》'}</h3><p>${p>=.2||own?`在${SK[g.isk].n}中积累感悟`:'在某项技艺中积累到一定程度，或有所悟'}</p>${own?'<p>已悟出</p>':bar(p*100)}</div>`}).join('')}</div>
<h4>其他传承</h4><p class="tool">秘境首破、拜师、首领与妖王、最高档天劫都能得到功法</p>`}
function fxText(o){const N={sfeng:'三峰轮修修行',pillEff:'丹药效果',jzr:'剑冢温养',jxK:'全身祭炼每层',drop:'掉落',men_腿:'腿法伤害',men_拳:'拳法伤害',men_掌:'掌法伤害',men_剑:'剑法伤害',sg_火:'灼烧招牌',sg_水:'冰封招牌',sg_木:'中毒招牌',sg_土:'护盾招牌',sg_金:'连击招牌',sg_拳:'崩解招牌',sg_掌:'破甲招牌',sg_腿:'倒地招牌',sg_剑:'剑意斩招牌',sellp:'出售价格',ordp:'收购单报酬',fuSave:'符箓不耗几率',sv_alch:'炼丹不耗材料',sv_forge:'炼器不耗材料',sv_fu:'制符不耗材料',wxrot:'五行轮转伤害',dodge:'闪避',shockCap:'感电上限',burnCap:'灼烧上限',poisonCap:'中毒上限',xp_all:'全部经验',spell:'法术伤害',melee:'近战伤害',hpp:'气血',red:'减伤',eva:'闪避',cdr:'冷却缩减',bt:'渡劫降雷威',trib:'天劫减伤',soul:'神魂伤害',beast:'灵兽伤害',byp:'灵兽副产物',farm:'灵田产量',quality:'炼器品质',zch:'阵盘次数',war:'战斗阵与战傀',fu:'符箓威力',steal:'吸血',burnRed:'炸炉减免',lingjing:'灵晶出现率',spd_all:'全部速度',dmg:'伤害',bossDmg:'首领伤害',pupEff:'傀儡效率',shenCap:'神识上限',lifep:'寿元',burnRefund:'炸炉返料',elx:'灵根同系加成翻倍',crit:'暴击',mobDmg:'斩妖伤害（非首领）',mvcd:'身法武技冷却',critDmg:'暴击伤害',mpSave:'法术灵耗',mpRegen:'战斗中回灵'};
return Object.entries(o).map(([k,v])=>{let n=N[k];if(!n){if(k.startsWith('xp_'))n=SK[k.slice(3)].n+'经验';else if(k.startsWith('spd_'))n=SK[k.slice(4)].n+'速度';else if(k.startsWith('dbl_'))n=SK[k.slice(4)].n+'双倍';else if(k.startsWith('el_'))n=k.slice(3)+'系伤害';else if(k==='kw_poison')return '每击施毒';else if(k.startsWith('kw_'))n=(KWN[k.slice(3)]||k)+'几率';else n=k}
return `${n} ${k==='mpSave'||k==='mvcd'?'-'+pct(v):k==='eva'||k==='shenCap'||k==='shockCap'||k==='burnCap'||k==='poisonCap'?'+'+Math.round(v*10)/10:k==='elx'?'':v>0?'+'+pct(v):pct(v)}`}).join('，')}
function vDao(){const n=daoSlots();
return `<div class="sh"><span class="big">${icon('fruit','#f2b632')}</span><div><h2>道果</h2><p>达成条件必得，放进道果槽生效（${S.daoe.length}/${n} 格，境界越高格越多）。道果不随轮回保留。</p></div></div>
<div class="shop">${DAO.map(d=>{const own=S.dao.includes(d.id),on=S.daoe.includes(d.id),p=d.p?clamp(d.p(S),0,1):0;return `<div class="fig ${on?'on':''}"${own||p>=.3?'':` data-tip="线索：${DAOCLUE[d.id]||'与某段经历有关'}"`}><h3>${own||p>=.3?d.n:'？？？'}</h3><p>${own||p>=.3?d.d:'条件隐藏'}</p><p>效果：${own||p>=.3?fxText(d.b):'？'}</p>${own?`<div><button class="btn ${on?'':'pri'}" data-daoeq="${d.id}">${on?'卸下':'装配'}</button></div>`:d.p?bar(p*100):''}</div>`}).join('')}</div>`}
function vLife(){const m=S.meta;
return `<div class="sh"><span class="big">${icon('wheel','#c890ff')}</span><div><h2>轮回</h2><p>第 ${m.lives} 世 · 道心 ${m.daoxin}</p><ul class="tl"><li>化神大圆满、渡过圆满劫后可轮回转世</li><li>功法连同熟稔层数全部跨世保留；境界、技艺、物品灵石、灵根根骨与培养进度、夺来的宗门传承清空</li><li>按这一世的成就结算<b>道心</b>，用来买永久加成</li><li>自建的宗门会保留：建筑各降 1 级，弟子减半，库银减半，气运回到 40；占领的疆域和吞并的宗门都在。拜入他宗的身份不保留，要重新拜入</li></ul></div></div>
<div class="ctrl"><span>若此刻轮回，可得道心约 ${daoxinGain()}（含此刻能达成的跨世挑战）</span>${canAsc()?'<button class="btn gold" data-rebirth="1">轮回转世</button>':`<button class="btn" disabled>轮回转世</button><span class="tool">${S.bt<4?'化神大圆满并渡过圆满劫后才能轮回':'先在修炼页渡过圆满劫才能轮回'}</span>`}</div>
<p class="tool">人界总收集 <b>${((S.meta.colTot||0)*100).toFixed(1)}%</b>，圆满 ${Object.keys(S.meta.colc||{}).length}/${colRows().length} 项。各项按历世累计，详见见闻录的「毕业目标」。</p>${identPanel()}${chalPanel()}<h4>道心加成（永久）</h4>${perkShop()}`}
function perkShop(){const m=S.meta;return `<div class="shop">${PERKS.filter(p=>!p.hide).map(p=>{const l=m.perks[p.id]||0;return `<div class="fig"><h3>${p.n} · ${l}/${p.max}</h3><p>${p.d(l)}</p>${l<p.max?`<p>下一级：${p.d(l+1)}</p><div><button class="btn pri" data-perk="${p.id}" ${m.daoxin>=p.cost(l)?'':'disabled'}>${p.cost(l)} 道心</button></div>`:'<p>已满</p>'}</div>`}).join('')}</div>`}
const identFx=x=>fxText(x.b)+(x.st&&x.st!=='—'?'；'+x.st:'');
function chalPanel(){const ch=S.meta.chal||{},CL=CHAL.filter(x=>!x.hide),n=CL.filter(x=>ch[x.id]).length;return `<h4${tipA('「轮回」类在轮回那一刻按这一世的经历结算；收集类随时达成。每项一次性给道心，并永久加成。')}>跨世挑战 · ${n}/${CL.length}</h4><div class="shop">${CL.map(x=>{const done=ch[x.id];let ok=false;try{ok=x.ok()}catch(e){}const st=done?'<span class="vch g">✓ 已达成</span>':x.k==='asc'?(ok?'<span class="vch y" data-tip="轮回时结算">本世可达成</span>':'<span class="vch r">本世已不满足</span>'):'<span class="vch dim">未达成</span>';return `<div class="fig ${done?'':'dim2'}"><h3>${x.n} ${st}</h3><small class="tool">${x.d}</small><span class="vchips"><span class="vch y">${icon('lotus','#e98aa8')}道心 ${x.dx}</span>${fxText(x.b).split(/，\s*/).filter(Boolean).map(t=>`<span class="vch" data-tip="永久加成">${t}</span>`).join('')}</span></div>`}).join('')}</div>`}
function identPanel(){const m=S.meta,ids=m.ids||{};return `<h4${tipA('前世达成条件即永久解锁，轮回时挑一个作为来世开局（只在那一世生效）。')}>转世身份${S.ident&&IDM[S.ident]?` <span class="vch g">此世 · ${IDM[S.ident].n}</span>`:''}</h4><div class="shop">${IDENT.map(x=>{const own=ids[x.id],p=clamp(x.p(),0,1),now=!own&&p>=1,show=own||p>=.3;return `<div class="fig ${S.ident===x.id?'on':''}"${show?'':` data-tip="线索：${IDCLUE[x.id]||'与前世的某段修行有关'}"`}><h3${show?tipA('条件：'+x.c):''}>${show?x.n:'？？？'}${own?' <span class="vch g">已解锁</span>':now?' <span class="vch y">轮回时解锁</span>':''}</h3>${show?`${own?'':`<small class="tool">${x.c}</small>`}${vSplit(identFx(x),'g')}`:'<p class="tool">条件隐藏</p>'}${own?'':bar(p*100)}</div>`}).join('')}</div>`}
/* v0.95 人界圆满清单（见闻录里看，不在别处催促） */
function yuanHtml(life){const rows=yuanRows(),n=rows.filter(r=>r.x>=r.y).length;
return `<div class="shop">${rows.map(r=>`<div class="fig ${r.x>=r.y?'on':''}"><h3>${r.n}</h3><p>${r.t||`${r.x} / ${r.y}`}${life&&r.life!=null?` <span class="tool">· 本世 ${r.life}</span>`:''}${r.x>=r.y?' <span class="tok">✓</span>':''}</p>${bar(Math.min(1,r.x/r.y)*100)}${r.d?`<p class="tool">${r.d}</p>`:''}</div>`).join('')}</div>`}
/* v0.98.1 功法计数：功法页和轮回确认框共用 */
function gfCnt(ids){const own=[...new Set(ids||S.gf)].filter(id=>GFM[id]);return `${own.length} / ${GF.length} 部`}
/* v0.98.1 轮回三步：① 点「轮回转世」→ 结算本世道心（lhSettle，存「本世已结算」标记）② 转世准备：用入账后的道心买天赋、选遗物传承 ③ 确认框列带走与清掉 */
/* 「这次所得」各项来源，结算页和确认框共用（lhGain：结算前是预估，结算后是存下的明细） */
function lhGainRows(G){const t4=jieT(4),r=[[`技艺等级合计 ${G.tl} ÷ 4 + 境界 ${S.bt*30} + 首领 ${G.bs} × 5 + 道果 ${S.dao.length} × 5`,G.base]];
if(G.pm)r.push([`圆满劫${t4!=null?JIE[4].names[t4]:''} +${Math.round(G.pm*100)}%`,G.tot-G.base]);
(G.chal||[]).forEach(x=>r.push([`跨世挑战「${x.n}」`,x.dx]));if(G.col)r.push(['此刻达成的人界收集',G.col]);return r}
function lhGainHtml(G){return `<table class="lht">${lhGainRows(G).map(([n,v])=>`<tr><td>${n}</td><td>+${v}</td></tr>`).join('')}<tr><td><b>合计</b></td><td><b>+${G.sum}</b></td></tr></table>`}
/* 第一步：结束这一世（结算后不能回头） */
function lhStart(){const G=lhGain();return `<h3>结束这一世？</h3><p>确定后先结算这一世的道心（约 <b>${G.sum}</b>），再进入「转世准备」：用结算后的道心买道心天赋、选遗物和前世传承，最后再确认转世。</p><p class="tool">结算后就不能回到这一世接着修炼了。</p>`}
/* 转世准备里的选择：存在这里，买天赋重绘页面也不丢 */
const LHP={};document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.lhp){LHP[t.dataset.lhp]=t.type==='radio'?(t.checked?t.value:LHP[t.dataset.lhp]):t.value;}});
function lhOpts(){const m=S.meta,relics=m.perks.relic?S.gear:[],ids=IDENT.filter(x=>(m.ids||{})[x.id]||x.p()>=1),qc=qcOpts(),inh=inhOpts(),okv=(v,l)=>l.includes(v)?v:'';
const o={relic:okv(LHP.relic||'',relics.map(g=>String(g.u))),ident:okv(LHP.ident||'',ids.map(x=>x.id)),qc:okv(LHP.qc||'',qc.map(x=>x.k)),inh:[]};
const seen=new Set();for(let i=0;i<inhSlots();i++){const v=okv(LHP['inh'+i]||'',inh.map(x=>x.k));if(v&&!seen.has(v)){seen.add(v);o.inh.push(v)}}return o}
/* 第三步：确认框，带走什么、清掉什么、这一世的「第一次」 */
function lhConfirm(){const G=lhGain(),t4=jieT(4),g=t4!=null?JIE[4].g[t4]:[0,0],m=S.meta,rows=yuanRows(),o=lhOpts();
const pick=[];if(o.relic){const r=S.gear.find(x=>String(x.u)===o.relic);if(r)pick.push(`遗物：${gName(r)}`)}if(o.ident&&IDM[o.ident])pick.push(`来世身份：${IDM[o.ident].n}`);if(o.qc){const q=qcOpts().find(x=>x.k===o.qc);if(q)pick.push(q.n)}o.inh.forEach(k=>{const q=inhOpts().find(x=>x.k===k);if(q)pick.push(`遗泽：${q.n}`)});
const take=[`道心与道心天赋（现有道心 ${m.daoxin}，这一世所得 +${G.sum} 已入账）`,`全部功法及熟稔层数（${gfCnt()}）`,'见闻录：妖兽、灵根圆满、根骨圆满、妖王首破、各次劫的最高档、宗门传承份数',g[0]||g[1]?`圆满劫${JIE[4].names[t4]}：下一世开局伤害 +${+(g[0]*100).toFixed(1)}%、全部经验 +${+(g[1]*100).toFixed(1)}%`:`圆满劫${t4!=null?JIE[4].names[t4]:''}：第一档没有下一世奖励`,...(pick.length?pick:['（没有选遗物、身份、前世传承或遗泽）']),'转世身份解锁、跨世挑战'];
const drop=['境界与修为','技艺等级（「前世记忆」决定起始等级）','物品与灵石（「遗物」「宿世积蓄」照旧）','灵根、根骨及其提纯淬骨等培养进度（重新测灵验骨）','夺来的宗门传承（镇派兵器、招式、丹方、专属玩法）'];
if(m.town)drop.push(`自建宗门「${esc(m.town.name)}」保留，但建筑各降 1 级、弟子与库银减半、气运回到 40`);else drop.push('拜入他宗的身份不保留');
return `<h3>确认转世？</h3><p class="tool">这一世所得道心 +${G.sum}，已入账。</p>
<h4>带走</h4><ul class="tl">${take.map(x=>`<li>${x}</li>`).join('')}</ul>
<h4>清掉</h4><ul class="tl">${drop.map(x=>`<li>${x}</li>`).join('')}</ul>
<h4>这一世的「第一次」</h4><table class="lht"><tr><th></th><th>本世</th><th>历世累计</th></tr>${rows.map(r=>`<tr><td>${r.n}</td><td>${r.life==null?'—':r.life}</td><td>${r.t||`${r.x} / ${r.y}`}${r.x>=r.y?' ✓':''}</td></tr>`).join('')}</table>
<p class="tool">确定后转世，重新测灵。</p>`}
/* 第二步：结算明细 + 转世准备 */
function vRebirth(){const m=S.meta,G=lhSettle()||lhGain(),o=lhOpts(),sel=(a,b)=>a===b?' selected':'';
const relics=(m.perks.relic?S.gear:[]);
return `<div class="rlm" style="flex-direction:column"><h3>轮回 · 转世准备</h3>${S.ni?`<p class="tool" data-tip="这一世以逆命开局，渡过化神圆满劫时道心与成就已在本世结算里">逆命：${S.ni}</p>`:''}<p>你斩断尘缘，轮回转世。这一世：${realmName()}，斩妖 ${fmt(S.st.kills)}，道果 ${S.dao.length} 枚。</p>
<h4>一、本世结算（已入账）</h4>${lhGainHtml(G)}<p>现有道心 <b>${m.daoxin}</b></p>
<h4>二、转世准备</h4><p class="tool">这一步用现有道心买的天赋，对这一次转世就生效（前世记忆、宿世积蓄、宿慧、遗物、三种前世传承、遗泽格数等）。</p>${perkShop()}
${relics.length?`<label>携带遗物 <select data-lhp="relic"><option value="">不带</option>${relics.map(g=>`<option value="${g.u}"${sel(o.relic,String(g.u))}>${gName(g)}</option>`).join('')}</select></label>`:''}
${(()=>{const l=IDENT.filter(x=>(m.ids||{})[x.id]||x.p()>=1);return l.length?`<label>来世身份 <select data-lhp="ident"><option value="">不选</option>${l.map(x=>`<option value="${x.id}"${sel(o.ident,x.id)}>${x.n}（${identFx(x)}）</option>`).join('')}</select></label>`:''})()}${(()=>{const q=qcOpts();const any=m.perks.lgcc||m.perks.ggcc||m.perks.dingti;return q.length?`<label>前世传承（三选一） <select data-lhp="qc"><option value="">不带</option>${q.map(x=>`<option value="${x.k}"${sel(o.qc,x.k)}>${x.n}</option>`).join('')}</select></label>`:any?'<p class="tool">前世传承：这一世没有提纯过的灵根、淬骨过的根骨或炼成过的特殊体质可传</p>':'<p class="tool">前世传承：先在上面买下灵根传承、根骨传承或体质传承</p>'})()}${(()=>{const q=inhOpts();return q.length?`<p class="tool">前世遗泽：可带 ${inhSlots()} 样（上面「遗泽」可加格）</p>${Array.from({length:inhSlots()},(_,i)=>`<label>遗泽 ${i+1} <select data-lhp="inh${i}"><option value="">不带</option>${q.map(x=>`<option value="${x.k}"${sel(LHP['inh'+i]||'',x.k)}>${x.n}</option>`).join('')}</select></label>`).join('')}`:`<p class="tool">前世遗泽：这一世还没有可传的东西（九层招式、二阶以上灵兽、器谱丹方）</p>`})()}
${m.town?`<p>回家：你的宗门「${m.town.name}」仍在，转世后你将重回本宗，仍为宗主。建筑各降 1 级、弟子与库银减半、气运回到 40，疆域与吞并的宗门保留。</p>`:''}
<h4>三、确认</h4><div><button class="btn gold" data-reborn="1">转世…</button></div></div>`}

/* ---------- 行囊 ---------- */
const BCATS=['灵草','灵木','矿石','炼材','妖材','丹药','符箓','阵盘','秘籍','珍宝','灵田'];let ICAT=null,bankF='all';
function itemCat(id){if(!ICAT){ICAT={};const P={};for(const k in ACT)ACT[k].forEach(a=>Object.keys(a.out||{}).forEach(o=>{if(!P[o])P[o]=k}));const D=new Set();MON.forEach(m=>(m.drops||[]).forEach(d=>D.add(d[0])));
for(const i in ITEMS){const it=ITEMS[i],p=P[i];let c;if(i.startsWith('mj_'))c='秘籍';else if(it.zbao||it.zzk)c='珍宝';else if(it.seed||i==='lingu'||i==='yaozha'||it.n==='灵谷'||it.n==='药渣')c='灵田';else if(it.use&&['xiling','jingpo','mutate','yanshou','lingmai'].includes(it.use))c='珍宝';else if(p==='herb')c='灵草';else if(p==='wood')c='灵木';else if(p==='mine')c='矿石';else if(p==='alch')c='丹药';else if(p==='forge')c='炼材';
else if(p==='fu')c=(it.fk||it.use||!consOf(i).some(a=>a.sk==='fu'))?'符箓':'炼材';else if(p==='zhen')c=it.zl||!consOf(i).some(a=>a.sk==='zhen')?'阵盘':'炼材';else if(D.has(i))c='妖材';else c='珍宝';ICAT[i]=c}}return ICAT[id]||'珍宝'}
function vBank(){const ks=Object.keys(ITEMS).filter(k=>S.bank[k]);if(sel&&!S.bank[sel])sel=null;const it=sel&&ITEMS[sel];
return `<div class="sh"><span class="big">${icon('bag','#2f8f7a')}</span><div><h2>储物袋</h2><p>${ks.length} 种物品 · 共值 ${fmt(ks.reduce((s,k)=>s+ITEMS[k].v*S.bank[k],0))} 灵石</p></div></div>
<div class="bankw"><div class="bmain">${(()=>{const slot=k=>`<button class="slot ${sel===k?'on':''}" data-sel="${k}" data-tipk="item:${k}:bank">${icon(ITEMS[k].ic,ITEMS[k].c)}<em>${S.bank[k]>=1e4?Math.floor(S.bank[k]/1e3)+'k':S.bank[k]}</em></button>`;
const by={};ks.forEach(k=>{(by[itemCat(k)]=by[itemCat(k)]||[]).push(k)});for(const c in by)by[c].sort((x,y)=>ITEMS[x].v-ITEMS[y].v);const cats=BCATS.filter(c=>by[c]);const f=cats.includes(bankF)?bankF:'all';
if(!ks.length)return '<p class="empty">储物袋空空如也。</p>';
return `<div class="catbar"><button class="zchip ${f==='all'?'on':''}" data-bankf="all">全部 <small>${ks.length}</small></button>${cats.map(c=>`<button class="zchip ${f===c?'on':''}" data-bankf="${c}">${c} <small>${by[c].length}</small></button>`).join('')}</div>`+cats.filter(c=>f==='all'||f===c).map(c=>`<h4 class="cath">${c}<span class="tool"> · ${by[c].length} 种 · 值 ${fmt(by[c].reduce((a,k)=>a+ITEMS[k].v*S.bank[k],0))} 灵石</span></h4><div class="bank">${by[c].map(slot).join('')}</div>`).join('')})()}</div><aside class="bside ${it?'open':''}">${it?`<div class="det"><button class="mx bx" data-sel="-" aria-label="关闭">${crossI}</button>${icon(it.ic,it.c)}<div><b>${it.n}</b><p>持有 ${fmt(S.bank[sel])} · 单价 ${it.v} 灵石${it.heal?` · 回复 ${it.heal}`:''}${it.pw?` · ${it.fk==='atk'?'伤害':'护盾'} ${it.pw}`:''}</p>${it.d?`<p>${it.d}</p>`:''}${it.zb?`<p>${fxText(it.zb)}</p>`:''}${it.zbao?`<p class="tool">${fxText(it.zbao.b)}</p>`:''}${whereBlock(sel)}<button class="btn sm" data-mai="i:${sel}">${maiGlyph()} 完整脉络</button></div>
${it.use?`<button class="btn gold" data-use="${sel}">使用</button>`:''}${sel.startsWith('mj_')?(()=>{const c=canwu(sel.slice(3));return c?`<button class="btn gold" data-canwu="${sel.slice(3)}" ${c==='ok'?'':'disabled'}>${c==='ok'?'参悟':c}</button>`:''})():''}${it.zl?`<button class="btn gold" data-zhen="${sel}">布阵</button>`:''}${noTrade(sel)?'':`<button class="btn" data-sell="${sel}:1">卖 1</button><button class="btn" data-sell="${sel}:all">全卖（${fmt(it.v*S.bank[sel])}）</button>`}</div>`:'<div class="det dnone"><p>点一件物品，在这里看详情：从哪来、用在哪、出售。</p></div>'}</aside></div>`}
function vGear(){const f=S.gearF||'all';
const list=S.gear.filter(g=>f==='all'||GEAR[g.b].slot===f).sort((a,b)=>SLOTS.indexOf(GEAR[a.b].slot)-SLOTS.indexOf(GEAR[b.b].slot)||gT(b)-gT(a)||b.q-a.q);
return `<div class="sh"><span class="big">${icon('gear','#7fd0b8')}</span><div><h2>法宝囊 <span class="tool">${S.gear.length} 件</span></h2><ul class="tl"><li>点人形上的格子换装</li><li><b>升品</b>融一件同名法宝 + 灵晶，必定升一品；没有同名法宝就多耗灵晶</li><li><b>铭刻</b>每件基础法宝可铭一路，同一路穿满三件、五件有共鸣</li></ul></div></div>
<div class="ctrl gsellc"><span>新得法宝自动卖出：<select data-gsellq="1">${[[-1,'不卖'],[1,'凡品'],[2,'良品及以下']].map(([v,n])=>`<option value="${v}" ${(S.meta.gsell==null?-1:S.meta.gsell)===v?'selected':''}>${n}</option>`).join('')}</select><small>妖宝和穿着的永远不卖</small></span><span><button class="btn sm" data-gsellall="1">卖出闲置凡品</button><button class="btn sm" data-gsellall="2">卖出闲置良品及以下</button></span></div>
<div class="cfg">${dollHtml()}</div>
<div class="tabs gtabs">${[['all','全部'],...SLOTS.map(sl=>[sl,GSLOTN[sl]])].map(([k,n])=>`<button class="${f===k?'on':''}" data-gearf="${k}">${n}${k==='all'?'':` ${S.gear.filter(g=>GEAR[g.b].slot===k).length||''}`}</button>`).join('')}</div>
${(()=>{const zl=list.filter(g=>isZC(g.b)),nl=list.filter(g=>!isZC(g.b)),ROW=g=>{const G=GEAR[g.b],on=S.eq[G.slot]===g.u;return `<div class="gi ${on?'on':''}${isZC(g.b)?' zc':''}">${gIc(g,G.slot)}<div class="gt"><b style="color:${QC[g.q]}">${isZC(g.b)?`<span class="zcn">${gName(g)}</span>`:gName(g)}${G.old?' <span class="oldt">旧</span>':''}${g.t?` <span class="tut">升${g.t}阶</span>`:''}${g.jl?` · 劫淬${g.jl}次`:''}${g.jx?` · 祭炼${g.jx}层`:''}${gMk(g)?` · 铭${gMk(g)}`:''}${on?' <i>已装备</i>':''}</b><small data-tipk="st:g:${g.u}"><span class="stv">${GSLOTN[G.slot]} · ${gStatTxt(g)}</span></small>${G.fx?`<small class="fxx"><b class="arch">特效</b> ${fxText(Object.fromEntries(Object.entries(G.fx).map(([k,v])=>[k,k==='kw_poison'||k==='jxK'?v:v*(1+.1*g.q)])))}</small>`:''}${g.af.length||G.kw?`<small class="af">${g.af.length?'旧词条 · ':''}${g.af.map(affText).join('，')}${G.kw?' 吞噬':''}</small>`:''}${G.yb?`<small class="ybx">妖宝 · ${fxText(G.yb)}</small>`:''}${RWUSE[g.b]?`<small class="rwtag">合剑材料 · ${GEAR[RWUSE[g.b].gear].n}</small>`:''}</div>
<div class="ga"><button class="chip ${on?'':'on'}" data-eqg="${g.u}">${on?'卸下':'装备'}</button>${g.q<3?(()=>{const c=upCost(g);return `<button class="chip" data-gup="${g.u}" ${has('lingjing',c.lj)?'':'disabled'} title="${c.d?`融掉一件${QN[c.d.q]}${GEAR[g.b].n}`:'没有同名法宝，灵晶 ×4'}">升品 · 灵晶${c.lj}${c.d?' + 同名':''}</button>`})():''}${S.bt>=2&&(g.jx||0)<JXMAX?(()=>{const k=jxCost(g);return `<button class="chip" data-jx="${g.u}" ${S.gold>=k.gold&&has('lingjing',k.lj)?'':'disabled'} title="以灵石祭炼，每层属性 +${(jxK()*100).toFixed(1)}%，最多十层">祭炼 ${g.jx||0}/10 · ${fmt(k.gold)} 灵石 灵晶${k.lj}</button>`})():''}${(()=>{const k=tuInfo(g);if(!k)return '';return `<button class="chip" data-tup="${g.u}" ${k.d?'':'disabled'} title="${k.d?`吃掉${gName(k.d)}，升到${['','一','二','三','四','五','六'][k.t1]}阶${k.pay?`，补祭炼差价 ${fmt(k.pay)} 灵石`:''}${k.keep<(g.jx||0)?`（灵石不够，祭炼保留 ${k.keep} 层）`:''}`:`要一件${['','一','二','三','四','五','六'][k.t1]}阶${GEAR[k.id].n}白板`}">升阶 → ${k.t1} 阶</button>`})()}${mkSel(g)}<button class="chip" data-gsell="${g.u}" ${on?'disabled':''}>卖 ${fmt(Math.round((GEARV[g.b]||gT(g)*40)*(1+.3*g.q)))}</button></div></div>`};return (zl.length?`<h3 class="zch">珍藏 <small>${zl.length} 件 · 自动卖出与一键卖出不碰这一组</small></h3><div class="glist zcg">${zl.map(ROW).join('')}</div>`:'')+`<div class="glist">${nl.map(ROW).join('')||'<p class="empty">这一栏还没有法宝，去炼器里打造。</p>'}</div>`})()}`}
/* 开宗立派表单 */
const ZF={suf:'宗',site:null,idea:null};
function zilModal(){const was=curSect(),lack=S.meta.town?[]:foundLack(),c=FOUNDC();if(S.meta.town){modal(`<h3>回到本宗</h3><p>${was?`叛出${was.n}，`:''}回到你的「${S.meta.town.name}」，仍为宗主。</p>`,()=>{selfFound();render()},'回去','再想想');return}
const ch=(k,list,ph)=>{const cur=list.find(x=>x.id===ZF[k]);return `<div class="trs"><select data-zfs="${k}"><option value="" ${cur?'':'selected'}>${ph}</option>${list.map(x=>`<option value="${x.id}" ${ZF[k]===x.id?'selected':''}>${x.n}${k==='idea'&&DT[x.id]?` · ${DT[x.id].n}`:''}</option>`).join('')}</select></div><p class="tool">${cur?`${cur.d}${k==='idea'&&DT[cur.id]?`。道统「${DT[cur.id].n}」：宗主每层 ${fxText(DT[cur.id].pb)}；大成时${DT[cur.id].t3}`:''}`:'选定后这里写出效果'}</p>`};
modal(`<h3>开宗立派</h3>${was?`<p class="tno">叛出${was.n}后，宗门差事、藏经阁、宝库都不再对你开放，${was.n}也不会再收你。</p>`:''}
<label class="zfn">宗门名称 <input id="zfName" maxlength="6" placeholder="${esc(S.daohao?S.daohao.slice(0,2):'长生')}"></label><div class="trs"><label>称谓 <select data-zfs="suf">${['宗','门','阁','谷','山','教','殿'].map(x=>`<option ${ZF.suf===x?'selected':''}>${x}</option>`).join('')}</select></label></div>
<h4>山门选址</h4>${ch('site',SITES,'选一处山门')}<h4>宗门理念</h4>${ch('idea',IDEAS,'选一种理念')}
<h4>筹备</h4><ul class="tl"><li class="${S.gold>=c.gold?'tok':'tno'}">灵石 ${fmt(c.gold)}（有 ${fmt(S.gold)}）</li>${c.items.map(([id,n])=>`<li class="${has(id,n)?'tok':'tno'}">${ITEMS[id].n} ×${n}（有 ${fmt(S.bank[id]||0)}）</li>`).join('')}</ul>
<div class="acts"><button class="btn gold" data-zfgo="1" ${lack.length||!ZF.site||!ZF.idea?'disabled':''}>${lack.length?'筹备不足':!ZF.site||!ZF.idea?'先选址和理念':'开宗立派'}</button></div>`)}
/* ================= 坊市 ================= */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-mkdels],[data-mkdelb]');if(!a)return;e.preventDefault();const m=mk();if(a.dataset.mkdels)delete m.sell[a.dataset.mkdels];if(a.dataset.mkdelb)delete m.buy[a.dataset.mkdelb];force=dirty=true});
const MKT=[['shop','商铺'],['ord','收购'],['auc','拍卖'],['auto','委托']];
const tLeft=t=>tFmt(Math.max(0,t-S.time));
function vShop(){const m=mk(),tab=S.mkTab||'shop',rl=repLv(),nx=REPN[rl+1];
const hd=`<div class="sh"><span class="big">${icon('coin')}</span><div><h2>坊市</h2><p>坊市声望越高，买东西越便宜、收购单给得越多。 声望 <b>${REPN[rl][1]}</b> ${fmt(m.rep)}${nx?` / ${nx[0]}`:''}${rl?` · 买价 -${pct(mkDisc())} · 收购 +${pct(mkBonus())}`:''}</p>${(()=>{const e=MKEV[m.ev||0];return `<p class="mkev">行情 <b>${e.n}</b>：${e.d}${Object.entries(e.m).map(([k,v])=>` <span class="${v>0?'tno':'tok'}">${CATN[k]} ${v>0?'↑':'↓'}${pct(Math.abs(v))}</span>`).join('')} · ${tLeft(m.evAt)}后变</p>`})()}</div></div><div class="tabs">${MKT.map(([k,n])=>`<button class="${tab===k?'on':''}" data-mktab="${k}">${n}</button>`).join('')}</div>`;
const ic=id=>`<span data-tipk="item:${id}">${icon(ITEMS[id].ic,ITEMS[id].c)}</span>`;
if(tab==='shop'){const lim=mkLim();
return hd+`<h4>常驻货 <span class="tool">随时有货，价钱是市价的 2.5 倍</span></h4><div class="mkg">${mkBase().map(id=>{const p=mkPrice(id);return `<div class="mki">${ic(id)}<b data-tipk="item:${id}">${ITEMS[id].n}<small>持有 ${fmt(S.bank[id]||0)}</small></b><span>${fmt(p)}</span><span class="mkb">${[1,10,100].map(n=>`<button class="chip" data-mkbuy="${id}:${n}" ${S.gold>=p*n?'':'disabled'}>×${n}</button>`).join('')}</span></div>`}).join('')}</div>
<h4>限量货 <span class="tool">${tLeft(m.rsAt)}后补货</span></h4><div class="mkg">${lim.map(([id,mx])=>{const p=mkPrice(id,3),st=m.stock[id]||0;return `<div class="mki ${st?'':'off'}">${ic(id)}<b data-tipk="item:${id}">${ITEMS[id].n}<small>剩 ${st}/${mx} · 持有 ${fmt(S.bank[id]||0)}</small></b><span>${fmt(p)}</span><span class="mkb"><button class="chip" data-mkbuy="${id}:1" ${st&&S.gold>=p?'':'disabled'}>买 1</button>${mx>=10?`<button class="chip" data-mkbuy="${id}:${mx}" ${st&&S.gold>=p?'':'disabled'}>全买</button>`:''}</span></div>`}).join('')}</div>
<h4>珍宝 <span class="tool">${tLeft(m.trAt)}后换一批</span></h4><div class="mkg">${m.tre.map((t,i)=>t.g?`<div class="mki tre">${slotIc(GEAR[t.b].slot,GEAR[t.b].c)}<b style="color:${QC[t.q]}">${QN[t.q]}·${GEAR[t.b].n}<small>${GSLOTN[GEAR[t.b].slot]}</small></b><span>${fmt(t.p)}</span><span class="mkb"><button class="chip" data-mktre="${i}" ${S.gold>=t.p?'':'disabled'}>买下</button></span></div>`:`<div class="mki tre">${ic(t.id)}<b>${ITEMS[t.id].n}${t.n>1?' ×'+t.n:''}<small>${t.id.startsWith('mj_')?'没学过的玉简':'稀有'}</small></b><span>${fmt(t.p)}</span><span class="mkb"><button class="chip" data-mktre="${i}" ${S.gold>=t.p?'':'disabled'}>买下</button></span></div>`).join('')||'<p class="tool">这一批已经卖完了。</p>'}</div>`}
if(tab==='auc'){const a=m.auc;if(S.bt<1)return hd+'<p class="tool">筑基后才有资格进拍卖会。</p>';if(!a)return hd;
return hd+`<p><b>${a.n}</b> · ${tLeft(a.t1)}后落槌。出价是「委托价」：先冻结灵石，落槌时价高者得，你只付对手出价的 1.05 倍；没拍到全额退还，离线也照常结算。</p><div class="mko">${a.lots.map((L,i)=>{const cur=aucCur(L),lead=L.my>=cur,nm=L.g?`<b style="color:${QC[L.q]}">${QN[L.q]}·${GEAR[L.b].n}</b>${GEAR[L.b].yb?' <span class="otag">妖宝</span>':''}`:`<b>${ITEMS[L.id].n}${L.n>1?' ×'+L.n:''}</b>`;
return `<div class="fig mkord" style="--oc:${L.g?QC[L.q]:'#e8c56a'}"><div class="row">${L.g?slotIc(GEAR[L.b].slot,GEAR[L.b].c):icon(ITEMS[L.id].ic,ITEMS[L.id].c)} ${nm}</div><p class="tool">${L.g?(L.af?L.af.map(affText).join('，'):'品质随机的妖宝'):ITEMS[L.id].d||''}</p><p>起拍 ${fmt(L.st)} · 当前最高 <b>${fmt(Math.max(cur,L.my))}</b>（${lead&&L.my?'你':L.who}）</p>${L.done?'<p class="tool">已落槌</p>':`<div class="acts"><button class="btn pri sm" data-aucbid="${i}">${L.my?'加价':'出价'} → ${fmt(Math.round(Math.max(cur,L.my)*1.15/10)*10)}</button>${L.my&&!lead?`<button class="btn sm" data-auccan="${i}">撤回 ${fmt(L.my)}</button>`:''}</div>${L.my?`<p class="${lead?'tok':'tno'}">${lead?'你暂时领先':'已被超过，可以加价'}（委托 ${fmt(L.my)}）</p>`:''}`}</div>`}).join('')}</div>`}
if(tab==='ord'){
return hd+`<p class="tool">同时挂 6 张收购单，${tLeft(m.oAt)}后刷新（锁定的保留）。品质越高给得越多：普通 ×1.2、良品 ×1.5、上品 ×2 另给灵晶、极品 ×3 另给悟道茶和洗髓丹。</p><div class="mko">${m.ord.map((o,i)=>{const ok=o.items.every(([id,n])=>has(id,n));return `<div class="fig mkord" style="--oc:${OTIER[o.ti][2]}"><div class="row"><b>${o.f}</b><span class="otag">${OTIER[o.ti][0]}</span><button class="chip ${o.lock?'on':''}" data-mklock="${i}">${o.lock?'已锁定':'锁定'}</button></div><p class="tool">${o.t}</p><ul class="tl">${o.items.map(([id,n])=>{const h=S.bank[id]||0;return `<li>${ic(id)} ${ITEMS[id].n} ×${fmt(n)} <span class="${h>=n?'tok':'tno'}">持有 ${fmt(h)}</span></li>`}).join('')}</ul><p>报酬 <b>${fmt(Math.round(o.g*(1+mkBonus())))}</b> 灵石 · 声望 +${o.rep}</p><div class="acts"><button class="btn pri sm" data-mkdel="${i}" ${ok?'':'disabled'}>交付</button>${ok?'':`<button class="btn sm" data-mkplan="${i}">安排生产</button>`}</div></div>`}).join('')}</div>`}
const own=Object.keys(S.bank).filter(k=>S.bank[k]>0&&ITEMS[k]&&ITEMS[k].v>0).sort((a,b)=>ITEMS[a].n.localeCompare(ITEMS[b].n,'zh')),base=mkBase(),T={};m.tl.forEach(([,k,v])=>T[k]=(T[k]||0)+v);
return hd+`<h4>自动卖出 <span class="tool">超出保留数的部分每 30 秒按市价卖掉，离线也照做</span></h4>
<div class="mkr">${Object.entries(m.sell).map(([id,k])=>`<span class="chip">${ITEMS[id].n} 保留 ${fmt(k)}<a href="#" data-mkdels="${id}">×</a></span>`).join('')||'<span class="tool">还没有规则</span>'}</div>
<div class="ctrl"><span><select id="mkS">${own.map(k=>`<option value="${k}">${ITEMS[k].n}（${fmt(S.bank[k])}）</option>`).join('')}</select> 保留 <input id="mkSk" type="number" min="0" value="100" style="width:80px"></span><button class="btn sm" data-mkadds="1">添加</button></div>
<h4>自动补货 <span class="tool">只补常驻货；低于下限就买到上限</span></h4>
<div class="mkr">${Object.entries(m.buy).map(([id,[lo,to,mx]])=>`<span class="chip">${ITEMS[id].n} 低于 ${fmt(lo)} 买到 ${fmt(to)}，单价≤${fmt(mx)}<a href="#" data-mkdelb="${id}">×</a></span>`).join('')||'<span class="tool">还没有规则</span>'}</div>
<div class="ctrl"><span><select id="mkB">${base.map(k=>`<option value="${k}">${ITEMS[k].n}（现价 ${fmt(mkPrice(k))}）</option>`).join('')}</select> 低于 <input id="mkBl" type="number" min="0" value="50" style="width:70px"> 买到 <input id="mkBt" type="number" min="1" value="200" style="width:70px"></span><button class="btn sm" data-mkaddb="1">添加</button></div>
<div class="ctrl"><span>自动补货时至少留 <input id="mkMin" type="number" min="0" value="${m.minG}" style="width:100px"> 灵石</span><button class="btn sm" data-mkmin="1">设定</button></div>
<h4>近一小时交易</h4>${Object.keys(T).length?ledTable(Object.entries(T).map(([k,v])=>[k,`${v>=0?'+':''}${fmt(v)} 灵石`])):'<p class="tool">还没有交易。</p>'}`}
/* ================= 账簿：收益分析 ================= */
const ph=v=>(v>=0?'+':'')+fmt(Math.round(v));
const hrs=h=>!isFinite(h)?'用不完':h<1/60?'不到 1 分钟':h<1?Math.round(h*60)+' 分钟':h.toFixed(1)+' 小时';
const hrs2=h=>!isFinite(h)?'用不完':h<1/60?'<1 分':h<1?Math.round(h*60)+' 分':h.toFixed(1)+' 时';
const itN=k=>ITEMS[k]?ITEMS[k].n:k;
/* 一颗材料拿去修炼能折合多少修为 */
const cultVal=id=>{const a=ACT.cult.find(x=>x.in&&x.in[id]&&!canDo(x,1));return a?xpGain(a)/a.in[id]:0};
function planAct(a){const d=dur(a),n=3600/d,f=a.sk==='alch'?burnP(a):0,r=[];
r.push(['每次用时',`${d.toFixed(2)} 秒，每小时约 ${fmt(Math.round(n))} 次`]);
r.push([`${SK[a.sk].n}${a.sk==='cult'?'修为':'经验'}`,`${ph(xpGain(a)*n)} / 小时`]);
if(a.in){let lim=Infinity;for(const k in a.in){const q=a.in[k]*n,hv=S.bank[k]||0;lim=Math.min(lim,hv/q);r.push([`消耗 ${itN(k)}`,`-${fmt(Math.round(q))} / 小时（存 ${fmt(hv)}，够 ${hrs(hv/q)}）`])}r.push(['材料能撑',hrs(lim)])}
if(a.out)for(const k in a.out)r.push([`产出 ${itN(k)}`,`+${fmt(Math.round(a.out[k]*n*(1-f)*(1+(B['dbl_'+a.sk]||0))))} / 小时${f?`（炸炉 ${pct(f)}）`:''}`]);
if(a.gear)r.push(['产出法宝',`约 ${fmt(Math.round(n))} 件 / 小时`]);
if(a.sk==='cult'&&a.in&&capStop())r.push(['注意','修为已圆满，这个动作会自动停下']);return r}
function planFight(m){const fs=S.fights.filter(f=>f.n===m.n),use=fs.length?fs:S.fights,t=use.length?use.reduce((a,f)=>a+f.t,0)/use.length:0,r=[];
if(!t)return [['还没有数据','打完几只后这里会算出每小时收益']];const kph=3600/(t+1.2),gold=(m.gold[0]+m.gold[1])/2,dm=1+(B.drop||0);let cv=0;
r.push(['平均每场',`${t.toFixed(1)} 秒（取最近 ${use.length} 场），每小时约 ${fmt(Math.round(kph))} 只`]);r.push(['灵石',`${ph(gold*kph)} / 小时`]);{const x=killXpS(m);if(x)r.push(['斗法感悟（修为）',`${ph(x*kph)} / 小时`])}
(m.drops||[]).forEach(([id,p,q])=>{const v=p*dm*q*kph;cv+=v*cultVal(id);r.push([`掉落 ${itN(id)}`,`约 ${fmt(Math.round(v*10)/10)} / 小时${cultVal(id)?`（折合修为 ${fmt(Math.round(v*cultVal(id)))}）`:''}`])});
if(cv)r.push(['妖丹折合修为',`${ph(cv)} / 小时（全部拿去炼化）`]);return r}
function mpBlock(){const b=mpBudget();if(!b.ls.length)return '<p class="tool">没有装备耗灵的法术。</p>';
const r=[['灵力上限',fmt(b.mx)],['战斗中自然回灵',`+${b.rg.toFixed(1)} / 秒`],['法术耗灵（满频施放）',`-${b.sp.toFixed(1)} / 秒 · ${b.ls.map(([n,c])=>`${n} ${c}`).join('、')}`],['净变化',`${b.net>=0?'+':''}${b.net.toFixed(1)} / 秒`]];
if(b.net<0){r.push(['满灵开打',`约 ${hrs(b.first/3600)}后第一次聚气`]);r.push(['之后循环',`施法约 ${Math.round(b.act)} 秒 → 聚气约 ${Math.round(b.jq)} 秒，聚气占 ${pct(b.share)}`]);r.push(['回灵丹',S.mpFood&&has(S.mpFood)?`${itN(S.mpFood)} ×${S.bank[S.mpFood]}，大约能多撑 ${hrs(b.pill/3600)}`:'没设或没有'])}else r.push(['结论','回灵跟得上，不会断法']);
return ledTable(r)}
const ledTable=r=>`<ul class="tbs2 led">${r.map(([a,b])=>`<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul>`;
/* 账簿：页面和随时弹出的面板共用；分 总览 / 查动作 / 修为路线 / 灵力 四栏 */
const LT={tab:'sum',sk:null};
function ledReal(){const R=ledRates();if(!R)return '<p class="tool">挂机满一分钟后开始统计（只算在线时间，离线收益另算）。</p>';
const xs=Object.entries(R.xp).sort((x,y)=>y[1]-x[1]).slice(0,6),its=Object.entries(R.it).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).slice(0,8);
return `<p class="tool">最近 ${Math.round(R.min)} 分钟的实际变化折成每小时，主身、分身、傀儡、战斗都算在内。</p>`+ledTable([['灵石',`${ph(R.gold)} / 小时`],...(R.kills?[['斩妖',`${fmt(Math.round(R.kills))} 只 / 小时`]]:[]),...xs.map(([k,v])=>[`${SK[k]?SK[k].n:k}${k==='cult'?'修为':'经验'}`,`${ph(v)} / 小时`]),...its.map(([k,v])=>[itN(k),`${ph(v)} / 小时${v<0&&S.bank[k]?`（存 ${fmt(S.bank[k])}，够 ${hrs(S.bank[k]/-v)}）`:''}`])])}
function ledCur(){const a=S.act&&ALLACT[S.act.id],m=S.act&&S.act.sk==='combat'&&MONM[S.act.id];
return m?`<h4>正在斩${m.n}</h4>${ledTable(planFight(m))}`:a?`<h4>正在${actName(a)}</h4>${ledTable(planAct(a))}`:'<p class="tool">现在待命。开始任意动作后，这里会算出它每小时的收益。</p>'}
function ledCult(){const cs=ACT.cult.filter(x=>!canDo(x,1)).map(x=>{const d=dur(x),xh=xpGain(x)*3600/d;let lim=Infinity;if(x.in)for(const k in x.in)lim=Math.min(lim,(S.bank[k]||0)/(x.in[k]*3600/d));return [x,xh,lim]}).sort((p,q)=>q[1]-p[1]);
return `<p class="tool">按现在的等级与加成，每种修炼方式挂一小时能得多少修为。${capStop()?'修为已圆满，耗材的修炼会自动停下。':''}</p><div class="ldt"><div class="ldh"><span>方式</span><span>修为 / 小时</span><span>材料</span><span></span></div>${cs.map(([x,xh,lim])=>`<div class="ldr ${S.act&&S.act.id===x.id?'on':''}"><span>${actName(x)}</span><span>${ph(xh)}</span><span>${x.in?(lim>0?'够 '+hrs2(lim):'<i class="tno">没有</i>'):'不耗'}</span><span>${S.act&&S.act.id===x.id?'<span class="tok">进行中</span>':x.in&&lim<=0?'':`<button class="chip" data-start="${x.id}">挂上</button>`}</span></div>`).join('')}</div>`}
/* 查动作：任选一门技艺，列出每个已解锁动作的每小时收益 */
function ledLook(){const sks=Object.keys(ACT).filter(k=>k!=='cult'&&navVis(k)&&ACT[k].length);if(!LT.sk||!sks.includes(LT.sk))LT.sk=S.act&&sks.includes(S.act.sk)?S.act.sk:sks[0];const k=LT.sk;
const list=ACT[k].filter(a=>!canDo(a,1)||canDo(a,1)==='已拥有').filter(a=>!a.tool).sort((a,b)=>b.lv-a.lv),nx=ACT[k].filter(a=>canDo(a,1)&&!a.tool).sort((a,b)=>a.lv-b.lv)[0];
const row=a=>{const d=dur(a),n=3600/d,f=k==='alch'?burnP(a):0;let lim=Infinity;if(a.in)for(const q in a.in)lim=Math.min(lim,(S.bank[q]||0)/(a.in[q]*n));
const out=a.out?Object.keys(a.out).map(o=>`${itN(o)} ${fmt(Math.round(a.out[o]*n*(1-f)))}`).join('、'):a.gear?`法宝 ${fmt(Math.round(n))} 件`:a.pup?'傀儡':'—';
return `<div class="ldr ${S.act&&S.act.id===a.id?'on':''}"><span>${actName(a)}<small>${a.lv} 级 · ${d.toFixed(1)} 秒</small></span><span>${ph(xpGain(a)*n)}</span><span>${out}${f?`<small>炸炉 ${pct(f)}</small>`:''}</span><span>${a.in?(lim>0?'够 '+hrs2(lim):'<i class="tno">缺料</i>'):'不耗'}</span><span>${S.act&&S.act.id===a.id?'<span class="tok">进行中</span>':!canDo(a)?`<button class="chip" data-start="${a.id}">挂上</button>`:''}</span></div>`};
return `<div class="catbar">${sks.map(x=>`<button class="zchip ${x===k?'on':''}" data-lsk="${x}">${sysIcon(x)}${SK[x].n}</button>`).join('')}</div>
<div class="ldt l5"><div class="ldh"><span>动作</span><span>经验 / 小时</span><span>产出 / 小时</span><span>材料</span><span></span></div>${list.map(row).join('')||'<p class="tool">这门技艺还没有可做的动作。</p>'}</div>${nx?`<p class="tool">下一个：${actName(nx)}（${canDo(nx,1)}）</p>`:''}`}
function ledBody(){const T=[['sum','总览'],['look','查动作'],['cult','修为路线'],['mp','灵力']];
const body=LT.tab==='look'?ledLook():LT.tab==='cult'?ledCult():LT.tab==='mp'?mpBlockV():`<h4>实测收益</h4>${ledRealV()}${(()=>{const T={};mk().tl.forEach(([,k,v])=>T[k]=(T[k]||0)+v);return Object.keys(T).length?`<h4>坊市交易（近一小时）</h4>`+vRates(Object.entries(T).map(([k,v])=>({h:icon('coin','#f2b632'),n:k,v})),'灵石'):''})()}${ledCurV()}${S.act&&S.act.sk==='combat'?dpsPanel():''}`;
return `<div class="ldg"><div class="tabs ltabs">${T.map(([k,n])=>`<button class="${LT.tab===k?'on':''}" data-ltab="${k}">${n}</button>`).join('')}</div>${body}</div>`}
function vLedger(){return `<div class="sh"><span class="big">${icon('book','#e8c56a')}</span><div><h2>账簿</h2><p>每小时得多少、耗多少。左栏底部的「账簿」图标在任何页面都能打开它。</p></div></div><div class="fig">${ledBody()}</div>`}
/* 随时弹出账簿 */
function ledOpen(){modal(`<h3>账簿</h3><div id="ldm">${ledBody()}</div>`)}
function ledRefresh(){const e=document.getElementById('ldm');if(e&&!$('#modal').hidden)setH(e,ledBody());else if(S.view==='ledger')dirty=force=true}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ltab],[data-lsk],[data-ledger]');if(!b)return;e.preventDefault();const d=b.dataset;
if(d.ledger){ledOpen();return}if(d.ltab)LT.tab=d.ltab;if(d.lsk)LT.sk=d.lsk;ledRefresh()});
setInterval(()=>{if(document.getElementById('ldm')&&!$('#modal').hidden&&!PDOWN)ledRefresh()},2000);
/* v0.115 珍藏：到手展示（每存档一次）与见闻录条目 */
const zcSrc=b=>{const G=GEAR[b];if(G.src)return G.src;if(G.sect)return SECTM[G.sect].n+'真传弟子 / 宗门宝库';if(b.startsWith('gj_'))return '秘境残兵，炼器修复';if(G.rw===2)return '五柄合兵同在身边，铸人王';if(G.rw)return '器谱合铸';if(G.yw!=null)return '妖王器谱';if(G.from)return '斩'+MONM[G.from].n;return '—'};
function zcShow(g,why){const G=GEAR[g.b],fx=G.fx||G.yb||{};modal(`<div class="zcshow"><div class="big">${gIc(g,G.slot)}</div><h3><span class="zcn">${gName(g)}</span></h3><p class="tool">${GSLOTN[G.slot]} · ${['','一','二','三','四','五','六'][gT(g)]}阶${gMk(g)?' · 本路 '+gMk(g):''} · 珍藏</p><p>${why||zcSrc(g.b)}</p><div class="fxl">${Object.keys(fx).length?fxText(fx).split('，').map(t=>`<span class="chip on">${t}</span>`).join(''):''}</div></div>`,null,'收起')}
function zcCodex(){const ks=Object.keys(GEAR).filter(isZC),got=S.meta.zcs||{},c=S.meta.codex.items,BT=['炼气','筑基','金丹','元婴','化神'];
 const re=S.meta.jyRe&&!S.jyReT&&!S.gear.some(x=>x.b==='zc_jieyun');
 return `<h4>珍藏 <span class="tool">· ${ks.filter(k=>c['g_'+k]).length} / ${ks.length}</span></h4><div class="zcgrid">${ks.map(k=>{const G=GEAR[k],o=got[k],h=c['g_'+k];return `<div class="zccard ${h?'':'no'}">${gIc({b:k,q:h?2:0,af:[]},G.slot)}<div><b>${h?`<span class="zcn">${gNm({b:k})}</span>`:'？？？'}</b><small class="tool">${GSLOTN[G.slot]} · ${zcSrc(k)}</small>${o?`<small class="tool">${new Date(o.t).toLocaleDateString()} · ${BT[o.bt]||''}得到${o.why?' · '+o.why:''}</small>`:h?'<small class="tool">早先得到</small>':''}${k==='zc_jieyun'&&re?'<button class="chip on" data-jyre="1">本世免费重领</button>':''}</div></div>`}).join('')}</div>`}
function vCodex(){dexSync();const c=S.meta.codex,ni=Object.keys(ITEMS).length+Object.keys(GEAR).length,hi=Object.keys(c.items).length,nm=MON.filter(m=>!m.qy).length,hm=Object.keys(c.mons).length,hf=Object.keys(c.forms).length,ng=GF.length,hg=S.gf.length,nd=DAO.length,hd=S.dao.length;
const swN=RWB.reduce((a,b)=>a+b.s.filter(x=>c.items['g_'+x]).length,0),rows=colRows(),cc=S.meta.colc||{},tot=S.meta.colTot||0,cm=S.meta.colm||0;
const row=r=>{const nd=Math.ceil(r[3]*r[4]),x=COLG[r[0]],done=cc[r[0]];return `<div class="fig"><h3>${r[1]}</h3><p>${r[2]} / ${r[3]}${r[5]!=null?` <span class="tool">· 本世 ${r[5]}</span>`:''}</p>${bar(Math.min(1,r[2]/nd)*100)}<p class="tool">${done?`<span class="tok">✓ 圆满</span> ${fxText(x.b)}`:`圆满（${r[4]<1?`${nd} 种`:'集齐'}）：道心 ${x.dx}，永久 ${fxText(x.b)}`}</p></div>`};
return `<div class="sh"><span class="big">${icon('codex','#7fd0b8')}</span><div><h2>见闻录</h2><p>人界总收集 <b>${(tot*100).toFixed(1)}%</b> · 圆满 ${Object.keys(cc).length}/${rows.length} 项</p>${bar(tot*100)}<ul class="tl"><li>每项按历世累计，转世不清零；小字是本世的数量</li><li>每项圆满一次性得道心和永久加成；总收集到 25%、50%、75%、100% 另有奖励</li><li>任一方子点右上角 ⏱ 可以「追踪」，缺什么、去哪找会列在每个页面顶部</li></ul></div></div>
<div class="tabs" role="tablist"><button role="tab" class="${CXPG==='sum'?'on':''}" data-cxpg="sum">总览</button><button role="tab" class="${CXPG==='dex'?'on':''}" data-cxpg="dex">物品图鉴 <small>${rows[0][2]}/${rows[0][3]}</small></button></div>${CXPG==='dex'?vDex():`
<h4>人界圆满 ${yuanN()} / ${yuanRows().length} <span class="tool">· 历世累计${S.meta.ach.yuanman?' · ✓ 已得名号「人界圆满」':'，全部完成得成就与名号「人界圆满」'}</span></h4>${yuanHtml(true)}<h4>毕业目标</h4><div class="shop">${COLM.map((x,i)=>`<div class="fig"><h3>${Math.round(x.p*100)}% · ${i<cm||tot>=x.p?x.n:'？？？'}</h3><p>道心 ${x.dx}${Object.keys(x.b).length?`，永久 ${fxText(x.b)}`:''}</p><p>${i<cm?'<span class="tok">✓ 已达成</span>':`<span class="tool">还差 ${((x.p-tot)*100).toFixed(1)}%</span>`}</p></div>`).join('')}<div class="fig"><h3>人道之力</h3><p>人王剑在手时，按人界总收集加伤害：现 +${(rdPow()*100).toFixed(1)}%（最多 +30%）</p><p>${rwKingOn()?'<span class="tok">生效中</span>':`<span class="tool">${S.meta.codex.items.g_rw_renwang?'装上人王剑后生效':'铸成人王剑后生效'}</span>`}</p></div></div>
<h4>收集</h4><div class="shop">${rows.map(row).join('')}</div>${zcCodex()}
<h4>人王剑合成树 <span class="tool">· 飞剑 ${swN}/25（得到过即算）</span></h4><div class="rwt">${RWB.map(b=>{const k=b.s.filter(x=>c.items['g_'+x]).length,got=c.items['g_'+b.g],kp=has('pu_'+b.id)||got;return `<div class="rwb ${got?'on':''}"><div class="rwh"><b>${kp?b.n:'？？？剑'}</b><span class="tool">${got?'✓ 已铸':kp?'已得器谱':'未得器谱'} · ${k}/5</span></div>${bar(k/5*100)}<div class="tkcs">${b.s.map(x=>{const g=c.items['g_'+x],sr=g?null:gearSrc(x);return `<${sr?`a href="#" data-go="${sr.go}" title="${sr.t}"`:'span'} class="tkc ${g?'ok':'miss'}">${gArtIc(x,'',g?'#8fe0b0':'#777')}${GEAR[x].n}${g?' ✓':''}</${sr?'a':'span'}>`}).join('')}</div>${kp&&!got?`<button class="btn" data-tk="fw${RWB.indexOf(b)}">${(S.track||[]).includes('fw'+RWB.indexOf(b))?'取消追踪':'追踪合铸'}</button>`:''}</div>`}).join('')}${(()=>{const rk=has('pu_renwang')||c.items.g_rw_renwang;return `<div class="rwb king ${c.items.g_rw_renwang?'on':''}"><div class="rwh"><b>${rk?'人王剑':'？？？'}</b><span class="tool">${c.items.g_rw_renwang?'✓ 已铸':rk?'已得剑谱':'五柄合剑齐聚时自悟'} · 合剑 ${RWB.filter(b=>c.items['g_'+b.g]).length}/5</span></div>${rk&&!c.items.g_rw_renwang?`<button class="btn" data-tk="fw5">${(S.track||[]).includes('fw5')?'取消追踪':'追踪人王剑'}</button>`:''}</div>`})()}</div>
<h4>奇缘</h4><div class="rwt">${QYC.map(q=>{const o=(S.qy||{})[q.id],n=(S.meta.qy||{})[q.id]||0;return `<div class="rwb ${o&&o.done?'on':''}"><div class="rwh"><b>${o||n?q.n:'？？？'}</b><span class="tool">${o&&o.done?'✓ 本世已圆满':o?`进行中 · 第 ${o.s+1}/${q.steps.length} 步`:n?'本世尚未遇到':'尚未遇到'}${n?` · 历世圆满 ${n} 次`:''}</span></div><p class="tool">${o||n?q.rd:`${qyLvT(q)}起，${q.sk==='combat'?'斩妖':SK[q.sk].n}时可能遇到`}</p></div>`}).join('')}</div>
<h4>妖王 <span class="tool">· 同阶首破 ${YW.filter(y=>(S.meta.ywT||{})[y.i]).length}/${YW.length}</span></h4><div class="rwt">${YW.map(y=>{const seen=c.mons[y.id],tm=(S.meta.ywT||{})[y.i],n=S.kills[y.id]||0;return `<div class="rwb ${tm?'on':''}"><div class="rwh"><b>${seen?y.n:'？？？'}</b><span class="tool">${MAPS[y.map].n}${tm?' · ✓ 同阶首破':''}${seen?` · 本世已胜 ${n} 次`:''}</span></div><p class="tool">${seen?`镇守${MAPS[y.map].n}`:`${MONM[MAPS[y.map].boss].n}斩满 ${YWOPEN} 次后现身`}</p></div>`}).join('')}</div>
<h4>妖兽录 <span class="tool">· 研究圆满 ${RESMON().filter(m=>resLv(m)>=5).length}/${RESMON().length}，点妖兽看研究</span></h4><div class="mons">${MON.filter(m=>!m.qy).map(m=>`<${c.mons[m.id]&&!RESX.has(m.id)?`button data-res="${m.id}"`:'div'} class="mon">${c.mons[m.id]?sprite(m):'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="20" fill="#0003"/></svg>'}<span><b>${c.mons[m.id]?m.n:'？？？'}</b><small>${c.mons[m.id]?`${m.el}${m.cls?' · '+CLSN[m.cls]:''} · 累计斩 ${fmt(resK(m.id)||S.kills[m.id]||0)}${RESX.has(m.id)?'':` · <span class="rs r${resLv(m)}">${RESN[resLv(m)]}</span>`}`:''}</small></span></${c.mons[m.id]&&!RESX.has(m.id)?'button':'div'}>`).join('')}</div>`}`}
/* ================= 天劫：准备页 + 渡劫过程 ================= */
const bN=k=>`<b style="color:${BOLTN[k][1]}">${BOLTN[k][0]}</b>`;
/* v0.98.1 推演失败写明败因：气血还是道心 */
function failWhy(e){const F=[e.a,e.w,e.b].find(T=>!T.ok);if(!F)return '';const per=Math.round(12*(S.daoe&&S.daoe.includes('daoxin')?1.3:1));
return F.xmFail?`<p class="tno">败因：道心不够，心魔劫把道心耗尽了。</p>`:`<p class="tno">败因：气血不够${F.burnDie?'（雷火灼烧）':''}。</p>`}
function tribModal(){if(!TRIB[S.bt])return;const done=jieT(S.bt);S.jieSel=clamp(S.jieSel||0,0,2);const tier=S.jieSel,e=tribEst(tier);const TB=TRIB[S.bt],J=JIE[S.bt],a=e.a,T0=tribNew(true,tier),hpP=T=>Math.max(0,Math.round(tribLeft(T)*100));
const verdict=!e.b.ok?['过不了','#e87060']:!a.ok||!e.w.ok?['险','#e8c060']:['过','#7fd0a0'];
const fu=fuDefs(),row=(n,ok,v)=>`<li><span>${n}</span><span class="${ok?'tok':'tno'}">${ok?'✓':'—'} ${v}</span></li>`;
modal(`<h3>${TB.n}</h3><p class="tool">${TB.yuan?'化神圆满，不升境界；渡过此劫才能轮回。':''}劫云初聚，${T0.pow.length} 道${TB.small?'小劫雷':'天雷'}将依次落下，每道之间蓄势 ${TBREST} 秒；雷势浮动 ±3%。${TB.small?'小劫没有心魔。':''}</p>
<div class="row"><b>选档</b><select data-jiesel="1">${[0,1,2].map(t=>`<option value="${t}" ${t===tier?'selected':''}>第${'一二三'[t]}档 · ${J.names[t]}</option>`).join('')}</select></div>
<ul class="tbs2">${[0,1,2].map(t=>`<li><span style="white-space:nowrap;min-width:4.5em">${t===tier?'▸ ':''}第${'一二三'[t]}档${done===t?' ✓':''}</span><span style="flex:1;text-align:left;padding-left:6px${t===tier?';color:var(--gold,#f2c86a)':''}">${jieRwd(S.bt,t).join('；')}</span></li>`).join('')}</ul>
<p class="tool">渡过后不能重渡这一次突破，只记渡过的那一档；失败可以重来，也可以换档。${T0.cut>0?`降雷威 -${pct(T0.cut)}（功法、顿悟、单灵根${T0.useHf?'、护法符':''}，最多 -10%）。`:''}</p>
<details class="tbd"><summary>雷序、状态、准备与劫后收获</summary><ul class="tbp">${T0.pow.map(([p,k],i)=>{const b=a.bolts[i];return `<li><span>第 ${i+1} 道 ${bN(k)}</span><span>威力 ${fmt(p)}</span><span>${!b?'—':bF(k,'x')?`道心 -${fmt(b.dxd)}`:b.hp?`气血 -${fmt(b.hp)}`:'<b class="tok">完美抵御</b>'}</span><small>${BOLTN[k][3]}${rootAff(k)?` · 灵根亲和 -15%`:''}</small></li>`}).join('')}</ul>
<p class="tool">${S.jw?`劫后感悟 ${S.jw} 层，天雷 -${S.jw*5}%。`:''}</p>
<h4>你的状态</h4><ul class="tbs2">${row('气血',1,stv('hp',fmt(T0.hpMax)))}${row('灵力',1,stv('mp',fmt(T0.mpMax))+'（燃灵成盾，1 点灵力挡 1 点雷伤）')}${row('雷伤减免',1,stv('red','剩 '+pct(tribMul(T0)))+'（最低剩 25%）')}${row('法衣防御',aDef()>0,stv('def',fmt(Math.round(aDef()*2))))}${row('兵器斩雷',!!S.eq.weapon,S.eq.weapon?`每道最多斩 ${fmt(Math.round(wAtk()*3))}（不超过雷力的 20%）`:'没装兵器')}${row('淬体回复',L('ti')>0,`每扛一道 +${pct(Math.min(.08,L('ti')/1000))} 气血`)}${T0.hasDx?row('道心',1,`${fmt(T0.dxMax)}（神识减免 ${pct(shenRed())}）`):''}</ul>
<h4>渡劫准备</h4><ul class="tbs2">${row('护法阵盘',T0.useZ,T0.useZ?`阵法耐久 ${fmt(T0.zd)}`:'没有')}${row('护身符',fu.length,fu.length?fu.map(k=>ITEMS[k].n+'×'+S.bank[k]).join('、'):'没有')}${row('疗伤丹',S.food&&has(S.food),S.food&&has(S.food)?ITEMS[S.food].n+'×'+S.bank[S.food]:'没设或没有')}${row('回灵丹',S.mpFood&&has(S.mpFood),S.mpFood&&has(S.mpFood)?ITEMS[S.mpFood].n+'×'+S.bank[S.mpFood]:'没设或没有')}${row(ITEMS[tribPill()].n,T0.usePill,T0.usePill?'雷伤 ×0.85':'没有')}${TB.small?row('护法符',T0.useHf,T0.useHf?'雷威 -5%（计入降雷威上限）':'没有'):''}${row('战傀护法',T0.war,T0.war?'雷伤 ×0.8':'没有')}${row('渡劫功法',(B.trib||0)>0,(B.trib||0)>0?stv('trib','雷伤 -'+pct(Math.min(.5,B.trib))):'没有')}</ul>
<h4>劫后收获</h4><p class="tool">扛劫的手段不同，劫后所得也不同（按上面的预估，扛过才算）：</p><ul class="tbs2">${Object.values(TGK).map(g=>{const ok=a.ok&&g.c(a);return `<li><span style="white-space:nowrap">${g.n}</span><span ${ok?'class="tok"':'style="color:var(--mut)"'}>${ok?'✓ 预计可得 ':''}${g.d}：${g.g||fxText(g.b)}</span></li>`}).join('')}</ul>
</details><h4>天机推演 · 第${'一二三'[tier]}档</h4><p>推演结果 <b style="color:${verdict[1]}">${verdict[0]}</b>　预计剩余${T0.hasDx?'余力（气血与道心取低）':'气血'} ${Math.min(hpP(e.w),hpP(e.b))}%～${Math.max(hpP(e.w),hpP(e.b))}%（雷势浮动 ±3%）</p>${failWhy(e)}
<p class="tool">推演按「自动应劫」计算。阵盘、破境丹${TB.small?'、护法符':''}在引动时各耗一个；丹药和护身符用多少耗多少。</p>`,()=>tribStart(),'引动'+(TB.small?'小劫':'天劫'),'继续准备')}
/* 渡劫场景：劫云、护法阵、护盾、人物、落雷与飘字 */
function tribScene(T){const cl=[[120,30,90],[250,18,110],[390,26,120],[520,20,100],[330,44,140],[180,50,80],[470,52,90]];
return `<svg class="tbsvg" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="tbsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1230"/><stop offset=".7" stop-color="#2a2244"/><stop offset="1" stop-color="#151a24"/></linearGradient><radialGradient id="tbgr" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c8b8ff" stop-opacity=".9"/><stop offset="1" stop-color="#6a5ab0" stop-opacity="0"/></radialGradient><radialGradient id="tbshg" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".05"/><stop offset=".85" stop-color="#ffd36a" stop-opacity=".25"/><stop offset="1" stop-color="#ffe7a0" stop-opacity=".7"/></radialGradient></defs>
<rect width="640" height="220" fill="url(#tbsk)"/><ellipse id="tbgl" cx="320" cy="20" rx="230" ry="70" fill="url(#tbgr)" opacity="0"/>
<g class="tbcl">${cl.map(([x,y,r],i)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.32}" fill="${i%2?'#2c2450':'#382e66'}" style="animation-delay:${-i*.7}s"/>`).join('')}</g>
<rect y="176" width="640" height="44" fill="#121a1e"/><path d="M0 176Q160 170 320 176T640 176" stroke="#2a3a40" fill="none"/>
<g id="tbzr" opacity="0"><ellipse cx="320" cy="182" rx="96" ry="16" fill="#7fd0a022" stroke="#7fd0a0" stroke-width="2" stroke-dasharray="10 6" class="tbspin"/><ellipse cx="320" cy="182" rx="70" ry="11" fill="none" stroke="#7fd0a088" stroke-width="1.5"/></g>
<g id="tbhero" transform="translate(320 176)"><g class="tbhi">${aura()}${hero()}</g></g>
<ellipse id="tbsh" cx="320" cy="122" rx="54" ry="64" fill="url(#tbshg)" stroke="#ffe7a0" stroke-width="1.5" opacity="0"/>
<rect id="tbwf" width="640" height="220" fill="#fff" opacity="0" pointer-events="none"/>
<g id="tbxm" opacity="0">${[0,1,2,3,4].map(i=>`<path d="M${240+i*40} 0C${200+i*50} 60 ${300+i*10} 80 ${300+i*10} 120" stroke="#c070ff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`).join('')}</g><path id="tbb1" d="" fill="none" stroke-width="5" stroke-linejoin="round" opacity="0"/><path id="tbb2" d="" fill="none" stroke="#fff" stroke-width="2" opacity="0"/>
<g id="tbfx"></g></svg>`}
function tbText(q,x,y,t,c,big){const g=q('#tbfx');if(!g)return;const e=document.createElementNS('http://www.w3.org/2000/svg','text');e.setAttribute('x',x);e.setAttribute('y',y);e.setAttribute('text-anchor','middle');e.setAttribute('fill',c);e.setAttribute('class','tbft'+(big?' big':''));e.textContent=t;g.appendChild(e);setTimeout(()=>e.remove(),1500)}
function tribAnim(T,q){const svg=q('.tbsvg');if(!svg)return;const rm=!!S.meta.rm,ph=T.done?0:Math.min(1,T.t/TBREST),need=T.done?1:Math.max(1,tribNeed(T)),sh=T.msh+T.fsh;
q('#tbgl').setAttribute('opacity',(ph*ph*.9).toFixed(2));q('#tbzr').setAttribute('opacity',T.zMax?(.25+.75*T.zd/T.zMax).toFixed(2):'0');q('#tbsh').setAttribute('opacity',sh>0&&!T.done?Math.min(1,.35+sh/need*.65).toFixed(2):'0');
svg.classList.toggle('charge',ph>.7);svg.classList.toggle('clear',T.done&&T.ok);svg.classList.toggle('fail',T.done&&!T.ok);
while(T.ev.length){const e=T.ev.shift();
if(e.k==='hit'&&bF(e.b.k,'x')){const b=e.b,xm=q('#tbxm');xm.classList.remove('tbon');xm.getBoundingClientRect();xm.classList.add('tbon');if(!rm){const h=q('.tbhi');h.classList.remove('xm');h.getBoundingClientRect();h.classList.add('xm')}
if(b.m)setTimeout(()=>tbText(q,230,90,`灵盾 -${fmt(b.m)}`,'#e8c56a'),150);setTimeout(()=>tbText(q,320,100,`道心 -${fmt(b.dxd)}`,'#d090ff',true),300)}
else if(e.k==='hit'){const b=e.b,c=BOLTN[b.k][1],yEnd=sh+b.m+b.f>0&&b.hp<b.P*.5?62:110;
const d1=bolt(320+rnd(-30,30),0,yEnd),b1=q('#tbb1'),b2=q('#tbb2');b1.setAttribute('d',d1);b1.setAttribute('stroke',c);b2.setAttribute('d',d1);
[b1,b2,q('#tbwf')].forEach(x=>{x.classList.remove('tbon');x.getBoundingClientRect();x.classList.add('tbon')});
if(!rm){const bx=q('.tbx');bx.classList.remove('shk');void bx.offsetWidth;bx.classList.add('shk');const h=q('.tbhi');h.classList.remove('hit');void h.getBoundingClientRect();if(b.hp)h.classList.add('hit')}
let y=72;[['剑',b.j,'#e0f0ff'],['阵',b.z,'#7fd0a0'],['盾',b.m,'#e8c56a'],['符',b.f,'#ffd36a']].forEach(([n,v,cc],i)=>{if(v>0){setTimeout(()=>tbText(q,[220,420,230,410][i],y+i*14,`${n} -${fmt(v)}`,cc),120+i*90)}});
setTimeout(()=>tbText(q,320,b.hp?100:90,b.hp?`-${fmt(b.hp)}`:'完美抵御！',b.hp?'#ff6a6a':'#ffe7a0',true),260);if(b.mpd)setTimeout(()=>tbText(q,380,130,`灵力 -${fmt(b.mpd)}`,'#6fb8ff'),420);if(b.dxd)setTimeout(()=>tbText(q,260,130,`道心 -${fmt(b.dxd)}`,'#d090ff'),420);if(b.ct)setTimeout(()=>tbText(q,320,150,`淬体 +${fmt(b.ct)}`,'#7fd0a0'),800)}
else if(e.k==='heal')tbText(q,290,140,`+${fmt(Math.round(e.v))} 气血`,'#7fd0a0');else if(e.k==='mp')tbText(q,350,140,`+${fmt(e.v)} 灵力`,'#6fb8ff');
else if(e.k==='burn')tbText(q,320,56,`燃灵 · 护盾 +${fmt(e.v)}`,'#e8c56a');else if(e.k==='fu')tbText(q,320,40,`祭出${e.n} +${fmt(e.v)}`,'#ffd36a')}}
/* 渡劫过程面板 */
let tribDom=null,tribSeen=-1;
function tribBar(n,v,mx,c){const p=mx>0?Math.max(0,Math.min(100,v/mx*100)):0;return `<div class="tbb"><span>${n}</span><div><i style="width:${p}%;background:${c}"></i></div><em>${fmt(Math.max(0,Math.round(v)))}${mx?' / '+fmt(Math.round(mx)):''}</em></div>`}
function boltLine(b){if(bF(b.k,'x'))return `<li>第 ${b.i+1} 道 ${bN(b.k)} 威力 ${fmt(b.P)}：神识 -${fmt(b.r)}${b.m?` · 灵盾 -${fmt(b.m)}`:''} → <b style="color:#d090ff">道心 -${fmt(b.dxd)}</b></li>`;
const ps=[['兵器',b.j],['灵根',b.g],['阵法',b.z],['减免',b.r],['法衣',b.d],['灵盾',b.m],['护符',b.f]].filter(x=>x[1]>0).map(([n,v])=>`${n} -${fmt(v)}`).join(' · ');
return `<li>第 ${b.i+1} 道 ${bN(b.k)} 威力 ${fmt(b.P)}：${ps||'无遮挡'} → ${b.hp?`<b class="tno">气血 -${fmt(b.hp)}</b>`:'<b class="tok">完美抵御！</b>'}${b.mpd?`，灵力 -${fmt(b.mpd)}`:''}${b.dxd?`，道心 -${fmt(b.dxd)}`:''}${b.ct?`，淬体 +${fmt(b.ct)}`:''}${bF(b.k,'s')?'，封疗':''}${bF(b.k,'b')?'，灼烧':''}</li>`}
function tribResult(T){const t=T.tot,nx=REALMS[T.bt+1];if(T.ok)return `<div class="tbres ok"><div class="jmbig t${T.tier}">${jieMark(T.tier)}<div><b>${JIE[T.bt].names[T.tier]}</b><small>${T.tier<2?'此劫另有更高的品阶':'此劫已至最高品阶'}</small></div></div><h3>${T.rate}</h3><p>你扛过了${TRIB[T.bt].n}${T.hasDx?'，道心未破':''}。</p><ul class="tbs2"><li><span>天雷总威力</span><span>${fmt(t.p)}</span></li>${t.j?`<li><span>兵器斩雷</span><span>${fmt(t.j)}</span></li>`:''}${t.g?`<li><span>灵根亲和</span><span>${fmt(t.g)}</span></li>`:''}<li><span>护法阵吸收</span><span>${fmt(t.z)}</span></li><li><span>减免</span><span>${fmt(t.r)}</span></li><li><span>法衣抵消</span><span>${fmt(t.d)}</span></li><li><span>灵力护盾</span><span>${fmt(t.m)}</span></li><li><span>护身符</span><span>${fmt(t.f)}</span></li><li><span>实际损失气血</span><span>${fmt(t.hp)}</span></li>${T.cuiti?`<li><span>淬体回复</span><span>${fmt(T.cuiti)}</span></li>`:''}${T.hasDx?`<li><span>道心</span><span>${fmt(Math.round(T.dx))} / ${fmt(T.dxMax)}</span></li>`:''}</ul><p class="tool">服丹 ${T.food} 颗、回灵 ${T.mpf} 颗、祭符 ${T.fuUsed.length} 张。${T.tx?`雷霆淬体：炼体 +${fmt(T.tx)} 经验。`:''}</p><div class="acts"><button class="btn gold" data-tb="close">${nx&&!TRIB[T.bt].yuan?'踏入'+nx.n:'道果已成'}</button></div></div>`;
return `<div class="tbres no"><h3>渡劫失败</h3><p>${T.xmFail?`第 ${T.i} 道过后道心破碎，心魔吞噬了你的神识。`:T.burnDie?`第 ${T.i} 道火雷的余焰把你烧倒了。`:`你倒在了第 ${T.i} 道天雷之下，这一道还差约 ${fmt(Math.max(1,-Math.round(T.hp)))} 点气血${T.i<T.pow.length?`，后面还有 ${T.pow.length-T.i} 道`:''}。`}</p><ul class="tbs2"><li><span>护法阵吸收</span><span>${fmt(t.z)}</span></li><li><span>减免</span><span>${fmt(t.r)}</span></li><li><span>灵力护盾</span><span>${fmt(t.m)}</span></li><li><span>护身符</span><span>${fmt(t.f)}</span></li><li><span>丹药回复</span><span>${fmt(Math.round(T.heal))}</span></li><li><span>承受伤害</span><span>${fmt(t.hp)}</span></li></ul><p>修为保住了，只是身受重伤。劫后感悟 ${S.jw} 层：下次天雷 -${S.jw*5}%（最多 4 层，成功后清空）。</p><div class="acts"><button class="btn" data-tb="close">回去准备</button></div></div>`}
function tribDraw(){const T=TRB;if(!T){if(tribDom){tribDom.remove();tribDom=null;tribSeen=-1}return}
if(!tribDom){tribDom=document.createElement('div');tribDom.id='tribo';tribDom.innerHTML=`<div class="tbx"><h3>${TRIB[T.bt].n}</h3><div class="tbsc">${tribScene(T)}</div><div class="tbst"></div><div class="tbbt"><button class="btn" data-tb="eat">服丹</button><button class="btn" data-tb="burn">燃灵成盾</button><button class="btn" data-tb="fu">激发符箓</button><button class="btn" data-tb="ff">直接结算</button><label class="tbau"><input type="checkbox" data-tb="auto" checked> 自动应劫</label></div><div class="tbend"></div><ul class="tblog"></ul></div>`;document.body.appendChild(tribDom)}
const q=s=>tribDom?tribDom.querySelector(s):null;
tribAnim(T,q);
if(!T.done){const nx=T.pow[T.i],sh=T.msh+T.fsh;setH(q('.tbst'),`<div class="tbn">第 ${T.i+1} / ${T.pow.length} 道 · ${bN(nx[1])} · 威力约 ${fmt(nx[0])}</div>${tribBar('雷势',T.t,TBREST,BOLTN[nx[1]][1])}${tribBar('气血',T.hp,T.hpMax,'#e06060')}${tribBar('灵力',T.mp,T.mpMax,'#5aa0e8')}${tribBar('护盾',sh,0,'#e8c56a')}${T.zMax?tribBar('阵法',T.zd,T.zMax,'#7fd0a0'):''}${T.hasDx?tribBar('道心',T.dx,T.dxMax,'#c070ff'):''}${T.seal>0?'<span class="tbtag">封疗中</span>':''}${T.burn>0?'<span class="tbtag" style="color:#ff7a4a">灼烧中</span>':''}<p class="tool">疗伤丹 ×${T.fd} · 回灵丹 ×${T.mf} · 护身符 ×${Object.values(T.fu).reduce((a,b)=>a+b,0)}</p>`)}
else{setH(q('.tbst'),'');q('.tbbt').hidden=true;if(!q('.tbres'))q('.tbend').innerHTML=tribResult(T)}
if(tribSeen!==T.bolts.length){tribSeen=T.bolts.length;q('.tblog').innerHTML=T.bolts.map(boltLine).join('')}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tb]');if(!b||!TRB)return;const k=b.dataset.tb,T=TRB;if(k==='auto')return;e.preventDefault();
if(k==='eat'){if(T.cdF<=0)tribEat(T)}else if(k==='burn')tribBurn(T,T.mpMax*.3);else if(k==='fu')tribFu(T);else if(k==='ff'){let g=0;while(!T.done&&g++<9999)tribStep(T,.25);T.ev=T.ev.filter(e=>e.k==='hit').slice(-1);/* 直接结算：只播最后一道雷，飘字不叠成一团，逐雷记录看下方 */tribEnd()}
else if(k==='close')tribClose();else if(k.startsWith('go:')){tribClose();S.view=k.slice(3);force=dirty=true}tribDraw()});
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.tb==='auto'&&TRB)TRB.auto=t.checked});
/* 渡劫弹窗选档：换档后重新推演 */
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.jiesel){S.jieSel=+t.value;tribModal()}});
const CHOPEN=new Set([CHANGELOG[0][0]]);let CHALL=false;
function chlHtml(){const row=([v,d,xs])=>{const hd=xs[0].split(/[：。]/)[0].slice(0,26),o=CHOPEN.has(v);return `<li class="chr"><button class="chb" data-chv="${v}" aria-expanded="${o}"><b>v${v}</b><small>${d}</small><span class="chh">${hd}</span><i>${o?'▾':'▸'}</i></button><ul class="tl chx"${o?'':' hidden'}>${xs.map(x=>`<li>${x}</li>`).join('')}</ul></li>`};const N=5;return `<ul class="tl chl">${CHANGELOG.slice(0,N).map(row).join('')}</ul>${CHANGELOG.length>N?`<button class="btn chm" data-chall="1">${CHALL?'收起早期版本':`展开早期版本（${CHANGELOG.length-N} 个）`}</button>${CHALL?`<ul class="tl chl">${CHANGELOG.slice(N).map(row).join('')}</ul>`:''}`:''}`}
function vOpt(){return `${TESTMODE?`<div class="fig"><h3>测试模式</h3><p>正在测试模式中。测试存档和正式存档分开。</p><div class="acts"><button class="btn pri" data-x="tquit">退出测试模式</button></div></div>`:''}<div class="sh"><button class="big yjk" data-yj="1" aria-label="玉简">${icon('slip','#7fd0b8')}</button><div><h2>玉简</h2><p>进度每 5 秒自动保存在这个浏览器里。换设备时，复制存档码过去导入即可。</p></div></div><div class="ctrl"><span><b>减少动画</b> 关掉飘字、粒子、闪光和天气，场景只保留基本动作。</span><button class="btn ${S.meta.rm?'pri':''}" data-rmt="1">${S.meta.rm?'已开启':'开启'}</button></div><div class="ctrl"><span><b>境界异象</b> 场景画里各境界的专属效果和角色灵光，样子随渡劫品阶变化。</span><button class="btn ${S.meta.noGlow?'':'pri'}" data-glow="1">${S.meta.noGlow?'已关闭':'已开启'}</button></div><div class="ctrl"><span><b>修为圆满后</b> 妖丹、妖元丹这类耗材的修炼动作默认停下，免得白白吃光。开启后会继续炼化，只涨熟稔。</span><button class="btn ${S.meta.capGo?'pri':''}" data-capgo="1">${S.meta.capGo?'继续炼化':'自动停下'}</button></div>${gOn()?'<div class="ctrl"><span><b>入门引导</b> 正在跟着炼气期引导走。跳过后所有系统直接开放，引导不再出现。</span><button class="btn" data-gskip="1">跳过入门</button></div>':''}${!gOn()&&S.meta.sg?`<div class="ctrl"><span><b>系统上手引导</b> 新系统第一次开放时，带你做完第一次。已完成的不会重来。</span><button class="btn ${S.meta.sg.off?'':'pri'}" data-sgoff="1">${S.meta.sg.off?'已关闭':'已开启'}</button></div>`:''}<div class="ctrl"><span><b>场景</b> 点场景右上角的箭头可以收起；往下滚动时场景会自动缩小。</span><button class="btn" data-stc="1">${S.meta.stc?'展开场景':'收起场景'}</button></div><div class="fig"><h3>版本 v${VERSION} <span class="tool">${VDATE}</span></h3>${chlHtml()}</div>
${guideSec()}<div class="fig"><h3>导出</h3><textarea id="exp" readonly></textarea><div><button class="btn pri" data-x="copy">复制存档码</button></div></div>
<div class="fig"><h3>导入</h3><textarea id="imp" placeholder="粘贴存档码"></textarea><div class="acts"><button class="btn pri" data-x="load">读取存档</button><button class="btn" data-x="reset">彻底重来（连轮回也清空）</button></div></div>${vSave()}`}

/* ---------- 测试模式：独立存档，随意改数值 ---------- */
let YJ=[];const TPW='f6dfc7618739e57d26131b7dd925cfdf96d82fcc5268342dd639fab1530a02c6';
function setMode(test){try{save();if(test)localStorage.setItem('wendao-mode','test');else localStorage.removeItem('wendao-mode')}catch(e){}NOSAVE=true;location.reload()}
/* 测试面板输入值：页面刷新也保留 */
const TV={};document.addEventListener('input',e=>{const t=e.target;if(t&&['tlv','tsk','tlv1'].includes(t.id))TV[t.id]=t.value},true);document.addEventListener('change',e=>{const t=e.target;if(t&&['tlv','tsk','tlv1'].includes(t.id))TV[t.id]=t.value},true);
function vTest(){const sk=Object.keys(SK),mons=MON.filter(m=>!['sect_rival','zongzhu','xuehe'].includes(m.id)&&!m.qy);
const b=(t,l,cls='')=>`<button class="btn ${cls}" data-t="${t}">${l}</button>`;
return `<div class="sh"><span class="big">${icon('gear','#f2b632')}</span><div><h2>测试模式</h2><p>这里的存档和正式存档分开，怎么改都不影响正式进度。退出后回到正式存档。</p></div></div>
<div class="fig"><h3>灵根与体质</h3><p>当前：${rootHtml()} ${rootName()}</p><div class="acts"><button class="btn pri" data-retest="root">重测灵根</button><button class="btn pri" data-retest="body">重验体质</button></div><p class="tool">测试模式下重测次数不限，随时可测。</p>
<h4 style="margin-top:10px">自选</h4><div class="trs">${ELS.map(e=>`<label>${e}灵根 <select id="tr_${e}"><option value="0" ${!S.root.includes(e)?'selected':''}>无</option><option value="1" ${S.root.includes(e)&&!S.mut[e]?'selected':''}>有</option><option value="m" ${S.root.includes(e)&&S.mut[e]?'selected':''}>变异 · ${MUT[e].n}</option></select></label>`).join('')}
<label>混沌灵根 <select id="tr_hd"><option value="0">否</option><option value="1" ${S.hd?'selected':''}>是（五系齐全）</option></select></label>
${MENS.map(m=>`<label>根骨·${m} <select id="tr_gu_${m}"><option value="0">不通</option><option value="1" ${guHas(m)?'selected':''}>通</option></select></label>`).join('')}
<label>先天体质 <select id="tr_body"><option value="">无（凡体）</option>${TIZHI.filter(t=>t.w>0).map(t=>`<option value="${t.id}" ${S.body===t.id?'selected':''}>${t.n}</option>`).join('')}</select></label>
<label>后天体质 <select id="tr_body2"><option value="">无</option>${Object.keys(HOUTZ).filter(id=>TIZHIM[id]).map(id=>`<option value="${id}" ${S.body2===id?'selected':''}>${TIZHIM[id].n}</option>`).join('')}</select></label></div>
<div class="acts">${b('setroot','应用自选')}</div><p class="tool">后天体质选中后直接炼成并运转。至少要选一系灵根。</p></div>
<div class="shop">
<div class="fig"><h3>时间</h3><p>当前速度 ×${TSPD}</p><div class="acts">${[1,10,50,100].map(n=>b('spd:'+n,'×'+n,TSPD===n?'pri':'')).join('')}</div><div class="acts">${b('off:3600','模拟离线 1 小时')}${b('off:28800','模拟离线 8 小时')}</div></div>
<div class="fig"><h3>资源</h3><div class="acts">${b('gold:10000','灵石 +1 万')}${b('gold:1000000','灵石 +100 万')}${b('mats','所有材料 +100')}${b('books','全部法术玉简')}${b('full','满血满灵')}${b('contrib','宗门贡献 +1 万')}</div></div>
<div class="fig"><h3>等级</h3><label>所有技艺设为 <input id="tlv" type="number" min="1" max="99" value="${TV.tlv||50}" style="width:60px"></label> ${b('lvall','设定')}
<div style="margin-top:6px"><label>单项 <select id="tsk">${sk.map(k=>`<option value="${k}" ${TV.tsk===k?'selected':''}>${SK[k].n}</option>`).join('')}</select></label> <label>等级 <input id="tlv1" type="number" min="1" max="99" value="${TV.tlv1||30}" style="width:60px"></label> ${b('lvone','设定')}</div></div>
<div class="fig"><h3>境界</h3><div class="acts">${REALMS.map((r,i)=>b('bt:'+i,r.n,S.bt===i?'pri':'')).join('')}</div><p class="tool">修为直接拉到该境界大圆满，可以马上试突破。往上跳时逐个境界补发突破奖励（境界数值、新系统、元婴分身等），按 <select id="tstJie">${['第一档','第二档','第三档'].map((n,i)=>`<option value="${i}" ${(S.testJie||0)===i?'selected':''}>${n}</option>`).join('')}</select> 劫发。</p>${b('trib','播放渡劫动画')}</div>
<div class="fig"><h3>法术与功法</h3><div class="acts">${b('allspl','学会全部法术')}${b('allgf','学会全部功法')}${b('maxly','全部熟稔九层')}</div></div>
<div class="fig"><h3>伙伴</h3><label>加灵兽 <select id="tmon">${mons.map(m=>`<option value="${m.id}">${m.n}</option>`).join('')}</select></label> ${b('beast','收服')}</div>
<div class="fig"><h3>天地</h3><div class="acts">${b('bosses','击败全部首领（开放秘境）')}${b('ywyin','开启妖王并给引子各 5 份')}${b('rank:4','宗门长老')}${b('leader','成为宗主')}</div></div>
<div class="fig"><h3>存档</h3><div class="acts">${b('wipe','清空测试存档')}${b('exit','退出测试模式','pri')}</div></div>
</div>`}
function testAct(t){const [k,v]=t.split(':');if(k==='setroot'){const v2=id=>($('#'+id)||{}).value;const hd=v2('tr_hd')==='1';const root=hd?[...ELS]:ELS.filter(e=>v2('tr_'+e)!=='0'),mut={};ELS.forEach(e=>{if(v2('tr_'+e)==='m'&&root.includes(e))mut[e]=1});if(!root.length){log('至少选一系灵根','warn');return}
S.tested|=3;applyRoot({root,mut,hd,rootP:S.rootP,body:v2('tr_body')||null,gu:MENS.filter(m=>v2('tr_gu_'+m)==='1')});const b2=v2('tr_body2');S.bodies=S.bodies||[];if(b2&&!S.bodies.includes(b2))S.bodies.push(b2);S.body2=b2||null;recalc();checkSpells&&checkSpells();log(`已设为：${rootName()}${S.body?' · '+TIZHIM[S.body].n:''}${S.body2?' · 后天 '+TIZHIM[S.body2].n:''}`,'good');force=true;return}
if(k==='spd')TSPD=+v;
else if(k==='off')offline(+v,true);
else if(k==='gold')S.gold+=+v;
else if(k==='mats')Object.keys(ITEMS).forEach(i=>{if(!i.startsWith('mj_'))add(i,100)});
else if(k==='books')SPL.filter(x=>x.src==='book').forEach(x=>{if(!S.spl.includes(x.id))add('mj_'+x.id,1)});
else if(k==='full'){S.hp=maxHp();S.mp=maxMp()}
else if(k==='contrib')addContrib(10000);
else if(k==='lvall'){const n=clamp(+$('#tlv').value||1,1,99);for(const s in SK)if(s!=='cult')S.xp[s]=XPT[n-1]||0;checkSpells()}
else if(k==='lvone'){const s=$('#tsk').value,n=clamp(+$('#tlv1').value||1,1,99);S.xp[s]=xpT(s)[n-1]||0;checkSpells();log(`测试：${SK[s].n}设为 ${n} 级`,'')}
else if(k==='bt'){const to=+v;if(to>S.bt){while(S.bt<to){S.xp.cult=cultCap();finishBreak(false,'',true,S.testJie||0)}}else S.bt=to;recalc();S.xp.cult=cultCap();checkSpells()}
else if(k==='trib')FX.push({k:'trib',ok:true,xm:false});
else if(k==='allspl')SPL.forEach(x=>{if(!S.spl.includes(x.id)){S.spl.push(x.id)}});
else if(k==='allgf')GF.forEach(g=>{if(!S.gf.includes(g.id))S.gf.push(g.id)});
else if(k==='maxly'){S.spl.forEach(id=>S.shm[id]=MOVEXP[9]);S.gf.forEach(id=>S.gfm[id]=LAYERXP[9])}
else if(k==='beast'){addBeast($('#tmon').value)}
else if(k==='ywyin')YW.forEach(y=>{const bs=MAPS[y.map].boss;S.kills[bs]=Math.max(YWOPEN,S.kills[bs]||0);y.yin.forEach(([i,n])=>add(i,n*5));S.gold+=YWYIN[y.map]*5});else if(k==='bosses')MON.forEach(m=>{if(m.boss&&!['sect_rival','zongzhu'].includes(m.id))S.kills[m.id]=Math.max(1,S.kills[m.id]||0)});
else if(k==='rank'){if(!inSect())S.sect.id='ql';S.sect.rank=+v}
else if(k==='leader'){if(!inSect())S.sect.id='ql';S.sect.rank=4;becomeLeader('jiren')}
else if(k==='wipe'){modal('<h3>清空测试存档？</h3><p>只清空测试存档，正式存档不受影响。</p>',()=>{try{localStorage.removeItem(KEY)}catch(e){}NOSAVE=true;location.reload()});return}
else if(k==='exit'){setMode(false);return}
recalc();force=dirty=true;save();log('测试：已执行','')}
const enc=()=>btoa(unescape(encodeURIComponent(JSON.stringify(S))));
const VIEWS={ach:vAch,zs:vZs,test:vTest,combat:vCombat,dg:vDg,yw:vYw,sect:vSect,dong:vDong,gf:vGf,dao:vDao,life:vLife,bank:vBank,gear:vGear,shop:vShop,codex:vCodex,opt:vOpt,ledger:vLedger};

/* ---------- 渲染 ---------- */
const GATEDESC={shen:'神识：识海修炼，提高神识上限，驱使战傀、战阵、本命法宝。',farm:'灵田：种下灵种，定时收获灵草。',fu:'制符：画符箓，战斗与渡劫都用得上。',yushou:'御兽：收服与培养灵兽，陪你出战、产副产物。',sect:'宗门：六大宗门任选其一，接差事、换宝物、一路做到宗主。',dong:'洞府：开辟自己的洞府，建静室、丹房、灵泉。',zhen:'布阵：炼制阵盘，生活阵加经验，战阵助战。',dg:'秘境：一层层闯关，尽头有首领和宝箱。',dao:'道果：满足条件凝结道果，装配后永久加成。',kui:'傀儡术：炼制傀儡替你干活或出战。'};
/* 只显示本境界能解锁的系统 */
const navVis=k=>k==='yw'?MAPS.some(mp=>(S.kills[mp.boss]||0)>0)||ywWins()>0:gateOk(k)&&!(SK[k]&&SK[k].req&&S.bt<SK[k].req);
/* ---------- 炼气期新手引导（规格 20：v0.100 删掉的 15 步硬引导，修好毛病后恢复） ---------- */
const GA=id=>S.st.acts[id]||0;
const GUIDE=[
['cult','踏上仙途','在「修炼」开始「静坐吐纳」。挂着它，修为会自己涨。',()=>[GA('x1'),10],'次'],
['herb','寻凝露草','去「寻灵草」寻凝露草 8 株：炼 3 颗回春丹要 6 株，多备 2 株。',()=>[GA('h1'),8],'株'],
['wood','取青竹','「取灵木」取青竹 16 根：炼丹、熔炼、打剑都要用。',()=>[GA('w1'),16],'根'],
['alch','炼回春丹','「炼丹」用 2 株凝露草加 1 根青竹炼一颗。炸炉不算，缺料回去再采。',()=>[(S.st.ok||{}).a1||0,3],'颗'],
['combat','第一次斩妖','打开「斩妖」，点青岚山，挑一只山魈开打。',()=>[S.meta.st.kills,1],'只'],
['combat','攒一阶妖丹','气血低时会自动服回春丹；掉落直接进储物袋，妖丹之后炼化要用。',()=>[Math.min(3,(S.bank.yd1||0)+(S.st.acts.x2||0)),3],'颗'],
['cult','修炼到 5 级','回「修炼」静坐吐纳到 5 级。斩妖主要得妖丹和材料，修为靠修炼。',()=>[L('cult'),5],'级'],
['cult','炼化妖丹','「炼化一阶妖丹」比静坐快得多，每次耗 1 颗妖丹。',()=>[GA('x2'),3],'次'],
['mine','掘赤铜','「掘灵矿」掘赤铜矿 10 块，炼一块赤铜锭要 2 块。',()=>[GA('m1'),10],'块'],
['forge','炼器到 3 级','掘矿得赤铜矿，在「炼器」炼成铜锭，每炼一次涨经验，3 级才能打法宝。',()=>[L('forge'),3],'级'],
['forge','打一把青锋剑','用 2 块赤铜锭加 2 根青竹，打造青锋剑。',()=>[ACT.forge.reduce((n,a)=>n+(a.gear?GA(a.id):0),0),1],'件'],
['combat','穿上法宝','斩妖页「招式配置 → 装备」里点人形上的「兵器」格，把打好的青锋剑穿上。',()=>[SLOTS.some(sl=>S.eq[sl])?1:0,1],'件','eq'],
['ti','打熬肉身','「炼体」涨气血和减伤，以后渡劫全靠它。',()=>[L('ti'),5],'级'],
['zs','看看招式','招式越用越熟，九层圆满会进阶。打开「招式」页看看。',()=>[S.view==='zs'?1:0,1],''],
['cult','排个挂机队列','给「炼化一阶妖丹」点右上角 ⏱，设次数后加入队列；再给「静坐吐纳」也排一项。',()=>[Math.min(2,S.queue.length+(S.goal?1:0)),2],'项']];
const GFREE=['opt','bank','gear','shop','ach','codex','ledger','test'];
const HG=()=>S.meta.hg||(S.meta.hg={i:99,off:true,done:true});
function gOn(){const g=S.meta.hg;return !!(g&&!g.off&&g.i<GUIDE.length&&S.bt<1&&!TESTMODE&&S.root.length)}
function gAllow(k){if(!gOn()||GFREE.includes(k))return true;return GUIDE.slice(0,S.meta.hg.i+1).some(st=>st[0]===k)}
/* 锁住的系统第几步开放（不在 15 步里的，入门后开放） */
function gUnlockAt(k){const i=GUIDE.findIndex(st=>st[0]===k);return i<0?-1:i}
function gLockTip(k){const i=gUnlockAt(k);return i<0?'完成入门引导后开放':`完成入门第 ${i+1} 步「${GUIDE[i][1]}」后开放`}
const gDone=st=>{const [c,n]=st[3]();return c>=n};
let GDOPEN=-1;
function guideStep(){const g=S.meta.hg;if(!g||g.off||g.done&&g.i>=GUIDE.length)return null;if(!S.root.length)return g;if(S.bt>=1&&g.i<GUIDE.length)g.i=GUIDE.length;
 const was=g.i;while(g.i<GUIDE.length&&gDone(GUIDE[g.i]))g.i++;
 if(g.i!==was){dirty=force=true;GDOPEN=-1;if(g.i>=GUIDE.length&&S.bt<1&&!g.logged){g.logged=1;log('入门引导完成，炼气期的系统都已开放。','good')}}
 return g}
function guideBar(){const g=guideStep();if(!g||g.off||!S.root.length)return '';
 if(g.i>=GUIDE.length){return g.done||S.bt>=1||S.meta.lives>1?'':`<div class="gdb fin"><div class="gdt"><span class="gdn">入门完成</span><b>恭喜，踏上仙途了</b><span class="gdc">修炼 ${L('cult')} / 20 级</span></div><p>修炼到 20 级大圆满，修炼页会出现「渡${TRIB[0].n}」。炼气期的系统都已开放，更多系统随境界开放；想查某个系统，看「玉简」里的修行指南。</p><div class="gda"><button class="chip" data-gdone="1">收起</button></div></div>`}
 const [pg,t,d,f,u,ct]=GUIDE[g.i],[c,n]=f(),open=GDOPEN===g.i;
 return `<div class="gdb${open?' gdo':''}" data-gstep="${g.i}"><div class="gdt"><span class="gdn">引导 ${g.i+1}/${GUIDE.length}</span><b>${t}</b>${u?`<span class="gdc">${Math.min(c,n)} / ${n} ${u}</span>`:''}<button class="gdsk" data-gskip="1">跳过入门</button></div>${u?`<div class="gdbar"><span style="width:${Math.min(100,c/n*100)}%"></span></div>`:''}<p>${d}</p><div class="gda">${gGoBtn(pg,ct)}<button class="chip gdx" data-gdx="${g.i}">${open?'收起 ▴':'展开 ▾'}</button></div></div>`}
/* 引导「前往」：ct 是斩妖页招式配置的子页（eq 装备、fu 丹符），已在那一页就不显示 */
const gAt=(pg,ct)=>S.view===pg&&(!ct||(cSec==='cfg'&&(S.cfgTab||'zs')===ct));
const gGoBtn=(pg,ct)=>gAt(pg,ct)?'':`<button class="chip on" data-go="${pg}"${ct?` data-gcfg="${ct}"`:''}>前往 ›</button>`;
/* 引导当前要点的格子（人形兵器格、攻击符栏）加一圈光 */
function gHl(k){if(gOn()){const st=GUIDE[S.meta.hg.i];return !!st&&st[5]==='eq'&&k==='weapon'}if(typeof sgOn==='function'&&sgOn()){const s=SGS(),g=s.cur&&SGM[s.cur],p=g&&s.p[s.cur],st=p&&g.st[p.i];return !!st&&st[5]==='fu'&&k==='fuA'}return false}
let GSHK=null;function gShakeApply(){if(!GSHK||performance.now()>GSHK.until){GSHK=null;return}const b=document.querySelector(`#navList [data-go="${GSHK.k}"]`);if(b)b.classList.add('shk');const gb=document.querySelector('.gdb');if(gb)gb.classList.add('shake')}
function gShake(k){GSHK={k,until:performance.now()+450};dirty=force=true;render();setTimeout(()=>{if(GSHK&&performance.now()>=GSHK.until)GSHK=null},500)}
function gSkip(){modal('<h3>跳过入门引导？</h3><p>跳过后炼气期的系统直接开放，引导不再出现。</p>',()=>{const g=HG();g.i=GUIDE.length;g.off=true;g.done=true;SGS().off=true;log('已跳过入门引导，炼气期的系统都已开放。','');force=dirty=true;save()},'跳过','取消')}
const NEXTN=()=>S.bt<4?REALMS[S.bt+1].n:'';
const SLOTHINT={food:'<p class="tool">去「炼丹」炼回春丹。<a href="#" data-go="alch">前往炼丹</a></p>',mpFood:'<p class="tool">炼丹 3 级可炼「回灵散」（凝露草 ×3）。<a href="#" data-go="alch">前往炼丹</a></p>',fuA:'<p class="tool">攻击符来自「制符」，筑基后开放。</p>',fuD:'<p class="tool">护身符来自「制符」，筑基后开放。</p>',sp:'<p class="tool">法术和武技要先学会：秘籍可在坊市、宗门宝库、首领掉落中获得，学过的都在「招式」页。<a href="#" data-go="zs">前往招式</a></p>'};
function lockedView(k){return `<div class="rlm cmp"><div class="row"><h3>${(SK[k]&&SK[k].n)||({sect:'宗门',dong:'洞府',dg:'秘境',dao:'道果'}[k])} · 尚未解锁</h3></div><p>${GATEDESC[k]||''}</p><p>踏入 <b>${REALMS[GATE[k]].n}</b> 境界后开放。</p></div>`}
function render(){if(document.body.dataset.realm!==String(Math.min(S.bt,4)))document.body.dataset.realm=Math.min(S.bt,4);
guideStep();if(!gAllow(S.view))S.view=GUIDE[S.meta.hg.i][0];sgStep();if(!['opt','bank','gear','shop','ach','codex','gf','zs','life','combat','test'].includes(S.view)&&!navVis(S.view))S.view='cult';
const v=S.view;(S.meta.seen=S.meta.seen||{})[v]=1;
/* 手机上的「最近去过」快捷栏 */{const rc=S.meta.rc=(S.meta.rc||[]).filter(x=>x!==v&&x!=='test');rc.unshift(v);rc.length=Math.min(rc.length,7);const nm=k=>SK[k]?SK[k].n:((NAV.find(x=>x[0]===k)||[])[1]||k),el=$('#rcnt');if(el)setH(el,rc.length>1?'<em>最近</em>'+rc.map(k=>`<button class="${k===v?'on':''}" data-go="${k}">${sysIcon(k)}${nm(k)}</button>`).join(''):'')}
if(S.dead){setH($('#view'),vRebirth(),{fresh:render.v!=='dead'});render.v='dead';$('#stage').hidden=true}
else{$('#stage').hidden=false;if(v!=='opt'||force){{const gh=v==='opt'?'':guideBar();setH($('#above'),marchCard()+gh+(v==='opt'?'':sgBar(gh)))}setH($('#view'),(!gateOk(v)?lockedView(v):(VIEWS[v]||(()=>vSkill(v)))()),{pre:foldHeads,fresh:render.v!==v,force});render.v=v;if(v==='opt')$('#exp').value=enc()}}
document.body.dataset.sg=v==='combat'||v==='dg'||v==='yw'?'b':SK[v]?'m':'s';
{const tI=NAV.findIndex(x=>x[0]==='!'),NL=NAV.slice(0,tI),NT=NAV.slice(tI+1);
setH($('#navList'),NL.filter((e,i,A)=>{if(e[0]==='#'){let j=i+1;while(j<A.length&&A[j][0]!=='#'){if(navVis(A[j][0]))return true;j++}return false}return navVis(e[0])}).map(([k,n,ic])=>{if(k==='#')return `<h5>${n}</h5>`;
const ywF=S.act&&S.act.sk==='combat'&&MONM[S.act.id]&&MONM[S.act.id].yw,run=S.act&&(S.act.sk===k||(k==='dg'&&S.dgRun)||(k==='combat'&&S.act.sk==='combat'&&!S.dgRun&&!ywF)||(k==='yw'&&ywF)),lock=(SK[k]&&SK[k].req&&S.bt<SK[k].req)||!gateOk(k);
const lab=n||SK[k].n,lv=!gateOk(k)?`<i class="lc">${REALMS[GATE[k]].n}</i>`:SK[k]?`${L(k)} <i class="lc">/ ${lvCap(k)}</i>`:k==='sect'&&inSect()?RANKS[S.sect.rank].n.slice(0,2):k==='dong'?(DONGG[S.dong.g]||''):k==='gf'?`${S.gf.length} 部`:k==='yw'?`已胜 ${ywWins()} / ${YW.length}`:'';
const gl=!gAllow(k),gd=gOn()&&GUIDE[S.meta.hg.i][0]===k&&S.view!==k,nw=!gl&&!gd&&(!(S.meta.seen||{})[k]||sgLit(k));
return `<button data-go="${k}" data-tipk="nav:${k}" class="${S.view===k?'on':''} ${run?'run':''} ${lock?'lk':''} ${gl?'glk':''} ${gd?'gd':''}">${ic?icon(ic,'#7fd0b8'):icon(SK[k].ic,SK[k].c)}<span>${lab}${gl?'<svg class="glki" viewBox="0 0 24 24" aria-label="未开放"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none"/></svg>':''}${nw?'<i class="nd" aria-label="新"></i>':''}</span><small>${lv}${run?' ●':''}</small></button>`}).join(''));
setH($('#navTools'),NT.map(([k,n,ic])=>`<button data-go="${k}" class="${S.view===k?'on':''}" title="${n}" aria-label="${n}">${icon(ic,'#7fd0b8')}</button>`).join(''))}
{const k=S.view,ent=NAV.find(x=>x[0]===k),nm=ent?(ent[1]||SK[k]?.n||''):'',ic=ent&&ent[2]?icon(ent[2],'#7fd0b8'):SK[k]?icon(SK[k].ic,SK[k].c):'';setH($('#abTitle'),`${ic}<span>${nm}</span>${SK[k]?`<small>${L(k)}/${lvCap(k)}</small>`:''}`);placeStat()}
renderShell();
setH($('#log'),LOG.slice(0,LOGALL?LOG.length:8).map(l=>`<li class="${l.cls}">${logIc(l.m)}</li>`).join('')||'<li>消息会出现在这里。</li>');
setH($('#realm'),`${TESTMODE?'<b style="color:#f2b632">测试</b> · ':''}${S.daohao?`${esc(S.daohao)} · `:''}${S.meta.title?`「${S.meta.title}」`:''}<b class="jc${jieCurT()}">${realmName()}</b>`);$('#realm').dataset.tipk='jies:';
setH($('#age'),`第 <b>${S.meta.lives}</b> 世`);

const n=$('#now');if(!S.act)n.textContent='静候中';else if(S.act.sk==='combat')n.textContent=S.dgRun?`秘境：${DGS.find(d=>d.id===S.dgRun.id).n}`:C.heal>0?`疗伤中 ${Math.ceil(C.heal)} 秒`:`斩妖：${MONM[S.act.id].n}`;else{const a=ALLACT[S.act.id];if(n.__a!==a.id||!document.getElementById('np')){n.__a=a.id;n.innerHTML=`${actName(a)} ${bar(0,'np')}`}}
if(!S.dead)stageSync();
if(typeof tipSync==='function')tipSync();litApply();gShakeApply();dirty=false;force=false}
/* 进度条逐帧推进：在两次逻辑 tick 之间按已过时间插值 */
function smoothBars(now){const e=Math.min(.15,Math.max(0,(now-lastTickAt)/1000));
const w=(id,p)=>{const el=document.getElementById(id);if(el)el.style.width=clamp(p*100,0,100)+'%'};
if(S.act&&S.act.sk!=='combat'){const a=ALLACT[S.act.id];if(a){const p=(S.prog+e)/dur(a);w('ap',p);w('np',p);w('abp',p)}}else w('abp',0);
if(S.act&&S.act.sk==='combat'){if(!C.mon){w('pt',0);w('mt',0)}else{{const b=BSM[C.bsCur]||BSM[curBsId()],pz=C.jq||C.pfz>0,ee=pz?0:e,iv=bsIv(b);w('pt',(C.pt+ee)/iv);const tn=$('#pbsn');if(tn){const t=b.n+(C.bsSw?' · 灵力不足换用':'')+(C.jq?' · 聚气中':C.pfz>0?' · 被制住':C.tx?' · 调息':'');if(tn.textContent!==t)tn.textContent=t;$('#pbst').textContent=pz?'暂停':Math.max(0,iv-C.pt-ee).toFixed(1)+'秒'}
const now2=performance.now();S.spells.slice(0,spellSlots()).forEach((id,i)=>{const el=document.getElementById('cdi'+i);if(!el)return;const x=SPLM[id],cd=spCdOf(id),r=Math.max(0,cd-(C.spt[i]||0)-ee),wu=x.k==='wu',cost=(wu?x.zy:spCost(x))*(splLv(id)>=6?.75:1);document.getElementById('cdm'+i).style.height=(r/cd*100)+'%';document.getElementById('cds'+i).textContent=C.jq?'聚':C.pfz>0?'制':r>0?(r<10?r.toFixed(1):Math.ceil(r)):'';el.className='cdi'+(pz?' jq':'')+(r<=0&&!wu&&S.mp<cost?' nomp':'')+(r<=0&&wu&&(C.zy||0)<cost?' nozy':'')+(C.spF&&now2-(C.spF[i]||0)<350?' flash':'')})}if(!(C.frozen>0||C.stun>0||(C.bm&&C.bm.cast)))w('mt',(C.mt+e*monRate(C.mon))/C.mon.spd)}}
{const cw=document.getElementById('mcw');if(cw){const M=C.mon&&BOSSM[C.mon.id],c=C.bm&&C.bm.cast;cw.hidden=!c;if(c&&M){w('mcb',(c.t+e)/M.cast);$('#mcn').textContent='蓄力 · '+M.cn;$('#mcs').textContent=`${Math.max(0,M.cast-c.t-e).toFixed(1)}秒 · 打断 ${Math.min(100,Math.round(c.d/C.mon.hp/.06*100))}%`}}}
S.pups.forEach(p=>{if(p.kind==='avatar'){const st=avState(p);if(st){w('pj'+p.u,(p.av.p+e)/st.T);w('rdp'+p.u,(p.av.p+e)/st.T)}return}if(p.job&&ALLACT[p.job]){const a=ALLACT[p.job],ca=p.kind==='yy'&&!hasMat(a)?yyBase(a.sk)||a:a,x=(p.prog+e)/dur(ca);w('pj'+p.u,x);w('rdp'+p.u,x)}})}
function fast(){
$('#gold').textContent=fmt(S.gold);{const g=$('#abGold');if(g)setH(g,`<svg class="ic" viewBox="0 0 32 32" width="16" height="16"><path d="M16 3l8 8-8 18-8-18z" fill="#7fe0c0"/></svg>${fmt(S.gold)}`)}
const w=(id,p)=>{const e=document.getElementById(id);if(e)e.style.width=clamp(p*100,0,100)+'%'};
{const h=document.getElementById('sbh');if(h){const tt=(id,v)=>{const e=document.getElementById(id);if(e&&e.textContent!==v)e.textContent=v};w('sbh',S.hp/maxHp());tt('sbht',`${Math.ceil(S.hp)} / ${maxHp()}`);
const r=document.getElementById('sbr'),m=S.act&&S.act.sk==='combat'?C.mon:null;if(r){r.hidden=!m;if(m){w('sbmh',C.mhp/m.hp);tt('sbmn',m.n);tt('sbmt',`${Math.max(0,Math.round(C.mhp))} / ${m.hp}`)}}}}
const t=$('#phpt');if(t){w('php',S.hp/maxHp());t.textContent=`${Math.ceil(S.hp)} / ${maxHp()}`;w('pmp',S.mp/maxMp());$('#pmpt').textContent=`${C.jq?'聚气中，暂不出手 · ':C.mpLow&&S.time-C.mpLow<2?'灵力不足，法术停发 · ':''}${Math.floor(S.mp)} / ${maxMp()}`;w('pzy',(C.zy||0)/zyMax());{const dn=$('#dpsNow');if(dn&&Math.random()<.3)dn.innerHTML=dpsLine(C.fd||{},C.ft)}{const z=$('#pzyt');if(z)z.textContent=`${Math.floor(C.zy||0)} / ${zyMax()}`}const ps=$('#pst');if(ps){const t=[C.jieshi?stChip('jieshi','借势',C.jieshi,'闪避记层；下一次武技每层 +10%，并返还所耗战意的一半'):'',(S.zyStrat==='full'&&C.zyBurst)?stChip('zy','连放','','战意攒满，正在连着放武技'):'',armed()?stChip('jy','剑意',Math.min(20,Math.floor(C.jy||0))+'/20','满 20 自动斩出剑意斩'):'',C.sh>0?stChip('sh','护盾',fmt(Math.round(C.sh)),'先替你挡伤害'):'',C.zy>=zyMax()?stChip('zy','战意满','','战意已满'):'',C.tx?stChip('tx','调息','','灵力低于三成，边打边回灵'):'',C.pburn>0?stChip('burn','灼身',C.pburn+'秒','每秒受到灼烧伤害'):'',C.pfz>0?stChip('frozen','被控',C.pfz.toFixed(1)+'秒','战法和招式暂停'):''].join('');if(ps.innerHTML!==t)ps.innerHTML=t}}
if(C.mon){w('mhp',C.mhp/C.mon.hp);const m=$('#mhpt');if(m)m.textContent=`${Math.max(0,Math.round(C.mhp))} / ${C.mon.hp}${C.msh>0?' · 盾 '+Math.round(C.msh):''}`;const ms=$('#mst');if(ms){const W=C.ws||{};const t=[...MENSEQ.map(x=>W[x]?stChip(WUST[x].k,WUST[x].n,W[x],sigText(x)):''),C.down>0?stChip('down','倒地',C.down.toFixed(1)+'秒','无法出手'):'',C.burn?stChip('burn','灼烧',C.burn,'每秒受灼烧伤害；满 5 层灼爆'):'',C.poison?stChip('poison','中毒',C.poison,`每秒受毒伤；木系法术每层 +${Math.round(WUK.dushi*100)}%`):'',C.shock?stChip('shock','感电',C.shock,'每层让你的攻击暴击 +4%'):'',C.chill?stChip('chill','寒气',C.chill,`每层出手慢 ${Math.round(WUK.chill*100)}%，满 5 层冰封`):'',C.frozen>0?stChip('frozen','冰封',C.frozen.toFixed(1)+'秒','无法出手；被水系法术打中会碎冰'):'',C.stun>0?stChip('stun','震魂',C.stun.toFixed(1)+'秒','无法出手'):'',C.ccImm>0&&C.frozen<=0&&C.stun<=0?stChip('imm','抗控',C.ccImm.toFixed(1)+'秒','这段时间不会再被控住'):'',C.msh>0?stChip('msh','护体',fmt(Math.round(C.msh)),'先挡伤害，破甲能穿透'):'',C.bm&&C.bm.ar?stChip('armor','白骨甲',C.bm.ar,'每层减伤 10%，破防招式能击碎'):'',C.bm&&C.bm.sh>0?stChip('shell','玄甲',C.bm.sh.toFixed(1)+'秒','受伤 -70%，每秒回血；持续伤害不受影响'):'',C.mon&&BOSSM[C.mon.id]&&BOSSM[C.mon.id].enrage&&C.mhp/C.mon.hp<=BOSSM[C.mon.id].enrage?stChip('rage','狂暴','','出手快 30%'):'',...ywChips(),C.bm&&C.bm.ph>1&&C.mon&&BOSSM[C.mon.id]&&BOSSM[C.mon.id].p2?stChip('rage',C.bm.ph>=3?'天魔解体':'魔影','',C.bm.ph>=3?'每 10 秒蓄力天魔焰':'魔影助战'):''].join('');if(ms.innerHTML!==t)ms.innerHTML=t}}
if(S.view==='farm')S.farm.forEach((p,i)=>{if(p.seed)w('fp'+i,p.t/CROPS[p.seed].t)});
qyIco();
}

/* ---------- 交互 ---------- */
document.addEventListener('click',e=>{
const b=e.target.closest('button,a[data-go],g[data-cmap],g[data-go],g[data-stab],g[data-ttab],g[data-terr]');if(!b||b.disabled)return;const d=b.dataset;if(b.tagName==='A')e.preventDefault();
if(d.cmap!==undefined){S.cmap=+d.cmap<0?-1:+d.cmap;cTab='mon';window.scrollTo({top:$('#view').offsetTop-60})}else if(d.bankf){bankF=d.bankf;force=true}else if(d.actf){const [k,c]=d.actf.split(':');actF[k]=c;force=true}else if(d.go&&SK[d.go]&&!navVis(d.go)){log(`${SK[d.go].n}要到${REALMS[GATE[d.go]].n}才开放。`,'warn')}else if(d.go&&!gAllow(d.go)){closeDrawer();window.scrollTo({top:0});gShake(d.go)}else if(d.gdx!==undefined){GDOPEN=GDOPEN===+d.gdx?-1:+d.gdx;force=dirty=true}else if(d.sgoff){SGS().off=!SGS().off;force=dirty=true}else if(d.sgskip){sgFinish(d.sgskip,1)}else if(d.sgp){const s=SGS();s.cur=d.sgp;const g=SGM[d.sgp],p=s.p[d.sgp];if(g&&p){{const st=g.st[Math.min(p.i,g.st.length-1)],q=st[0];S.view=typeof q==='function'?q():q;if(st[5]){cSec='cfg';S.cfgTab=st[5]}}window.scrollTo({top:0})}force=dirty=true}else if(d.gdone){HG().done=true;force=dirty=true}else if(d.gskip){gSkip();return}else if(d.go){closeDrawer();S.view=d.go;(S.meta.seen=S.meta.seen||{})[d.go]=1;window.scrollTo({top:0});if(d.gcfg){cSec='cfg';S.cfgTab=d.gcfg}if(d.go==='sect')while(S.sect.q.length<3)S.sect.q.push(genQuest())}
else if(d.qhelp){qHelp();return}else if(d.logall){LOGALL=!LOGALL;force=true;dirty=true}else if(d.qyt){QYOPEN=!QYOPEN;force=dirty=true}else if(d.chv){const w=b.nextElementSibling;if(w){w.hidden=!w.hidden;if(w.hidden)CHOPEN.delete(d.chv);else CHOPEN.add(d.chv);b.setAttribute('aria-expanded',!w.hidden);b.querySelector('i').textContent=w.hidden?'▸':'▾'}return}else if(d.chall){CHALL=!CHALL;force=dirty=true}else if(d.shq){(S.meta.help=S.meta.help||{})[S.view]=1;document.querySelectorAll('.shq.lit').forEach(x=>x.classList.remove('lit'));const sh=b.closest('.sh'),w=sh&&sh.querySelector('.shx');if(w){w.hidden=!w.hidden;if(w.hidden)SHOPEN.delete(d.shq);else SHOPEN.add(d.shq);b.setAttribute('aria-expanded',!w.hidden)}return}
else if(d.start){S.goal=null;start(d.start);setTimeout(ledRefresh,0)}else if(d.fight)fight(d.fight);else if(d.yw)ywFight(d.yw);else if(d.qtog){S.meta.qopen=!S.meta.qopen;force=true}else if(d.cs){cSec=d.cs;force=true}else if(d.stc){S.meta.stc=!S.meta.stc;document.body.classList.toggle('stcol',!!S.meta.stc);const b=document.querySelector('.stc');if(b)b.innerHTML=chev(S.meta.stc?'dn':'up')}else if(d.hatch){$('#modal').hidden=true;eggHatch(d.hatch)}else if(d.qyi){QYPG=!QYPG;force=dirty=true}else if(d.capgo){S.meta.capGo=!S.meta.capGo;force=true}else if(d.rmt){S.meta.rm=!S.meta.rm;document.body.classList.toggle('rm',!!S.meta.rm);force=true}else if(d.glow){S.meta.noGlow=!S.meta.noGlow;force=true}else if(d.mtab){cTab=d.mtab;force=true}else if(d.dg)enterDg(d.dg);else if(d.stop)stop();
else if(d.bt==='pre')tribModal();else if(d.bt){$('#modal').hidden=true;breakthrough()}else if(d.sel)sel=d.sel==='-'?null:d.sel;else if(d.use)useItem(d.use);else if(d.zhen)placeZhen(d.zhen);
else if(d.res){resModal(d.res)}else if(d.idea){ideaSet($('#ideaSel').value)}else if(d.zzb){zzBuild(d.zzb)}else if(d.jx){jxGear(+d.jx)}else if(d.qy){qyGo(d.qy)}
else if(d.tktog){S.meta.tkopen=!S.meta.tkopen;force=true}else if(d.tk){trackOn(d.tk);$('#modal').hidden=true}else if(d.tkplan){trackPlan(d.tkplan)}
else if(d.sell){const[k,q]=d.sell.split(':');if(noTrade(k))return;const n=q==='all'?S.bank[k]:1;if(S.bank[k]>=n){S.gold+=sellP(k)*n;add(k,-n)}}
else if(d.eqg){const g=gearOf(+d.eqg),sl=GEAR[g.b].slot;S.eq[sl]=S.eq[sl]===g.u?null:g.u;S.hp=Math.min(S.hp,maxHp())}
else if(d.gup){gearUp(+d.gup)}
else if(d.tup){tierUp(+d.tup)}
else if(d.jyre){if(S.meta.jyRe&&!S.jyReT){S.jyReT=1;zcGive('zc_jieyun','前世扛过的劫云，本世重领')}}
else if(d.gsellall){const th=+d.gsellall,xs=S.gear.filter(g=>g.q<th&&!GEAR[g.b].yb&&!rwKeep(g)&&gearFree(g));let v=0;xs.forEach(g=>v+=gearPrice(g));S.gear=S.gear.filter(g=>!xs.includes(g));S.gold+=v;log(`卖出 ${xs.length} 件闲置法宝，得灵石 ${fmt(v)}`,'');force=true}else if(d.gsell){const g=gearOf(+d.gsell);if(!g||Object.values(S.eq).includes(g.u))return;S.gear=S.gear.filter(x=>x!==g);S.gold+=Math.round((GEARV[g.b]||gT(g)*40)*(1+.3*g.q))}
else if(d.harv)harvest(+d.harv);else if(d.fert)fert(+d.fert);else if(d.hall)harvestAll();
else if(d.bypall){bypTake()}else if(d.feed){const[u,f]=d.feed.split(':');feed(+u,f)}else if(d.bevo){evolve(+d.bevo)}
else if(d.pupfight){const p=S.pups.find(x=>x.u===+d.pupfight);setPupFight(p.u,!p.fight)}
else if(d.repair){const p=S.pups.find(x=>x.u===+d.repair);if(p&&!p.nr&&has('tieding')){add('tieding',-1);p.dur=100}}
else if(d.t)testAct(d.t);
else if(d.canwu)canwuDo(d.canwu);

else if(d.title!==undefined){S.meta.title=d.title||null}
else if(d.goal){goalModal(d.goal);return}
else if(d.gstart){const g=readGoal();S.queue=S.queue||[];$('#modal').hidden=true;startGoal(d.gstart,g)}
else if(d.gq){const g=readGoal();if(g.type==='item'&&(S.bank[g.item]||0)<=g.v){$('#modal').hidden=true;modal(`<h3>目标已经达成</h3><p>${ITEMS[g.item].n}现在只有 ${fmt(S.bank[g.item]||0)} 个，「剩 ${g.v} 个」一开始就满足了，这一项会直接跳过。换成「做 N 次」，或先攒些材料。</p>`);return}S.queue.push({id:d.gq,g});$('#modal').hidden=true;if(!S.act)nextInQueue();log(`已加入队列：${actName(ALLACT[d.gq])}（${goalTxt(g)}）`,'')}
else if(d.qdel!==undefined){S.queue.splice(+d.qdel,1)}
else if(d.qclear){S.queue=[]}
else if(d.ctab)S.cfgTab=d.ctab;
else if(d.yj){const now=Date.now();YJ=YJ.filter(t=>now-t<4000);YJ.push(now);if(YJ.length>=7){YJ=[];modal(`<h3>玉简微光</h3><p class="tool">玉简似乎在等一句话。</p><label class="dh"><input id="tpw" type="password" autocomplete="off"></label><div class="acts"><button class="btn pri" data-tpw="1">注入神识</button></div>`)}return}
else if(d.tpw){const v=($('#tpw')?.value||'').trim();crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)).then(h=>{const hex=[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('');if(hex===TPW)setMode(true);else{$('#modal').hidden=true;log('玉简毫无反应。','warn')}});return}
else if(d.zsq){const n=spellSlots(),id=d.zsq;const e=Array.from({length:n},(_,i)=>i).find(i=>!S.spells[i]);if(e!==undefined)setSlot('sp',e,id);else{modal(`<h3>替换哪一格？</h3><div class="sll2">${Array.from({length:n},(_,i)=>slCard({...spCardO(S.spells[i]),attr:`data-slset="sp|${i}|${id}"`,right:'换下'})).join('')}</div>`);return}}

else if(d.lawinfo){const steps=`<ul class="chk">${LAWSTEP.map(([t,f],i)=>`<li class="${f()?'ok':''}"><i>${f()?'✓':''}</i>第 ${i+1} 层：${t}</li>`).join('')}</ul>`;
if(!S.law||d.lawinfo==='change'){modal(`<h3>${S.law?'改换大道':'参悟大道雏形'}</h3><p>金丹得大道雏形，领悟第一层；元婴时道心定向，之后不能再改；化神掌握法则。${S.law?`现在修的是${LAWM[S.law].n}，改道不损失层数。`:''}</p>${steps}<div class="sll2">${LAWS.filter(l=>l.id!==S.law).map(l=>`<button class="slc" data-law="${l.id}"><span class="slic lawsl">${lawIcon(l.id,44)}</span><span class="slb"><b>${l.n}<i>${l.d}</i></b><small>${l.nodes.map((n,i)=>`${i+1}. ${n.d}`).join('<br>')}</small></span><em>${S.law?'改修':'参悟'}</em></button>`).join('')}</div>`);return}
const l=LAWM[S.law];modal(`<h3 class="lawh">${lawIcon(l.id,52)}${l.n}</h3><ul class="chk">${l.nodes.map((n,i)=>`<li class="${i<lawPts()?'ok':''}"><i>${i<lawPts()?'✓':''}</i>第 ${i+1} 层（${LAWSTEP[i][0]}）：${n.d}</li>`).join('')}</ul><p class="tool">${lawLocked()?'道心已定，不能再改。':'元婴之前还可以改道。'}</p>${lawLocked()?'':'<div class="acts"><button class="btn" data-lawinfo="change">改换大道</button></div>'}`);return}
else if(d.law){if(LAWM[d.law]&&(!S.law||!lawLocked())){const old=S.law;S.law=d.law;recalc();log(old?`你转修${LAWM[d.law].n}。`:`你悟得${LAWM[d.law].n}雏形。`,'good')}$('#modal').hidden=true}
else if(d.palm){rootTest(($('#dhIn')?.value||'').trim());return}else if(d.nigo){rootTest(PENDT,{ok:1});return}else if(d.nono){rootTest(PENDT,{plain:1});return}else if(d.reroll){if(canRe('rr'))rootModal(true);return}else if(d.bodytest){bodyModal();return}else if(d.bodyroll){bodyTest(($('#dhIn')?.value||'').trim());return}else if(d.rebody){if(canRe('rb'))bodyModal();return}else if(d.retest){if(d.retest==='root')rootModal(true);else bodyModal();return}else if(d.mclose){$('#modal').hidden=true}
else if(d.rootinfo){growRootModal();return}
else if(d.body2!==undefined){S.body2=d.body2||null;recalc();$('#modal').hidden=true;log(S.body2?`开始运转后天体质「${TIZHIM[S.body2].n}」`:'停下了后天体质','');force=true}
else if(d.xiling){const e=d.xiling;if(has('xilingguo')&&S.root.length>1){add('xilingguo',-1);S.root=S.root.filter(x=>x!==e);if(S.mut)delete S.mut[e];if(S.rootP)delete S.rootP[e];recalc();log(`${e}灵根已去，如今是${rootName()}。`,'good')}$('#modal').hidden=true}else if(d.stab)S.sectTab=d.stab;else if(d.ttab)S.townTab=d.ttab;
else if(d.terr&&RIVALS.find(x=>x.id===d.terr)){warModal(d.terr);return}else if(d.terr){const t=S.meta.town,R=REGIONS.find(x=>x.id===d.terr),V=RIVALS.find(x=>x.id===d.terr),o=R||V,got=R?t.regions[o.id]:t.rivals[o.id];modal(`<h3>${o.n}</h3><p>${R?{lingmai:'灵脉：灵脉品阶 +1',city:'城池：每次结算库银 +15，多招弟子',nest:'巢穴：每次结算产妖骨、妖兽肉'}[R.t]:'吞并后收编弟子（最多到居所上限，其余遣散换库银）、声望 +20、灵脉 +1'}</p><p>需宗门战力 ${o.pow}（当前 ${fmt(townPower(t))}）</p><div class="acts"><button class="btn pri" ${R?`data-claim="${o.id}"`:`data-annex="${o.id}"`} ${got?'disabled':''}>${got?(R?'已占领':'已吞并'):(R?(t.disc<5?'弟子不足 5 名':'派遣占领'):'宗门战')}</button></div>`);return}
else if(d.cdi!==undefined){const id=S.spells[+d.cdi];if(id){const x=SPLM[id];modal(`<h3>${x.n}</h3><div class="sll2">${slCard({...spCardO(id),attr:'data-slot="sp|'+d.cdi+'"',right:'换'})}</div><p class="tool">冷却 ${spCdOf(id).toFixed(1)} 秒 · ${x.k==='wu'?'消耗战意 '+x.zy:'消耗灵力 '+spCost(x)}</p>${lkText(x)}`)}return}
else if(d.slot){const[k,i]=d.slot.split('|');slotModal(k,+i);return}
else if(d.slset!==undefined){const[k,i,v]=d.slset.split('|');setSlot(k,+i,v);$('#modal').hidden=true}else if(d.gearf)S.gearF=d.gearf;
else if(d.eqslot){eqSlotModal(d.eqslot);return}
else if(d.eqpick){const[sl,u]=d.eqpick.split(':');S.eq[sl]=u?+u:null;S.hp=Math.min(S.hp,maxHp());recalc();$('#modal').hidden=true}
else if(d.pmenu!==undefined){const i=+d.pmenu;modal(`<h3>${S.presets[i].n}</h3><div class="acts"><button class="btn pri" data-psave="${i}">用当前搭配覆盖</button><button class="btn" data-pname="${i}">改名</button><button class="btn" data-pdel="${i}">删除</button></div>`);return}
else if(d.pdel!==undefined){S.presets[+d.pdel]=null;$('#modal').hidden=true}
else if(d.pload!==undefined)presetLoad(+d.pload);
else if(d.psave!==undefined){presetSave(+d.psave);$('#modal').hidden=true}
else if(d.pname!==undefined){const i=+d.pname,P=S.presets[i];if(P)modal(`<h3>给方案改名</h3><input id="pnm" maxlength="12" value="${P.n}" style="width:100%;min-height:40px;font-size:16px">`,()=>{const v=$('#pnm').value.trim();if(v)P.n=v},'保存');return}
else if(d.tame)S.tame=!S.tame;
else if(d.bfight){const b=S.beasts.find(x=>x.u===+d.bfight);if(b)setRole(b.u,b.role==='fight'?'idle':'fight')}
else if(d.q){const i=+d.q,q=S.sect.q[i];if(q&&qProg(q)>=q.n){if(q.t==='item')add(q.id,-q.n);addContrib(q.c);S.gold+=q.g;S.sect.q[i]=genQuest();log(`交付宗门差事：贡献 +${q.c}，灵石 +${fmt(q.g)}`,'good')}}
else if(d.qx){if(S.gold>=20){S.gold-=20;S.sect.q[+d.qx]=genQuest()}}
else if(d.spg){S.sectPg=d.spg}else if(d.ccgo){ccFight(d.ccgo)}else if(d.ccdef){$('#modal').hidden=true;ccDefFight()}else if(d.ccauto){$('#modal').hidden=true;ccInvGo(false)}
else if(d.vault){const v=inSect()&&sectVault(curSect()).find(x=>x[0]===d.vault);if(v&&v[0]==='pu_tiangang'&&S.sect.rank<2){log('真传弟子以上才能兑换天罡剑谱','warn');return}if(v&&/^(mj_|ccf_)/.test(v[0])&&ITEMS[v[0]].nt&&S.sect.rank<2){log('真传弟子以上才能兑换本宗新招与秘方','warn');return}if(v&&S.sect.contrib>=v[1]){S.sect.contrib-=v[1];if(GEAR[v[0]]){const g=zcGive(v[0],'宗门宝库兑换');log(`兑得「${gName(g)}」`,'good')}else add(v[0],1)}}
else if(d.gfbuy){const g=GFM[d.gfbuy];if(g&&inSect()&&curSect().gf.includes(g.id)&&S.sect.contrib>=g.cost&&S.bt>=g.req){S.sect.contrib-=g.cost;learnGf(g.id)}}
else if(d.promote){if(canPromote()){S.sect.rank++;log(`晋升为${RANKS[S.sect.rank].n}！`,'good');recalc()}}
else if(d.master){const m=MASTERS.find(x=>x.id===d.master);if(m&&inSect()&&m.sect===S.sect.id&&!S.sect.master){S.sect.master=m.id;if(m.gf)learnGf(m.gf,`拜入${m.n}门下，得传《${GFM[m.gf].n}》`);else log(`拜入${m.n}门下。`,'good');recalc()}}else if(d.join){joinSect(d.join)}else if(d.leave){const x=curSect();modal(`<h3>离开${x.n}</h3><ul class="tl"><li>身份、贡献、师承全部清零（已学功法保留）</li><li>${x.n}以后不再收你</li><li>30 分钟内不能拜入其他宗门</li></ul>`,()=>{leaveSect();render()})}
else if(d.xiaobi){const need=[0,60,160,320,600][S.bt]||600;const ok=power()>=need*(.7+Math.random()*.6);S.sect.bijiT=S.time+600;if(ok){const c=50*S.sect.rank;addContrib(c);log(`你在比试中胜出，贡献 +${c}`,'good')}else log('比试落败，回去再练练','warn')}
else if(d.mission){S.sect.mission=S.time+600*(1/(1+((B.mount||1)-1)));setTimeout(()=>{},0);log('你带着几名外门弟子出发了，十分钟后回来领赏。');S.sect.missionPay=1}
else if(d.faction){if(S.sect.contrib>=1500&&S.sect.faction<3){S.sect.contrib-=1500;S.sect.faction++;log(`又一位长老站到了你这边（${S.sect.faction}/3）`)}}
else if(d.jiren){S.act={sk:'combat',id:'sect_rival'};S.dgRun=null;resetC();S.view='combat';log('宗门大比开始！','good')}
else if(d.cuan){modal('<h3>逼宫</h3><p>你将与老宗主一战。胜了，宗主之位归你，但一部分弟子会出走、声望受损。</p>',()=>{S.act={sk:'combat',id:'zongzhu'};S.dgRun=null;resetC();S.view='combat';force=true;render()})}
else if(d.zili){zilModal();return}
else if(d.tgive)townGive(+d.tgive);else if(d.ttake)townTake(Math.floor((S.meta.town.gold||0)/2));else if(d.tup)townUp(d.tup);else if(d.claim){claim(d.claim);$('#modal').hidden=true}else if(d.annex){annex(d.annex);$('#modal').hidden=true}else if(d.pfight)S.meta.town.pfight=!S.meta.town.pfight;
else if(d.dup){const id=d.dup,f=DONG.find(x=>x.id===id),l=S.dong.b[id]||0;if(l>=dongMax()||(f.g&&S.dong.g<f.g))return;const k=dongCost(f,l);if(S.gold>=k.c&&k.it.every(([i,q])=>has(i,q))){S.gold-=k.c;k.it.forEach(([i,q])=>add(i,-q));S.dong.b[id]=l+1;recalc();syncPlots();log(`${DONG.find(x=>x.id===id).n}升至 ${l+1} 级`,'good')}}
else if(d.dmove){const g=S.dong.g,c=5000*4**g;if(g<3&&S.gold>=c&&has('zhenwen',5*(g+1))&&has('lingjing',3*(g+1))){S.gold-=c;add('zhenwen',-5*(g+1));add('lingjing',-3*(g+1));S.dong.g++;log(`洞府升为${DONGG[S.dong.g]}`,'good')}else log('材料不足','warn')}
else if(d.daoeq){const id=d.daoeq;if(S.daoe.includes(id))S.daoe=S.daoe.filter(x=>x!==id);else if(S.daoe.length<daoSlots())S.daoe.push(id);else{log('道果槽已满','warn');return}recalc()}
else if(d.perk)buyPerk(d.perk);
else if(d.jzz){$('#modal').hidden=true;S.view='cult';if(!(S.act&&S.act.id==='x1'))start('x1');force=true;render()}
else if(d.rebirth){if(!canAsc())return;modal(lhStart(),()=>{if(!canAsc())return;lhSettle();force=true;render()},'结算本世')}
else if(d.reborn){if(!canAsc()){S.dead=false;S.lhSet=null;force=true;render();return}modal(lhConfirm(),()=>{if(!canAsc())return;const o=lhOpts();rebirth({relic:o.relic?+o.relic:null,ident:o.ident||null,qc:o.qc||null,inh:o.inh});for(const x in LHP)delete LHP[x];S.view='cult';rootModal(true)},'转世')}

else if(d.order){const o=S.orders[+d.order];if(o&&has(o.id,o.q)){add(o.id,-o.q);S.gold+=o.p;S.orders.splice(+d.order,1);log(`交付收购单，得 ${fmt(o.p)} 灵石`,'good')}}
else if(d.dzrec!==undefined&&d.dzrec!==''){dzRecruit(+d.dzrec)}else if(d.dzpill){dzPick('pill',+d.dzpill);return}else if(d.dzgear){dzPick('gear',+d.dzgear);return}else if(d.dzgf){dzPick('gf',+d.dzgf);return}else if(d.dzgp){const[a,b]=d.dzgp.split(':');dzGivePill(+a,b);dzPick('pill',+a);return}else if(d.dzgg){const[a,b]=d.dzgg.split(':');dzGiveGear(+a,+b);$('#modal').hidden=true}else if(d.dzgt){const[a,b]=d.dzgt.split(':');dzTeach(+a,b);$('#modal').hidden=true}else if(d.dzheir){(S.meta.town.dz||[]).forEach(x=>x.heir=x.id===+d.dzheir?!x.heir:false);force=true}else if(d.wargo){const[v,m]=d.wargo.split(':');warGo(v,m,WARFU);$('#modal').hidden=true;return}else if(d.marchx){marchBack();return}else if(d.dfall){S.dfAll=!S.dfAll;force=true;return}else if(d.jzin){jzToggle();return}else if(d.jzgo){jzFight();return}else if(d.warpick){warResModal(d.warpick);return}else if(d.warres){const[v,k]=d.warres.split(':');$('#modal').hidden=true;const t0=S.meta.town,g0=t0.gold,l0=S.bank.lingjing||0,d0=t0.disc;warRes(v,k);warDone(k,v,{g:t0.gold-g0,l:(S.bank.lingjing||0)-l0,d:t0.disc-d0});return}else if(d.wvclose){const o=document.getElementById('warv');if(o)o.remove();return}else if(d.zf){const[k,v]=d.zf.split(':');const nm=$('#zfName')?$('#zfName').value:'';ZF[k]=v;zilModal();if($('#zfName'))$('#zfName').value=nm;return}else if(d.zfgo){const nm=$('#zfName').value;$('#modal').hidden=true;selfFound({name:nm,suf:ZF.suf,site:ZF.site,idea:ZF.idea});render();return}else if(d.aucbid!==undefined&&d.aucbid!==''){aucBid(+d.aucbid)}else if(d.auccan!==undefined&&d.auccan!==''){aucCancel(+d.auccan)}else if(d.mktab){S.mkTab=d.mktab;force=true}else if(d.mkbuy){const[id,n]=d.mkbuy.split(':');mkBuy(id,+n)}else if(d.mktre!==undefined&&d.mktre!==''){mkBuyT(+d.mktre)}else if(d.mklock!==undefined&&d.mklock!==''){const o=mk().ord[+d.mklock];if(o)o.lock=!o.lock;force=true}else if(d.mkdel!==undefined&&d.mkdel!==''){mkDeliver(+d.mkdel)}else if(d.mkplan!==undefined&&d.mkplan!==''){mkPlan(+d.mkplan)}
else if(d.mkadds){const id=$('#mkS').value,k=Math.max(0,+$('#mkSk').value||0);if(id){mk().sell[id]=k;log(`委托：${ITEMS[id].n}超过 ${fmt(k)} 自动卖出`,'')}force=true}else if(d.mkaddb){const id=$('#mkB').value,lo=Math.max(0,+$('#mkBl').value||0),to=Math.max(lo+1,+$('#mkBt').value||1);if(id){mk().buy[id]=[lo,to,mkPrice(id)*2];log(`委托：${ITEMS[id].n}低于 ${fmt(lo)} 自动买到 ${fmt(to)}`,'')}force=true}else if(d.mkmin){mk().minG=Math.max(0,+$('#mkMin').value||0);force=true}
else if(d.buy){const sh=SHOP.find(x=>x[0]===d.buy);if(sh&&S.gold>=sh[2]){S.gold-=sh[2];add(sh[0],sh[1])}}
else if(d.x==='mclose'){$('#modal').hidden=true;return}
else if(d.x==='mok'){$('#modal').hidden=true;const f=mOk;mOk=null;if(f)f();dirty=force=true;return}
else if(d.x==='mno'){$('#modal').hidden=true;const f=mCancel;mCancel=null;if(f)f();dirty=force=true;return}
else if(d.x==='copy'){const t=$('#exp');t.value=enc();navigator.clipboard.writeText(t.value).then(()=>log('存档码已复制','good')).catch(()=>{t.select();log('请手动复制')});return}
else if(d.x==='load'){svImport($('#imp').value);return}/* 导入先校验、备份当前存档，再刷新走读档迁移（save.js） */
else if(d.x==='tquit'){setMode(false);return}
else if(d.x==='reset'){modal('<h3>彻底重来？</h3><p>所有进度、轮回、道心、宗门都会清空。清空前会自动备份一份，可在下面「存档保护」还原。</p>',()=>{backupPush(JSON.stringify(S),VERSION,'重来前');S=freshLife(freshMeta());applyRoot(rollFull());resetC();LOG=[];save();recalc();rootModal(true)});return}
else return;
dirty=true;force=true;save()});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset,v=t.value||null;
if(d.zfs){const nm=$('#zfName')?$('#zfName').value:'';ZF[d.zfs]=v||(d.zfs==='suf'?'宗':null);zilModal();if($('#zfName'))$('#zfName').value=nm;return}if(t.id==='lszSel'){lszSet(v);return}if(t.id==='tstJie'){S.testJie=+v;return}if(t.id==='gySel'){gySet(v);return}if(t.id==='pfSel'){S.meta.town.pfight=v==='1';force=true;return}if(d.ccmode){ccS(d.ccmode).mode=v==='qiang'?'qiang':'lun';force=true;return}if(t.id==='food')S.food=v;else if(t.id==='qEnd')S.qEnd=v||'cult';else if(t.id==='retreat')S.retreat=+(v||0);else if(t.id==='fuA')S.fuA=v;else if(t.id==='fuD')S.fuD=v;
else if(d.spslot!==undefined){const i=+d.spslot;S.spells=S.spells.slice(0,spellSlots());while(S.spells.length<=i)S.spells.push(null);if(v&&S.spells.includes(v))S.spells[S.spells.indexOf(v)]=null;S.spells[i]=v;S.spells=S.spells.map(x=>x||null)}
else if(d.eqs){const sl=d.eqs;S.eq[sl]=v?+v:null;S.hp=Math.min(S.hp,maxHp());recalc()}
else if(d.gfs){const[sl,i]=d.gfs.split(':');if(v)['main','aux','move'].forEach(s=>S.gfe[s]=S.gfe[s].map(x=>x===v?null:x));S.gfe[sl][+i]=v;recalc()}
else if(d.mpst){S.mpStrat=t.value;C.bsSw=false;C.jq=false;force=true}else if(d.zyst){S.zyStrat=t.value==='full'?'full':'now';C.zyBurst=false;force=true}else if(d.potout){potC().out=t.value;force=true}else if(d.pot){const p=potC();p[d.pot]=d.pot==="mb"?t.checked:+t.value}else if(d.gsellq){S.meta.gsell=+t.value}else if(d.mk){mkAsk(+d.mk,t.value);render()}else if(d.rwf){rwForm(+d.rwf,t.value);render()}else if(d.warfu){WARFU=t.checked;const v=document.querySelector('[data-wargo]');if(v)warModal(v.dataset.wargo.split(':')[0])}else if(d.dzrole){const x=(S.meta.town.dz||[]).find(q=>q.id===+d.dzrole);if(x)x.role=t.value}else if(d.brole)setRole(+d.brole,v||'idle');else if(d.pjob&&v==='__rep'||d.pwar&&v==='__rep'){const p=S.pups.find(x=>x.u===+(d.pjob||d.pwar));if(p&&has('tieding')){add('tieding',-1);p.dur=100;log(`${pupName(p)}修好了`,'good')}force=true}
else if(d.pjob)setJob(+d.pjob,v);else if(d.pwar)setPupFight(+d.pwar,v==='1');else if(d.pseed&&v)plant(+d.pseed,v);
else return;dirty=force=true;save()});
const ROOTODDS=()=>{return `<details class="dhint"><summary>几率</summary><div class="oddg">${[['天灵根','5%'],['双灵根','15%'],['三灵根','40%'],['四灵根','30%'],['五行伪灵根','10%'],['每系变异','3%'],['混沌灵根','0.5%']].map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join('')}</div></details>`};
const BODYODDS=()=>`<details class="dhint"><summary>几率</summary><div class="oddg"><span>通一门</span><b>50%</b><span>通两门</span><b>35%</b><span>通三门</span><b>15%</b></div><p class="tool">四门：拳、掌、腿、剑，哪几门随机。特殊体质不再天生，要靠后天培养。</p></details>`;
const ROOTHINT=()=>`<details class="dhint"><summary>字义如何影响灵根</summary><div class="hintg">${ELS.map(e=>`<span class="el" style="background:${ELC[e]}">${e}</span><span>${HINT.el[e]}</span>`).join('')}</div>
<ul class="tl tool"><li>含哪一系的字，那一系越容易出现</li><li>只含一系意象，灵根更纯</li><li>同一段文字，结果永远相同</li></ul></details>`;
const BODYHINT=()=>`<details class="dhint"><summary>根骨有什么用</summary><ul class="tl tool"><li>武技分四门：拳、掌、腿、剑（身法已归入功法）</li><li>根骨里通的门，该门武技伤害 +15%</li><li>灵根只管法术，根骨只管武技</li><li>写下心念：同一段文字，结果永远相同</li></ul></details>`;
const canRe=k=>(S[k]||0)>0&&(TESTMODE||(S.bt===0&&S.time<600));
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rootDesc(){const rows=isHundun()?`<div class="rline"><span class="el hd">${rootHtml(true).replace(/^<span class="el hd"[^>]*>|<\/span>$/g,'')}</span><span>所有技艺</span><b>+${pct(RB[1])}</b></div>`:S.root.map(e=>{const m=(S.mut||{})[e];return `<div class="rline"><span class="el ${m?'mu':''}" style="background:${m?MUT[e].c:ELC[e]}">${m?MUT[e].n:e}</span><span>${ELEMSK[e].map(k=>SK[k].n).join('、')}</span><b>+${pct(rootB(ELEMSK[e][0]))}</b></div>`}).join('');
const extra=[`同系法术伤害 +${Math.round(RTB*100)}%`];if(isHundun())extra.push('渡劫雷威 -10%');if(isHundun())extra.push('五行伤害全部 +30%');
return `<div class="rres">${rootHtml(true)}<b>${rootName()}</b></div><div class="rlines">${rows}</div><p class="tool rx">${extra.join(' · ')}</p>${Object.keys(S.mut||{}).map(e=>`<p class="rmut"><b style="color:${MUT[e].c}">${MUT[e].n}灵根</b>${mutOld(e)?'<i class="oldtag" title="异变灵根已取消，老存档保留原效果，下一世不再带">旧</i>':''}${mutD(e)}</p>`).join('')}`}
function houHtml(){const own=S.bodies||[];const ids=Object.keys(HOUTZ).filter(id=>id!==S.body);
const aff=ELS.map(e=>{const k=(S.st.elKills||{})[e]||0,t=elAffT(e),nx=ELAFF[t];return `<span class="zchip" style="--c:${ELC[e]}" title="${nx?`下一档：该系斩妖 ${nx}`:'已满'}"><span class="el" style="background:${ELC[e]};width:18px;height:18px;font-size:11px">${e}</span>+${t*4}%<small> ${fmt(k)}${nx?'/'+fmt(nx):''}</small></span>`}).join('');
return `<h5 class="mh">后天体质 · 运转一种</h5><p class="tool">没有先天体质也能靠积累炼成。炼成后永久保留，可随时换着运转；先天体质另算，一直生效。</p><div class="hzl">${ids.map(id=>{const t=TIZHIM[id],has=own.includes(id),on=S.body2===id;const p=houP(id);
return `<button class="hz ${on?'on':''} ${has?'':'lk'}" ${has?`data-body2="${on?'':id}"`:'disabled'}><span><b style="color:${t.c}">${t.n}</b>${on?' <i>运转中</i>':''}<small>${t.d}</small>${has?'':`<small class="hzc">${HOUTZ[id].d}</small><span class="hzb"><span style="width:${Math.round(p*100)}%"></span></span>`}</span><em>${has?(on?'停下':'运转'):Math.floor(p*100)+'%'}</em></button>`}).join('')}</div>
<h5 class="mh">五行亲和</h5><div class="zrow">${aff}</div><p class="tool">用某系招式斩妖越多，该系伤害越高：${ELAFF.join(' / ')} 只各 +4%。没有这系灵根也能靠它补上差距。</p>`}
const bodyDesc=()=>bodyDesc0()+(body2On()?`<div class="rres"><span class="tz" style="border-color:${TIZHIM[S.body2].c};color:${TIZHIM[S.body2].c};font-size:16px">${TIZHIM[S.body2].n}</span>${tzOld(S.body2)&&!TZBAIYI.includes(S.body2)?'<i class="oldtag">旧</i>':''}<small class="tool"> 后天 · 运转中</small></div><p>${tzD(S.body2)}</p>`:'');
const guDesc=()=>`<div class="rres">${MENS.map(m=>`<span class="tz" style="${guHas(m)?'border-color:#e8c56a;color:#e8c56a':'opacity:.35'}">${m}</span>`).join('')}<b>根骨 · 通${['','一','两','三','四','五'][(S.gu||[]).length]}门</b></div><p>通的门，该门武技伤害 +${Math.round(GUB*100)}%，每淬骨一次再 +${Math.round(GROW.per*100)}%。</p>`;
const bodyDesc0=()=>S.body?`<div class="rres"><span class="tz" style="border-color:${TIZHIM[S.body].c};color:${TIZHIM[S.body].c};font-size:16px">${TIZHIM[S.body].n}</span>${tzOld(S.body)?'<i class="oldtag" title="特殊体质已取消，老存档保留原效果，下一世不再带">旧</i>':''}</div><p>${tzD(S.body)}</p>`:'';
/* 测灵碑：玉碑 + 五行灵珠，按掌后灵光自下而上，命中的灵珠依次点亮 */
const OPOS={土:[120,20],金:[34,96],木:[206,96],水:[198,200],火:[42,200]};const PENTA=ELS.map(e=>[e,...OPOS[e]]);
function steleSvg(lit){const on=e=>lit&&hasEl(e),col=e=>(S.mut||{})[e]&&!isHundun()?MUT[e].c:ELC[e];
const orbs=PENTA.map(([e,x,y],i)=>`<g class="orb ${on(e)?'on':''}" style="--d:${1.5+i*.18}s;--c:${col(e)}"><circle cx="${x}" cy="${y}" r="17" class="ob"/><circle cx="${x}" cy="${y}" r="26" class="oh"/><text x="${x}" y="${y+6}" text-anchor="middle">${lit&&(S.mut||{})[e]&&!isHundun()?MUT[e].n:e}</text></g>`).join('');
const runes=['天','地','玄','黄','宇','宙'].map((r,i)=>`<text x="${i%2?146:94}" y="${112+i*15}" class="rn" style="--d:${.7+i*.12}s">${r}</text>`).join('');
return `<svg viewBox="0 0 240 250" class="stl ${lit?'go':''}" aria-hidden="true"><defs>
<linearGradient id="sjade" x1="0" x2="1"><stop offset="0" stop-color="#1c3a36"/><stop offset=".5" stop-color="#2f5a52"/><stop offset="1" stop-color="#18302d"/></linearGradient>
<linearGradient id="sbeam" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#7fe0c0" stop-opacity="0"/></linearGradient>
<clipPath id="sclip"><path d="M80 214V86q40-38 80 0v128z"/></clipPath>
<filter id="sblur"><feGaussianBlur stdDeviation="5"/></filter></defs>
<ellipse cx="120" cy="222" rx="80" ry="12" fill="#0b1717"/><path d="M58 222q14-16 62-16t62 16" fill="#22403c"/>
<path d="M80 214V86q40-38 80 0v128z" fill="url(#sjade)" stroke="#9fd8c8" stroke-width="2"/>
<path d="M88 208V90q32-28 64 0v118z" fill="none" stroke="#9fd8c8" stroke-opacity=".35" stroke-dasharray="2 4"/>
<text x="120" y="90" text-anchor="middle" class="sttl">测灵</text>${runes}
<g clip-path="url(#sclip)"><rect class="beam" x="80" y="48" width="80" height="170" fill="url(#sbeam)"/></g>
<g class="palm"><path d="M110 196q-2-14 2-22l2 10 1-16 3 16 2-17 3 17 2-14 2 14 3-9q2 12-4 21z" fill="#ffe9a8"/><circle cx="120" cy="190" r="16" fill="#ffe9a8" filter="url(#sblur)" class="ring"/></g>
${orbs}${lit&&isHundun()?`<circle cx="120" cy="120" r="100" fill="none" stroke="#6fe0c8" stroke-width="3" class="hdr"/>`:''}</svg>`}
function rootModal(first){if(!first){modal(`<h3>灵根与体质</h3>${rootDesc()}${bodyDesc()}`);return}
modal(`<h3>测灵碑 · 测灵根</h3><div class="stele2">${steleSvg(false)}</div><label class="dh">写下你的道号，或一句心念<input id="dhIn" maxlength="24" placeholder="留空则听天由命" value="${esc(S.daohao||'')}"></label>${ROOTHINT()}${ROOTODDS()}<div class="acts"><button class="btn pri" data-palm="1">按下手掌</button></div>`)}
function rootReveal(){modal(`<h3>测灵碑 · 测灵根</h3><div class="stele2">${steleSvg(true)}</div><div class="reveal dl">${S.daohao?`<p class="dhq">「${esc(S.daohao)}」</p><p class="tool dhb">${secOf(MI().r)?`<b class="tj">天机感应：${secOf(MI().r).msg}</b>${MI().rn?`<br>${MI().rn}`:''}${S.ni?`<br><span class="tj">逆命：${S.ni}</span>`:''}`:biasTxt(S.daohao,'root')}</p>`:''}${rootDesc()}</div>
<div class="acts reveal dl">${canRe('rr')?`<button class="btn" data-reroll="1">重测灵根（还剩 ${S.rr} 次）</button>`:''}<button class="btn pri" data-bodytest="1">前往验骨台 ›</button></div>`)}
/* 验骨台：人形经脉图，灵力沿经脉游走，体质点亮周天 */
function boneSvg(lit){const c=lit&&S.body?TIZHIM[S.body].c:'#8fb1a8';
const mer=['M120 58V170','M120 92L92 120 84 150','M120 92L148 120 156 150','M120 170L104 214','M120 170L136 214'];
return `<svg viewBox="0 0 240 250" class="stl bone ${lit?'go':''}" style="--c:${c}" aria-hidden="true"><defs><filter id="bblur"><feGaussianBlur stdDeviation="6"/></filter></defs>
<ellipse cx="120" cy="226" rx="86" ry="14" fill="#0b1717"/><ellipse cx="120" cy="222" rx="74" ry="11" fill="none" stroke="#c890ff" stroke-opacity=".5"/>
<circle cx="120" cy="120" r="96" fill="none" stroke="#c890ff" stroke-opacity=".18" stroke-dasharray="3 6" class="spin"/>
<circle cx="120" cy="46" r="15" fill="#1f2f2d" stroke="#9fb8b0"/><path d="M100 64h40l10 52-8 58-8 44h-28l-8-44-8-58z" fill="#1f2f2d" stroke="#9fb8b0"/><path d="M100 66l-22 50 6 40M140 66l22 50-6 40" stroke="#9fb8b0" stroke-width="10" fill="none" stroke-linecap="round" opacity=".5"/>
${mer.map((d,i)=>`<path d="${d}" class="mer" style="--d:${.4+i*.25}s" pathLength="1"/>`).join('')}
${[[120,92],[120,130],[120,170]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" class="dt" style="--d:${1.2+i*.3}s"/>`).join('')}
<circle cx="120" cy="120" r="60" class="bglow" filter="url(#bblur)"/></svg>`}
function bodyModal(){if(MI().g){S.tested|=2;bodyReveal();return}modal(`<h3>验骨台 · 验根骨</h3><div class="stele2">${boneSvg(false)}</div><label class="dh">以何心念运转灵力<input id="dhIn" maxlength="24" placeholder="留空则听天由命" value="${esc(S.daohao||'')}"></label>${BODYHINT()}${BODYODDS()}<div class="acts"><button class="btn pri" data-bodyroll="1">运转灵力，探查经脉</button></div>`)}
function bodyReveal(){modal(`<h3>验骨台 · 验根骨</h3><div class="stele2">${boneSvg(true)}</div><div class="reveal dl">${S.daohao?`<p class="dhq">「${esc(S.daohao)}」</p><p class="tool dhb">${secOf(MI().g)?`<b class="tj">天机感应：${secOf(MI().g).msg}</b>${MI().gn?`<br>${MI().gn}`:''}`:biasTxt(S.daohao,'body')}</p>`:''}${guDesc()}${bodyDesc()}</div>
<div class="acts reveal dl">${canRe('rb')&&!MI().g?`<button class="btn" data-rebody="1">重验根骨（还剩 ${S.rb} 次）</button>`:''}<button class="btn pri" data-x="mclose">踏上仙途</button></div>`)}

/* ---------- 自绘下拉选单：替换浏览器自带的选择器（手机上是底部弹出面板，电脑上是贴着按钮的浮层） ---------- */
function enhanceSelects(root=document){root.querySelectorAll('select:not([data-ui])').forEach(sel=>{sel.dataset.ui='1';
if(false){/* 平铺按钮已停用：选项少也用下拉菜单（C 要求） *//* 选项少：平铺成一排按钮 */
const g=document.createElement('div');g.className='seg';g.setAttribute('role','radiogroup');
const draw=()=>{g.innerHTML=[...sel.options].map((o,i)=>`<button type="button" class="${i===sel.selectedIndex?'on':''}" data-i="${i}" ${o.disabled||sel.disabled?'disabled':''} aria-pressed="${i===sel.selectedIndex}">${o.textContent}</button>`).join('')};
draw();sel.after(g);sel.classList.add('selhid');sel._sync=draw;
g.addEventListener('click',e=>{const o=e.target.closest('button');if(!o||o.disabled)return;e.preventDefault();e.stopPropagation();if(+o.dataset.i===sel.selectedIndex)return;sel.selectedIndex=+o.dataset.i;draw();sel.dispatchEvent(new Event('change',{bubbles:true}))});return}
const b=document.createElement('button');b.type='button';b.className='sel'+(sel.dataset.cls?' '+sel.dataset.cls:'');b.disabled=sel.disabled;
const sync=()=>{const o=sel.options[sel.selectedIndex];const v=o&&!sel.dataset.cls&&o.dataset.ic;b.innerHTML=`<span>${v?icon(...v.split('|')):''}${o?o.textContent:''}</span><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>`};
sync();sel.after(b);sel.classList.add('selhid');sel._sync=sync;b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openPicker(sel,b)})})}
let picker=null,RDOH='';
function closePicker(){if(picker){picker.remove();picker=null}}
function openPicker(sel,btn){closePicker();const mob=innerWidth<760;
const w=document.createElement('div');w.className='pick'+(mob?' mob':'');
const lab=sel.closest('label'),sr=sel.closest('.sr');const title=sr?sr.querySelector('.sk').textContent:lab?[...lab.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim():'';
/* 选项可带 data-ic="图标|颜色"、data-sub（右侧小字）、data-cat（小分类标题）；optgroup 可带 data-ic；select 带 data-tabs 时每个 optgroup 是一个标签页 */
const opts=[...sel.options],ico=x=>{const v=x.dataset&&x.dataset.ic;if(!v)return '';const [a,b]=v.split('|');return icon(a,b)};
const ob=(o,i)=>{const pv=opts[i-1],hd=o.dataset.cat&&(!pv||pv.dataset.cat!==o.dataset.cat||pv.parentElement!==o.parentElement);return `${hd?`<div class="pk-c">${o.dataset.cat}</div>`:''}<button type="button" class="pk-o${i===sel.selectedIndex?' on':''}${o.dataset.cls?' '+o.dataset.cls:''}" data-i="${i}" ${o.disabled?'disabled':''}><span class="pk-l">${ico(o)}<span>${o.textContent}</span></span>${o.dataset.sub?`<small>${o.dataset.sub}</small>`:''}${i===sel.selectedIndex?'<b>✓</b>':''}</button>`};
const grps=[...sel.querySelectorAll('optgroup')],tabbed=!!sel.dataset.tabs&&grps.length>1;
let body;if(tabbed){const so=opts[sel.selectedIndex],act=Math.max(0,grps.findIndex(g=>so&&so.parentElement===g));
 body=`<div class="pk-tabs">${grps.map((g,gi)=>`<button type="button" class="pk-tab${gi===act?' on':''}" data-g="${gi}">${ico(g)}<span>${g.label}</span></button>`).join('')}</div>${opts.map((o,i)=>o.parentElement.tagName==='OPTGROUP'?'':ob(o,i)).join('')}${grps.map((g,gi)=>`<div class="pk-sec" data-g="${gi}" ${gi===act?'':'hidden'}>${opts.map((o,i)=>o.parentElement===g?ob(o,i):'').join('')}</div>`).join('')}`}
else body=opts.map((o,i)=>`${o.parentElement&&o.parentElement.tagName==='OPTGROUP'&&o===o.parentElement.firstElementChild?`<div class="pk-g">${ico(o.parentElement)}${o.parentElement.label}</div>`:''}${ob(o,i)}`).join('');
w.innerHTML=`<div class="pk-bg"></div><div class="pk-box${tabbed?' tabbed':''}" role="listbox">${mob&&title?`<div class="pk-t">${title}</div>`:''}${body}</div>`;
document.body.appendChild(w);picker=w;
const box=w.querySelector('.pk-box');
if(!mob){const r=btn.getBoundingClientRect();box.style.minWidth=Math.max(r.width,tabbed?340:160)+'px';const MH=Math.min(tabbed?480:560,box.scrollHeight+4);const below=innerHeight-r.bottom;box.style.left=Math.min(r.left,innerWidth-box.offsetWidth-8)+'px';
if(below<Math.min(MH+12,480)&&r.top>below){box.style.bottom=(innerHeight-r.top+4)+'px';box.style.maxHeight=Math.min(MH,r.top-12)+'px'}else{box.style.top=(r.bottom+4)+'px';box.style.maxHeight=Math.min(MH,below-12)+'px'}}
const cur=box.querySelector('.on');if(cur)cur.scrollIntoView({block:'nearest'});
w.querySelector('.pk-bg').onclick=closePicker;
box.addEventListener('click',e=>{const tb=e.target.closest('.pk-tab');if(tb){e.stopPropagation();box.querySelectorAll('.pk-tab').forEach(x=>x.classList.toggle('on',x===tb));box.querySelectorAll('.pk-sec').forEach(x=>x.hidden=x.dataset.g!==tb.dataset.g);return}const o=e.target.closest('.pk-o');if(!o||o.disabled)return;const oi=opts[+o.dataset.i],ni=[...sel.options].findIndex(x=>x.value===oi.value);if(ni<0){closePicker();return}sel.selectedIndex=ni;sel._sync();closePicker();/* 下拉打开期间原 select 被重画掉了：临时挂回页面再发 change */const det=!sel.isConnected;if(det)document.body.appendChild(sel);sel.dispatchEvent(new Event('change',{bubbles:true}));if(det)sel.remove()})}
addEventListener('keydown',e=>{if(e.key==='Escape')closePicker()});
addEventListener('resize',closePicker);
new MutationObserver(()=>enhanceSelects()).observe(document.body,{childList:true,subtree:true});
enhanceSelects();

/* ---------- 手机抽屉菜单 ---------- */
const MOB=matchMedia('(max-width:760px)');

/* ---------- 界面框架（v0.83.0）：顶条、右栏、页头说明折叠 ---------- */
let LOGALL=false,QYOPEN=false,QYPG=false;const SHOPEN=new Set();
/* 顶栏进度：等级到顶、修为圆满（可渡劫）是两回事，分开写（M08） */
function skProg(k){const lv=L(k),cap=lvCap(k);if(lv>=cap){const c=k==='cult';if(atCap(k))return {p:100,t:c?(S.bt<4?'大圆满 · 可渡劫':jieT(4)==null?'大圆满 · 可渡圆满劫':'大圆满 · 圆满劫已渡'):'已到当前境界上限'};
 const xp=S.xp[k]||0,cx=c?cultCap():XPT[cap]-1,cur=xpT(k)[lv-1]||0;return {p:Math.max(0,Math.min(100,(xp-cur)/Math.max(1,cx-cur)*100)),t:`等级已满 · 距${c?'大圆满':'本境上限'} ${fmt(Math.max(0,Math.ceil(cx-xp)))}`}}const xp=S.xp[k]||0,cur=xpT(k)[lv-1]||0,nx=xpT(k)[lv];const need=Math.max(0,Math.ceil(nx-xp));return {p:Math.max(0,Math.min(100,(xp-cur)/(nx-cur)*100)),t:`距下一级 ${fmt(need)}`}}
function renderShell(){const k=S.view,ent=NAV.find(x=>x[0]===k),nm=ent?(ent[1]||(SK[k]&&SK[k].n)||''):(SK[k]?SK[k].n:'');
const ic=ent&&ent[2]?icon(ent[2],'#7fd0b8'):SK[k]?icon(SK[k].ic,SK[k].c):'';let ex='';
if(SK[k]){const pg=skProg(k);ex=`<div class="tbx"><span>${L(k)} <i class="lc">/ ${lvCap(k)}</i> 级 · <span id="tbxt">${pg.t}</span></span><span class="bar"><i id="tbxp" style="width:${pg.p}%"></i></span></div>`}
const tl=$('#tbl');if(tl){const h=`${ic}<b>${nm}</b>${ex}`;if(tl.dataset.h!==h){tl.dataset.h=h;setH(tl,h)}}
/* 右栏 · 队列 */
setH($('#rq'),queuePanel()||`<div class="rqe">${icon('slip','#7fd0b8')}<span>队列为空</span>${qHelpBtn()}</div>`);
/* 右栏 · 同时在做 */
{const rows=[],a=S.act&&ALLACT[S.act.id];
if(S.act&&S.act.sk==='combat')rows.push([icon('cross','#7fd0b8'),S.dgRun?`秘境 · ${DGS.find(d=>d.id===S.dgRun.id).n}`:C.heal>0?`疗伤中`:`斩妖 · ${MONM[S.act.id].n}${fbkChip()}`,'本体']);
else if(a)rows.push([icon(SK[a.sk].ic,SK[a.sk].c),actName(a),'本体']);else rows.push([icon('wheel','#7fd0b8'),'静候中','本体']);
/* 同一种帮手排在一起：分身、化身、劳作傀、工匠傀、战傀、弟子 */
const KO={yy:0,avatar:1,labor:2,craft:3,war:4,dz:5};let lastK=null;[...S.pups].sort((a,b)=>(KO[a.kind]??9)-(KO[b.kind]??9)||(b.tier||0)-(a.tier||0)||a.u-b.u).forEach(p=>{const r=pupDoing(p);if(r){r[5]=p;r[6]=p.kind!==lastK;lastK=p.kind;rows.push(r)}});
/* v0.106：帮手差遣都在这里（每行末尾的下拉）；进度条逐帧由 smoothBars 推进，HTML 不变就不重画，免得打断下拉 */
const html=`<div class="rh"><h3>同时在做</h3></div><div class="dl">${rows.map(([i,t,w,pr,id,p,g1])=>`<div class="${id?'idle':''}${p?' rdh':''}${g1?' rdg':''}">${i}<span ${p?`data-tipk="pup:${p.u}"`:''}>${t}</span><small>${w}</small>${pr!=null&&p?`<i class="rdp"><b id="rdp${p.u}" style="width:0%"></b></i>`:''}${p?pupMenu(p):''}</div>`).join('')}</div>`;
if(html!==RDOH){RDOH=html;setH($('#rdo'),html)}}
/* 右栏 · 奇缘提示 */
{const L2=QYC.filter(q=>S.qy&&S.qy[q.id]&&!S.qy[q.id].done);setH($('#rqy'),L2.length?`<button class="qyl" data-qyt="1">${icon('slip','#c890ff')}<span>奇缘 · ${L2.length} 件进行中 ${QYOPEN?'▴':'▾'}</span></button>${QYOPEN?qyPanel():''}`:'')}
const lm=$('#logMore');if(lm)lm.textContent=LOGALL?'收起':'展开全部'}
/* 页头的大段说明收成页名旁一个「？」 */
function foldHeads(root){root.querySelectorAll('.sh').forEach(sh=>{const box=sh.querySelector(':scope>div:last-child'),h2=box&&box.querySelector('h2');if(!h2||h2.querySelector('.shq'))return;
const ex=[...box.children].filter(e=>e!==h2&&(e.matches('ul.tl')||(e.tagName==='P'&&e.textContent.length>56)));if(!ex.length)return;
const w=document.createElement('div');w.className='shx';ex.forEach(e=>w.appendChild(e));box.insertBefore(w,h2.nextSibling);
const id=S.view+':'+h2.textContent.slice(0,6),open=SHOPEN.has(id);w.hidden=!open;
const b=document.createElement('button');b.type='button';b.className='shq'+((S.meta.help||{})[S.view]?'':' lit');b.title='说明';b.setAttribute('aria-label','查看说明');b.setAttribute('aria-expanded',open);b.dataset.shq=id;h2.appendChild(b)})}
function placeStat(){const st=document.querySelector('.stat'),slot=document.getElementById('navStat'),hd=document.getElementById('tbr');if(!st)return;if(MOB.matches){if(slot&&st.parentNode!==slot)slot.appendChild(st)}else if(hd&&st.parentNode!==hd)hd.appendChild(st)}
MOB.addEventListener('change',()=>{placeStat();if(!MOB.matches)closeDrawer()});
function openDrawer(){document.body.classList.add('drawer');$('#menuBtn').setAttribute('aria-expanded','true');const on=document.querySelector('#nav button.on');if(on)on.scrollIntoView({block:'center'})}
function closeDrawer(){document.body.classList.remove('drawer');const b=$('#menuBtn');if(b)b.setAttribute('aria-expanded','false')}
$('#menuBtn').addEventListener('click',()=>document.body.classList.contains('drawer')?closeDrawer():openDrawer());
$('#drawerBg').addEventListener('click',closeDrawer);
addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
{let sx=null,sy=0,open=false;addEventListener('touchstart',e=>{if(!MOB.matches)return;const t=e.touches[0];open=document.body.classList.contains('drawer');if(open||t.clientX<24){sx=t.clientX;sy=t.clientY}else sx=null},{passive:true});
addEventListener('touchend',e=>{if(sx===null)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=Math.abs(t.clientY-sy);if(dy<60){if(!open&&dx>50)openDrawer();else if(open&&dx<-50)closeDrawer()}sx=null},{passive:true})}

/* ---------- 挂机目标与队列 ---------- */
function goalModal(id){const a=ALLACT[id];const ins=a.in?Object.keys(a.in):[];
modal(`<h3>${actName(a)}</h3><p class="tool">设一个停止条件，可以马上开始，也可以排进队列。</p>
<div class="gm"><label><input type="radio" name="gt" value="none" checked> 不限，一直做</label>
<label><input type="radio" name="gt" value="n"> 做 <input id="gv_n" type="number" min="1" value="50" style="width:72px"> 次</label>
<label><input type="radio" name="gt" value="lv"> 练到 <input id="gv_lv" type="number" min="1" max="99" value="${Math.min(lvCap(a.sk),L(a.sk)+5)}" style="width:60px"> 级（当前 ${L(a.sk)}，上限 ${lvCap(a.sk)}）</label>
${ins.length?`<label><input type="radio" name="gt" value="item"> <select id="gv_it">${ins.map(i=>`<option value="${i}">${ITEMS[i].n}</option>`).join('')}</select> 剩 <input id="gv_iv" type="number" min="0" value="0" style="width:60px"> 个就停</label>`:''}</div>
<div class="acts"><button class="btn pri" data-gstart="${id}">马上开始</button><button class="btn" data-gq="${id}">加入队列</button><button class="btn" data-mai="a:${id}">${maiGlyph(id)} 完整脉络</button>${a.in||a.gin?`<button class="btn gold" data-tk="${id}">${(S.track||[]).includes(id)?'取消追踪':'追踪这个'+recN(a.sk)}</button>`:''}</div>${a.in||a.gin?'<p class="tool">追踪后，每个页面顶部都会列出缺什么、去哪里找，还能一键把前置采集和制作排进队列。最多同时追踪 3 个。</p>':''}`,null,'','关闭')}
function readGoal(){const t=(document.querySelector('input[name=gt]:checked')||{}).value||'none';
if(t==='n')return {type:'n',v:Math.max(1,+$('#gv_n').value||1)};if(t==='lv')return {type:'lv',v:clamp(+$('#gv_lv').value||1,1,99)};if(t==='item')return {type:'item',item:$('#gv_it').value,v:Math.max(0,+$('#gv_iv').value||0)};return {type:'none'}}
function gearSrc(b){const a=ACT.forge.find(x=>x.gear===b);if(a)return {t:`炼器 · ${actName(a)}`,go:'forge'};const m=MON.find(x=>x.gd&&x.gd[0]===b);if(m)return {t:`斩${m.n}（妖宝）`,go:'combat'};if(b.startsWith('sw_'))return {t:'宗门宝库 / 拍卖会',go:'sect'};if(b.startsWith('gj_'))return {t:'秘境残兵，炼器修复',go:'dg'};return {t:'掉落或坊市',go:'combat'}}
function itemSrc(id){if(!SRCIDX)buildIdx();const s=SRCIDX.src[id]||[];return s.find(x=>x.go!=='shop'&&x.go!=='sect')||s[0]||null}
/* 技艺页右上角的卷轴：悬停看这门技艺有没有奇缘、几级开启；开启后亮起，点开是三步进度 */
const qyOf=v=>QYC.find(q=>q.sk===v);
function qyHint(q){const n=(S.meta.qy||{})[q.id],p=(S.pity||{})['qy_'+q.id]||0;return {t:`${n?q.n:'？？？'} · ${qyLvT(q)}起`,s:qyLvOk(q)?`${q.gear?'炼制法宝':q.sk==='combat'?'斩妖':SK[q.sk].n}时可能遇到，越久几率越高，最迟再 ${Math.max(1,QYMAX-p)} 次`:''}}
function qyIco(){const b=$('#qyi'),v=S.view,on=!S.dead&&!!(SK[v]||v==='combat')&&gateOk(v),q=on&&qyOf(v),o=q&&(S.qy||{})[q.id];
 if(b){b.hidden=!on;if(on){b.className='qyi '+(!q?'no':!o?'off':o.done?'ok':'on');b.dataset.tipk='qy:'+v;b.setAttribute('aria-expanded',QYPG);b.setAttribute('aria-label',!q?'这门技艺没有奇缘':!o?'奇缘 '+qyHint(q).t:`奇缘「${q.n}」`)}}
 setH($('#qyx'),on&&QYPG?qyCard(q,o):'');if(typeof tipSync==='function')tipSync()}
function qyCard(q,o){if(!q)return `<div class="tkp qyc"><p class="tool">这门技艺没有奇缘。</p></div>`;if(!o){const h=qyHint(q);return `<div class="tkp qyc"><div class="tkh">${icon('slip','#8a8a8a')}<b>${h.t}</b></div>${h.s?`<p class="tool">${h.s}</p>`:''}</div>`}
 return `<div class="tkp qyc"><div class="tkh">${icon('slip','#c890ff')}<b>奇缘「${q.n}」</b>${o.done?'<span class="tok">✓ 圆满</span>':''}</div><ol class="qys">${q.steps.map((st,i)=>{const cur=!o.done&&i===o.s,dn=o.done||i<o.s;return `<li class="${dn?'dn':cur?'cur':''}"><i>${dn?'✓':i+1}</i><div>${dn||cur?`<p>${st.t}</p>`:'<p>？？？</p>'}${cur?qyProg(q,o,st)+qyBtn(q,st):''}</div></li>`}).join('')}</ol>${o.done?`<p class="tool">${q.rd}</p>`:''}</div>`}
/* 当前一步的进度：材料用图标，等待和计数用进度条 */
function qyProg(q,o,st){if(st.cost)return `<div class="tkcs">${Object.entries(st.cost).map(([k,n])=>`<span class="tkc ${has(k,n)?'ok':'miss'}" data-tipk="item:${k}">${icon(ITEMS[k].ic,ITEMS[k].c)}${ITEMS[k].n} ${fmt(Math.min(S.bank[k]||0,n))}/${n}</span>`).join('')}</div>`;
 const v=st.wait?S.time-o.t0:st.cnt?st.cnt()-o.b0:-1,n=st.wait||st.n;return v<0?'':`<div class="qyb2">${bar(clamp(v/n,0,1)*100)}<small>${st.wait?'还需 '+tFmt(Math.max(0,n-v)):`${fmt(Math.min(n,v))}/${fmt(n)} ${st.u}`}</small></div>`}
function qyBtn(q,st){if(!st.btn)return '';const why=qyWhy(q.id),ing=st.fight&&S.act&&S.act.id===st.fight;return `<button class="btn sm ${why&&!st.fight?'':'pri'}" data-qy="${q.id}" ${(why&&!st.fight)||ing?'disabled':''}>${ing?'战斗中……':st.btn}${why&&!st.fight?`<small> · ${why}</small>`:''}</button>`}
function qyPanel(){const L2=QYC.filter(q=>S.qy&&S.qy[q.id]&&!S.qy[q.id].done);if(!L2.length)return '';
return `<div class="tkp qyp"><div class="tkh">${icon('slip','#c890ff')}<b>奇缘</b><span class="tool">一步步推进，圆满后得永久加成</span></div>${L2.map(q=>{const o=S.qy[q.id],st=q.steps[o.s];
return `<div class="tki"><div class="tkt"><b>${q.n}</b><span class="tool">第 ${o.s+1}/${q.steps.length} 步</span></div><p>${st.t}</p>${qyProg(q,o,st)}${qyBtn(q,st)}</div>`}).join('')}</div>`}
function trackPanel(){const T=(S.track||[]).filter(id=>ALLACT[id]);if(!T.length)return '';
return `<div class="tkp"><div class="tkh">${icon('eye','#f2b632')}<b>追踪目标</b><span class="tool">做成一次后自动结束</span><button class="qtog" data-tktog="1">${S.meta.tkopen?'收起':'展开缺料'}</button></div>${T.map(id=>{const a=ALLACT[id],t=trackInfo(a),why=canDo(a);
const chips=[...(t.lvOk?[]:[`<span class="tkc miss">${icon(SK[a.sk].ic,SK[a.sk].c)}${SK[a.sk].n} ${L(a.sk)}/${a.lv} 级</span>`]),
...t.ins.map(x=>{const s=x.have<x.need?itemSrc(x.id):null;return `<${s?`a href="#" data-go="${s.go}" title="${s.t}"`:'span'} class="tkc ${x.have<x.need?'miss':'ok'}">${icon(ITEMS[x.id].ic,ITEMS[x.id].c)}${ITEMS[x.id].n} ${fmt(S.bank[x.id]||0)}/${x.need}${s?`<small>${s.t}</small>`:''}</${s?'a':'span'}>`}),
...t.gin.map(x=>{const s=x.ok?null:gearSrc(x.b);return `<${s?`a href="#" data-go="${s.go}" title="${s.t}"`:'span'} class="tkc ${x.ok?'ok':'miss'}">${slotIc(GEAR[x.b].slot,x.ok?'#8fe0b0':'#888')}${GEAR[x.b].n}${x.ok?' ✓':`<small>${s.t}</small>`}</${s?'a':'span'}>`})].join('');
return `<div class="tki"><div class="tkt"><b>${actName(a)}</b><span class="tool">${SK[a.sk].n} ${a.lv} 级 · ${why?why:'材料已齐'}</span><span class="tkb">${Math.round(t.p*100)}%</span></div>${bar(t.p*100)}${S.meta.tkopen?`<div class="tkcs">${chips}</div>`:''}<div class="tka">${why?`<button class="btn" data-tkplan="${id}">一键排产</button>`:`<button class="btn pri" data-start="${id}">开始</button>`}<button class="btn" data-go="${a.sk}">去${SK[a.sk].n}</button><button class="btn" data-tk="${id}">取消追踪</button></div></div>`}).join('')}</div>`}
function queuePanel(){if(!S.goal&&!S.queue.length)return '';
const GIC={n:['↻','做 N 次'],lv:['▲','练到某级'],item:['▼','用到剩几个'],none:['∞','不限']};const row=(g,i,cur)=>{const a=ALLACT[g.id];if(!a)return '';const [p,tx,eta]=goalProg(g,cur);const o=a.out&&Object.keys(a.out)[0],it=o&&ITEMS[o],gt=GIC[(g&&g.type)||'none']||GIC.none;return `<div class="qi ${cur?'on':''}"><div class="qh"><span class="qn">${cur?'当前':`${i+1}.`}</span><span class="qic">${it?icon(it.ic,it.c):icon(SK[a.sk].ic,SK[a.sk].c)}<i>${icon(SK[a.sk].ic,SK[a.sk].c)}</i></span><b>${actName(a)}</b><span class="qg" title="${gt[1]}">${gt[0]}</span><span class="qt">${tx}</span><span class="qe">${isFinite(eta)?'约 '+tFmt(eta):''}</span>${cur?'':`<button class="x" data-qdel="${i}" aria-label="移出队列">${crossI}</button>`}</div>${(()=>{const xg=xpGain(a),u=a.sk==='cult'?'修为':'经验',d=dur(a),n=isFinite(eta)?Math.ceil(eta/d):null;return `<div class="qx"><span class="xpt" title="${xpBreak(a)}">+${fmt(Math.round(xg))} ${SK[a.sk].n}${u} / 次</span><span>${d.toFixed(1)} 秒 / 次</span><span>熟稔 ${mlv(a.id)}/30 · 已做 ${fmt(S.mast[a.id]||0)} 次</span>${n?`<span class="qxt">本项共约 +${fmt(Math.round(n*xg))} ${u}、+${fmt(n)} 熟稔</span>`:''}</div>`})()}${p!==null?`<div class="qb"><i style="width:${Math.round(p*100)}%"></i></div>`:''}</div>`};
const all=[...(S.goal&&S.act&&ALLACT[S.goal.id]?[goalProg(S.goal,true)[2]]:[]),...S.queue.map(q=>goalProg({id:q.id,...q.g},false)[2])],tot=all.filter(isFinite).reduce((a,b)=>a+b,0),inf=all.some(x=>!isFinite(x));
return `<div class="qp ${S.meta.qopen?'':'qcol'}"><div class="qph">${icon('slip','#7fd0b8')}<b>挂机队列</b><button class="qtog" data-qtog="1">${S.meta.qopen?'收起':`展开 · ${S.queue.length} 项排队`}</button>${tot>0?`<span class="tool">${inf?'有目标的部分':'全部'}约 ${tFmt(tot)}</span>`:''}</div>${S.goal&&S.act&&ALLACT[S.goal.id]?row(S.goal,0,true):''}
${S.queue.map((q,i)=>row({id:q.id,...q.g},i,false)).join('')}
<div class="qft"><span class="qend">全部完成后：<select id="qEnd"><option value="cult" ${S.qEnd==='cult'?'selected':''}>回去静修</option><option value="stop" ${S.qEnd==='stop'?'selected':''}>停下</option></select></span>${S.queue.length?'<button class="btn sm" data-qclear="1">清空队列</button>':''}</div></div>`}
/* ---------- 属性面板 ---------- */
const SRCNAME={melee:'近战增伤',spell:'法术增伤',soul:'神魂增伤',dmg:'全伤害',red:'减伤',eva:'闪避',hpp:'气血%',bossDmg:'首领增伤',fu:'符箓增伤',beast:'灵兽增伤',war:'战傀增伤',steal:'吸血',cdr:'冷却缩减'};
/* ---------- 伤害统计与妖兽信息 ---------- */
const CATC={普攻:'#cfe7e0',法术:'#ff8a3a',武技:'#ffe07a',符箓:'#f2d36b',灵兽:'#ffb03a',战傀:'#d9b07a',持续伤害:'#e2483a',其他:'#999'};
/* 各项百分比取整后合计正好 100（最大余数法） */
function pct100(es,tot){const r=es.map(([k,v])=>{const x=v/tot*100;return [k,Math.floor(x),x-Math.floor(x)]});let left=100-r.reduce((a,b)=>a+b[1],0);[...r].sort((a,b)=>b[2]-a[2]).forEach(e=>{if(left>0){e[1]++;left--}});return Object.fromEntries(r.map(e=>[e[0],e[1]]))}
function dpsLine(fd,t){const tot=Object.values(fd).reduce((a,b)=>a+b,0);if(!tot||!t)return '<span class="tool">暂无数据</span>';const P100=pct100(Object.entries(fd),tot);
return `<b>${fmt(Math.round(tot/t))}</b> 每秒 <span class="dpsbar">${Object.entries(fd).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<i style="width:${(v/tot*100).toFixed(1)}%;background:${CATC[k]||'#999'}" title="${k} ${pct(v/tot)}"></i>`).join('')}</span><span class="tool">${Object.entries(fd).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k} ${P100[k]}%`).join(' · ')}</span>`}
function dpsPanel(){const ff=S.fights;const avg={};let tt=0;ff.forEach(f=>{tt+=f.t;for(const k in f.fd)avg[k]=(avg[k]||0)+f.fd[k]});
return `<div class="cfg dps"><div class="cfgh"><b>伤害统计</b></div><p>本场：<span id="dpsNow">${dpsLine(C.fd||{},C.ft)}</span></p><p>最近 ${ff.length} 场：${dpsLine(avg,tt)}</p></div>`}
function resModal(id){const m=MONM[id],l=resLv(m),T=m.boss?RESTB:REST,k=resK(id);modal(`<h3>妖兽研究 · ${m.n}</h3><p>跨世累计斩杀 ${fmt(k)}${m.boss?'（首领）':''}，当前「${RESN[l]}」。研究越深，对它越好打、掉得越多。</p><ul class="tl">${RESD.map((d,i)=>`<li class="${l>i?'':'dim'}"><b>${l>i?'✓ ':''}${RESN[i+1]} · ${fmt(T[i])}</b> ${d}</li>`).join('')}</ul><p class="tool">${monInfo(m)}</p>`)}
function monInfo(x){if(x.ccb){const z=CCS[x.cc].zb;return `${SECTM[x.cc].n}宗主 · ${z.mech.n}：${z.tip} · 开战 ${z.rage} 秒后狂暴，攻击 ×3，此后每 10 秒再 +1 倍`}if(x.yw){const y=ywOf(x.id);return `机制：${y.tip} · 开战 ${y.rage} 秒后狂暴，攻击 ×3，此后每 ${y.mech.rageStep||10} 秒再 +1 倍`}const weak=Object.keys(KE).find(k=>KE[k]===x.el),strong=KE[x.el];
const mech={shield:'开场有护盾，破防招式能穿透',summon:'会召唤小怪',reflect:'反弹部分伤害',enrage:'血少时狂暴'}[x.mech]||'';
const o=[];if(strong)o.push(`克制你的${strong}系`);if(resSee(x)){if(x.kw)o.push('招数 '+Object.keys(x.kw).map(k=>KWN[k]).join('、'));if(mech)o.push(mech);if(BOSSM[x.id])o.push('机制：'+BOSSM[x.id].tip)}else if(x.kw||mech||BOSSM[x.id])o.push(`战斗特性未明（研究到「初识」${resLv(x)<1?`，再斩 ${resNext(x)-resK(x.id)} 只`:''}，或神识 40 级可看破）`);return o.join(' · ')}
const resSee=x=>resLv(x)>=1||L('shen')>=40||RESX.has(x.id);
const resPct=(x,t)=>resLv(x)>=2||RESX.has(x.id)?t:'?%';
/* ---------- 物品去向 ---------- */
let SRCIDX=null;
function buildIdx(){const src={},use={};const P=(o,i,t)=>{(o[i]=o[i]||[]).push(t)};
for(const k in ACT)ACT[k].forEach(a=>{const nm=`${SK[k].n} · ${actName(a)}`;if(a.out)for(const i in a.out)P(src,i,{t:nm,go:k});if(a.in)for(const i in a.in)P(use,i,{t:nm,go:k})});
MON.forEach(m=>(m.drops||[]).forEach(d=>P(src,d[0],{t:`斩杀${m.n}掉落`,go:'combat'})));
for(const c in CROPS){P(src,CROPS[c].out,{t:`灵田种植${ITEMS[c]?ITEMS[c].n:''}`,go:'farm'});P(use,c,{t:'灵田播种',go:'farm'})}
SHOP.forEach(x=>P(src,x[0],{t:`坊市出售 ${fmt(x[2])} 灵石`,go:'shop'}));VAULT.forEach(x=>P(src,x[0],{t:`宗门宝库 ${x[1]} 贡献`,go:'sect'}));
DGS.forEach(d=>(d.loot||[]).forEach(l=>P(src,l[0]||l,{t:`${d.n}宝箱`,go:'dg'})));
SPL.filter(x=>x.src==='book').forEach(x=>{if(x.boss)P(src,'mj_'+x.id,{t:`${MONM[x.boss].n}几率掉落`,go:'combat'});if(x.dg)P(src,'mj_'+x.id,{t:`${DGS.find(d=>d.id===x.dg).n}（首破必得）`,go:'dg'});P(use,'mj_'+x.id,{t:`参悟学会${x.n}`,go:'zs'})});
QYC.forEach(q=>{const go=q.sk;for(const i in q.items)P(src,i,{t:`奇缘「${q.n}」圆满`,go});q.steps.forEach(st=>{for(const i in st.cost||{})P(use,i,{t:`奇缘「${q.n}」`,go})})});
SRCIDX={src,use}}
const GOC={combat:'#e2786a',dg:'#c890ff',sect:'#2f8f7a',dong:'#d9b07a',gf:'#7fd0b8',zs:'#9cc8ff',dao:'#f2b632',life:'#c9a6ff',bank:'#2f8f7a',gear:'#7fd0b8',shop:'#f2b632'};
function goIc(go){if(SK[go])return icon(SK[go].ic,SK[go].c);const n=NAV.find(e=>e[0]===go);return n&&n[2]?icon(n[2],GOC[go]||'#7fd0b8'):''}
function whereBlock(id){if(!SRCIDX)buildIdx();const it=ITEMS[id],S1=SRCIDX.src[id]||[],U=SRCIDX.use[id]||[];
if(it.heal)U.push({t:'战斗中自动服用（招式配置 · 丹符）',go:'combat'});if(it.mp)U.push({t:'战斗中灵力不足时自动服用（招式配置 · 丹符）',go:'combat'});if(it.fk)U.push({t:'战斗中自动用符（招式配置 · 丹符）',go:'combat'});if(it.zl)U.push({t:'布阵',go:'zhen'});if(it.use)U.push({t:'储物袋里直接使用',go:'bank'});if(it.zbao)U.push({t:'留在储物袋即生效，加持'+SK[it.zbao.isk].n,go:it.zbao.isk});
const li=a=>a.slice(0,12).map(x=>`<a href="#" class="wl" data-go="${x.go}">${goIc(x.go)}<span>${x.t}</span></a>`).join('')+(a.length>12?`<span class="tool">等 ${a.length} 处</span>`:'');
return `<div class="where"><div><p class="k">从哪来</p>${S1.length?li(S1):'<span class="tool">暂无固定来源</span>'}</div><div><p class="k">用在哪</p>${U.length?li(U):'<span class="tool">只能出售</span>'}</div></div>`}
/* ---------- 成就与统计页 ---------- */
function vAch(){const MS=S.meta.st,n=achN(),groups=[...new Set(ACH.map(a=>a[0]))];
const st=[['累计斩妖',fmt(MS.kills)],['累计活动',fmt(MS.acts)],['单次最高伤害',fmt(MS.maxHit)],['累计造成伤害',fmt(Math.round(MS.dmg))],['渡过雷劫',MS.trib],['通关秘境',MS.dg],['轮回',`第 ${S.meta.lives} 世`],['技艺等级合计',TOTLV()],['习得招式',S.spl.length],['参悟功法',S.gf.length]];
const top=Object.entries(MS.by).sort((a,b)=>b[1]-a[1]).slice(0,8);
return `<div class="sh"><span class="big">${icon('codex','#f2b632')}</span><div><h2>成就</h2><p>已达成 ${n} / ${ACH.filter(a=>!ACHX.has(a[1])).length} · 每个成就解锁一个同名名号，可佩戴一个显示在境界旁。每 5 个成就全经验 +1%（当前 +${Math.round(achBonus().xp_all*100)}%）。成就、名号与统计跨世保留。</p><p>当前名号：${S.meta.title?`<b>「${S.meta.title}」</b> <button class="btn sm" data-title="">卸下</button>`:'未佩戴'}</p></div></div>
<h4>统计</h4><div class="stg">${st.map(([a,b])=>`<div><span class="tool">${a}</span><b>${b}</b></div>`).join('')}</div>
${top.length?`<p class="tool">各技艺活动次数：${top.map(([k,v])=>`${SK[k]?SK[k].n:k} ${fmt(v)}`).join(' · ')}</p>`:''}
${groups.map(g=>`<h4>${g}</h4><div class="achs">${ACH.filter(a=>a[0]===g&&!(/^niming/.test(a[1])&&!S.meta.ach[a[1]])).map(([,id,nm,d,,r])=>{const ok=!!S.meta.ach[id];return `<div class="ach ${ok?'ok':''}"><b>${ok?'✓ ':''}${nm}</b><span>${d}</span>${ok?(S.meta.title===nm?'<small>佩戴中</small>':`<button class="btn sm" data-title="${nm}">佩戴名号「${nm}」</button>`):`<small>名号「${nm}」</small>`}</div>`}).join('')}</div>`).join('')}${((S.meta.old28||{}).ach||[]).length?`<h4>旧成就 <span class="tool">已取消，不计入总数</span></h4><div class="achs">${S.meta.old28.ach.map(n=>`<div class="ach ok"><b>✓ ${n} <span class="oldt">旧</span></b></div>`).join('')}</div>`:''}`}

function lootBox(){const L0=S.loot;if(!L0||!L0.n)return '';const it=Object.entries(L0.it);
return `<div class="cfg loot"><b>本次收获</b><span class="tool">斩杀 ${L0.n} · 灵石 ${fmt(L0.g)}</span><div class="lootl">${it.length?it.map(([id,n])=>`<span>${icon(ITEMS[id].ic,ITEMS[id].c)}${ITEMS[id].n} ×${fmt(n)}</span>`).join(''):'<span class="tool">还没有掉落物</span>'}</div></div>`}

/* ---------- 规格 09B 诸宗传承 ---------- */
function ccCell(id,k){const c=ccS(id),Z=CCS[id],own=ccOwn(id),st=CCSTG[k],nm=k===0?(GEAR['sw_'+id]?GEAR['sw_'+id].n:'—'):k===1?`${SPLM[Z.mv].n} · ${ccRecOut(id).n}`:SECTM[id].n+'专属玩法';
 if(own)return `<td class="on"><b>${nm}</b><small>本宗：${k===0?'宝库兑换':k===1?'真传宝库兑换':'内门起可修'}</small></td>`;
 if(c.n>k&&c.seal.includes(k+1))return `<td class="seal"><b>${nm}</b><small>已封存：再胜${Z.zn}取回</small></td>`;
 if(c.n>k)return `<td class="on"><b>${nm}</b><small>已得</small></td>`;
 if(S.bt<Z.t)return `<td class="dim"><b>${nm}</b><small>${REALMS[Z.t].n}开放</small></td>`;
 return `<td class="${c.n===k?'nx':'dim'}"><b>${nm}</b><small>${c.n===k?`可挑战${st[1]}`:`先胜${CCSTG[c.n][1]}`}</small></td>`}
function ccPanel(){const on=S.act&&S.act.sk==='combat'&&MONM[S.act.id]&&MONM[S.act.id].cc,t=S.meta.town;
 let h=on?combatPanel(curMon(),C.mon)+`<div class="ctrl"><button class="btn pri" data-stop="1">撤离</button></div>`:'';
 h+=ccTop(t);
 h+=`<div class="tblw"><table class="cct"><thead><tr><th>宗门</th><th>真传 · 兵器谱</th><th>长老 · 一招一方</th><th>宗主 · 专属玩法</th><th>走法</th></tr></thead><tbody>${SECTS.map(x=>{const id=x.id,Z=CCS[id],c=ccS(id),k=ccNext(id),w=ccWhy(id),nw=ccWhy(id,1),own=ccOwn(id),mid=k>=0?`cc_${id}_${CCSTG[k][0]}`:null,m=mid&&MONM[mid],cur=on&&S.act.id===mid;
  return `<tr><th style="color:${x.c}">${x.n}${c.hate?'<small class="tno">记仇</small>':''}</th>${[0,1,2].map(i=>ccCell(id,i)).join('')}<td>${own?'<small class="tool">本宗</small>':`<select data-ccmode="${id}"><option value="lun" ${ccMode(id)==='lun'?'selected':''}>论道</option><option value="qiang" ${ccMode(id)==='qiang'?'selected':''}>强夺</option></select>
  ${m&&!nw?`<button class="btn sm ${cur?'':'pri'}" data-ccgo="${id}" ${w&&!cur?'disabled':''} title="${m.n} · 气血 ${fmt(m.hp)} · 攻 ${m.atk}${m.ccb?' · '+CCS[id].zb.mech.n+'：'+CCS[id].tip:''}">${cur?'撤离':`挑战${CCSTG[k][1]}`}</button>`:''}
  <small class="tool">${ccMode(id)==='lun'&&k>=0?`献礼 ${ccGiftTxt(id)}`:''}${w&&k>=0&&!own?`<br><span class="tno">${w}</span>`:''}</small>`}</td></tr>`}).join('')}</tbody></table></div>`;
 const act=SECTS.filter(x=>ccP(x.id)&&SECTPLAY[x.id]);if(act.length)h+=`<h4>夺来的专属玩法</h4>`+act.map(x=>SECTPLAY[x.id]()).join('');
 if(ccP('xh'))h+=`<h4>血河掌势</h4><div class="rlm cmp"><div class="fxr"><span class="fxl">血河宗门人加成在你身上生效</span>${fxChips(SECTM.xh.b)}</div></div>`;
 return h+(on?battleCfg():'')}
function ccDefTxt(t){if(!t||!S.sect.own)return '';const I=S.ccInv;if(!I||!ccHeld())return `防守 ${fmt(townDef(t))} · 暂无来犯`;const ep=ccInvPow(I.v),mp=townDef(t);return `下次来犯：${SECTM[I.v].n}，${S.time>=I.at?'已兵临山门':tFmt(I.at-S.time)+'后'}，战力 ${fmt(ep)} 对防守 ${fmt(mp)}${mp>=ep?'（守得住）':'（守不住）'}`}
function ccDefLine(t){return ccHeld()?`<p class="${S.ccInv&&townDef(t)<ccInvPow(S.ccInv.v)?'tno':'tool'}">守宗 · ${ccDefTxt(t)}</p>`:''}
function ccInvCard(){const I=S.ccInv,t=S.meta.town;if(!I||!t)return;const ep=ccInvPow(I.v),mp=townDef(t),x=SECTM[I.v];
 modal(`<h3>${x.n}来犯</h3><p>${x.n}为夺回传承，率众杀到${esc(t.name)}山门。敌方战力 <b>${fmt(ep)}</b>，宗门防守 <b>${fmt(mp)}</b>${mp>=ep?'，弟子们守得住':'，弟子们恐怕守不住'}。</p><p class="tool">守不住会封存一份${x.n}的传承（再胜${CCS[I.v].zn}取回）并被劫两成库银。亲自迎战：与${x.n}传功长老一战，胜则必退敌；败或离阵就按防守值结算。${Math.round(CCASK/60)} 分钟不理会就交给弟子。</p><div class="acts"><button class="btn" data-ccauto="1">交给弟子</button><button class="btn pri" data-ccdef="1">亲自迎战</button></div>`)}
