/* 回归：v0.162.0 九路刷怪拉平：五法四武各拿本路兵器、本阶良品全套、只用本路在这个境界学得到的招式，在四处地点真打，同境界最快一路与最慢一路的出手快慢不超过三成（筑基、金丹四成）
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/routes.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',LIM=[1.3,1.4,1.4,1.3,1.3];/* 筑基、金丹放宽：木、金法再慢就打不过同阶首领 */
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))},errs=[];
const run=async bt=>{const pg=await br.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(bt=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;let a=7919+bt;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 checkAch=gainXp=resKill=log=function(){};S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.orders=[];
 const FOOD=['huichun','peiyuan','huanhun','dahuan','taiyidan'],LY=[2,3,5,6,7],P9=['火','水','木','土','金','拳','掌','腿','剑'];
 /* st：境界内走到几成 */
 const setup=(p,st)=>{const fa=FA5.includes(p),lo=bt?LVCAP[bt-1]:5,lv=Math.round(lo+(LVCAP[bt]-lo)*st),ot=Math.max(1,lv-20,lo-10),gt=st?bt+1:bt;/* 刚破境还穿上一阶 */S.bt=bt;S.jie={};for(let i=0;i<bt;i++)S.jie[i]=2;for(const k in SK)S.xp[k]=0;S.xp.cult=XPT[lv-1];S.xp.ti=XPT[(fa?ot:lv)-1];S.xp.fa=XPT[(fa?lv:ot)-1];S.xp.shen=XPT[Math.max(1,bt?lv-10:1)-1];
  S.stg={ti:BODY.filter(x=>L('ti')>=x.lv).length-1,shen:bt+1};S.root=fa?[p]:['土'];S.gu=fa?[]:[p];S.gear=[];S.eq={};
  for(const sl of SLOTS){let b=Object.keys(GEAR).find(x=>GEAR[x].slot===sl&&GEAR[x].tier===gt&&!GEAR[x].yb&&!GEAR[x].arch&&!GEAR[x].nr);if(b&&sl==='weapon'&&p!=='剑')b=BLKID('weapon',gt,p);if(b){const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[sl]=u}}
  /* 进阶招式：筑基、金丹算进阶过一次，元婴起两次；学到更高一阶就不再装低一阶的 */
  const dep=x=>{let d=0,y=x;while(y=SPL.find(z=>z.evo===y.id))d++;return d},ok=SPL.filter(x=>!x.gone&&!x.tong&&!x.dodge&&x.dmg>0&&(fa?x.k==='fa'&&x.el===p:MENOF[x.id]===p)&&(x.src==='start'||(x.src==='evo'?dep(x)<=[0,1,1,2,2][bt]:x.src==='skill'?x.lv<=LVCAP[bt]:(x.need||0)<=lv&&rSpl(x.id)<=bt)));
  const cs=ok.filter(x=>!(x.evo&&ok.some(y=>y.id===x.evo))).sort((x,y)=>y.dmg-x.dmg).slice(0,bt+2).map(x=>x.id);S.spl=cs;S.spells=[...cs,'@bs'];S.shm={};cs.forEach(i=>S.shm[i]=MOVEXP[LY[bt]]);
  S.bsl=BASIC.map(x=>x.id);S.bsm={};S.bsl.forEach(i=>S.bsm[i]=BSXP[LY[bt]]);S.bs=fa?BASIC.find(x=>x.el===p).id:p==='剑'?(bt?'pojunj':'jifeng'):(bt?'hanshan':'pugong');recalc()};
 const o={};for(const p of P9){let s=0,n=0;MAPS[bt].zs.forEach((z,i)=>z.mons.forEach(id=>{setup(p,i/3);S.queue=[];S.goal=null;S.retreat=0;S.zo={[bt]:3};S.food=FOOD[bt];S.bank={[FOOD[bt]]:1e6};S.mp=maxMp();S.act={sk:'combat',id};resetC();const k0=S.st.kills;let f=0;
  /* 每刻补满气血：只比打得快慢，不比谁扛得住 */
  for(let t=0;t<400;t+=.1){S.hp=maxHp();S.time+=.1;combat(.1);FX.length=0;if(C.mon)f+=.1;if(!S.act||S.act.id!==id)S.act={sk:'combat',id}}s+=Math.log(f/Math.max(.5,S.st.kills-k0));n++}));o[p]=+Math.exp(s/n).toFixed(1)}return o},bt);await pg.close();return r};
const R=await Promise.all([0,1,2,3,4].map(run));
R.forEach((o,bt)=>{const v=Object.values(o),x=Math.max(...v)/Math.min(...v);ck(`${['炼气','筑基','金丹','元婴','化神'][bt]}：九路斩一只的用时，最慢不超过最快的 ${LIM[bt]} 倍（现在 ${x.toFixed(2)}）`,x<=LIM[bt],o);console.log('     ',JSON.stringify(o))});
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
