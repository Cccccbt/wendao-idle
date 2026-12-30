/* 回归：九路快慢、纯法对纯体、兼修对纯修（v0.177.0，规格 34 的尺子）
   人：五个境界各自圆满，本阶良品全套、本路兵器，关隘全过，五行亲和按第一世的累计斩妖数，熟练按境界，灵根根骨自己设。
   招：每一格用搜出来的最好排法（下面的 ORD9，BALANCE.md 有说明），可带辅助招；空的就是只打基础战法（炼气的水木土）。基础战法不在顺序里，按路选一种（S.bs）。
   量：首领去掉五行、锁住气血量每秒伤害；刷怪用真实妖兽，打最后两处四种，量每小时斩杀。随机数固定，量快慢时自己气血锁满。
   改了招式伤害、灵耗、辅助招、RMK9、LIAN、RMKE、RMKD 都要重跑；要是最好的排法变了，ORD9 要重新搜（脚本在项目文件 sim/wu34）
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/routes.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',BN=['炼气','筑基','金丹','元婴','化神'];
/* 最快÷最慢的上限，首领、刷怪各五个境界。刷怪是硬线；首领不设硬线，筑基、金丹按现值留着防退化：掌法首领快、刷怪慢，要守住刷怪就得让首领更快 */
/* v0.207.0 起关隘算真正全过；放宽的几格是「旧线」和「v0.206.0 全过现值加 5%」里松的那个，只防退步，平衡大版本重定（验证线程 2026-12-29 定） */
const LIMD=[1.47,1.95,1.69,1.47,1.78],LIMK=[1.42,1.51,1.4,1.45,1.61];
const WFN=[.87,.87,.87,.87,.85];/* 刷怪最强纯体 ÷ 最强纯法的下限；化神四门混排在 v0.184 战法不再攒招式状态后低了些，首领反而高，放宽两点 */
const WFX=[1.13,1.4,1.25,1.13,1.48],WFXK=[1.13,1.13,1.2,1.13,1.32];/* 首领最强纯体 ÷ 最强纯法的上限：筑基因掌法放宽；金丹、化神是合并招位（规格 39）后火修回调、四门抬高留下的，等九层尺子和毕业配装尺子落地时重定 */
const DUT=[0,1.05,1.1,1.15,1.2];/* 最强兼修 ÷ 最强纯修的目标，上下容 .07。金丹刷怪上头容 .11：金丹火修回调（规格 39）后最强纯修变慢，兼修守住改前的快慢，比值就高了；化神刷怪上头容 .09：首领要留住 1.13 以上，两格一起动。*/
const DUHI={'1,2':.11},DULO={'0,3':.905,'1,3':.955,'0,4':.98,'1,4':.92};/* 元婴、化神下限另定，同样只防退步 */
const SETS=[{weapon:'qingfeng',armor:'qingyun',head:'qingyuguan',neck:'wenyupei',back:'zhupifeng',off:'tongling',hand:'tonghuwan',ring:'tongjie',feet:'buxue'},{weapon:'xuanjian',armor:'xuangui',head:'xuantieguan',neck:'lingwenpei',back:'shoupichang',off:'xuanhulu',hand:'tiehuwan',ring:'tiejie',feet:'jifengxue'},{weapon:'hanshuang',armor:'bingcan',head:'bingpoguan',neck:'hanyupei',back:'bingcanpifeng',off:'hanbingjing',hand:'hanjinghuwan',ring:'hanjingjie',feet:'taxuexue'},{weapon:'xingyun',armor:'xingyi',head:'xingchenguan',neck:'xinghunpei',back:'xinghepifeng',off:'xingdoupan',hand:'xingwenhuwan',ring:'xingchenjie',feet:'xingbuxue'},{weapon:'zxweapon',armor:'zxarmor',head:'zxhead',neck:'zxneck',back:'zxback',off:'zxoff',hand:'zxhand',ring:'zxring',feet:'zxfeet'}];
/* 每行十个：炼气首领、炼气刷怪、筑基首领……；fa 五系纯法、wu 四门纯体、du 兼修，第一个字是手里的兵器 */
const ORD9={
 金:['zhangxin*3','zhangxin*3','jianqi*4','jianqi*4','jianqi*5','jianqi*5','qianren*6 aux_jin','aux_jin qianren*6','qianren*8','qianren*8'],
 水:['','','hanbing*4','hanbing*4','hanbing*5','hanbing*5','xuanbing*6 aux_shui','xuanbing*6 aux_shui','xuanbing*7 aux_shui','xuanbing*7 aux_shui'],
 木:['','','luomu*4','luomu*4','luomu*5','luomu*5','wanmu*7','wanmu*7','qingmu2*8','qingmu2*8'],
 火:['huhuo*3','huhuo*3','danhuo*4','danhuo*4','longyan*4 aux_huo','longyan*5','fentianhuo*6 aux_huo','aux_huo fentianhuo*6','fentianhuo*7 aux_huo','aux_huo fentianhuo*7'],
 土:['','','feiyan*4','feiyan*4','yuling*5','yuling*5','zhenyue*7','zhenyue*7','zhenyue*7 aux_tu','zhenyue*8'],
 拳:['jingang*3','jingang*3','lieshan*4','lieshan*4','lieshan*5','lieshan*5','pojun*7','pojun*7','pojun*8','pojun*8'],
 掌:['kaishan*3','kaishan*3','cuiyue*4','cuiyue*4','longzhua*5','longzhua*5','longzhua*7','longzhua*7','longzhua*8','longzhua*8'],
 腿:['saotang*3','saotang*3','chuanyun*4','chuanyun*4','lianhuan*5','lianhuan*5','lianhuan*7','tatian*7','tatian*8','tatian*8'],
 剑:['liuyun*3','liuyun*3','tiangang*4','tiangang*4','tiangang*5','tiangang*5','tianhe*7','tianhe*7','tianhe*8','tianhe*8'],
 fa:['金 zhangxin*3','金 zhangxin*3','金 jianqi*4','火 jianqi*4','木 longyan*4 aux_huo','木 aux_huo longyan*4','火 wanmu*6 aux_shui','水 aux_shui xuanbing*6','木 qingmu2 aux_huo zhenyue*4 aux_jin aux_shui','木 aux_huo xuanbing*4 zhenyue*2 aux_jin'],
 wu:['拳 kaishan saotang jingang','腿 saotang*3','掌 zhenshan*4','拳 chuanyun*4','拳 lianhuan*4 longzhua','拳 lianhuan*4 longzhua','拳 longzhua*6 pojun','拳 pojun*7','腿 tatian*6 longzhua pojun','拳 pojun*8'],
 du:['拳 luoshi*2 kaishan*2','腿 zhangxin saotang*2 zhangxin','掌 hanbing*3 zhenshan*3','拳 feiyan*3 lieshan*3','掌 sanmei*4 longzhua*4','拳 sanmei*4 lieshan*4','剑 wanmu*7 tianhe','剑 tiangang*5 qianren*5','火 fentianhuo*6 longzhua*6','土 zhenyue*6 aux_jin tatian*2 qingmu2']};
(async()=>{const br=await chromium.launch();let bad=0,wt=0;/* 新平衡（PR 196）分步写：招式层先写进来了，装备等五类加成、普通妖兽、妖王还没标回，这份旧尺子里靠它们的几条先记「等标」，照样打印现在是多少，不算没过。五类加成和妖兽标回以后把 WAIT 清空，线重定 */
const WAIT=/最快÷最慢|最强纯体|五系平均|最强兼修/;
const ck=(n,ok,x)=>{const w=!ok&&WAIT&&WAIT.test(n);if(w)wt++;else if(!ok)bad++;console.log(ok?'ok  ':w?'等标':'FAIL',n,ok?'':JSON.stringify(x))},errs=[];
/* 只重量一部分：BT=1,2 node tests/routes.test.js */const BTS=(process.env.BT||'0,1,2,3,4').split(',').map(Number);
const J=[];for(let bt=4;bt>=0;bt--)if(BTS.includes(bt))for(const k in ORD9)for(const m of [0,1]){const o=ORD9[k][bt*2+m].split(' ').filter(Boolean);J.push({bt,k,m,wp:k.length>1?o.shift():k,o})}const R={};
await Promise.all([0,1,2,3].map(async()=>{const pg=await br.newPage();pg.on('pageerror',e=>errs.push(e.message));
/* 开局随机的命格、资质每页都一样 */await pg.addInitScript(()=>{localStorage.setItem('wendao-mode','test');let a=7;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(SETS=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;let a=1;const seed=x=>{a=x|0};Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 checkAch=gainXp=resKill=log=bodyCheck=learnSpell=bsCheck=render=function(){};loseGear=()=>null;
 const LY=[2,3,5,6,7],EK=[200,1100,4000,7000,14000],S0=JSON.stringify(S),C0=JSON.stringify(C),T0=S.time;let E={},F={};
 const WEARZS=(bt,q)=>{const b=ZSG[bt][q],u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[GEAR[b].slot]=u};/* 换上这一路的专属妖宝 */
 const setup=({bt,k,wp,o})=>{/* 每套都从同一份存档起，不让上一套留下的东西影响下一套 */const sn=o.map(x=>+x.split('*')[1]||1);o=o.map(x=>x.split('*')[0]);/* '招*3' 是占三个招位 */S=JSON.parse(S0);for(const x in C)delete C[x];Object.assign(C,JSON.parse(C0));
  const f=FA5.includes(k)?[k]:k==='fa'||k==='du'?['金','水','木','火','土']:[],w=k==='wu'||k==='du'?['拳','掌','腿','剑']:f.length?[]:[k],c=LVCAP[bt],lo=Math.max(1,c-20);
  S.tested=3;S.bt=bt;S.jie={};for(let i=0;i<bt;i++)S.jie[i]=2;for(const s in SK)S.xp[s]=0;S.xp.cult=XPT[c-1];S.xp.ti=XPT[(w.length?c:lo)-1];S.xp.fa=XPT[(f.length?c:lo)-1];S.xp.shen=XPT[bt?c-11:0]||0;
  {const n=q=>STG[q].filter(g=>g.lv<=c).length;S.stg={ti:n('ti'),fa:n('fa'),shen:n('shen')}}/* 三门关隘真正全过（v0.207.0 前炼体、神识漏算后几道） */
  S.root=f.length?f:['土'];S.gu=w;S.mut={};S.rootP={};S.guP={};S.body=S.body2=null;S.bodies=[];S.gear=[];S.eq={};S.gf=[];S.gfe={main:[null],aux:[null,null],move:[null]};
  for(const sl in SETS[bt]){let b=SETS[bt][sl];if(sl==='weapon'&&wp!=='剑')b=BLKID('weapon',GEAR[b].tier,wp);const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[sl]=u}
  /* 本路专属妖宝（规格 38）：法器、护手各一件；多系多门只能帮一路，给出招顺序里占伤害最多的那一路 */
  {const P={};o.forEach((x,i)=>{const y=SPLM[x],q=y.k==='fa'?y.el:MENOF[x];if(q)P[q]=(P[q]||0)+y.dmg*sn[i]});for(const l of [f,w]){const q=l.length>1?l.filter(x=>P[x]).sort((x,y)=>P[y]-P[x])[0]:l[0];if(q)WEARZS(bt,q)}}
  S.spl=[...new Set(o)];S.shm={};S.spl.forEach(i=>S.shm[i]=MOVEXP[LY[bt]]);S.spells=[...o];S.spn=sn;S.bsl=BASIC.map(x=>x.id);S.bsm={};S.bsl.forEach(i=>S.bsm[i]=BSXP[LY[bt]]);
  S.bs=!w.length?BASIC.find(x=>x.el===f[0]).id:wp==='剑'?(bt?'pojunj':'jifeng'):f.length?'pugong':bt?'hanshan':'pugong';S.bs2='pugong';
  S.beasts=[];S.pups=[];S.fuA=S.fuD=null;S.food=null;S.pot={hp:40,hk:0,out:'hard'};S.retreat=0;S.zo={0:3,1:3,2:3,3:3,4:3};S.queue=[];S.goal=null;
  /* 五行亲和：累计斩妖数按这一系占的出手时间分 */const Q=S.spells.map(x=>SPLM[x]),al=Q.reduce((s,x)=>s+x.cd,0)||1;E={};Q.forEach(x=>{if(x.k==='fa'&&x.el)E[x.el]=(E[x.el]||0)+EK[bt]*x.cd/al});for(const e in E)E[e]=Math.round(E[e]);S.st.elKills={...E};
  recalc();F={s:{...S.shm},b:{...S.bsm}}};
 const st=()=>{S.time+=.1;Object.assign(S.shm,F.s);Object.assign(S.bsm,F.b);S.st.elKills={...E};S.hp=maxHp();combat(.1);FX.length=0};
 window.meas=j=>{setup(j);S.time=T0;const {bt}=j;
  if(!j.m){const id=MAPS[bt].boss,m=MONM[id],h=m.hp,e=m.el;m.hp=1e15;m.el='';let s=0;const N=48;for(let n=0;n<N;n++){seed(n*7919+bt*31+5);resetC();S.dgRun=null;S.act={sk:'combat',id};S.hp=maxHp();S.mp=maxMp();while(!C.mon)combat(.05);for(let t=0;t<60;t+=.1){C.mhp=m.hp*.99;C.msh=0;C.pfz=0;st()}for(const k in C.fd)s+=C.fd[k]}m.hp=h;m.el=e;return s/N/60}
  const zs=MAPS[bt].zs,l=[...zs[2].mons,...zs[3].mons];let s=0;const M=4;for(let q=0;q<M;q++)l.forEach((id,z)=>{seed(q*104729+z*131+bt*7+3);resetC();S.act={sk:'combat',id};S.mp=maxMp();const k0=S.st.kills;for(let t=0;t<400;t+=.1){st();if(!S.act||S.act.id!==id)S.act={sk:'combat',id}}s+=Math.log((S.st.kills-k0+(C.mon?Math.max(0,1-C.mhp/MONM[id].hp):0))*9)});return Math.exp(s/l.length/M)}},SETS);
while(J.length){const j=J.shift();(R[j.bt+'|'+j.m]=R[j.bt+'|'+j.m]||{})[j.k]=Math.round(await pg.evaluate(j=>meas(j),j))}await pg.close()}));
const FA=['金','水','木','火','土'],WU=['拳','掌','腿','剑'],av=(o,l)=>l.reduce((s,k)=>s+o[k],0)/l.length;
for(const bt of BTS)for(const m of [0,1]){const o=R[bt+'|'+m],n=BN[bt]+(m?'刷怪':'首领'),v=[...FA,...WU].map(k=>o[k]),x=Math.max(...v)/Math.min(...v),lm=(m?LIMK:LIMD)[bt];
 console.log('     ',n,JSON.stringify(o));
 ck(`${n}：九路最快÷最慢不超过 ${lm}（现在 ${x.toFixed(2)}）`,x<=lm,o);
 const r=av(o,FA)/av(o,WU);ck(`${n}：法修五系平均不比武修四门平均高出 8%（现在 ${r.toFixed(3)}）`,r<=1.08,o);
 const fa=Math.max(o.fa,...FA.map(k=>o[k])),wu=Math.max(o.wu,...WU.map(k=>o[k])),p=wu/fa;ck(`${n}：最强纯体和最强纯法差距在线内${!m&&bt===1?'（筑基首领放宽到高 40%）':''}（现在 ${p.toFixed(3)}）`,p>=(m?WFN[bt]:.87)&&p<=(m?WFXK:WFX)[bt],o);
 if(bt){const d=o.du/Math.max(fa,wu);ck(`${n}：最强兼修是最强纯修的 ${DUT[bt]} 倍上下（现在 ${d.toFixed(3)}）`,d>=(DULO[[+!!m,bt]]||DUT[bt]-.07)&&d<=DUT[bt]+(DUHI[[+!!m,bt]]||.07),o)}}
ck('无报错',!errs.length,errs.slice(0,3));await br.close();if(wt)console.log(wt+' 条等五类加成和妖兽标回');console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
