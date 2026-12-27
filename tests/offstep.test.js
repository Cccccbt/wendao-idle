/* 回归：v0.195 离线和后台页面的战斗按 0.1 秒一步走，妖兽出手和开着页面时一样快
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/offstep.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),p=await br.newPage(),errs=[];let bad=0;const ck=(n,ok,x)=>{if(ok!==true)bad++;console.log(ok===true?'ok  ':'FAIL',n,ok===true?'':JSON.stringify(x===undefined?ok:x))};
p.on('pageerror',e=>errs.push(e.message));await p.clock.install();await p.goto(URL);await p.clock.runFor(800);
await p.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[40];S.orders=[];recalc();
 window.X=MAPS[2].zs[1].mons[0];
 /* 打一只气血打不完的妖兽，记下每次出手离上一次（第一次离它出现）隔了几秒 */
 window.HITS=(spd,go)=>{const m=MONM[X],o=[m.spd,m.hp,m.atk,m.kw,monRate(m)];m.spd=spd;m.hp=1e15;m.atk=1;m.kw={};stop();S.ko=null;S.quit=null;resetC();C.heal=0;S.act={sk:'combat',id:X};S.hp=maxHp();
  const at=[],mh=monHit,mr=ordGo;let t=0,t0=null,tk=tick;monHit=function(mm,mu,tag){if(!tag)at.push(t-t0)};ordGo=()=>1e9;tick=function(dt){t+=dt;const had=C.mon;tk(dt);if(!had&&C.mon)t0=t;S.hp=maxHp()};
  try{go(tick)}finally{monHit=mh;ordGo=mr;tick=tk;[m.spd,m.hp,m.atk,m.kw]=o;stop()}
  return at.slice(0,3).map((v,i)=>+(v-(i?at[i-1]:0)).toFixed(3))}});
const T=async(n,f)=>ck(n,await p.evaluate(f));
for(const spd of [1,2,2.2,6])ck(`离线：出手间隔 ${spd} 秒的妖兽，第一下和往后几下都按这个数出手`,await p.evaluate(spd=>{const a=HITS(spd,()=>offline(30,false)),n=Math.min(3,a.length);return n>=3&&a.every(v=>Math.abs(v-spd)<.01)||a},spd));
await T('离线：先采药、队列轮到斩妖，战斗也按 0.1 秒走',()=>{const h=Object.values(ALLACT).find(x=>x.sk==='herb'&&!canDo(x));stop();const Y=MAPS[0].zs[0].mons[0];S.queue=[{id:Y,f:1,g:{type:'kill',v:1e9}}];resetC();C.heal=0;S.hp=maxHp();startGoal(h.id,{type:'n',v:3});const tk=tick,steps=[];tick=dt=>{const c=S.act&&S.act.sk==='combat';steps.push([c,dt]);tk(dt)};try{offline(600,false)}finally{tick=tk;stop();S.queue=[]}
 const c=steps.filter(x=>x[0]),o=steps.filter(x=>!x[0]);return c.length>100&&o.length>0&&c.every(x=>x[1]<.11)&&o.every(x=>x[1]===1)||[c.length,o.length,c.slice(0,3)]});
await T('提速的两处算出来和原来一样：逐件装备单项属性、按经验查级数',()=>{const bt=S.bt,bad=[];for(const id in GEAR)for(const o of [{},{q:3,jl:5,jx:4},{t:6,q:2},{fm:'火',q:1},{fm:'拳'}])for(const b of [0,4]){S.bt=b;const g={u:1,b:id,q:0,af:[],...o};let s;try{s=gStat(g)}catch(e){continue}for(const k of ['atk','def','hp','mp','sp','wsp','crit','dodge'])if(!Object.is(gearNum(g,k,jxK()),s[k]))bad.push([id,k,b])}S.bt=bt;
 const slow=(x,T)=>{let l=1;while(l<99&&x>=T[l])l++;return l};for(const T of [XPT,XPC,XPD])for(const x of [undefined,0,1e12,...T,...T.map(v=>v-1),...T.map(v=>v+1)])if(lvl(x,T)!==slow(x,T))bad.push([x]);return !bad.length||bad.slice(0,5)});
/* 浏览器把后台页面的计时器压到约一秒一次 */
await p.evaluate(()=>{const m=MONM[X];window.O=[m.spd,m.hp,m.atk,m.kw];m.spd=2.2;m.hp=1e15;m.atk=1;m.kw={};stop();resetC();C.heal=0;S.act={sk:'combat',id:X};S.hp=maxHp();window.TICKS_=[];const tk=tick;tick=dt=>{TICKS_.push(dt);tk(dt)}});
await p.clock.runFor(2000);await p.evaluate(()=>{TICKS_.length=0});for(let i=0;i<5;i++)await p.clock.fastForward(1000);
await T('后台页面一秒叫一次：战斗仍拆成 0.1 秒一步，时间不多不少',()=>{const s=TICKS_.reduce((a,b)=>a+b,0);return TICKS_.length>=45&&Math.max(...TICKS_)<.11&&Math.abs(s-5)<.15||[TICKS_.length,Math.max(...TICKS_),s]});
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
