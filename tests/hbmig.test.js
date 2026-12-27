/* 合并招位加大（v0.193.0，规格 49）老存档升级：一招都没合并过、有空位的，读档时替他并一次并写进变更说明；再读不重复；合并过的、没空位的不动。
   一律写进 localStorage 再重新载入页面，走真读档。用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/hbmig.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
const run=async(set,sv='0.191.0')=>{const p=await(await b.newContext({viewport:{width:1400,height:900}})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL+'?test=1');await p.waitForTimeout(500);await p.evaluate(()=>{if(!TESTMODE)setMode(true)});await p.waitForTimeout(300);
 await p.evaluate(([set,sv])=>{S.tested=3;(0,eval)('('+set+')')();recalc();const o=JSON.parse(JSON.stringify(S));o.sv=sv;o.meta.lastVer=sv;delete o.v193;delete o.hbq;delete o.meta.migNote;o.st.kills=o.meta.st.kills=99;o.last=Date.now();NOSAVE=true;localStorage.setItem(KEY,JSON.stringify(o))},[String(set),sv]);
 const get=async()=>{await p.reload();await p.waitForTimeout(1500);return p.evaluate(()=>{const N=S.meta.migNote,r={f:LOADFAIL,l:S.spells.join(),n:S.spn.join(),on:ordPlan().map(e=>(e.n||1)+'/'+(e.c||0)).join(),q:S.hbq,sv:S.sv,rows:N?N.rows.filter(x=>/替你并给/.test(x[1])).map(x=>x[1]):[],shown:!$('#modal').hidden&&/替你并给/.test($('#modal').textContent)};save();return r})};
 const a=await get(),c=await get();await p.close();return [a,c]};
{const [a,c]=await run(()=>{tSetup(2,'火');S.root=['火'];S.gu=[];S.spells=['aux_huo','danhuo','longyan'].filter(i=>S.spl.includes(i)||S.spl.push(i));S.spn=S.spells.map(()=>1)});
 const k=a.l.split(',').findIndex((_,i)=>+a.n.split(',')[i]>1),nm=k<0?'':a.l.split(',')[k];
 ok(!a.f&&a.n.split(',').filter(x=>x>1).length===1&&nm&&nm!=='aux_huo'&&/[1-9]$/.test(a.on.split(',')[k]),'没合并过的：空位连对面的都并给一招打伤害的',a);
 ok(a.rows.length===1&&a.shown&&!a.q&&a.sv!=='0.191.0','弹一次提示，写明并给了谁',a);ok(c.n===a.n&&!c.shown&&!c.q&&!c.f,'再读一次不重复、不再弹',c)}
{const [a,c]=await run(()=>{tSetup(2,'火');S.root=['火'];S.gu=[];S.spells=['longyan'].filter(i=>S.spl.includes(i)||S.spl.push(i));S.spn=[1]},'0.192.0');ok(!a.f&&/[2-9]/.test(a.n)&&a.rows.length===1&&a.shown&&c.n===a.n&&!c.shown,'上一版（v0.192.0，停手那版）的存档也合并一次',[a,c])}
{const [a]=await run(()=>{tSetup(2,'火');S.root=['火'];S.gu=[];S.spells=['longyan','danhuo'].filter(i=>S.spl.includes(i)||S.spl.push(i));S.spn=[1,2]});ok(!a.f&&a.n==='1,2'&&!a.rows.length&&!a.q,'合并过的不动',a)}
{const [a]=await run(()=>{tSetup(2,'火');S.root=['火'];S.gu=['拳'];const f=['danhuo','longyan','sanmei','huoqiu'],w=['lieshan','bengquan','lieshan','bengquan'];S.spl=[...new Set([...S.spl,...f,...w])];S.spells=[...f,...w].slice(0,faSlots()+wuSlots());S.spn=S.spells.map(()=>1)});ok(!a.f&&!/[2-9]/.test(a.n)&&!a.rows.length&&!a.q,'没有空位的不动',a)}
{const [a]=await run(()=>{tSetup(2,'火');S.spells=[];S.spn=[]});ok(!a.f&&!a.q&&!a.rows.length,'一招没排的不出错',a)}
ok(!errs.length,'无报错',errs);await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
