/* 雷晶分成两样（v0.208.1）：矿改叫雷纹石，老存档从 localStorage 走真读档。用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/leiwen.test.js  截图：SHOT=目录 */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
const run=async set=>{const p=await(await b.newContext({viewport:{width:1280,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(800);
 await p.evaluate(set=>{const o=JSON.parse(JSON.stringify(S));o.sv='0.208.0';o.meta.lastVer='0.208.0';delete o.vlw;delete o.meta.migNote;o.time=9999;o.st.kills=99;o.bt=2;o.xp.mine=1e9;o.xp.forge=1e9;o.xp.alch=1e9;o.last=Date.now();(0,eval)('('+set+')')(o);NOSAVE=true;localStorage.setItem(KEY,JSON.stringify(o));localStorage.removeItem(KEY+'-tmp')},set.toString());
 await p.reload();await p.waitForTimeout(8000);
 const r=await p.evaluate(()=>({f:LOADFAIL,act:S.act&&S.act.id,goal:S.goal,q:S.queue,pend:S.pend,sq:S.sect&&S.sect.q,gem:S.bank.leijing||0,ore:S.bank.leiwenshi||0,cx:S.meta.codex.items.leiwenshi,note:((S.meta.migNote||{}).rows||[]).filter(x=>x[0]==='0.208.1').map(x=>x[1])}));
 return {r,p}};
{const {r,p}=await run(o=>{o.bank.leijing=500;o.mxp={mx6:800};o.act={sk:'mine',id:'mx6'};o.goal={id:'mx6',type:'have',item:'leijing',v:600,b0:500,done:0,x0:0};
  o.queue=[{sk:'forge',id:'fm2',g:{type:'item',item:'leijing',v:0}},{sk:'mine',id:'mx6',g:{type:'have',item:'leijing',v:30}},{f:1,id:'leiying',g:{type:'have',item:'leijing',v:30}}];o.sect={...o.sect,id:'ql',q:[{t:'item',id:'leijing',n:20,c:9605,g:12800}]}});
 ok(!r.f&&r.gem===500,'手里的雷晶全留作灵材',r);ok(r.act==='mx6'&&r.ore>0&&r.cx,'正在挖的接着挖，出的是雷纹石',r);
 ok(r.goal&&r.goal.item==='leiwenshi'&&r.goal.v===600,'挖矿目标改指雷纹石',r.goal);
 const q=[...r.q,...r.pend];ok(q.filter(x=>!x.f).every(x=>x.g.item==='leiwenshi')&&q.find(x=>x.f).g.item==='leijing','队列：矿的目标改指雷纹石，打雷鹰的仍指灵材',q);
 ok(r.sq[0].id==='leiwenshi'&&r.sq[0].g===816,'师门差事改收雷纹石、酬劳按矿价',r.sq);
 ok(r.note.length===1&&/×500 全部按灵材保留/.test(r.note[0]),'变更说明',r.note);
 if(SHOT){await p.screenshot({path:SHOT+'/迁移说明.png'})}
 await p.evaluate(()=>{stop();S.queue=[];S.goal=null;S.bank.leiwenshi=4;start('fm2')});await p.waitForTimeout(6000);
 const c=await p.evaluate(()=>({ing:S.bank.ljding||0,ore:S.bank.leiwenshi,gem:S.bank.leijing,n:[ITEMS.leiwenshi.n,ITEMS.ljding.n,ITEMS.leijing.n],ic:icon(ITEMS.leiwenshi.ic,ITEMS.leiwenshi.c),same:Object.keys(ITEMS).filter(k=>k!=='leiwenshi'&&icon(ITEMS[k].ic,ITEMS[k].c)===icon(ITEMS.leiwenshi.ic,ITEMS.leiwenshi.c)),mine:GATHER&&Object.keys(ACT.mine.find(a=>a.id==='mx6').out).join(),drop:MONM.leiying.drops.map(d=>d[0])}));
 ok(c.ing>=1&&c.ore<=2&&c.gem===500,'雷纹锭用矿炼，不动灵材',c);ok(c.n.join()==='雷纹石,雷纹锭,雷晶'&&c.ic.length>90&&!c.same.length,'名字和图标不撞',c);ok(c.mine==='leiwenshi'&&c.drop.includes('leijing'),'矿出雷纹石、雷鹰掉雷晶',c);await p.close()}
{const {r,p}=await run(o=>{o.bank.leijing=0;o.act={sk:'cult',id:'x1'}});ok(!r.f&&!r.note.length,'没碰过的存档不提',r);await p.close()}
{const {r,p}=await run(o=>{o.act={sk:'forge',id:'fm2'};o.bank.leijing=50});ok(!r.f&&r.gem===50&&!r.ore,'正在用灵材炼锭的停下，灵材不动',r);await p.close()}
ok(!errs.length,'无报错',errs);await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
