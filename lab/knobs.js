/* 平衡实验室：能改的数。每一个都直接指到游戏数据里那一格，改了就是真改，后台线程和「亲手打」用同一份。
   LK[id] = {id, g 大类, s 小组, p 哪一路, bt 哪个境界（-1 全境界通用）, n 名字, ic 图标, tip 悬停说明, u 单位, get, set, lo, hi, st 步长, off 暗系数关掉时的值}
   游戏改了数据结构、某一格找不到，那一个就不出现，不会报错。 */
/* 两个大招的图标 */const LABIC={wx:moveIcon(SPLM.dz_wx),ww:moveIcon(SPLM.dz_ww)};
const LKB=[],labRealm=b=>LKB.forEach(([o,k,t])=>{o[k]=t[b]}),LK={},LKG=[['mv','招式','sword'],['path','各路机制','flame'],['mix','搭配','ring'],['gear','装备丹药','robe'],['mon','妖兽首领','horn']];
(()=>{const N9=['金','水','木','火','土','拳','掌','腿','剑'],BN=['炼气','筑基','金丹','元婴','化神'],ex=f=>{try{return f()}catch(e){return undefined}};
const pathIc=p=>LFA.includes(p)?elDot(p):mvi(MENIC[p],SIGN[p][1]),LFA=['金','水','木','火','土'];
const r4=x=>+x.toFixed(4);
/* 登记一格：o[k] 是原数。to/fr 把原数换成界面上的数、再换回去 */
const K=(id,o,k,m)=>{if(!o||typeof o[k]!=='number'||!isFinite(o[k]))return;const to=m.to||(x=>x),fr=m.fr||(x=>x),v=r4(to(o[k])),pc=m.u==='%';
 LK[id]={bt:-1,p:'',s:'',tip:'',u:'',...m,id,v,get:()=>to(o[k]),set:x=>{o[k]=fr(x)},lo:m.lo??0,hi:m.hi??Math.max(pc?.1:v<1?1:2,+(v*3).toPrecision(2)),st:m.st??(pc?(v<.02?.0005:v<.2?.005:.01):v>=200?10:v>=20?1:v>=3?.1:.05),org:o[k]};return LK[id]};
/* 每个境界各写各的数：摆人时按境界把那一格换上（labRealm）。游戏里现在五个境界共用一个数，所以开头五个都一样 */
const KB=(id,o,k,m)=>{if(!o||typeof o[k]!=='number'||!isFinite(o[k]))return;const t=Array(5).fill(o[k]),to=m.to||((x,b)=>x),fr=m.fr||((x,b)=>x);LKB.push([o,k,t]);for(let b=m.rq||0;b<5;b++)K(id+'.'+b,t,b,{...m,bt:b,to:x=>to(x,b),fr:x=>fr(x,b)})};
/* ---------- 招式 ---------- */
BAL.di.forEach((_,b)=>K('di.'+b,BAL.di,b,{g:'mv',s:'招式的底',p:'',bt:b,n:'本境界的底',ic:asi('dmg'),u:'x',lo:0,hi:200,st:.05,tip:'每一招的实际威力 = 招上写的威力 × 这个数，九路共用。下面每一招都标出了乘好的实际威力，不用自己再乘'}));
K('wq',BAL,'wq',{g:'mv',s:'招式的底',p:'',n:'兵器给武技加',ic:slotSafe('weapon'),u:'%',hi:.02,st:.0005,tip:'兵器每点攻击给武技加百分之几。0.63% 时，一把兵器和同阶的法器给法术的差不多'});
/* 不在九路里的四招：法术那三招五系法修都看得到，驭兽吼四门武修都看得到 */const XL={hunbao:'法',shehun:'法',lingbao:'法',shouhou:'武'};
SPL.filter(x=>!x.gone&&!x.dodge&&!x.demon&&!x.d9&&!x.dz&&(!x.tong||XL[x.id])).forEach(x=>{const xl=XL[x.id],p=xl||(x.k==='wu'?x.men:x.el),b=rSpl(x.id);if(!xl&&!N9.includes(p))return;const m={g:'mv',s:x.n,mv:x.id,p,rq:b,ic:moveIcon(x),...(xl?{xl:1}:{})},mp=()=>{if(x.k==='fa'&&Array.isArray(x.cost))x.cost.forEach((_,b)=>b<(m.rq||0)?0:K(`mv.${x.id}.cost.${b}`,x.cost,b,{...m,bt:b,n:'灵力消耗',lo:1,st:5,tip:'放一次花多少灵力（炼法满级时，没算省灵力的加成）。游戏里一招最多只收灵力上限的六成，填得再高也按六成收'}))};
 if(x.aux){(x.v||[]).forEach((_,i)=>K(`mv.${x.id}.v${i}`,x.v,i,{...m,n:'效果',bt:i+1,u:'%',tip:auxTip(x)}));if(x.n2)K(`mv.${x.id}.n2`,x,'n2',{...m,n:'管几招',st:1,hi:8,tip:'接下来几招吃到这个效果'});K(`mv.${x.id}.cd`,x,'cd',{...m,n:'出手用时',u:'s',to:v=>v/ORD.d,fr:v=>v*ORD.d,lo:.2,hi:4,st:.05,tip:'放完这一招要等多久才轮到下一招（没算加成）'});mp();return}
 KB(`mv.${x.id}.dmg`,x,'dmg',{...m,n:'威力',hi:Math.max(100,Math.round(x.dmg*3/10)*10),tip:''+(x.id==='lingbao'?'放的时候再乘「灵力剩几成 + 0.5」：灵力满是 ×1.5，见底是 ×0.5。':'')+'这一招自己写着的威力，下面标的「实际威力」是乘过本境界的底以后的数。练层、修行等级和装备的加成另算。这里每个境界各改各的'});
 K(`mv.${x.id}.cd`,x,'cd',{...m,n:'出手用时',u:'s',to:v=>v/ORD.d,fr:v=>v*ORD.d,lo:.2,hi:4,st:.05,tip:'放完这一招要等多久才轮到下一招（没算加成）'});
 {const T={火:['灼烧','',Math.max(1,Math.floor(((x.kw||{}).burn||0)+1))],木:['中毒','',1],水:['寒气','',WUK.chillN],土:['护盾','份',1],拳:['震伤','',1],掌:['破甲','',1],腿:['失衡','',WUK.tuiN],剑:['剑痕','',1]}[p];
  if(T&&!LABV.miss.includes('一次叠几层')){LABV.sn[x.id]=0;const q=p==='腿'?WUK.tuiN:1;K(`mv.${x.id}.st`,LABV.sn,x.id,{...m,n:'一次叠几层',u:'n',to:v=>T[2]+v*q,fr:v=>(v-T[2])/q,lo:0,hi:Math.max(6,T[2]*3),st:.1,tip:p==='土'?'打中一次凝几份护盾，一份多厚看「各路机制」':`打中一次给妖兽叠几层${T[0]}。带小数的会攒着，凑够一层再给。专精、第一次多叠的另算`})}
  if(p==='剑'&&!LABV.miss.includes('每招几点剑意')){LABV.jy[x.id]=5;K(`mv.${x.id}.jy`,LABV.jy,x.id,{...m,n:'几点剑意',u:'n',lo:0,hi:20,st:.5,tip:'打中一次攒几点剑意，满二十点斩出剑意斩'})}
  if(p==='金'&&!LABV.miss.includes('每招的连击几率')){LABV.lc[x.id]=0;const v0=.2+((x.kw||{}).combo||0);K(`mv.${x.id}.lc`,LABV.lc,x.id,{...m,n:'连击几率',u:'%',to:v=>v0+v,fr:v=>v-v0,lo:0,hi:1,st:.01,tip:'打完再补一下的几率，还要乘「各路机制」里的连击几率倍率'})}}
 if(x.k==='wu')K(`mv.${x.id}.zy`,x,'zy',{...m,n:'战意消耗',hi:60,st:1,tip:'放一次花多少战意，不够就先打基础战法'});mp()});
/* 两个大招：五系都看得到五行灭绝，四门都看得到万武归宗 */[['wx','法','五行','接上'],['ww','武','武道','打中']].forEach(([q,p,w,vb])=>{const x=SPLM['dz_'+q],o=BAL.dz[q],N=q==='wx'?5:4,m={g:'mv',s:x.n,mv:x.id,dz:1,p,rq:2,ic:LABIC[q]};
 o.v.forEach((_,b)=>K(`dz.${q}.${b}`,o.v,b,{...m,rq:b,bt:b,n:'底威力',hi:q==='wx'?200:400,st:1,z:'没有',tip:`${vb}第一${q==='wx'?'种':'门'}${w}时的威力，和招式的威力同一个单位。再每多一${q==='wx'?'种':'门'}就乘一次下面的倍数，放完重新数。和别的招一样能合并招位，每多占一位再 +10%。0 是没有这一招`}));K(`dz.${q}.m`,o,'m',{...m,ic:ori('sheng'),n:`每多一${q==='wx'?'系':'门'}乘`,u:'x',lo:1,hi:4,st:.05,tip:`上一次放完以后，每多${vb}一${q==='wx'?'种':'门'}${w}，威力就再乘一次。乘 2 时 ${N} ${q==='wx'?'种':'门'}齐是 ${2**(N-1)} 倍`});
 K(`dz.${q}.cd`,x,'cd',{...m,n:'出手用时',u:'s',to:v=>v/ORD.d,fr:v=>v*ORD.d,lo:.2,hi:4,st:.05,tip:'放完这一招要等多久才轮到下一招（没算加成）'});
 if(q==='ww')K('dz.ww.zy',o,'z',{...m,n:'战意消耗',hi:60,st:1,tip:'放一次花多少战意，不够就先打基础战法'});
 else o.c.forEach((_,b)=>b<2?0:K('dz.wx.cost.'+b,o.c,b,{...m,bt:b,n:'灵力消耗',lo:1,st:5,tip:'放一次花多少灵力（炼法满级时，没算省灵力的加成）。游戏里一招最多只收灵力上限的六成，填得再高也按六成收'}))});
/* 九个单修大招：每招一个分境界的主数，别的不分境界 */{
 const A={火:['每层灼烧炸多少','x','放的时候妖兽身上每层灼烧炸出本路主力招一秒威力的几倍。叠满或差得不多时炸两遍，炸完灼烧清零'],水:['每层寒气多打','%','放完以后那几秒里，妖兽身上每层寒气让水法多打这么多'],木:['每层毒每秒抽多少','x','藤活着时每秒抽一下，妖兽身上每层毒抽出主力招一秒威力的几倍'],土:['每挡一下加重','%','起势以后护盾每挡下一击，下一招土法就多打这么多，挡几下加几份，打出去就清掉'],金:['连击几率加','%','紧接着几招里的金法，连击几率直接加这么多。加在招牌算完以后的几率上，不再打折'],拳:['快几倍','x','开着的时候拳法出手快到几倍，战意消耗也除以这么多，免得战意跟不上'],掌:['并进来乘','x','紧接着两招掌法的伤害攒起来，乘这么多一次打出去'],腿:['每层失衡多闪开','%','开着的时候，妖兽身上每层失衡多这么多机会打空'],剑:['每把飞剑','x','妖兽身上几层剑痕就悬几把飞剑，每把每次射出主力招一秒威力的几倍']},
 O=[['火','near','差几层也算满','n','灼烧离叠满只差这么多层时，也炸两遍。0 是一定要叠满',4,1],['水','t','开几秒','s','这几秒里不冻妖兽、寒气也不拖慢它，寒气只管加伤',20,.5],['木','t','藤活几秒','s','种下以后能活多久',20,.5],['木','feed','每招木法续几秒','s','藤活着时每放一招木法多活这么久',6,.1],['土','t','起势几秒','s','这几秒里护盾挡下的才算',20,.5],['金','n','管几招','n','接下来几招里的金法吃得到。夹了别的招也占一个名额',9,1],['拳','t','开几秒','s','拳法快起来的时间',20,.5],['拳','ext','每次崩解续几秒','s','这段时间里每打出一次崩解就多开这么久',5,.1],['掌','n','攒几招','n','紧接着几招先不打出去',6,1],['腿','t','开几秒','s','这段时间里失衡才多给闪开的机会',20,.5],['腿','kick','闪开反踢几脚','n','这样闪开的一次踢几脚。平常闪开只踢一脚',6,1],['剑','n','射几轮','n','每出一次剑意斩射一轮，射完这么多轮就散',9,1]];
 const RN=(p,b)=>SPLM[BAL.d9[p].main[Math.min(2,b)]].n; for(const p in A){const x=SPLM['d9_'+p],m={g:'mv',s:x.n,mv:x.id,d9:p,p,rq:0,ic:moveIcon(x)},[n,u,tip]=A[p];BAL.d9[p].v.forEach((_,b)=>K(`d9.${p}.${b}`,BAL.d9[p].v,b,{...m,bt:b,n,u,z:'没有',hi:{火:4,水:1,木:1,土:8,金:1,拳:8,掌:6,腿:.3,剑:4}[p],st:{火:.01,水:.005,木:.005,土:.02,金:.01,拳:.05,掌:.02,腿:.001,剑:.01}[p],tip:tip+'。0 是没有这一招'}));
  if(BAL.d9[p].b)BAL.d9[p].b.forEach((_,b)=>K(`d9b.${p}.${b}`,BAL.d9[p].b,b,{...m,bt:b,n:'自己那一下',u:'x',hi:6,st:.05,tip:`大招出手时自己打的那一下，是本路主力招（${RN(p,b)}）一秒威力的几倍`}));
  BAL.d9[p].c.forEach((_,b)=>K(`d9c.${p}.${b}`,BAL.d9[p].c,b,{...m,bt:b,n:x.k==='wu'?'战意消耗几倍':'灵力消耗几倍',ic:asi(x.k==='wu'?'zy':'mp'),u:'x',hi:6,st:.05,tip:`按一秒算：大招一秒花的${x.k==='wu'?'战意':'灵力'}，是本路主力招（${RN(p,b)}）一秒花的几倍。填几倍就真付几倍`}));
  O.filter(o=>o[0]===p).forEach(([,k,n,u,tip,hi,st])=>K(`d9.${p}.${k}`,BAL.d9[p],k,{...m,n,u,tip,hi,st,lo:0}))}}
/* 基础战法：不属于哪一路的拳脚，四门武修都看得到 */BASIC.forEach(x=>{const p=x.el||(x.ty==='fa'?'法':x.wq?'剑':'武'),m={g:'mv',s:x.n,mv:x.id,bs:1,p,rq:0,ic:moveIcon(x)};KB(`bs.${x.id}.mul`,x,'mul',{...m,n:'威力倍率',u:'x',hi:Math.max(4,x.mul*4),st:.05,tip:'灵力战意不够、或轮到基础战法时打这一下，是普通一击的几倍'});K(`bs.${x.id}.iv`,x,'iv',{...m,n:'出手用时',u:'s',to:v=>v*ORD.bs,fr:v=>v/ORD.bs,lo:.2,hi:4,st:.05,tip:'打完这一下要等多久才轮到下一招'})});
BAL.evo.forEach((_,b)=>K('evo.'+b,BAL.evo,b,{g:'mv',s:'招式的底',p:'',bt:b,n:'最多用到第几式',ic:ori('sheng'),u:'n',lo:1,hi:3,st:1,tip:'这个境界的人最多能把招进化到第几式。改小以后，排法里更高的招换成进化前的那一式'}));
const Y=(id,o,k,m)=>K(id,o,k,{g:'mv',s:'练度',ic:ori('ring'),...m});Y('lay',BAL,'lay',{n:'每练一层加伤',u:'%',hi:.6,tip:'招式每练一层，伤害多几成（一到九层都算）'});Y('csl',BAL,'csl',{n:'每练一层少耗几成',ic:asi('mp'),u:'%',hi:.1,st:.005,tip:'招式每练一层，灵力和战意消耗都少这么多，九层就少九份'});
function auxTip(x){return ex(()=>auxTxt(x))||'辅助法术的效果'}
/* ---------- 各路机制 ---------- */
const W=(p,k,n,u,tip,o={})=>{const m={g:'path',s:p+' · '+SIGN[p][0],p,n,u,tip,ic:pathIc(p),...o},a=WUK[k];if(Array.isArray(a))a.forEach((_,b)=>K(`wk.${k}.${b}`,a,b,{...m,bt:b}));else KB('wk.'+k,WUK,k,m)};
W('火','burnK','灼烧每秒伤害','x','灼烧每层每秒烧多少的倍率，灼爆也按它算');W('火','det','引爆每层加伤','%','引爆招打在灼烧上，每层多痛这么多');W('火','burn0','第一次多叠几层','n','每场第一次上灼烧多叠几层',{st:1,hi:5});
W('水','frz','冰封几秒','s','寒气叠满后冻住妖兽几秒',{hi:5});W('水','frzImm','冰封后抗性','s','冰封结束后妖兽多少秒冻不住',{hi:12,st:.5});W('水','chill','寒气每层减速','%','每层寒气让妖兽出手慢多少');W('水','chillN','兵器战法带寒的一次叠几层','n','兵器、法宝、战法带的冰封触发时叠几层寒气，水法招式不看它',{st:1,hi:5});
KB('hy',BAL,'hy',{g:'path',s:'水 · '+SIGN.水[0],p:'水',n:'每秒出手用时给几层寒气',ic:pathIc('水'),u:'n',hi:10,st:.1,tip:'每一招水法打中都给寒气，出手用时一秒给这么多层，慢招给得多。带小数的会攒着'});
BAL.bz.forEach((_,b)=>K('bz.'+b,BAL.bz,b,{g:'path',s:'水 · '+SIGN.水[0],p:'水',bt:b,n:'冰封结束炸一次',ic:pathIc('水'),hi:3000,st:10,z:'没有',tip:'冰封结束的那一刻炸一下，写着的威力是这么多，和招式的威力同一个单位，必中'}));
W('木','poisK','中毒每秒伤害','x','毒每层每秒伤害的倍率');W('木','poisCap','最多几层毒','n','毒叠到几层封顶',{st:1,hi:20});W('木','dushi','每层毒加木法伤害','%','身上每层毒让木法多痛多少');
W('土','shK','每次凝多厚的盾','%','土法命中一次，凝气血上限的几成护盾');W('土','shMax','护盾上限','%','护盾最厚到气血上限的几成');W('土','tuRf','反震伤害','%','护盾挡下一击时，按上一招土法伤害的几成打回去');
W('金','comboP','连击几率','x','金法打完再补一下的几率倍率');W('金','comboR','连击每下伤害','%','补的那一下是本招伤害的几成');W('金','comboRamp','几秒内攒满几率','s','开战后连击几率从零涨到满要几秒',{hi:15,st:.5});W('金','deepJin','金系专精加几率','%','只排金法时连击几率再乘多少');
W('拳','zhen','震伤每层加伤','%','每层震伤让武技多痛多少');W('拳','beng','崩解一击','x','震伤叠满时补一下，是这一招伤害的几倍',{hi:6});W('拳','beng0','第一次几层就崩','n','每场第一次崩解要几层震伤',{st:1,hi:8});
W('掌','pojia','破甲每层加伤','%','每层破甲让武技多痛多少');W('掌','pojia0','第一掌多叠几层','n','每场第一掌额外叠几层破甲',{st:1,hi:5});W('掌','zhangPc','掌法无视护甲','%','掌法打穿几成护甲和护体',{hi:1});
W('腿','shiheng','失衡每层减速','%','每层失衡让妖兽出手慢多少');W('腿','down','踢倒几秒','s','失衡叠满后倒地几秒',{hi:5});W('腿','downImm','倒地后抗性','s','起身后多少秒踢不倒',{hi:12,st:.5});W('腿','tuiN','每招叠几层失衡','n','一招腿法叠几层失衡',{st:1,hi:8});
BAL.tk.forEach((_,b)=>K('tk.'+b,BAL.tk,b,{g:'path',s:'腿 · '+SIGN.腿[0],p:'腿',bt:b,n:'闪开就反踢',ic:pathIc('腿'),hi:1000,st:5,z:'没有',tip:'每闪开妖兽一击，立刻追加一脚，写着的威力是这么多，和招式的威力同一个单位。必中，不占出手时间、不耗战意，照样叠失衡'}));
K('tk.n',BAL,'tkn',{g:'path',s:'腿 · '+SIGN.腿[0],p:'腿',n:'腿法打中后几秒内才反踢',ic:ori('clk'),u:'s',lo:0,hi:12,st:.5,tip:'腿法招式打中妖兽后这么多秒里，闪开妖兽才反踢。反踢自己打中不算，也不续时间；无影开着时靠它闪开的那几脚不受这个限制'});
W('剑','jyzK','剑意斩威力','x','攒满剑意斩出的那一下乘多少',{hi:15});W('剑','jianhen','剑痕每层加伤','%','每层剑痕让剑意斩多痛多少');
W('拳','zyFull','满战意加伤','%','战意满着出手，这一招多痛多少（四门武技都吃）',{s:'武技共用',p:'',ic:ori('wu')});
/* ---------- 搭配 ---------- */
const M=(id,o,k,s,ic,n,u,tip,x={})=>K(id,o,k,{g:'mix',s,ic,n,u,tip,...x}),MB=(id,o,k,s,ic,n,u,tip,x={})=>KB(id,o,k,{g:'mix',s,ic,n,u,tip,...x});
M('hb',ORD,'hb','合并招位',ori('deep'),'每多占一位加伤','%','一招多占一个招位，伤害加多少');
MB('deepN',LIAN,'deepN','专精（只排一路）',ori('deep'),'招牌每次多叠','n','专精的人，招牌每次多叠几层',{st:1,hi:5});MB('deepC',LIAN,'deepC','专精（只排一路）',ori('deep'),'招牌上限多几层','n','专精的人，招牌层数上限高几层',{st:1,hi:8});

M('ring',BAL,'ring','元素链（多系法术）',ori('ring'),'每接一环','%','换一系出手接一环，每环法术多痛多少。不分境界，也不分排了几系',{hi:.8});M('shX',BAL,'sheng','元素链（多系法术）',ori('sheng'),'相生一环几倍','x','顺着五行相生接上的一环，按普通一环的几倍算',{hi:5});
M('fin',LIAN,'fin','元素链（多系法术）',ori('ring'),'五行圆转一击','x','五系顺着相生转满一圈补一下，是最重那招的几倍',{hi:5});
M('poz',BAL,'poz','破绽（多门武技）',ori('poz'),'每多一门','%','妖兽身上每多带一门武技的伤，武技就多痛多少：两门一份、三门两份、四门三份。不分境界',{hi:1.5});
M('pozT',LIAN,'pozT','破绽（多门武技）',ori('poz'),'破绽留几秒','s','每门武技打中后，这么多秒内都算挨过',{hi:40,st:1});
const E5=ex(()=>RES5E.v),W4=ex(()=>RES4M.v);
if(E5)[3,4,5].forEach(i=>M('r5e.'+i,E5[i],'ring','五行共鸣（铭刻）',tsi('wx'),`铭${i}系：每环再加`,'%','法宝铭了几系不同的五行、又排了多系时，元素链每环再加多少。只有铭满和毕业的人吃得到',{hi:.6}));if(E5)M('r5e.fin',E5[5],'fin','五行共鸣（铭刻）',tsi('wx'),'铭五系：圆转再加','%','五行圆转那一下再加多少',{hi:3});
if(W4)[3,4].forEach(i=>M('r4m.'+i,W4[i],'m','四门共鸣（铭刻）',tsi('sm'),`铭${i}门：每门破绽再加`,'%','法宝铭了几门不同的武道、又排了多门时，破绽每多一门再加多少',{hi:.8}));
/* ---------- 装备丹药 ---------- */
const G=(id,o,k,s,ic,n,u,tip,x={})=>K(id,o,k,{g:'gear',s,ic,n,u,tip,...x});
if(!LABV.miss.some(x=>x.startsWith('加成上限')))[['装备本身',slotSafe('weapon'),'兵器防具的数值、升品、升阶、祭炼'],['灵根根骨',icon('seed','#7fd08a')||ori('ring'),'灵根提纯、根骨淬炼、圆满、体质'],['铭刻共鸣',tsi('all'),'铭刻和它凑出来的共鸣'],['独特效果',gArtIc(ex(()=>ZSG[4].火)),'专属妖宝、特殊装备'],['功法宗门丹药',icon('book','#c890ff'),'功法、宗门、大道、斗法丹']].forEach(([n,ic,t],i)=>G('cap.'+i,LABV.cap,i,'五类加成的上限（比普通装）',ic,n,'x',t+'，这一类合起来最多把伤害乘到几倍。九路同一个上限，超出的部分不算。0 是不设上限',{hi:4,st:.05,cap:1}));
if(!LABV.miss.includes('灵根同系'))G('rt',{get v(){return RTB},set v(x){RTB=x}},'v','灵根根骨',ori('ring'),'有这系灵根','%','有这一系的灵根，这一系法术多痛多少',{hi:1});if(!LABV.miss.includes('根骨同门'))G('gu',{get v(){return GUB},set v(x){GUB=x}},'v','灵根根骨',ori('wu'),'有这门根骨','%','有这一门的根骨，这一门武技多痛多少',{hi:1});if(ex(()=>GROW.per))G('grow',GROW,'per','灵根根骨',ori('ring'),'每提纯、淬骨一次','%','灵根提纯一次、根骨淬炼一次，那一路再多痛多少',{hi:.4});
if(ex(()=>ZSG))ZSG.forEach((z,b)=>N9.forEach(p=>{const g=z[p],e=GEAR[g];if(!e)return;[e.yb,e.fx].forEach((o,q)=>{for(const k in o||{})G(`zs.${b}.${p}.${q}${k}`,o,k,'专属妖宝',gArtIc(g),e.n+(k==='el_'+p||k==='men_'+p?'':' · '+(ex(()=>fxText({[k]:o[k]}).replace(/[ +\-−]*[\d.]+.*$/,''))||'效果')),k==='eva'?'n':'%',`${p}修本境的专属妖宝：${p}系伤害加多少。同一路只算身上最高的一件`.replace(LFA.includes(p)?'__':'系伤害',LFA.includes(p)?'':'法伤害'),{bt:b,p,hi:1.2})})}));
G('mk.dmg',MKV,'dmg','铭刻（每件）',slotSafe('weapon'),'兵器：本路伤害','%','兵器上铭一路，这一路伤害加多少');G('mk.cd',MKV,'cd','铭刻（每件）',slotSafe('back'),'披风：出手更快','%','披风上铭一路，这一路的招出手用时少多少');
['rate','cap','pre','heal'].forEach(c=>N9.forEach(p=>{const o=MKV[c];if(!o)return;const s={rate:'铭刻 · 招牌上得更快',cap:'铭刻 · 招牌上限更高',pre:'铭刻 · 出场自带招牌',heal:'铭刻 · 招牌触发回血'}[c],sl={rate:'off',cap:'head',pre:'feet',heal:'armor'}[c],t=v=>ex(()=>mkDesc(c,p,v))||'';if(Array.isArray(o[p]))o[p].forEach((v,b)=>G(`mk.${c}.${p}.${b}`,o[p],b,s,slotSafe(sl),t(v).replace(/[ +\-−×]*[\d.]+%?.*$/,'')||p,'%',t(v),{bt:b,p,hi:.1,st:.0005}));else G(`mk.${c}.${p}`,o,p,s,slotSafe(sl),p+(o[p]>=1?'：几层':''),o[p]>=1?'n':'%',t(o[p]),{p})}));
if(ex(()=>RES3))N9.forEach(p=>{G('r3.'+p,RES3,p,'单路共鸣（铭满同一路）',tsi('all'),`${p} · 三件：招牌效果`,'%',`三件以上铭${p}，${SIGN[p][0]}的各项效果加多少`,{p,hi:1.5});G('r3d.'+p,RES3D,p,'单路共鸣（铭满同一路）',tsi('all'),`${p} · 三件：伤害`,'%',`三件以上铭${p}，${p}的伤害加多少`,{p,hi:1});G('r5d.'+p,RES5D,p,'单路共鸣（铭满同一路）',tsi('all'),`${p} · 五件：伤害`,'%',`五件以上铭${p}，${p}的伤害再加多少`,{p,hi:1})});
if(ex(()=>TSM))Object.values(TSM).forEach(t=>{if(typeof TSV[t.id]==='number')G('ts.'+t.id,TSV,t.id,'特殊装备',gArtIc(t.id),t.n,TSV[t.id]>=1?'n':'%',({ts_nike:'法术被妖兽的五行克住时少打两成，戴着补回这么多，填 10% 就是打九成。打替身首领不计五行克制，看不出差别，要打真首领',ts_shengke:'顺序里既有顺着相生接的一环，又有不顺相生接的一环时，法术伤害加这么多'})[t.id]||ex(()=>tsTxt(t.id))||t.n,{rq:t.bt,hi:Math.max(.3,TSV[t.id]*4)})});
if(ex(()=>BUFFB))['leiming','hanpo','qingmu','lieyang','houtu','chihe'].forEach((b,i)=>{const o=BUFFB[b],k=Object.keys(o||{}).find(k=>/^(el|men)_/.test(k));if(k)G('dan.'+b,o,k,'斗法丹',icon('pill',(ex(()=>bufIt(b).c))||'#ff8a3a'),bufIt(b).n,'%',`吃下后${k.slice(k[0]==='e'?3:4)}的伤害加多少。只有毕业的人吃`,{p:k.split('_')[1],hi:1})});
function slotSafe(s){return ex(()=>slotIc(s))||asi('dmg')}
/* ---------- 妖兽首领 ---------- */
MAPS.forEach((mp,b)=>{if(b>4)return;const B=MONM[mp.boss],l=[...mp.zs[2].mons,...mp.zs[3].mons].map(i=>MONM[i]),R=(o,k,n,u,ic,tip,x)=>K(`mon.${b}.b.${k}`,o,k,{g:'mon',s:'首领 · '+B.n,bt:b,ic,n,u,tip,...x});
 R(B,'hp','气血','',asi('hp'),'首领有多少气血。「替身首领」也跟着按倍数变');R(B,'atk','攻击','',asi('atk'),'首领一下打多痛。只影响「真首领」，替身首领的攻击是固定的，免得改了首领，九路之间的比较跟着变');if((BOSSM[B.id]||{}).armor)K('gujia',BAL,'gj',{g:'mon',s:'首领 · '+B.n,bt:b,ic:asi('def'),n:'白骨甲：几次碎一层',u:'n',lo:1,hi:8,st:1,tip:'它每层白骨甲让你少打一成伤害。掌法打中多半会碎一层，别的招式和基础战法每打中这么多次碎一层，一次出手连打几下只算一次。替身首领没有白骨甲，要打「真首领」才看得出来'});
 /* 首领的本事（js/boss.js，数在 BAL.boss） */((BAL.boss[B.id]||{}).ab||[]).forEach((a,i)=>{const q=(k,n,u,tip,x)=>k in a&&K(`ab.${b}.${i}.${k}`,a,k,{g:'mon',s:'首领 · '+B.n,bt:b,ic:fxIc(a.k),n:a.n+'：'+n,u,tip:tip+'。只影响「真首领」',...x}),c={lo:0,hi:30,st:.5};
  q('e','隔几秒','s','从上一次放出那一刻数起，几秒后再放。0 是没有这一样',c);q('f',a.w?'到线几秒':'首次几秒','s',a.w?'气血掉到那条线以后，几秒放第一次':'开战几秒后放第一次',c);q('x','几倍','x','是它平常一下的几倍重',{hi:4,st:.05});
  q('r','变快血线','%','它的气血低于这么多以后，改用下面那个间隔',{hi:1,st:.05});q('e2','变快后隔','s','气血低于上面那条线以后几秒放一次',{...c,lo:.5});q('w','出现血线','%','它的气血低于这么多才开始放',{hi:1,st:.05});q('burn','灼身几秒','s','打中后再烧你几秒',{lo:0,hi:10,st:.5})});
 R(B,'def','护甲','',asi('def'),'护甲越高，伤害打折越多',{hi:Math.max(100,B.def*4)});R(B,'spd','几秒出一次手','s',asi('spd'),'数越大出手越慢。只影响「真首领」，替身首领的快慢是固定的',{lo:.3,hi:8,st:.1});R(B,'acc','准头','',asi('hit'),'准头越高越打得中你',{hi:(B.acc||100)*3});R(B,'eva','身法','',asi('eva'),'身法越高你越打不中它',{hi:Math.max(40,(B.eva||10)*4)});
 {const y=YW.find(y=>y.map===b),Y=y&&MONM[y.id],T=(k,n,u,ic,tip,x)=>K(`mon.${b}.y.${k}`,Y,k,{g:'mon',s:'妖王 · '+y.n,bt:b,ic,n,u,tip,...x});if(Y){T('hp','气血','',asi('hp'),'妖王有多少气血');T('atk','攻击','',asi('atk'),'妖王一下打多痛');T('def','护甲','',asi('def'),'护甲越高，伤害打折越多',{hi:Math.max(100,Y.def*4)})}}
 /* 小怪按倍数一起改：每一处两只各有一个气血倍数，最后两处的四种另有一组一起乘的，两边都改了就相乘 */const O={},V={},put=id=>{const m=MONM[id];for(const k in O[id])if(k in V[id])m[k]=Object.values(V[id][k]).reduce((a,x)=>a*x,O[id][k])},Z=(id,q,ms,k,s,n,ic,tip)=>{let v=1;ms.forEach(i=>{const m=MONM[i];O[i]=O[i]||{hp:m.hp,atk:m.atk,def:m.def,spd:m.spd};((V[i]=V[i]||{})[k]=V[i][k]||{})[q]=1});LK[id]={id,g:'mon',s,p:'',bt:b,n,ic,tip,u:'x',v:1,org:1,lo:.1,hi:5,st:.05,get:()=>v,set:x=>{v=x;ms.forEach(i=>{V[i][k][q]=x;put(i)})}}},nm=l=>l.map(i=>MONM[i].n).join('、');
 mp.zs.forEach((z,i)=>Z(`mon.${b}.z${i+1}.hp`,'z',z.mons,'hp',`小怪 · 第${'一二三四'[i]}处 ${z.n}`,'气血',asi('hp'),`${nm(z.mons)}的气血一起乘多少。看效果选「刷怪」，再选这一处`));
 const X=(k,n,ic,tip)=>Z(`mon.${b}.m.${k}`,'m',l.map(m=>m.id),k,'小怪 · '+l.map(m=>m.n).join('、'),n,ic,tip);
 X('hp','气血',asi('hp'),'最后两处这四种妖兽的气血一起乘多少，和上面每一处自己的倍数相乘');X('atk','攻击',asi('atk'),'这四种妖兽的攻击一起乘多少');X('def','护甲',asi('def'),'这四种妖兽的护甲一起乘多少');X('spd','出手间隔',asi('spd'),'这四种妖兽几秒出一次手一起乘多少，越大越慢')});
})();
/* 改过的一组数 {id:值} 套上去；上一次改过、这次没有的还原 */
let LKNOW={};
function labApply(o){for(const id in LKNOW)if(!(id in o)&&LK[id])LK[id].set(LK[id].v);for(const id in o)if(LK[id])LK[id].set(o[id]);LKNOW={...o};labRealm(Math.min(4,S.bt));LNC.o=null;ORDC.k='';if(typeof DPM==='object')for(const k in DPM)delete DPM[k]}
