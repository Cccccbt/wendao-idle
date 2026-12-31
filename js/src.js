/* ===================== 加成来源（v0.117.0） =====================
   悬停（手机长按）任意一个数字，看它由哪些来源组成：底数 + 加成 × 倍率。
   数字上写 data-tipk="st:键:参数"，这里的 SX[键] 给出组成；数字必须和实际结算同一套公式，
   tests/src.test.js 逐项核对「组成算出来的」等于「实际用的」。
   一项的写法：{n 名称, v 显示值, base 底数行, add 百分比行, mul 倍率行, cap 上限, note 说明, real 实际值, round 是否取整}
   行：{n 来源, v 数值, s 具体名字}。大类与具体名字来自 core.js recalc 里的 BS、BX。 */
const sp1=v=>{const x=Math.round(v*1e4)/1e4;return (x>=0?'+':'')+pct(x)},sn1=n2,sx1=v=>'×'+v.toFixed(2);
/* 准头、身法只显示整数，计算一律用没取整的 */
const hN=v=>fmt(Math.round(v));
const stk=(k,cls)=>` data-tipk="st:${k}"${cls===''?'':` data-st="1"`}`;
/* 数字包一层，悬停出来源 */
const stv=(k,h)=>`<span class="stv" data-tipk="st:${k}">${h}</span>`;

/* 具体名字：[[名, 值]…] 按大小排，最多列 max 个 */
function sNames(o,f,max=6){const L=Object.entries(o).filter(x=>Math.abs(x[1])>1e-9).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));if(!L.length)return '';if(L.length===1)return L[0][0];
 return L.slice(0,max).map(([n,v])=>`${n} ${f(v)}`).join('、')+(L.length>max?`，另有 ${L.length-max} 项 ${f(L.slice(max).reduce((a,x)=>a+x[1],0))}`:'')}
/* 功法单独算到每一部；同类总量有上限，到顶时写明 */
function sGf(k,f){const o={};S.gf.forEach(id=>{const g=GFM[id];if(g&&g.p[k])o[g.n]=(o[g.n]||0)+g.p[k]*(k==='sha2xp'?1:gfMult(id))});
 const raw=Object.values(o).reduce((a,b)=>a+b,0),c=gfCapFor(k,gfRaw());return sNames(o,f)+(c!=null&&raw>c+1e-9?`（${k==='xp_all'?'全部经验':k==='spd_all'?'全部速度':'功法'}这几部合计上限 ${f(c)}）`:'')}
/* 一个或几个加成键的来源行（同一大类合并） */
function sRows(ks,f=sp1){const T={},D={};[].concat(ks).forEach(k=>{const o=BS[k]||{};for(const g0 in o){const g=g0==='神识'&&!gateOk('shen')?'本底':g0;T[g]=(T[g]||0)+o[g0];if(g==='功法'){const t=sGf(k,f);if(t)D[g]=(D[g]?D[g]+'；':'')+t}else{const x=((BX[k]||{})[g0])||{};D[g]=D[g]&&typeof D[g]==='object'?D[g]:{};for(const n in x)D[g][n]=(D[g][n]||0)+x[n]}}});
 return Object.keys(T).filter(g=>Math.abs(T[g])>1e-9).sort((a,b)=>T[b]-T[a]).map(g=>({n:g,v:T[g],s:typeof D[g]==='string'?D[g]:sNames(D[g]||{},f)}))}
/* 身上每件法宝给的基础属性、旧词条 */
const sGear=(k,m=1)=>SLOTS.map(sl=>{const g=eqG(sl),v=g?(gStat(g)[k]||0)*m:0;return v?{n:GSLOTN[sl],v,s:gName(g)}:null}).filter(Boolean);
const sAff=k=>{const o={};SLOTS.forEach(sl=>{const g=eqG(sl);if(g)g.af.forEach(a=>{if(a.k===k)o[gNm(g)]=(o[gNm(g)]||0)+a.v/100})});const v=Object.values(o).reduce((a,b)=>a+b,0);return v?[{n:'法宝旧词条',v,s:sNames(o,sp1)}]:[]};
/* 间隔百分比：每个来源各乘一次 */
const sCut=k=>(BCL['cut_'+k]||[]).map(([g,n,v])=>({n:'间隔 -'+pct(v),v:1-v,s:n&&n!==g?`${g} · ${n}`:g}));
const sR=(n,v,s)=>v?[{n,v,s}]:[];
const sSum=L=>(L||[]).reduce((a,x)=>a+x.v,0);
const sCalc=o=>{let x=(o.base?sSum(o.base):1)*(o.sumOnly?1:1+sSum(o.add));if(o.sumOnly&&!o.base)x=sSum(o.add);if(o.min!=null)x=Math.max(o.min,x);(o.mul||[]).forEach(m=>x*=m.v);if(o.cap!=null)x=Math.min(o.cap,x);return o.round?Math.round(x):x};

/* 只有百分比相加的那一类 */
const sPct=(n,rows,o={})=>({n,add:[...rows].sort((a,b)=>b.v-a.v),sumOnly:1,v:sp1(o.cap!=null?Math.min(o.cap,sSum(rows)):sSum(rows)),...o});
const sPt=(n,rows,o={})=>({n,base:rows,v:sn1(sSum(rows)),...o});
const sLv=(k,m,f)=>sR(k!=='cult'&&!gateOk(k)?'本底':SK[k].n,L(k)*m,`${L(k)} 级${f?'，'+f:''}`);
/* 每件法宝给的攻击点数 */
const sAtk=fa=>wlSlots(fa).map(eqG).filter(Boolean).map(g=>({n:GSLOTN[GEAR[g.b].slot],v:wlG(g),s:gName(g)})),sAtkT=fa=>sPt(wlSN(fa)+'攻击',[{n:'境界自带',v:atkB(),s:realmName()+'，不穿法宝也有'},...sAtk(fa)],{real:atkB()+wlPt(fa),note:`${wlSN(fa)}打多少按它算：总攻击是境界自带的几倍，伤害就是几倍，现在 ×${(1+wlGear(fa)).toFixed(2)}。`});
const sRealm=v=>sR('境界',v,realmName());
/* 灵力、武技准头由境界给的那一份 */const sBt=k=>sR('境界底子',balV(BAL.wl[k]),realmName());
/* 五类加成的倍率行：法术、武技各一边 */const sWl=(fa,p)=>typeof wlMulRows==='function'?wlMulRows(fa,p==null?wlP1(fa):p):[];
/* 法术、武技威力：修行，再乘五类加成（和招式卡、结算同一套） */
const sSide=fa=>{const nm=fa?'法术':'武技',p=wlP1(fa),mul=[{n:wli('x')+(fa?'炼法':'炼体'),v:fa?faLv():tiLv(),s:`${L(fa?'fa':'ti')} 级，每级 +3%`},...(faWu(fa)>1?[{n:'道果、劫后收获这些',v:faWu(fa),s:sNames(Object.fromEntries(sRows(fa?'spell':'melee').map(r=>[r.n,r.v])),sp1)}]:[]),...sWl(fa)],v=mul.reduce((a,x)=>a*x.v,1);return {n:nm+'威力',v:'×'+v.toFixed(2),muln:'一项一项乘起来',mul:mul.filter(m=>m.v!==1),calc:v,real:v,note:wlOwn(fa).length>1?`排了几路${nm}，只管一路的加成按几路取平均。`:''}},faWu=fa=>fa?faP():wuP();
/* 只管一路的加成：还在修行里的几条，加上五类里写着这一路的几条 */
const sPath=k=>{const o={};for(const r of [...wlRtRows(),...wlUqRows({pile:1}),...wlOtRows()])if(r.k===k&&r.v)o[r.nm]=(o[r.nm]||0)+r.v;return [...sRows(k),...(k.startsWith('men_')?sRows('wuElDmg'):[]),...Object.entries(o).map(([n,v])=>({n,v}))]},wlEl=k=>sSum(sPath(k));
const SX={
hp:()=>({n:'气血上限',v:fmt(maxHp()),round:1,real:maxHp(),base:[{n:'本底',v:80},...sLv('ti',8,'每级 8'),...sLv('cult',3,'每级 3'),...sRealm(S.bt*100),...sR('肉身',bodyIdx()*30,`${bodyIdx()} 重，每重 30`),...sGear('hp'),...sRows('hp',sn1)],add:[...sRows('hpp'),...sAff('hpp')]}),
mp:()=>({n:'灵力上限',v:fmt(maxMp()),round:1,real:maxMp(),base:[{n:'本底',v:50},...sLv('cult',2,'每级 2'),...sLv('fa',5,'每级 5'),...sRealm(S.bt*60),...sBt('mp')],add:sRows('mpp'),mul:faIdx()?[{n:'法身',v:1+faIdx()*.12,s:FABODY[faIdx()].n}]:[]}),
zy:()=>sPt('战意上限',[{n:'本底',v:100},...sR('肉身',bodyIdx()*20,`${bodyIdx()} 重，每重 20`)],{real:zyMax()}),
rm:()=>{const s=wlSide(),l=s.map(f=>di(f));return {n:'本境界的招式伤害',v:[...new Set(l)].map(v=>'×'+n2(v)).join(' / '),base:sRealm(l[0]),real:l[0],note:'一招实际打多少 = 招上写的威力 × 这个数 × 修行等级 × 熟练 × 五类加成。九路都用这一个数。'}},
spell:()=>sSide(true),wu:()=>sSide(false),
/* 攻击：境界自带的，加法宝点数（规格 70） */
atkf:()=>sAtkT(true),atkw:()=>sAtkT(false),
dmg:()=>sPct('全伤害',sRows('dmg'),{real:B.dmg||0,note:`法术、武技${S.bt>0?'、灵兽、符箓':''}${S.bt>2?'、战傀':''}都吃。`}),
red:()=>sPct('减伤',[...sLv('ti',.003,'每级 0.30%'),...sRows('red'),...sAff('redp')],{cap:.65,real:redT()}),
/* 命中：acc:fa|wu 你的准头；hit:fa|wu:妖兽:克制的系；foehit:妖兽。显示的数都已折好，准头 ÷（准头 + 身法）就是命中率 */
acc:k=>{const fa=k==='fa';return sPt(fa?'法术准头':'武技准头',[...(fa?[{n:'本底',v:20}]:[]),...(fa?[...sLv('fa',2,'每级 2'),...sLv('shen',1,'每级 1')]:[...sLv('cult',1,'每级 1'),...sLv('ti',1,'每级 1'),...sBt('acc')]),...(fa?sRealm(S.bt*10):[]),...['head',fa?'off':'hand'].flatMap(sl=>{const g=eqG(sl);return g?sR(GSLOTN[sl],gAcc(g),gName(g)):[]}),...sRows(['acc',fa?'acc_fa':'acc_wu'],sn1)],{real:hitAcc(fa),note:`命中率 = 你的准头 ÷（你的准头 + 妖兽的身法），最高 95%。`})},
hit:s=>{const [k,id,el]=s.split(':'),m=MONM[id],fa=k==='fa',a=hitAcc(fa),e=foeEva(m),p=hitCh(m,fa,el),o=SX.acc(k);return {...o,n:`${fa?'法术':'武技'}打中${m.n}`,v:pct(p),bn:o.n,tot:1,note:`准头 ${hN(a)} ÷（准头 ${hN(a)} + ${m.n}的身法 ${hN(e)}）= ${pct(a/(a+e))}。${el?`${el}克${m.el}，命中另加 10%。`:''}${p>=.95?'最高 95%，已到顶。':''}${(x=>x.length?x.join('、')+'必中。':'')([gateOk('yushou')&&'灵兽',S.bt>2&&'战傀',gateOk('fu')&&'符箓'].filter(Boolean))}`}},
foehit:id=>{const m=MONM[id],r=dodgeR(),a=foeAcc(m),e=myEva(),p0=clamp(a/(a+e),.1,.95),t=tsEva(),mul=[...(C.dodgeT>0?[{n:'身法招',v:.35,s:'生效期间'}]:[]),...(r<1?[{n:'闪避',v:r,s:r<=.4?'最多削六成，已到顶':'装备和加成给的百分比'}]:[]),...(t?[{n:'特殊装备',v:1-t}]:[])];return {n:`${m.n}打中你`,v:pct(monCh(m)),bn:'你的身法',tot:1,base:SX.eva().base,mul,muln:`先比出 ${pct(p0)}，再乘`,real:e,calc:e,note:`它的准头 ${hN(a)} ÷（它的准头 ${hN(a)} + 你的身法 ${hN(e)}）= ${pct(p0)}。${S.beasts.some(b=>b.role==='fight')?'灵兽替你挡时也按这个算。':''}`}},
def:()=>sPt('防御',sGear('def'),{real:aDef(),note:`挨打时按比例减伤：对${REALMS[Math.min(4,S.bt)].n}的妖兽，现在减 ${pct(1-defR(Math.min(4,S.bt)))}。防御越高减得越多，但减不到零；每点还加 ${n2(1.5*EVK)} 身法，妖兽更难打中你。`}),
eva:()=>sPt('身法',[{n:'本底',v:10*EVK},...sLv('cult',EVK,`每级 ${n2(EVK)}`),...sR('防御',aDef()*1.5*EVK,`每点 ${n2(1.5*EVK)}`),...sRealm(S.bt*10*EVK),...sGear('eva').map(r=>({...r,v:r.v*EVK})),...sRows('eva',v=>sn1(v*EVK)).map(r=>({...r,v:r.v*EVK}))],{real:myEva(),note:'妖兽打中你的几率 = 它的准头 ÷（它的准头 + 你的身法），之后再乘闪避。'}),
dodge:()=>sPct('闪避',[...sRows('dodge')],{real:(B.dodge||0),note:'直接削妖兽的命中率，最多削六成；身法另算。'}),
crit:()=>sPct('暴击',sRows('crit'),{real:B.crit||0,note:'招式自带的暴击另加。'}),
critDmg:()=>({n:'暴击伤害',v:'×'+(1.8+(B.critDmg||0)).toFixed(2),base:[{n:'本底',v:1.8},...sRows('critDmg')],pctBase:1,real:1.8+(B.critDmg||0)}),
steal:()=>sPct('吸血',[...sRows('steal'),...sAff('steal')],{real:(B.steal||0)+aff('steal')}),
cdr:()=>sPct('出手用时缩短',sRows('cdr'),{real:B.cdr||0}),
bossDmg:()=>sPct('首领增伤',sRows('bossDmg'),{real:B.bossDmg||0}),
mobDmg:()=>sPct('斩妖增伤（非首领）',sRows('mobDmg'),{real:B.mobDmg||0}),
mobDrop:()=>sPct('小妖掉落',sRows('mobDrop'),{real:B.mobDrop||0,note:'只对普通妖兽，和掉落加成相加。'}),bossDrop:()=>sPct('首领掉落',sRows('bossDrop'),{real:B.bossDrop||0,note:'只对首领，和掉落加成相加。'}),
drop:()=>sPct('掉落加成',sRows('drop'),{real:B.drop||0,note:'掉落几率按这个比例放大；妖兽研究另按每种妖兽算。'}),
mpSave:()=>sPct('灵耗减免',sRows('mpSave'),{cap:.5,real:Math.min(.5,B.mpSave||0)}),
mprg:()=>({n:'战斗中回灵',v:`${mpRegen(true).toFixed(2)}/秒`,base:[{n:`灵力上限的 ${pct(MPB.rg)}`,v:maxMp()*MPB.rg}],add:sRows('mpRegen'),real:mpRegen(true)}),
trib:()=>sPct('天劫减伤',sRows('trib'),{cap:.5,real:Math.min(.5,B.trib||0)}),
shen:()=>sPt('神识上限',[{n:'本底',v:10},...sLv('shen',1,'每级 1'),...sRealm(S.bt*5),...sRows('shenCap',sn1)],{real:shenCap(),note:`已占用 ${shenUsed()}：${S.bt>2?'战傀与':''}战斗阵。`}),
power:()=>{const spl=S.spl.reduce((a,id)=>a+splLv(id)*3,0),bs=S.beasts.filter(b=>b.role==='fight').length;return sPt('战力',[...sLv('cult',2),...sLv('ti',2),...sLv('fa',2),...sR('招式熟练度',spl,`共 ${spl/3} 层，每层 3`),...sR('斩雷',wCutAtk()*3,'每点 3'),...sR('防御',aDef()*2,'每点 2'),...sRealm(S.bt*30),...sR('出战灵兽',bs*15,`${bs} 只`)],{v:fmt(power()),round:1,real:power()})},
el:e=>sPct(`${e}系伤害`,sPath('el_'+e),{real:wlEl('el_'+e),note:hasEl(e)?`身有${e}灵根，这一系另乘 ×${(1+RTB*(B.elx?2:1)).toFixed(2)}。`:''}),
men:m=>sPct(`${m}门伤害`,sPath('men_'+m),{real:wlEl('men_'+m),note:guHas(m)?`根骨同门，另乘 ×${guMen(m).toFixed(2)}。`:''}),
kw:k=>sPct(KWN[k]||k,[...sRows('kw_'+k),...(k==='crit'||k==='steal'?[]:sAff(k))],{real:(B['kw_'+k]||0)+(k==='crit'||k==='steal'?0:aff(k))}),
/* 技艺：经验倍率、速度、双倍、灵感 */
xp:k=>{const rb=rootB(k),W=buffOn('wudao');return {n:`${SK[k].n}${k==='cult'?'修为':'经验'}倍率`,v:'×'+(xpMul(k)*aidXk(k)).toFixed(2),add:[...sR('灵根同系',rb,isHundun()?'混沌灵根':(S.root.find(e=>ELEMSK[e].includes(k))||'')+'灵根'),...sRows(['xp_'+k,'xp_all'])].sort((a,b)=>b.v-a.v),min:.1,mul:[...(W?[{n:'悟道茶',v:1.5}]:[]),...(aidXk(k)>1?aidXR(ALLACT[S.act.id]):[])],real:xpMul(k)*aidXk(k)}},
spd:k=>{const t=S.tools[k]||0,pp=(B['spd_'+k]||0)+(B.spd_all||0),R=(1+pp)/(1-t*.1)/cutF(k);return {n:`${SK[k].n}速度`,v:sp1(R-1),add:sRows(['spd_'+k,'spd_all']),mul:[...(t?[{n:'工具',v:1/(1-t*.1),s:`${TOOLN[k][t]}，用时 -${t*10}%`}]:[]),...sCut(k).map(r=>({...r,v:1/r.v}))],real:R,note:'每个动作的熟练度还会再缩短它自己的用时。'}},
dbl:k=>sPct(`${SK[k].n}双倍产出`,sRows('dbl_'+k),{real:B['dbl_'+k]||0}),
yld:k=>{const l=B['low_'+k]||0,lr=sRows('low_'+k,n2);return sPct(`${SK[k].n}收获量`,sRows(k==='farm'?['farm','yld_farm']:'yld_'+k),{real:bfYld(k),note:`${l?`${k==='farm'?'每次收获':'低于当前境界的产物每次'}先加 ${n2(l)} ${k==='farm'?'株':'件'}（${lr.map(r=>`${r.n}${r.s?' '+r.s:''} +${n2(r.v)}`).join('、')}），再乘百分比。`:''}不满一件的零头攒着，攒够一件一起给。`})},
dblk:()=>sPct('斩妖双倍',sRows('dbl_kill'),{real:B.dbl_kill||0,note:'妖丹、妖材掉落时多给一份的几率；精魄、本源、灵髓不算。'}),
/* 某个动作每次的件数；灵田成熟时间、每次株数 */
yn:id=>{const a=ALLACT[id],k=a.sk,o=a.out&&Object.keys(a.out)[0],l=o&&lowAct(a)?B['low_'+k]||0:0,q=o?outN(a,o):1+bfYld(k);return {n:'每次收获',v:n2(q)+' 件',base:[{n:'动作本身',v:o?a.out[o]:1},...(l?sRows('low_'+k,n2):[])],unit:' 件',add:sRows('yld_'+k),real:q,note:'双倍另算；不满一件的零头攒着，攒够一件一起给。'}},
ft:s=>{const c=CROPS[s],pp=(B.spd_farm||0)+(B.spd_all||0);return {n:'成熟时间',v:tFmt(farmT(c)),base:[{n:'作物本身',v:c.t},...sRows('cuts_farm',v=>`-${n2(v)} 秒`).map(r=>({...r,v:-r.v}))],unit:' 秒',mul:[...sCut('farm'),...(pp?[{n:'速度 '+sp1(pp),v:1/(1+pp),s:''}]:[])],det:['速度来自',sRows(['spd_farm','spd_all'])],real:farmT(c)}},
fy:()=>({n:'每次收获',v:n2(farmQ())+' 株',base:[{n:'平均株数',v:4.5,s:'3 到 6 株'},...sRows('low_farm',n2)],unit:' 株',add:sRows(['farm','yld_farm']),mul:B.dbl_farm?[{n:'双倍',v:1+B.dbl_farm,s:pct(B.dbl_farm)+' 几率'}]:[],real:farmQ(),note:'施药渣另加五成。'}),
/* 某个动作 */
ax:id=>{const a=ALLACT[id],k=a.sk,u=k==='cult'?'修为':'经验',X=SX.xp(k),c=effChong(k),mul=[...(buffOn('wudao')?[{n:'悟道茶',v:1.5}]:[]),...aidXR(a)];if(c>1)mul.push({n:'重修旧路',v:c,s:'前世练到过的等级'});
 const b=axp(a);const o={n:`每次${u}`,base:[{n:'动作本身',v:b}],bn:'底数',add:X.add,min:0,mul,real:b*xpMul(k)*aidX(a)*c};
 const e=effXpEach(a);o.v=effN(e);if(k==='alch'&&a.out&&burnP(a)>0)o.note=`炸炉时几乎没有经验，按成功率 ${pct(1-burnP(a))} 折算后平均 ${effN(e)}。`;return o},
at:id=>{const a=ALLACT[id],k=a.sk,t=S.tools[k]||0,m=mlv(id),pp=(B['spd_'+k]||0)+(B.spd_all||0),mul=[];if(t)mul.push({n:'工具',v:1-t*.1,s:TOOLN[k]&&TOOLN[k][t]});if(m)mul.push({n:'熟练度',v:1-mSpd(m),s:`${m} 级，用时 -${pct(mSpd(m))}`});mul.push(...sCut(k));if(pp)mul.push({n:'速度 '+sp1(pp),v:1/(1+pp),s:''});
 return {n:'每次用时',v:dur(a)>=100?tFmt(dur(a)):dur(a).toFixed(2)+' 秒',base:[{n:'动作本身',v:a.t},...sRows('cuts_'+k,v=>`-${n2(v)} 秒`).map(r=>({...r,v:-r.v}))],unit:' 秒',mul,det:['速度来自',sRows(['spd_'+k,'spd_all'])],real:dur(a)}},
ab:id=>{const a=ALLACT[id],d=burnBase(a),r=Math.min(BURN.redMax,B.burnRed||0),mul=[];if(mlv(id))mul.push({n:'熟练度',v:mBurn(a),s:`${mlv(id)} 级，炸炉 -${pct(1-mBurn(a))}`});if(r)mul.push({n:'炸炉减免',v:1-r});
 return {n:'炸炉率',v:sp1(burnP(a)).slice(1),base:[{n:'丹方难度',v:d,s:`炼丹 ${L('alch')} 级，丹方 ${a.lv} 级，高一级少 ${pct(BURN.lv)}，最多 ${pct(BURN.max)}`}],pctBase:1,mul,det:['减免来自',sRows('burnRed')],note:`炸炉率的底最多 ${pct(BURN.max)}；各种减免合计最多减掉 ${pct(BURN.redMax)}。`,real:burnP(a)}},
/* 灵兽、傀儡、法宝 */
ba:u=>{const b=S.beasts.find(x=>x.u===+u),q=1+(ylqOn(b.sp,1)?.1:0)+(ylqOn(b.sp,4)?.15:0);return {n:`${bName(b)} · 攻`,v:n2(bAtk(b)),base:[{n:'本底',v:6},{n:'妖兽原本的攻击',v:(MONM[b.sp].ba||MONM[b.sp].atk)*.3,s:'取三成'}],add:sRows('beast'),mul:[{n:'等级',v:1+b.lv*.08,s:`${b.lv} 级`},...(b.tier?[{n:'进化',v:1+b.tier*.6,s:['凡兽','灵兽','妖兽','圣兽','神兽'][b.tier]}]:[]),{n:'境界',v:balV(BAL.beast),s:realmName()},...(b.old&&b.old.atk?[{n:'雷劫血脉',v:b.old.atk,s:'以前进化所得'}]:[]),...(q>1?[{n:'契约',v:q}]:[])].filter(m=>m.v!==1),real:bAtk(b)}},
bh:u=>{const b=S.beasts.find(x=>x.u===+u);return {n:`${bName(b)} · 血`,v:fmt(bMaxHp(b)),round:1,base:[{n:'本底',v:40},{n:'妖兽原本的气血',v:(MONM[b.sp].bh||MONM[b.sp].hp)*.15,s:'取一成五'}],mul:[{n:'等级',v:1+b.lv*.1,s:`${b.lv} 级`},...(b.tier?[{n:'进化',v:1+b.tier*.6,s:['凡兽','灵兽','妖兽','圣兽','神兽'][b.tier]}]:[]),...(ylqOn(b.sp,2)?[{n:'契约',v:1.15}]:[])],real:bMaxHp(b)}},
pe:u=>{const p=S.pups.find(x=>x.u===+u),t=pupEff(p),nm=p.kind==='dz'?'亲传弟子修为':p.kind==='yy'?'元婴品阶':p.kind==='avatar'?'身外化身':'傀儡品阶',own=!['dz','yy','avatar'].includes(p.kind);return sPct(`${pupName(p)} · 效率`,[{n:nm,v:own?PUPE[p.tier]:t,s:own?PUPN[p.tier]:''},...(own?sRows('pupEff'):[]),...(klMul(p)>1?[{n:'口粮',v:pupEff0(p)*KLB,s:'出活 +25%'}]:[])],{v:pct(t),real:t,note:'本体出活速度的倍数。'})},
g:u=>{const g=gearOf(+u),b=GEAR[g.b],tb=tierBase(g),st=gStat(g),N=[...(/^(weapon|hand|ring)$/.test(b.slot)?[['atk','斩雷']]:[]),['def','防'],['hp','血'],['eva','身法']],f=(k,v)=>k==='eva'?hN(v*EVK):sn1(v);
 const mul=[...(g.q?[{n:'品质',v:1+.1*g.q,s:QN[g.q]}]:[]),...(b.rw===2?[{n:'随境界成长',v:.3+.175*S.bt,s:realmName()}]:[]),...(g.jl?[{n:'劫淬',v:1+.08*g.jl,s:`${g.jl} 次`}]:[]),...(g.jx?[{n:'祭炼',v:1+jxK()*g.jx,s:`${g.jx} 层，每层 ${sp1(jxK())}`}]:[])],m=mul.reduce((a,x)=>a*x.v,1);
 return {n:gName(g),v:`${GSLOTN[b.slot]} · ${['','一','二','三','四','五','六'][gT(g)]}阶`,free:1,rows:N.filter(([k])=>st[k]).map(([k,n])=>({n,h:`${f(k,st[k]/m)} → <b>${f(k,st[k])}</b>`})),dmg:gHasD(g.b)?[wlG(g),gDmgRows(g),gAtkI(g)+gAtkN(g)]:null,bn:'本底 → 现在',/* 只加攻击点数的（兵器）没有别的项可乘，不写倍率 */mul:N.some(([k])=>st[k])?mul:[],muln:'倍率（防御、气血、斩雷这些都乘）',calc:N.some(([k])=>st[k])?m:1,real:(()=>{const k=N.find(([k])=>st[k]&&tb[k]);return k?st[k[0]]/tb[k[0]]:1})(),mk:gMkRows(g),acc:gAccRows(g),note:g.t&&g.t!==b.tier?`升到${['','一','二','三','四','五','六'][g.t]}阶，本底已换成新阶的。`:''}},
/* 装备合计 */
gs:k=>{if(k==='accfa'||k==='accwu'){const fa=k==='accfa',r=gAccSum(fa);return sPt('装备 · '+wlSN(fa)+'准头',r,{real:sSum(r),note:`发冠两种准头都加，法器加法术，护腕加武技。升品、升阶${S.bt?'、祭炼':''}往上加。`})}
 if(k==='fa'||k==='wu'){const fa=k==='fa';return sPt('装备 · '+wlSN(fa)+'攻击',sAtk(fa),{real:wlPt(fa),note:`九路一样多。${wlSN(fa)}看${fa?'兵器、法器、玉佩':'兵器、护腕、灵戒'}，升品、升阶${S.bt?'、祭炼':''}往上加。`})}
 const N={atk:'斩雷',def:'防御',hp:'气血',eva:'身法'}[k],m=k==='eva'?EVK:1;return sPt('装备 · '+N,sGear(k).map(r=>({...r,v:r.v*m})),{real:gSum(k)*m})},
/* 一招的单次伤害（和招式页显示的估算同一套） */
mv:id=>{const x=SPLM[id],lv=splLv(id),wu=x.k==='wu',mul=[{n:'境界',v:di(!wu),s:realmName()+'，九路同一个数'},{n:wu?'炼体':'炼法',v:wu?tiLv():faLv(),s:`${L(wu?'ti':'fa')} 级，每级 +3%`},{n:'熟练度',v:layK(lv),s:`${LAYERN[lv]}，每层 +${pct(BAL.lay)}`}],
 base=[{n:x.d9==='火'?'每层灼烧的威力':x.dz?'只接过一种时的威力':'招上写的威力',v:x.dmg}],add=wu?sRows('melee'):[...sRows('spell'),...(x.soul?sRows('soul'):[])];
 if(x.dz)mul.push({n:x.dz==='wx'?'五系都接过':'四门都打中过',v:dzAll(x),s:`每多一种 ×${BAL.dz[x.dz].m}`},{n:x.dz==='wx'?'各系灵根与伤害':'各门根骨与伤害',v:dzOwn(x),s:'几种取平均'});
 else if(wu){const p=menOf(x),gm=guMen(p),el=(B.wuElDmg||0)+(B['men_'+p]||0);if(gm>1)mul.push({n:'根骨同门',v:gm,s:p});if(el)mul.push({n:`${p}门伤害`,v:1+el,s:sNames(Object.fromEntries(sRows(['men_'+p,'wuElDmg']).map(r=>[r.n,r.v])),sp1)})}
 else if(FA5.includes(x.el)){const el=B['el_'+x.el]||0;if(hasEl(x.el))mul.push({n:'灵根同系',v:1+RTB*(B.elx?2:1),s:x.el});if(el)mul.push({n:`${x.el}系伤害`,v:1+el,s:sNames(Object.fromEntries(sRows('el_'+x.el).map(r=>[r.n,r.v])),sp1)})}
 mul.push(...cxRow(x),...sWl(!wu,wlSpP(x)));
 return {n:x.n,v:'约 '+fmt(splDmg(x)),round:1,real:splDmg(x),base,add,mul:mul.filter(m=>m.v!==1),note:'打中时再乘元素链或破绽、五行克制。'}},
};

/* 这件法宝让准头、身法变多少（已折好） */
/* 发冠两种都加，法器加法术，护腕加武技 */const ACCI={head:'hit',off:'hitfa',hand:'hitwu'},gAccN=g=>({head:'准头',off:'法术准头',hand:'武技准头'})[GEAR[g.b].slot];
/* 身上法宝给的准头，连特殊法宝自带的 */const gAccSum=fa=>SLOTS.flatMap(sl=>{const g=eqG(sl);if(!g)return [];const b=GEAR[g.b];return sR(GSLOTN[sl],(sl==='head'||sl===(fa?'off':'hand')?gAcc(g):0)+((b.yb||{}).acc||0)+((b.fx||{}).acc||0),gName(g))});
const gAccRows=g=>{const st=gStat(g),b=GEAR[g.b],q=gAcc(g),x=((b.yb||{}).acc||0)+((b.fx||{}).acc||0),e=(st.def||0)*1.5+(st.eva||0)+((fxTier(g,b.yb)||{}).eva||0)+((fxTier(g,b.fx)||{}).eva||0);return [...(q?[[asi(ACCI[b.slot])+gAccN(g),'+'+hN(q)]]:[]),...(x?[[asi('hit')+'自带准头','+'+hN(x)]]:[]),...(e?[[asi('eva')+'身法','+'+hN(e*EVK)]]:[])]};
/* 铭刻两行：高级法宝自带的那一路，和现在铭的那一路；改铭后自带的不丢 */
const gMkRows=g=>{const sl=GEAR[g.b].slot,own=mkOwn(g),now=gMk(g),d=p=>`${sigIc(p)} ${p} · ${mkTxt(sl,p)}${knowPath(p)?mkUsed().has(p)?'':`（顺序里没有${p}${FA5.includes(p)?'系法术':'门武技'}，没生效）`:`（${ownPath(p)?'还不会这一路的招':'没有这一路的灵根根骨'}，没生效）`}`;return [...(own&&now!==own?[['自带',`${sigIc(own)} ${own}，随时切回`]]:[]),...(now?[[now===own?'自带':'现铭',d(now)]]:[])]};
/* 画出来：每行右边是数值，底下一条细线是占比 */
function stRow(r,f,mx,cls){const w=mx?Math.max(3,Math.abs(r.v)/mx*100):0;return `<div class="srr ${cls||''}${r.v<0?' neg':''}"><span>${r.n}${r.s?`<small>${r.s}</small>`:''}</span><b>${f(r.v)}</b>${mx?`<i style="width:${w.toFixed(0)}%"></i>`:''}</div>`}
function stSec(t,rows,f,right,max=12){if(!rows.length)return '';let L=rows;if(rows.length>max){const c=[...rows].sort((a,b)=>Math.abs(b.v)-Math.abs(a.v)),k=new Set(c.slice(0,max-1)),rest=c.slice(max-1);L=rows.filter(r=>k.has(r)).concat({n:`其余 ${rest.length} 项`,v:sSum(rest),s:rest.map(r=>r.n).join('、')})}
 const mx=L.length>1?Math.max(...L.map(r=>Math.abs(r.v))):0;return `<div class="tts srh"><span>${t}</span>${right?`<b>${right}</b>`:''}</div>${L.map(r=>stRow(r,f,mx)).join('')}`}
function stHtml(o){const pb=o.pctBase?v=>sp1(v).replace('+',''):v=>sn1(v)+(o.unit||'');let h=tpH(o.n,`<b class="srv">${o.v}</b>`);
 if(o.dmg)h+=`<div class="tts srh"><span>${o.dmg[2]}</span><b>${atP(o.dmg[0])}</b></div>${o.dmg[1].map(r=>tpR(r[0],atP(r[1]))).join('')}`;
 if(o.rows&&o.rows.length)h+=`<div class="tts srh"><span>${o.bn}</span></div>${o.rows.map(r=>`<div class="srr"><span>${r.n}</span><span>${r.h}</span></div>`).join('')}`;
 if(o.base)h+=stSec(o.bn||(o.add||o.mul?'底数':'来源'),o.base,pb,o.base.length>1&&(o.add||o.mul||o.tot)?pb(sSum(o.base)):'');
 if(o.add&&o.add.length)h+=stSec(o.sumOnly?'来源':'加成',o.add,sp1,!o.sumOnly&&o.add.length>1?sp1(sSum(o.add)):'');
 if(o.mul&&o.mul.length)h+=`<div class="tts srh"><span>${o.muln||'再乘'}</span></div>${o.mul.map(r=>stRow(r,sx1,0,'mu')).join('')}`;
 if(o.det&&o.det[1].length)h+=stSec(o.det[0],o.det[1],sp1);
 if(!o.rows&&!(o.base||[]).length&&!(o.add||[]).length&&!(o.mul||[]).length)h+=tpP('暂无来源','dim');
 if(o.cap!=null){const raw=o.base?sSum(o.base):sSum(o.add);h+=tpP(`上限 ${sp1(o.cap).slice(1)}${raw>o.cap+1e-9?`，已到顶（溢出 ${sp1(raw-o.cap).slice(1)}）`:''}`,'dim')}
 if(o.mk&&o.mk.length)h+=`<div class="tts srh"><span>铭刻</span></div>${o.mk.map(r=>tpR(r[0],r[1],r[2])).join('')}`;
 if(o.acc&&o.acc.length)h+=`<div class="tts srh"><span>命中与躲闪</span></div>${o.acc.map(r=>tpR(r[0],r[1])).join('')}`;
 return h+tpP(o.note||'','dim')}
const stGet=k=>{const i=k.indexOf(':'),f=SX[i<0?k:k.slice(0,i)];return f?f(i<0?'':k.slice(i+1)):null};
TIPS.st=k=>{const o=stGet(k);return o?stHtml(o):''};
/* 左栏悬停里附一段：经验与速度分别来自哪里（只列大类） */
const stBrief=k=>{const line=(t,L)=>L.length?tpP(`${t}：${L.map(r=>`${r.n} ${sp1(r.v)}`).join('、')}`,'dim'):'';return line('经验来自',SX.xp(k).add)+line('速度来自',sRows(['spd_'+k,'spd_all']))+(NOOUT.includes(k)?'':line('双倍来自',sRows('dbl_'+k))+line('收获量来自',sRows(k==='farm'?['farm','yld_farm']:'yld_'+k)))};

/* ---------- 战斗属性图标（16×16，每个属性一个轮廓） ---------- */
const ASI={hp:MSI.hp,def:MSI.def,atk:MSI.atk,spd:MSI.spd,
mp:'<path d="M8 1.2c3 3.8 4.6 6.2 4.6 8.4a4.6 4.6 0 0 1-9.2 0C3.4 7.4 5 5 8 1.2z" fill="#5aa9f0"/><path d="M5.6 9.8A2.5 2.5 0 0 0 7.8 12.3" stroke="#dff0ff" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
zy:'<path d="M8.3 1c.6 2.7 3.9 4 3.9 7.9A4.2 4.2 0 0 1 8 13.2a4.2 4.2 0 0 1-4.2-4.3c0-1.9 1-3 1.7-4 .4 1 .9 1.5 1.5 1.7C6.7 4.5 7 2.5 8.3 1z" fill="#ff8a3a"/><path d="M8 13.2a2 2 0 0 1-2-2.1c0-1.4 1.2-1.9 1.8-3.2 1 1 2.2 1.9 2.2 3.2a2 2 0 0 1-2 2.1z" fill="#ffe08a"/>',
melee:'<path d="M3 6.5h10v3.7a3.3 3.3 0 0 1-3.3 3.3H6.3A3.3 3.3 0 0 1 3 10.2z" fill="#e8b06a"/><path d="M3 6.5V5a1.2 1.2 0 0 1 2.5 0M5.5 6.5V4a1.2 1.2 0 0 1 2.5 0v2.5M8 6.5V4a1.2 1.2 0 0 1 2.5 0v2.5M10.5 6.5V5A1.2 1.2 0 0 1 13 5v1.5" fill="#e8b06a" stroke="#6a4420" stroke-width=".7"/><path d="M4 9.5h5" stroke="#6a4420" stroke-width="1"/>',
spell:'<path d="M8 1l1.6 5.4L15 8l-5.4 1.6L8 15l-1.6-5.4L1 8l5.4-1.6z" fill="#b99aff"/><circle cx="8" cy="8" r="1.7" fill="#fff"/>',
wu:'<path d="M2 2l9 9M14 2L5 11" stroke="#d8e4e8" stroke-width="1.9" stroke-linecap="round"/><path d="M9.5 12.5l3-3M3.5 9.5l3 3" stroke="#c9a46a" stroke-width="1.7" stroke-linecap="round"/><path d="M12 12l2 2M4 12l-2 2" stroke="#c9a46a" stroke-width="1.7" stroke-linecap="round"/>',
dmg:'<path d="M8 1l4 4.5H9.7V10H6.3V5.5H4z" fill="#ff7a5a"/><path d="M3.5 12h9M5 14.5h6" stroke="#ff7a5a" stroke-width="1.5" stroke-linecap="round"/>',
tf:'<circle cx="8" cy="8" r="6.4" fill="#e8f0ee"/><path d="M8 1.6a6.4 6.4 0 0 1 0 12.8 3.2 3.2 0 0 1 0-6.4 3.2 3.2 0 0 0 0-6.4z" fill="#2f6b5a"/><circle cx="8" cy="4.8" r="1.1" fill="#2f6b5a"/><circle cx="8" cy="11.2" r="1.1" fill="#e8f0ee"/>',
red:'<path d="M2 4h12M2 8h12M2 12h12" stroke="#8fb0a8" stroke-width="3"/><path d="M6 2.5v3M10.5 6.5v3M6 10.5v3" stroke="#22302e" stroke-width="1.1"/>',
hit:'<circle cx="8" cy="8" r="5.6" fill="none" stroke="#f2b632" stroke-width="1.5"/><path d="M8 .8v4M8 11.2v4M.8 8h4M11.2 8h4" stroke="#f2b632" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="8" r="1.4" fill="#ff7a5a"/>',
/* 你的两种准头：准星里一颗法星、一把剑，和总的准头分得开 */hitfa:'<circle cx="8" cy="8" r="5.6" fill="none" stroke="#b99aff" stroke-width="1.5"/><path d="M8 .8v3M8 12.2v3M.8 8h3M12.2 8h3" stroke="#b99aff" stroke-width="1.5" stroke-linecap="round"/><path d="M8 4.4l1 2.600 2.600 1-2.600 1-1 2.600-1-2.600-2.600-1 2.600-1z" fill="#f0e6ff"/>',
hitwu:'<circle cx="8" cy="8" r="5.6" fill="none" stroke="#f2b632" stroke-width="1.5"/><path d="M8 .8v3M8 12.2v3M.8 8h3M12.2 8h3" stroke="#f2b632" stroke-width="1.5" stroke-linecap="round"/><path d="M10.800 5.200L6.600 9.400" stroke="#e4eef2" stroke-width="1.700" stroke-linecap="round"/><path d="M5.400 8.400l2.200 2.200M6 10l-1 1" stroke="#c9a46a" stroke-width="1.400" stroke-linecap="round"/>',
/* 法术攻击、武技攻击（v0.222）：一把往上指的法杖、一把往上指的剑，都带向上的小箭头，和准头、伤害分得开 */atkf:'<path d="M3 14.500L8.600 7.200" stroke="#a8763a" stroke-width="1.900" stroke-linecap="round"/><circle cx="9.900" cy="5" r="3.100" fill="#b99aff" stroke="#f0e6ff" stroke-width="1"/><path d="M13.600 14V9.400M11.900 11l1.700-1.900 1.700 1.900" stroke="#ffd76a" stroke-width="1.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
atkw:'<path d="M9.600 1.200l1.200 2-5.600 7.300-1.500-1.200z" fill="#e4eef2" stroke="#5f7f8f" stroke-width=".7"/><path d="M2.600 8.300l3.800 3" stroke="#e2483a" stroke-width="1.700" stroke-linecap="round"/><path d="M4 10.500l-2.200 3" stroke="#a8763a" stroke-width="1.900" stroke-linecap="round"/><path d="M13.200 14V8.600M11.300 10.300l1.900-2 1.900 2" stroke="#ffd76a" stroke-width="1.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
eva:'<path d="M4 2h4.5v6l4.5 2.2c.8.4 1 1 1 2.3H4z" fill="#7fd0b8"/><path d="M4 14h10" stroke="#cfeee4" stroke-width="1.3" stroke-linecap="round"/>',
dodge:'<path d="M1.5 5.5h8a2 2 0 1 0-2-2M1.5 8.5h11a2 2 0 1 1-2 2M1.5 11.5h5.5a1.6 1.6 0 1 1-1.6 1.6" stroke="#9fe0f0" stroke-width="1.4" fill="none" stroke-linecap="round"/>',
crit:'<path d="M8 .8l1.7 3.9 3.9-1.7-1.6 3.9L15.5 8l-3.5 1.4 1.6 3.7-3.9-1.6L8 15.2l-1.6-3.7-3.9 1.6 1.6-3.7L.5 8l3.6-1.1L2.5 3l3.9 1.7z" fill="#ffc94a"/><path d="M8 5v3.8M8 10.3v.9" stroke="#7a3a10" stroke-width="1.7" stroke-linecap="round"/>',
critDmg:'<path d="M8 .8l1.7 3.9 3.9-1.7-1.6 3.9L15.5 8l-3.5 1.4 1.6 3.7-3.9-1.6L8 15.2l-1.6-3.7-3.9 1.6 1.6-3.7L.5 8l3.6-1.1L2.5 3l3.9 1.7z" fill="#ff7a4a"/><path d="M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2" stroke="#fff0d8" stroke-width="1.6" stroke-linecap="round"/>',
steal:'<path d="M2 3c1.6 1 3 1.4 6 1.4S12.4 4 14 3c0 3-1 5-2.6 5.7L10.3 13 8.8 9.2H7.2L5.7 13 4.6 8.7C3 8 2 6 2 3z" fill="#f4eee4"/><path d="M10.3 13.2c.8 1 .8 2-.1 2s-.9-1 .1-2z" fill="#e2483a"/><path d="M5.7 12.2c1 1.3 1 2.6-.1 2.6s-1-1.3.1-2.6z" fill="#e2483a"/>',
cdr:'<path d="M3.5 1.5h9M3.5 14.5h9" stroke="#c9a46a" stroke-width="1.6" stroke-linecap="round"/><path d="M4.7 2.5h6.6c0 3-2.3 4-2.3 5.5s2.3 2.5 2.3 5.5H4.7C4.7 10.5 7 9.5 7 8S4.7 5.5 4.7 2.5z" fill="#cfe7f0"/><path d="M5.5 13.3c.3-1.5 1.5-2 2.5-2.8 1 .8 2.2 1.3 2.5 2.8z" fill="#e8b84a"/>',
mpSave:'<path d="M8 1.2c3 3.8 4.6 6.2 4.6 8.4a4.6 4.6 0 0 1-9.2 0C3.4 7.4 5 5 8 1.2z" fill="none" stroke="#7fc4ff" stroke-width="1.3"/><path d="M5.7 9.5h4.6" stroke="#7fc4ff" stroke-width="1.7" stroke-linecap="round"/>',
flow:'<path d="M2.5 8a5.5 5.5 0 0 1 9.7-3.5M13.5 8a5.5 5.5 0 0 1-9.7 3.5" stroke="#7fc4ff" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M12.9 1.7v3.4H9.5M3.1 14.3v-3.4h3.4" stroke="#7fc4ff" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="8" r="1.9" fill="#5aa9f0"/>',
bossDmg:'<path d="M2 1.5c0 2.5.8 3.5 2 4.2M14 1.5c0 2.5-.8 3.5-2 4.2" stroke="#e8d9a8" stroke-width="1.9" fill="none" stroke-linecap="round"/><path d="M3.3 7.5a4.7 4.7 0 0 1 9.4 0c0 2-.9 2.7-1.7 3.3v2.7H5v-2.7c-.8-.6-1.7-1.3-1.7-3.3z" fill="#d9614f"/><circle cx="6.2" cy="8" r="1.1" fill="#22120e"/><circle cx="9.8" cy="8" r="1.1" fill="#22120e"/>',
mobDmg:'<ellipse cx="8" cy="10.6" rx="3.6" ry="3" fill="#d9a07a"/><ellipse cx="3.3" cy="7.2" rx="1.4" ry="1.9" fill="#d9a07a"/><ellipse cx="6.3" cy="4.2" rx="1.4" ry="2" fill="#d9a07a"/><ellipse cx="9.7" cy="4.2" rx="1.4" ry="2" fill="#d9a07a"/><ellipse cx="12.7" cy="7.2" rx="1.4" ry="1.9" fill="#d9a07a"/>',
drop:'<path d="M5.5 4.5h5C13 6.5 14 9 14 11c0 2-1.5 3.2-6 3.2S2 13 2 11c0-2 1-4.5 3.5-6.5z" fill="#b98a4a"/><path d="M5 1.5l1.2 2.5h3.6L11 1.5 9.5 2.3 8 1.3 6.5 2.3z" fill="#d9b07a"/><path d="M5.2 4.5h5.6" stroke="#5a3a1a" stroke-width="1.3"/><circle cx="8" cy="9.7" r="1.7" fill="#ffd76a"/>',
shen:'<path d="M1 8s2.7-4.7 7-4.7S15 8 15 8s-2.7 4.7-7 4.7S1 8 1 8z" fill="#e8dcff"/><circle cx="8" cy="8" r="2.9" fill="#8a5ad8"/><circle cx="8" cy="8" r="1.2" fill="#1a1030"/>',
rm:'<path d="M1.500 14h13L8 2z" fill="#5a4a8a"/><path d="M4 10h8M5.700 7h4.600" stroke="#c8b0ff" stroke-width="1.300"/><path d="M8 2l1.700 3.200H6.300z" fill="#ffe08a"/>',
trib:'<path d="M9.5 1L3 9h4l-1 6 6.5-8.5h-4z" fill="#b78aff"/>'};
const asi=k=>`<svg viewBox="0 0 16 16" class="msi asi" aria-hidden="true">${(ASI[k]||ASI.dmg)}</svg>`;
SX.flow=()=>{const b=mpBudget();return {n:'灵力运转',v:b.ls.length?`${b.net>=0?'+':''}${b.net.toFixed(2)}/秒`:'不耗灵',base:[{n:'战斗中回灵',v:b.rg,s:`灵力上限的 ${pct(MPB.rg)}，再乘回灵加成`},...b.ls.map(([n,c,v])=>({n,v:-v,s:`每次 ${n2(c)}`}))],bn:'每秒进出',real:b.net,note:!b.ls.length?'没装耗灵法术。':b.net>=0?'回灵跟得上法术消耗。':`灵力见底后，约放得出 ${mpCheng(b.out)}，其余由基础战法顶上。`}};
/* 根底：直接属性，常驻展开；每格一个图标，悬停看来源 */
function statsPanel(){const T=(k,ic,n,v,z)=>`<div class="gdt${z?' z':''}" data-tipk="st:${k}">${ic}<span>${n}</span><b>${v}</b></div>`,A=(k,n)=>{const o=SX[k]();return T(k,asi(k),n||o.n,o.v,o.sumOnly&&!sSum(o.add))};
 const els=ELS.map(e=>T('el:'+e,elDot(e),`${e}系伤害`,sp1(B['el_'+e]||0),!B['el_'+e])),men=MENS.map(m=>T('men:'+m,mvi({拳:'fist',掌:'palm',腿:'kick',剑:'sword'}[m],SIGN[m][1]),`${m}门伤害`,sp1((B['men_'+m]||0)+(B.wuElDmg||0)),!B['men_'+m]&&!B.wuElDmg)),
 kws=Object.keys(KWN).filter(k=>(B['kw_'+k]||0)+(k==='crit'||k==='steal'?0:aff(k))).map(k=>T('kw:'+k,KWG[k]?mvi(...KWG[k]):asi(k),KWN[k],SX.kw(k).v));
 const G=(n,c)=>`<div class="gdg"><h4>${n}</h4><div class="gdts">${c.join('')}</div></div>`;
 return `<div class="cfg gd"><div class="cfgh"><b>根底</b>${stv('power','战力 '+power())}</div>
${G('护身',[A('hp'),A('red'),A('def'),T('eva',asi('eva'),'身法',hN(myEva())),A('dodge'),A('steal')])}
${G('出手',[A('atkf'),A('atkw'),A('dmg'),T('rm',asi('rm'),'本境界',SX.rm().v),A('wu'),A('spell'),T('acc:fa',asi('hitfa'),'法术准头',hN(hitAcc(true))),T('acc:wu',asi('hitwu'),'武技准头',hN(hitAcc(false))),A('crit'),A('critDmg'),A('bossDmg'),A('mobDmg','斩妖增伤')])}
${G('运转',[A('mp'),A('flow'),A('mpSave'),A('zy'),A('cdr'),...(gateOk('shen')?[A('shen')]:[]),A('trib'),A('drop'),dunTile(),svTile(),...(B.dbl_kill?[T('dblk',bfi('d'),'斩妖双倍',pct(B.dbl_kill))]:[])])}
${G('五行与武门',[...els,...men])}${kws.length?G('附带效果',kws):''}</div>`}
const KWG={burn:['ball','#ff8a3a'],freeze:['shard','#bfe6ff'],thunder:['bolt','#ffe07a'],poison:['vine','#7fcf7a'],reflect:['ring','#7fb8f0'],combo:['thread','#f2d36b'],stun:['soul','#c890ff'],devour:['blood','#e2483a'],pierce:['palm','#d9b07a']};
const mvi=(k,c)=>`<svg viewBox="0 0 32 32" class="msi" aria-hidden="true">${MVG[k](c)}</svg>`;
