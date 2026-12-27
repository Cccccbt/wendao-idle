/* 回归：v0.155.0 四处地点对齐境界内的小阶段（刚破境／中期／后期／圆满），秘境妖兽和首领不跟着野外变
   五个境界都查：刚破境穿上一阶法宝、带 20 颗本阶疗伤丹，四处依次打、打不通，首领也打不过（灵根克制的单只可能过得去）；圆满换齐本阶法宝，带 20 颗能过第四处
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/stage.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};const errs=[];
const pg=await br.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;let a=7919;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.orders=[];const FOOD=['huichun','peiyuan','huanhun','dahuan','taiyidan'];
 const FIRE=SPL.filter(x=>x.k==='fa'&&x.el==='火'&&!x.gone&&!x.tong&&x.dmg>0).sort((x,y)=>y.dmg-x.dmg),DC=[30,110,260,500,99999];
 const setup=(bt,full)=>{S.bt=bt;S.jie={};for(let i=0;i<bt;i++)S.jie[i]=full?2:0;const lv=full?LVCAP[bt]:bt?LVCAP[bt-1]+1:5,g=full?bt+1:bt;for(const k in SK)S.xp[k]=XPT[Math.max(1,full||['cult','fa'].includes(k)?lv:lv-10)-1];/* v0.156 圆满＝认真养：四门到顶、极品法宝（金丹起祭炼五层）、突破都是第三档；刚破境只有主修到顶 */const zl=BODY.filter(x=>L('ti')>=x.lv).length-1;S.stg=full?{ti:zl,shen:bt+1,fa:bt+1}:{};S.gear=[];S.eq={};
  for(const sl of SLOTS){const b=Object.keys(GEAR).find(x=>GEAR[x].slot===sl&&GEAR[x].tier===g&&!GEAR[x].yb&&!GEAR[x].arch&&!GEAR[x].nr);if(b){const u=S.uid++;S.gear.push({u,b,q:full?3:1,jx:full&&bt>1?5:0,af:[]});S.eq[sl]=u}}
  if(full){const b=ZSG[bt].火,u=S.uid++;S.gear.push({u,b,q:3,jx:bt>1?5:0,af:[]});S.eq[GEAR[b].slot]=u}/* 本路专属妖宝（规格 38） */
  const cs=FIRE.filter(x=>x.dmg<=DC[full?bt:Math.max(0,bt-1)]*1.3).slice(0,bt+2).map(x=>x.id);S.spl=cs;S.spells=[...cs];S.shm={};cs.forEach(i=>S.shm[i]=MOVEXP[full?[2,3,5,6,7][bt]:bt?[2,3,5,6,7][bt-1]:0]);recalc()};
 /* 功法、成就、宗门这些积累不在上面的配装里：C 的号筑基中期（修炼 31、炼体 20）气血实有 1109，同等级这套配装只有 752。筑基圆满按 C 的号推算的 1405 算，不另加防御 */
 const HPX=[0,1405,0,0,0];let FULL=0;const grow=bt=>{if(!FULL||!HPX[bt])return;recalc();B.hp=(B.hp||0)+(HPX[bt]-maxHp())/(1+(B.hpp||0)+aff('hpp'))};
 const win=(bt,id)=>{let w=0;for(let i=0;i<10;i++){grow(bt);stop();S.goal=null;S.queue=[];S.bossC={};S.retreat=0;S.zo={[bt]:3};S.food=FOOD[bt];S.bank={[FOOD[bt]]:20};S.hp=maxHp();S.mp=maxMp();S.act={sk:'combat',id};resetC();const k=S.st.kills;for(let t=0;t<200&&S.act&&S.st.kills===k;t+=.1){S.time+=.1;combat(.1);FX.length=0;if(C.heal>0)break/* 被打倒，养伤后再打不算赢 */}if(S.st.kills>k)w++}return w};
 return {tab:MAPS.slice(0,5).map((m,bt)=>{FULL=0;setup(bt,0);const a=[m.zs[1].mons[1],m.zs[2].mons[1],m.zs[3].mons[1],m.boss].map(i=>win(bt,i));setup(bt,1);FULL=1;return {n:m.n,a,b:win(bt,m.zs[3].mons[1]),c:win(bt,m.boss),mx:[(grow(bt),mxHit(MONM[m.zs[3].mons[1]])),mxHit(MONM[m.boss]),Math.round(hpLine())]}}),
  dg:DGS.flatMap(d=>d.list).filter(i=>MONM[i]&&!MONM[i].qy&&MAPS.some(m=>m.boss===i||m.mons.includes(i))).map(i=>[i,dgMon(i).hp,MONM[i].hp,!!DGM[i]])}});
r.tab.forEach(x=>{ck(`${x.n}：刚破境不能一路打通（四处要依次过），首领打不过`,Math.min(...x.a.slice(0,3))<=3&&x.a[3]<=3,x);ck(`${x.n}：圆满认真养，第四处打得赢`,x.b>=4,x)});console.log('     ',JSON.stringify(r.tab));
ck('秘境里的妖兽和首领都单独一套数，不随野外变强',r.dg.every(x=>x[3]),r.dg.filter(x=>!x[3]));
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
