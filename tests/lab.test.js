// 平衡实验室：能打开不报错、每个能改的数都指得到、改了结果真变、改回来和原来一模一样、亲手打用的是改过的数、正式存档不受影响
const {chromium}=require('playwright'),path=require('path'),http=require('http'),fs=require('fs');
const root=path.join(__dirname,'..'),mt={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});r.end(d)})});
let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'  ok  ':'  FAIL',n,c?'':JSON.stringify(x))};
(async()=>{await new Promise(r=>srv.listen(0,r));const url=`http://localhost:${srv.address().port}/lab/`,b=await chromium.launch(),cx=await b.newContext({viewport:{width:1500,height:950}}),p=await cx.newPage(),er=[];
p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&!/favicon|404/.test(m.text())&&er.push(m.text()));
await p.goto(url+'lab.css');await p.evaluate(()=>localStorage.setItem('wendao-full-v5','正式存档'));await p.goto(url);
const done=async()=>{await p.waitForTimeout(400);await p.waitForFunction(()=>/打完了|出错/.test(document.querySelector('#run').textContent),null,{timeout:90000})},now=()=>p.$$eval('#out .rw:not(.hd) .now',l=>l.map(x=>x.textContent)),df=()=>p.$$eval('#out .rw:not(.hd) .df',l=>l.map(x=>x.textContent));
await done();const a=await now();
ok('化神十七行都打出来了',a.length===17&&a.every(x=>/^[\d.]+ 秒$/.test(x)),a);ok('没改时全部不变',(await df()).every(x=>x==='不变'),await df());
let r=await p.evaluate(async()=>{const w=new Worker('worker.js?v=t');const m=await new Promise(r=>{w.onmessage=e=>r(e.data);w.postMessage({t:'meta',id:1})});w.terminate();const K=m.r.knobs,n={};K.forEach(k=>n[k.g]=(n[k.g]||0)+1);return {n,miss:m.r.miss,plan:m.r.plan,ids:K.map(k=>k.id),bad:K.filter(k=>!k.n||!k.ic||!k.tip||!isFinite(k.v)||k.g==='dark'&&!isFinite(k.off)).map(k=>k.id),l9:K.filter(k=>/^l9/.test(k.id)&&k.id!=="l9.o").length}});
ok('六大类都有数可改，个个有名字、图标、说明',['mv','path','mix','gear','mon','dark'].every(g=>r.n[g]>0)&&!r.bad.length,r);ok('写死的数都放开了（游戏改了写法就会漏）',!r.miss.length,r.miss);ok('新方案里的数个个找得到',!r.plan||Object.keys(r.plan.kn).every(i=>r.ids.includes(i)),r.plan&&Object.keys(r.plan.kn).filter(i=>!r.ids.includes(i)));ok('九层倍数找得到',r.l9===1||r.l9===9,r.l9);
r=await p.$$eval('#out .rw:not(.hd) .mk',l=>l.map(x=>x.textContent));ok('每一行都有得分，十二行有目标',r.length===17&&r.filter(x=>x.includes('/')).length===12,r);
const one=await p.$$eval('#list [data-k^="l9"] [type=number]',l=>l.length);for(let i=0;i<one;i++)await p.locator('#list [data-k^="l9"] [type=number]').nth(i).fill('9.5');await done();
r=await df();ok('九层倍数全抬到 9.5，多数变强',r.filter(x=>x.includes('▲')).length>=15,r);
await p.click('#tb [data-v=play]');await p.waitForFunction(()=>{const f=document.querySelector('#fr');return f&&f.contentWindow.labStat&&f.contentWindow.labStat.el>1},null,{timeout:20000});
const fr=p.frames().find(f=>/play\.html/.test(f.url()));r=await fr.evaluate(()=>({l9:LK.l9?LK.l9.get():LK['l9.火'].get(),boss:!!(C.mon&&C.mon.boss),modal:!$('#modal').hidden}));ok('亲手打用的是改过的数，站在首领面前，没有弹窗挡着',Math.abs(r.l9-9.5)<.01&&r.boss&&!r.modal,r);
await p.click('#tb [data-v=one]');await p.click('[data-a=reset]');await done();ok('全部恢复后和一开始一模一样',JSON.stringify(await now())===JSON.stringify(a),[a,await now()]);
await p.click('#kit [data-v=grad]');await p.click('#mt [data-v=gain]');await done();r=await p.$$eval('.gt tbody tr:not(.f)',l=>l.map(x=>[...x.querySelectorAll('.hc')].map(y=>parseFloat(y.textContent.replace('×','')))));ok('毕业的五类加成都量得出来',r.length===17&&r.every(x=>x.length===8&&x.every(v=>v>0)&&x[6]>2),r);
/* 新方案的规矩：开头都关着，开了真起作用，关掉一模一样 */
r=await p.evaluate(async()=>{const w=new Worker('worker.js?v=t2');let id=0;const ask=d=>new Promise(r=>{w.onmessage=e=>r(e.data);w.postMessage({...d,id:++id})}),who=(k,wp,o)=>({bt:4,kit:'std',k,lay:9,wp,o}),go=async(kn,u)=>{const r=await ask({t:'go',kn,who:u,m:'boss',a:0,n:4,X:5});return r.err||r.r.t/r.r.w},F=who('fa5','土','wanmu fentianhuo shanbeng qianren hanbing'),D=who('wu4','掌','pojun fantian tatian tianhe'),o={};
 for(const [n,u,kn] of [['五行灭绝',F,{'dz.wx.4':20000}],['万武归宗',D,{'dz.ww.4':20000}],['本境界的底',D,{'di.4':9}],['武技只算写的威力',D,{own:1}],['叠层',who('拳','拳','pojun*8'),{'mv.pojun.st':3}],['碎冰一击',who('水','水','xuanbing*8'),{'wk.frz.4':5,'sui.4':20000}],['辅助不算系',who('fa5','土','aux_jin aux_shui qingmu2 aux_huo zhenyue*4'),{ax:1}]]){const a=await go({},u);if(n==='辅助不算系'&&!(await ask({t:'meta'})).r.knobs.some(k=>k.id==='ax'))continue;const b=await go(kn,u);o[n]=[a,b,await go({},u)]}
 {const u=who('du','剑','zhenyue*7 tiangang*4'),a=await go({},u);o['去掉混排加成']=[a,await go({jf:0,...Object.fromEntries([4].map(b=>['tfh.'+b,0]))},u),await go({},u)]}
 const s=await ask({t:'search',kn:{},c:{bt:4,k:'fa5',kit:'std',lay:9,m:'boss',X:5,seed:1,ms:2500}});w.terminate();return {o,s:s.err||s.r}});
ok('新规矩一开就变，关掉和原来一模一样',Object.values(r.o).every(([a,b,c])=>a>0&&a===c&&a!==b)&&['五行灭绝','万武归宗','碎冰一击'].every(k=>r.o[k][1]<r.o[k][0]*.8),r.o);ok('现搜排法搜得出能用的排法',Array.isArray(r.s)&&r.s.length>0&&r.s.every(x=>x.v>0&&x.v<300),r.s);
r=await p.evaluate(()=>[localStorage.getItem('wendao-full-v5'),Object.keys(localStorage).filter(k=>k.startsWith('wendao-')).sort().join()]);ok('正式存档没动，只多了实验室自己那一格',r[0]==='正式存档'&&r[1]==='wendao-full-v5,wendao-lab',r);
ok('没有报错',!er.length,er.slice(0,5));await b.close();srv.close();console.log(bad?`${bad} 项没过`:'全过');process.exit(bad?1:0)})();
