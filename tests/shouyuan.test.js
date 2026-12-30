/* 去掉寿元、延寿丹停产（v0.200.0）：老存档从 localStorage 走真读档。用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/shouyuan.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
const run=async(sv,set)=>{const p=await(await b.newContext()).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(800);
 await p.evaluate(([sv,set])=>{const o=JSON.parse(JSON.stringify(S));o.sv=sv;o.meta.lastVer=sv;delete o.vys;delete o.meta.migNote;o.time=9999;o.st.kills=99;o.yanshou=2;o.last=Date.now();(0,eval)('('+set+')')(o);NOSAVE=true;localStorage.setItem(KEY,JSON.stringify(o))},[sv,String(set)]);
 await p.reload();await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>({f:LOADFAIL,act:S.act&&S.act.id,q:(S.queue||[]).map(x=>x.id).join(),pup:(S.pups||[]).map(x=>x.job).join(),x:(S.mxp||{}).ay2||0,y:(S.mxp||{}).ays,bank:S.bank.yanshou,note:((S.meta.migNote||{}).rows||[]).filter(x=>x[0]==='0.200.0').map(x=>x[1]),
  sell:ITEMS.yanshou.v,use:ITEMS.yanshou.use,recipe:!!ALLACT.ays}));await p.close();return r};
{const r=await run('0.199.0',o=>{o.bank.yanshou=3;o.mxp={ays:500,ay2:20};o.act={sk:'alch',id:'ays'};o.queue=[{sk:'alch',id:'ays'},{sk:'cult',id:'x1'}];o.pups=[{kind:'craft',job:'ays',prog:1}]});
 ok(!r.f&&!r.recipe&&!r.use&&r.sell===305&&r.bank===3,'丹方撤下，手里的丹留着、不能服、能卖',r);
 ok(r.x===520&&r.y===undefined,'熟练度转给二阶妖元丹',r);ok(r.act!=='ays'&&r.q==='x1'&&!r.pup,'正在炼、排队、差遣的停掉',r);
 ok(r.note.some(t=>/可以卖掉/.test(t))&&r.note.some(t=>/已撤下/.test(t)),'变更说明',r.note)}
{const r=await run('0.199.0',o=>{});ok(!r.f&&r.note.length===1&&/停产/.test(r.note[0])&&!/可以卖掉/.test(r.note[0]),'没有丹的只提一句',r)}
ok(!errs.length,'无报错',errs);await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
