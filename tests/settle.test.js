// 测试模式：立刻结算队列（和真挂一遍用时一致）、总时长、长队列；正式模式不变
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
const root=path.join(__dirname,'..'),mt={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});r.end(d)})});
let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'  ok  ':'  FAIL',n,c?'':JSON.stringify(x))};
(async()=>{await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/index.html`,b=await chromium.launch(),cx=await b.newContext({viewport:{width:1600,height:900}});
const p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto(url);await p.waitForTimeout(500);
let r=await p.evaluate(()=>({q:QMAX,f:FQMAX,btn:!!document.querySelector('.tqb')}));
ok('正式模式队列长度不变、没有结算按钮',r.q===5&&r.f===8&&!r.btn,r);
await p.evaluate(()=>{NOSAVE=true;localStorage.setItem('wendao-mode','test')});await p.goto(url);await p.waitForTimeout(700);
const prep=()=>{$('#modal').hidden=true;S.root=['火'];S.tested=3;S.view='test';S.qEnd='cult';recalc();checkSpells()};
await p.evaluate(prep);
r=await p.evaluate(()=>({q:QMAX,f:FQMAX}));ok('测试模式两条队列放长',r.q===50&&r.f===50,r);
const base=await p.evaluate(()=>{for(let i=0;i<12;i++)qAdd({id:['h1','w1','m1'][i%3],g:{type:'n',v:20}});render();return JSON.stringify(S)});
r=await p.evaluate(()=>({n:qSlots(),btn:!!document.querySelector('.tqb [data-t="settle"]')}));ok('排进 12 项，队列顶上有按钮',r.n===12&&r.btn,r);
// 真挂一遍（加速 100 倍走主循环）作对照
const live=await p.evaluate(()=>new Promise(res=>{const t0=S.time,g=goalTick;goalTick=()=>{g();if(!S.queue.length&&!S.goal&&TSPD>1){TSPD=1;goalTick=g;res({t:S.time-t0,bank:[S.bank.ningl,S.bank.zhu,S.bank.chitong],xp:[S.xp.herb,S.xp.wood,S.xp.mine]})}};TSPD=100}));
const run=()=>p.evaluate(()=>new Promise(res=>{const w=performance.now();testAct('settle');const f=()=>SETTLE?setTimeout(f,20):res({L:S.meta.tm.last,wall:performance.now()-w,bank:[S.bank.ningl,S.bank.zhu,S.bank.chitong],xp:[S.xp.herb,S.xp.wood,S.xp.mine],m:$('#modal').innerText,tm:S.meta.tm,act:S.act&&S.act.id,q:S.queue.length});f()}));
await p.evaluate(s=>{tLoad(s);$('#modal').hidden=true},base);
const tm0=await p.evaluate(()=>tmOf().t);
r=await run();
ok('12 项逐项列出且都做到',r.L.rows.length===12&&r.L.rows.every(x=>x.ok&&x.t>0),r.L);
ok('总用时和真挂一遍一致',Math.abs(r.L.t-live.t)<=Math.max(2,live.t*.01),[r.L.t,live.t]);
ok('各项相加等于总用时',Math.abs(r.L.rows.reduce((a,x)=>a+x.t,0)-r.L.t)<=12,r.L);
ok('经验和真挂一遍一致',r.xp.every((x,i)=>Math.abs(x-live.xp[i])<=live.xp[i]*.02+1),[r.xp,live.xp]);
ok('总时长累加',Math.abs(r.tm.t-tm0-r.L.t)<=2&&r.tm.b[0]>0,[tm0,r.tm]);
ok('结果窗口',r.m.includes('这次用时')&&r.m.includes('总时长')&&!/undefined|NaN/.test(r.m),r.m);
ok('做完回到打坐，不再往下算',r.act==='x1'&&r.q===0,[r.act,r.q]);
console.log('  结算',r.L.t,'秒游戏时间，电脑用了',Math.round(r.wall),'ms');
// 刷新不丢
const t1=r.tm.t;await p.evaluate(()=>save());await p.goto(url);await p.waitForTimeout(700);await p.evaluate(()=>$('#modal').hidden=true);
r=await p.evaluate(()=>({t:S.meta.tm.t,n:S.meta.tm.last.rows.length}));ok('刷新后总时长还在',r.t>=t1&&r.n===12,[r,t1]);
// 不限次数、做不了的项、叫停
await p.evaluate(()=>{stop();S.goal=null;S.queue=[];qAdd({id:'h1',g:{type:'n',v:3}});qAdd({id:'w1',g:{type:'none'}})});
r=await run();ok('最后一项不限：停在这里并说明',r.L.rows.length===1&&r.L.end.includes('不限')&&r.act==='w1',r.L);
await p.evaluate(()=>{stop();S.goal=null;S.queue=[];S.bank={};qAdd({id:'h1',g:{type:'n',v:3}});S.queue.push({id:Object.values(ALLACT).find(a=>a.sk==='alch'&&a.lv===1).id,g:{type:'n',v:3}},{id:'w1',g:{type:'n',v:2}})});
r=await run();ok('缺料的项写明原因，后面接着做',r.L.rows.length===3&&r.L.rows[0].ok&&!r.L.rows[1].ok&&!!r.L.rows[1].why&&r.L.rows[2].ok,r.L);
r=await p.evaluate(()=>new Promise(res=>{$('#modal').hidden=true;stop();S.goal=null;S.queue=[];qAdd({id:'h1',g:{type:'n',v:100000}});testAct('settle');setTimeout(()=>{document.querySelector('[data-tqstop]').click();const f=()=>SETTLE?setTimeout(f,20):res(S.meta.tm.last);f()},200)}));
ok('中途叫停',r.end==='你叫停了'&&r.rows.length===1&&!r.rows[0].ok,r);
// 斩妖队列
await p.evaluate(()=>{$('#modal').hidden=true;testAct('setup');stop();S.goal=null;S.queue=[];S.fq.l=[];const m=MAPS[0].mons;fqAdd(m[0],{type:'kill',v:5});fqAdd(m[1],{type:'kill',v:5})});
r=await run();ok('斩妖队列两项',r.L.rows.length===2&&r.L.rows.every(x=>x.ok&&x.t>0),r.L);
await p.evaluate(()=>{$('#modal').hidden=true;stop();S.goal=null;S.queue=[];S.fq.l=[];S.fq.end='loop';fqAdd(MAPS[0].mons[0],{type:'kill',v:3})});
r=await run();ok('从头再来只算一轮',r.L.rows.length===1&&r.L.rows[0].ok&&r.L.end.includes('一轮'),r.L);
await p.evaluate(()=>{$('#modal').hidden=true;stop();S.fq.on=0;S.goal=null;S.queue=[];S.fq.l=[];S.fq.end='stay';qAdd({id:'h1',g:{type:'n',v:3}});S.fq.l.push({id:MAPS[0].mons[0],g:{type:'kill',v:3},dn:0});qAdd({id:FQID,g:{type:'fq'}});qAdd({id:'w1',g:{type:'n',v:2}})});
r=await run();ok('挂机队列里连着斩妖',r.L.rows.length===3&&r.L.rows.every(x=>x.ok),r.L);
r=await p.evaluate(()=>{$('#modal').hidden=true;testAct('tab:time');render();return $('#tpage').innerText});ok('时间页有总时长',r.includes('总时长')&&r.includes('炼气')&&!/undefined|NaN/.test(r),r);
// 只差等级的动作：测试模式能先排
r=await p.evaluate(()=>{$('#modal').hidden=true;tLoad(JSON.stringify(Object.assign(freshLife(freshMeta()),{tst:1})));stop();S.root=['火'];S.tested=3;S.bt=1;S.queue=[];S.goal=null;S.fq.l=[];S.fq.on=0;recalc();S.view='shen';force=dirty=true;render();
 const a=ACT.shen.find(x=>x.lv>1&&!x.stg&&document.querySelector(`[data-aid="${x.id}"] .card.lk`)),b=a&&document.querySelector(`[data-aid="${a.id}"] .qbtn`);if(b)b.click();return {id:a&&a.id,btn:!!b,go:!!document.querySelector('[data-qgs]'),add:!!document.querySelector('[data-qgq]')}});
ok('等级没到的卡片有 ⏱，只能排队不能马上开始',r.btn&&!r.go&&r.add,r);
const lk=r.id;
await p.evaluate(id=>{$('#modal').hidden=true;qAdd({id:ACT.shen[0].id,g:{type:'n',v:3}});qAdd({id,g:{type:'n',v:2}});qAdd({id:'w1',g:{type:'n',v:2}})},lk);
r=await run();ok('轮到它等级不够：停下并写明差几级，留在队列里',r.L.rows.length===2&&r.L.rows[0].ok&&!r.L.rows[1].ok&&r.L.rows[1].why.includes('还差')&&r.L.end.includes('停在')&&r.q===2&&!r.act,r);
await p.evaluate(id=>{$('#modal').hidden=true;stop();S.goal=null;S.queue=[];const a=ALLACT[id];for(const i in a.in||{})S.bank[i]=99;qAdd({id:ACT.shen[0].id,g:{type:'lv',v:a.lv}});qAdd({id,g:{type:'n',v:2}})},lk);
r=await run();ok('先练到等级再做排在后面的',r.L.rows.length===2&&r.L.rows.every(x=>x.ok),r.L);
r=await p.evaluate(()=>{localStorage.removeItem('wendao-mode');return 1});await p.goto(url);await p.waitForTimeout(600);
r=await p.evaluate(()=>{$('#modal').hidden=true;S.root=['火'];S.tested=3;S.bt=1;recalc();S.view='shen';force=dirty=true;render();return [document.querySelectorAll('.card.lk').length,document.querySelectorAll('.card.lk+.qbtn').length]});ok('正式模式等级没到的卡片不变',r[1]===0,r);
ok('无脚本报错',!er.length,er);
await b.close();srv.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
