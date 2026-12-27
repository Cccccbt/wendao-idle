/* 回归：v0.184.2 修行丹去掉妖兽掉落。旧存档里的丹按新旧经验折成更多颗，总经验不少；别的东西不动；只折一次
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/pillfold.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const pg=await br.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{NOSAVE=true;const o=JSON.parse(JSON.stringify(S));o.sv='0.184.1';o.meta.lastVer='0.184.1';o.bank={yinlingdan:10,dingshendan:100,baojin:7,qingxin:5,kaiqiaodan:3};
 const n=readSave(JSON.stringify(o));n.sv=VERSION;n.meta.lastVer=VERSION;const m=readSave(JSON.stringify(n));return {a:n.bank,b:m.bank,f:PILLFOLD}});
ck('引灵丹 10 颗折成 18 颗，定神丹 100 颗折成 309 颗',r.a.yinlingdan===Math.ceil(10*r.f.yinlingdan)&&r.a.yinlingdan===18&&r.a.dingshendan===309,r.a);
ck('豹筋、清心丹、关隘丹数目不变',r.a.baojin===7&&r.a.qingxin===5&&r.a.kaiqiaodan===3,r.a);
ck('再读一次不再折',JSON.stringify(r.a)===JSON.stringify(r.b),r.b);
ck('无报错',!errs.length,errs);await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
