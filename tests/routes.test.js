/* 回归：九路快慢、纯法对纯体、兼修对纯修（v0.177.0，规格 34 的尺子）
   人：五个境界各自圆满，本阶良品全套、本路兵器，关隘全过，五行亲和按第一世的累计斩妖数，熟练按境界，灵根根骨自己设。
   招：每一格用搜出来的最好排法（下面的 ORD9，BALANCE.md 有说明），可带辅助招和战法。
   量：首领去掉五行、锁住气血量每秒伤害；刷怪用真实妖兽，打最后两处四种，量每小时斩杀。随机数固定，量快慢时自己气血锁满。
   改了招式伤害、灵耗、辅助招、RMK9、LIAN、RMKE、RMKD 都要重跑；要是最好的排法变了，ORD9 要重新搜（脚本在项目文件 sim/wu34）
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/routes.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',BN=['炼气','筑基','金丹','元婴','化神'];
/* 最快÷最慢的上限，首领、刷怪各五个境界。刷怪是硬线；首领不设硬线，筑基、金丹按现值留着防退化：掌法首领快、刷怪慢，要守住刷怪就得让首领更快 */
const LIMD=[1.4,1.95,1.55,1.4,1.4],LIMK=[1.35,1.4,1.4,1.35,1.3];
const WFX=[1.13,1.25,1.13,1.13,1.13];/* 首领最强纯体 ÷ 最强纯法的上限，筑基因掌法放宽 */
const DUT=[0,1.05,1.1,1.15,1.2];/* 最强兼修 ÷ 最强纯修的目标 */
const SETS=[{weapon:'qingfeng',armor:'qingyun',head:'qingyuguan',neck:'wenyupei',back:'zhupifeng',off:'tongling',hand:'tonghuwan',ring:'tongjie',feet:'buxue'},{weapon:'xuanjian',armor:'xuangui',head:'xuantieguan',neck:'lingwenpei',back:'shoupichang',off:'xuanhulu',hand:'tiehuwan',ring:'tiejie',feet:'jifengxue'},{weapon:'hanshuang',armor:'bingcan',head:'bingpoguan',neck:'hanyupei',back:'bingcanpifeng',off:'hanbingjing',hand:'hanjinghuwan',ring:'hanjingjie',feet:'taxuexue'},{weapon:'xingyun',armor:'xingyi',head:'xingchenguan',neck:'xinghunpei',back:'xinghepifeng',off:'xingdoupan',hand:'xingwenhuwan',ring:'xingchenjie',feet:'xingbuxue'},{weapon:'zxweapon',armor:'zxarmor',head:'zxhead',neck:'zxneck',back:'zxback',off:'zxoff',hand:'zxhand',ring:'zxring',feet:'zxfeet'}];
/* 每行十个：炼气首领、炼气刷怪、筑基首领……；fa 五系纯法、wu 四门纯体、du 兼修，第一个字是手里的兵器 */
const ORD9={
 金:['zhangxin zhangxin zhangxin @bs','@bs zhangxin zhangxin zhangxin','aux_jin jianqi @bs jianqi','aux_jin jianqi jianqi @bs','jianqi aux_jin jianqi @bs','aux_jin @bs jianqi jianqi','@bs qianren qianren @bs qianren aux_jin','qianren qianren @bs aux_jin','qianren aux_jin qianren @bs','aux_jin qianren qianren @bs'],
 水:['@bs @bs @bs @bs @bs @bs @bs @bs @bs bingzhui @bs','@bs @bs @bs @bs @bs @bs @bs @bs bingzhui @bs @bs','hanbing @bs','@bs hanbing hanbing @bs @bs hanbing','hanbing @bs hanbing @bs','hanbing @bs','xuanbing aux_shui','aux_shui xuanbing','xuanbing aux_shui','aux_shui xuanbing aux_shui'],
 木:['@bs @bs @bs @bs @bs @bs tengfu @bs @bs','@bs @bs @bs @bs tengfu @bs @bs @bs @bs @bs @bs','luomu luomu @bs @bs luomu','@bs luomu luomu @bs luomu','luomu luomu @bs @bs','@bs luomu luomu @bs','@bs wanmu','wanmu @bs','qingmu2 @bs','@bs qingmu2'],
 火:['huhuo @bs huhuo','@bs huhuo huhuo huhuo @bs','aux_huo danhuo danhuo @bs','lieyan @bs','aux_huo longyan danhuo2 @bs','aux_huo danhuo2 longyan @bs','aux_huo aux_huo fentianhuo fentianhuo','fentianhuo aux_huo fentianhuo','aux_huo fentianhuo aux_huo fentianhuo','fentianhuo aux_huo'],
 土:['@bs @bs @bs @bs @bs @bs luoshi @bs @bs @bs @bs @bs @bs','@bs @bs @bs luoshi @bs @bs @bs @bs @bs @bs @bs','feiyan feiyan @bs @bs','feiyan @bs feiyan @bs','yuling @bs','yuling yuling @bs @bs','aux_tu zhenyue @bs aux_tu zhenyue zhenyue','aux_tu zhenyue @bs zhenyue','aux_tu zhenyue aux_tu','@bs zhenyue zhenyue'],
 拳:['jingang','jingang','@bs lieshan lieshan lieshan','lieshan @bs lieshan @bs','lieshan lieshan lieshan','lieshan','pojun','pojun pojun pojun pojun @bs pojun','pojun pojun','pojun pojun pojun pojun pojun'],
 掌:['kaishan','kaishan','zhenshan cuiyue cuiyue zhenshan','zhenshan zhenshan cuiyue','longzhua longzhua longzhua longzhua','longzhua longzhua longzhua longzhua','longzhua longzhua @bs longzhua @bs longzhua','longzhua','longzhua longzhua','longzhua'],
 腿:['saotang','saotang','chuanyun chuanyun','chuanyun chuanyun','lianhuan lianhuan lianhuan','lianhuan','lianhuan tatian tatian tatian tatian tatian','tatian tatian tatian lianhuan tatian','tatian','tatian'],
 剑:['liuyun liuyun liuyun','liuyun liuyun liuyun','tiangang tiangang tiangang','tiangang tiangang tiangang','tiangang','tiangang tiangang tiangang tiangang','tianhe tianhe tianhe tianhe wanjian','tianhe wanjian tianhe tianhe','tianhe tianhe','tianhe tianhe wanjian tianhe'],
 fa:['金 zhangxin zhangxin zhangxin @bs','金 @bs zhangxin zhangxin zhangxin','金 aux_jin jianqi jianqi @bs','火 jianqi @bs aux_jin jianqi','火 aux_huo danhuo2 longyan @bs','木 longyan @bs aux_huo longyan','金 @bs qianren qianren @bs qianren aux_jin','水 aux_shui xuanbing','木 qingmu2 aux_huo zhenyue aux_jin aux_jin aux_shui','土 qingmu2 aux_huo zhenyue aux_jin aux_jin aux_shui'],
 wu:['拳 jingang kaishan saotang','腿 saotang','腿 zhenshan chuanyun lieshan','拳 chuanyun chuanyun chuanyun','腿 lianhuan lianhuan longzhua','掌 longzhua','掌 @bs pojun longzhua pojun pojun','拳 pojun pojun longzhua pojun','拳 longzhua tatian pojun pojun','腿 tatian tatian longzhua pojun'],
 du:['拳 kaishan tengfu','拳 jingang huhuo huhuo','腿 zhenshan kongshui zhenshan jianqi jianqi','剑 tiangang feiyan feiyan tiangang feiyan','掌 yuling longzhua jianqi longzhua longzhua yuling lieshan','剑 tiangang longyan aux_huo longyan','水 qianren pojun aux_jin qianren longzhua','金 aux_jin qianren qianren pojun pojun','火 fentianhuo longzhua','土 zhenyue aux_jin tatian qingmu2']};
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))},errs=[];
const J=[];for(let bt=4;bt>=0;bt--)for(const k in ORD9)for(const m of [0,1]){const o=ORD9[k][bt*2+m].split(' ');J.push({bt,k,m,wp:k.length>1?o.shift():k,o})}const R={};
await Promise.all([0,1,2].map(async()=>{const pg=await br.newPage();pg.on('pageerror',e=>errs.push(e.message));
/* 开局随机的命格、资质每页都一样 */await pg.addInitScript(()=>{localStorage.setItem('wendao-mode','test');let a=7;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(SETS=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;let a=1;const seed=x=>{a=x|0};Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 checkAch=gainXp=resKill=log=bodyCheck=learnSpell=bsCheck=render=function(){};loseGear=()=>null;
 const LY=[2,3,5,6,7],EK=[200,1100,4000,7000,14000],S0=JSON.stringify(S),C0=JSON.stringify(C),T0=S.time;let E={},F={};
 const setup=({bt,k,wp,o})=>{/* 每套都从同一份存档起，不让上一套留下的东西影响下一套 */S=JSON.parse(S0);for(const x in C)delete C[x];Object.assign(C,JSON.parse(C0));
  const f=FA5.includes(k)?[k]:k==='fa'||k==='du'?['金','水','木','火','土']:[],w=k==='wu'||k==='du'?['拳','掌','腿','剑']:f.length?[]:[k],c=LVCAP[bt],lo=Math.max(1,c-20);
  S.tested=3;S.bt=bt;S.jie={};for(let i=0;i<bt;i++)S.jie[i]=2;for(const s in SK)S.xp[s]=0;S.xp.cult=XPT[c-1];S.xp.ti=XPT[(w.length?c:lo)-1];S.xp.fa=XPT[(f.length?c:lo)-1];S.xp.shen=XPT[bt?c-11:0]||0;
  let bi=0;BODY.forEach((x,i)=>{if(L('ti')>=x.lv)bi=i});S.stg={ti:bi,shen:bt+1,fa:STG.fa.filter(g=>g.lv<=L('fa')).length};
  S.root=f.length?f:['土'];S.gu=w;S.mut={};S.rootP={};S.guP={};S.body=S.body2=null;S.bodies=[];S.gear=[];S.eq={};S.gf=[];S.gfe={main:[null],aux:[null,null],move:[null]};
  for(const sl in SETS[bt]){let b=SETS[bt][sl];if(sl==='weapon'&&wp!=='剑')b=BLKID('weapon',GEAR[b].tier,wp);const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[sl]=u}
  S.spl=[...new Set(o.filter(x=>x[0]!=='@'))];S.shm={};S.spl.forEach(i=>S.shm[i]=MOVEXP[LY[bt]]);S.spells=[...o];S.bsl=BASIC.map(x=>x.id);S.bsm={};S.bsl.forEach(i=>S.bsm[i]=BSXP[LY[bt]]);
  S.bs=!w.length?BASIC.find(x=>x.el===f[0]).id:wp==='剑'?(bt?'pojunj':'jifeng'):f.length?'pugong':bt?'hanshan':'pugong';S.bs2='pugong';
  S.beasts=[];S.pups=[];S.fuA=S.fuD=null;S.food=null;S.pot={hp:40,hk:0,out:'hard'};S.retreat=0;S.zo={0:3,1:3,2:3,3:3,4:3};S.queue=[];S.goal=null;
  /* 五行亲和：累计斩妖数按这一系占的出手时间分 */const Q=S.spells.filter(x=>x[0]!=='@').map(x=>SPLM[x]),al=Q.reduce((s,x)=>s+x.cd,0);E={};Q.forEach(x=>{if(x.k==='fa'&&x.el)E[x.el]=(E[x.el]||0)+EK[bt]*x.cd/al});for(const e in E)E[e]=Math.round(E[e]);S.st.elKills={...E};
  recalc();F={s:{...S.shm},b:{...S.bsm}}};
 const st=()=>{S.time+=.1;Object.assign(S.shm,F.s);Object.assign(S.bsm,F.b);S.st.elKills={...E};S.hp=maxHp();combat(.1);FX.length=0};
 window.meas=j=>{setup(j);S.time=T0;const {bt}=j;
  if(!j.m){const id=MAPS[bt].boss,m=MONM[id],h=m.hp,e=m.el;m.hp=1e15;m.el='';let s=0;const N=48;for(let n=0;n<N;n++){seed(n*7919+bt*31+5);resetC();S.dgRun=null;S.act={sk:'combat',id};S.hp=maxHp();S.mp=maxMp();while(!C.mon)combat(.05);for(let t=0;t<60;t+=.1){C.mhp=m.hp*.99;C.msh=0;C.pfz=0;st()}for(const k in C.fd)s+=C.fd[k]}m.hp=h;m.el=e;return s/N/60}
  const zs=MAPS[bt].zs,l=[...zs[2].mons,...zs[3].mons];let s=0;const M=4;for(let q=0;q<M;q++)l.forEach((id,z)=>{seed(q*104729+z*131+bt*7+3);resetC();S.act={sk:'combat',id};S.mp=maxMp();const k0=S.st.kills;for(let t=0;t<400;t+=.1){st();if(!S.act||S.act.id!==id)S.act={sk:'combat',id}}s+=Math.log((S.st.kills-k0+(C.mon?Math.max(0,1-C.mhp/MONM[id].hp):0))*9)});return Math.exp(s/l.length/M)}},SETS);
while(J.length){const j=J.shift();(R[j.bt+'|'+j.m]=R[j.bt+'|'+j.m]||{})[j.k]=Math.round(await pg.evaluate(j=>meas(j),j))}await pg.close()}));
const FA=['金','水','木','火','土'],WU=['拳','掌','腿','剑'],av=(o,l)=>l.reduce((s,k)=>s+o[k],0)/l.length;
for(let bt=0;bt<5;bt++)for(const m of [0,1]){const o=R[bt+'|'+m],n=BN[bt]+(m?'刷怪':'首领'),v=[...FA,...WU].map(k=>o[k]),x=Math.max(...v)/Math.min(...v),lm=(m?LIMK:LIMD)[bt];
 console.log('     ',n,JSON.stringify(o));
 ck(`${n}：九路最快÷最慢不超过 ${lm}（现在 ${x.toFixed(2)}）`,x<=lm,o);
 const r=av(o,FA)/av(o,WU);ck(`${n}：法修五系平均不比武修四门平均高出 8%（现在 ${r.toFixed(3)}）`,r<=1.08,o);
 const fa=Math.max(o.fa,...FA.map(k=>o[k])),wu=Math.max(o.wu,...WU.map(k=>o[k])),p=wu/fa;ck(`${n}：最强纯体和最强纯法相差不过 13%${!m&&bt===1?'（筑基首领放宽到高 25%）':''}（现在 ${p.toFixed(3)}）`,p>=.87&&p<=(m?1.13:WFX[bt]),o);
 if(bt){const d=o.du/Math.max(fa,wu);ck(`${n}：最强兼修是最强纯修的 ${DUT[bt]} 倍上下（现在 ${d.toFixed(3)}）`,Math.abs(d-DUT[bt])<=.07,o)}}
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
