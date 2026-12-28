/* 平衡实验室：能改的数。每一个都直接指到游戏数据里那一格，改了就是真改，后台线程和「亲手打」用同一份。
   LK[id] = {id, g 大类, s 小组, p 哪一路, bt 哪个境界（-1 全境界通用）, n 名字, ic 图标, tip 悬停说明, u 单位, get, set, lo, hi, st 步长, off 暗系数关掉时的值}
   游戏改了数据结构、某一格找不到，那一个就不出现，不会报错。 */
const LK={},LKG=[['mv','招式','sword'],['path','各路机制','flame'],['mix','搭配','ring'],['gear','装备丹药','robe'],['mon','妖兽首领','horn'],['dark','暗系数','eye']];
(()=>{const N9=['金','水','木','火','土','拳','掌','腿','剑'],BN=['炼气','筑基','金丹','元婴','化神'],ex=f=>{try{return f()}catch(e){return undefined}};
const pathIc=p=>LFA.includes(p)?elDot(p):mvi(MENIC[p],SIGN[p][1]),LFA=['金','水','木','火','土'];
const r4=x=>+x.toFixed(4);
/* 登记一格：o[k] 是原数。to/fr 把原数换成界面上的数、再换回去 */
const K=(id,o,k,m)=>{if(!o||typeof o[k]!=='number'||!isFinite(o[k]))return;const to=m.to||(x=>x),fr=m.fr||(x=>x),v=r4(to(o[k])),pc=m.u==='%';
 LK[id]={bt:-1,p:'',s:'',tip:'',u:'',...m,id,v,get:()=>to(o[k]),set:x=>{o[k]=fr(x)},lo:m.lo??0,hi:m.hi??Math.max(pc?.1:v<1?1:2,+(v*3).toPrecision(2)),st:m.st??(pc?(v<.02?.0005:v<.2?.005:.01):v>=200?10:v>=20?1:v>=3?.1:.05),org:o[k]};return LK[id]};
/* ---------- 招式 ---------- */
/* v0.199 起九路共用一个数 */if(ex(()=>L9))K('l9',{get v(){return L9},set v(x){L9=x}},'v',{g:'mv',s:'九层圆满的伤害倍数',n:'九层圆满（九路一样）',p:'',ic:ori('ring'),u:'x',lo:1,hi:10,st:.1,tip:'任何一路的招练到九层圆满，伤害另乘这么多。没练满的招不受影响'});
if(ex(()=>L9B))N9.forEach(p=>K('l9.'+p,L9B,p,{g:'mv',s:'九层圆满的伤害倍数',all:'l9',n:p,p:'',ic:pathIc(p),u:'x',to:x=>1.3*(1+x),fr:x=>x/1.3-1,lo:1,hi:12,st:.1,tip:`${p}的招练到九层圆满，伤害另乘这么多。没练满的招不受影响`}));
SPL.filter(x=>!x.gone&&!x.dodge&&!x.demon&&!x.tong).forEach(x=>{const p=x.k==='wu'?x.men:x.el,b=rSpl(x.id);if(!N9.includes(p))return;const m={g:'mv',s:x.n,mv:x.id,p,rq:b,ic:moveIcon(x)};
 if(x.aux){(x.v||[]).forEach((_,i)=>K(`mv.${x.id}.v${i}`,x.v,i,{...m,n:'效果',bt:i+1,u:'%',tip:auxTip(x)}));if(x.n2)K(`mv.${x.id}.n2`,x,'n2',{...m,n:'管几招',st:1,hi:8,tip:'接下来几招吃到这个效果'});K(`mv.${x.id}.cd`,x,'cd',{...m,n:'出手用时',u:'s',to:v=>v/ORD.d,fr:v=>v*ORD.d,lo:.2,hi:4,st:.05,tip:'放完这一招要等多久才轮到下一招（没算加成）'});return}
 K(`mv.${x.id}.dmg`,x,'dmg',{...m,n:'伤害底数',hi:Math.max(100,Math.round(x.dmg*2.5/10)*10),tip:'这一招自己的威力，兵器和等级的加成另算'});
 K(`mv.${x.id}.cd`,x,'cd',{...m,n:'出手用时',u:'s',to:v=>v/ORD.d,fr:v=>v*ORD.d,lo:.2,hi:4,st:.05,tip:'放完这一招要等多久才轮到下一招（没算加成）'});
 if(x.k==='wu')K(`mv.${x.id}.zy`,x,'zy',{...m,n:'战意消耗',to:v=>v*ORD.zy,fr:v=>v/ORD.zy,hi:60,st:1,tip:'放一次花多少战意，不够就先打基础战法'});});
function auxTip(x){return ex(()=>auxTxt(x))||'辅助法术的效果'}
if(ex(()=>MPB))MPB.u.forEach((_,i)=>K('mpu.'+i,MPB.u,i,{g:'mv',s:'法术灵耗',n:'一招法术花多少灵力',bt:i,ic:asi('mp'),hi:MPB.u[i]*3,tip:'本境界一招普通法术的灵力价，贵的招按比例更贵'}));
/* ---------- 各路机制 ---------- */
const W=(p,k,n,u,tip,o={})=>K('wk.'+k,WUK,k,{g:'path',s:p+' · '+SIGN[p][0],p,n,u,tip,ic:pathIc(p),...o});
W('火','burnK','灼烧每秒伤害','x','灼烧每层每秒烧多少的倍率，灼爆也按它算');W('火','det','引爆每层加伤','%','引爆招打在灼烧上，每层多痛这么多');W('火','burn0','第一次多叠几层','n','每场第一次上灼烧多叠几层',{st:1,hi:5});
W('水','frz','冰封几秒','s','寒气叠满后冻住妖兽几秒',{hi:5});W('水','frzImm','冰封后抗性','s','冰封结束后妖兽多少秒冻不住',{hi:12,st:.5});W('水','chill','寒气每层减速','%','每层寒气让妖兽出手慢多少');W('水','sui','碎冰倍率','x','水法打中冰封的妖兽，这一下乘多少',{hi:5});W('水','chillN','每招叠几层寒气','n','水法命中叠几层寒气',{st:1,hi:5});
W('木','poisK','中毒每秒伤害','x','毒每层每秒伤害的倍率');W('木','poisCap','最多几层毒','n','毒叠到几层封顶',{st:1,hi:20});W('木','dushi','每层毒加木法伤害','%','身上每层毒让木法多痛多少');
W('土','shK','每次凝多厚的盾','%','土法命中一次，凝气血上限的几成护盾');W('土','shMax','护盾上限','%','护盾最厚到气血上限的几成');W('土','tuRf','反震伤害','%','护盾挡下一击时，按上一招土法伤害的几成打回去');
W('金','comboP','连击几率','x','金法打完再补一下的几率倍率');W('金','comboR','连击每下伤害','%','补的那一下是本招伤害的几成');W('金','comboRamp','几秒内攒满几率','s','开战后连击几率从零涨到满要几秒',{hi:15,st:.5});W('金','deepJin','金系专精加几率','%','只排金法时连击几率再乘多少');
W('拳','zhen','震伤每层加伤','%','每层震伤让武技多痛多少');W('拳','beng','崩解一击','x','震伤叠满时补一下，是这一招伤害的几倍',{hi:6});W('拳','beng0','第一次几层就崩','n','每场第一次崩解要几层震伤',{st:1,hi:8});
W('掌','pojia','破甲每层加伤','%','每层破甲让武技多痛多少');W('掌','pojia0','第一掌多叠几层','n','每场第一掌额外叠几层破甲',{st:1,hi:5});W('掌','zhangPc','掌法无视护甲','%','掌法打穿几成护甲和护体',{hi:1});
W('腿','shiheng','失衡每层减速','%','每层失衡让妖兽出手慢多少');W('腿','down','踢倒几秒','s','失衡叠满后倒地几秒',{hi:5});W('腿','downImm','倒地后抗性','s','起身后多少秒踢不倒',{hi:12,st:.5});W('腿','tuiN','每招叠几层失衡','n','一招腿法叠几层失衡',{st:1,hi:8});
W('剑','jyzK','剑意斩威力','x','攒满剑意斩出的那一下乘多少',{hi:5});W('剑','jianhen','剑痕每层加伤','%','每层剑痕让剑意斩多痛多少');
W('拳','zyFull','满战意加伤','%','战意满着出手，这一招多痛多少（四门武技都吃）',{s:'武技共用',p:'',ic:ori('wu')});W('拳','tfh','体法合一','%','炼体、炼法取低的那个，每十级全部伤害加多少（法武都练才有）',{s:'武技共用',p:'',ic:ori('wu')});
/* ---------- 搭配 ---------- */
const M=(id,o,k,s,ic,n,u,tip,x={})=>K(id,o,k,{g:'mix',s,ic,n,u,tip,...x});
M('hb',ORD,'hb','合并招位',ori('deep'),'每多占一位加伤','%','一招多占一个招位，伤害加多少');
M('deepN',LIAN,'deepN','专精（只排一路）',ori('deep'),'招牌每次多叠','n','只排一系法术或一门武技时，招牌每次多叠几层',{st:1,hi:5});M('deepC',LIAN,'deepC','专精（只排一路）',ori('deep'),'招牌上限多几层','n','只排一系法术或一门武技时，招牌层数上限高几层',{st:1,hi:8});
if(typeof LIAN.ring==='number'){M('ring',LIAN,'ring','元素链（多系法术）',ori('ring'),'每接一环','%','换一系出手接一环，每环法术多痛多少',{hi:.6});M('sheng',LIAN,'sheng','元素链（多系法术）',ori('ring'),'顺着相生的一环','%','顺着五行相生接上的一环加多少',{hi:1})}
else if(Array.isArray(LIAN.ring)){LIAN.ring.forEach((r,b)=>r.forEach((_,i)=>M(`ring.${b}.${i}`,r,i,'元素链（多系法术）',ori('ring'),`排${'两三四五'[i]}系，每接一环`,'%','换一系出手接一环，每环法术多痛多少。排的系越多可以给得越多',{bt:b,hi:.8})));M('shX',LIAN,'shX','元素链（多系法术）',ori('ring'),'顺着相生的一环是几倍','x','顺着五行相生接上的一环，按普通一环的几倍算',{hi:5})}
M('keCr',LIAN,'keCr','元素链（多系法术）',ori('ring'),'相克必暴击加伤','%','相克的两系挨着出手，后一招必定暴击，加伤多少',{hi:1.5});M('fin',LIAN,'fin','元素链（多系法术）',ori('ring'),'五行圆转一击','x','五系顺着相生转满一圈补一下，是最重那招的几倍',{hi:5});
if(typeof LIAN.poz[2]==='number')[2,3,4].forEach(i=>M('poz.'+i,LIAN.poz,i,'破绽（多门武技）',ori('poz'),`${' 　两三四'[i]}门齐上`,'%','十来秒里挨过几门武技，武技就多痛几成',{hi:3}));
else LIAN.poz.forEach((r,b)=>[2,3,4].forEach(i=>M(`poz.${b}.${i}`,r,i,'破绽（多门武技）',ori('poz'),`${' 　两三四'[i]}门齐上`,'%','十来秒里挨过几门武技，武技就多痛几成',{bt:b,hi:3})));
M('pozT',LIAN,'pozT','破绽（多门武技）',ori('poz'),'破绽留几秒','s','每门武技打中后，这么多秒内都算挨过',{hi:40,st:1});
const E5=ex(()=>RES5E.v),W4=ex(()=>RES4M.v);
if(E5)[3,4,5].forEach(i=>M('r5e.'+i,E5[i],'ring','五行共鸣（铭刻）',tsi('wx'),`铭${i}系：每环再加`,'%','法宝铭了几系不同的五行、又排了多系时，元素链每环再加多少。只有铭满和毕业的人吃得到',{hi:.6}));if(E5)M('r5e.fin',E5[5],'fin','五行共鸣（铭刻）',tsi('wx'),'铭五系：圆转再加','%','五行圆转那一下再加多少',{hi:3});
if(W4)[3,4].forEach(i=>M('r4m.'+i,W4[i],'m','四门共鸣（铭刻）',tsi('sm'),`铭${i}门：每门破绽再加`,'%','法宝铭了几门不同的武道、又排了多门时，破绽每多一门再加多少',{hi:.8}));
/* ---------- 装备丹药 ---------- */
const G=(id,o,k,s,ic,n,u,tip,x={})=>K(id,o,k,{g:'gear',s,ic,n,u,tip,...x});
if(ex(()=>ZSG))ZSG.forEach((z,b)=>N9.forEach(p=>{const g=z[p],e=GEAR[g];if(!e)return;[e.yb,e.fx].forEach((o,q)=>{for(const k in o||{})G(`zs.${b}.${p}.${q}${k}`,o,k,'专属妖宝',gArtIc(g),e.n+(k==='el_'+p||k==='men_'+p?'':' · '+(ex(()=>fxText({[k]:o[k]}).replace(/[ +\-−]*[\d.]+.*$/,''))||'效果')),k==='eva'?'n':'%',`${p}修本境的专属妖宝：${p}系伤害加多少。同一路只算身上最高的一件`.replace(LFA.includes(p)?'__':'系伤害',LFA.includes(p)?'':'法伤害'),{bt:b,p,hi:1.2})})}));
G('mk.dmg',MKV,'dmg','铭刻（每件）',slotSafe('weapon'),'兵器：本路伤害','%','兵器上铭一路，这一路伤害加多少');G('mk.cd',MKV,'cd','铭刻（每件）',slotSafe('back'),'披风：出手更快','%','披风上铭一路，这一路的招出手用时少多少');
['rate','cap','pre','heal'].forEach(c=>N9.forEach(p=>{const o=MKV[c];if(!o)return;const s={rate:'铭刻 · 招牌上得更快',cap:'铭刻 · 招牌上限更高',pre:'铭刻 · 出场自带招牌',heal:'铭刻 · 招牌触发回血'}[c],sl={rate:'off',cap:'head',pre:'feet',heal:'armor'}[c],t=v=>ex(()=>mkDesc(c,p,v))||'';if(Array.isArray(o[p]))o[p].forEach((v,b)=>G(`mk.${c}.${p}.${b}`,o[p],b,s,slotSafe(sl),t(v).replace(/[ +\-−×]*[\d.]+%?.*$/,'')||p,'%',t(v),{bt:b,p,hi:.1,st:.0005}));else G(`mk.${c}.${p}`,o,p,s,slotSafe(sl),p+(o[p]>=1?'：几层':''),o[p]>=1?'n':'%',t(o[p]),{p})}));
if(ex(()=>RES3))N9.forEach(p=>{G('r3.'+p,RES3,p,'单路共鸣（铭满同一路）',tsi('all'),`${p} · 三件：招牌效果`,'%',`三件以上铭${p}，${SIGN[p][0]}的各项效果加多少`,{p,hi:1.5});G('r3d.'+p,RES3D,p,'单路共鸣（铭满同一路）',tsi('all'),`${p} · 三件：伤害`,'%',`三件以上铭${p}，${p}的伤害加多少`,{p,hi:1});G('r5d.'+p,RES5D,p,'单路共鸣（铭满同一路）',tsi('all'),`${p} · 五件：伤害`,'%',`五件以上铭${p}，${p}的伤害再加多少`,{p,hi:1})});
if(ex(()=>TSM))Object.values(TSM).forEach(t=>{if(typeof TSV[t.id]==='number')G('ts.'+t.id,TSV,t.id,'特殊装备',gArtIc(t.id),t.n,TSV[t.id]>=1?'n':'%',ex(()=>tsTxt(t.id))||t.n,{rq:t.bt,hi:Math.max(.3,TSV[t.id]*4)})});
if(ex(()=>BUFFB))['leiming','hanpo','qingmu','lieyang','houtu','chihe'].forEach((b,i)=>{const o=BUFFB[b],k=Object.keys(o||{}).find(k=>/^(el|men)_/.test(k));if(k)G('dan.'+b,o,k,'斗法丹',icon('pill',(ex(()=>bufIt(b).c))||'#ff8a3a'),bufIt(b).n,'%',`吃下后${k.slice(k[0]==='e'?3:4)}的伤害加多少。只有毕业的人吃`,{p:k.split('_')[1],hi:1})});
function slotSafe(s){return ex(()=>slotIc(s))||asi('dmg')}
/* ---------- 妖兽首领 ---------- */
MAPS.forEach((mp,b)=>{if(b>4)return;const B=MONM[mp.boss],l=[...mp.zs[2].mons,...mp.zs[3].mons].map(i=>MONM[i]),R=(o,k,n,u,ic,tip,x)=>K(`mon.${b}.b.${k}`,o,k,{g:'mon',s:'首领 · '+B.n,bt:b,ic,n,u,tip,...x});
 R(B,'hp','气血','',asi('hp'),'首领有多少气血。「耐打的首领」也跟着按倍数变');R(B,'atk','攻击','',asi('atk'),'首领一下打多痛');R(B,'def','护甲','',asi('def'),'护甲越高，伤害打折越多',{hi:Math.max(100,B.def*4)});R(B,'spd','几秒出一次手','s',asi('spd'),'数越大出手越慢',{lo:.3,hi:8,st:.1});R(B,'acc','准头','',ori('foe'),'准头越高越打得中你',{hi:(B.acc||100)*3});R(B,'eva','身法','',ori('foe'),'身法越高你越打不中它',{hi:Math.max(40,(B.eva||10)*4)});
 /* 小怪按倍数一起改：最后两处的四种 */const O=l.map(m=>({hp:m.hp,atk:m.atk,def:m.def,spd:m.spd})),V={hp:1,atk:1,def:1,spd:1},X=(k,n,ic,tip)=>{const id=`mon.${b}.m.${k}`;LK[id]={id,g:'mon',s:'小怪 · '+l.map(m=>m.n).join('、'),p:'',bt:b,n,ic,tip,u:'x',v:1,org:1,lo:.1,hi:5,st:.05,get:()=>V[k],set:x=>{V[k]=x;l.forEach((m,i)=>m[k]=x===1?O[i][k]:O[i][k]*x)}}};
 X('hp','气血',asi('hp'),'这四种妖兽的气血一起乘多少');X('atk','攻击',asi('atk'),'这四种妖兽的攻击一起乘多少');X('def','护甲',asi('def'),'这四种妖兽的护甲一起乘多少');X('spd','出手间隔',asi('spd'),'这四种妖兽几秒出一次手一起乘多少，越大越慢')});
/* ---------- 暗系数：玩家看不见的 ---------- */
const D=(id,o,k,s,n,ic,tip,x={})=>K(id,o,k,{g:'dark',s,n,ic,tip,u:'x',off:1,hi:o&&o[k]>3?12:4,...x});
if(ex(()=>RMK9))for(let b=0;b<5;b++){const md=r4(N9.map(p=>RMK9[p][b]).sort((x,y)=>x-y)[4]);N9.forEach(p=>D(`rm.${p}.${b}`,RMK9[p],b,'各路各境界的底子',p,pathIc(p),`${BN[b]}的${p}，所有伤害暗地里乘这么多。以前主要靠它拉平九路。关掉就是九路都用同一个数 ×${md}（现在九个数的中位）`,{bt:b,off:md,hi:12}))}
for(let b=0;b<5;b++){
 (LIAN.f||[]).forEach((a,i)=>D(`lf.${i}.${b}`,a,b,'多系折扣',`排${'两三四五'[i]}系`,ori('ring'),'同时排几系法术，法术伤害暗地里乘这么多',{bt:b}));D(`ke2.${b}`,LIAN.ke2,b,'多系折扣','两系又相克',ori('ring'),'只排两系、又正好相克时乘这么多',{bt:b});
 (LIAN.w||[]).forEach((a,i)=>D(`lw.${i}.${b}`,a,b,'多门系数',`排${'两三四'[i]}门`,ori('poz'),'同时排几门武技，武技伤害暗地里乘这么多',{bt:b}));
 if(ex(()=>RMKE))LFA.forEach(p=>D(`ke.${p}.${b}`,RMKE[p],b,'兼修 · 法术那边',p,pathIc(p),`法术武技都排时，按${p}法占的时间，全部伤害乘这么多`,{bt:b}));
 if(ex(()=>RMKD))['拳','掌','腿','剑'].forEach(p=>D(`kd.${p}.${b}`,RMKD[p],b,'兼修 · 武技那边',p,pathIc(p),`法术武技都排时，按${p}占的时间，全部伤害乘这么多`,{bt:b}));
 (LIAN.duF||[]).forEach((a,i)=>D(`duf.${i}.${b}`,a,b,'兼修又多系多门',`${'两三四五'[i]}系`,tsi('jian'),'兼修的人排了几系法术，再乘这么多',{bt:b}));(LIAN.duW||[]).forEach((a,i)=>D(`duw.${i}.${b}`,a,b,'兼修又多系多门',`${'两三四'[i]}门`,tsi('jian'),'兼修的人排了几门武技，再乘这么多',{bt:b}))}
})();
/* 改过的一组数 {id:值} 套上去；上一次改过、这次没有的还原 */
let LKNOW={};
function labApply(o){for(const id in LKNOW)if(!(id in o)&&LK[id])LK[id].set(LK[id].v);for(const id in o)if(LK[id])LK[id].set(o[id]);LKNOW={...o};if(typeof DPM==='object')for(const k in DPM)delete DPM[k]}
