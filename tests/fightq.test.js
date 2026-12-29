/* 回归：v0.141.0 战斗专属队列：斩 N 只、研究到某层、凑材料、斩首领（没现身先引出来）按顺序做完，在线与离线一致；打不过先跳过；和挂机队列互不占用；不打断秘境和妖王
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/fightq.test.js */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const setup=()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[60];S.orders=[];recalc();
 window.MP=MAPS[0];window.X=MP.mons[0];window.Y=MP.mons[1];window.BO=MP.boss;window.HB=Object.values(ALLACT).find(x=>x.sk==='herb'&&!canDo(x));
 window.LOSE1=()=>{defeatWild(MONM[HARD]);C.heal=0;C.mon=null;combat(.1)};
 window.R=()=>{FX.length=0;stop();S.goal=null;S.queue=[];S.pend=[];S.qBack=null;S.qEnd='stop';S.fq={l:[],on:0,end:'stop',bf:0};S.zo={0:MP.zs.length-1};S.bossC={0:0};S.bossFrom=S.bossLoop=S.fbk=null;S.retreat=0;S.food=null;S.st.acts={};S.kills={};S.meta.res={};S.hp=maxHp();S.quit=null;S.koSkip={};C.koNow=null;Object.assign(C,{heal:0,qgo:0,cyc:0,cycK:0,fl:0,fqd:0,fqw:0});$('#modal').hidden=true};
 /* 真跑：血锁满、对手一碰就倒，记下依次斩了谁几只 */
 window.K=(id,v)=>fqAdd(id,{type:'kill',v});window.HARD=MP.mons[1];window.IDS=()=>S.fq.l.map(q=>q.id).join();
 window.RUN=(n,off)=>{const seq=[];if(off)gains={items:{},xp:{},gold:0};for(let i=0;i<n;i++){S.hp=maxHp();const id=S.act&&S.act.sk==='combat'?S.act.id:null,k=id?S.kills[id]||0:0;tick(off?1:.5);goalTick();if(C.mon)C.mhp=Math.min(C.mhp,1);const d=id?(S.kills[id]||0)-k:0;if(d){const l=seq[seq.length-1];if(l&&l[0]===id)l[1]+=d;else seq.push([id,d])}if(!S.act)break}if(off)gains=null;return seq}};
const c=await br.newContext({viewport:{width:1600,height:1000}}),pg=await c.newPage(),errs=[];pg.setDefaultTimeout(8000);pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);await pg.evaluate(setup);
const T=async(n,f,a)=>{const r=await pg.evaluate(f,a);ck(n,r===true,r)};
for(const off of [0,1]){const w=off?'离线':'在线';
await T(w+' 斩 X 5 只 → 斩 Y 3 只：按顺序做满，斩完停手',off=>{R();K(X,5);K(Y,3);const s=RUN(3000,off);return JSON.stringify(s)===JSON.stringify([[X,5],[Y,3]])&&!S.act&&!S.fq.l.length||[s,S.act,S.fq]},off);
await T(w+' 研究到「初识」：正好斩满就转下一项',off=>{R();S.meta.res={[X]:1};fqAdd(X,{type:'res',v:1});K(Y,1);const s=RUN(3000,off);return s[0][0]===X&&s[0][1]===resT(MONM[X])[0]-1&&s[1][0]===Y||s},off);
await T(w+' 首领没现身：引满 30 只、斩首领一次、转下一项',off=>{R();K(BO,1);K(Y,2);const s=RUN(9000,off);return s.length===3&&s[0][1]===30&&s[1][0]===BO&&s[1][1]===1&&s[2][0]===Y&&s[2][1]===2||s},off);
await T(w+' 从头再来：一圈圈轮着斩',off=>{R();S.fq.end='loop';K(X,2);K(Y,2);const s=RUN(400,off);return s.length>=5&&s.slice(0,-1).every((x,i)=>x[0]===[X,Y][i%2]&&x[1]===2)&&S.fq.l.length===2||s},off);
await T(w+' 挂机队列在做采药时开始战斗队列：斩完回去把剩下的次数做满',off=>{R();startGoal(HB.id,{type:'n',v:4});S.qBack=null;RUN(Math.ceil(dur(HB)*(off?1:2))+2,off);const d=S.goal.done;K(X,2);if(S.fq.on||S.act.id!==HB.id)return '不该自己抢着开始';fqStart();if(S.queue.length!==1||S.queue[0].g.v!==4-d)return ['没放回',S.queue,d];const s=RUN(4000,off);return s.length===1&&s[0][1]===2&&S.st.acts[HB.id]===4&&!S.act||[s,S.st.acts,S.act]},off)}
for(const off of [0,1]){const w=off?'离线':'在线';
await T(w+' 先打首领：斩到第 30 只首领现身，先打它，回来接着数满',off=>{R();S.fq.bf=1;K(X,40);K(Y,2);const s=RUN(9000,off);return JSON.stringify(s)===JSON.stringify([[X,30],[BO,1],[X,10],[Y,2]])&&!S.act||s},off);
await T(w+' 先打首领：正好斩满时现身，也先打完再转下一项；从头再来不乱',off=>{R();S.fq.bf=1;S.fq.end='loop';S.bossC={0:28};K(X,2);K(Y,3);const s=RUN(600,off);return JSON.stringify(s.slice(0,4))===JSON.stringify([[X,2],[BO,1],[Y,3],[X,2]])&&S.fq.l.length===2||s},off)}
await T('先打首领：开队列时首领已在，先打它',()=>{R();S.fq.bf=1;S.bossC={0:BOSSN};K(X,3);const b=S.act.id;const s=RUN(3000);return b===BO&&s[0][0]===BO&&s[1][0]===X&&s[1][1]===3||[b,s]});
await T('先打首领：打输了回去接着斩，这一轮不再去；再点开始会重试',()=>{R();S.fq.bf=1;S.bossC={0:BOSSN};K(X,5);halt();goalTick();if(!S.fq.on||S.act.id!==X)return [S.act,S.fq];const s=RUN(3000);if(s.length!==1||s[0][1]!==5)return s;K(X,5);return S.act.id===BO||S.act});
await T('先打首领：队列里也排着它，一并算上，不多打一次',()=>{R();S.fq.bf=1;K(X,30);K(BO,1);K(Y,1);const s=RUN(9000);return s.filter(x=>x[0]===BO).length===1&&s[s.length-1][0]===Y&&s.length===3||s});
await T('先打首领：打首领时自己撤离就停下，不会又被拉起来',()=>{R();S.fq.bf=1;S.bossC={0:BOSSN};K(X,5);stop();RUN(4);return !S.act&&!S.fq.on&&!S.fq.bo||[S.act,S.fq]});
await T('先打首领：打首领途中进秘境，出来接着',()=>{R();S.fq.bf=1;S.bossC={0:BOSSN};K(X,3);RUN(1);const d=DGS.find(x=>x.req<=S.bt);S.bank['lf'+(d.req+1)]=0;add('lf'+(d.req+1),1);enterDg(d.id);goalTick();dgLeave(d);goalTick();if(S.act.id!==BO||!S.fq.on)return [S.act,S.fq];const s=RUN(3000);return s.length===2&&s[1][1]===3||s});
await T('老存档：先打首领默认开',()=>{S.fq={l:[],on:0,end:'stay'};normalize(S);return S.fq.bf===1});
await T('研究首领到「识性」：反复引出来打',()=>{R();S.meta.res={[BO]:resT(MONM[BO])[1]-2};fqAdd(BO,{type:'res',v:2});const s=RUN(9000);return s.filter(x=>x[0]===BO).length===2&&resLv(BO)===2&&!S.act||s});
await T('斩完首领接着斩本地 40 只：中途不被带去打首领',()=>{R();S.bossC={0:BOSSN};K(BO,1);K(loopMon(MP),40);const s=RUN(9000);return s.length===2&&s[1][1]===40||s});
await T('凑材料：凑够就停',()=>{R();const it=dropSee(MONM[X])[0][0];S.bank[it]=0;fqAdd(X,{type:'have',item:it,v:3});RUN(9000);return (S.bank[it]||0)>=3&&!S.act||[it,S.bank[it],S.act]});
await T('斩完后：接着斩最后一只、回去打坐',()=>{R();S.fq.end='stay';K(X,1);RUN(100);if(!S.act||S.act.id!==X||S.fq.on)return S.act;R();S.fq.end='cult';K(X,1);RUN(100);return S.act&&S.act.id==='x1'||S.act});
await T('打不过：标上记号跳过，斩下一只；再点开始会重试',()=>{for(const k of ['连败','丹尽','丹尽停手']){R();K(HARD,9);K(X,50);if(k==='连败'){LOSE1()}else{S.food=Object.keys(ITEMS).find(i=>ITEMS[i].heal);S.bank[S.food]=0;S.hp=1;const o=potC().out;potC().out=k==='丹尽停手'?'stop':'easy';pillOutRetreat(MONM[HARD]);potC().out=o}goalTick();if(!S.act||S.act.id!==X||S.fbk||IDS()!==[X,HARD].join()||!S.fq.l[1].x)return [k,S.act,S.fbk,S.fq]}S.fq.l.shift();fqStart();return S.act.id===HARD&&!S.fq.l[0].x||[S.act,S.fq]});
await T('首领战败：跳过，不停手',()=>{R();S.bossC={0:BOSSN};K(BO,1);K(Y,2);RUN(1);if(S.act.id!==BO)return S.act;halt();goalTick();return S.act&&S.act.id===Y&&!!S.fq.l[1].x||[S.act,S.fq]});
await T('全都打不过：结束，留在队列里，不空转',()=>{R();K(HARD,9);LOSE1();goalTick();return !S.fq.on&&S.fq.l.length===1&&!S.act||[S.act,S.fq]});
await T('去做别的事：停下记住进度；回来接着数',()=>{R();K(X,5);for(let i=0;i<900&&(S.fq.l[0].dn||0)<2;i++)RUN(1);start(HB.id);goalTick();if(S.fq.on||S.fq.l[0].dn!==2)return S.fq;S.kills={};fqStart();const s=RUN(3000);return s[0][1]===3||s});
await T('自己点撤离：不会又被拉起来',()=>{R();K(X,5);stop();RUN(5);return !S.act&&!S.fq.on||S.act});
await T('战斗队列在跑时排挂机队列：不插队',()=>{R();K(X,4);qAdd({id:HB.id,g:{type:'n',v:2}});const s=RUN(3000);return s[0][1]===4&&S.st.acts[HB.id]===2||[s,S.st.acts]});
await T('在秘境里点开始：不打断；令符用完就开始',()=>{R();const d=DGS.find(x=>x.req<=S.bt);S.bank['lf'+(d.req+1)]=0;add('lf'+(d.req+1),1);enterDg(d.id);if(!S.dgRun)return '没进秘境';K(X,2);if(S.fq.on)return '不该自己开始';fqStart();goalTick();if(!S.dgRun)return '被打断';dgLeave(d);goalTick();return S.act&&S.act.id===X&&!!S.fq.on||[S.act,S.fq]});
await T('队列跑到一半进秘境：出来（用完令符或战败）都接着斩',()=>{const d=DGS.find(x=>x.req<=S.bt);for(const k of [0,1])for(const tg of [X,BO]){R();S.bank['lf'+(d.req+1)]=0;K(tg,2);RUN(1);add('lf'+(d.req+1),1);enterDg(d.id);goalTick();if(!S.dgRun||!S.fq.on)return ['没进',S.fq];k?halt():dgLeave(d);goalTick();if(!S.fq.on||!S.act||!fqAlive(S.fq.l[0])||tg===BO&&S.bossLoop==null)return [k,tg,S.act,S.fq,S.bossLoop]}return true});
await T('打妖王时点开始：不打断；打完就开始',()=>{R();const y=Object.values(MONM).find(m=>m.yw);S.act={sk:'combat',id:y.id};resetC();K(X,2);fqStart();goalTick();if(S.act.id!==y.id)return '被打断';halt();goalTick();return S.act&&S.act.id===X||S.act});
await T('最多八项；满了不收',()=>{R();for(let i=0;i<9;i++)K(X,3);return S.fq.l.length===8||S.fq.l.length});
/* ---- 挂机队列里的「斩妖」：连到战斗队列 ---- */
await pg.evaluate(()=>{window.H=v=>({id:HB.id,g:{type:'n',v}});window.LK=()=>({id:FQID,g:{type:'fq'}});window.FQPUT=(id,v)=>S.fq.l.push({id,g:{type:'kill',v},dn:0})});
for(const off of [0,1]){const w='连挂机队列 '+(off?'离线':'在线');
await T(w+' 采药 → 斩妖（X 5 只、Y 3 只）→ 采药：按顺序做完',off=>{R();FQPUT(X,5);FQPUT(Y,3);qAdd(H(2));qAdd(LK());qAdd(H(2));const s=RUN(6000,off);return JSON.stringify(s)===JSON.stringify([[X,5],[Y,3]])&&S.st.acts[HB.id]===4&&!S.act&&!S.fq.l.length||[s,S.st.acts,S.act]},off);
await T(w+' 从头再来：只斩一轮就接下一项，单子留着',off=>{R();S.fq.end='loop';FQPUT(X,2);FQPUT(Y,2);qAdd(LK());qAdd(H(1));const s=RUN(6000,off);return JSON.stringify(s)===JSON.stringify([[X,2],[Y,2]])&&S.st.acts[HB.id]===1&&IDS()===[X,Y].join()&&S.fq.l.every(q=>!q.r&&!q.dn)||[s,S.fq]},off);
await T(w+' 先打首领也照样，斩完接下一项',off=>{R();S.fq.bf=1;S.bossC={0:28};FQPUT(X,4);qAdd(LK());qAdd(H(1));const s=RUN(6000,off);return JSON.stringify(s)===JSON.stringify([[X,2],[BO,1],[X,2]])&&S.st.acts[HB.id]===1||s},off)}
await T('连挂机队列 战斗队列是空的：跳过，不停住',()=>{R();qAdd(LK());qAdd(H(1));RUN(300);return S.st.acts[HB.id]===1||[S.act,S.queue]});
await T('连挂机队列 全打不过：接下一项，不来回空转',()=>{R();S.qEnd='cult';FQPUT(HARD,9);qAdd(LK());qAdd(H(1));LOSE1();goalTick();if(!S.act||S.act.id!==HB.id||!S.fq.l[0].x)return [S.act,S.fq];RUN(600);return S.act&&S.act.id==='x1'&&!S.queue.length||S.act});
await T('连挂机队列 做完回到排队之前的事，不是最后斩的妖兽',()=>{R();S.qEnd='back';start(HB.id);FQPUT(X,2);qAdd(LK());for(let i=0;i<3000&&(S.fq.l.length||S.act.sk==='combat');i++)RUN(1);return S.act&&S.act.id===HB.id&&!S.queue.length||[S.act,S.qBack]});
await T('连挂机队列 战斗队列自己先开跑：斩完照常做挂机队列，空的「斩妖」跳过',()=>{R();start('x1');FQPUT(X,2);qAdd(LK());qAdd(H(2));S.fq.l.length&&fqStart();const s=RUN(6000);return JSON.stringify(s)===JSON.stringify([[X,2]])&&S.st.acts[HB.id]===2||[s,S.st.acts]});
await T('连挂机队列 中途自己撤离：停下，不会又被拉起来，单子还在',()=>{R();FQPUT(X,5);qAdd(LK());qAdd(H(1));RUN(2);stop();RUN(5);goalTick();return !S.act&&!S.fq.on&&!S.fq.lk&&S.fq.l.length===1||[S.act,S.fq]});
await T('连挂机队列 占一格，满五项不再收',()=>{R();FQPUT(X,5);qAdd(LK());for(let i=0;i<6;i++)qAdd(H(1));return S.fq.lk===1&&qSlots()===5&&S.queue.length===4||[S.fq,S.queue.length]});
await T('连挂机队列 存档读回后接着跑',()=>{R();FQPUT(X,3);qAdd(LK());qAdd(H(1));S=JSON.parse(JSON.stringify(S));normalize(S);const s=RUN(6000);return s.length===1&&s[0][1]===3&&S.st.acts[HB.id]===1||[s,S.st.acts]});
/* ---- 加到挂机队列：在跑时也能加 ---- */
for(const off of [0,1])await T('在跑时加到挂机队列 '+(off?'离线':'在线')+'：斩完这一轮接着做下一项，斩过的不再斩',off=>{R();S.fq.end='loop';S.bossC={0:BOSSN};K(X,2);K(Y,2);K(BO,1);for(let i=0;i<900&&S.act.id!==Y;i++)RUN(1,off);if(S.act.id!==Y||S.fq.lk)return ['没斩到第二只',S.fq];S.queue.push(H(2));if(!fqLinkAdd()||!S.fq.lk||S.queue.length!==1||qSlots()!==2)return ['没加上',S.fq,S.queue];const s=RUN(9000,off);return !s.some(x=>x[0]===X&&x[1]===2)&&S.kills[BO]===1&&S.kills[Y]===2&&S.st.acts[HB.id]===2&&!S.act&&S.fq.l.length===3&&S.fq.l.every(q=>!q.r&&!q.rd)||[s,S.kills,S.st.acts,S.fq]},off);
await T('没加进挂机队列：从头再来照旧一圈圈斩，记号会清',()=>{R();S.fq.end='loop';K(X,1);K(Y,1);const s=RUN(400);return s.length>=5&&s.slice(0,-1).every((x,i)=>x[0]===[X,Y][i%2])&&S.fq.l.filter(q=>q.rd).length<2||[s,S.fq]});
await T('挂机队列满了：不加，有提示；已加过不重复',()=>{R();K(X,9);for(let i=0;i<5;i++)S.queue.push(H(1));LOG.length=0;if(fqLinkAdd()||S.fq.lk||S.queue.length!==5||!JSON.stringify(LOG).includes('挂机队列已满'))return ['满了还加',S.fq,LOG];stop();S.fq.on=0;S.queue=[LK()];return fqLinkAdd()===true&&S.queue.length===1||S.queue});
/* 真点按钮 */
const D=()=>pg.evaluate(()=>{force=true;render(true)}),Q=n=>`[data-qf="${n}"]`,[X,Y,BO]=await pg.evaluate(()=>[window.X,window.Y,window.BO]);
await pg.evaluate(()=>{R();S.view='combat';S.cmap=0});await D();
await pg.click(Q(X));await pg.click('[data-fgs="n:30"]');await pg.click('[data-fqa]');
await T('点 ⏱ → 30 → 加入：闲着就马上开始',()=>S.fq.on&&S.act.id===X&&S.fq.l[0].g.v===30&&$('#modal').hidden||S.fq);
await D();await pg.click(Q(BO));await pg.click('[data-fqa]');await D();await pg.click(Q(Y));await pg.click('[data-fgt="res"]');await pg.click('[data-fqa]');
await T('首领没现身也排得进；研究默认到圆满；不占挂机队列',()=>IDS()===[X,BO,Y].join()&&S.fq.l[2].g.type==='res'&&S.fq.l[2].g.v===5&&!S.queue.length&&!S.goal||S.fq);
await D();await pg.click('[data-fqbf]');await T('点开关：先打首领打开',()=>S.fq.bf===1);await D();await pg.click('[data-fqbf]');
await D();await pg.click('[data-fqm="2:-1"]');await T('往前挪',()=>IDS()===[X,Y,BO].join()||IDS());
await D();await pg.click('[data-fqx="0"]');await T('移出正在斩的：转到下一只',()=>IDS()===[Y,BO].join()&&S.act.id===Y&&!!S.fq.on||[IDS(),S.act]);
await D();await pg.click('[data-fqgo="0"]');await T('暂停',()=>!S.fq.on&&!S.act||S.act);await D();await pg.click('[data-fqgo="1"]');await T('开始',()=>S.fq.on&&S.act.id===Y||S.act);
await D();await pg.click(Q(X));await pg.fill('#fg_n','7');await pg.click('[data-fqn]');await T('手填 7 只、立刻去斩：插到最前面',()=>IDS()===[X,Y,BO].join()&&S.fq.l[0].g.v===7&&S.act.id===X||[S.fq,S.act]);
await D();await pg.click('[data-cs="map"]');await D();await pg.click(`[data-fight="${Y}"]`);await T('自己点别的妖兽：听玩家的，队列停下',()=>!S.fq.on&&S.act.id===Y&&S.fq.l.length===3||[S.fq,S.act]);
await D();await pg.click('[data-cs="map"]');
await T('研究已圆满：不再摆研究这张卡',()=>{S.meta.res[X]=9999;fightGoal(X);const r=!document.querySelector('[data-fgt="res"]');$('#modal').hidden=true;return r});
await T('没到境界的地方没有排队入口',()=>{S.bt=0;S.cmap=null;force=true;render(true);const ids=[...document.querySelectorAll('[data-qf]')].map(e=>mapOfMon(e.dataset.qf));S.bt=2;return ids.length>0&&ids.every(i=>i===0)||ids});
await T('存档读回后还在；坏的项会清掉；老存档补上空队列',()=>{const q=JSON.stringify(S.fq);S=JSON.parse(JSON.stringify(S));normalize(S);if(JSON.stringify(S.fq)!==q)return S.fq;S.fq.l.push({id:'nope',g:{type:'kill',v:1}},null);normalize(S);if(S.fq.l.length!==3)return S.fq;delete S.fq;normalize(S);return S.fq.l.length===0});
await pg.evaluate(()=>{R();FX.length=0;start(HB.id);S.view='combat';cSec='map';S.cmap=0});await D();await pg.click(Q(X));await pg.click('[data-fqq]');
await T('点「排进去，并加到挂机队列」：进战斗队列，挂机队列排上一项「斩妖」，不打断手上的事',()=>IDS()===X&&S.queue.length===1&&S.queue[0].id===FQID&&S.act.id===HB.id&&!S.fq.on&&$('#modal').hidden||[S.fq,S.queue]);
await D();await pg.click(Q(Y));await pg.click('[data-fqq]');await T('再加一只：还是同一项「斩妖」',()=>IDS()===[X,Y].join()&&S.queue.length===1||[S.fq,S.queue]);
await pg.evaluate(()=>{S.queue=[]});await D();await pg.click('[data-fqlink]');await T('点「加到挂机队列」',()=>S.queue.length===1&&S.queue[0].id===FQID||S.queue);
await pg.evaluate(()=>{S.queue.push(H(3));S.goal=null;nextInQueue()});await D();await T('右栏第一项是正在斩的「斩妖」',()=>!!document.querySelector('.qi2.on [data-fqskip]')&&S.fq.on===1);await pg.click('[data-fqskip]');await T('✕ 跳过「斩妖」：做下一项，单子留着',()=>S.act.id===HB.id&&!S.fq.on&&S.fq.l.length===2||[S.act,S.fq]);
await pg.evaluate(()=>{R();start(HB.id);S.view='combat';cSec='map';S.cmap=0});await D();await pg.click('.fqh .sel');await pg.click(`.pk-o[data-i]:has-text("${await pg.evaluate(()=>MONM[Y].n)}")`);
await T('「排妖兽」下拉：选一只弹出设目标，下拉回到原样',()=>!$('#modal').hidden&&FG.id===Y&&$('#fqPick').selectedIndex===0||[FG,$('#fqPick').value]);await pg.click('[data-fqa]');await T('下拉选的排进去了',()=>IDS()===Y||S.fq);
await T('下拉只列打得了的，首领在最后',()=>{S.zo={0:0};S.kills={};force=true;render(true);const l=[...document.querySelectorAll('#fqPick optgroup')].map(g=>[...g.children].map(o=>o.value));S.zo={0:MP.zs.length-1};force=true;render(true);const a=[...document.querySelector('#fqPick optgroup').children].map(o=>o.value);return l.flat().every(i=>!fightWhy(i)||mapOfMon(i)===0)&&l[0].length<a.length&&a[a.length-1]===BO||[l,a]});
await pg.evaluate(()=>{R();K(X,50);S.queue=[H(1)]});await D();await T('在跑时：按钮和右栏「＋ 斩妖」都在',()=>document.querySelectorAll('[data-fqlink]').length===2&&S.fq.on===1);
await pg.click('#rq [data-fqlink]');await D();await T('点右栏「＋ 斩妖」：成了正在做的一项，换成「已在挂机队列」',()=>S.fq.lk===1&&S.queue.length===1&&!document.querySelector('[data-fqlink]')&&!!document.querySelector('.qi2.on [data-fqskip]')&&$('.fqp').textContent.includes('已在挂机队列')||S.fq);
await T('战斗队列空着：右栏没有「＋ 斩妖」',()=>{R();force=true;render(true);return !document.querySelector('[data-fqlink]')});
{const m=await br.newContext({...devices['iPhone 13']}),p=await m.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(800);await p.evaluate(setup);await p.evaluate(()=>{R();S.meta.res={[X]:77};fqAdd(X,{type:'res',v:5});K(BO,3);S.view='combat';cSec='map';S.cmap=0;force=true;render(true)});await p.locator('[data-qf]').first().tap();await p.tap('[data-fgt="res"]');
const r=await p.evaluate(()=>({w:document.documentElement.scrollWidth,iw:innerWidth,o:[...document.querySelectorAll('#fgb button,.fqn')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.innerText)}));ck('手机：不横向溢出，按钮里的字放得下',r.w<=r.iw&&!r.o.length,r)}
{const t=await pg.evaluate(async()=>{for(let i=0;i<3000;i++)FX.push({k:'dmg',who:i%2?'p':'m',v:12});const t=performance.now();for(let i=0;i<2;i++)await new Promise(r=>requestAnimationFrame(r));return performance.now()-t});ck('后台攒下三千个飘字，切回来不卡',t<1500,t)}
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
