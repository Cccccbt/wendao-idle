/* 回归：用途脉络与先尝后造（v0.110.0，规格 22）＋ 效率显示与脉络小图、同类合并、延寿丹（v0.111.0，规格 23）
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/mai.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
 const pg=await br.newPage({viewport:{width:1600,height:1000}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(URL);await pg.waitForTimeout(1000);
 const r=await pg.evaluate(()=>{NOSAVE=true;const T=h=>{const d=document.createElement('div');d.innerHTML=h;const g=q=>[...d.querySelectorAll(q)].map(e=>e.textContent).join(' | '),RS='[data-mk]:not([data-mk^="-"]):not([data-mk^="0:"])';return {L:g('[data-mk^="-"]'),C:g('[data-mk^="0:"]'),R:g(RS),unk:d.querySelectorAll(RS.split(',').map(x=>x+' .mc.unk').join(',')).length,ic:d.querySelectorAll('.mc svg,.mc img,.mc i.ic,.mc .ic').length,n:d.querySelectorAll('.mc').length}};const o={};
  o.built=MAI.ok;o.ms=MAI.ms;o.allItems=Object.keys(ITEMS).every(i=>MAI.n['i:'+i]);o.allActs=Object.keys(ALLACT).every(i=>MAI.n['a:'+i]);
  add('yd1',3);o.before=T(maiTip('i:yd1'));
  const m=MONM.huwang;smpKill(m,true);o.yy1=S.bank.yy1||0;smpKill(m,true);o.yy1b=S.bank.yy1||0;
  o.after=T(maiTip('i:yd1'));o.yySrc=T(maiTip('i:yy1'));
  maiOpen('i:yy1');o.gOpen=!!document.querySelector('#maio [data-maic="i:yy1"].ctr');maiClose();
  /* 效率：材料刚好够 7 次时显示 7 */
  const a=ALLACT.a2;for(const k in a.in)S.bank[k]=a.in[k]*7;S.xp.alch=Math.max(S.xp.alch||0,XPT[a.lv]);const E=effA(a);o.left=E.left;o.effOk=E.d>0&&E.nH>0&&E.xpH>0;
  o.effTip=/效率/.test(TIPS.act('a2'))&&/可做 7 次/.test(TIPS.act('a2')+document.body.innerHTML)||/可做/.test(TIPS.act('a2'));
  /* 延寿丹：炼丹 35 级丹方，有来处 */
  o.ys=ALLACT.ays&&ALLACT.ays.lv===35&&ALLACT.ays.out.yanshou===1&&(MAI.i['i:yanshou']||[]).some(e=>e.t==='a:ays');o.orph=maiOrphans().noSrc.length;
  /* 完整脉络图同类合并 */
  for(const k in SK)S.xp[k]=XPT[59];S.bt=2;add('yd2',1);maiOpen('i:yd2');o.grp=[...document.querySelectorAll('#maio .mgrp b')].map(b=>b.textContent);const gb=document.querySelector('#maio .mgrp');if(gb){gb.click();o.grpOpen=document.querySelectorAll('#maio .mgrp').length<o.grp.length}maiClose();
  const M=S.meta;M.lives=2;M.smp={};smpKill(MONM.gujiang,true);o.life2=S.bank.yy2||0;
  const old={meta:{lives:1,codex:{mons:{}}},kills:{huwang:1},bt:2,xp:{}};smpMigrate(old);o.mig=old.meta.smp;return o});
 ck('建图',r.built&&r.ms<50,r.ms);ck('全部物品和动作都在图里',r.allItems&&r.allActs);
 ck('样品前：去处有炼化一阶妖丹和修为，妖元丹显示成问号',/炼化一阶妖丹/.test(r.before.R)&&/\d+ 修为/.test(r.before.R)&&r.before.unk>0,r.before);
 ck('小图每个标签带图标',r.before.ic>=r.before.n&&r.before.n>0,r.before);
 ck('样品发 4 颗且只发一次',r.yy1===4&&r.yy1b===4,[r.yy1,r.yy1b]);
 ck('样品后：妖元丹显形带修为',/一阶妖元丹/.test(r.after.R)&&/\d+ 修为/.test(r.after.R),r.after);
 ck('妖元丹来处是炼丹',/炼丹/.test(r.yySrc.L)&&/一阶妖元丹/.test(r.yySrc.C),r.yySrc);
 ck('效率：材料刚好 7 次显示 7',r.left===7,r.left);ck('效率数值有效',r.effOk);ck('动作悬停有效率表',r.effTip);
 ck('延寿丹是炼丹 35 级丹方，脉络自检无孤立',r.ys&&r.orph===0,[r.ys,r.orph]);
 ck('完整脉络图同类合并且可展开',r.grp.some(t=>/炼丹：\d+ 种丹方/.test(t))&&r.grpOpen,r.grp);
 ck('完整脉络图打开',r.gOpen);ck('第二世不送',r.life2===0,r.life2);
 ck('老存档已过时机记为已发',r.mig.yy1&&r.mig.hufa&&r.mig.lf3&&r.mig.fu&&!r.mig.yy2&&!r.mig.kui,r.mig);
 /* 卡片上的脉络小图：长按只出说明，松手不开图；长按卡片别处照旧设目标 */
 const hold=async sel=>{await pg.evaluate(()=>{closeModalIf();maiClose();document.getElementById('tip').hidden=true;S.view='alch';render()});await pg.waitForTimeout(500);
  return pg.evaluate(async sel=>{const el=document.querySelector(sel);el.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,400));const q=el.getBoundingClientRect(),t=new Touch({identifier:1,target:el,clientX:q.x+9,clientY:q.y+9});
   el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[t]}));await new Promise(r=>setTimeout(r,700));const tip=!document.getElementById('tip').hidden;el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,changedTouches:[t]}));el.click();
   const m=document.getElementById('maio');return {tip,modal:!document.getElementById('modal').hidden,map:!!m&&!m.hidden}},sel)};
 const h1=await hold('.cardw .maib'),h2=await hold('.cardw[data-aid] .card');
 ck('长按小图只出说明',h1.tip&&!h1.modal&&!h1.map,h1);ck('长按卡片照旧设目标',h2.modal,h2);
 ck('每个动作的小图都有来处或去处',await pg.evaluate(()=>{S.bt=4;return Object.keys(ALLACT).every(k=>(maiGlyph(k).match(/<circle/g)||[]).length>1)}));
 ck('无报错',!errs.length,errs);
 await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
