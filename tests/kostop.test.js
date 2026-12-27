/* 回归：v0.192 野外斩妖输一次就停手：不疗伤续打、不退回；队列照接；离线停在输的那一刻；过了一击线且丹够不会输；停手记录与出关单子
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/kostop.test.js（SHOT=目录 时顺便截图） */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:2}),errs=[];let bad=0;const ck=(n,ok,x)=>{if(ok!==true)bad++;console.log(ok===true?'ok  ':'FAIL',n,ok===true?'':JSON.stringify(x===undefined?ok:x))};
p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(800);
await p.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[40];S.orders=[];recalc();
 window.X=MAPS[2].zs[1].mons[0];window.H=Object.values(ALLACT).find(x=>x.sk==='herb'&&!canDo(x));window.HP0=MONM[X].atk;
 window.R=()=>{stop();S.goal=null;S.queue=[];S.pend=[];S.qBack=null;S.qEnd='back';S.ko=S.fbk=S.lost=null;S.bossC={0:0,1:0,2:0};S.zo={0:3,1:3,2:3};S.fq={l:[],on:0,end:'stay',bf:0};S.food=null;S.bank.huichun=0;S.retreat=0;MONM[X].atk=HP0;potC().hp=40;potC().hk=0;S.hp=maxHp();Object.assign(C,{heal:0,qgo:0,cyc:0,cycK:0,fqd:0,fqw:0});$('#modal').hidden=true};
 window.KILLER=()=>{MONM[X].atk=1e9};
 window.RUN=n=>{for(let i=0;i<n;i++){tick(.2);goalTick();FX.length=0}}});
const T=async(n,f)=>ck(n,await p.evaluate(f));
await T('输一次就停手：不再打、不退回、气血回满、记下在哪败给谁',()=>{R();fight(X);KILLER();RUN(200);return S.act===null&&S.ko&&S.ko.m===X&&S.ko.why==='nofood'&&!S.fbk&&!(C.heal>0)&&!!S.lost===!!S.lost||[S.act,S.ko,C.heal]});
await T('败因：没过线、丹用完',()=>{R();potC().out='hard';S.food='huichun';S.bank.huichun=99999;fight(X);KILLER();RUN(200);const a=S.ko&&S.ko.why;R();potC().out='hard';S.food='huichun';fight(X);KILLER();RUN(200);return a==='hit'&&S.ko.why==='out'||[a,S.ko]});
await T('过了一击线、丹够：打一小时一场不输',()=>{R();for(const k in SK)S.xp[k]=XPT[70];recalc();S.food='huanhun';S.bank.huanhun=1e9;S.hp=maxHp();MONM[X].atk=Math.floor(HP0*hpLine()/mxHit(MONM[X])*.97);if(mxHit(MONM[X])>=hpLine())return ['没过线',mxHit(MONM[X]),hpLine()];fight(X);let lo=0;const la=loseAt;loseAt=function(){lo++;return la.apply(this,arguments)};RUN(18000);loseAt=la;for(const k in SK)S.xp[k]=XPT[40];recalc();return lo===0&&S.act!==null||[lo,S.act]});
await T('挂机队列有下一项：接着做',()=>{R();startGoal(X,{type:'kill',v:999},1);S.queue.push({id:H.id,g:{type:'none'}});KILLER();RUN(200);return S.act&&S.act.id===H.id||S.act});
await T('斩妖的目标后面没有别的：静候，不走「回去静修」',()=>{R();startGoal(X,{type:'kill',v:999},1);KILLER();RUN(200);return S.act===null&&S.goal===null||[S.act,S.goal]});
await T('排完队回原来的事：原来是斩刚打赢你的那只就停下',()=>{R();S.ko={m:X,at:1};S.qBack={f:1,id:X};qEndGo();const a=S.act===null;R();S.ko={m:X,at:1};S.qBack={id:H.id};qEndGo();return a&&S.act&&S.act.id===H.id||[a,S.act]});
await T('战斗队列：跳过这只斩下一只；只剩它就静候，不打坐',()=>{R();const Y=MAPS[2].zs[0].mons[0];S.fq.l=[{id:X,g:{type:'kill',v:9},dn:0},{id:Y,g:{type:'kill',v:99999},dn:0}];fqStart();KILLER();RUN(150);const a=S.act&&S.act.id===Y&&!!S.fq.l.find(q=>q.id===X).x;R();S.fq.l=[{id:X,g:{type:'kill',v:9},dn:0}];fqStart();KILLER();RUN(150);return a&&S.act===null&&!S.fq.on||[a,S.act,S.fq]});
await T('离线：输的那一刻停手，出关写明哪只、第几分钟、之后多久没斩妖',()=>{R();fight(X);KILLER();const k=S.kills[X]||0;S.away=null;offline(3600,true);const t=$('#mbody').textContent;const ok=S.act===null&&S.ko.off===1&&t.includes(MONM[X].n)&&/离线第 1 分钟停的/.test(t)&&/没在斩妖/.test(t)&&(S.kills[X]||0)===k;$('#modal').hidden=true;return ok||[t,S.ko]});
if(SHOT){await p.evaluate(()=>{R();S.gear=[];S.eq={};const id=Object.keys(GEAR).find(k=>GEAR[k].slot==='weapon'&&GEAR[k].tier===2&&!GEAR[k].rw);S.gear.push({u:1,b:id,q:1,af:[]});S.eq.weapon=1;const R0=Math.random;fight(X);MONM[X].atk=900;S.food='huichun';S.bank.huichun=30;S.away=null;offline(8*3600,true)});await p.waitForTimeout(500);await p.screenshot({path:SHOT+'/away.png'});
 await p.evaluate(()=>{$('#modal').hidden=true;S.view='combat';S.cmap=2;force=true;render()});await p.waitForTimeout(500);await p.screenshot({path:SHOT+'/page.png'});}
await T('点掉、赢回那只、自己开打都清掉记录',()=>{R();S.ko={m:X,at:1};koWin(MONM[X]);const a=!S.ko;S.ko={m:X,at:1};S.view='combat';S.cmap=2;force=true;render();const b=document.querySelector('.kob [data-lose=ko]');if(!b)return '没有提示条';b.click();return a&&!S.ko||[a,S.ko]});
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
