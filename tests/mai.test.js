/* 回归：用途脉络与先尝后造（v0.110.0，规格 22）
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/mai.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
 const pg=await br.newPage({viewport:{width:1600,height:1000}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(URL);await pg.waitForTimeout(1000);
 const r=await pg.evaluate(()=>{NOSAVE=true;const T=h=>h.replace(/<br>/g,'\n').replace(/<[^>]+>/g,'');const o={};
  o.built=MAI.ok;o.ms=MAI.ms;o.allItems=Object.keys(ITEMS).every(i=>MAI.n['i:'+i]);o.allActs=Object.keys(ALLACT).every(i=>MAI.n['a:'+i]);
  add('yd1',3);o.before=T(maiTip('i:yd1'));
  const m=MONM.huwang;smpKill(m,true);o.yy1=S.bank.yy1||0;smpKill(m,true);o.yy1b=S.bank.yy1||0;
  o.after=T(maiTip('i:yd1'));o.yySrc=T(maiTip('i:yy1'));
  maiOpen('i:yy1');o.gOpen=!!document.querySelector('#maio [data-maic="i:yy1"].ctr');maiClose();
  const M=S.meta;M.lives=2;M.smp={};smpKill(MONM.gujiang,true);o.life2=S.bank.yy2||0;
  const old={meta:{lives:1,codex:{mons:{}}},kills:{huwang:1},bt:2,xp:{}};smpMigrate(old);o.mig=old.meta.smp;return o});
 ck('建图',r.built&&r.ms<50,r.ms);ck('全部物品和动作都在图里',r.allItems&&r.allActs);
 ck('样品前：妖元丹显示成问号',/炼化一阶妖丹 → \d+ 修为/.test(r.before)&&/？？？（炼丹）/.test(r.before),r.before);
 ck('样品发 4 颗且只发一次',r.yy1===4&&r.yy1b===4,[r.yy1,r.yy1b]);
 ck('样品后：妖元丹显形带修为',/一阶妖元丹（炼丹） → \d+ 修为/.test(r.after),r.after);
 ck('妖元丹来处是炼丹配方',/← 炼丹：一阶妖丹 ×2/.test(r.yySrc),r.yySrc);
 ck('完整脉络图打开',r.gOpen);ck('第二世不送',r.life2===0,r.life2);
 ck('老存档已过时机记为已发',r.mig.yy1&&r.mig.hufa&&r.mig.lf3&&r.mig.fu&&!r.mig.yy2&&!r.mig.kui,r.mig);
 ck('无报错',!errs.length,errs);
 await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
