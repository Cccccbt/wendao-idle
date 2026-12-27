/* 回归：v0.135.2 斩了首领回到打首领之前刷的那只，满 30 只再自动打首领；没在刷或那只打不了就用默认的；在线与离线一致
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/bossback.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const pg=await br.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;for(const k in SK)S.xp[k]=XPT[90];S.orders=[];recalc();
 window.MP=MAPS[0];window.X=MP.mons[0];window.DEF=()=>loopMon(MP);
 window.R=()=>{stop();S.goal=null;S.queue=[];S.pend=[];S.qBack=null;S.zo={0:MP.zs.length-1};S.bossC={0:BOSSN};S.bossFrom=S.bossLoop=S.sbo=S.sbx=S.fbk=S.lost=null;S.retreat=0;S.fq={l:[],on:0,end:'stop',bf:1};S.hp=maxHp();Object.assign(C,{heal:0,qgo:0,cyc:0,cycK:0,fqd:0,fqw:0})};
 window.LOSE=()=>{for(let i=0;i<40&&!C.mon;i++)tick(.5);S.food=null;S.hp=1;const m=C.mon=Object.assign({},C.mon,{hp:1e15,atk:1e9});for(let i=0;i<400&&S.act&&S.act.id===MP.boss;i++){S.hp=1;C.sh=C.fsh=0;C.mhp=m.hp;tick(.5);goalTick()}};
 /* 真打：一帧帧跑，记下依次在打谁、每只斩了几只 */
 window.RUN=(off,stopAt)=>{const seq=[];if(off)gains={items:{},xp:{},gold:0};for(let i=0;i<20000&&S.act&&seq.length<stopAt;i++){S.hp=maxHp();const id=S.act.id,k=S.kills[id]||0;tick(off?1:.5);goalTick();if(C.mon)C.mhp=Math.min(C.mhp,1);const d=(S.kills[id]||0)-k;if(d){const l=seq[seq.length-1];if(l&&l[0]===id)l[1]+=d;else seq.push([id,d])}}if(off)gains=null;return seq}});
const T=async(n,f,a)=>{const r=await pg.evaluate(f,a);ck(n,r===true,r)};
ck('测试用的妖兽和默认的不同',await pg.evaluate(()=>{R();return X!==DEF()}));
for(const off of [0,1])await T(`刷着 X 点首领：首领、X 30 只、首领、X……循环（${off?'离线':'在线'}）`,off=>{R();fight(X);fight(MP.boss);const s=RUN(off,5),w=[MP.boss,X,MP.boss,X,MP.boss];return s.length===5&&s.every((x,i)=>x[0]===w[i]&&x[1]===(i%2?30:1))||s},off);
await T('先打坐再点首领：回默认那只',()=>{R();start('x1');fight(MP.boss);bossKill(MONM[MP.boss]);return S.act.id===DEF()||S.act});
await T('在别的图刷着点首领：回默认那只',()=>{R();fight(MAPS[1].mons[0]);fight(MP.boss);bossKill(MONM[MP.boss]);return S.act.id===DEF()||S.act});
await T('原来那只已打不了：回默认那只',()=>{R();fight(X);fight(MP.boss);S.bossFrom='nope';bossKill(MONM[MP.boss]);return S.act.id===DEF()||S.act});
await T('上一次刷的不会留到下一次',()=>{R();fight(X);fight(MP.boss);stop();fight(MP.boss);bossKill(MONM[MP.boss]);return S.act.id===DEF()||S.act});
await T('存档读档后还记得',()=>{R();fight(X);fight(MP.boss);S=JSON.parse(JSON.stringify(S));bossKill(MONM[MP.boss]);return S.act.id===X||S.act});
await T('关掉「先打首领」，循环中自己换了一只：一直打它，不被带走',()=>{R();S.fq.bf=0;fight(X);fight(MP.boss);bossKill(MONM[MP.boss]);const Y=MP.mons[1];fight(Y);S.bossC[0]=BOSSN-1;bossCount(MONM[Y]);if(S.act.id!==Y)return S.act;fight(MP.boss);bossKill(MONM[MP.boss]);return S.act.id===Y||S.act});
await T('队列排首领、首领未现身：接着刷正在刷的那只',()=>{R();S.bossC={0:0};fight(X);startGoal(MP.boss,{type:'kill',v:2},1);return S.act.id===X&&S.bossLoop===0||[S.act,S.bossLoop]});
await T('打首领途中进秘境，令符用完出来接着打首领，仍记得原来那只',()=>{R();const d=DGS.find(x=>x.req===0)||DGS[0];fight(X);fight(MP.boss);add('lf'+(d.req+1),1);enterDg(d.id);if(!S.dgRun)return '没进秘境';dgLeave(d);if(S.act.id!==MP.boss)return S.act;bossKill(MONM[MP.boss]);return S.act.id===X||S.act});
for(const off of [0,1])await T(`单刷 X：满 30 只自动打首领，打完回 X，一直循环（${off?'离线':'在线'}）`,off=>{R();S.bossC={0:0};fight(X);const s=RUN(off,5),w=[X,MP.boss,X,MP.boss,X];return s.every((x,i)=>x[0]===w[i]&&(i===4||x[1]===(i%2?1:30)))||s},off);
await T('单刷：首领早已现身，斩完手上这只就去',()=>{R();fight(X);const s=RUN(0,3);return s[0][0]===X&&s[0][1]===1&&s[1][0]===MP.boss&&s[2][0]===X||s});
await T('单刷：关掉「先打首领」就一直刷 X',()=>{R();S.fq.bf=0;fight(X);const s=[];for(let i=0;i<400;i++){S.hp=maxHp();tick(.5);goalTick();if(C.mon)C.mhp=Math.min(C.mhp,1);s.push(S.act.id)}return s.every(x=>x===X)||[...new Set(s)]});
await T('单刷：自动去打却输了，疗伤后回 X，不再去；重新点 X 会再试',()=>{R();fight(X);RUN(0,1);if(S.act.id!==MP.boss)return ['没去',S.act];LOSE();if(!S.act||S.act.id!==X||S.sbx!==0||!(C.heal>0&&C.heal<=20))return [S.act,S.sbx,C.heal];const a=S.kills[MP.boss]||0;for(let i=0;i<600;i++){tick(.5);goalTick();if(C.mon)C.mhp=Math.min(C.mhp,1);S.hp=Math.max(S.hp,1);if(!S.act||S.act.id!==X)return ['离开了 X',S.act]}if((S.kills[MP.boss]||0)!==a)return '又去了';stop();fight(X);RUN(0,1);return S.act.id===MP.boss||S.act});
await T('单刷：自动去打，气血低于撤离线也回 X',()=>{R();fight(X);RUN(0,1);S.retreat=.5;LOSE();S.retreat=0;return S.act&&S.act.id===X&&S.sbx===0||[S.act,S.sbx]});
await T('自己点首领打输：照旧停手',()=>{R();fight(MP.boss);LOSE();return S.act===null||S.act});
await T('单刷：打首领时自己撤离就停下',()=>{R();fight(X);RUN(0,1);stop();for(let i=0;i<20;i++){tick(.5);goalTick()}return !S.act||S.act});
await T('单刷：缺丹退下来时不去打首领',()=>{R();fight(X);S.fbk={f:MP.mons[1],to:X,w:'丹',it:'huichun',t:S.time};C.cycK=1;goalTick();return S.act.id===X||S.act});
await T('单刷：打首领途中进秘境，出来接着打，输了仍回 X',()=>{R();const d=DGS.find(x=>x.req===0)||DGS[0];fight(X);RUN(0,1);add('lf'+(d.req+1),1);enterDg(d.id);dgLeave(d);if(S.act.id!==MP.boss)return S.act;LOSE();return S.act&&S.act.id===X||S.act});
await T('单刷：挂机队列有等着的，先做队列',()=>{R();fight(X);const h=Object.values(ALLACT).find(x=>x.sk==='herb'&&!canDo(x));S.queue=[{id:h.id,g:{type:'n',v:2}}];C.cycK=1;goalTick();return S.act.id===h.id||S.act});
await T('开关一直摆着，点一下关、再点一下开',()=>{R();S.view='combat';force=true;render();const b=()=>document.querySelector('[data-fqbf]');if(!b())return '没有开关';b().click();const a=S.fq.bf;render();b().click();return a===0&&S.fq.bf===1||[a,S.fq.bf]});
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
