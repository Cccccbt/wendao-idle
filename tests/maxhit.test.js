/* 回归：v0.156.0 斩妖看最大一击：低于吃丹线，丹够就不会死；高过吃丹线会死；吃丹一口气吃回线上；秘境不走这套
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/maxhit.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};const errs=[];
const pg=await br.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;let a=7919;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 /* 只看单独一下：蓄力和平常一击可能落在同一步里，不能合起来算 */let big=0;const mh=monHit;monHit=(...a)=>{const h=C.taken,r=mh(...a);big=Math.max(big,C.taken-h);return r};S.root=['火'];S.gu=['拳'];S.spells=[];/* 只打基础战法：崩拳会把对手打失衡，放得勤了它就没空出手 *//* 途中不学新招，免得定身一类的招让它少打几下 */learnSpell=()=>false;S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.orders=[];const FOOD=['huichun','peiyuan','huanhun','dahuan','taiyidan'],out=[];
 for(let bt=0;bt<5;bt++){S.bt=bt;for(const k in SK)S.xp[k]=XPT[LVCAP[bt]-1];S.gear=[];S.eq={};for(const sl of SLOTS){const b=Object.keys(GEAR).find(x=>GEAR[x].slot===sl&&GEAR[x].tier===bt+1&&!GEAR[x].yb&&!GEAR[x].arch&&!GEAR[x].nr);if(b){const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[sl]=u}}recalc();
  const ids=[...MAPS[bt].zs.slice(1).map(z=>z.mons[1]),MAPS[bt].boss];
  for(const id of ids){const m=MONM[id],a0=m.atk;for(const k of [.97,1.6]){m.atk=a0;/* 调它的攻击，让最大一击正好在吃丹线的两边 */const cap=m.boss&&k>1?1.45:k;m.atk=a0*hpLine()*cap/(m.atk*defR(bt)*gearPen(m).inn*(1-redT())*(1-resB(m).red));let die=0;big=0;
   for(let i=0;i<12;i++){stop();S.goal=null;S.queue=[];S.bossC={};S.retreat=0;S.zo={[bt]:3};S.food=FOOD[bt];S.bank={[FOOD[bt]]:1e6};S.hp=maxHp();S.mp=maxMp();S.act={sk:'combat',id};resetC();const k0=S.st.kills;let t=0;
    for(;t<60&&S.act&&S.act.id===id&&S.st.kills===k0;t+=.1){S.time+=.1;C.mhp=Math.max(C.mhp,m.hp*.7);combat(.1);FX.length=0;if(C.heal>0)break;/* 被打倒，在养伤 */if(S.act&&S.hp>0&&S.hp<hpLine()-1)big=1e9}
    if(t<59.8&&S.st.kills===k0)die++}out.push([id,k,die,Math.round(big),mxHit(m)])}m.atk=a0}}
 S.bt=1;potC().hp=60;const pot=potC().hp;S.food='huichun';S.bank={huichun:500};S.hp=1;eat();const e=[S.hp>=hpLine(),S.hp<hpLine()+ITEMS.huichun.heal*2,500-S.bank.huichun>1];
 return {out,pot,e,dg:DGS.length&&(S.dgRun={id:DGS[0].id,i:0},wildBig(MONM.youhun))}});
const lo=r.out.filter(x=>x[1]<1),hi=r.out.filter(x=>x[1]>1);
ck('最大一击低于吃丹线：丹够，挨打一分钟一次都不死，也没有一下超过它',lo.every(x=>x[2]===0&&x[3]<=x[4]*1.3+1),lo.filter(x=>x[2]||x[3]>x[4]*1.3+1));
ck('最大一击高过吃丹线：每只都会打死人',hi.every(x=>x[2]>=3),hi.filter(x=>x[2]<3));
ck('吃丹线最高四成，一口气吃回线上',r.pot===40&&r.e.every(Boolean),[r.pot,r.e]);ck('秘境里不走最大一击',r.dg===false,r.dg);
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
