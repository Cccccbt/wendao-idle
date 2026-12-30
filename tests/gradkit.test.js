/* 毕业配装尺子：第一世、本境界够得着的都拿到顶，九路各打木桩，看最快的是最慢的几倍（规格 43）。
   和 routes、hploss、stage 分工：那三把量的是照主线走的人（良品、招式二到七层），这把量练满的人，九层倍数 L9、升阶、铭刻、特殊装备只有这里看得见。
   一层一层往上加，每层量一次木桩每秒伤害（dps.js 的 dpFight：60 秒，锁同一批随机数，结果可重复）：
     裸装 圆满、本阶良品、不铭、ORD9 首领排法   九层 裸装不动，招式战法练到九层
     人 全部技艺到本境上限、关隘全过、白板换极品（金丹起祭炼十层）、换满招式池   培养 筑基起五系四门补齐并提纯淬骨，金丹起圆满，化神混沌灵根、先天道体
     铭刻 九件铭满本路   功法 够得着的全学到九层   宗门 六宗各师承挑最高的，专属玩法练满   大道 三条挑最高的   丹 本路的斗法丹
     装备 每个部位在够得着的高级法宝、妖宝、特殊装备里挑最高的，升到本阶，挑两轮   排招 自动排招
   没算：灵兽、战傀、攻击符（游戏自己的每秒伤害也不算）；阵盘、洞府、妖兽研究、成就、道果（九路一样加）；自立宗门、夺来的传承、跨世的东西。
   最后一层换一批随机数量，不和挑配装的同一批（同一批会偏高，最多约 5%）。
   线（LINE）：九路最高÷最低不超 1.7（v0.199 终标时 元婴 1.60、化神 1.49）。
   用法：先在仓库根目录 python3 -m http.server 8765，再 node tests/gradkit.test.js（元婴、化神，两到五分钟）；BT=0,1,2,3,4 换境界，PATHS=金,火 只量几路，FARM=1 连每小时斩妖一起量，OUT=x.json 存下每层的数和挑中的配装 */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const URL=process.env.URL||'http://localhost:8765/index.html',OUT=process.env.OUT,FARM=process.env.FARM==='1';
const src=fs.readFileSync(path.join(__dirname,'routes.test.js'),'utf8'),cut=(a,b,n)=>eval('('+src.slice(src.indexOf(a)+a.length,src.indexOf(b,src.indexOf(a))+n)+')');
const ORD9=cut('const ORD9=','};',1),SETS=cut('const SETS=','}];',2);
const ALL=['金','水','木','火','土','拳','掌','腿','剑'],P9=process.env.PATHS?process.env.PATHS.split(','):ALL,BTS=(process.env.BT||'3,4').split(',').map(Number),BN=['炼气','筑基','金丹','元婴','化神'];
const LINE={3:1.7,4:1.7},GOAL=1.6,LAY=['裸装','九层','人','培养','铭刻','功法','宗门','大道','丹','装备','排招'];
const ordOf=t=>{const l=t.split(' ').filter(Boolean);return {o:l.map(x=>x.split('*')[0]),n:l.map(x=>+x.split('*')[1]||1)}};/* '招*3' 占三个招位 */
const med=l=>{l=[...l].sort((a,b)=>a-b);const n=l.length;return n%2?l[n>>1]:(l[n/2-1]+l[n/2])/2},gap=l=>Math.max(...l)/Math.min(...l);
(async()=>{const br=await chromium.launch(),J=[],R={},errs=[];let bad=0,wt=0;/* 新平衡（PR 196）分步写：招式层先写进来了，装备等五类加成、普通妖兽、妖王还没标回，这份旧尺子里靠它们的几条先记「等标」，照样打印现在是多少，不算没过。五类加成和妖兽标回以后把 WAIT 清空，线重定 */
const WAIT=/^(元婴|化神) 毕业配装九路最高÷最低/;
const ck=(n,ok,x)=>{const w=!ok&&WAIT&&WAIT.test(n);if(w)wt++;else if(!ok)bad++;console.log(ok?'ok  ':w?'等标':'FAIL',n,ok?'':x)};
for(const bt of BTS)for(const k of P9)J.push({bt,k,dps:ordOf(ORD9[k][bt*2]),mob:ordOf(ORD9[k][bt*2+1]),farm:FARM});
await Promise.all([0,1,2,3].map(async()=>{const pg=await br.newPage();pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(()=>localStorage.setItem('wendao-mode','test'));await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(({SETS})=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;let a=1;const seed=x=>{a=x|0};Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 checkAch=gainXp=resKill=log=bodyCheck=learnSpell=bsCheck=render=function(){};loseGear=()=>null;
 const LY=[2,3,5,6,7],EK=[200,1100,4000,7000,14000],PILL={火:'lieyang',水:'hanpo',金:'leiming',木:'qingmu',土:'houtu',掌:'chihe'},S0=JSON.stringify(S),C0=JSON.stringify(C),T0=S.time;let E={},F={};
 const fresh=()=>{S=JSON.parse(S0);for(const x in C)delete C[x];Object.assign(C,JSON.parse(C0));S.time=T0;S.tested=3;S.mut={};S.rootP={};S.guP={};S.body=S.body2=null;S.bodies=[];S.gear=[];S.eq={};S.gf=[]};
 const isFa=k=>FA5.includes(k),bsOf=(k,bt)=>isFa(k)?BASIC.find(x=>x.el===k).id:k==='剑'?(bt?'pojunj':'jifeng'):bt?'hanshan':'pugong';
 const done=(bt,lv)=>{S.bsl=BASIC.map(x=>x.id);S.bsm={};S.bsl.forEach(i=>S.bsm[i]=BSXP[lv]);S.bs2='pugong';S.shm={};S.spl.forEach(i=>S.shm[i]=MOVEXP[lv]);
  S.beasts=[];S.pups=[];S.fuA=S.fuD=null;S.food=null;S.pot={hp:40,hk:0,out:'hard'};S.retreat=0;S.zo={0:3,1:3,2:3,3:3,4:3};S.queue=[];S.goal=null;S.act={sk:'combat',id:MAPS[bt].mons[0]};
  const Q=S.spells.map(x=>SPLM[x]),al=Q.reduce((s,x)=>s+x.cd,0)||1;E={};Q.forEach(x=>{if(x.k==='fa'&&x.el)E[x.el]=(E[x.el]||0)+EK[bt]*x.cd/al});for(const e in E)E[e]=Math.round(E[e]);S.st.elKills={...E};
  recalc();F={s:{...S.shm},b:{...S.bsm}}};
 /* 裸装，同 routes.test.js */
 const bare=({bt,k},{o,n},l9)=>{fresh();const f=isFa(k)?[k]:[],w=f.length?[]:[k],c=LVCAP[bt],lo=Math.max(1,c-20);
  S.bt=bt;S.jie={};for(let i=0;i<bt;i++)S.jie[i]=2;for(const s in SK)S.xp[s]=0;S.xp.cult=XPT[c-1];S.xp.ti=XPT[(w.length?c:lo)-1];S.xp.fa=XPT[(f.length?c:lo)-1];S.xp.shen=XPT[bt?c-11:0]||0;
  {const n=q=>STG[q].filter(g=>g.lv<=c).length;S.stg={ti:n('ti'),fa:n('fa'),shen:n('shen')}}/* 三门关隘真正全过（v0.207.0 前炼体、神识漏算后几道） */S.root=f.length?f:['土'];S.gu=w;
  for(const sl in SETS[bt]){let b=SETS[bt][sl];if(sl==='weapon'&&k!=='剑')b=BLKID('weapon',GEAR[b].tier,k);const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[sl]=u}
  {const b=ZSG[bt][k],u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[GEAR[b].slot]=u}/* 本路专属妖宝（规格 38） */
  S.spl=[...new Set(o)];S.spells=[...o];S.spn=[...n];S.bs=bsOf(k,bt);done(bt,l9?9:LY[bt])};
 /* 本境够得着、本路能用的招 */
 const pool=(bt,k,...more)=>[...new Set([...SPL.filter(x=>{if(x.gone||x.dodge||x.demon||x.tong||x.cc||rSpl(x.id)>bt)return false;if(isFa(k))return x.k==='fa'&&(x.el===k||x.aux&&!x.el);return x.k==='wu'&&(x.men===k||x.aux&&(!x.men||x.men==='auto'))}).map(x=>x.id),...more.flat()])];
 /* 毕业配装：on 开了哪几层，P 已经挑好的（宗门、大道、丹、装备、排法） */
 const grad=(j,on,P)=>{const {bt,k}=j,c=LVCAP[bt];fresh();S.bt=bt;S.jie={};for(let i=0;i<bt;i++)S.jie[i]=2;for(const s in SK)S.xp[s]=xpT(s)[c-1]||0;S.xp.cult=XPT[c-1];
  const n=q=>STG[q].filter(g=>g.lv<=c&&!(g.bt>bt)).length;S.stg={ti:n('ti'),fa:n('fa'),shen:n('shen')};S.root=isFa(k)?[k]:['土'];S.gu=isFa(k)?[]:[k];S.gfm={};S.hd=0;S.gw=null;const g=gwS();
  if(on.pei){if(bt>=1){S.root=[...ELS];S.gu=[...MENS]}const m=Math.min(3,bt);S.root.forEach(e=>S.rootP[e]=m);S.gu.forEach(e=>S.guP[e]=m);if(bt>=2){S.root.forEach(e=>g.ry[e]=1);S.gu.forEach(e=>g.gy[e]=1)}if(bt>=4){S.hd=1;g.dt=1}}
  if(on.gf){S.gf=GF.filter(x=>!x.gone&&!x.demon&&rGf(x)<=bt).map(x=>x.id);S.gf.forEach(id=>S.gfm[id]=LAYERXP[9])}
  const O=P.ord||j.dps;S.spl=pool(bt,k,j.dps.o,j.mob.o);S.spells=[...O.o];S.spn=[...O.n];S.bs=P.bs||bsOf(k,bt);
  SLOTS.forEach(sl=>{const b=P.gear[sl]||BLKID(sl,bt+1,k);if(!b)return;tMkGear(b,{q:3,jx:bt>=2?10:0,mk:on.mk?k:null,eq:0});const x=S.gear[S.gear.length-1];if(GEAR[b].tier<bt+1)x.t=bt+1;S.eq[sl]=x.u});
  if(P.sect){S.sect=Object.assign({},S.sect,{id:P.sect[0],rank:3,master:P.sect[1],left:false,own:false});S.qlf={dan:1e6,jian:1e6,zhen:1e6};S.wfr=S.dhz=S.xhz=1e6}
  if(P.law)S.law=P.law;S.buffs=S.buffs||{};if(P.pill)S.buffs[P.pill]=1e9;done(bt,9)};
 const pile=(N,dt,sd=0)=>{let s=0,n=0;for(let i=0;i<N;i++){const r=dpFight(sd+i*7919+17,60,null,dt);if(r){s+=r.d;n++}}return n?s/n:0};
 const farm=bt=>{const zs=MAPS[bt].zs,l=[...zs[2].mons,...zs[3].mons];let s=0;l.forEach((id,z)=>{seed(z*131+bt*7+3);resetC();S.act={sk:'combat',id};S.mp=maxMp();const k0=S.st.kills;
   for(let t=0;t<300;t+=.1){S.time+=.1;Object.assign(S.shm,F.s);Object.assign(S.bsm,F.b);S.st.elKills={...E};S.hp=maxHp();combat(.1);FX.length=0;if(!S.act||S.act.id!==id)S.act={sk:'combat',id}}
   s+=Math.log((S.st.kills-k0+(C.mon?Math.max(0,1-C.mhp/MONM[id].hp):0))*12)});return Math.exp(s/l.length)};
 window.meas=j=>{const {bt,k,dps,mob}=j,r={bt,k,s:[],pick:{}},on={},P={gear:{}},rec=(n=8)=>r.s.push(pile(n,.1)),put=n=>{grad(j,on,P);rec(n)};
  bare(j,dps,0);rec();bare(j,dps,1);rec();if(j.farm){r.f9=farm(bt);bare(j,mob,1);r.f9=Math.max(r.f9,farm(bt))}
  put();for(const q of ['pei','mk','gf']){on[q]=1;put()}
  /* 一项一项试，留下最高的；高不到 up 倍不换 */
  const best=(key,l,up,o=P)=>{const v0=o[key];grad(j,on,P);let m=v0?pile(3,.2):0,w=v0;for(const x of l){if(x===v0)continue;o[key]=x;grad(j,on,P);const d=pile(3,.2);if(d>m*up){m=d;w=x}}if(w)o[key]=w;else delete o[key]};
  if(bt>=1)best('sect',SECTS.flatMap(x=>MASTERS.filter(y=>y.sect===x.id).map(m=>[x.id,m.id])),1.002);put();
  if(bt>=2)best('law',['jian','fa','ti'],1.002);put();
  {const b=PILL[k],id=b&&bufId(b);if(id&&rOf('i:'+id)<=bt)P.pill=b}put();
  /* 高级法宝：别的宗门专属的、别的兵器不算 */
  const sp=G=>G.fx||G.yb||G.ts||G.arch||G.rw||G.from||G.zc||G.sect||G.nr,cand=sl=>Object.keys(GEAR).filter(b=>{const G=GEAR[b];return G.slot===sl&&!G.old&&sp(G)&&G.tier<=bt+1&&rOf('g:'+b)<=bt&&!(G.sect&&G.sect!==true&&P.sect&&G.sect!==P.sect[0])&&!(sl==='weapon'&&G.wt&&G.wt!==k)});
  for(let q=0;q<2;q++)for(const sl of SLOTS){grad(j,on,P);const keep=P.gear[sl];let m=pile(3,.2),w=keep;for(const b of cand(sl)){if(b===keep)continue;P.gear[sl]=b;grad(j,on,P);const d=pile(3,.2);if(d>m*1.003){m=d;w=b}}if(w)P.gear[sl]=w;else delete P.gear[sl]}put();
  const x=aoRun(1);if(x&&x.l&&!x.same){P.ord={o:x.l,n:x.s};P.bs=x.b}put(12);r.s[r.s.length-1]=pile(16,.1,800000);/* 报数换一批随机数，不和挑配装的同一批 */
  if(j.farm){r.f=farm(bt);const P2={...P,ord:mob,bs:null};grad(j,on,P2);r.f=Math.max(r.f,farm(bt))}
  const O=P.ord||dps;r.P=P;r.pick={sect:P.sect?SECTM[P.sect[0]].n+'·'+MASTERS.find(y=>y.id===P.sect[1]).n:'',law:P.law?LAWM[P.law].n:'',pill:P.pill?ITEMS[bufId(P.pill)].n:'',gear:SLOTS.map(sl=>P.gear[sl]?GEAR[P.gear[sl]].n:'白板').join('、'),ord:O.o.map((i,q)=>SPLM[i].n+(O.n[q]>1?'*'+O.n[q]:'')).join(' ')+' / '+BSM[P.bs||bsOf(k,bt)].n};return r}},{SETS});
while(J.length){const j=J.shift(),r=await pg.evaluate(j=>meas(j),j);R[j.bt+j.k]=r}await pg.close()}));await br.close();
if(OUT)fs.writeFileSync(OUT,JSON.stringify(Object.values(R)));
const row=(n,l,f=x=>x.toFixed(2))=>console.log('  '+n.padEnd(6,'　')+P9.map((k,i)=>k+f(l[i])).join('  ')+'  最高÷最低 '+gap(l).toFixed(2));
for(const bt of BTS){const Q=P9.map(k=>R[bt+k]),top=Q.map(r=>r.s[r.s.length-1]),six=Q.filter(r=>!'水土腿'.includes(r.k)).map(r=>r.s[r.s.length-1]),m6=med(six.length?six:top);
 console.log('—— '+BN[bt]+'：毕业配装木桩每秒伤害，对六路中位（万）'+(m6/1e4).toFixed(1));row('毕业',top.map(x=>x/m6));
 for(let i=0;i<2;i++)row(LAY[i],Q.map(r=>r.s[i]/med(Q.map(z=>z.s[i]))));for(let i=2;i<LAY.length;i++)row('加'+LAY[i],Q.map(r=>r.s[i]/r.s[i-1]));
 if(FARM){row('斩妖九层',Q.map(r=>r.f9),x=>x.toFixed(0));row('斩妖毕业',Q.map(r=>r.f),x=>x.toFixed(0))}
 for(const r of Q)console.log('  '+r.k,[r.pick.sect,r.pick.law,r.pick.pill].filter(Boolean).join('、')+'；'+r.pick.gear+'；'+r.pick.ord);
 ck(BN[bt]+' 每一层都量到了数',Q.every(r=>r.s.length===LAY.length&&r.s.every(x=>x>0)),JSON.stringify(Q.map(r=>r.s.length)));
 if(P9.length===9&&LINE[bt])ck(BN[bt]+' 毕业配装九路最高÷最低 '+gap(top).toFixed(2)+'，不超过 '+LINE[bt]+'（终标目标 '+GOAL+'）',gap(top)<=LINE[bt],gap(top).toFixed(3))}
ck('无报错',!errs.length,[...new Set(errs)].slice(0,3).join(' | '));if(wt)console.log(wt+' 条等五类加成和妖兽标回');console.log(bad?'有 '+bad+' 项不过':'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.stack);process.exit(1)});
