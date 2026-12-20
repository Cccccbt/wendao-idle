/* ===================== 界面 ===================== */
const $=s=>document.querySelector(s);
let sel=null,mOk=null,mCancel=null;
function modal(html,ok,okL='确定',noL='取消',onNo){$('#mbody').innerHTML=html;mOk=ok||null;mCancel=onNo||null;const own=/class="(acts|sll2|eql)/.test(html),flow=/data-(palm|bodytest|bodyroll|rebody|reroll)=/.test(html);$('#mbtn').innerHTML=ok?`<button class="btn" data-x="mno">${noL}</button><button class="btn pri" data-x="mok">${okL}</button>`:own?'':'<button class="btn pri" data-x="mclose">好</button>';$('#mx').hidden=!!ok||!own||flow;$('#modal').hidden=false}
const bar=(p,id,cls='')=>`<span class="bar ${cls}"><i ${id?`id="${id}"`:''} style="width:${clamp(p,0,100)}%"></i></span>`;
const itn=(id,n)=>`${icon(ITEMS[id].ic,ITEMS[id].c)} ${ITEMS[id].n}${n?' ×'+fmt(n):''}`;
const NAV=[['#','修行'],['cult'],['ti'],['fa'],['shen'],['#','采集'],['herb'],['wood'],['mine'],['farm'],['#','百艺'],['alch'],['forge'],['fu'],['zhen'],['kui'],['#','伙伴'],['yushou'],['#','天地'],['combat','历练','cross'],['dg','秘境','portal'],['sect','宗门','flag'],['dong','洞府','house'],['#','道途'],['gf','功法','book'],['zs','招式','sword'],['dao','道果','fruit'],['life','轮回','wheel'],['#','行囊'],['bank','储物袋','bag'],['gear','法宝囊','gear'],['shop','坊市','coin'],['ledger','账簿','book'],['ach','成就','codex'],['codex','图鉴','codex'],['opt','玉简','slip'],...(TESTMODE?[['test','测试','gear']]:[])];

/* ---------- 技能页 ---------- */
const BTPILL=['zhuji','jinyuan','ningying','huashen'];let CONS=null;
function consOf(id){if(!CONS){CONS={};for(const k in ACT)ACT[k].forEach(a=>Object.keys(a.in||{}).forEach(i=>{(CONS[i]=CONS[i]||[]).push(a)}))}return CONS[id]||[]}
function itemFx(o){const it=ITEMS[o],r=[];if(it.heal)r.push(`回复气血 ${it.heal}`);if(it.mp)r.push(`斗法中回复灵力 ${it.mp}`);if(it.pw)r.push(`${it.fk==='atk'?'伤害':'护盾'} ${it.pw}`);if(it.zb)r.push(fxText(it.zb));if(BTPILL.includes(o))r.push('突破时服用，提高成功率');
if(!r.length){const c=consOf(o),eat=c.find(a=>['cult','ti','fa','shen'].includes(a.sk));if(eat)r.push(`${SK[eat.sk].n}「${eat.n||it.n}」中服用`);else if(it.d)r.push(it.d);else if(c.length)r.push(`材料 · 用于 ${c.length} 个配方`)}return r.join(' · ')}
function actFx(a,o){if(a.gear){const G=GEAR[a.gear];return `${GSLOTN[G.slot]} · ${gStatTxt({b:a.gear,q:0,af:[]})}${G.el?' · '+G.el+'属':''}${G.fx?` · <b class="arch">${G.arch||'特效'}</b> ${fxText(G.fx)}`:''}${RWUSE[a.gear]?` · <span class="rwtag">合剑材料 · ${GEAR[RWUSE[a.gear].gear].n}</span>`:''}${GEAR[a.gear].rw===2?' · 万剑归宗：每 2 秒，得到过的每种飞剑化作剑影追击（随境界解封）':''}`}if(a.tool)return `${SK[a.tool.sk].n}速度 +${a.tool.t*10}%`;if(o&&a.sk!=='cult'&&!['herb','wood','mine'].includes(a.sk))return itemFx(o);return ''}
function catOf(a){const k=a.sk,o=a.out&&Object.keys(a.out)[0],it=o&&ITEMS[o],ins=Object.keys(a.in||{});if(a.demon)return '魔道';if(a.zbao)return '至宝';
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
const ins=a.in?`<span class="ins"><small class="insh">消耗 · 可做 ${fmt(Math.min(...Object.entries(a.in).map(([i,n])=>Math.floor((S.bank[i]||0)/n))))} 次</small>${(a.gin||[]).map(b=>{const n=S.gear.filter(g=>g.b===b&&gearFree(g)).length;return `<span class="${n?'':'no'}">${slotIc('weapon',GEAR[b].c)} ${GEAR[b].n}<em>${n?'闲置 '+n:RWSRC(b)}</em></span>`}).join('')}${Object.entries(a.in).map(([i,n])=>`<span class="${has(i,n)?'':'no'}">${icon(ITEMS[i].ic,ITEMS[i].c)} ${ITEMS[i].n} ×${n}<em>已有 ${fmt(S.bank[i]||0)}</em></span>`).join('')}</span>`:'';
const ex='',fxl=actFx(a,o);const owned=a.gear?(()=>{const n=S.gear.filter(g=>g.b===a.gear).length;return n?'已有 '+n+' 件':null})():a.tool?((S.tools[a.tool.sk]||0)>=a.tool.t?'已有':null):o&&ITEMS[o]?'已有 '+fmt(S.bank[o]||0):null;

const unit=k==='cult'?'修为':'经验';
const tag=a.demon?'<span class="demon">魔道</span>':'';
const btn=`<button class="card ${on?'on':''} ${a.demon?'dm':''}" data-start="${a.id}" ${why&&!on?'disabled':''}>
<span class="big">${icon(it.ic,it.c)}</span><b>${it.n}${tag}${owned!==null?`<i class="own" title="已有">${owned}</i>`:''}</b>${a.d?`<span class="meta">${a.d}</span>`:''}
${fxl?`<span class="afx">${fxl}</span>`:''}${why?`<span class="req">${why}</span>`:''}<span class="meta">${dur(a).toFixed(2)} 秒 · ${a.blood?'以煞化修为':`<span class="xpt" title="${xpBreak(a)}">${Math.round(xpGain(a))} ${unit}</span>`}${earlyB(k)>1.001?`<small class="eb">（含新手加成 ×${earlyB(k).toFixed(2)}）</small>`:''}${ex}</span>
${ins}${a.tool||a.pup?'':`<span class="mast">熟练度 ${mlv(a.id)}/30 · ${fmt(S.mast[a.id]||0)} 次</span>`}
${bar(on?S.prog/dur(a)*100:0,on?'ap':'')}
<span class="cta">${why&&!on?(/缺少|不足/.test(why)?'条件不足':'未解锁'):on?(S.goal&&S.goal.id===a.id?`进行中 · 目标：${goalTxt(S.goal)}（${S.goal.done||0} 次）`:'进行中 · 点击停止'):'开始'}</span></button>`;
return why&&!/缺少|不足/.test(why)?btn:`<div class="cardw">${btn}<button class="qbtn" data-goal="${a.id}" aria-label="设目标或加入队列" title="设目标 / 加入队列"><svg viewBox="0 0 20 20" width="16" height="16"><circle cx="10" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 7v4l3 2M8 2h4" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg></button></div>`}
const atCap=k=>k==='cult'?S.xp.cult>=cultCap():L(k)>=lvCap(k)&&(lvCap(k)>=99||S.xp[k]>=XPT[lvCap(k)]-1);
function zbLine(k){const z=ZBAO.find(z=>z.isk===k);if(!z)return '';
if(has(z.id))return `<p class="zbl on">${icon(ITEMS[z.id].ic,z.c)}<span><b>至宝 · ${z.n}</b>（已炼成）<br><span class="tool">${fxText(z.b)}</span></span></p>`;
if(has(z.pu))return `<p class="zbl">${icon(ITEMS[z.id].ic,z.c)}<span><b>至宝 · ${z.n}</b>（已得图谱）<br><span class="tool">去${SK[z.sk].n}（${z.lv} 级）炼制${L(z.sk)<z.lv?`，当前 ${L(z.sk)} 级`:''}</span></span></p>`;
if(L(k)<60)return '';const n=S.st.acts[k]||0;return `<p class="zbl dim">${icon('slip','#777')}<span><b>至宝 · ？？？</b><br><span class="tool">${SK[k].n}达 75 级${L(k)>=75?' ✓':`（${L(k)}）`}，累计 ${fmt(Math.min(n,z.need))}/${fmt(z.need)} 次${n>=z.need?' ✓':''}后，或有所悟</span></span></p>`}
function skillHead(k){const lv=L(k),xp=S.xp[k],cur=XPT[lv-1]||0,nx=XPT[lv],p=lv>=99?100:(xp-cur)/(nx-cur)*100;
const ex=[];if(TOOLN[k])ex.push(`工具：${TOOLN[k][S.tools[k]]}（+${S.tools[k]*10}%）`);
const xm=xpMul(k);if(xm!==1)ex.push(`经验 ×${xm.toFixed(2)}`);if(B['spd_'+k])ex.push(`速度 +${pct(B['spd_'+k])}`);if(B['dbl_'+k])ex.push(`双倍 ${pct(B['dbl_'+k])}`);
const pp=poolPct(k);
return `<div class="sh"><span class="big">${icon(SK[k].ic,SK[k].c)}</span><div><h2>${SK[k].n}</h2><p>等级 ${lv} / ${lvCap(k)} · ${fmt(xp)} ${k==='cult'?'修为':'经验'}${atCap(k)?(S.bt<4?` · 已达${REALMS[S.bt].n}上限，突破${REALMS[S.bt+1].n}后可至 ${k==='cult'?REALMS[S.bt+1].cap:LVCAP[S.bt+1]}`:' · 已满级'):lv>=lvCap(k)?(()=>{const cx=k==='cult'?cultCap():XPT[lvCap(k)]-1,rem=Math.max(0,cx-xp),ca=S.act&&ALLACT[S.act.id]&&ALLACT[S.act.id].sk===k?ALLACT[S.act.id]:null;return ` · 距${k==='cult'?'大圆满':'本境上限'}还差 ${fmt(rem)}${ca?`，约 ${tFmt(rem/Math.max(1,xpGain(ca))*dur(ca))}`:''}`})():lv<99?` / 下一级 ${fmt(nx)}`:''}</p>${atCap(k)?bar(100,'','pool'):bar(p)}
<p style="margin-top:4px">精通池 ${pct(pp)}<span class="tool">${(()=>{const T=[[.1,'经验 +5%'],[.25,'速度 +5%'],[.5,'双倍 +5%'],[.95,'经验与速度再提升']].find(t=>pp<t[0]);return T?` · 下一档 ${pct(T[0])}：${T[1]}`:' · 已满'})()}</span></p>${bar(pp*100,'','pool')}${zbLine(k)}</div></div>${ex.length?`<p class="tool">${ex.join(' · ')}</p>`:''}`}
function gradeRow(){const G=S.grade||{},parts=[];for(const b of [1,2,3])if(G[b]!==undefined&&GRADE[b])parts.push(`<span class="gt2">${GRADE[b].names[G[b]]}</span>`);
let nx='';if(S.bt<3&&GRADE[S.bt+1]){const sc=rootScore(has(['zhuji','jinyuan','ningying'][S.bt]));nx=`<button class="rootb" data-gradeinfo="1">突破预估：根基 ${sc} 分 → ${GRADE[S.bt+1].names[gradeOf(S.bt+1,sc)]} ›</button>`}
const yy=S.pups.find(p=>p.kind==='yy');
const yyh=yy?`<div class="row"><span>元婴分身（效率 ${pct(pupEff(yy))}）</span><select data-pjob="${yy.u}" data-pk="1"><option value="">闲置</option>${pupJobs(yy).map(a=>`<option value="${a.id}" ${yy.job===a.id?'selected':''}>${SK[a.sk].n}·${actName(a)}</option>`).join('')}</select></div>`:'';
const law=S.bt>=2?(S.law?`<div class="row"><span>${S.bt<3?'大道雏形':S.bt<4?'大道':'法则'} · ${lawIcon(S.law,26)}<b style="color:${LAWM[S.law].c}">${LAWM[S.law].n}</b> ${lawPts()}/5 层${S.bt<3?' · 元婴前可改道':''}</span><button class="rootb" data-lawinfo="1">详情 ›</button></div>`:`<div class="row"><button class="btn gold sm" data-lawinfo="1">参悟大道雏形 ›</button><span class="tool">金丹已成，可以选一条大道了</span></div>`):'';
return (parts.length||nx?`<div class="row">${parts.join('')}${nx}</div>`:'')+yyh+law}
function helperPanel(k){const hs=S.pups.filter(p=>['dz','labor','yy','avatar'].includes(p.kind));
const tip=S.bt<1?'筑基后可在宗门差遣弟子代劳；元婴后有元婴分身与傀儡。':(dzCap()?'':'宗门内门弟子以上可差遣弟子代劳。');
const self=ACT[k].filter(a=>a.self).map(a=>a.lv);
return `<div class="rlm cmp"><div class="row"><b>差遣</b><span class="tool">${tip}${self.length?` ${self[0]} 级以上的材料须亲自出手，以神识感应。`:''}</span></div>${hs.map(p=>{const jobs=pupJobs(p).filter(a=>a.sk===k);const cur=p.job&&ALLACT[p.job];return `<div class="row"><span>${pupName(p)}<span class="tool">（效率 ${pct(pupEff(p))}${cur&&cur.sk!==k?` · 正在${SK[cur.sk].n}`:''}）</span></span><select data-pjob="${p.u}" data-pk="1"><option value="">${cur&&cur.sk!==k?'保持原差事':'闲置'}</option>${jobs.map(a=>`<option value="${a.id}" ${p.job===a.id?'selected':''}>${actName(a)}</option>`).join('')}</select></div>`}).join('')||''}</div>`}
const TOPS={herb:()=>helperPanel('herb'),wood:()=>helperPanel('wood'),mine:()=>helperPanel('mine'),
cult:()=>{const cs=checks(),ok=cs.filter(c=>c.ok).length,all=cs.length&&ok===cs.length;
return `<div class="rlm cmp"><div class="row"><h3>${realmName()}</h3>${S.daohao?`<span class="dhn">「${esc(S.daohao)}」</span>`:''}<span>伤害 ×${rm().toFixed(1)} · 气血 ${maxHp()} · 灵力 ${maxMp()} · 战力 ${power()}</span></div>
<div class="row"><div class="steps">${REALMS.map((r,i)=>`<span class="${i<S.bt?'d':i===S.bt?'c':''}">${r.n}</span>`).join('')}</div>
${!cs.length?'<span>化神大圆满后可去轮回页飞升</span>':all?`<button class="btn gold sm" data-bt="pre">${S.bt>=2?'渡劫':'突破'} · ${REALMS[S.bt+1].n} ›</button>`:`<span class="tool">修为圆满后可${S.bt>=2?'渡劫':'突破'}</span>`}</div>
${gradeRow()}<div class="row"><button class="rootb" data-rootinfo="1">灵根 ${rootHtml()} ${rootName()} ›</button><button class="rootb" data-shainfo="1">煞气 ${fmt(Math.round(S.sha))}/${fmt(shaMax())} · ${SHAST[shaSt()].n} ›</button><span>${S.demon?'魔修 · ':''}${S.karma?`${S.karma>0?'善缘':'恶业'} ${Math.abs(S.karma)}`:''}</span>${S.demon?'<button class="btn sm" data-sangong="1">散功</button>':''}</div></div>`},
ti:()=>{const i=bodyIdx(),nx=BODY[i+1];return `<div class="rlm cmp"><div class="row"><h3>${BODY[i].n}</h3><span>气血 +${L('ti')*8+i*30} · 减伤 ${pct(redT())} · 战意上限 ${zyMax()}${nx?` · 炼体 ${nx.lv} 级成${nx.n}`:''}</span></div><div class="steps">${BODY.map((b,j)=>`<span class="${j<i?'d':j===i?'c':''}">${b.n}</span>`).join('')}</div></div>`},
fa:()=>{const i=faIdx(),nx=FABODY[i+1];return `<div class="rlm cmp"><div class="row"><h3>${FABODY[i].n}</h3><span>灵力上限 ${maxMp()} · 法术威力 +${pct(L('fa')*.03)}${FABODY.slice(1,i+1).filter(b=>b.d).map(b=>' · '+b.d).join('')}${nx?` · 炼法 ${nx.lv} 级成${nx.n}`:''}</span></div><div class="steps">${FABODY.map((b,j)=>`<span class="${j<i?'d':j===i?'c':''}">${b.n}</span>`).join('')}</div></div>`},
shen:()=>`<div class="rlm cmp"><div class="row"><h3>神识 ${shenUsed()} / ${shenCap()}</h3><span>暴击 +${pct(L('shen')*.001)} · 躲闪 +${pct(L('shen')*.001)} · 炸炉 -${pct(L('shen')*.004)} · 战傀、战阵、本命法宝占用 · 20 级、50 级悟出神魂法术</span></div></div>`,
zhen:()=>zhenPanel(),kui:()=>S.bt<3?'<div class="rlm cmp"><div><h3>尚未解锁</h3><p>元婴境界后方可修习傀儡术。部件（傀儡躯干、关节）在炼器里打造。</p></div></div>':'',
forge:()=>`<p class="tool">每件法宝的属性和特效都是固定的，品质只影响数值大小。同名法宝可以融进另一件里升品。器室和《天工开物》能提高出炉品质。</p>`,
alch:()=>`<ul class="tl tool"><li>等级低时可能炸炉${L('shen')>=3?`；神识 ${L('shen')} 级让炸炉率 -${pct(L('shen')*.004)}`:''}</li><li>炸炉与成丹都会产出药渣（灵田肥料）</li></ul>`};
const fxChips=o=>{const t=fxText(o);return t?`<span class="fxc">${t.split('，').map(x=>`<span>${x}</span>`).join('')}</span>`:'<span class="tool">无</span>'};
const KWS=k=>Object.keys(k||{}).map(x=>KWN[x]).join('、');
const splDmg=x=>{const lv=splLv(x.id),k=(1+lv*.15)*(lv>=9?1.3:1)*rm();return Math.round(x.k==='wu'?(x.dmg+(x.wq?wAtk()*2:0))*(1+L('ti')*.03)*k*(1+(B.melee||0)):x.dmg*(1+L('fa')*.03)*k*(1+(B.spell||0)+(x.soul?(B.soul||0):0)))};
function shtSlotsHtml(){const n=spellSlots(),own=S.spl.map(id=>SPLM[id]);
return Array.from({length:n},(_,i)=>`<label>招式 ${i+1} <select data-spslot="${i}"><option value="">空</option>${own.map(x=>`<option value="${x.id}" ${S.spells[i]===x.id?'selected':''}>${x.n}（${x.k==='wu'?'武技':x.el}）</option>`).join('')}</select></label>`).join('')}
function vZs(){const n=spellSlots();
const src=x=>x.src==='start'?'开局自带':x.src==='evo'?`由「${SPL.find(y=>y.evo===x.id).n}」九层圆满进化`:x.src==='skill'?`${SK[x.sk].n} ${x.lv} 级必定悟出`:`秘籍 · ${x.from}（参悟需${x.k==='wu'?'炼体':'炼法'} ${x.need} 级）`;
const card=x=>{const lk=lkText(x),own=S.spl.includes(x.id),lv=splLv(x.id),m=S.shm[x.id]||0,eq=S.spells.slice(0,n).includes(x.id),hide=!own&&x.demon&&!S.demon,wu=x.k==='wu';
if(hide)return `<div class="fig"><h3>？？？</h3><p>只在煞气深重之时才会出现……</p></div>`;
const cw=canwu(x.id);const qb=own&&!eq?`<div class="acts"><button class="chip on" data-zsq="${x.id}">装上</button></div>`:own&&eq?`<div class="acts"><span class="chip on" style="opacity:.7">已装备</span></div>`:'';
return `<div class="fig ${eq?'on':''}"><h3 class="hi">${moveIcon(x)}${x.n}<span class="tool"> · ${wu?'武技':'法术 · '+x.el}${x.soul?' · 神魂':''}</span></h3>
<p>${wu?`战意 ${x.zy}`:`灵力 ${spCost(x)}`} · 冷却 ${x.cd} 秒${KWS(x.kw)?' · '+KWS(x.kw):''}${x.wq?' · 吃兵器攻击':''}${x.d?' · '+x.d:''}</p>${lk?`<p class="lkx">联动 · ${lk}</p>`:''}
${own?`<p>${LAYERN[lv]}${x.dodge?'':` · 当前伤害约 ${fmt(splDmg(x))}`}${lv<9?`（熟练 ${fmt(m)}/${MOVEXP[lv+1]}）`:x.evo?' · 已进化':''}</p>${bar(lv>=9?100:(m-MOVEXP[lv])/(MOVEXP[lv+1]-MOVEXP[lv])*100)}${x.evo&&lv<9?`<p class="tool">九层圆满后进化为「${SPLM[x.evo].n}」</p>`:''}${qb}`
:`<p>获取：${src(x)}</p>${cw?`<div class="acts"><button class="btn pri" data-canwu="${x.id}" ${cw==='ok'?'':'disabled'}>${cw==='ok'?'参悟玉简':cw}</button></div>`:''}`}</div>`};
const grp=(t,f)=>{const a=SPL.filter(f);return a.length?`<h4>${t}</h4><div class="shop">${a.map(card).join('')}</div>`:''};
return `<div class="sh"><span class="big">${icon('sword','#7fd0b8')}</span><div><h2>招式</h2><ul class="tl"><li><b>法术</b>耗灵力，威力看炼法</li><li><b>武技</b>耗战意，威力看炼体；战意靠命中、挨打、闪避积累，每场清零</li><li><b>熟练</b>三层冷却 -10% · 六层消耗 -25% · 九层伤害 ×1.3</li><li>基础招式九层圆满自动进化</li><li><b>联动</b>火叠灼烧、高阶火法引爆；冰封后用武技碎冰；雷击叠感电提高暴击；木法按中毒层数加伤；土法凝护体罡气；五行法术按相生顺序接着施放 +15%，15 秒内五行法术都放过一遍，追加一记五行轮转（20 秒一次）；持剑普攻积剑意，满了自动斩出</li></ul></div></div>
<div class="zsbar"><div class="zshd"><b>招式栏</b><span>${n} / 6 格 · 战斗中冷却好了就依次出手</span></div><div class="slg">${Array.from({length:6},(_,i)=>{if(i>=n)return `<div class="slc emp lk"><span class="slic">${icon('star','#4f6360')}</span><span class="slb"><b>招式 ${i+1}</b><small>${REALMS[Math.min(4,i-1)].n}解锁</small></span></div>`;const id=S.spells[i];return slCard(id&&SPLM[id]?{...spCardO(id),attr:`data-slot="sp|${i}"`}:{n:`招式 ${i+1} · 空`,attr:`data-slot="sp|${i}"`})}).join('')}</div></div>
${grp('已习得 · 法术',x=>S.spl.includes(x.id)&&x.k==='fa')}${grp('已习得 · 武技',x=>S.spl.includes(x.id)&&x.k==='wu')}
${grp('未习得 · 法术',x=>!S.spl.includes(x.id)&&x.k==='fa'&&x.src!=='evo')}${grp('未习得 · 武技',x=>!S.spl.includes(x.id)&&x.k==='wu'&&x.src!=='evo')}`}
/* 斗法配置：一处设好所有战斗相关选项，历练与秘境共用 */
const MPSTD={jq:'灵力见底就停手聚气，回到六成再出招（旧做法）',keep:'不停手：灵力低于三成时边打边调息（回灵比聚气慢），耗灵的战法打不起就换普通攻击，武技照打',swap:'同样边打边调息；耗灵战法打不起时换成你选的备用战法，灵力回到设定比例再换回',pill:'灵力不够先吃回灵丹（不看服用阈值），丹药用完再按「自动切换」处理'};
const curBsId=()=>{const b=BSM[S.bs];return b&&bsHas(b.id)?b.id:'pugong'};
const CFGT=[['zs','战法'],['eq','装备'],['gf','功法'],['fu','丹符'],['pet','伙伴'],['zc','战阵'],['ot','其他']];
const SLOTSVG={head:'<path d="M4 17l2-9 4 5 2-7 2 7 4-5 2 9z"/>',neck:'<path d="M6 3q6 9 12 0" fill="none"/><circle cx="12" cy="15" r="4"/>',back:'<path d="M7 4h10l3 16-8-3-8 3z"/>',weapon:'<path d="M12 2l2 3v11h-4V5z"/><path d="M7 16h10v2H7zM11 18h2v4h-2z"/>',armor:'<path d="M8 3L4 7l2 4 2-1v11h8V10l2 1 2-4-4-4-4 3z"/>',off:'<circle cx="12" cy="7" r="3"/><circle cx="12" cy="16" r="5"/>',hand:'<path d="M7 6h10v12H7z"/><path d="M7 10h10M7 14h10" fill="none" stroke="#0005"/>',ring:'<circle cx="12" cy="14" r="6" fill="none" stroke-width="2.5"/><path d="M9 5h6l-3 4z"/>',feet:'<path d="M8 3h5v10l7 4v4H8z"/>'};
const slotIc=(sl,c)=>`<svg viewBox="0 0 24 24" class="sic" fill="${c||'none'}" stroke="${c?'#0006':'currentColor'}" stroke-width="${c?1:1.4}" stroke-linejoin="round">${SLOTSVG[sl]}</svg>`;
const gStatTxt=g=>{const st=gStat(g),o=[(['','一','二','三','四','五','六'][GEAR[g.b].tier]||'')+'阶'];if(st.atk)o.push('攻 '+Math.round(st.atk));if(st.def)o.push('防 '+Math.round(st.def));if(st.hp)o.push('血 '+Math.round(st.hp));if(st.mp)o.push('灵力 '+Math.round(st.mp));if(st.sp)o.push('法术 +'+pct(st.sp));if(st.crit)o.push('暴击 +'+pct(st.crit));if(st.dodge)o.push('闪避 +'+pct(st.dodge));if(GEAR[g.b].el)o.push(GEAR[g.b].el);return o.join(' · ')};
function dollHtml(){return `<div class="dollw"><div class="doll">${SLOTS.map(sl=>{const g=eqG(sl),G=g&&GEAR[g.b];return `<button class="ds ds-${sl} ${g?'on':''}" data-eqslot="${sl}" style="${g?`border-color:${QC[g.q]}`:''}">${slotIc(sl,G&&G.c)}<small>${g?GEAR[g.b].n:GSLOTN[sl]}</small></button>`}).join('')}</div>
<div class="dsum"><b>装备合计</b>${[['攻击',Math.round(gSum('atk'))],['防御',Math.round(gSum('def'))],['气血',Math.round(gSum('hp'))],['灵力',Math.round(gSum('mp'))],['法术威力','+'+pct(gSum('sp'))],['暴击','+'+pct(gSum('crit')+aff('crit'))],['闪避','+'+pct(gSum('dodge'))]].map(([k,v])=>`<i>${k}</i><em>${v}</em>`).join('')}</div></div>`}
function eqSlotModal(sl){const list=S.gear.filter(g=>GEAR[g.b].slot===sl&&(!GEAR[g.b].demon||S.demon)).sort((a,b)=>GEAR[b.b].tier-GEAR[a.b].tier||b.q-a.q),cur=S.eq[sl];
modal(`<h3>${GSLOTN[sl]}</h3><div class="eql">${list.map(g=>`<button class="eqo ${cur===g.u?'on':''}" data-eqpick="${sl}:${cur===g.u?'':g.u}">${slotIc(sl,GEAR[g.b].c)}<span><b style="color:${QC[g.q]}">${gName(g)}${S.benming===g.u?' · 本命':''}</b><small>${gStatTxt(g)}</small>${g.af.length?`<small class="af">${g.af.map(affText).join('，')}</small>`:''}${GEAR[g.b].yb?`<small class="ybx">妖宝 · ${fxText(GEAR[g.b].yb)}</small>`:''}</span><em>${cur===g.u?'卸下':'装备'}</em></button>`).join('')||`<p class="empty">没有${GSLOTN[sl]}，去炼器打造，或斩妖碰碰妖宝。</p>`}</div>`)}
const SLC={wu:'#d9a07a'};
function slCard(o){return `<button class="slc ${o.ic?'':'emp'} ${o.cur?'cur':''}" ${o.attr}>${o.ic?`<span class="slic" style="--c:${o.c}">${o.ic}</span><span class="slb"><b>${o.n}${o.tag?`<i>${o.tag}</i>`:''}</b>${o.lv!=null?`<span class="sll"><span>${o.lv}</span><span class="slbar"><span style="width:${Math.round(o.p*100)}%"></span></span></span>`:''}${o.st&&o.st.length?`<span class="sls">${o.st.map(x=>`<span>${x}</span>`).join('')}</span>`:''}${o.d?`<small>${o.d}</small>`:''}</span>`:`<span class="slic">＋</span><span class="slb"><b>${o.n}</b></span>`}${o.right?`<em>${o.right}</em>`:'<em class="chev">›</em>'}</button>`}
function spCardO(id){const x=SPLM[id],lv=splLv(id),xp=S.shm[id]||0,wu=x.k==='wu',p=lv>=9?1:(xp-MOVEXP[lv])/(MOVEXP[lv+1]-MOVEXP[lv]);
const st=[x.dodge?`闪避 ${x.dodge}秒`:`伤害 ${x.dmg}`,wu?`战意 ${x.zy}`:`灵力 ${spCost(x)}`,`冷却 ${x.cd}秒`];if(x.wq)st.push('吃兵器');
return {n:x.n,tag:wu?'武技':x.el+'系',ic:moveIcon(x),c:'#10181a',lv:LAYERN[lv],p,st,d:x.kw?'附带 '+KWS(x.kw):(x.evo&&lv<9?`九层圆满后进阶为${SPLM[x.evo].n}`:'')}}
function bsCardO(id){const b=BSM[id],w=eqG('weapon'),bb=(w&&GEAR[w.b].bsb)||{},bon=bb[id]||bb[b.adv]||0,c=bsCost(b),lv=bsLv(id),xp=(S.bsm||{})[id]||0,p=lv>=9?1:(xp-BSXP[lv])/(BSXP[lv+1]-BSXP[lv]);
const st=[`间隔 ${+bsIv(b).toFixed(2)}秒`,`倍率 ${Math.round(b.mul*100)}%`,c?`灵力 ${c}`:b.hpc?'耗气血 1%':'不耗灵力',b.ty==='fa'?(b.el?b.el+'系法术':'法术'):'吃兵器'];if(b.wq)st.push('需持剑');if(bon)st.push(`${GEAR[w.b].n} +${Math.round(bon*100)}%`);
if(lv)st.push(`伤害 +${lv*3}%`);const nx=lv>=9?'':lv<3?'三层出手快 5%':lv<6?'六层灵耗 -25%、剑意战意 +25%':b.evo?`圆满进阶为${BSM[b.evo].n}`:'圆满';
return {n:b.n,tag:b.adv?'进阶战法':'基础战法',ic:moveIcon(b),c:'#10181a',lv:bsHas(id)?LAYERN[lv]:null,p,st,d:b.d+(b.jy?` · 每击剑意 ${b.jy}`:'')+(bsHas(id)?(nx?` · ${nx}`:''):` · 未领悟：${b.src}`)}}
function gfCardO(id){const g=GFM[id],lv=gfMl(id),xp=S.gfm[id]||0,p=lv>=9?1:(xp-LAYERXP[lv])/(LAYERXP[lv+1]-LAYERXP[lv]);
return {n:g.n,tag:SLOTN[g.slot],ic:gfIcon(g),c:'#10181a',lv:LAYERN[lv],p,st:fxText(g.a).split('，'),d:'常驻：'+fxText(g.p)}}
/* 丹药服用规则面板 */
function potPanel(){const p=potC(),sel=(k,vals,u)=>`<select data-pot="${k}">${vals.map(v=>`<option value="${v}" ${p[k]===v?'selected':''}>${v}${u}</option>`).join('')}</select>`;
return `<div class="potp"><div><b>疗伤丹</b> 气血低于 ${sel('hp',[20,30,40,50,60],'%')} 时服用，保留 ${sel('hk',[0,5,10,20,50],' 颗')}</div><div><b>回灵丹</b> 灵力低于 ${sel('mp',[10,20,30,40,50],'%')} 时服用，保留 ${sel('mk',[0,5,10,20,50],' 颗')} <label><input type="checkbox" data-pot="mb" ${p.mb?'checked':''}> 只在首领战用</label></div><p class="tool">保留的那几颗不会被自动吃掉，留给首领、秘境或渡劫。</p></div>`}
/* 系统图标：技艺用自己的图标，其余取导航栏图标 */
function sysIcon(k){if(SK[k])return icon(SK[k].ic,SK[k].c);const n=NAV.find(x=>x[0]===k);return icon(n&&n[2]||'codex','#e8c56a')}
function itCardO(k,kind){const it=ITEMS[k];const st=kind==='mpFood'?[`回复灵力 ${it.mp}`]:kind==='food'?[`回复气血 ${it.heal}`]:[it.fk==='atk'?`伤害 ${it.pw}`:`护盾 ${it.pw}`].concat(it.el?[it.el+'系']:[]);
return {n:it.n,ic:icon(it.ic,it.c),c:'#ffffff12',st,right:`×${fmt(S.bank[k]||0)}`,d:kind==='mpFood'?`灵力低于 ${potC().mp}% 时自动服用${potC().mb?'（只在首领战）':''}`:kind==='food'?`气血低于 ${potC().hp}% 时自动服用`:kind==='fuA'?'冷却好了就自动祭出':'受到重击前自动激发'}}
function slotOpts(kind){if(kind==='bs'||kind==='bs2')return BASIC.filter(b=>bsHas(b.id)&&(kind==='bs'||(!bsCost(b)&&!b.hpc))).map(b=>[b.id,bsCardO(b.id)]);
if(kind==='sp')return S.spl.map(id=>[id,spCardO(id)]);
if(kind.startsWith('gf'))return GF.filter(g=>S.gf.includes(g.id)&&g.slot===kind.split(':')[1]).map(g=>[g.id,gfCardO(g.id)]);
if(kind==='mpFood')return Object.keys(ITEMS).filter(k=>ITEMS[k].mp&&has(k)).map(k=>[k,itCardO(k,'mpFood')]);
if(kind==='food')return Object.keys(ITEMS).filter(k=>ITEMS[k].heal&&(!ITEMS[k].demon||S.demon)&&has(k)).map(k=>[k,itCardO(k,'food')]);
return Object.keys(ITEMS).filter(k=>ITEMS[k].fk===(kind==='fuA'?'atk':'def')&&has(k)).map(k=>[k,itCardO(k,kind)])}
function setSlot(kind,i,v){v=v||null;
if(kind==='sp'){S.spells=S.spells.slice(0,spellSlots());while(S.spells.length<=i)S.spells.push(null);if(v&&S.spells.includes(v))S.spells[S.spells.indexOf(v)]=null;S.spells[i]=v;S.spells=S.spells.map(x=>x||null)}
else if(kind.startsWith('gf')){const sl=kind.split(':')[1];if(v)['main','aux','move'].forEach(s=>S.gfe[s]=S.gfe[s].map(x=>x===v?null:x));S.gfe[sl][i]=v;recalc()}
else if(kind==='bs'){S.bs=v||'pugong';C.pt=0;C.bsSw=false}else S[kind]=v}
function slotModal(kind,i){const cur=kind==='sp'?S.spells[i]:kind.startsWith('gf')?S.gfe[kind.split(':')[1]][i]:S[kind];const T={bs:'基础战法 · 自动循环出手',bs2:'备用战法 · 灵力不足时换用（只列不耗灵力的）',sp:`招式 ${i+1}`,food:'疗伤丹',mpFood:`回灵丹 · 灵力低于 ${potC().mp}% 时自动服用`,fuA:'攻击符',fuD:'护身符'}[kind]||SLOTN[kind.split(':')[1]];
const opts=slotOpts(kind);const lockd=kind==='bs'?BASIC.filter(b=>!bsHas(b.id)&&(!b.demon||S.demon)&&(!b.adv||bsHas(b.adv))):[];modal(`<h3>${T}</h3>${kind==='bs'?'<p class="tool">基础战法不占招式栏，按自己的间隔一直出手；武技和法术照旧各自冷却。</p>':''}<div class="sll2">${opts.map(([k,o])=>slCard({...o,cur:k===cur,attr:`data-slset="${kind}|${i}|${k===cur?'':k}"`,right:k===cur?'卸下':o.right?o.right:(kind==='sp'&&S.spells.includes(k)?'换过来':'选用')})).join('')||'<p class="empty">还没有可用的。</p>'+(SLOTHINT[kind]||(kind.startsWith('gf')?'<p class="tool">功法来自宗门藏经阁、坊市、秘境和首领掉落，某些技艺练久了也会顿悟出功法。学会后在「功法」页查看。<a href="#" data-go="gf">前往功法</a></p>':''))}</div>${lockd.length?`<p class="sk2">未领悟</p><div class="sll2 lkd">${lockd.map(b=>slCard({...bsCardO(b.id),attr:'disabled',right:'未得'})).join('')}</div>`:''}`)}
function battleCfg(){
const tab=S.cfgTab||'zs',cnt=(k)=>fmt(S.bank[k]||0);
const sel=(attr,none,opts,v)=>`<select data-pk="1" ${attr}><option value="">${none}</option>${opts.map(([k,t])=>`<option value="${k}" ${v==k?'selected':''}>${t}</option>`).join('')}</select>`;
const row=(k,ctl,info='')=>`<div class="sr"><span class="sk">${k}</span><div class="sc">${ctl}</div>${info?`<span class="si">${info}</span>`:''}</div>`;
let body='';
if(tab==='zs'){const stg=S.mpStrat||'jq',b2=S.bs2&&BSM[S.bs2];body=`<p class="sk2">基础战法 · 自动循环，不占招式栏</p><div class="slg">${slCard({...bsCardO(curBsId()),attr:'data-slot="bs|0"'})}${stg==='swap'||stg==='pill'?slCard(b2?{...bsCardO(S.bs2),tag:'备用战法',attr:'data-slot="bs2|0"'}:{n:'备用战法 · 普通攻击',attr:'data-slot="bs2|0"'}):''}</div>
${row('灵力不足',`<select data-mpst="1">${[['jq','自动聚气'],['keep','持续作战'],['swap','自动切换'],['pill','丹药优先']].map(([k,t])=>`<option value="${k}" ${stg===k?'selected':''}>${t}</option>`).join('')}</select>${stg!=='jq'?` 灵力回到 <select data-pot="sw">${[30,50,70,90].map(v=>`<option value="${v}" ${potC().sw===v?'selected':''}>${v}%</option>`).join('')}</select> 换回`:''}`,MPSTD[stg])}
<p class="sk2">招式 · 各自冷却</p><div class="slg">${Array.from({length:spellSlots()},(_,i)=>{const id=S.spells[i];return slCard(id?{...spCardO(id),attr:`data-slot="sp|${i}"`}:{n:`招式 ${i+1} · 空`,attr:`data-slot="sp|${i}"`})}).join('')}</div><a class="lnk more" href="#" data-go="zs">招式页 · 熟练与获取 ›</a>`}
else if(tab==='eq'){body=dollHtml()+`<a class="lnk more" href="#" data-go="gear">法宝囊 · 洗练与祭炼 ›</a>`}
else if(tab==='gf'){body=`<div class="slg">${['main','aux','move'].map(sl=>S.gfe[sl].map((v,i)=>slCard(v?{...gfCardO(v),attr:`data-slot="gf:${sl}|${i}"`}:{n:`${SLOTN[sl]}${S.gfe[sl].length>1?i+1:''} · 空`,attr:`data-slot="gf:${sl}|${i}"`})).join('')).join('')}</div><a class="lnk more" href="#" data-go="gf">功法页 · 效果详情 ›</a>`}
else if(tab==='fu'){body=`<div class="slg">${[['food','疗伤丹'],['mpFood','回灵丹'],['fuA','攻击符'],['fuD','护身符']].map(([k,n])=>{const v=S[k];return slCard(v&&ITEMS[v]?{...itCardO(v,k),tag:n,attr:`data-slot="${k}|0"`}:{n:`${n} · 不用`,attr:`data-slot="${k}|0"`})}).join('')}</div>${potPanel()}`}
else if(tab==='pet'){const fb=S.beasts.filter(b=>b.role==='fight').length,wars=S.pups.filter(p=>p.kind==='war');
body=`<p class="sk2">出战灵兽 ${fb}/${fightBeastCap()}</p><div class="chips">${S.beasts.map(b=>`<button class="chip ${b.role==='fight'?'on':''}" data-bfight="${b.u}" ${b.inj>S.time?'disabled':''}>${bName(b)}${b.inj>S.time?' · 重伤':b.role!=='fight'&&b.role!=='idle'?' · 忙':''}</button>`).join('')||'<span class="si">还没有灵兽</span>'}</div>
<p class="sk2">随行战傀</p><div class="chips">${wars.map(p=>`<button class="chip ${p.fight?'on':''}" data-pupfight="${p.u}">${pupName(p)}</button>`).join('')||'<span class="si">元婴后可在傀儡术造战傀</span>'}</div>`}
else if(tab==='zc'){const pans=Object.keys(ITEMS).filter(k=>ITEMS[k].zl&&ITEMS[k].zl!=='life'&&has(k));
body=(S.zc.map(z=>row(ITEMS[z.id].n,`<span class="sv">余 ${z.ch} 次</span>`,'每斩一妖耗 1 次')).join('')||row('战阵','<span class="sv">未布</span>','占 5 神识'))+`<p class="sk2">可布阵盘</p><div class="chips">${pans.map(k=>`<button class="chip" data-zhen="${k}">布 ${ITEMS[k].n} ×${S.bank[k]}</button>`).join('')||'<span class="si">没有战斗阵盘，去阵法里炼制</span>'}</div>`}
else{body=row('自动撤离',sel('id="retreat"','不撤离',[[.1,'气血 <10%'],[.2,'气血 <20%'],[.3,'气血 <30%'],[.5,'气血 <50%']],+S.retreat||''))+row('收服',`<button class="chip ${S.tame?'on':''}" data-tame="1">${S.tame?'开':'关'}</button>`,`御兽符 ${S.bank.fu_yushou||0} · 击败非首领时有几率收服`)}
return `<div class="cfg bc"><div class="cfgh"><b>斗法配置</b><span>神识 ${shenUsed()}/${shenCap()}</span></div>
<div class="psets">${S.presets.map((P,i)=>P?`<span class="pset"><button class="chip on" data-pload="${i}">${P.n}</button><button class="chip ic" data-pmenu="${i}" aria-label="方案选项">⋯</button></span>`:`<button class="chip dash" data-psave="${i}">＋存方案${i+1}</button>`).join('')}</div>
<div class="tabs" role="tablist">${CFGT.map(([k,n])=>`<button role="tab" class="${tab===k?'on':''}" data-ctab="${k}">${n}</button>`).join('')}</div>
<div class="tbody">${body}</div></div>`}
function zhenPanel(){const pans=Object.keys(ITEMS).filter(k=>ITEMS[k].zl&&has(k));const ls=lifeSlots();
const chip=z=>`<span class="zchip" style="--c:${ITEMS[z.id].c}">${icon('pan',ITEMS[z.id].c)}${ITEMS[z.id].n}<i>余 ${z.ch}</i></span>`;
const emp=t=>`<span class="zchip emp">${t}</span>`;
return `<div class="rlm cmp zp"><div class="row"><b>生活阵</b><span class="tool">${S.zl.length}/${ls} · 每次行动耗 1 次</span></div><div class="zrow">${S.zl.map(chip).join('')}${Array.from({length:Math.max(0,ls-S.zl.length)},()=>emp('空阵位')).join('')}</div>
<div class="row"><b>战斗阵</b><span class="tool">占 5 神识 · 每斩一妖耗 1 次</span></div><div class="zrow">${S.zc.map(chip).join('')||emp('未布阵')}</div>
<div class="row"><b>可布阵盘</b></div><div class="zrow">${pans.map(k=>`<button class="chip on" data-zhen="${k}">布 ${ITEMS[k].n} ×${S.bank[k]}</button>`).join('')||'<span class="tool">储物袋里没有阵盘，先在下面炼制。</span>'}</div></div>`}
function vSkill(k){
if(k==='farm')return vFarm();if(k==='yushou')return vBeast();
const allA=ACT[k].filter(a=>(!a.demon||S.demon)&&(!a.pu||has(a.pu))),acts=allA.filter(a=>a.lv<=lvCap(k)),hid=allA.length-acts.length;
return `${queuePanel()}${(TOPS[k]||(()=>''))()}${skillHead(k)}${actList(k,acts)}${hid?`<p class="nxtr">突破到${NEXTN()}后，还有 ${hid} 项会陆续解锁。</p>`:''}${k==='alch'?(()=>{const n=DF.filter(([id])=>!has('df_'+id)).length;return n?`<p class="nxtr">还有 ${n} 张丹方散落各处：开炉时偶有所悟，丹鼎谷藏经阁有售，有的要从妖兽精血里得。</p>`:''})():''}${k==='kui'&&S.bt>=3?vPups():''}`}
function vPups(){if(!S.pups.length)return '<p class="empty">还没有傀儡。</p>';
return `<h4>傀儡（劳作/工匠 ${S.pups.filter(p=>p.job&&p.kind!=='avatar'&&p.kind!=='yy').length}/${pupCap()} · 神识 ${shenUsed()}/${shenCap()}）</h4><div class="shop">${S.pups.map(p=>{const jobs=pupJobs(p);return `<div class="fig"><div class="top">${icon('puppet','#d9b07a')}<div><h3>${pupName(p)}</h3><span class="row">${p.kind==='war'?`战力 ${Math.round(p.tier*20*(1+L('kui')*.03)*(p.corpse?1.5:1))}`:`效率 ${pct(pupEff(p))} · 耐久 ${Math.round(p.dur)}`}</span></div></div>
${p.kind==='war'?`<button class="btn ${p.fight?'pri':''}" data-pupfight="${p.u}">${p.fight?'随行中（点击撤回）':'随行出战'}</button>`:`<label>派工 <select data-pjob="${p.u}"><option value="">闲置</option>${jobs.map(a=>`<option value="${a.id}" ${p.job===a.id?'selected':''}>${SK[a.sk].n} · ${actName(a)}</option>`).join('')}</select></label>${p.job?bar(p.prog/dur(ALLACT[p.job])*100,'pj'+p.u):''}${p.kind!=='avatar'&&p.dur<100?`<button class="btn sm" data-repair="${p.u}">维修（玄铁锭 ×1）</button>`:''}`}</div>`}).join('')}</div><p class="tool">劳作傀儡每完成一次消耗与品阶相同的灵石，经验减半。</p>`}

/* ---------- 灵田 ---------- */
function vFarm(){syncPlots();const seeds=Object.keys(CROPS).filter(s=>has(s)&&L('farm')>=CROPS[s].lv);
return `${skillHead('farm')}<div class="ctrl"><button class="btn pri" data-hall="1">一键收获并补种</button><span class="tool">灵种来自寻灵草、取灵木的副产物或坊市。药渣施肥增产五成。${B.farm?`当前增产 ${pct(B.farm)}`:''}</span></div>
<div class="shop">${S.farm.map((p,i)=>{if(!p.seed)return `<div class="fig"><h3>第 ${i+1} 块地 · 空</h3><select data-pseed="${i}"><option value="">选择种子…</option>${seeds.map(s=>`<option value="${s}">${ITEMS[s].n}（${S.bank[s]}）</option>`).join('')}</select></div>`;
const c=CROPS[p.seed],f=clamp(p.t/c.t,0,1);return `<div class="fig"><div class="top">${icon(ITEMS[c.out].ic,ITEMS[c.out].c)}<div><h3>${ITEMS[c.out].n}</h3><span class="row">${f>=1?'已成熟':`还需 ${Math.ceil((c.t-p.t)/60)} 分钟`}${p.fert?' · 已施肥':''}</span></div></div>${bar(f*100,'fp'+i)}<div class="acts"><button class="btn ${f>=1?'pri':''}" data-harv="${i}" ${f>=1?'':'disabled'}>收获</button>${!p.fert?`<button class="btn" data-fert="${i}" ${has('yaozha')?'':'disabled'}>施药渣</button>`:''}</div></div>`}).join('')}</div>
<h4>可种作物</h4><div class="grid">${Object.entries(CROPS).map(([s,c])=>`<div class="card" style="cursor:default"><span class="big">${icon(ITEMS[c.out].ic,ITEMS[c.out].c)}</span><b>${ITEMS[c.out].n}</b><span class="${L('farm')>=c.lv?'meta':'req'}">需要灵田 ${c.lv} 级 · ${c.t/60} 分钟 · ${c.xp} 经验</span><span class="meta">持有种子 ${S.bank[s]||0}</span></div>`).join('')}</div>`}

/* ---------- 御兽 ---------- */
function vBeast(){
const roles=b=>[['idle','休息'],['fight','出战'],...['herb','wood','mine','alch','forge','farm','cult','shen'].filter(k=>{const w=MONM[b.sp].work||{};return w[k]||(k==='alch'&&w.burnRed)||(k==='mine'&&w.lingjing)}).map(k=>['work:'+k,'劳作·'+SK[k].n]),['mount','坐骑'],...(hasTown()?[['guard','守山']]:[])];
return `${skillHead('yushou')}<div class="ctrl"><span>灵兽 ${S.beasts.length}/${beastCap()} · 出战 ${S.beasts.filter(b=>b.role==='fight').length}/${fightBeastCap()} · 劳作 ${S.beasts.filter(b=>b.role.startsWith('work')).length}/${workBeastCap()}</span><span class="tool">历练时开启「收服」并带御兽符，击败非首领妖兽时有几率收服。</span></div>
<div class="grid">${ACT.yushou.map(actCard).join('')}</div>
<div class="shop">${S.beasts.map(b=>{const m=MONM[b.sp],inj=b.inj>S.time,cap=bLvCap(b);return `<div class="fig"><div class="top"><span class="spr">${sprite(m)}</span><div><h3>${bName(b)}</h3><span class="row">${['凡兽','灵兽','妖兽','圣兽','神兽'][b.tier]} · ${b.lv}/${cap} 级 · ${m.el}</span><span class="row">攻 ${Math.round(bAtk(b))} · 血 ${Math.round(b.hp)}/${bMaxHp(b)}${inj?' · 重伤休养中':''}</span><span class="row">${Object.keys(bKw(b)).map(k=>KWN[k]).join('、')||'无特技'}${m.wn?' · 劳作：'+m.wn:''}</span></div></div>
${bar(b.lv>=cap?100:b.xp/(b.lv*50)*100)}
<label>职责 <select data-brole="${b.u}">${roles(b).map(([v,n])=>`<option value="${v}" ${b.role===v?'selected':''}>${n}</option>`).join('')}</select></label>
<div class="acts">${['linggu','yaorou','shoudan'].map(f=>`<button class="btn sm" data-feed="${b.u}:${f}" ${has(f)?'':'disabled'}>喂${ITEMS[f].n}</button>`).join('')}</div>
${b.lv>=cap&&b.tier<4?`<div class="acts">${Object.entries(EVO).filter(([mat])=>mat!=='yaoxue'||S.demon).map(([mat,br])=>`<button class="btn gold sm" data-evo="${b.u}:${mat}">以${ITEMS[mat].n}进化·${br}</button>`).join('')}</div><p>进化需兽丹 ×${(b.tier+1)*2} 与所选材料 ×5（雷劫晶 ×1）</p>`:''}</div>`}).join('')||'<p class="empty">还没有灵兽。</p>'}</div>`}
function lkText(x){const o=[],k=x.kw||{};const wu=x.k==='wu';
if(k.burn&&!x.det)o.push('叠灼烧，满 5 层自爆');if(x.det)o.push('引爆目标身上全部灼烧，每层伤害 +40%');
if(k.freeze)o.push('冰封后，用任一武技打中可碎冰，伤害 ×1.6');if(wu&&x.dmg)o.push('打中冰封的敌人时碎冰 ×1.6');
if(k.thunder)o.push('雷击叠感电（最多 5 层），每层全部攻击暴击 +4%');
if(x.el==='木')o.push('目标每层中毒，伤害 +6%');if(x.el==='土'&&!wu)o.push('命中凝护体罡气（气血上限 3%，最多 20%）');
if(!wu&&SHENG[x.el])o.push(`接在${Object.keys(SHENG).find(e=>SHENG[e]===x.el)}系法术之后施放：相生 +15%；15 秒内五行齐放触发五行轮转`);
if(x.wq)o.push('命中 +5 剑意');if(wu&&x.dmg)o.push('炼体 40 级起附带气血上限 2%');if(k.steal)o.push('满血时吸血一半化作血盾');
return o.join('；')}
const KWN={burn:'灼烧',freeze:'冰封',thunder:'雷击',poison:'中毒',steal:'吸血',reflect:'反震',combo:'连击',stun:'震魂',crit:'暴击',devour:'吞噬',pierce:'破防'};

/* ---------- 历练 ---------- */
function vCombat(){
const inC=S.act&&S.act.sk==='combat',m=inC?curMon():null,cm=C.mon;
const foods=Object.keys(ITEMS).filter(k=>ITEMS[k].heal&&(!ITEMS[k].demon||S.demon));
const opt=(arr,v,none)=>`<option value="">${none}</option>`+arr.map(k=>`<option value="${k}" ${v===k?'selected':''}>${ITEMS[k].n}（${fmt(S.bank[k]||0)}）</option>`).join('');
const w=eqG('weapon'),a=eqG('armor');
return `<div class="sh"><span class="big">${icon('cross','#7fd0b8')}</span><div><h2>历练</h2><p>${realmName()} · 战力 ${power()} · 飞剑 ${w?gName(w):'徒手'} · 法衣 ${a?gName(a):'粗布道袍'}</p><ul class="tl"><li><b>战斗经验</b>神魂法术→神识 · 灵兽→御兽 · 符箓→制符 · 战傀→傀儡术（炼体、炼法只能自己修行）</li><li><b>五行克制</b><span class="wxc">${['金','木','土','水','火'].map(e=>elDot(e)).join('<i>克</i>')}<i>克</i>${elDot('金')}</span>克制对方伤害 +30%、法术更易命中；被克 -20%</li><li>掉落的妖丹拿去修炼页炼化</li></ul></div></div>
${(()=>{const cs=cSec||(inC?'fight':'map');const T=[['fight','战况'],['map','地点'],['cfg','斗法配置'],['data','属性统计']];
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
const dg=DGS.filter(d=>!d.clue||S.clue).map(d=>{const [x,y]=DPOS[d.id]||[0,0],lock=S.bt<d.req;return `<g class="wmd ${lock?'lk':''}" data-go="dg" role="button" tabindex="0"><title>${d.n}${lock?' · 需'+REALMS[d.req].n:''}</title><path d="M${x} ${y-7}l7 7-7 7-7-7z"/><text x="${x}" y="${y+18}" text-anchor="middle">${d.n}</text></g>`}).join('');
const nodes=MAPS.map((mp,i)=>{const [x,y,c,g]=WPOS[i],lock=S.bt<mp.req,on=i===cur;return `<g class="wmn ${lock?'lk':''} ${on?'on':''}" ${lock?'':`data-cmap="${i}" role="button" tabindex="0"`}><title>${mp.n} · ${lock?'需'+REALMS[mp.req].n+'境界':mp.d}</title>${on?`<circle cx="${x}" cy="${y}" r="26" class="pulse" fill="none" stroke="${c}"/>`:''}<circle cx="${x}" cy="${y}" r="19" fill="#10181a" stroke="${lock?'#3a4a48':c}" stroke-width="2.5"/><text x="${x}" y="${y+7}" text-anchor="middle" class="g" fill="${lock?'#4f6360':c}">${lock?'锁':g}</text><text x="${x}" y="${y+36}" text-anchor="middle" class="n">${mp.n}</text><text x="${x}" y="${y+49}" text-anchor="middle" class="s">${lock?'需'+REALMS[mp.req].n:on?'历练中':'已斩 '+fmt([...mp.mons,mp.boss].reduce((a,id)=>a+(S.kills[id]||0),0))}</text></g>`}).join('');
return `<div class="wmap"><svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid meet"><defs><radialGradient id="wmbg" cx="50%" cy="55%" r="75%"><stop offset="0" stop-color="#1d3230"/><stop offset="1" stop-color="#0c1414"/></radialGradient></defs><rect width="360" height="300" rx="14" fill="url(#wmbg)"/>${terr}<polyline points="${pts}" fill="none" stroke="#e8d9a8" stroke-width="1.5" stroke-dasharray="2 6" opacity=".45"/>${dg}${nodes}<text x="14" y="22" class="tt">山海舆图</text><text x="346" y="292" text-anchor="end" class="lg">◆ 秘境　○ 历练之地</text></svg></div>`}
/* 妖兽属性图标 */
const MSI={hp:'<path d="M8 13.5S2 10 2 6.2A3.1 3.1 0 0 1 8 4.6a3.1 3.1 0 0 1 6 1.6C14 10 8 13.5 8 13.5z" fill="#e2483a"/>',
atk:'<path d="M12.5 1.5l2 2-7.5 7.5-2-2z" fill="#f2c063"/><path d="M4 9.5l2.5 2.5-1 1-1-1-1.8 1.8-1-1L3.5 11l-1-1z" fill="#c9a46a"/>',
def:'<path d="M8 1.5l5.5 2v4c0 3.4-2.4 5.9-5.5 7-3.1-1.1-5.5-3.6-5.5-7v-4z" fill="#7fb8f0"/><path d="M8 3.5v10" stroke="#10181a" stroke-opacity=".35"/>',
spd:'<path d="M9.5 1L3 9h4l-1 6 6.5-8.5h-4z" fill="#c890ff"/>',
weak:'<circle cx="8" cy="8" r="6" fill="none" stroke="#ff8a5a" stroke-width="1.6"/><circle cx="8" cy="8" r="2.4" fill="#ff8a5a"/>'};
const msi=k=>`<svg viewBox="0 0 16 16" class="msi">${MSI[k]}</svg>`;
const elDot=e=>`<span class="el msd" style="background:${ELC[e]||'#9fb8b0'}">${e}</span>`;
function monGrid(x){const weak=Object.keys(KE).find(k=>KE[k]===x.el);const c=(k,t,v)=>`<span title="${t}">${msi(k)}<i>${t}</i><b>${v}</b></span>`;return `<span class="mgrid">${c('hp','气血',fmt(x.hp))}${c('atk','攻击',x.atk)}${c('def','防御',x.def)}${c('spd','出手',(x.spd||2.5)+'秒')}${weak?`<span title="弱点">${msi('weak')}<i>弱点</i><b>${elDot(weak)}</b></span>`:''}</span>`}
function monStats(x){const weak=Object.keys(KE).find(k=>KE[k]===x.el);return `<span class="msts"><span title="属性">${elDot(x.el)}</span><span title="气血">${msi('hp')}${fmt(x.hp)}</span><span title="攻击">${msi('atk')}${x.atk}</span><span title="防御">${msi('def')}${x.def}</span>${x.spd?`<span title="出手间隔">${msi('spd')}${x.spd}秒</span>`:''}${weak?`<span title="弱点">${msi('weak')}${elDot(weak)}</span>`:''}</span>`}
const ybPct=p=>p<.1?(p*100).toFixed(1)+'%':Math.round(p*100)+'%';
const dropChips=x=>(SPMAT[x.id]?(()=>{const [id,p]=SPMAT[x.id],it=ITEMS[id];return `<span class="dch spd" title="${it.n}：${it.d}">${icon(it.ic,it.c)}<i>${it.n}</i><em>${resPct(x,Math.round(p*100)+'%')} · 保底 ${pityLeft(x.id)}</em></span>`})():'')+(x.gd?`<span class="dch ybd" title="妖宝 · ${GEAR[x.gd[0]].n}：${fxText(GEAR[x.gd[0]].yb)}">${slotIc(GEAR[x.gd[0]].slot,'#ff9a3a')}<i>妖宝 · ${GEAR[x.gd[0]].n}</i><em>${resPct(x,ybPct(x.gd[1]*(1+(B.drop||0))))}</em></span>`:'')+(x.drops||[]).map(d=>`<span class="dch" title="${ITEMS[d[0]].n}${d[2]>1?' ×'+d[2]:''} · ${resPct(x,Math.round(d[1]*100)+'%')}">${icon(ITEMS[d[0]].ic,ITEMS[d[0]].c)}<i>${ITEMS[d[0]].n}${d[2]>1?'×'+d[2]:''}</i><em>${resPct(x,Math.round(d[1]*100)+'%')}</em></span>`).join('');
let cTab='mon';
const TIERN=['','一阶','二阶','三阶','四阶','五阶','六阶'];
function penTag(x){const t=monTier(x);if(!t)return '';const p=gearPen(x);return `<span class="pen ${p.dw||p.da?'bad':'ok'}">${x.boss?'首领罡气':'妖威'} · 需${TIERN[t]}法宝${p.dw||p.da?`：${p.dw?`兵器差 ${p.dw} 阶，伤害 ×${p.out.toFixed(2)}`:''}${p.dw&&p.da?'；':''}${p.da?`法衣差 ${p.da} 阶，受伤 ×${p.inn.toFixed(2)}`:''}`:' ✓'}</span>`}
function resTag(x){if(RESX.has(x.id))return '';const l=resLv(x),n=resNext(x);return ` · <span class="rs r${l}" title="${l?`研究「${RESN[l]}」：${RESD.slice(0,l).join('；')}`:'尚未研究'}${n?`\n下一层「${RESN[l+1]}」（累计斩 ${n}）：${RESD[l]}`:''}">研究·${RESN[l]}${n?` ${fmt(resK(x.id))}/${fmt(n)}`:''}</span>`}
function monCard(x,dis,inC){return `<button class="mon ${x.boss?'boss':''} ${inC&&!S.dgRun&&S.act.id===x.id?'on':''}" data-fight="${x.id}" ${dis?'disabled':''}><span class="mhd">${sprite(x)}<span><b>${x.n}</b><span class="mtag">${elDot(x.el)}属${x.boss?'<em>首领</em>':''}</span></span></span>${monGrid(x)}${penTag(x)}<span class="mlb">掉落</span><span class="dchs">${dropChips(x)}${SPL.filter(y=>y.boss===x.id).map(y=>`<span class="dch" title="《${y.n}》 · ${Math.round(y.p*100)}%">${icon('book','#e8c56a')}<i>《${y.n}》</i><em>${Math.round(y.p*100)}%</em></span>`).join('')}</span><small class="mk">已斩 ${fmt(S.kills[x.id]||0)}${resTag(x)}</small></button>`}
function mapPick(inC){
const cur=inC&&!S.dgRun?MAPS.findIndex(mp=>[...mp.mons,mp.boss].includes(S.act.id)):-1;
const sel=S.cmap!=null?S.cmap:cur;
if(sel<0||!MAPS[sel]){const hidM=MAPS.filter(mp=>mp.req>S.bt).length;return `<h4>选择地点</h4><div class="maps">${MAPS.map((mp,i)=>{if(mp.req>S.bt)return '';const lock=S.bt<mp.req,all=[...mp.mons,mp.boss];return `<button class="mapc ${i===cur?'on':''}" data-cmap="${i}" ${lock?'disabled':''}><b>${mp.n}${i===cur?' · 历练中':''}</b><small>${lock?`需${REALMS[mp.req].n}境界`:mp.d}</small><span class="mini">${all.map(id=>sprite(MONM[id])).join('')}</span><small>妖兽 ${mp.mons.length} · 首领 ${MONM[mp.boss].n}${lock?'':` · 已斩 ${fmt(all.reduce((a,id)=>a+(S.kills[id]||0),0))}`}</small></button>`}).join('')}</div>${hidM?`<p class="nxtr">突破到${NEXTN()}后，还有 ${hidM} 处历练之地开放。</p>`:''}`}
const mp=MAPS[sel],lock=S.bt<mp.req;
return `<div class="maphd"><button class="btn sm" data-cmap="-1">‹ 地点</button><h4>${mp.n}<span class="tool"> · ${lock?`需${REALMS[mp.req].n}境界`:mp.d}</span></h4></div>
<div class="catbar"><button class="zchip ${cTab!=='boss'?'on':''}" data-mtab="mon">妖兽</button><button class="zchip ${cTab==='boss'?'on':''}" data-mtab="boss">首领挑战 <small>${bossOk(mp)?'已现身':Math.min(mapKills(mp),BOSSN)+'/'+BOSSN}</small></button></div>
${cTab==='boss'?(()=>{const k=mapKills(mp),ok=bossOk(mp);return `<ul class="tl"><li>首领镇守一方，不在寻常斩妖之列</li><li>在此地斩杀妖兽满 ${BOSSN} 只，首领才会现身；斩了首领要重新攒${ok?' · 已现身 ✓':`（${bossC(mp)}/${BOSSN}）`}</li><li>挑战首领后会自动转斩本地妖兽，攒满了自动再战首领</li></ul><div class="mons">${monCard(MONM[mp.boss],lock||!ok,inC)}</div>`})():`<div class="mons">${mp.mons.map(id=>monCard(MONM[id],lock,inC)).join('')}</div>`}</div>`}
/* 战斗状态图标：k 图标形状，c 颜色 */
const STI={burn:['ball','#ff8a3a'],poison:['vine','#7fcf7a'],shock:['bolt','#ffe07a'],chill:['shard','#9cc8ff'],frozen:['shard','#e6f6ff'],stun:['soul','#c890ff'],chain:['circle','#e8c56a'],imm:['ring','#9fb8b0'],msh:['ring','#d9b07a'],sh:['ring','#7fb8f0'],jy:['sword','#e8f6ff'],armor:['ring','#d8c8a8'],shell:['circle','#7ff0d0'],rage:['ball','#ff4a4a'],zy:['fist','#e8b06a'],tx:['ring','#7fb8f0']};
const stChip=(k,t,n,tip)=>`<span class="stc" title="${tip||t}"><svg viewBox="0 0 32 32">${(MVG[STI[k][0]]||MVG.ball)(STI[k][1])}</svg>${t}${n!=null&&n!==''?`<b>${n}</b>`:''}</span>`;
function cdRow(){const n=spellSlots();return `<div class="cdr">${Array.from({length:n},(_,i)=>{const id=S.spells[i],x=id&&SPLM[id];return x&&S.spl.includes(id)?`<button class="cdi" data-cdi="${i}" id="cdi${i}" aria-label="${x.n}">${moveIcon(x)}<i class="cdm" id="cdm${i}"></i><b id="cds${i}"></b></button>`:`<span class="cdi emp"></span>`}).join('')}</div>`}
function combatPanel(m,cm){
return `<div class="arena"><div class="fig"><h3>你</h3><div class="row"><span>气血</span><span id="phpt">${Math.ceil(S.hp)} / ${maxHp()}</span></div>${bar(S.hp/maxHp()*100,'php','hp')}<div class="row"><span>灵力</span><span id="pmpt">${Math.floor(S.mp)} / ${maxMp()}</span></div>${bar(S.mp/maxMp()*100,'pmp','mp')}<div class="row"><span>战意</span><span id="pzyt">${Math.floor(C.zy||0)} / ${zyMax()}</span></div>${bar((C.zy||0)/zyMax()*100,'pzy','zy')}<div class="row"><span id="pbsn">${(BSM[C.bsCur]||BSM[curBsId()]).n}</span><span id="pbst"></span></div>${bar(0,'pt','tm')}${cdRow()}<div class="pst" id="pst"></div></div>
<div class="fig">${cm?`<h3>${cm.n}</h3>${monStats(cm)}<p class="tool">${monInfo(cm)}</p><div class="dchs">${dropChips(cm)||'<span class="tool">无掉落</span>'}</div><p class="tool">灵石 ${cm.gold[0]}~${cm.gold[1]}</p><div class="row"><span>气血</span><span id="mhpt"></span></div>${bar(C.mhp/cm.hp*100,'mhp','hp')}<div class="row"><span id="mst"></span><span>间隔 ${cm.spd} 秒</span></div>${bar(0,'mt','tm')}${BOSSM[cm.id]&&BOSSM[cm.id].cn?`<div id="mcw" class="mcw" hidden><div class="row"><span id="mcn"></span><span id="mcs"></span></div>${bar(0,'mcb','cast')}</div>`:''}`:m?`<p class="empty">${m.n}正在逼近……</p>`:S.act&&S.act.sk==='combat'?'<p class="empty">……</p>':'<p class="empty">选择妖兽或秘境开始。</p>'}</div></div>`}
function vDg(){const inC=S.act&&S.act.sk==='combat';
return `<div class="sh"><span class="big">${icon('portal','#c890ff')}</span><div><h2>秘境</h2><ul class="tl"><li>连闯数关，最后是首领</li><li>中途倒下，已得的东西保留</li><li>神识够高能发现隐藏关卡；坐骑加快闯关</li></ul></div></div>
${S.dgRun?combatPanel(curMon(),C.mon)+lootBox()+`<div class="ctrl"><b>${DGS.find(d=>d.id===S.dgRun.id).n}</b><span>第 ${S.dgRun.i+1} 关</span><button class="btn pri" data-stop="1">撤离</button></div>`:''}${battleCfg()}${statsPanel()}${dpsPanel()}
<div class="shop">${DGS.filter(d=>(!d.clue||S.clue)&&d.req<=S.bt).map(d=>{const on=S.dgRun&&S.dgRun.id===d.id,lock=S.bt<d.req;return `<div class="fig ${on?'on':''}"><div class="top">${icon('portal',d.clue?'#b3261e':'#c890ff')}<div><h3>${d.n}</h3><span class="row">需${REALMS[d.req].n}${d.seal?' · 有禁制':''}${d.sect?' · 宗门秘境':''} · 已通关 ${S.dgc.clears[d.id]||0}</span></div></div>
<div class="waves">${d.list.map(id=>`<span>${sprite(MONM[id])}</span>`).join('')}</div>
<ul class="tl">${d.afx.map(x=>`<li><b>${AFX[x].n}</b>${AFX[x].d}</li>`).join('')}</ul>
<p>首通：${d.first.gf?`《${GFM[d.first.gf].n}》`:''}${S.dgc.firsts[d.id]?'（已得）':''} · 宝箱：${fmt(d.gold[0])}–${fmt(d.gold[1])} 灵石，${d.loot.map(l=>ITEMS[l[0]].n).join('、')}</p>
<p>${d.hidden?(L('shen')>=d.hidden.shen?'神识足以察觉此处的隐藏关卡':'碑文残缺，似乎还藏着什么……'):''}${d.d?' '+d.d:''}</p>
<div class="acts"><button class="btn ${on?'':'pri'}" data-dg="${d.id}" ${lock&&!on?'disabled':''}>${on?'退出':'进入'}</button></div></div>`}).join('')}</div>`}

/* ---------- 宗门 ---------- */
const SECTLOC=[['dian','宗门大殿',180,62,'殿','晋升、宗主之位'],['renwu','任务堂',84,128,'任','接取宗门任务换贡献'],['baoku','宝库',276,128,'宝','用贡献兑换宝物'],['yanwu','演武场',112,212,'武','宗门小比 / 大比',1],['feng','拜师',250,214,'峰','拜师',1],['waiwu','外务堂',300,58,'务','带外门弟子出任务',2],['shanmen','山门',180,262,'门','自立门户']];
function sectMap(tab){const s=S.sect;
const lines=SECTLOC.map(([k,,x,y])=>`<line x1="180" y1="150" x2="${x}" y2="${y}" stroke="#e8d9a8" stroke-width="1.2" stroke-dasharray="2 5" opacity=".35"/>`).join('');
const terr=`<g opacity=".5"><path d="M0 120l40-50 30 34 40-66 40 60 30-30 40 40 40-70 50 60 50-40 0 60z" fill="#1f3d36"/><path d="M0 300V250q90-30 180 0t180-10v60z" fill="#173230"/><path d="M150 300q30-40 30-80" fill="none" stroke="#e8d9a8" stroke-width="10" opacity=".25"/><circle cx="60" cy="40" r="2" fill="#e8d9a8"/><circle cx="320" cy="200" r="2" fill="#e8d9a8"/></g><path d="M0 172q70 20 120-6t240 10" fill="none" stroke="#2c5e74" stroke-width="4" opacity=".45"/>`;
const nodes=SECTLOC.map(([k,n,x,y,g,d,rk])=>{const lock=rk&&s.rank<rk,on=tab===k;return `<g class="wmn ${lock?'lk':''} ${on?'on':''}" ${lock?'':`data-stab="${k}" role="button" tabindex="0"`}><title>${n} · ${lock?'需'+RANKS[rk].n:d}</title>${on?`<circle cx="${x}" cy="${y}" r="25" class="pulse" fill="none" stroke="#f2d36b"/>`:''}<rect x="${x-19}" y="${y-19}" width="38" height="38" rx="9" fill="#10181a" stroke="${lock?'#3a4a48':on?'#f2d36b':'#2f8f7a'}" stroke-width="2.5"/><text x="${x}" y="${y+7}" text-anchor="middle" class="g" fill="${lock?'#4f6360':on?'#f2d36b':'#9fe0c8'}">${lock?'锁':g}</text><text x="${x}" y="${y+35}" text-anchor="middle" class="n">${n}</text>${lock?`<text x="${x}" y="${y+47}" text-anchor="middle" class="s">需${RANKS[rk].n}</text>`:''}</g>`}).join('');
return `<div class="wmap"><svg viewBox="0 0 360 300"><rect width="360" height="300" rx="14" fill="url(#wmbg)"/><defs><radialGradient id="wmbg" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#1d3230"/><stop offset="1" stop-color="#0c1414"/></radialGradient></defs>${terr}${lines}<circle cx="180" cy="150" r="5" fill="#e8d9a8" opacity=".6"/>${nodes}<text x="14" y="22" class="tt">青岚宗</text></svg></div>`}
function sectVault(x){const m=new Map(VBASE);(x.v||[]).forEach(([id,c])=>m.set(id,c));return [...m.entries()]}
function sectCard(x){const why=sectReq(x),aff=x.el&&S.root.includes(x.el),ms=MASTERS.filter(m=>m.sect===x.id);
return `<div class="fig sectc" style="--c:${x.c}"><div class="top">${icon('flag',x.c)}<div><h3>${x.n}</h3><span class="row">${x.tag}</span></div></div><p>${x.d}</p>
<div class="fxr"><span class="fxl">门人</span>${fxChips(x.b)}</div>
${x.el?`<div class="fxr"><span class="fxl">亲和</span><span class="zchip ${aff?'on':''}">${x.el}灵根 · 全部经验 +3%${aff?' ✓':''}</span></div>`:''}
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
<div class="jzfx"><span>攻击（近战与武技）<b>+${pct(b.melee)}</b></span><span>暴击 <b>+${pct(b.crit)}</b></span><span>飞剑御法 <b>+${pct(b.sp)}</b></span><span>飞剑斩雷 <b>+${pct(b.cut)}</b></span></div>
<p class="tool">加成随剑意增长，出剑后也一直有效。温养期间飞剑不在身边：飞剑御法、渡劫斩雷暂停。</p>
<div class="acts"><button class="btn ${z.in?'':'pri'}" data-jzin="1" ${w&&!z.in?'disabled':''}>${z.in?'出剑':'入冢温养'}</button><button class="btn gold" data-jzgo="1" ${w||done||!full||z.in?'disabled':''}>挑战第${['一','二','三','四','五','六','七','八','九'][Math.min(z.L,JZMAX)-1]}层守灵</button></div>
${!done?(()=>{const m=jzGuard(Math.min(z.L,JZMAX));return `<p class="tool">守灵：气血 ${fmt(m.hp)} · 攻 ${m.atk} · 防 ${m.def} · 金。胜则得灵晶 ×${z.L}</p>`})():''}</div></div>`}
function dfArt(){const lit=S.act&&S.act.sk==='alch';return `<svg class="dfsvg" viewBox="0 0 720 150"><defs><radialGradient id="dfbg" cx="50%" cy="60%" r="80%"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#140c08"/></radialGradient><linearGradient id="dfcu" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c8904a"/><stop offset="1" stop-color="#6a4220"/></linearGradient></defs><rect width="720" height="150" rx="12" fill="url(#dfbg)"/><g transform="translate(180 0)">
${[[40,40,-8],[300,34,6],[70,96,4],[286,96,-5]].map(([x,y,r],i)=>`<g class="dfsc" style="animation-delay:${i*.7}s" transform="translate(${x} ${y}) rotate(${r})"><rect x="-22" y="-12" width="44" height="24" rx="2" fill="#e8d8b0" stroke="#8a6a3a"/><path d="M-16 -5h32M-16 0h26M-16 5h30" stroke="#8a6a3a" stroke-width="1"/><rect x="-26" y="-13" width="4" height="26" rx="2" fill="#6a4220"/><rect x="22" y="-13" width="4" height="26" rx="2" fill="#6a4220"/></g>`).join('')}
<g transform="translate(180 118)">${lit?`<g class="dffl">${[-22,-8,6,20].map((x,i)=>`<path d="M${x} 14c-6-10 2-14 0-24 8 8 10 16 4 24z" fill="${i%2?'#ffb03a':'#ff7a2a'}" opacity=".9"/>`).join('')}</g>`:''}<path d="M-40 -38h80l-8 40h-64z" fill="url(#dfcu)" stroke="#3a2416" stroke-width="2"/><path d="M-46 -42h92v6h-92z" fill="#a8743a" stroke="#3a2416" stroke-width="2"/><path d="M-30 2l-6 14M30 2l6 14M0 2v14" stroke="#6a4220" stroke-width="5" stroke-linecap="round"/><path d="M-50 -30c-10 0-10 14 0 14M50 -30c10 0 10 14 0 14" stroke="#a8743a" stroke-width="4" fill="none"/><text y="-14" text-anchor="middle" font-size="16" fill="#3a2416" font-weight="900">丹</text>
${lit?Array.from({length:6},(_,i)=>`<circle class="dfsm" cx="${-20+i*8}" cy="-46" r="${5+i%3*2}" fill="#d8c8b0" opacity=".25" style="animation-delay:${(i*.45).toFixed(2)}s"/>`).join(''):''}</g></g><text x="14" y="22" class="dft">丹方参悟</text></svg>`}
function dfPanel(){const on=dfOn(),why=!inSect()||S.sect.id!=='dd'?'丹鼎谷门人方可参悟丹方':S.sect.rank<1?'内门弟子方可参悟丹方':'';
const D=S.dfy||{},all=(ACT.alch||[]).filter(a=>a.out&&(L('alch')>=a.lv||D[a.id])).sort((x,y)=>(D[y.id]||0)-(D[x.id]||0)||y.lv-x.lv),list=S.dfAll?all:all.slice(0,Math.max(6,all.filter(a=>D[a.id]).length));
const fx=l=>{const e=DFE[l],o=[];if(e.burn<1)o.push(`炸炉 -${pct(1-e.burn)}`);if(e.save)o.push(`${pct(e.save)} 不耗材料`);if(e.more)o.push(`${pct(e.more)} 多出一炉`);if(e.xp)o.push(`经验 +${pct(e.xp)}`);return o.join(' · ')||'暂无'};
return `<div class="dfp">${dfArt()}<p class="tool">${why?`<span class="tno">${why}</span>`:'每炼成一炉得 1 点心得，炸炉也得 2 点（失败亦是心得）；弟子与傀儡代炼得一半。心得够了，这张丹方就升一层。'}</p>
<div class="dfl">${list.map(a=>{const p=(S.dfy||{})[a.id]||0,l=dfLv(a.id),nx=DFT[l],p0=l?DFT[l-1]:0,o=Object.keys(a.out)[0],it=ITEMS[o];return `<div class="dfc ${l>=5?'max':''}"><div class="row">${icon(it.ic,it.c)}<b>${it.n}</b><span class="dfst">${'◆'.repeat(l)}<i>${'◇'.repeat(5-l)}</i></span></div><small class="dfln">${DFN[l]}${l<5?` · 心得 ${fmt(Math.floor(p))}/${nx}`:''}</small><div class="dfbar"><i style="width:${l>=5?100:(clamp((p-p0)/(nx-p0),0,1)*100).toFixed(1)}%"></i></div><small>${fx(l)}</small>${l<5?`<small class="tool">下一层「${DFN[l+1]}」：${fx(l+1)}</small>`:''}</div>`}).join('')||'<p class="tool">炼丹术还没学会任何丹方。</p>'}</div>${all.length>list.length||S.dfAll?`<button class="btn sm" data-dfall="1">${S.dfAll?'只看参悟中的丹方':`展开全部 ${all.length} 张丹方`}</button>`:''}</div>`}
const SECTPLAY={tj:()=>`<h4>剑冢</h4>${jzPanel()}`,dd:()=>`<h4>丹方参悟</h4>${dfPanel()}`};
function vSect(){
const s=S.sect,t=S.meta.town,x=curSect();
if(t&&s.own)return `<div class="sh"><span class="big">${icon('flag','#2f8f7a')}</span><div><h2>${t.name}</h2><p>你是一宗之主。</p></div></div>`+vTown(t);
if(!inSect()){let h=`<div class="sh"><span class="big">${icon('flag','#2f8f7a')}</span><div><h2>拜山入宗</h2><ul class="tl"><li>每个宗门擅长的方向不同，门人加成、师父、藏经阁、宝库、任务都不一样</li><li>灵根和宗门亲和，全部经验再 +3%</li><li>可以改投他宗，但身份和贡献清零，叛出的宗门不会再收你</li></ul></div></div>`;
h+=`<div class="shop sectg">${SECTS.filter(y=>!!y.demon===!!S.demon||!y.demon).map(sectCard).join('')}</div>`;
if(S.bt>=2)h+=`<div class="ctrl"><span>或者不入任何宗门，自立门户，在大地图上开宗立派。${S.demon?'你将开创魔宗。':''}</span><button class="btn" data-zili="1">自立门户</button></div>`;return h}
let h=`<div class="sh"><span class="big">${icon('flag',x.c)}</span><div><h2>${x.n} <span class="tool">${x.tag}</span></h2><p>身份 <b>${RANKS[s.rank].n}</b> · 可用贡献 ${fmt(s.contrib)} · 累计 ${fmt(s.ctotal)}</p><div class="fxr"><span class="fxl">门人</span>${fxChips(x.b)}${x.el&&S.root.includes(x.el)?`<span class="zchip on">${x.el}灵根亲和 +3%</span>`:''}</div></div></div>`;
if(SECTPLAY[x.id])h+=SECTPLAY[x.id]();
for(const [tab,nm,,,,,rk] of SECTLOC){if(rk&&s.rank<rk)continue;h+=`<h4>${nm}</h4>`;
if(tab==='dian'){h+=`<div class="ctrl">${s.rank<4?`<span>晋升${RANKS[s.rank+1].n}：累计贡献 ${fmt(RANKS[s.rank+1].at)}，境界${REALMS[RANKS[s.rank+1].bt].n}</span><button class="btn gold" data-promote="1" ${canPromote()?'':'disabled'}>晋升</button>`:'<span>你已是长老。</span>'}</div>`;
if(s.rank>=3)h+=`<p class="tool">${s.rank>=4?'长老':'执事'}每 10 分钟自动得 ${s.rank>=4?50:20} 贡献。</p>`;
if(s.rank>=4)h+=`<div class="rlm cmp"><div><p>宗主之位</p><p>继任：累计贡献 15000 并在宗门大比中击败首席。</p><button class="btn gold" data-jiren="1" ${s.ctotal>=15000&&S.bt>=4?'':'disabled'}>挑战大比首席</button></div><div><p>篡位：拉拢 3 位长老（每位 1500 贡献，已拉拢 ${s.faction}），然后逼宫。</p><button class="btn" data-faction="1" ${s.contrib>=1500&&s.faction<3?'':'disabled'}>拉拢一位长老</button> <button class="btn pri" data-cuan="1" ${s.faction>=3?'':'disabled'}>逼宫</button></div></div>`;
}
if(tab==='renwu'){h+=`<div class="shop">${s.q.map((q,i)=>{const p=qProg(q),done=p>=q.n,isI=q.t==='item',nm=isI?ITEMS[q.id].n:MONM[q.id].n;return `<div class="fig"><h3>${isI?'上交':'斩杀'} ${nm} ×${q.n}</h3><span class="row">进度 ${fmt(Math.min(p,q.n))}/${q.n}</span>${bar(Math.min(1,p/q.n)*100)}<p>报酬：贡献 ${q.c} · 灵石 ${fmt(q.g)}</p><div class="acts"><button class="btn pri" data-q="${i}" ${done?'':'disabled'}>交付</button><button class="btn" data-qx="${i}">换一个（20 灵石）</button></div></div>`}).join('')}</div>`}
if(tab==='baoku'){h+=`<div class="shop">${sectVault(x).map(([id,c])=>`<div class="fig"><h3>${GEAR[id]?`${slotIc('weapon',GEAR[id].c)} ${GEAR[id].n} <span class="rwtag">宗门器谱</span>`:itn(id)}</h3>${GEAR[id]?`<p class="tool">${gStatTxt({b:id,q:2,af:[]})} · ${fxText(GEAR[id].fx)}</p>`:''}<p>${c} 贡献</p><div><button class="btn pri" data-vault="${id}" ${s.contrib>=c?'':'disabled'}>兑换</button></div></div>`).join('')}</div>`}
if(tab==='yanwu')h+=`<div class="ctrl"><span>${s.rank>=2?'宗门大比':'宗门小比'}：与同门切磋，胜者得贡献与奖励。</span><button class="btn pri" data-xiaobi="1" ${S.time<s.bijiT?'disabled':''}>${s.rank>=2?'参加大比':'参加小比'}${S.time<s.bijiT?`（${Math.ceil((s.bijiT-S.time)/60)} 分钟后）`:''}</button></div>`;
if(tab==='feng'){const ms=MASTERS.filter(m=>m.sect===x.id);h+=`<div class="shop">${ms.map(m=>`<div class="fig ${s.master===m.id?'on':''}"><h3>${m.n}${s.master===m.id?' · 你的师父':''}</h3><div class="fxr"><span class="fxl">师承</span>${fxChips(m.b)}</div>${m.gf?`<p>传《${GFM[m.gf].n}》</p>`:''}${s.master?'':`<div><button class="btn pri" data-master="${m.id}">拜师</button></div>`}</div>`).join('')}</div>${s.master?'':'<p class="tool">只能拜一位师父。</p>'}`}
if(tab==='waiwu')h+=`<div class="ctrl"><span>带外门弟子出任务，10 分钟后回来领贡献。</span><button class="btn pri" data-mission="1" ${s.mission>S.time?'disabled':''}>${s.mission>S.time?`带队中（${Math.ceil((s.mission-S.time)/60)} 分钟）`:'出发'}</button></div>`;
if(tab==='shanmen')h+=`<div class="ctrl"><span>改投他宗：身份、贡献、师承清零，${x.n}不再收你。</span><button class="btn" data-leave="1">离开${x.n}</button></div>`+(S.bt>=2?`<div class="ctrl"><span>自立门户：叛出${x.n}，在大地图上开宗立派。${S.demon?'你将开创魔宗。':''}</span><button class="btn" data-zili="1">自立门户</button></div>`:'<p class="tool">金丹之后可在此自立门户。</p>');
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
function dzCard(d,t){const nx=Math.min(99,REALMS[Math.min(4,S.bt)].cap),p=d.lv>=nx?1:clamp((d.xp-(XPT[d.lv-1]||0))/((XPT[d.lv]||1)-(XPT[d.lv-1]||0)),0,1);
return `<div class="fig dzc ${d.heir?'heir':''}"><div class="row"><b>${esc(d.n)}</b>${d.heir?'<span class="otag">继承人</span>':''}${t.lead===d.id?'<span class="otag">现任掌门</span>':''}<span class="tool">${d.age} 岁</span></div>
<p>${dzRealm(d)} ${d.root.map(elDot).join('')} · 悟性 ${d.wx}</p><div class="dzbar"><i style="width:${p*100}%"></i></div>
<div class="dzt">${d.tl.map(x=>`<span class="chip" title="${DZTM[x].d}">${DZTM[x].n}</span>`).join('')}${d.gf?`<span class="chip">《${GFM[d.gf].n}》</span>`:''}${d.gp?`<span class="chip">法宝 +${d.gp} 战力</span>`:''}</div>
<label class="tool">职责 <select data-dzrole="${d.id}">${DZR.map(([k,n,x])=>`<option value="${k}" ${d.role===k?'selected':''}>${n}（${x}）</option>`).join('')}</select></label>
<div class="acts"><button class="btn sm" data-dzpill="${d.id}">赐丹</button><button class="btn sm" data-dzgear="${d.id}">赐宝</button><button class="btn sm" data-dzgf="${d.id}">传功</button><button class="btn sm ${d.heir?'gold':''}" data-dzheir="${d.id}">${d.heir?'已立为继承人':'立为继承人'}</button></div></div>`}
function dzPanel(t){const dz=t.dz||[],cap=dzCapN(t);
return `<h4>核心弟子 <span class="tool">${dz.length}/${cap}（品阶升到六品、三品时各多一个名额）</span></h4>${dz.length?`<div class="dzg">${dz.map(d=>dzCard(d,t)).join('')}</div>`:'<p class="tool">还没有亲传弟子。去升仙大会挑一个吧。</p>'}
<h4>升仙大会 <span class="tool">${tFmt(Math.max(0,(t.cAt||0)-S.time))}后换一批 · 收徒 ${fmt(dzCost(t))} 库银</span></h4><div class="dzg">${(t.cands||[]).map((c,i)=>`<div class="fig dzc cand"><div class="row"><b>${esc(c.n)}</b><span class="tool">${c.age} 岁</span></div><p>${c.root.map(elDot).join('')} · 悟性 ${c.wx}</p><div class="dzt">${c.tl.map(x=>`<span class="chip" title="${DZTM[x].d}">${DZTM[x].n}</span>`).join('')}</div><p class="tool">${c.tl.map(x=>DZTM[x].d).join('；')}</p><div class="acts"><button class="btn pri sm" data-dzrec="${i}" ${dz.length>=cap||(t.gold||0)<dzCost(t)?'disabled':''}>收为弟子</button></div></div>`).join('')||'<p class="tool">下一场升仙大会还没开。</p>'}</div>`}
function dzPick(kind,did){const t=S.meta.town,d=(t.dz||[]).find(x=>x.id===did);if(!d)return;
if(kind==='pill'){const ids=Object.keys(S.bank).filter(k=>S.bank[k]>0&&ITEMS[k]&&cultVal(k)>0).sort((a,b)=>cultVal(b)-cultVal(a));modal(`<h3>赐丹给${esc(d.n)}</h3><p class="tool">拿你修炼用的丹药、妖丹给弟子，按八成修为折给她。</p><div class="sll2">${ids.map(k=>`<button class="slc" data-dzgp="${did}:${k}"><span class="slic">${icon(ITEMS[k].ic,ITEMS[k].c)}</span><span class="slb"><b>${ITEMS[k].n}<i>×${fmt(S.bank[k])}</i></b><small>每颗 +${fmt(Math.round(cultVal(k)*.8))} 修为</small></span></button>`).join('')||'<p class="tool">储物袋里没有能修炼的丹药。</p>'}</div>`)}
if(kind==='gear'){const gs=S.gear.filter(gearFree).sort((a,b)=>gearPrice(b)-gearPrice(a)).slice(0,40);modal(`<h3>赐宝给${esc(d.n)}</h3><p class="tool">闲置的法宝赐给弟子，提高她的战力（守山时更明显）。赐出后法宝归她。</p><div class="sll2">${gs.map(g=>`<button class="slc" data-dzgg="${did}:${g.u}"><span class="slic">${slotIc(GEAR[g.b].slot,GEAR[g.b].c)}</span><span class="slb"><b style="color:${QC[g.q]}">${gName(g)}</b><small>战力 +${Math.round(gearPrice(g)/20)}</small></span></button>`).join('')||'<p class="tool">没有闲置的法宝。</p>'}</div>`)}
if(kind==='gf'){const gs=S.gf.filter(id=>GFM[id]&&id!=='xuehejing');modal(`<h3>传功给${esc(d.n)}</h3><p class="tool">传一门你会的功法，弟子成长 +20%（只能传一门，可以换）。</p><div class="sll2">${gs.map(id=>`<button class="slc ${d.gf===id?'cur':''}" data-dzgt="${did}:${id}"><span class="slic">${gfIcon(GFM[id])}</span><span class="slb"><b>${GFM[id].n}</b><small>${fxText(GFM[id].p)}</small></span></button>`).join('')}</div>`)}}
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
function vTown(t){if(t.reunion&&!gains)setTimeout(()=>{if($('#modal').hidden)dzReunion(t)},300);const phase=['平常','灵潮','灵气枯竭'][Math.floor(t.tick/15)%3],tab=S.townTab||'juchu';
const rk=t.rk||0,nx=rk<8?trCheck(t,rk+1):null,st=SITES.find(x=>x.id===t.site),id=IDEAS.find(x=>x.id===t.idea);
return `<h4>${esc(t.name)} · <span class="trk">${TRANK[rk][0]} · ${TRANK[rk][1]}</span></h4><div class="rlm cmp trank"><div><p class="tool">${t.founder?`开山祖师 ${esc(t.founder)}${t.founded?`（第 ${t.founded} 世）`:''}`:''}${st?` · ${st.n}：${st.d}`:''}${id?` · ${id.n}：${id.d}`:''}</p><p>品阶加成：收入 +${rk*8}%、居所上限 +${rk*5}、宗门战力 +${rk*10}%</p></div>${nx?`<div><b>晋升${TRANK[rk+1][0]}「${TRANK[rk+1][1]}」</b><ul class="chk">${nx.map(([n,v,need,u,ok])=>`<li class="${ok?'ok':''}"><i>${ok?'✓':''}</i>${n} ${fmt(v)} / ${fmt(need)} ${u}</li>`).join('')}</ul></div>`:'<div><b>已是人界仙门</b></div>'}</div><div class="rlm cmp"><div><p>弟子 ${t.disc}/${townCap(t)} · 气运 ${t.qy} · 声望 ${t.sw} · 灵脉 ${t.lm} 阶</p><p>传承 ${t.b.cangjing*5} · 宗门战力 ${townPower(t)} · 天时：${phase}</p>${(()=>{const f=townFlow(t),g=t.gold||0,h=f.net*60;return `<p class="tgold">库银 <b>${fmt(g)}</b> · 每次结算 +${f.inc} / -${f.out}（净 ${f.net>=0?'+':''}${f.net}，约 ${h>=0?'+':''}${fmt(h)} / 小时）${f.net<0?` · 可维持约 ${tFmt(g/(-f.net)*60)}`:''}</p>${t.owe?'<p class="tno">库银见底，欠发俸禄，气运每次 -3，暂停招募</p>':g<f.out*10?'<p class="tool">库银不足 10 次俸禄，暂停招新弟子</p>':''}<div class="acts"><button class="btn sm" data-tgive="1000">拨款 1,000</button><button class="btn sm" data-tgive="10000">拨款 1 万</button><button class="btn sm" data-ttake="1">提取一半库银</button></div>`})()}<ul class="tl"><li>每 60 秒结算一次，产出进储物袋，灵石进宗门库银</li><li>弟子干活上缴灵石，每人每次领 1 灵石俸禄；升级建筑先用库银</li></ul></div><div><button class="btn ${t.pfight?'gold':''}" data-pfight="1">外敌来犯时亲自出手：${t.pfight?'是':'否'}</button><p>下一次外敌：第 ${20-t.tick%20} 次结算后</p></div></div>
`+(()=>{return `<div class="shop">${TOWNB.map(b=>{const l=t.b[b.id],c=Math.round(300*1.7**l),mat=DONGMAT[Math.min(3,Math.floor(l/3))][0];return `<div class="fig"><h3>${b.n} · ${l}/${t.lm*3}</h3><p>${b.d(l)}${b.need?` · 需弟子 ${b.need*l}`:''}</p><p>升级：${fmt(c)} 灵石，${ITEMS[mat].n} ×${5+l*3}</p><div><button class="btn" data-tup="${b.id}" ${l>=t.lm*3?'disabled':''}>升级</button></div></div>`}).join('')}</div>
`})()+dzPanel(t)+`<h4>扩张</h4>${realmMap(t)}<p class="tool">点疆域图上的地点派遣占领或发动宗门战。</p>`}
/* ---------- 洞府 ---------- */
function vDong(){const d=S.dong,mx=dongMax();
return `<div class="sh"><span class="big">${icon('house','#2f8f7a')}</span><div><h2>洞府 · ${DONGG[d.g]}</h2><p>品阶决定设施等级上限（当前 ${mx}）。迁居灵脉（灵脉图）或原地升级都能提升品阶。</p></div></div>
${d.g<3?`<div class="ctrl"><span>原地升级到${DONGG[d.g+1]}：${fmt(5000*4**d.g)} 灵石，核心阵纹 ×${5*(d.g+1)}，灵晶 ×${3*(d.g+1)}</span><button class="btn gold" data-dmove="1">升级</button>${has('lingmai')?'<button class="btn pri" data-use="lingmai">按灵脉图迁居</button>':''}</div>`:''}
<div class="shop">${DONG.map(f=>{const l=d.b[f.id],c=Math.round(200*1.8**l),[m1,m2]=DONGMAT[Math.min(3,Math.floor(l/3))],q=10+l*5;return `<div class="fig"><div class="top">${icon(f.ic,'#7fd0b8')}<div><h3>${f.n} · ${l}/${mx}</h3><span class="row">${f.d(l)}</span></div></div>${l<mx?`<p>下一级：${f.d(l+1)}</p><p>${fmt(c)} 灵石 · ${ITEMS[m1].n} ×${q} · ${ITEMS[m2].n} ×${q}</p><div><button class="btn pri" data-dup="${f.id}" ${S.gold>=c&&has(m1,q)&&has(m2,q)?'':'disabled'}>建造/升级</button></div>`:'<p>已达当前品阶上限</p>'}</div>`}).join('')}</div>`}

/* ---------- 功法 / 道果 / 轮回 ---------- */
function vGf(){const slots=['main','aux','move'];
const own=S.gf.map(id=>GFM[id]);
return `<div class="sh"><span class="big">${icon('book','#c890ff')}</span><div><h2>功法</h2><ul class="tl"><li><b>被动</b>参悟后永久生效</li><li><b>运转</b>装进栏位才生效</li><li><b>熟练</b>运转时增长，层数越高被动越强；三、六、九层另有加成</li></ul></div></div>
<div class="ctrl">${slots.map(sl=>S.gfe[sl].map((v,i)=>`<label>${SLOTN[sl]}${S.gfe[sl].length>1?i+1:''} <select data-gfs="${sl}:${i}"><option value="">空</option>${own.filter(g=>g.slot===sl).map(g=>`<option value="${g.id}" ${v===g.id?'selected':''}>${g.n}</option>`).join('')}</select></label>`).join('')).join('')}</div>
${own.length<GF.filter(g=>!g.demon||S.demon).length?`<p class="tool">已得 ${own.length} 部功法。其余要先获得才能运转：宗门藏经阁（用贡献参悟）、技艺感悟（下方）、秘境首通、首领遗藏、拜师和奇遇。</p>`:''}<div class="shop">${own.map(g=>`<div class="fig ${gfEquipped().includes(g.id)?'on':''}"><h3 class="hi">${gfIcon(g)}《${g.n}》<span class="tool"> · ${SLOTN[g.slot]}</span></h3><p>${g.d} · ${LAYERN[gfMl(g.id)]}${gfMl(g.id)<9?`（${fmt(S.gfm[g.id]||0)}/${LAYERXP[gfMl(g.id)+1]}）`:''} · ${isCombatGf(g)?'战斗':'辅助'}功法</p><div class="fxr"><span class="fxl">被动</span>${fxChips(g.p)}</div><div class="fxr"><span class="fxl">运转</span>${fxChips(g.a)}</div></div>`).join('')||'<p class="empty">尚未参悟任何功法。</p>'}</div>
<h4>藏经阁${inSect()?` · ${curSect().n} · 可用贡献 ${fmt(S.sect.contrib)}`:' · 尚未拜入宗门'}</h4><div class="shop">${GF.filter(g=>g.src==='vault'&&(!g.demon||S.demon)&&(!inSect()||curSect().gf.includes(g.id))).map(g=>{const own=S.gf.includes(g.id),lock=S.bt<g.req;return `<div class="fig"><h3 class="hi">${gfIcon(g)}《${g.n}》</h3><p>${SLOTN[g.slot]} · ${g.d} · 运转：${fxText(g.a)}</p><p>${own?'已参悟':`需${REALMS[g.req].n} · ${g.cost} 贡献`}</p>${own?'':`<div><button class="btn pri" data-gfbuy="${g.id}" ${!lock&&inSect()&&S.sect.contrib>=g.cost?'':'disabled'}>参悟</button></div>`}</div>`}).join('')}</div>
${(()=>{const bs=GF.filter(g=>g.src==='boss'&&!S.gf.includes(g.id)&&MONM[g.boss]&&(S.kills[g.boss]||0)>0),q=GF.filter(g=>g.src==='qiyu'&&!S.gf.includes(g.id)).length;return bs.length||q?`<p class="tool">${bs.length?`传闻${[...new Set(bs.map(g=>MONM[g.boss].n))].join('、')}的遗藏里还有功法，多斩几次或有所得。`:''}${q?`还有 ${q} 部功法只在奇遇中出现。`:''}</p>`:''})()}<h4>感悟</h4><div class="shop">${GF.filter(g=>g.src==='insight').map(g=>{const p=(S.st.acts[g.isk]||0)/g.need,own=S.gf.includes(g.id);return `<div class="fig"><h3>${own||p>=.2?`《${g.n}》`:'《？？？》'}</h3><p>${p>=.2||own?`在${SK[g.isk].n}中积累感悟`:'在某项技艺中积累到一定程度，或有所悟'}</p>${own?'<p>已悟出</p>':bar(p*100)}</div>`}).join('')}</div>
<h4>其他传承</h4><p class="tool">秘境首通、拜师都能得到功法；还有一部功法，只在煞气深重之时才会出现……</p>`}
function fxText(o){const N={wxrot:'五行轮转伤害',shockCap:'感电上限',burnCap:'灼烧上限',poisonCap:'中毒上限',xp_all:'全部经验',spell:'法术伤害',melee:'近战伤害',hpp:'气血',red:'减伤',eva:'闪避',cdr:'冷却缩减',bt:'突破成功率',trib:'天劫减伤',soul:'神魂伤害',beast:'灵兽伤害',farm:'灵田产量',quality:'炼器品质',zch:'阵盘次数',war:'战斗阵与战傀',fu:'符箓威力',steal:'吸血',demonDmg:'煞气≥50 时伤害',burnRed:'炸炉减免',lingjing:'灵晶出现率',spd_all:'全部速度',sha2xp:'煞气可血炼',dmg:'伤害',bossDmg:'首领伤害',pupEff:'傀儡效率',shenCap:'神识上限',lifep:'寿元',washCost:'洗练消耗',burnRefund:'炸炉返料',sha:'煞气增长',elx:'灵根相生翻倍',crit:'暴击',mobDmg:'斩妖伤害（非首领）',critDmg:'暴击伤害',mpSave:'法术灵耗',mpRegen:'斗法回灵'};
return Object.entries(o).map(([k,v])=>{let n=N[k];if(!n){if(k.startsWith('xp_'))n=SK[k.slice(3)].n+'经验';else if(k.startsWith('spd_'))n=SK[k.slice(4)].n+'速度';else if(k.startsWith('dbl_'))n=SK[k.slice(4)].n+'双倍';else if(k.startsWith('el_'))n=k.slice(3)+'系伤害';else if(k==='kw_devour')n='吞噬精血';else if(k==='kw_poison')return '每击施毒';else if(k.startsWith('kw_'))n=(KWN[k.slice(3)]||k)+'几率';else n=k}
return `${n} ${k==='mpSave'?'-'+pct(v):k==='eva'||k==='shenCap'||k==='shockCap'||k==='burnCap'||k==='poisonCap'?'+'+Math.round(v*10)/10:k==='sha2xp'||k==='elx'?'':k==='kw_devour'?'（斩妖回复 5% 气血）':v>0?'+'+pct(v):pct(v)}`}).join('，')}
function vDao(){const n=daoSlots();
return `<div class="sh"><span class="big">${icon('fruit','#f2b632')}</span><div><h2>道果</h2><p>达成条件必得，放进道果槽生效（${S.daoe.length}/${n} 格，境界越高格越多）。道果不随轮回保留。</p></div></div>
<div class="shop">${DAO.map(d=>{const own=S.dao.includes(d.id),on=S.daoe.includes(d.id),p=d.p?clamp(d.p(S),0,1):0;return `<div class="fig ${on?'on':''}"><h3>${own||p>=.3?d.n:'？？？'}</h3><p>${own||p>=.3?d.d:'条件隐藏'}</p><p>效果：${own||p>=.3?fxText(d.b):'？'}</p>${own?`<div><button class="btn ${on?'':'pri'}" data-daoeq="${d.id}">${on?'卸下':'装配'}</button></div>`:d.p?bar(p*100):''}</div>`}).join('')}</div>`}
function vLife(){const m=S.meta;
return `<div class="sh"><span class="big">${icon('wheel','#c890ff')}</span><div><h2>轮回</h2><p>第 ${m.lives} 世 · 道心 ${m.daoxin}</p><ul class="tl"><li>化神大圆满后可飞升转世</li><li>按这一世的成就结算<b>道心</b>，用来买永久加成</li><li>自建的宗门会保留：建筑各降 1 级，弟子减半，库银减半，气运回到 40；占领的疆域和吞并的宗门都在。拜入他宗的身份不保留，要重新拜入</li></ul></div></div>
<div class="ctrl"><span>若此刻转世，可得道心约 ${daoxinGain()}</span>${S.bt>=4?'<button class="btn gold" data-rebirth="1">飞升转世</button>':''}</div>
<h4>道心加成（永久）</h4><div class="shop">${PERKS.map(p=>{const l=m.perks[p.id]||0;return `<div class="fig"><h3>${p.n} · ${l}/${p.max}</h3><p>${p.d(l)}</p>${l<p.max?`<p>下一级：${p.d(l+1)}</p><div><button class="btn pri" data-perk="${p.id}" ${m.daoxin>=p.cost(l)?'':'disabled'}>${p.cost(l)} 道心</button></div>`:'<p>已满</p>'}</div>`}).join('')}</div>`}
function vRebirth(){const m=S.meta,gain=daoxinGain();
const relics=(m.perks.relic?S.gear:[]);
return `<div class="rlm" style="flex-direction:column"><h3>飞升</h3><p>你斩断尘缘，飞升转世。这一世：${realmName()}，斩妖 ${fmt(S.st.kills)}，道果 ${S.dao.length} 枚。</p><p>本世结算道心 <b>${gain}</b>（现有 ${m.daoxin}）</p>
${relics.length?`<label>携带遗物 <select id="relic"><option value="">不带</option>${relics.map(g=>`<option value="${g.u}">${gName(g)}</option>`).join('')}</select></label>`:''}
${S.demon?'<label><input type="radio" name="seed" value="awaken" checked> 觉醒魔种：来世开局即为魔修，自带煞气</label><label><input type="radio" name="seed" value="purify"> 净化魔种：额外得 20 道心</label>':''}
${m.town?`<p>回家：你的宗门「${m.town.name}」仍在，转世后你将重回本宗，仍为宗主。建筑各降 1 级、弟子与库银减半、气运回到 40，疆域与吞并的宗门保留。</p>`:''}
<div><button class="btn gold" data-reborn="1">转世</button></div></div>`}

/* ---------- 行囊 ---------- */
const BCATS=['灵草','灵木','矿石','炼材','妖材','丹药','符箓','阵盘','秘籍','珍宝','灵田'];let ICAT=null,bankF='all';
function itemCat(id){if(!ICAT){ICAT={};const P={};for(const k in ACT)ACT[k].forEach(a=>Object.keys(a.out||{}).forEach(o=>{if(!P[o])P[o]=k}));const D=new Set();MON.forEach(m=>(m.drops||[]).forEach(d=>D.add(d[0])));
for(const i in ITEMS){const it=ITEMS[i],p=P[i];let c;if(i.startsWith('mj_'))c='秘籍';else if(it.zbao)c='珍宝';else if(it.seed||i==='lingu'||i==='yaozha'||it.n==='灵谷'||it.n==='药渣')c='灵田';else if(it.use&&['xiling','jingpo','mutate','yanshou','lingmai'].includes(it.use))c='珍宝';else if(p==='herb')c='灵草';else if(p==='wood')c='灵木';else if(p==='mine')c='矿石';else if(p==='alch')c='丹药';else if(p==='forge')c='炼材';
else if(p==='fu')c=(it.fk||it.use||!consOf(i).some(a=>a.sk==='fu'))?'符箓':'炼材';else if(p==='zhen')c=it.zl||!consOf(i).some(a=>a.sk==='zhen')?'阵盘':'炼材';else if(D.has(i))c='妖材';else c='珍宝';ICAT[i]=c}}return ICAT[id]||'珍宝'}
function vBank(){const ks=Object.keys(ITEMS).filter(k=>S.bank[k]);if(sel&&!S.bank[sel])sel=null;const it=sel&&ITEMS[sel];
return `<div class="sh"><span class="big">${icon('bag','#2f8f7a')}</span><div><h2>储物袋</h2><p>${ks.length} 种物品 · 共值 ${fmt(ks.reduce((s,k)=>s+ITEMS[k].v*S.bank[k],0))} 灵石</p></div></div>
<div class="bankw"><div class="bmain">${(()=>{const slot=k=>`<button class="slot ${sel===k?'on':''}" data-sel="${k}" title="${ITEMS[k].n} ×${fmt(S.bank[k])}">${icon(ITEMS[k].ic,ITEMS[k].c)}<em>${S.bank[k]>=1e4?Math.floor(S.bank[k]/1e3)+'k':S.bank[k]}</em></button>`;
const by={};ks.forEach(k=>{(by[itemCat(k)]=by[itemCat(k)]||[]).push(k)});for(const c in by)by[c].sort((x,y)=>ITEMS[x].v-ITEMS[y].v);const cats=BCATS.filter(c=>by[c]);const f=cats.includes(bankF)?bankF:'all';
if(!ks.length)return '<p class="empty">储物袋空空如也。</p>';
return `<div class="catbar"><button class="zchip ${f==='all'?'on':''}" data-bankf="all">全部 <small>${ks.length}</small></button>${cats.map(c=>`<button class="zchip ${f===c?'on':''}" data-bankf="${c}">${c} <small>${by[c].length}</small></button>`).join('')}</div>`+cats.filter(c=>f==='all'||f===c).map(c=>`<h4 class="cath">${c}<span class="tool"> · ${by[c].length} 种 · 值 ${fmt(by[c].reduce((a,k)=>a+ITEMS[k].v*S.bank[k],0))} 灵石</span></h4><div class="bank">${by[c].map(slot).join('')}</div>`).join('')})()}</div><aside class="bside ${it?'open':''}">${it?`<div class="det"><button class="mx bx" data-sel="-" aria-label="关闭">×</button>${icon(it.ic,it.c)}<div><b>${it.n}</b><p>持有 ${fmt(S.bank[sel])} · 单价 ${it.v} 灵石${it.heal?` · 回复 ${it.heal}`:''}${it.pw?` · ${it.fk==='atk'?'伤害':'护盾'} ${it.pw}`:''}</p>${it.d?`<p>${it.d}</p>`:''}${it.zb?`<p>${fxText(it.zb)}</p>`:''}${it.zbao?`<p class="tool">${fxText(it.zbao.b)}</p>`:''}${whereBlock(sel)}</div>
${it.use?`<button class="btn gold" data-use="${sel}">使用</button>`:''}${sel.startsWith('mj_')?(()=>{const c=canwu(sel.slice(3));return c?`<button class="btn gold" data-canwu="${sel.slice(3)}" ${c==='ok'?'':'disabled'}>${c==='ok'?'参悟':c}</button>`:''})():''}${it.zl?`<button class="btn gold" data-zhen="${sel}">布阵</button>`:''}${S.demon||it.zbao?'':`<button class="btn" data-sell="${sel}:1">卖 1</button><button class="btn" data-sell="${sel}:all">全卖（${fmt(it.v*S.bank[sel])}）</button>`}</div>`:'<div class="det dnone"><p>点一件物品，在这里看详情：从哪来、用在哪、出售。</p></div>'}</aside></div>${S.demon?'<p class="tool">魔修只能去坊市的黑市出货。</p>':''}`}
function vGear(){const wc=1+(B.washCost||0),f=S.gearF||'all';
const list=S.gear.filter(g=>f==='all'||GEAR[g.b].slot===f).sort((a,b)=>SLOTS.indexOf(GEAR[a.b].slot)-SLOTS.indexOf(GEAR[b.b].slot)||GEAR[b.b].tier-GEAR[a.b].tier||b.q-a.q);
return `<div class="sh"><span class="big">${icon('gear','#7fd0b8')}</span><div><h2>法宝囊 <span class="tool">${S.gear.length} 件</span></h2><ul class="tl"><li>点人形上的格子换装</li><li><b>升品</b>融一件同名法宝 + 灵晶，必定升一品；没有同名法宝就多耗灵晶</li><li><b>本命</b>属性 ×1.5，占 10 神识</li></ul></div></div>
<div class="ctrl gsellc"><span>新得法宝自动卖出：<select data-gsellq="1">${[[-1,'不卖'],[1,'凡品'],[2,'良品及以下']].map(([v,n])=>`<option value="${v}" ${(S.meta.gsell==null?-1:S.meta.gsell)===v?'selected':''}>${n}</option>`).join('')}</select><small>妖宝、穿着的和本命永远不卖</small></span><span><button class="btn sm" data-gsellall="1">卖出闲置凡品</button><button class="btn sm" data-gsellall="2">卖出闲置良品及以下</button></span></div>
<div class="cfg">${dollHtml()}</div>
<div class="tabs gtabs">${[['all','全部'],...SLOTS.map(sl=>[sl,GSLOTN[sl]])].map(([k,n])=>`<button class="${f===k?'on':''}" data-gearf="${k}">${n}${k==='all'?'':` ${S.gear.filter(g=>GEAR[g.b].slot===k).length||''}`}</button>`).join('')}</div>
<div class="glist">${list.map(g=>{const G=GEAR[g.b],on=S.eq[G.slot]===g.u,bm=S.benming===g.u;return `<div class="gi ${on?'on':''}">${slotIc(G.slot,G.c)}<div class="gt"><b style="color:${QC[g.q]}">${gName(g)}${bm?' · 本命':''}${on?' <i>已装备</i>':''}</b><small>${GSLOTN[G.slot]} · ${gStatTxt(g)}</small>${G.fx?`<small class="fxx"><b class="arch">${G.arch||'特效'}</b> ${fxText(Object.fromEntries(Object.entries(G.fx).map(([k,v])=>[k,k==='kw_poison'?v:v*(1+.1*g.q)])))}</small>`:''}${g.af.length||G.kw?`<small class="af">${g.af.length?'旧词条 · ':''}${g.af.map(affText).join('，')}${G.kw?' 吞噬':''}</small>`:''}${G.yb?`<small class="ybx">妖宝 · ${fxText(G.yb)}</small>`:''}${RWUSE[g.b]?`<small class="rwtag">合剑材料 · ${GEAR[RWUSE[g.b].gear].n}</small>`:''}</div>
<div class="ga"><button class="chip ${on?'':'on'}" data-eqg="${g.u}">${on?'卸下':'装备'}</button>${g.q<3?(()=>{const c=upCost(g);return `<button class="chip" data-gup="${g.u}" ${has('lingjing',c.lj)?'':'disabled'} title="${c.d?`融掉一件${QN[c.d.q]}${GEAR[g.b].n}`:'没有同名法宝，灵晶 ×4'}">升品 · 灵晶${c.lj}${c.d?' + 同名':''}</button>`})():''}<button class="chip" data-bm="${g.u}">${bm?'解本命':'本命'}</button><button class="chip" data-gsell="${g.u}" ${on?'disabled':''}>卖 ${fmt(Math.round((GEARV[g.b]||GEAR[g.b].tier*40)*(1+.3*g.q)))}</button></div></div>`}).join('')||'<p class="empty">这一栏还没有法宝，去炼器里打造。</p>'}</div>`}
/* 开宗立派表单 */
const ZF={suf:'宗',site:null,idea:null};
function zilModal(){const was=curSect(),lack=S.meta.town?[]:foundLack(),c=FOUNDC();if(S.meta.town){modal(`<h3>回到本宗</h3><p>${was?`叛出${was.n}，`:''}回到你的「${S.meta.town.name}」，仍为宗主。</p>`,()=>{selfFound();render()},'回去','再想想');return}
const ch=(k,list)=>`<div class="zfc">${list.map(x=>`<button class="slc zf ${ZF[k]===x.id?'cur':''}" data-zf="${k}:${x.id}" ${x.demon&&!S.demon?'disabled':''}><span class="slb"><b>${x.n}</b><small>${x.d}</small></span></button>`).join('')}</div>`;
modal(`<h3>开宗立派</h3>${was?`<p class="tno">叛出${was.n}后，宗门任务、藏经阁、宝库都不再对你开放，${was.n}也不会再收你。</p>`:''}
<label class="zfn">宗门名称 <input id="zfName" maxlength="6" placeholder="${esc(S.daohao?S.daohao.slice(0,2):'长生')}"></label><div class="zfs">${['宗','门','阁','谷','山','教','殿'].map(x=>`<button class="chip ${ZF.suf===x?'on':''}" data-zf="suf:${x}">${x}</button>`).join('')}</div>
<h4>山门选址</h4>${ch('site',SITES)}<h4>宗门理念</h4>${ch('idea',IDEAS)}
<h4>筹备</h4><ul class="tl"><li class="${S.gold>=c.gold?'tok':'tno'}">灵石 ${fmt(c.gold)}（有 ${fmt(S.gold)}）</li>${c.items.map(([id,n])=>`<li class="${has(id,n)?'tok':'tno'}">${ITEMS[id].n} ×${n}（有 ${fmt(S.bank[id]||0)}）</li>`).join('')}</ul>
<div class="acts"><button class="btn gold" data-zfgo="1" ${lack.length||!ZF.site||!ZF.idea?'disabled':''}>${lack.length?'筹备不足':!ZF.site||!ZF.idea?'先选址和理念':'开宗立派'}</button></div>`)}
/* ================= 坊市 ================= */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-mkdels],[data-mkdelb]');if(!a)return;e.preventDefault();const m=mk();if(a.dataset.mkdels)delete m.sell[a.dataset.mkdels];if(a.dataset.mkdelb)delete m.buy[a.dataset.mkdelb];force=dirty=true});
const MKT=[['shop','商铺'],['ord','收购'],['auc','拍卖'],['auto','委托']];
const tLeft=t=>tFmt(Math.max(0,t-S.time));
function vShop(){const m=mk(),dm=S.demon,tab=S.mkTab||'shop',rl=repLv(),nx=REPN[rl+1];
const hd=`<div class="sh"><span class="big">${icon('coin')}</span><div><h2>${dm?'黑市':'坊市'}</h2><p>${dm?'正道坊市不对魔修开放，这里是黑市，货价翻倍。':'坊市声望越高，买东西越便宜、收购单给得越多。'} 声望 <b>${REPN[rl][1]}</b> ${fmt(m.rep)}${nx?` / ${nx[0]}`:''}${rl?` · 买价 -${pct(mkDisc())} · 收购 +${pct(mkBonus())}`:''}</p>${(()=>{const e=MKEV[m.ev||0];return `<p class="mkev">行情 <b>${e.n}</b>：${e.d}${Object.entries(e.m).map(([k,v])=>` <span class="${v>0?'tno':'tok'}">${CATN[k]} ${v>0?'↑':'↓'}${pct(Math.abs(v))}</span>`).join('')} · ${tLeft(m.evAt)}后变</p>`})()}</div></div><div class="tabs">${MKT.map(([k,n])=>`<button class="${tab===k?'on':''}" data-mktab="${k}">${n}</button>`).join('')}</div>`;
const ic=id=>icon(ITEMS[id].ic,ITEMS[id].c);
if(tab==='shop'){const lim=mkLim();
return hd+(dm?`<h4>黑市专属 <span class="tool">正道修士买不到</span></h4><div class="mkg">${bmItems().map(([id,n,mu])=>{const p=mkPrice(id,mu);return `<div class="mki tre">${ic(id)}<b>${ITEMS[id].n}<small>${ITEMS[id].d||''}</small></b><span>${fmt(p)}</span><span class="mkb"><button class="chip" data-mkbuy="${id}:1" ${S.gold>=p?'':'disabled'}>买 1</button></span></div>`}).join('')}${(()=>{const p=Math.round(gearPrice({b:'hunfan',q:2})*2);return GEAR.hunfan?`<div class="mki tre">${slotIc('weapon',GEAR.hunfan.c)}<b>上品·噬魂幡<small>魔道法宝，正道驾驭不了</small></b><span>${fmt(p)}</span><span class="mkb"><button class="chip" data-bmgear="1" ${S.gold>=p?'':'disabled'}>买下</button></span></div>`:''})()}</div><p class="tool">黑市高价收妖材：你卖妖丹、妖骨、妖魂等多得五成。</p>`:'')+`<h4>常驻货 <span class="tool">随时有货，价钱是市价的 2.5 倍</span></h4><div class="mkg">${mkBase().map(id=>{const p=mkPrice(id);return `<div class="mki">${ic(id)}<b>${ITEMS[id].n}<small>持有 ${fmt(S.bank[id]||0)}</small></b><span>${fmt(p)}</span><span class="mkb">${[1,10,100].map(n=>`<button class="chip" data-mkbuy="${id}:${n}" ${S.gold>=p*n?'':'disabled'}>×${n}</button>`).join('')}</span></div>`}).join('')}</div>
<h4>限量货 <span class="tool">${tLeft(m.rsAt)}后补货</span></h4><div class="mkg">${lim.map(([id,mx])=>{const p=mkPrice(id,3),st=m.stock[id]||0;return `<div class="mki ${st?'':'off'}">${ic(id)}<b>${ITEMS[id].n}<small>剩 ${st}/${mx} · 持有 ${fmt(S.bank[id]||0)}</small></b><span>${fmt(p)}</span><span class="mkb"><button class="chip" data-mkbuy="${id}:1" ${st&&S.gold>=p?'':'disabled'}>买 1</button>${mx>=10?`<button class="chip" data-mkbuy="${id}:${mx}" ${st&&S.gold>=p?'':'disabled'}>全买</button>`:''}</span></div>`}).join('')}</div>
<h4>珍宝 <span class="tool">${tLeft(m.trAt)}后换一批</span></h4><div class="mkg">${m.tre.map((t,i)=>t.g?`<div class="mki tre">${slotIc(GEAR[t.b].slot,GEAR[t.b].c)}<b style="color:${QC[t.q]}">${QN[t.q]}·${GEAR[t.b].n}<small>${GSLOTN[GEAR[t.b].slot]} · 词条随机</small></b><span>${fmt(t.p)}</span><span class="mkb"><button class="chip" data-mktre="${i}" ${S.gold>=t.p?'':'disabled'}>买下</button></span></div>`:`<div class="mki tre">${ic(t.id)}<b>${ITEMS[t.id].n}${t.n>1?' ×'+t.n:''}<small>${t.id.startsWith('mj_')?'没学过的玉简':'稀有'}</small></b><span>${fmt(t.p)}</span><span class="mkb"><button class="chip" data-mktre="${i}" ${S.gold>=t.p?'':'disabled'}>买下</button></span></div>`).join('')||'<p class="tool">这一批已经卖完了。</p>'}</div>`}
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
r.push(['平均每场',`${t.toFixed(1)} 秒（取最近 ${use.length} 场），每小时约 ${fmt(Math.round(kph))} 只`]);r.push(['灵石',`${ph(gold*kph)} / 小时`]);
(m.drops||[]).forEach(([id,p,q])=>{const v=p*dm*q*kph;cv+=v*cultVal(id);r.push([`掉落 ${itN(id)}`,`约 ${fmt(Math.round(v*10)/10)} / 小时${cultVal(id)?`（折合修为 ${fmt(Math.round(v*cultVal(id)))}）`:''}`])});
if(cv)r.push(['妖丹折合修为',`${ph(cv)} / 小时（全部拿去炼化）`]);return r}
function mpBlock(){const b=mpBudget();if(!b.ls.length)return '<p class="tool">没有装备耗灵的法术。</p>';
const r=[['灵力上限',fmt(b.mx)],['斗法中自然回灵',`+${b.rg.toFixed(1)} / 秒`],['法术耗灵（满频施放）',`-${b.sp.toFixed(1)} / 秒 · ${b.ls.map(([n,c])=>`${n} ${c}`).join('、')}`],['净变化',`${b.net>=0?'+':''}${b.net.toFixed(1)} / 秒`]];
if(b.net<0){r.push(['满灵开打',`约 ${hrs(b.first/3600)}后第一次聚气`]);r.push(['之后循环',`施法约 ${Math.round(b.act)} 秒 → 聚气约 ${Math.round(b.jq)} 秒，聚气占 ${pct(b.share)}`]);r.push(['回灵丹',S.mpFood&&has(S.mpFood)?`${itN(S.mpFood)} ×${S.bank[S.mpFood]}，大约能多撑 ${hrs(b.pill/3600)}`:'没设或没有'])}else r.push(['结论','回灵跟得上，不会断法']);
return ledTable(r)}
const ledTable=r=>`<ul class="tbs2 led">${r.map(([a,b])=>`<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul>`;
/* 账簿：页面和随时弹出的面板共用；分 总览 / 查动作 / 修为路线 / 灵力 四栏 */
const LT={tab:'sum',sk:null};
function ledReal(){const R=ledRates();if(!R)return '<p class="tool">挂机满一分钟后开始统计（只算在线时间，离线收益另算）。</p>';
const xs=Object.entries(R.xp).sort((x,y)=>y[1]-x[1]).slice(0,6),its=Object.entries(R.it).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).slice(0,8);
return `<p class="tool">最近 ${Math.round(R.min)} 分钟的实际变化折成每小时，主身、分身、傀儡、战斗都算在内。</p>`+ledTable([['灵石',`${ph(R.gold)} / 小时`],...(R.kills?[['斩妖',`${fmt(Math.round(R.kills))} 只 / 小时`]]:[]),...xs.map(([k,v])=>[`${SK[k]?SK[k].n:k}${k==='cult'?'修为':'经验'}`,`${ph(v)} / 小时`]),...its.map(([k,v])=>[itN(k),`${ph(v)} / 小时${v<0&&S.bank[k]?`（存 ${fmt(S.bank[k])}，够 ${hrs(S.bank[k]/-v)}）`:''}`])])}
function ledCur(){const a=S.act&&ALLACT[S.act.id],m=S.act&&S.act.sk==='combat'&&MONM[S.act.id];
return m?`<h4>正在斩${m.n}</h4>${ledTable(planFight(m))}`:a?`<h4>正在${actName(a)}</h4>${ledTable(planAct(a))}`:'<p class="tool">现在空闲。开始任意动作后，这里会算出它每小时的收益。</p>'}
function ledCult(){const cs=ACT.cult.filter(x=>!canDo(x,1)&&!x.blood).map(x=>{const d=dur(x),xh=xpGain(x)*3600/d;let lim=Infinity;if(x.in)for(const k in x.in)lim=Math.min(lim,(S.bank[k]||0)/(x.in[k]*3600/d));return [x,xh,lim]}).sort((p,q)=>q[1]-p[1]);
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
const body=LT.tab==='look'?ledLook():LT.tab==='cult'?ledCult():LT.tab==='mp'?`<p class="tool">按当前斗法配置估算，斗法中满频施法。</p>${mpBlock()}`:`<h4>实测收益</h4>${ledReal()}${(()=>{const T={};mk().tl.forEach(([,k,v])=>T[k]=(T[k]||0)+v);return Object.keys(T).length?`<h4>坊市交易（近一小时）</h4>`+ledTable(Object.entries(T).map(([k,v])=>[k,`${v>=0?'+':''}${fmt(v)} 灵石`])):''})()}${ledCur()}${S.act&&S.act.sk==='combat'?dpsPanel():''}`;
return `<div class="ldg"><div class="tabs ltabs">${T.map(([k,n])=>`<button class="${LT.tab===k?'on':''}" data-ltab="${k}">${n}</button>`).join('')}</div>${body}</div>`}
function vLedger(){return `<div class="sh"><span class="big">${icon('book','#e8c56a')}</span><div><h2>账簿</h2><p>算清每小时能得多少、耗多少，再决定下一步挂什么。顶栏的「账簿」按钮在任何页面都能打开它。</p></div></div><div class="fig">${ledBody()}</div>`}
/* 随时弹出账簿 */
function ledOpen(){modal(`<h3>账簿</h3><div id="ldm">${ledBody()}</div>`)}
function ledRefresh(){const e=document.getElementById('ldm');if(e&&!$('#modal').hidden){e.innerHTML=ledBody()}else if(S.view==='ledger')dirty=force=true}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ltab],[data-lsk],[data-ledger]');if(!b)return;e.preventDefault();const d=b.dataset;
if(d.ledger){ledOpen();return}if(d.ltab)LT.tab=d.ltab;if(d.lsk)LT.sk=d.lsk;ledRefresh()});
setInterval(()=>{if(document.getElementById('ldm')&&!$('#modal').hidden&&!PDOWN)ledRefresh()},2000);
function vCodex(){const c=S.meta.codex,ni=Object.keys(ITEMS).length+Object.keys(GEAR).length,hi=Object.keys(c.items).length,nm=MON.length,hm=Object.keys(c.mons).length,hf=Object.keys(c.forms).length,ng=GF.length,hg=S.gf.length,nd=DAO.length,hd=S.dao.length;
const row=(n,a,b)=>`<div class="fig"><h3>${n}</h3><p>${a} / ${b}</p>${bar(a/b*100)}</div>`;
return `<div class="sh"><span class="big">${icon('codex','#7fd0b8')}</span><div><h2>图鉴</h2><ul class="tl"><li>物品、妖兽、灵兽形态：跨轮回保留</li><li>功法与道果：按本世计</li></ul></div></div><div class="shop">${row('物品',hi,ni)}${row('妖兽',hm,nm)}${row('灵兽形态',hf,MON.length*3)}${row('功法（本世）',hg,ng)}${row('道果（本世）',hd,nd)}</div>
<h4>妖兽录 <span class="tool">· 研究圆满 ${RESMON().filter(m=>resLv(m)>=5).length}/${RESMON().length}，点妖兽看研究</span></h4><div class="mons">${MON.map(m=>`<${c.mons[m.id]&&!RESX.has(m.id)?`button data-res="${m.id}"`:'div'} class="mon">${c.mons[m.id]?sprite(m):'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="20" fill="#0003"/></svg>'}<span><b>${c.mons[m.id]?m.n:'？？？'}</b><small>${c.mons[m.id]?`${m.el} · 累计斩 ${fmt(resK(m.id)||S.kills[m.id]||0)}${RESX.has(m.id)?'':` · <span class="rs r${resLv(m)}">${RESN[resLv(m)]}</span>`}`:''}</small></span></${c.mons[m.id]&&!RESX.has(m.id)?'button':'div'}>`).join('')}</div>`}
/* 炼气、筑基突破前：成功率与准备 */
function btModal(){const nx=REALMS[S.bt+1],pill=tribPill(),hp=has(pill),hf=has('fu_hufa'),base=btChance(),tot=Math.min(1,base+(hp?.15:0)+(hf?.05:0)),r=(n,ok,v)=>`<li><span>${n}</span><span class="${ok?'tok':'tno'}">${v}</span></li>`;
const parts=[['基础','75%']];if(B.bt)parts.push(['道果与功法',`+${pct(B.bt)}`]);if(S.dun)parts.push(['生死顿悟',`+${pct(S.dun)}`]);if(S.root.length===1||isHundun())parts.push(['天灵根 / 混沌灵根','+10%']);
modal(`<h3>冲击${nx.n}</h3><ul class="tbs2">${parts.map(([a,b])=>`<li><span>${a}</span><span>${b}</span></li>`).join('')}${r(ITEMS[pill].n,hp,hp?'+15%（突破时服下）':'没有，+15%')}${r('护法符',hf,hf?'+5%（突破时用掉）':'没有，+5%')}</ul>
<p>成功率 <b style="color:${tot>=.9?'#7fd0a0':tot>=.75?'#e8c060':'#e87060'}">${pct(tot)}</b></p><p class="tool">失败会修为倒退一成、受轻伤；突破丹和护法符无论成败都会用掉。根基分决定${S.bt===0?'道基':'金丹'}品质，点修炼页的「突破预估」能看到明细。</p>`,()=>breakthrough(),'冲击','再准备一下')}
/* 各境界的推荐目标（入门引导之后） */
const ROAD=[null,
{t:'站稳筑基，准备结丹',l:[['加入一个宗门',()=>curSect(),'sect'],['开辟洞府，建一座设施',()=>Object.values(S.dong.b).some(v=>v>0),'dong'],['在落霞谷斩妖 30 只，解锁首领',()=>mapKills(MAPS[1])>=BOSSN,'combat'],['神识练到 10 级',()=>L('shen')>=10,'shen'],['修为到筑基大圆满，冲击金丹',()=>S.xp.cult>=cultCap(),'cult']]},
{t:'开秘境、炼功法，备元婴天劫',l:[['参悟一条大道雏形',()=>!!S.law,'cult'],['首次通关一座秘境',()=>Object.keys((S.dgc||{}).firsts||{}).length>0,'dg'],['在斗法配置里装上一门功法',()=>gfEquipped().length>0,'combat'],['布阵做出护法阵盘',()=>has('z_hufa'),'zhen'],['制符做出护身符',()=>Object.keys(ITEMS).some(k=>ITEMS[k].fk==='def'&&has(k)),'fu'],['炼体练到 50 级',()=>L('ti')>=50,'ti'],['修为圆满后看渡劫推演再引动天劫',()=>S.xp.cult>=cultCap(),'cult']]},
{t:'分身并行，备化神天劫',l:[['给元婴分身派一份差事',()=>S.pups.some(p=>p.kind==='yy'&&p.job),'cult'],['用傀儡术造一具傀儡',()=>S.pups.some(p=>!['dz','yy','avatar'].includes(p.kind)),'kui'],['在寒渊斩妖 30 只，解锁首领',()=>mapKills(MAPS[3])>=BOSSN,'combat'],['炼体练到 70 级',()=>L('ti')>=70,'ti'],['修为圆满后看渡劫推演再引动天劫',()=>S.xp.cult>=cultCap(),'cult']]},
{t:'参悟大道，问鼎化神',l:[['大道修到第 4 层',()=>lawPts()>=4,'cult'],['炼成身外化身',()=>S.pups.some(p=>p.kind==='avatar'),'kui'],['击败天魔尊',()=>(S.kills.tianmozun||0)>0,'combat'],['修炼到 99 级大圆满',()=>S.xp.cult>=cultCap(),'cult']]}];
/* ================= 天劫：准备页 + 渡劫过程 ================= */
const bN=k=>`<b style="color:${BOLTN[k][1]}">${BOLTN[k][0]}</b>`;
function tribTips(T){const t=[];if(!T.useZ)t.push(['布阵做一个护法阵盘（阵法先替你吸收雷力）','zhen']);if(!fuDefs().length)t.push(['制符做几张护身符（危急时祭出）','fu']);if(!S.food||!has(S.food))t.push(['斗法配置里设好疗伤丹','combat']);if(!S.mpFood||!has(S.mpFood))t.push(['斗法配置里设好回灵丹（灵力可以燃成护盾）','combat']);if(!T.usePill)t.push([`备一颗${ITEMS[tribPill()].n}（雷伤 ×0.85）`,'alch']);if(L('ti')<LVCAP[S.bt])t.push([`炼体继续往上练（减伤 ${pct(redT())}，每扛一道雷回 ${pct(Math.min(.08,L('ti')/1000))} 气血）`,'ti']);if(!S.eq.armor)t.push(['穿一件法衣','gear']);if(!S.eq.weapon)t.push(['装上飞剑（每道雷先斩去一部分雷力）','gear']);if(!T.war)t.push(['派一具战傀出战（雷伤 ×0.8）','kui']);if(T.hasDx&&L('shen')<LVCAP[S.bt])t.push([`神识练高（心魔减免 ${pct(shenRed())}，道心 ${fmt(T.dxMax)}）`,'shen']);if(xinMul()>1.001)t.push([`心魔劫 +${pct(xinMul()-1)}（恶业 ${Math.max(0,-(S.karma||0))}${shaSt()>=4?'、煞气冲霄':''}）：多行善事、或先把煞气化到八成以下`,'cult']);return t}
/* 煞气面板：五阶效果、化煞方式、自动管理 */
function shaModal(){const M=S.shaM=S.shaM||{mode:'off',hi:90,lo:30},st=shaSt(),cv=shaConv(),sel=(k,vs)=>`<select data-sham="${k}">${vs.map(v=>`<option value="${v}" ${M[k]===v?'selected':''}>${v}%</option>`).join('')}</select>`;
modal(`<h3>煞气 ${fmt(Math.round(S.sha))} / ${fmt(shaMax())}</h3><div class="shabar"><i style="width:${shaR()*100}%"></i>${[20,40,60,80].map(x=>`<b style="left:${x}%"></b>`).join('')}</div>
<ul class="chk">${SHAST.map((x,i)=>`<li class="${i===st?'ok':''}"><i>${i===st?'●':''}</i>${i*20}%～${i===4?100:i*20+19}% · <b>${x.n}</b>：${x.d}</li>`).join('')}</ul>
<p class="tool">斩妖每只 +0.5%，首领 +5%；静坐每次 -1%。上限随境界增长${S.demon?'，魔修多五成':''}。闭关修炼前先把煞气化到两成以下，能多得 5% 修为。心魔劫看的是恶业，不是煞气；只有煞气冲霄时心魔才会加强。</p>
<h4>化去煞气</h4><p>${cv?`「${ALLACT[cv].n}」：每次耗上限的 5%，一满条折合本境界 ${S.demon?'4':'2.5'}% 修为${S.demon?'':'，另得神识经验'}。${S.demon?'渡劫时还能耗 20% 凝一层血盾。':''}`:'筑基后可修「清心化煞」，把杀伐之气化为修为与神识。'}</p>
${cv?`<h4>自动管理</h4><div class="potp"><label><input type="checkbox" data-sham="mode" ${M.mode==='auto'?'checked':''}> 斗法时自动处理</label><div>煞气到 ${sel('hi',[60,70,80,90,100])} 就去${ALLACT[cv].n}，降到 ${sel('lo',[0,10,20,30,40,50])} 再回去斩妖</div><p class="tool">离线时同样执行；闯秘境时不打断。</p></div>`:''}`)}
function tribModal(){const e=tribEst();if(!e){breakthrough();return}const TB=TRIB[S.bt],a=e.a,T0=tribNew(true),hpP=T=>Math.max(0,Math.round(tribLeft(T)*100));
const verdict=!e.b.ok?['凶多吉少','#e87060']:!a.ok?['九死一生','#e87060']:!e.w.ok?['有惊有险','#e8c060']:[tribRate(a),'#7fd0a0'];
const fu=fuDefs(),row=(n,ok,v)=>`<li><span>${n}</span><span class="${ok?'tok':'tno'}">${ok?'✓':'—'} ${v}</span></li>`;
modal(`<h3>${TB.n}</h3><p class="tool">劫云初聚，${TB.b.length} 道天雷将依次落下，每道之间蓄势 ${TBREST} 秒。</p>
<ul class="tbp">${T0.pow.map(([p,k],i)=>{const b=a.bolts[i];return `<li><span>第 ${i+1} 道 ${bN(k)}</span><span>威力 ${fmt(p)}</span><span>${!b?'—':bF(k,'x')?`道心 -${fmt(b.dxd)}`:b.hp?`气血 -${fmt(b.hp)}`:'<b class="tok">完美抵御</b>'}</span><small>${BOLTN[k][3]}${rootAff(k)?` · 灵根亲和 -15%`:''}</small></li>`}).join('')}</ul>
<p class="tool">${S.jw?`劫后感悟 ${S.jw} 层，天雷 -${S.jw*5}%。`:''}${xinMul()>1.001?`心魔劫 +${pct(xinMul()-1)}。`:''}${S.demon?'魔修渡元婴劫也有心魔劫。':''}</p>
<h4>你的状态</h4><ul class="tbs2">${row('气血',1,fmt(T0.hpMax))}${row('灵力',1,fmt(T0.mpMax)+'（燃灵成盾，1 点灵力挡 1 点雷伤）')}${row('雷伤减免',1,'剩 '+pct(tribMul(T0))+'（最低剩 25%）')}${row('法衣防御',aDef()>0,fmt(Math.round(aDef()*2)))}${row('飞剑斩雷',!!S.eq.weapon,S.eq.weapon?`每道最多斩 ${fmt(Math.round(wAtk()*3))}（不超过雷力的 20%）`:'没装飞剑')}${row('淬体回复',L('ti')>0,`每扛一道 +${pct(Math.min(.08,L('ti')/1000))} 气血`)}${T0.hasDx?row('道心',1,`${fmt(T0.dxMax)}（神识减免 ${pct(shenRed())}）`):''}${S.demon?row('血盾',S.sha>=shaMax()*.2,`煞气 ${Math.round(shaR()*100)}%，每 20% 凝 ${fmt(Math.round(T0.hpMax*.15))} 护盾`):''}</ul>
<h4>渡劫准备</h4><ul class="tbs2">${row('护法阵盘',T0.useZ,T0.useZ?`阵法耐久 ${fmt(T0.zd)}`:'没有')}${row('护身符',fu.length,fu.length?fu.map(k=>ITEMS[k].n+'×'+S.bank[k]).join('、'):'没有')}${row('疗伤丹',S.food&&has(S.food),S.food&&has(S.food)?ITEMS[S.food].n+'×'+S.bank[S.food]:'没设或没有')}${row('回灵丹',S.mpFood&&has(S.mpFood),S.mpFood&&has(S.mpFood)?ITEMS[S.mpFood].n+'×'+S.bank[S.mpFood]:'没设或没有')}${row(ITEMS[tribPill()].n,T0.usePill,T0.usePill?'雷伤 ×0.85':'没有')}${row('战傀护法',T0.war,T0.war?'雷伤 ×0.8':'没有')}${row('渡劫功法',(B.trib||0)>0,(B.trib||0)>0?'雷伤 -'+pct(Math.min(.5,B.trib)):'没有')}</ul>
<h4>天机推演</h4><p>综合评价 <b style="color:${verdict[1]}">${verdict[0]}</b>　预计剩余${T0.hasDx?'余力（气血与道心取低）':'气血'} ${hpP(e.w)}%～${hpP(e.b)}%</p>
${(()=>{const t=tribTips(T0);return t.length?`<ul class="tl">${t.map(([x])=>`<li>${x}</li>`).join('')}</ul>`:''})()}
<p class="tool">推演按「自动应劫」计算。阵盘、破境丹在引动时各耗一个；丹药和护身符用多少耗多少。</p>`,()=>tribStart(),'引动天劫','继续准备')}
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
else if(e.k==='blood')tbText(q,320,48,`血盾 +${fmt(e.v)}`,'#e05050');else if(e.k==='heal')tbText(q,290,140,`+${fmt(Math.round(e.v))} 气血`,'#7fd0a0');else if(e.k==='mp')tbText(q,350,140,`+${fmt(e.v)} 灵力`,'#6fb8ff');
else if(e.k==='burn')tbText(q,320,56,`燃灵 · 护盾 +${fmt(e.v)}`,'#e8c56a');else if(e.k==='fu')tbText(q,320,40,`祭出${e.n} +${fmt(e.v)}`,'#ffd36a')}}
/* 渡劫过程面板 */
let tribDom=null,tribSeen=-1;
function tribBar(n,v,mx,c){const p=mx>0?Math.max(0,Math.min(100,v/mx*100)):0;return `<div class="tbb"><span>${n}</span><div><i style="width:${p}%;background:${c}"></i></div><em>${fmt(Math.max(0,Math.round(v)))}${mx?' / '+fmt(Math.round(mx)):''}</em></div>`}
function boltLine(b){if(bF(b.k,'x'))return `<li>第 ${b.i+1} 道 ${bN(b.k)} 威力 ${fmt(b.P)}：神识 -${fmt(b.r)}${b.m?` · 灵盾 -${fmt(b.m)}`:''} → <b style="color:#d090ff">道心 -${fmt(b.dxd)}</b></li>`;
const ps=[['飞剑',b.j],['灵根',b.g],['阵法',b.z],['减免',b.r],['法衣',b.d],[b.bl?'血盾/灵盾':'灵盾',b.m],['护符',b.f]].filter(x=>x[1]>0).map(([n,v])=>`${n} -${fmt(v)}`).join(' · ');
return `<li>第 ${b.i+1} 道 ${bN(b.k)} 威力 ${fmt(b.P)}：${ps||'无遮挡'} → ${b.hp?`<b class="tno">气血 -${fmt(b.hp)}</b>`:'<b class="tok">完美抵御！</b>'}${b.mpd?`，灵力 -${fmt(b.mpd)}`:''}${b.dxd?`，道心 -${fmt(b.dxd)}`:''}${b.ct?`，淬体 +${fmt(b.ct)}`:''}${bF(b.k,'s')?'，封疗':''}${bF(b.k,'b')?'，灼烧':''}</li>`}
function tribResult(T){const t=T.tot,nx=REALMS[T.bt+1];if(T.ok)return `<div class="tbres ok"><h3>${T.rate}</h3><p>你扛过了${TRIB[T.bt].n}${T.hasDx?'，道心未破':''}。</p><ul class="tbs2"><li><span>天雷总威力</span><span>${fmt(t.p)}</span></li>${t.j?`<li><span>飞剑斩雷</span><span>${fmt(t.j)}</span></li>`:''}${t.g?`<li><span>灵根亲和</span><span>${fmt(t.g)}</span></li>`:''}<li><span>护法阵吸收</span><span>${fmt(t.z)}</span></li><li><span>减免</span><span>${fmt(t.r)}</span></li><li><span>法衣抵消</span><span>${fmt(t.d)}</span></li><li><span>灵力护盾</span><span>${fmt(t.m)}</span></li><li><span>护身符</span><span>${fmt(t.f)}</span></li><li><span>实际损失气血</span><span>${fmt(t.hp)}</span></li>${T.cuiti?`<li><span>淬体回复</span><span>${fmt(T.cuiti)}</span></li>`:''}${T.hasDx?`<li><span>道心</span><span>${fmt(Math.round(T.dx))} / ${fmt(T.dxMax)}</span></li>`:''}</ul><p class="tool">服丹 ${T.food} 颗、回灵 ${T.mpf} 颗、祭符 ${T.fuUsed.length} 张${T.blood?`、凝血盾 ${T.blood} 层`:''}。${T.tx?`雷霆淬体：炼体 +${fmt(T.tx)} 经验。`:''}</p><div class="acts"><button class="btn gold" data-tb="close">踏入${nx.n}</button></div></div>`;
const tips=tribTips(T);return `<div class="tbres no"><h3>渡劫失败</h3><p>${T.xmFail?`第 ${T.i} 道过后道心破碎，心魔吞噬了你的神识。`:T.burnDie?`第 ${T.i} 道火雷的余焰把你烧倒了。`:`你倒在了第 ${T.i} 道天雷之下，这一道还差约 ${fmt(Math.max(1,-Math.round(T.hp)))} 点气血${T.i<T.pow.length?`，后面还有 ${T.pow.length-T.i} 道`:''}。`}</p><ul class="tbs2"><li><span>护法阵吸收</span><span>${fmt(t.z)}</span></li><li><span>减免</span><span>${fmt(t.r)}</span></li><li><span>灵力护盾</span><span>${fmt(t.m)}</span></li><li><span>护身符</span><span>${fmt(t.f)}</span></li><li><span>丹药回复</span><span>${fmt(Math.round(T.heal))}</span></li><li><span>承受伤害</span><span>${fmt(t.hp)}</span></li></ul><p>修为保住了，只是身受重伤。劫后感悟 ${S.jw} 层：下次天雷 -${S.jw*5}%（最多 4 层，成功后清空）。</p>${tips.length?`<p>还能准备：</p><ul class="tl">${tips.map(([x,g])=>`<li>${x} <a href="#" data-tb="go:${g}">前往</a></li>`).join('')}</ul>`:''}<div class="acts"><button class="btn" data-tb="close">回去准备</button></div></div>`}
function tribDraw(){const T=TRB;if(!T){if(tribDom){tribDom.remove();tribDom=null;tribSeen=-1}return}
if(!tribDom){tribDom=document.createElement('div');tribDom.id='tribo';tribDom.innerHTML=`<div class="tbx"><h3>${TRIB[T.bt].n}</h3><div class="tbsc">${tribScene(T)}</div><div class="tbst"></div><div class="tbbt"><button class="btn" data-tb="eat">服丹</button><button class="btn" data-tb="burn">燃灵成盾</button><button class="btn" data-tb="fu">激发符箓</button>${S.demon?'<button class="btn" data-tb="blood">血盾</button>':''}<button class="btn" data-tb="ff">直接结算</button><label class="tbau"><input type="checkbox" data-tb="auto" checked> 自动应劫</label></div><div class="tbend"></div><ul class="tblog"></ul></div>`;document.body.appendChild(tribDom)}
const q=s=>tribDom?tribDom.querySelector(s):null;
tribAnim(T,q);
if(!T.done){const nx=T.pow[T.i],sh=T.msh+T.fsh;q('.tbst').innerHTML=`<div class="tbn">第 ${T.i+1} / ${T.pow.length} 道 · ${bN(nx[1])} · 威力约 ${fmt(nx[0])}</div>${tribBar('雷势',T.t,TBREST,BOLTN[nx[1]][1])}${tribBar('气血',T.hp,T.hpMax,'#e06060')}${tribBar('灵力',T.mp,T.mpMax,'#5aa0e8')}${tribBar('护盾',sh,0,'#e8c56a')}${T.zMax?tribBar('阵法',T.zd,T.zMax,'#7fd0a0'):''}${T.hasDx?tribBar('道心',T.dx,T.dxMax,'#c070ff'):''}${T.seal>0?'<span class="tbtag">封疗中</span>':''}${T.burn>0?'<span class="tbtag" style="color:#ff7a4a">灼烧中</span>':''}<p class="tool">疗伤丹 ×${T.fd} · 回灵丹 ×${T.mf} · 护身符 ×${Object.values(T.fu).reduce((a,b)=>a+b,0)}${S.demon?` · 煞气 ${Math.round(T.sha/shaMax()*100)}%`:''}</p>`}
else{q('.tbst').innerHTML='';q('.tbbt').hidden=true;if(!q('.tbres'))q('.tbend').innerHTML=tribResult(T)}
if(tribSeen!==T.bolts.length){tribSeen=T.bolts.length;q('.tblog').innerHTML=T.bolts.map(boltLine).join('')}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tb]');if(!b||!TRB)return;const k=b.dataset.tb,T=TRB;if(k==='auto')return;e.preventDefault();
if(k==='eat'){if(T.cdF<=0)tribEat(T)}else if(k==='burn')tribBurn(T,T.mpMax*.3);else if(k==='fu')tribFu(T);else if(k==='blood')tribBlood(T);else if(k==='ff'){let g=0;while(!T.done&&g++<9999)tribStep(T,.25);tribEnd()}
else if(k==='close')tribClose();else if(k.startsWith('go:')){tribClose();S.view=k.slice(3);force=dirty=true}tribDraw()});
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.tb==='auto'&&TRB)TRB.auto=t.checked});
function vOpt(){return `${TESTMODE?`<div class="fig"><h3>测试模式</h3><p>正在测试模式中。测试存档和正式存档分开。</p><div class="acts"><button class="btn pri" data-x="tquit">退出测试模式</button></div></div>`:''}<div class="sh"><button class="big yjk" data-yj="1" aria-label="玉简">${icon('slip','#7fd0b8')}</button><div><h2>玉简</h2><p>进度每 5 秒自动保存在这个浏览器里。换设备时，复制存档码过去导入即可。</p></div></div><div class="ctrl"><span><b>减少动画</b> 关掉飘字、粒子、闪光和天气，场景只保留基本动作。</span><button class="btn ${S.meta.rm?'pri':''}" data-rmt="1">${S.meta.rm?'已开启':'开启'}</button></div><div class="ctrl"><span><b>修为圆满后</b> 妖丹、妖元丹这类耗材的修炼动作默认停下，免得白白吃光。开启后会继续炼化，只涨熟练度。</span><button class="btn ${S.meta.capGo?'pri':''}" data-capgo="1">${S.meta.capGo?'继续炼化':'自动停下'}</button></div><div class="ctrl"><span><b>场景</b> 点场景右上角的 ▴ 可以收起；往下滚动时场景会自动缩小。</span><button class="btn" data-stc="1">${S.meta.stc?'展开场景':'收起场景'}</button></div><div class="fig"><h3>版本 v${VERSION} <span class="tool">${VDATE}</span></h3><ul class="tl chl">${CHANGELOG.map(([v,d,xs])=>`<li><b>v${v}</b><small>${d}</small><ul class="tl">${xs.map(x=>`<li>${x}</li>`).join('')}</ul></li>`).join('')}</ul></div>
<div class="fig"><h3>导出</h3><textarea id="exp" readonly></textarea><div><button class="btn pri" data-x="copy">复制存档码</button></div></div>
<div class="fig"><h3>导入</h3><textarea id="imp" placeholder="粘贴存档码"></textarea><div class="acts"><button class="btn pri" data-x="load">读取存档</button><button class="btn" data-x="reset">彻底重来（连轮回也清空）</button></div></div>`}

/* ---------- 测试模式：独立存档，随意改数值 ---------- */
let YJ=[];const TPW='f6dfc7618739e57d26131b7dd925cfdf96d82fcc5268342dd639fab1530a02c6';
function setMode(test){try{save();if(test)localStorage.setItem('wendao-mode','test');else localStorage.removeItem('wendao-mode')}catch(e){}NOSAVE=true;location.reload()}
/* 测试面板输入值：页面刷新也保留 */
const TV={};document.addEventListener('input',e=>{const t=e.target;if(t&&['tlv','tsk','tlv1'].includes(t.id))TV[t.id]=t.value},true);document.addEventListener('change',e=>{const t=e.target;if(t&&['tlv','tsk','tlv1'].includes(t.id))TV[t.id]=t.value},true);
function vTest(){const sk=Object.keys(SK),mons=MON.filter(m=>!['sect_rival','zongzhu','xuehe'].includes(m.id));
const b=(t,l,cls='')=>`<button class="btn ${cls}" data-t="${t}">${l}</button>`;
return `<div class="sh"><span class="big">${icon('gear','#f2b632')}</span><div><h2>测试模式</h2><p>这里的存档和正式存档分开，怎么改都不影响正式进度。退出后回到正式存档。</p></div></div>
<div class="fig"><h3>灵根与体质</h3><p>当前：${rootHtml()} ${rootName()}</p><div class="acts"><button class="btn pri" data-retest="root">重测灵根</button><button class="btn pri" data-retest="body">重验体质</button></div><p class="tool">测试模式下重测次数不限，随时可测。</p></div>
<div class="shop">
<div class="fig"><h3>时间</h3><p>当前速度 ×${TSPD}</p><div class="acts">${[1,10,50,100].map(n=>b('spd:'+n,'×'+n,TSPD===n?'pri':'')).join('')}</div><div class="acts">${b('off:3600','模拟离线 1 小时')}${b('off:28800','模拟离线 8 小时')}</div></div>
<div class="fig"><h3>资源</h3><div class="acts">${b('gold:10000','灵石 +1 万')}${b('gold:1000000','灵石 +100 万')}${b('mats','所有材料 +100')}${b('books','全部法术玉简')}${b('full','满血满灵')}${b('contrib','宗门贡献 +1 万')}</div></div>
<div class="fig"><h3>等级</h3><label>所有技能设为 <input id="tlv" type="number" min="1" max="99" value="${TV.tlv||50}" style="width:60px"></label> ${b('lvall','设定')}
<div style="margin-top:6px"><label>单项 <select id="tsk">${sk.map(k=>`<option value="${k}" ${TV.tsk===k?'selected':''}>${SK[k].n}</option>`).join('')}</select></label> <label>等级 <input id="tlv1" type="number" min="1" max="99" value="${TV.tlv1||30}" style="width:60px"></label> ${b('lvone','设定')}</div></div>
<div class="fig"><h3>境界</h3><div class="acts">${REALMS.map((r,i)=>b('bt:'+i,r.n,S.bt===i?'pri':'')).join('')}</div><p class="tool">修为直接拉到该境界大圆满，可以马上试突破。</p>${b('trib','播放渡劫动画')}</div>
<div class="fig"><h3>法术与功法</h3><div class="acts">${b('allspl','学会全部法术')}${b('allgf','学会全部功法')}${b('maxly','全部熟练九层')}</div></div>
<div class="fig"><h3>伙伴</h3><label>加灵兽 <select id="tmon">${mons.map(m=>`<option value="${m.id}">${m.n}</option>`).join('')}</select></label> ${b('beast','收服')}</div>
<div class="fig"><h3>天地</h3><div class="acts">${b('bosses','击败全部首领（开放秘境）')}${b('rank:4','宗门长老')}${b('leader','成为宗主')}${b('demon','入魔')}${b('sha:100','煞气 100')}${b('sha:0','煞气清零')}</div></div>
<div class="fig"><h3>存档</h3><div class="acts">${b('wipe','清空测试存档')}${b('exit','退出测试模式','pri')}</div></div>
</div>`}
function testAct(t){const [k,v]=t.split(':');
if(k==='spd')TSPD=+v;
else if(k==='off')offline(+v,true);
else if(k==='gold')S.gold+=+v;
else if(k==='mats')Object.keys(ITEMS).forEach(i=>{if(!i.startsWith('mj_'))add(i,100)});
else if(k==='books')SPL.filter(x=>x.src==='book').forEach(x=>{if(!S.spl.includes(x.id))add('mj_'+x.id,1)});
else if(k==='full'){S.hp=maxHp();S.mp=maxMp()}
else if(k==='contrib')addContrib(10000);
else if(k==='lvall'){const n=clamp(+$('#tlv').value||1,1,99);for(const s in SK)if(s!=='cult')S.xp[s]=XPT[n-1]||0;checkSpells()}
else if(k==='lvone'){const s=$('#tsk').value,n=clamp(+$('#tlv1').value||1,1,99);S.xp[s]=XPT[n-1]||0;checkSpells();log(`测试：${SK[s].n}设为 ${n} 级`,'')}
else if(k==='bt'){S.bt=+v;recalc();S.xp.cult=cultCap();checkSpells()}
else if(k==='trib')FX.push({k:'trib',ok:true,xm:S.demon});
else if(k==='allspl')SPL.forEach(x=>{if(!S.spl.includes(x.id)){S.spl.push(x.id)}});
else if(k==='allgf')GF.forEach(g=>{if(!S.gf.includes(g.id))S.gf.push(g.id)});
else if(k==='maxly'){S.spl.forEach(id=>S.shm[id]=MOVEXP[9]);S.gf.forEach(id=>S.gfm[id]=LAYERXP[9])}
else if(k==='beast'){addBeast($('#tmon').value)}
else if(k==='bosses')MON.forEach(m=>{if(m.boss&&!['sect_rival','zongzhu'].includes(m.id))S.kills[m.id]=Math.max(1,S.kills[m.id]||0)});
else if(k==='rank'){if(!inSect())S.sect.id=S.demon?'xh':'ql';S.sect.rank=+v}
else if(k==='leader'){if(!inSect())S.sect.id=S.demon?'xh':'ql';S.sect.rank=4;becomeLeader('jiren')}
else if(k==='demon'){if(!S.demon)becomeDemon()}
else if(k==='sha')S.sha=+v;
else if(k==='wipe'){modal('<h3>清空测试存档？</h3><p>只清空测试存档，正式存档不受影响。</p>',()=>{try{localStorage.removeItem(KEY)}catch(e){}NOSAVE=true;location.reload()});return}
else if(k==='exit'){setMode(false);return}
recalc();force=dirty=true;save();log('测试：已执行','')}
const enc=()=>btoa(unescape(encodeURIComponent(JSON.stringify(S))));
const VIEWS={ach:vAch,zs:vZs,test:vTest,combat:vCombat,dg:vDg,sect:vSect,dong:vDong,gf:vGf,dao:vDao,life:vLife,bank:vBank,gear:vGear,shop:vShop,codex:vCodex,opt:vOpt,ledger:vLedger};

/* ---------- 渲染 ---------- */
/* ---------- 新手引导 ---------- */
const GA=id=>S.st.acts[id]||0;
const GUIDE=[
['cult','踏上仙途','在「修炼」里开始「静坐吐纳」。挂着它，修为会自己慢慢涨。',()=>[GA('x1'),10],'次'],
['herb','寻凝露草','去「寻灵草」以灵识寻得凝露草。一炉回春丹要 2 株。',()=>[GA('h1'),6],'株'],
['wood','取青竹','「取灵木」御剑取青竹。一炉回春丹要 1 根，后面炼赤铜锭、打青锋剑也都要用竹子，多备些（三样加起来至少 10 根）。',()=>[GA('w1'),12],'根'],
['alch','炼回春丹','「炼丹」用 2 株凝露草 + 1 根青竹炼一颗回春丹（炸炉不算数，原料不够就回去再采）。历练时气血低了会自动服用。',()=>[(S.st.ok||{}).a1||0,3],'颗'],
['combat','第一次历练','打开「历练」，点青岚山，挑一只山魈开打。',()=>[S.meta.st.kills,1],'只'],
['combat','斩妖十只','继续斩妖，收集一阶妖丹、妖骨、妖兽肉。\n五行克制：金克木、木克土、土克水、水克火、火克金。用克制妖兽的五行出手，伤害 +30%、法术更容易命中；被它克制则伤害 -20%。怪物卡片上的「弱点」就是克它的五行。\n下面的「斗法配置」可以换招式、装备和丹药。',()=>[S.meta.st.kills,10],'只'],
['cult','修炼到 5 级','回到「修炼」静坐吐纳到 5 级（斩妖本身不涨修为）。刚才打到的一阶妖丹，5 级后就能炼化。',()=>[L('cult'),5],'级'],
['cult','炼化妖丹','「炼化一阶妖丹」比静坐快得多，每次消耗 1 颗一阶妖丹。',()=>[GA('x2'),3],'次'],
['mine','掘赤铜','「掘灵矿」以开山印掘赤铜矿。炼一块赤铜锭要 2 块矿。',()=>[GA('m1'),10],'块'],
['forge','炼器到 3 级','「炼器」用赤铜矿 + 青竹炼赤铜锭，练到 3 级才能打法宝。',()=>[L('forge'),3],'级'],
['forge','打一把青锋剑','用 2 块赤铜锭 + 2 根青竹打造青锋剑。',()=>[S.gear.length,1],'件'],
['combat','穿上法宝','去「法宝囊」或历练页「斗法配置 → 装备」，点人形上的「飞剑」格子，选青锋剑穿上。以后掉落或炼出的法宝都在这里换。',()=>[SLOTS.some(sl=>S.eq[sl])?1:0,1],'件'],
['ti','打熬肉身','「炼体」提高气血和减伤，以后渡劫全靠它。',()=>[L('ti'),5],'级'],
['zs','招式熟练','招式在战斗中用得越多越熟练，九层圆满会进阶。去「招式」页看看。',()=>[S.view==='zs'||Object.values(S.shm).some(x=>x>=MOVEXP[1])?1:0,1],''],
['cult','排个挂机队列','修炼页给「炼化一阶妖丹」点右上角的 ⏱，设「做 N 次」或「用到剩 0 个」加进队列，再给「静坐吐纳」也加一项。队列跑完一项自动接下一项，关掉网页也照样离线修行。',()=>[Math.min(2,S.queue.length+(S.goal?1:0)),2],'项']];
function gOn(){const g=S.meta.guide;return !!(g&&!g.off&&g.i<GUIDE.length&&S.bt<1&&!TESTMODE)}
function gAllow(k){if(!gOn()||['opt','bank','gear','shop','ach','codex','ledger'].includes(k))return true;return GUIDE.slice(0,S.meta.guide.i+1).some(st=>st[0]===k)}
const gDone=st=>{const [c,n]=st[3]();return c>=n};
const GATEDESC={shen:'神识：识海修炼，提高神识上限，驱使战傀、战阵、本命法宝。',farm:'灵田：种下灵种，定时收获灵草。',fu:'制符：画符箓，战斗与渡劫都用得上。',yushou:'御兽：收服与培养灵兽，陪你出战或干活。',sect:'宗门：六大宗门任选其一，接任务、换宝物、一路做到宗主。',dong:'洞府：开辟自己的洞府，建静室、丹房、灵泉。',zhen:'布阵：炼制阵盘，生活阵加经验，战阵助斗法。',dg:'秘境：一层层闯关，尽头有首领和宝箱。',dao:'道果：满足条件凝结道果，装配后永久加成。',kui:'傀儡术：炼制傀儡替你干活或出战。'};
/* 只显示本境界能解锁的系统 */
const navVis=k=>gateOk(k)&&!(SK[k]&&SK[k].req&&S.bt<SK[k].req);
const NEXTN=()=>S.bt<4?REALMS[S.bt+1].n:'';
const SLOTHINT={food:'<p class="tool">去「炼丹」炼回春丹。<a href="#" data-go="alch">前往炼丹</a></p>',mpFood:'<p class="tool">炼丹 3 级可炼「回灵散」（凝露草 ×3）。<a href="#" data-go="alch">前往炼丹</a></p>',fuA:'<p class="tool">攻击符来自「制符」，筑基后开放。</p>',fuD:'<p class="tool">护身符来自「制符」，筑基后开放。</p>',sp:'<p class="tool">法术和武技要先学会：秘籍可在坊市、宗门宝库、首领掉落中获得，学过的都在「招式」页。<a href="#" data-go="zs">前往招式</a></p>'};
function lockedView(k){return `<div class="rlm cmp"><div class="row"><h3>${(SK[k]&&SK[k].n)||({sect:'宗门',dong:'洞府',dg:'秘境',dao:'道果'}[k])} · 尚未解锁</h3></div><p>${GATEDESC[k]||''}</p><p>踏入 <b>${REALMS[GATE[k]].n}</b> 境界后开放。</p></div>`}
function guideStep(){const g=S.meta.guide;if(!g||g.off)return null;if(S.bt>=1&&g.i<GUIDE.length)g.i=GUIDE.length;while(g.i<GUIDE.length&&(gDone(GUIDE[g.i])||(g.i===GUIDE.length-1&&S.bt>=1))){g.i++;if(g.i<GUIDE.length){const nx=GUIDE[g.i];log(gDone(nx)?`引导：「${nx[1]}」已自动完成——${nx[2].split('\n')[0]}`:`引导完成，下一步：${nx[1]}`,'good')}}return g}
function guideBar(){const g=guideStep();if(!g)return '';
if(g.i>=GUIDE.length&&S.bt<1){const c=S.xp.cult,cap=cultCap();return g.done?'':`<div class="gdb fin"><div class="gdt"><span class="gdn">入门完成</span><b>下一个目标：冲击筑基</b><span class="gdc">修炼 ${L('cult')} / 20 级</span></div><div class="gdbar"><span style="width:${Math.min(100,c/cap*100)}%"></span></div><p>修炼到 20 级大圆满后，修炼页会出现「突破」。这一段要几十分钟，可以挂机或关掉网页离线修行。\n提速：炼化妖丹 ＞ 服丹 ＞ 静坐，多去青岚山斩妖攒妖丹；炼丹、炼器、炼体也别落下，它们决定根基分和突破成功率。\n现在所有功能都开放了，可以随意探索。</p><div class="gda"><button class="chip" data-gdone="1">收起</button></div></div>`}
if(g.i>=GUIDE.length){const R=ROAD[S.bt];if(!R||S.meta.roadHide===S.bt)return '';const it=R.l.map(([t,f,pg])=>[t,!!f(),pg]),dn=it.filter(x=>x[1]).length;
return `<div class="gdb fin"><div class="gdt"><span class="gdn">${REALMS[S.bt].n}道途</span><b>${R.t}</b><span class="gdc">${dn} / ${it.length}</span></div><div class="gdbar"><span style="width:${dn/it.length*100}%"></span></div><ul class="road">${it.map(([t,ok,pg])=>`<li class="${ok?'ok':''}">${ok?'✓':'○'} ${t}${!ok&&pg&&S.view!==pg?` <button class="chip" data-go="${pg}">前往</button>`:''}</li>`).join('')}</ul><div class="gda"><button class="chip" data-roadhide="1">收起</button></div></div>`}
const [pg,t,d,f,u]=GUIDE[g.i],[c,n]=f();return `<div class="gdb"><div class="gdt"><span class="gdn">引导 ${g.i+1}/${GUIDE.length}</span><b>${t}</b>${u?`<span class="gdc">${Math.min(c,n)} / ${n} ${u}</span>`:''}</div>${u?`<div class="gdbar"><span style="width:${Math.min(100,c/n*100)}%"></span></div>`:''}<p>${d}</p>${gOn()?'<p class="gdl">入门期间跟着引导走，其余功能完成这一步后陆续开放。</p>':''}<div class="gda">${S.view!==pg?`<button class="chip on" data-go="${pg}">前往 ›</button>`:''}${TESTMODE?'<button class="chip" data-gskip="1">关闭引导</button>':''}</div></div>`}
function render(){if(document.body.dataset.realm!==String(Math.min(S.bt,4)))document.body.dataset.realm=Math.min(S.bt,4);
guideStep();if(!gAllow(S.view))S.view=GUIDE[S.meta.guide.i][0];if(!['opt','bank','gear','shop','ach','codex','gf','zs','life','combat','test'].includes(S.view)&&!navVis(S.view))S.view='cult';
const v=S.view;
{const q=$('#qyb');if(q)q.hidden=true}/* 手机上的「最近去过」快捷栏 */{const rc=S.meta.rc=(S.meta.rc||[]).filter(x=>x!==v&&x!=='test');rc.unshift(v);rc.length=Math.min(rc.length,7);const nm=k=>SK[k]?SK[k].n:((NAV.find(x=>x[0]===k)||[])[1]||k),el=$('#rcnt');if(el)el.innerHTML=rc.length>1?'<em>最近</em>'+rc.map(k=>`<button class="${k===v?'on':''}" data-go="${k}">${sysIcon(k)}${nm(k)}</button>`).join(''):''}
if(S.dead){$('#view').innerHTML=vRebirth();$('#stage').hidden=true}
else{$('#stage').hidden=false;if(v!=='opt'||force){$('#view').innerHTML=evCard()+marchCard()+(v==='opt'?'':guideBar())+(!gateOk(v)?lockedView(v):(VIEWS[v]||(()=>vSkill(v)))());if(v==='opt')$('#exp').value=enc()}}
$('#navList').innerHTML=NAV.filter((e,i,A)=>{if(e[0]==='#'){let j=i+1;while(j<A.length&&A[j][0]!=='#'){if(navVis(A[j][0]))return true;j++}return false}return navVis(e[0])}).map(([k,n,ic])=>{if(k==='#')return `<h5>${n}</h5>`;
const run=S.act&&(S.act.sk===k||(k==='dg'&&S.dgRun)),lock=(SK[k]&&SK[k].req&&S.bt<SK[k].req)||!gateOk(k);
const lab=n||SK[k].n,lv=!gateOk(k)?`<i class="lc">${REALMS[GATE[k]].n}</i>`:SK[k]?`${L(k)}<i class="lc">/${lvCap(k)}</i>`:k==='combat'?power():k==='sect'&&inSect()?RANKS[S.sect.rank].n.slice(0,2):'';
const gd=gOn()&&GUIDE[S.meta.guide.i][0]===k&&S.view!==k,gl=!gAllow(k);
return `<button data-go="${k}" class="${S.view===k?'on':''} ${run?'run':''} ${lock||gl?'lk':''} ${gd?'gd':''}"${gl?' data-glk="1"':''}>${ic?icon(ic,'#7fd0b8'):icon(SK[k].ic,SK[k].c)}<span>${lab}</span><small>${lv}${run?' ●':''}</small></button>`}).join('');
{const k=S.view,ent=NAV.find(x=>x[0]===k),nm=ent?(ent[1]||SK[k]?.n||''):'',ic=ent&&ent[2]?icon(ent[2],'#7fd0b8'):SK[k]?icon(SK[k].ic,SK[k].c):'';$('#abTitle').innerHTML=`${ic}<span>${nm}</span>${SK[k]?`<small>${L(k)}/${lvCap(k)}</small>`:''}`;placeStat()}
$('#log').innerHTML=LOG.slice(0,10).map(l=>`<li class="${l.cls}">${l.m}</li>`).join('')||'<li>入门：先静坐吐纳；采凝露草、砍青竹炼回春丹；挖赤铜炼铜锭，打一柄青锋剑去青岚山。修为圆满即可突破，备好筑基丹、护法符能提高成功率。</li>';
$('#realm').innerHTML=`${TESTMODE?'<b style="color:#f2b632">测试</b> · ':''}${S.meta.title?`「${S.meta.title}」`:''}<b>${realmName()}</b>`;
$('#age').innerHTML=`第 <b>${S.meta.lives}</b> 世`;
$('#sha').hidden=S.sha<1;$('#sha').innerHTML=`煞 <b>${Math.round(shaR()*100)}%</b>`;
const n=$('#now');if(!S.act)n.textContent='静候中';else if(S.act.sk==='combat')n.textContent=S.dgRun?`秘境：${DGS.find(d=>d.id===S.dgRun.id).n}`:`历练：${MONM[S.act.id].n}`;else{const a=ALLACT[S.act.id];n.innerHTML=`${actName(a)} ${bar(0,'np')}`}
if(!S.dead)stageSync();
dirty=false;force=false}
/* 进度条逐帧推进：在两次逻辑 tick 之间按已过时间插值 */
function smoothBars(now){const e=Math.min(.15,Math.max(0,(now-lastTickAt)/1000));
const w=(id,p)=>{const el=document.getElementById(id);if(el)el.style.width=clamp(p*100,0,100)+'%'};
if(S.act&&S.act.sk!=='combat'){const a=ALLACT[S.act.id];if(a){const p=(S.prog+e)/dur(a);w('ap',p);w('np',p);w('abp',p)}}else w('abp',0);
if(S.act&&S.act.sk==='combat'){if(!C.mon){w('pt',0);w('mt',0)}else{{const b=BSM[C.bsCur]||BSM[curBsId()],ee=C.jq?0:e;w('pt',(C.pt+ee)/b.iv);const tn=$('#pbsn');if(tn){const t=b.n+(C.bsSw?' · 灵力不足换用':'')+(C.jq?' · 聚气中':C.tx?' · 调息':'');if(tn.textContent!==t)tn.textContent=t;$('#pbst').textContent=C.jq?'暂停':Math.max(0,b.iv-C.pt-ee).toFixed(1)+'秒'}
const now2=performance.now();S.spells.slice(0,spellSlots()).forEach((id,i)=>{const el=document.getElementById('cdi'+i);if(!el)return;const x=SPLM[id],cd=spCdOf(id),r=Math.max(0,cd-(C.spt[i]||0)-ee),wu=x.k==='wu',cost=(wu?x.zy:spCost(x))*(splLv(id)>=6?.75:1);document.getElementById('cdm'+i).style.height=(r/cd*100)+'%';document.getElementById('cds'+i).textContent=C.jq?'聚':r>0?(r<10?r.toFixed(1):Math.ceil(r)):'';el.className='cdi'+(C.jq?' jq':'')+(r<=0&&!wu&&S.mp<cost?' nomp':'')+(r<=0&&wu&&(C.zy||0)<cost?' nozy':'')+(C.spF&&now2-(C.spF[i]||0)<350?' flash':'')})}if(!(C.frozen>0||C.stun>0))w('mt',(C.mt+e)/C.mon.spd)}}
{const cw=document.getElementById('mcw');if(cw){const M=C.mon&&BOSSM[C.mon.id],c=C.bm&&C.bm.cast;cw.hidden=!c;if(c&&M){w('mcb',(c.t+e)/M.cast);$('#mcn').textContent='蓄力 · '+M.cn;$('#mcs').textContent=`${Math.max(0,M.cast-c.t-e).toFixed(1)}秒 · 打断 ${Math.min(100,Math.round(c.d/C.mon.hp/.06*100))}%`}}}
S.pups.forEach(p=>{if(p.job&&ALLACT[p.job])w('pj'+p.u,(p.prog+e)/dur(ALLACT[p.job]))})}
function fast(){
$('#gold').textContent=fmt(S.gold);{const g=$('#abGold');if(g)g.innerHTML=`<svg class="ic" viewBox="0 0 32 32" width="16" height="16"><path d="M16 3l8 8-8 18-8-18z" fill="#7fe0c0"/></svg>${fmt(S.gold)}`}
const w=(id,p)=>{const e=document.getElementById(id);if(e)e.style.width=clamp(p*100,0,100)+'%'};
const t=$('#phpt');if(t){w('php',S.hp/maxHp());t.textContent=`${Math.ceil(S.hp)} / ${maxHp()}`;w('pmp',S.mp/maxMp());$('#pmpt').textContent=`${C.jq?'聚气中，暂不出手 · ':C.mpLow&&S.time-C.mpLow<2?'灵力不足，法术停发 · ':''}${Math.floor(S.mp)} / ${maxMp()}`;w('pzy',(C.zy||0)/zyMax());{const dn=$('#dpsNow');if(dn&&Math.random()<.3)dn.innerHTML=dpsLine(C.fd||{},C.ft)}{const z=$('#pzyt');if(z)z.textContent=`${Math.floor(C.zy||0)} / ${zyMax()}`}const ps=$('#pst');if(ps){const t=[eqG('weapon')?stChip('jy','剑意',Math.floor(C.jy||0)+'/20','满 20 自动斩出剑意斩'):'',C.sh>0?stChip('sh','护盾',fmt(Math.round(C.sh)),'先替你挡伤害'):'',C.zy>=zyMax()?stChip('zy','战意满','','战意已满'):'',C.tx?stChip('tx','调息','','灵力低于三成，边打边回灵'):'',C.pburn>0?stChip('burn','灼身',C.pburn+'秒','每秒受到灼烧伤害'):'',C.pfz>0?stChip('frozen','被控',C.pfz.toFixed(1)+'秒','战法和招式暂停'):''].join('');if(ps.innerHTML!==t)ps.innerHTML=t}}
if(C.mon){w('mhp',C.mhp/C.mon.hp);const m=$('#mhpt');if(m)m.textContent=`${Math.max(0,Math.round(C.mhp))} / ${C.mon.hp}${C.msh>0?' · 盾 '+Math.round(C.msh):''}`;const ms=$('#mst');if(ms){const t=[C.burn?stChip('burn','灼烧',C.burn,'每秒受灼烧伤害；满 5 层灼爆'):'',C.poison?stChip('poison','中毒',C.poison,'每秒受毒伤；木系法术每层 +6%'):'',C.shock?stChip('shock','感电',C.shock,'每层让你的攻击暴击 +4%'):'',C.chill?stChip('chill','寒气',C.chill,'每层出手慢 4%，满 5 层冰封'):'',C.frozen>0?stChip('frozen','冰封',C.frozen.toFixed(1)+'秒','无法出手；被武技打中会碎冰'):'',C.stun>0?stChip('stun','震魂',C.stun.toFixed(1)+'秒','无法出手'):'',C.ccImm>0&&C.frozen<=0&&C.stun<=0?stChip('imm','抗控',C.ccImm.toFixed(1)+'秒','这段时间不会再被控住'):'',C.msh>0?stChip('msh','护体',fmt(Math.round(C.msh)),'先挡伤害，破甲能穿透'):'',C.chain?stChip('chain','相生',C.chain,'五行相生连击层数'):'',C.bm&&C.bm.ar?stChip('armor','白骨甲',C.bm.ar,'每层减伤 10%，破防招式能击碎'):'',C.bm&&C.bm.sh>0?stChip('shell','玄甲',C.bm.sh.toFixed(1)+'秒','受伤 -70%，每秒回血；持续伤害不受影响'):'',C.mon&&BOSSM[C.mon.id]&&BOSSM[C.mon.id].enrage&&C.mhp/C.mon.hp<=BOSSM[C.mon.id].enrage?stChip('rage','狂暴','','出手快 30%'):'',C.bm&&C.bm.ph>1&&C.mon&&BOSSM[C.mon.id]&&BOSSM[C.mon.id].p2?stChip('rage',C.bm.ph>=3?'天魔解体':'魔影','',C.bm.ph>=3?'每 10 秒蓄力天魔焰':'魔影助战'):''].join('');if(ms.innerHTML!==t)ms.innerHTML=t}}
if(S.view==='farm')S.farm.forEach((p,i)=>{if(p.seed)w('fp'+i,p.t/CROPS[p.seed].t)});
}

/* ---------- 交互 ---------- */
document.addEventListener('click',e=>{
const b=e.target.closest('button,a[data-go],g[data-cmap],g[data-go],g[data-stab],g[data-ttab],g[data-terr]');if(!b||b.disabled)return;const d=b.dataset;if(b.tagName==='A')e.preventDefault();
if(d.cmap!==undefined){S.cmap=+d.cmap<0?-1:+d.cmap;cTab='mon';window.scrollTo({top:$('#view').offsetTop-60})}else if(d.bankf){bankF=d.bankf;force=true}else if(d.actf){const [k,c]=d.actf.split(':');actF[k]=c;force=true}else if(d.go&&SK[d.go]&&!navVis(d.go)){log(`${SK[d.go].n}要到${REALMS[GATE[d.go]].n}才开放。`,'warn')}else if(d.go&&!gAllow(d.go)){log(`先跟着引导完成「${GUIDE[S.meta.guide.i][1]}」，这里稍后开放。`,'bad');closeDrawer();window.scrollTo({top:0});const gb=document.querySelector('.gdb');if(gb){gb.classList.remove('shake');void gb.offsetWidth;gb.classList.add('shake')}}else if(d.go){closeDrawer();S.view=d.go;window.scrollTo({top:0});if(d.go==='sect')while(S.sect.q.length<3)S.sect.q.push(genQuest())}
else if(d.start){S.goal=null;start(d.start);setTimeout(ledRefresh,0)}else if(d.fight)fight(d.fight);else if(d.qtog){S.meta.qopen=!S.meta.qopen;force=true}else if(d.cs){cSec=d.cs;force=true}else if(d.stc){S.meta.stc=!S.meta.stc;document.body.classList.toggle('stcol',!!S.meta.stc);const b=document.querySelector('.stc');if(b)b.textContent=S.meta.stc?'▾':'▴'}else if(d.roadhide){S.meta.roadHide=S.bt;force=true}else if(d.evo!==undefined&&d.evo!==''){evPick(+d.evo);return}else if(d.qiyu){if(S.ev&&S.ev.pend)evShow(S.ev.pend);return}else if(d.capgo){S.meta.capGo=!S.meta.capGo;force=true}else if(d.rmt){S.meta.rm=!S.meta.rm;document.body.classList.toggle('rm',!!S.meta.rm);force=true}else if(d.mtab){cTab=d.mtab;force=true}else if(d.dg)enterDg(d.dg);else if(d.stop)stop();
else if(d.bt==='pre'){if(S.bt>=2)tribModal();else btModal()}else if(d.bt){$('#modal').hidden=true;breakthrough()}else if(d.sel)sel=d.sel==='-'?null:d.sel;else if(d.use)useItem(d.use);else if(d.zhen)placeZhen(d.zhen);
else if(d.res){resModal(d.res)}
else if(d.sell){const[k,q]=d.sell.split(':');if(ITEMS[k].zbao)return;const n=q==='all'?S.bank[k]:1;if(S.bank[k]>=n){S.gold+=sellP(k)*n;add(k,-n)}}
else if(d.eqg){const g=gearOf(+d.eqg),sl=GEAR[g.b].slot;if(GEAR[g.b].demon&&!S.demon){log('魔道法宝，正道修士驾驭不了','warn');return}S.eq[sl]=S.eq[sl]===g.u?null:g.u;S.hp=Math.min(S.hp,maxHp())}
else if(d.gup){gearUp(+d.gup)}else if(d.wash){const g=gearOf(+d.wash),wc=(1+(B.washCost||0))*washCost(g);if(has('lingjing')&&S.gold>=wc){add('lingjing',-1);S.gold-=Math.round(wc);g.af=rollAff(g.af.length);log(`洗练：${g.af.map(affText).join('，')}`)}}
else if(d.bm){const u=+d.bm;if(S.benming===u)S.benming=null;else{if(shenUsed()-(S.benming?10:0)+10>shenCap()){log('神识不足，祭炼不了本命法宝','warn');return}S.benming=u;log(`${gName(gearOf(u))}成为你的本命法宝`,'good')}recalc()}
else if(d.gsellall){const th=+d.gsellall,xs=S.gear.filter(g=>g.q<th&&!GEAR[g.b].yb&&!rwKeep(g)&&gearFree(g));let v=0;xs.forEach(g=>v+=gearPrice(g));S.gear=S.gear.filter(g=>!xs.includes(g));S.gold+=v;log(`卖出 ${xs.length} 件闲置法宝，得灵石 ${fmt(v)}`,'');force=true}else if(d.gsell){const g=gearOf(+d.gsell);if(!g||Object.values(S.eq).includes(g.u))return;if(S.benming===g.u)S.benming=null;S.gear=S.gear.filter(x=>x!==g);S.gold+=Math.round((GEARV[g.b]||GEAR[g.b].tier*40)*(1+.3*g.q))}
else if(d.harv)harvest(+d.harv);else if(d.fert)fert(+d.fert);else if(d.hall)harvestAll();
else if(d.feed){const[u,f]=d.feed.split(':');feed(+u,f)}else if(d.evo){const[u,m]=d.evo.split(':');evolve(+u,m)}
else if(d.pupfight){const p=S.pups.find(x=>x.u===+d.pupfight);setPupFight(p.u,!p.fight)}
else if(d.repair){const p=S.pups.find(x=>x.u===+d.repair);if(p&&has('tieding')){add('tieding',-1);p.dur=100}}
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
else if(d.gradeinfo){const pill=['zhuji','jinyuan','ningying'][S.bt],sc=rootScore(has(pill));const P=rootParts(has(pill));modal(`<h3>根基与品阶</h3><p>突破时按「根基分」决定品阶，品阶永久加成。当前 <b>${sc}</b> 分，可成 <b>${GRADE[S.bt+1].names[gradeOf(S.bt+1,sc)]}</b>：${gradeTxt(S.bt+1,gradeOf(S.bt+1,sc))}。</p><h5 class="mh">明细</h5><div class="rsc">${P.map(g=>`<div class="rsg"><div class="rsh"><b>${g.n}</b><span>${g.v.toFixed(1)} / ${g.max}</span></div>${g.rows.map(r=>`<div class="rsr ${r[2]?'':'off'}"><span>${r[0]}</span><i>${r[1]}</i><em>${typeof r[2]==='number'?'+'+r[2].toFixed(1):r[2]?r[2]:'—'}</em></div>`).join('')}<div class="rsbar"><i style="width:${Math.round(g.v/g.max*100)}%"></i></div></div>`).join('')}<div class="rst"><b>合计</b><span>${sc} / 100</span></div></div><h5 class="mh">分档</h5><div class="oddg">${GRADE[S.bt+1].names.map((n,i)=>`<span>${n}</span><b>${i?'≥ '+GRADE[S.bt+1].cut[i-1]:'—'}</b>`).join('')}</div>`);return}
else if(d.shainfo){shaModal();return}else if(d.lawinfo){const steps=`<ul class="chk">${LAWSTEP.map(([t,f],i)=>`<li class="${f()?'ok':''}"><i>${f()?'✓':''}</i>第 ${i+1} 层：${t}</li>`).join('')}</ul>`;
if(!S.law||d.lawinfo==='change'){modal(`<h3>${S.law?'改换大道':'参悟大道雏形'}</h3><p>金丹得大道雏形，领悟第一层；元婴时道心定向，之后不能再改；化神掌握法则。${S.law?`现在修的是${LAWM[S.law].n}，改道不损失层数。`:''}</p>${steps}<div class="sll2">${LAWS.filter(l=>l.id!==S.law).map(l=>`<button class="slc" data-law="${l.id}"><span class="slic lawsl">${lawIcon(l.id,44)}</span><span class="slb"><b>${l.n}<i>${l.d}</i></b><small>${l.nodes.map((n,i)=>`${i+1}. ${n.d}`).join('<br>')}</small></span><em>${S.law?'改修':'参悟'}</em></button>`).join('')}</div>`);return}
const l=LAWM[S.law];modal(`<h3 class="lawh">${lawIcon(l.id,52)}${l.n}</h3><ul class="chk">${l.nodes.map((n,i)=>`<li class="${i<lawPts()?'ok':''}"><i>${i<lawPts()?'✓':''}</i>第 ${i+1} 层（${LAWSTEP[i][0]}）：${n.d}</li>`).join('')}</ul><p class="tool">${lawLocked()?'道心已定，不能再改。':'元婴之前还可以改道。'}</p>${lawLocked()?'':'<div class="acts"><button class="btn" data-lawinfo="change">改换大道</button></div>'}`);return}
else if(d.law){if(LAWM[d.law]&&(!S.law||!lawLocked())){const old=S.law;S.law=d.law;recalc();log(old?`你转修${LAWM[d.law].n}。`:`你悟得${LAWM[d.law].n}雏形。`,'good')}$('#modal').hidden=true}
else if(d.palm){const t=($('#dhIn')?.value||'').trim();if(S.tested&1){if(!canRe('rr'))return;S.rr--}S.tested|=1;S.daohao=t;applyRoot(SECRET[t]?{root:[...SECRET[t].root],mut:{...SECRET[t].mut},hd:!!SECRET[t].hd}:t?rollRootOnly(seedRng(t,'root'),textBias(t)):rollRootOnly());save();rootReveal();return}else if(d.reroll){if(canRe('rr'))rootModal(true);return}else if(d.bodytest){bodyModal();return}else if(d.bodyroll){const t=($('#dhIn')?.value||'').trim();if(S.tested&2){if(!canRe('rb'))return;S.rb--}S.tested|=2;if(t)S.daohao=t;S.body=SECRET[t]?SECRET[t].body:t?rollBody(seedRng(t,'body'),textBias(t)):rollBody();recalc();save();bodyReveal();return}else if(d.rebody){if(canRe('rb'))bodyModal();return}else if(d.retest){if(d.retest==='root')rootModal(true);else bodyModal();return}else if(d.mclose){$('#modal').hidden=true}
else if(d.rootinfo){const aw=S.root.filter(e=>!(S.mut||{})[e]);modal(`<h3>灵根与体质</h3>${rootDesc()}${bodyDesc()}${isHundun()?'':`<h5 class="mh">提纯</h5><div class="zrow">${S.root.map(e=>`<span class="zchip" style="--c:${ELC[e]}"><span class="el" style="background:${ELC[e]};width:18px;height:18px;font-size:11px">${e}</span>${(S.rootP||{})[e]||0} / 3</span>`).join('')}</div><p class="tool">用五行精魄提纯，每次该系经验 +5%、伤害 +10%。</p>
${aw.length?`<h5 class="mh">尚可觉醒</h5><ul class="tl">${aw.map(e=>`<li><span class="el mu" style="background:${MUT[e].c};width:18px;height:18px;font-size:11px">${MUT[e].n}</span> ${e}灵根 → ${MUT[e].n}灵根<br><small>${MUT[e].aw}</small></li>`).join('')}</ul>`:''}`}${houHtml()}<h5 class="mh">天材地宝</h5><ul class="tl tool"><li>洗灵果：去掉一系灵根</li><li>各系灵髓：直接异变</li><li>多出自各地首领</li></ul>`);return}
else if(d.body2!==undefined){S.body2=d.body2||null;recalc();$('#modal').hidden=true;log(S.body2?`开始运转后天体质「${TIZHIM[S.body2].n}」`:'停下了后天体质','');force=true}
else if(d.xiling){const e=d.xiling;if(has('xilingguo')&&S.root.length>1){add('xilingguo',-1);S.root=S.root.filter(x=>x!==e);if(S.mut)delete S.mut[e];if(S.rootP)delete S.rootP[e];recalc();log(`${e}灵根已去，如今是${rootName()}。`,'good')}$('#modal').hidden=true}else if(d.gskip){S.meta.guide.off=true}else if(d.gdone){S.meta.guide.done=true}else if(d.stab)S.sectTab=d.stab;else if(d.ttab)S.townTab=d.ttab;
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
else if(d.q){const i=+d.q,q=S.sect.q[i];if(q&&qProg(q)>=q.n){if(q.t==='item')add(q.id,-q.n);addContrib(q.c);S.gold+=q.g;S.sect.q[i]=genQuest();log(`交付宗门任务：贡献 +${q.c}，灵石 +${fmt(q.g)}`,'good')}}
else if(d.qx){if(S.gold>=20){S.gold-=20;S.sect.q[+d.qx]=genQuest()}}
else if(d.vault){const v=inSect()&&sectVault(curSect()).find(x=>x[0]===d.vault);if(v&&v[0]==='pu_tiangang'&&S.sect.rank<2){log('真传弟子以上才能兑换天罡剑谱','warn');return}if(v&&S.sect.contrib>=v[1]){S.sect.contrib-=v[1];if(GEAR[v[0]]){const g={u:S.uid++,b:v[0],q:2,af:[]};S.gear.push(g);S.meta.codex.items['g_'+v[0]]=1;log(`兑得宗门器谱「${gName(g)}」`,'good')}else add(v[0],1)}}
else if(d.gfbuy){const g=GFM[d.gfbuy];if(g&&inSect()&&curSect().gf.includes(g.id)&&S.sect.contrib>=g.cost&&S.bt>=g.req){S.sect.contrib-=g.cost;learnGf(g.id)}}
else if(d.promote){if(canPromote()){S.sect.rank++;log(`晋升为${RANKS[S.sect.rank].n}！`,'good');recalc()}}
else if(d.master){const m=MASTERS.find(x=>x.id===d.master);if(m&&inSect()&&m.sect===S.sect.id&&!S.sect.master){S.sect.master=m.id;if(m.gf)learnGf(m.gf,`拜入${m.n}门下，得传《${GFM[m.gf].n}》`);else log(`拜入${m.n}门下。`,'good');recalc()}}else if(d.join){joinSect(d.join)}else if(d.leave){const x=curSect();modal(`<h3>离开${x.n}</h3><ul class="tl"><li>身份、贡献、师承全部清零（已学功法保留）</li><li>${x.n}以后不再收你</li><li>30 分钟内不能拜入其他宗门</li></ul>`,()=>{leaveSect();render()})}
else if(d.xiaobi){const need=[0,60,160,320,600][S.bt]||600;const ok=power()>=need*(.7+Math.random()*.6);S.sect.bijiT=S.time+600;if(ok){const c=50*S.sect.rank;addContrib(c);log(`你在比试中胜出，贡献 +${c}`,'good')}else log('比试落败，回去再练练','warn')}
else if(d.mission){S.sect.mission=S.time+600*(1/(1+((B.mount||1)-1)));setTimeout(()=>{},0);log('你带着几名外门弟子出发了，十分钟后回来领赏。');S.sect.missionPay=1}
else if(d.faction){if(S.sect.contrib>=1500&&S.sect.faction<3){S.sect.contrib-=1500;S.sect.faction++;log(`又一位长老站到了你这边（${S.sect.faction}/3）`)}}
else if(d.jiren){S.act={sk:'combat',id:'sect_rival'};S.dgRun=null;resetC();S.view='combat';log('宗门大比开始！','good')}
else if(d.cuan){modal('<h3>逼宫</h3><p>你将与老宗主一战。胜了，宗主之位归你，但一部分弟子会出走、声望受损。</p><label><input type="checkbox" id="tomo"> 同时投靠魔道</label>',()=>{if($('#tomo')?.checked&&!S.demon)becomeDemon();S.act={sk:'combat',id:'zongzhu'};S.dgRun=null;resetC();S.view='combat';force=true;render()})}
else if(d.zili){zilModal();return}
else if(d.tgive)townGive(+d.tgive);else if(d.ttake)townTake(Math.floor((S.meta.town.gold||0)/2));else if(d.tup)townUp(d.tup);else if(d.claim){claim(d.claim);$('#modal').hidden=true}else if(d.annex){annex(d.annex);$('#modal').hidden=true}else if(d.pfight)S.meta.town.pfight=!S.meta.town.pfight;
else if(d.dup){const id=d.dup,l=S.dong.b[id];if(l>=dongMax())return;const c=Math.round(200*1.8**l),[m1,m2]=DONGMAT[Math.min(3,Math.floor(l/3))],q=10+l*5;if(S.gold>=c&&has(m1,q)&&has(m2,q)){S.gold-=c;add(m1,-q);add(m2,-q);S.dong.b[id]++;recalc();syncPlots();log(`${DONG.find(x=>x.id===id).n}升至 ${l+1} 级`,'good')}}
else if(d.dmove){const g=S.dong.g,c=5000*4**g;if(g<3&&S.gold>=c&&has('zhenwen',5*(g+1))&&has('lingjing',3*(g+1))){S.gold-=c;add('zhenwen',-5*(g+1));add('lingjing',-3*(g+1));S.dong.g++;log(`洞府升为${DONGG[S.dong.g]}`,'good')}else log('材料不足','warn')}
else if(d.daoeq){const id=d.daoeq;if(S.daoe.includes(id))S.daoe=S.daoe.filter(x=>x!==id);else if(S.daoe.length<daoSlots())S.daoe.push(id);else{log('道果槽已满','warn');return}recalc()}
else if(d.perk)buyPerk(d.perk);
else if(d.rebirth){modal('<h3>飞升转世？</h3><p>这一世将就此结束，结算道心后转世重修。</p>',()=>{S.dead=true;force=true;render()})}
else if(d.reborn){const r=$('#relic')?.value,sd=document.querySelector('input[name=seed]:checked')?.value;rebirth({relic:r?+r:null,awaken:sd==='awaken',purify:sd==='purify'});S.view='cult';rootModal(true)}
else if(d.sangong){modal('<h3>散功</h3><p>散去本境界大半修为，放弃《血河经》，重归正道。</p>',()=>{sanGong();render()})}
else if(d.order){const o=S.orders[+d.order];if(o&&has(o.id,o.q)){add(o.id,-o.q);S.gold+=o.p;S.orders.splice(+d.order,1);log(`交付收购单，得 ${fmt(o.p)} 灵石`,'good')}}
else if(d.dzrec!==undefined&&d.dzrec!==''){dzRecruit(+d.dzrec)}else if(d.dzpill){dzPick('pill',+d.dzpill);return}else if(d.dzgear){dzPick('gear',+d.dzgear);return}else if(d.dzgf){dzPick('gf',+d.dzgf);return}else if(d.dzgp){const[a,b]=d.dzgp.split(':');dzGivePill(+a,b);dzPick('pill',+a);return}else if(d.dzgg){const[a,b]=d.dzgg.split(':');dzGiveGear(+a,+b);$('#modal').hidden=true}else if(d.dzgt){const[a,b]=d.dzgt.split(':');dzTeach(+a,b);$('#modal').hidden=true}else if(d.dzheir){(S.meta.town.dz||[]).forEach(x=>x.heir=x.id===+d.dzheir?!x.heir:false);force=true}else if(d.wargo){const[v,m]=d.wargo.split(':');warGo(v,m,WARFU);$('#modal').hidden=true;return}else if(d.marchx){marchBack();return}else if(d.dfall){S.dfAll=!S.dfAll;force=true;return}else if(d.jzin){jzToggle();return}else if(d.jzgo){jzFight();return}else if(d.warpick){warResModal(d.warpick);return}else if(d.warres){const[v,k]=d.warres.split(':');$('#modal').hidden=true;const t0=S.meta.town,g0=t0.gold,l0=S.bank.lingjing||0,d0=t0.disc;warRes(v,k);warDone(k,v,{g:t0.gold-g0,l:(S.bank.lingjing||0)-l0,d:t0.disc-d0});return}else if(d.wvclose){const o=document.getElementById('warv');if(o)o.remove();return}else if(d.zf){const[k,v]=d.zf.split(':');const nm=$('#zfName')?$('#zfName').value:'';ZF[k]=v;zilModal();if($('#zfName'))$('#zfName').value=nm;return}else if(d.zfgo){const nm=$('#zfName').value;$('#modal').hidden=true;selfFound({name:nm,suf:ZF.suf,site:ZF.site,idea:ZF.idea});render();return}else if(d.aucbid!==undefined&&d.aucbid!==''){aucBid(+d.aucbid)}else if(d.auccan!==undefined&&d.auccan!==''){aucCancel(+d.auccan)}else if(d.bmgear){const p=Math.round(gearPrice({b:'hunfan',q:2})*2);if(S.gold>=p){S.gold-=p;gearAdd({u:S.uid++,b:'hunfan',q:2,af:rollAff(2)});log('黑市买下上品·噬魂幡','good');force=true}}else if(d.mktab){S.mkTab=d.mktab;force=true}else if(d.mkbuy){const[id,n]=d.mkbuy.split(':');mkBuy(id,+n)}else if(d.mktre!==undefined&&d.mktre!==''){mkBuyT(+d.mktre)}else if(d.mklock!==undefined&&d.mklock!==''){const o=mk().ord[+d.mklock];if(o)o.lock=!o.lock;force=true}else if(d.mkdel!==undefined&&d.mkdel!==''){mkDeliver(+d.mkdel)}else if(d.mkplan!==undefined&&d.mkplan!==''){mkPlan(+d.mkplan)}
else if(d.mkadds){const id=$('#mkS').value,k=Math.max(0,+$('#mkSk').value||0);if(id){mk().sell[id]=k;log(`委托：${ITEMS[id].n}超过 ${fmt(k)} 自动卖出`,'')}force=true}else if(d.mkaddb){const id=$('#mkB').value,lo=Math.max(0,+$('#mkBl').value||0),to=Math.max(lo+1,+$('#mkBt').value||1);if(id){mk().buy[id]=[lo,to,mkPrice(id)*2];log(`委托：${ITEMS[id].n}低于 ${fmt(lo)} 自动买到 ${fmt(to)}`,'')}force=true}else if(d.mkmin){mk().minG=Math.max(0,+$('#mkMin').value||0);force=true}
else if(d.buy){const sh=SHOP.find(x=>x[0]===d.buy),k=S.demon?2:1;if(sh&&S.gold>=sh[2]*k){S.gold-=sh[2]*k;add(sh[0],sh[1])}}
else if(d.x==='mclose'){$('#modal').hidden=true;return}
else if(d.x==='mok'){$('#modal').hidden=true;const f=mOk;mOk=null;if(f)f();dirty=force=true;return}
else if(d.x==='mno'){$('#modal').hidden=true;const f=mCancel;mCancel=null;if(f)f();dirty=force=true;return}
else if(d.x==='copy'){const t=$('#exp');t.value=enc();navigator.clipboard.writeText(t.value).then(()=>log('存档码已复制','good')).catch(()=>{t.select();log('请手动复制')});return}
else if(d.x==='load'){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#imp').value.trim()))));if(o.v!==5)throw 0;S=o;recalc();resetC();save();log('存档已读取','good')}catch(err){log('存档码无效','warn')}}
else if(d.x==='tquit'){setMode(false);return}
else if(d.x==='reset'){modal('<h3>彻底重来？</h3><p>所有进度、轮回、道心、宗门都会清空，无法撤销。</p>',()=>{S=freshLife(freshMeta());applyRoot(rollFull());resetC();LOG=[];save();recalc();rootModal(true)});return}
else return;
dirty=true;force=true;save()});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset,v=t.value||null;
if(t.id==='food')S.food=v;else if(t.id==='qEnd')S.qEnd=v||'cult';else if(t.id==='retreat')S.retreat=+(v||0);else if(t.id==='fuA')S.fuA=v;else if(t.id==='fuD')S.fuD=v;
else if(d.spslot!==undefined){const i=+d.spslot;S.spells=S.spells.slice(0,spellSlots());while(S.spells.length<=i)S.spells.push(null);if(v&&S.spells.includes(v))S.spells[S.spells.indexOf(v)]=null;S.spells[i]=v;S.spells=S.spells.map(x=>x||null)}
else if(d.eqs){const sl=d.eqs;S.eq[sl]=v?+v:null;S.hp=Math.min(S.hp,maxHp());recalc()}
else if(d.gfs){const[sl,i]=d.gfs.split(':');if(v)['main','aux','move'].forEach(s=>S.gfe[s]=S.gfe[s].map(x=>x===v?null:x));S.gfe[sl][+i]=v;recalc()}
else if(d.mpst){S.mpStrat=t.value;C.bsSw=false;C.jq=false;force=true}else if(d.pot){const p=potC();p[d.pot]=d.pot==="mb"?t.checked:+t.value}else if(d.gsellq){S.meta.gsell=+t.value}else if(d.warfu){WARFU=t.checked;const v=document.querySelector('[data-wargo]');if(v)warModal(v.dataset.wargo.split(':')[0])}else if(d.dzrole){const x=(S.meta.town.dz||[]).find(q=>q.id===+d.dzrole);if(x)x.role=t.value}else if(d.sham){const M=S.shaM=S.shaM||{mode:'off',hi:90,lo:30};if(d.sham==='mode')M.mode=t.checked?'auto':'off';else M[d.sham]=+t.value;if(!$('#modal').hidden)shaModal()}else if(d.brole)setRole(+d.brole,v||'idle');else if(d.pjob)setJob(+d.pjob,v);else if(d.pseed&&v)plant(+d.pseed,v);
else return;dirty=force=true;save()});
const ROOTODDS=()=>{const n=(S.meta.perks.root||0);return `<details class="dhint"><summary>几率</summary><div class="oddg">${[['天灵根','5%'],['双灵根','15%'],['三灵根','40%'],['四灵根','30%'],['五行伪灵根','10%'],['每系变异','3%'],['混沌灵根','0.5%']].map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join('')}</div>${n?'<p class="tool">灵根改良：取多次中最好的一次。</p>':''}</details>`};
const BODYODDS=()=>{const tot=TIZHI.reduce((a,t)=>a+t.w,0);return `<details class="dhint"><summary>几率</summary><div class="oddg">${TIZHI.map(t=>`<span style="color:${t.c}">${t.n}</span><b>${(TIZHI_P*t.w/tot*100).toFixed(1)}%</b>`).join('')}<span>凡体</span><b>${Math.round((1-TIZHI_P)*100)}%</b></div></details>`};
const ROOTHINT=()=>`<details class="dhint"><summary>字义如何影响灵根</summary><div class="hintg">${ELS.map(e=>`<span class="el" style="background:${ELC[e]}">${e}</span><span>${HINT.el[e]}</span>`).join('')}</div>
<div class="hintg">${ELS.map(e=>`<span class="el mu" style="background:${MUT[e].c}">${MUT[e].n}</span><span>${HINT.mut[e]}　<i>${e}灵根易变异</i></span>`).join('')}</div>
<ul class="tl tool"><li>含哪一系的字，那一系越容易出现</li><li>只含一系意象，灵根更纯</li><li>含「混沌」「鸿蒙」「太初」等词，易得混沌灵根</li><li>同一段文字，结果永远相同</li></ul></details>`;
const BODYHINT=()=>`<details class="dhint"><summary>字义如何影响体质</summary><div class="hintg">${TIZHI.map(t=>`<span class="tz" style="border-color:${t.c};color:${t.c}">${t.n}</span><span>${HINT.body[t.id]||'—'}</span>`).join('')}</div><p class="tool">字里的意象越多，越容易验出特殊体质。同一段文字，结果永远相同。</p></details>`;
const canRe=k=>(S[k]||0)>0&&(TESTMODE||(S.bt===0&&S.time<600));
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rootDesc(){const rows=isHundun()?`<div class="rline"><span class="el hd">${rootHtml(true).replace(/^<span class="el hd"[^>]*>|<\/span>$/g,'')}</span><span>所有技能</span><b>+${pct(RB[1])}</b></div>`:S.root.map(e=>{const m=(S.mut||{})[e];return `<div class="rline"><span class="el ${m?'mu':''}" style="background:${m?MUT[e].c:ELC[e]}">${m?MUT[e].n:e}</span><span>${ELEMSK[e].map(k=>SK[k].n).join('、')}</span><b>+${pct(rootB(ELEMSK[e][0]))}</b></div>`}).join('');
const extra=[`同属性法术与法宝伤害 +30%`];if(S.root.length===1||isHundun())extra.push('突破成功率 +10%');if(isHundun())extra.push('五行伤害全部 +30%');
return `<div class="rres">${rootHtml(true)}<b>${rootName()}</b></div><div class="rlines">${rows}</div><p class="tool rx">${extra.join(' · ')}</p>${Object.keys(S.mut||{}).map(e=>`<p class="rmut"><b style="color:${MUT[e].c}">${MUT[e].n}灵根</b>${MUT[e].d}</p>`).join('')}`}
function houHtml(){const own=S.bodies||[];const ids=Object.keys(HOUTZ).filter(id=>id!==S.body&&(!TIZHIM[id].demon||S.demon));
const aff=ELS.map(e=>{const k=(S.st.elKills||{})[e]||0,t=elAffT(e),nx=ELAFF[t];return `<span class="zchip" style="--c:${ELC[e]}" title="${nx?`下一档：该系斩妖 ${nx}`:'已满'}"><span class="el" style="background:${ELC[e]};width:18px;height:18px;font-size:11px">${e}</span>+${t*4}%<small> ${fmt(k)}${nx?'/'+fmt(nx):''}</small></span>`}).join('');
return `<h5 class="mh">后天体质 · 运转一种</h5><p class="tool">没有先天体质也能靠积累炼成。炼成后永久保留，可随时换着运转；先天体质另算，一直生效。</p><div class="hzl">${ids.map(id=>{const t=TIZHIM[id],has=own.includes(id),on=S.body2===id;let p=0;try{p=Math.min(1,HOUTZ[id].p(S))}catch(e){}
return `<button class="hz ${on?'on':''} ${has?'':'lk'}" ${has?`data-body2="${on?'':id}"`:'disabled'}><span><b style="color:${t.c}">${t.n}</b>${on?' <i>运转中</i>':''}<small>${t.d}</small>${has?'':`<small class="hzc">${HOUTZ[id].d}</small><span class="hzb"><span style="width:${Math.round(p*100)}%"></span></span>`}</span><em>${has?(on?'停下':'运转'):Math.floor(p*100)+'%'}</em></button>`}).join('')}</div>
<h5 class="mh">五行亲和</h5><div class="zrow">${aff}</div><p class="tool">用某系招式斩妖越多，该系伤害越高：${ELAFF.join(' / ')} 只各 +4%。没有这系灵根也能靠它补上差距。</p>`}
const bodyDesc=()=>bodyDesc0()+(body2On()?`<div class="rres"><span class="tz" style="border-color:${TIZHIM[S.body2].c};color:${TIZHIM[S.body2].c};font-size:16px">${TIZHIM[S.body2].n}</span><small class="tool"> 后天 · 运转中</small></div><p>${TIZHIM[S.body2].d}</p>`:'');
const bodyDesc0=()=>S.body?`<div class="rres"><span class="tz" style="border-color:${TIZHIM[S.body].c};color:${TIZHIM[S.body].c};font-size:16px">${TIZHIM[S.body].n}</span></div><p>${TIZHIM[S.body].d}</p>`:''+(body2On()?'':'<div class="rres"><b>凡体</b></div><p>没有先天体质，一切全凭后天修行。</p>');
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
function rootReveal(){modal(`<h3>测灵碑 · 测灵根</h3><div class="stele2">${steleSvg(true)}</div><div class="reveal dl">${S.daohao?`<p class="dhq">「${esc(S.daohao)}」</p><p class="tool dhb">${SECRET[S.daohao]?`<b class="tj">天机感应：${SECRET[S.daohao].msg}</b>`:biasTxt(S.daohao,'root')}</p>`:''}${rootDesc()}</div>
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
function bodyModal(){modal(`<h3>验骨台 · 验体质</h3><div class="stele2">${boneSvg(false)}</div><label class="dh">以何心念运转灵力<input id="dhIn" maxlength="24" placeholder="留空则听天由命" value="${esc(S.daohao||'')}"></label>${BODYHINT()}${BODYODDS()}<div class="acts"><button class="btn pri" data-bodyroll="1">运转灵力，探查经脉</button></div>`)}
function bodyReveal(){modal(`<h3>验骨台 · 验体质</h3><div class="stele2">${boneSvg(true)}</div><div class="reveal dl">${S.daohao?`<p class="dhq">「${esc(S.daohao)}」</p><p class="tool dhb">${SECRET[S.daohao]?`<b class="tj">天机感应：${SECRET[S.daohao].msg}</b>`:biasTxt(S.daohao,'body')}</p>`:''}${bodyDesc()}</div>
<div class="acts reveal dl">${canRe('rb')?`<button class="btn" data-rebody="1">重验体质（还剩 ${S.rb} 次）</button>`:''}<button class="btn pri" data-x="mclose">踏上仙途</button></div><p class="tool reveal dl">目标：修炼至大圆满，一路突破到化神。</p>`)}

/* ---------- 自绘下拉选单：替换浏览器自带的选择器（手机上是底部弹出面板，电脑上是贴着按钮的浮层） ---------- */
function enhanceSelects(root=document){root.querySelectorAll('select:not([data-ui])').forEach(sel=>{sel.dataset.ui='1';
if(false){/* 平铺按钮已停用：选项少也用下拉菜单（C 要求） *//* 选项少：平铺成一排按钮 */
const g=document.createElement('div');g.className='seg';g.setAttribute('role','radiogroup');
const draw=()=>{g.innerHTML=[...sel.options].map((o,i)=>`<button type="button" class="${i===sel.selectedIndex?'on':''}" data-i="${i}" ${o.disabled||sel.disabled?'disabled':''} aria-pressed="${i===sel.selectedIndex}">${o.textContent}</button>`).join('')};
draw();sel.after(g);sel.classList.add('selhid');sel._sync=draw;
g.addEventListener('click',e=>{const o=e.target.closest('button');if(!o||o.disabled)return;e.preventDefault();e.stopPropagation();if(+o.dataset.i===sel.selectedIndex)return;sel.selectedIndex=+o.dataset.i;draw();sel.dispatchEvent(new Event('change',{bubbles:true}))});return}
const b=document.createElement('button');b.type='button';b.className='sel';b.disabled=sel.disabled;
const sync=()=>{const o=sel.options[sel.selectedIndex];b.innerHTML=`<span>${o?o.textContent:''}</span><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>`};
sync();sel.after(b);sel.classList.add('selhid');sel._sync=sync;b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openPicker(sel,b)})})}
let picker=null;
function closePicker(){if(picker){picker.remove();picker=null}}
function openPicker(sel,btn){closePicker();const mob=innerWidth<760;
const w=document.createElement('div');w.className='pick'+(mob?' mob':'');
const lab=sel.closest('label'),sr=sel.closest('.sr');const title=sr?sr.querySelector('.sk').textContent:lab?[...lab.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim():'';
w.innerHTML=`<div class="pk-bg"></div><div class="pk-box" role="listbox">${mob&&title?`<div class="pk-t">${title}</div>`:''}${[...sel.options].map((o,i)=>`<button type="button" class="pk-o${i===sel.selectedIndex?' on':''}" data-i="${i}" ${o.disabled?'disabled':''}>${o.textContent}${i===sel.selectedIndex?'<b>✓</b>':''}</button>`).join('')}</div>`;
document.body.appendChild(w);picker=w;
const box=w.querySelector('.pk-box');
if(!mob){const r=btn.getBoundingClientRect();box.style.minWidth=Math.max(r.width,160)+'px';const below=innerHeight-r.bottom;box.style.left=Math.min(r.left,innerWidth-box.offsetWidth-8)+'px';
if(below<240&&r.top>below){box.style.bottom=(innerHeight-r.top+4)+'px';box.style.maxHeight=Math.min(360,r.top-12)+'px'}else{box.style.top=(r.bottom+4)+'px';box.style.maxHeight=Math.min(360,below-12)+'px'}}
const cur=box.querySelector('.on');if(cur)cur.scrollIntoView({block:'nearest'});
w.querySelector('.pk-bg').onclick=closePicker;
box.addEventListener('click',e=>{const o=e.target.closest('.pk-o');if(!o||o.disabled)return;sel.selectedIndex=+o.dataset.i;sel._sync();closePicker();sel.dispatchEvent(new Event('change',{bubbles:true}))})}
addEventListener('keydown',e=>{if(e.key==='Escape')closePicker()});
addEventListener('resize',closePicker);
new MutationObserver(()=>enhanceSelects()).observe(document.body,{childList:true,subtree:true});
enhanceSelects();

/* ---------- 手机抽屉菜单 ---------- */
const MOB=matchMedia('(max-width:760px)');
function placeStat(){const st=document.querySelector('.stat'),slot=document.getElementById('navStat'),hd=document.querySelector('header .hd');if(!st)return;if(MOB.matches){if(slot&&st.parentNode!==slot)slot.appendChild(st)}else if(hd&&st.parentNode!==hd)hd.appendChild(st)}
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
<div class="acts"><button class="btn pri" data-gstart="${id}">马上开始</button><button class="btn" data-gq="${id}">加入队列</button></div>`,null,'','关闭')}
function readGoal(){const t=(document.querySelector('input[name=gt]:checked')||{}).value||'none';
if(t==='n')return {type:'n',v:Math.max(1,+$('#gv_n').value||1)};if(t==='lv')return {type:'lv',v:clamp(+$('#gv_lv').value||1,1,99)};if(t==='item')return {type:'item',item:$('#gv_it').value,v:Math.max(0,+$('#gv_iv').value||0)};return {type:'none'}}
function queuePanel(){if(!S.goal&&!S.queue.length)return '';
const GIC={n:['↻','做 N 次'],lv:['▲','练到某级'],item:['▼','用到剩几个'],none:['∞','不限']};const row=(g,i,cur)=>{const a=ALLACT[g.id];if(!a)return '';const [p,tx,eta]=goalProg(g,cur);const o=a.out&&Object.keys(a.out)[0],it=o&&ITEMS[o],gt=GIC[(g&&g.type)||'none']||GIC.none;return `<div class="qi ${cur?'on':''}"><div class="qh"><span class="qn">${cur?'当前':`${i+1}.`}</span><span class="qic">${it?icon(it.ic,it.c):icon(SK[a.sk].ic,SK[a.sk].c)}<i>${icon(SK[a.sk].ic,SK[a.sk].c)}</i></span><b>${actName(a)}</b><span class="qg" title="${gt[1]}">${gt[0]}</span><span class="qt">${tx}</span><span class="qe">${isFinite(eta)?'约 '+tFmt(eta):''}</span>${cur?'':`<button class="x" data-qdel="${i}" aria-label="移出队列">×</button>`}</div>${(()=>{const xg=xpGain(a),u=a.sk==='cult'?'修为':'经验',d=dur(a),n=isFinite(eta)?Math.ceil(eta/d):null;return `<div class="qx"><span ${a.blood?'':`class="xpt" title="${xpBreak(a)}"`}>${a.blood?'以煞化修为':`+${fmt(Math.round(xg))} ${SK[a.sk].n}${u} / 次`}</span><span>${d.toFixed(1)} 秒 / 次</span><span>熟练度 ${mlv(a.id)}/30 · 已做 ${fmt(S.mast[a.id]||0)} 次</span>${n&&!a.blood?`<span class="qxt">本项共约 +${fmt(Math.round(n*xg))} ${u}、+${fmt(n)} 熟练</span>`:''}</div>`})()}${p!==null?`<div class="qb"><i style="width:${Math.round(p*100)}%"></i></div>`:''}</div>`};
const all=[...(S.goal&&S.act&&ALLACT[S.goal.id]?[goalProg(S.goal,true)[2]]:[]),...S.queue.map(q=>goalProg({id:q.id,...q.g},false)[2])],tot=all.filter(isFinite).reduce((a,b)=>a+b,0),inf=all.some(x=>!isFinite(x));
return `<div class="qp ${S.meta.qopen?'':'qcol'}"><div class="qph">${icon('slip','#7fd0b8')}<b>挂机队列</b><button class="qtog" data-qtog="1">${S.meta.qopen?'收起':`展开 · ${S.queue.length} 项排队`}</button>${tot>0?`<span class="tool">${inf?'有目标的部分':'全部'}约 ${tFmt(tot)}</span>`:''}</div>${S.goal&&S.act&&ALLACT[S.goal.id]?row(S.goal,0,true):''}
${S.queue.map((q,i)=>row({id:q.id,...q.g},i,false)).join('')}
<div class="qft"><span class="qend">全部完成后：<select id="qEnd"><option value="cult" ${S.qEnd==='cult'?'selected':''}>回去静修</option><option value="stop" ${S.qEnd==='stop'?'selected':''}>停下</option></select></span>${S.queue.length?'<button class="btn sm" data-qclear="1">清空队列</button>':''}</div></div>`}
/* ---------- 属性面板 ---------- */
const SRCNAME={melee:'近战增伤',spell:'法术增伤',soul:'神魂增伤',dmg:'全伤害',red:'减伤',eva:'闪避',hpp:'气血%',bossDmg:'首领增伤',demonDmg:'魔修增伤',fu:'符箓增伤',beast:'灵兽增伤',war:'战傀增伤',steal:'吸血',cdr:'冷却缩减'};
function srcLine(k){const o=BS[k];if(!o)return '';return Object.entries(o).filter(([,v])=>v).map(([n,v])=>`${n} ${v>0?'+':''}${pct(v)}`).join(' · ')}
function statsPanel(){const w=eqG('weapon');
const rows=[['气血上限',fmt(maxHp()),srcLine('hpp')||'炼体、修炼、境界、法衣、肉身'],['灵力上限',fmt(maxMp()),'修炼、境界、炼法、法身'],['战意上限',zyMax(),'肉身每阶 +20'],
['近战伤害',`${fmt(Math.round(meleeMax()*.5))}~${fmt(meleeMax())}`,srcLine('melee')||'炼体、兵器、境界'],['法术威力',`+${pct(L('fa')*.03+(B.spell||0)+gSum('sp')+swordSp())}`,`炼法 +${pct(L('fa')*.03)}${swordSp()?` · 飞剑御法 +${pct(swordSp())}`:''}${gSum('sp')?` · 法宝 +${pct(gSum('sp'))}`:''}${srcLine('spell')?' · '+srcLine('spell'):''}`],['武技威力',`+${pct(L('ti')*.03+(B.melee||0))}`,`炼体 +${pct(L('ti')*.03)}${srcLine('melee')?' · '+srcLine('melee'):''}`],
['全伤害',`+${pct(B.dmg||0)}`,srcLine('dmg')],['减伤',pct(redT()),`炼体与肉身${srcLine('red')?' · '+srcLine('red'):''}${aff('red')?` · 法宝词条 +${pct(aff('red'))}`:''}（上限 65%）`],
['防御',aDef(),'法衣'],['闪避',`+${B.eva||0}`,`修炼、防御、境界${srcLine('eva')?' · '+srcLine('eva'):''}`],['暴击',pct((B.crit||0)+aff('crit')+gSum('crit')),`法宝${srcLine('crit')?' · '+srcLine('crit'):''}；招式自带暴击另算`],['躲闪',pct((B.dodge||0)+gSum('dodge')),`敌人命中率直接降低：法宝${srcLine('dodge')?' · '+srcLine('dodge'):''}`],['吸血',pct((B.steal||0)+aff('steal')),srcLine('steal')||'法宝词条'],
['灵力运转',(()=>{const b=mpBudget();return !b.ls.length?'—':b.net>=0?`+${b.net.toFixed(1)}/秒`:`${b.net.toFixed(1)}/秒`})(),(()=>{const b=mpBudget();return !b.ls.length?'没装耗灵法术':b.net>=0?'回灵跟得上法术消耗':`满灵约 ${Math.round(b.first)} 秒后聚气，之后聚气占 ${pct(b.share)}；详见「账簿」`})()],['冷却缩减',pct(B.cdr||0),srcLine('cdr')||'—'],['首领增伤',`+${pct(B.bossDmg||0)}`,srcLine('bossDmg')||'—']];
const el=ELS.map(e=>B['el_'+e]?`${e} +${pct(B['el_'+e])}`:'').filter(Boolean).join(' · ');
const kws=Object.keys(KWN).map(k=>B['kw_'+k]||aff(k)?`${KWN[k]} ${pct((B['kw_'+k]||0)+aff(k))}`:'').filter(Boolean).join(' · ');
return `<details class="cfg"><summary><b>属性</b><span class="tool">战力 ${power()} · 点开看所有最终数值与来源</span></summary><table class="stt">${rows.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td><td class="tool">${r[2]||'—'}</td></tr>`).join('')}
<tr><th>五行加成</th><td colspan="2">${el||'无'}${S.root.length?` · 灵根：${isHundun()?'五行皆通':S.root.join('')}（同属性 ×1.3）`:''}</td></tr><tr><th>关键词</th><td colspan="2">${kws||'无（来自招式、兵器、功法）'}</td></tr></table></details>`}
/* ---------- 伤害统计与妖兽信息 ---------- */
const CATC={普攻:'#cfe7e0',法术:'#ff8a3a',武技:'#ffe07a',符箓:'#f2d36b',灵兽:'#ffb03a',战傀:'#d9b07a',持续伤害:'#e2483a',其他:'#999'};
/* 各项百分比取整后合计正好 100（最大余数法） */
function pct100(es,tot){const r=es.map(([k,v])=>{const x=v/tot*100;return [k,Math.floor(x),x-Math.floor(x)]});let left=100-r.reduce((a,b)=>a+b[1],0);[...r].sort((a,b)=>b[2]-a[2]).forEach(e=>{if(left>0){e[1]++;left--}});return Object.fromEntries(r.map(e=>[e[0],e[1]]))}
function dpsLine(fd,t){const tot=Object.values(fd).reduce((a,b)=>a+b,0);if(!tot||!t)return '<span class="tool">暂无数据</span>';const P100=pct100(Object.entries(fd),tot);
return `<b>${fmt(Math.round(tot/t))}</b> 每秒 <span class="dpsbar">${Object.entries(fd).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<i style="width:${(v/tot*100).toFixed(1)}%;background:${CATC[k]||'#999'}" title="${k} ${pct(v/tot)}"></i>`).join('')}</span><span class="tool">${Object.entries(fd).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k} ${P100[k]}%`).join(' · ')}</span>`}
function dpsPanel(){const ff=S.fights;const avg={};let tt=0;ff.forEach(f=>{tt+=f.t;for(const k in f.fd)avg[k]=(avg[k]||0)+f.fd[k]});
return `<div class="cfg dps"><div class="cfgh"><b>伤害统计</b></div><p>本场：<span id="dpsNow">${dpsLine(C.fd||{},C.ft)}</span></p><p>最近 ${ff.length} 场：${dpsLine(avg,tt)}</p></div>`}
function resModal(id){const m=MONM[id],l=resLv(m),T=m.boss?RESTB:REST,k=resK(id);modal(`<h3>妖兽研究 · ${m.n}</h3><p>跨世累计斩杀 ${fmt(k)}${m.boss?'（首领）':''}，当前「${RESN[l]}」。研究越深，对它越好打、掉得越多。</p><ul class="tl">${RESD.map((d,i)=>`<li class="${l>i?'':'dim'}"><b>${l>i?'✓ ':''}${RESN[i+1]} · ${fmt(T[i])}</b> ${d}</li>`).join('')}</ul><p class="tool">${monInfo(m)}</p>`)}
function monInfo(x){const weak=Object.keys(KE).find(k=>KE[k]===x.el),strong=KE[x.el];
const mech={shield:'开场有护盾，破防招式能穿透',summon:'会召唤小怪',reflect:'反弹部分伤害',enrage:'血少时狂暴'}[x.mech]||'';
const o=[];if(strong)o.push(`克制你的${strong}系`);if(resSee(x)){if(x.kw)o.push('技能 '+Object.keys(x.kw).map(k=>KWN[k]).join('、'));if(mech)o.push(mech);if(BOSSM[x.id])o.push('机制：'+BOSSM[x.id].tip)}else if(x.kw||mech||BOSSM[x.id])o.push(`战斗特性未明（研究到「初识」${resLv(x)<1?`，再斩 ${resNext(x)-resK(x.id)} 只`:''}，或神识 40 级可看破）`);return o.join(' · ')}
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
SPL.filter(x=>x.src==='book').forEach(x=>{if(x.boss)P(src,'mj_'+x.id,{t:`${MONM[x.boss].n}几率掉落`,go:'combat'});if(x.dg)P(src,'mj_'+x.id,{t:`${DGS.find(d=>d.id===x.dg).n}（首通必得）`,go:'dg'});if(x.demon)P(src,'mj_'+x.id,{t:'入魔时得到',go:'cult'});P(use,'mj_'+x.id,{t:`参悟学会${x.n}`,go:'zs'})});
SRCIDX={src,use}}
const GOC={combat:'#e2786a',dg:'#c890ff',sect:'#2f8f7a',dong:'#d9b07a',gf:'#7fd0b8',zs:'#9cc8ff',dao:'#f2b632',life:'#c9a6ff',bank:'#2f8f7a',gear:'#7fd0b8',shop:'#f2b632'};
function goIc(go){if(SK[go])return icon(SK[go].ic,SK[go].c);const n=NAV.find(e=>e[0]===go);return n&&n[2]?icon(n[2],GOC[go]||'#7fd0b8'):''}
function whereBlock(id){if(!SRCIDX)buildIdx();const it=ITEMS[id],S1=SRCIDX.src[id]||[],U=SRCIDX.use[id]||[];
if(it.heal)U.push({t:'战斗中自动服用（斗法配置）',go:'combat'});if(it.mp)U.push({t:'战斗中灵力不足时自动服用（斗法配置 · 丹符）',go:'combat'});if(it.fk)U.push({t:'战斗中自动用符（斗法配置）',go:'combat'});if(it.zl)U.push({t:'布阵',go:'zhen'});if(it.use)U.push({t:'储物袋里直接使用',go:'bank'});if(it.zbao)U.push({t:'留在储物袋即生效，加持'+SK[it.zbao.isk].n,go:it.zbao.isk});
const li=a=>a.slice(0,12).map(x=>`<a href="#" class="wl" data-go="${x.go}">${goIc(x.go)}<span>${x.t}</span></a>`).join('')+(a.length>12?`<span class="tool">等 ${a.length} 处</span>`:'');
return `<div class="where"><div><p class="k">从哪来</p>${S1.length?li(S1):'<span class="tool">暂无固定来源</span>'}</div><div><p class="k">用在哪</p>${U.length?li(U):'<span class="tool">只能出售</span>'}</div></div>`}
/* ---------- 成就与统计页 ---------- */
function vAch(){const MS=S.meta.st,n=achN(),groups=[...new Set(ACH.map(a=>a[0]))];
const st=[['累计斩妖',fmt(MS.kills)],['累计活动',fmt(MS.acts)],['单次最高伤害',fmt(MS.maxHit)],['累计造成伤害',fmt(Math.round(MS.dmg))],['渡过雷劫',MS.trib],['通关秘境',MS.dg],['轮回',`第 ${S.meta.lives} 世`],['技能等级合计',TOTLV()],['习得招式',S.spl.length],['参悟功法',S.gf.length]];
const top=Object.entries(MS.by).sort((a,b)=>b[1]-a[1]).slice(0,8);
return `<div class="sh"><span class="big">${icon('codex','#f2b632')}</span><div><h2>成就</h2><p>已达成 ${n} / ${ACH.length} · 每个成就解锁一个同名称号，可佩戴一个显示在境界旁。每 5 个成就全经验 +1%（当前 +${Math.floor(n/5)}%）。成就、称号与统计跨世保留。</p><p>当前称号：${S.meta.title?`<b>「${S.meta.title}」</b> <button class="btn sm" data-title="">卸下</button>`:'未佩戴'}</p></div></div>
<h4>统计</h4><div class="stg">${st.map(([a,b])=>`<div><span class="tool">${a}</span><b>${b}</b></div>`).join('')}</div>
${top.length?`<p class="tool">各技能活动次数：${top.map(([k,v])=>`${SK[k]?SK[k].n:k} ${fmt(v)}`).join(' · ')}</p>`:''}
${groups.map(g=>`<h4>${g}</h4><div class="achs">${ACH.filter(a=>a[0]===g).map(([,id,nm,d,,r])=>{const ok=!!S.meta.ach[id];return `<div class="ach ${ok?'ok':''}"><b>${ok?'✓ ':''}${nm}</b><span>${d}</span>${ok?(S.meta.title===nm?'<small>佩戴中</small>':`<button class="btn sm" data-title="${nm}">佩戴称号「${nm}」</button>`):`<small>称号「${nm}」</small>`}</div>`}).join('')}</div>`).join('')}`}

function lootBox(){const L0=S.loot;if(!L0||!L0.n)return '';const it=Object.entries(L0.it);
return `<div class="cfg loot"><b>本次收获</b><span class="tool">斩杀 ${L0.n} · 灵石 ${fmt(L0.g)}</span><div class="lootl">${it.length?it.map(([id,n])=>`<span>${icon(ITEMS[id].ic,ITEMS[id].c)}${ITEMS[id].n} ×${fmt(n)}</span>`).join(''):'<span class="tool">还没有掉落物</span>'}</div></div>`}
