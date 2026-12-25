/* 回归：v0.116.3 浏览器试玩修补——目标弹窗、首领计数、引导第 11 步、炼器图标、渡劫按钮、圆满消息、铭刻确认、见闻录妖兽数
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/playfix.test.js（SHOT=目录 时顺便截图） */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([['1600',{viewport:{width:1600,height:900},deviceScaleFactor:2}],['390',devices['iPhone 13']]].map(async([nm,o])=>{
 const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.setDefaultTimeout(8000);pg.on('pageerror',e=>errs.push(e.message));
 const go=async v=>{await pg.evaluate(v=>{$('#modal').hidden=true;S.view=v;scrollTo(0,0);force=dirty=true},v);await pg.waitForTimeout(500)},shot=n=>SHOT?pg.screenshot({path:`${SHOT}/${n}-${nm}.png`}):null;
 await pg.goto(URL);await pg.waitForTimeout(500);
 await pg.evaluate(()=>{S.root=['金'];S.tested=3;recalc();force=dirty=true});await pg.waitForTimeout(300);

 /* 引导：捡来的妖宝不算「打一把青锋剑」，自己打的才算 */
 const st=await pg.evaluate(()=>{const g=GUIDE.find(x=>x[1]==='打一把青锋剑'),a=gDone(g);dropYb(Object.keys(GEAR).find(k=>GEAR[k].yb),MON[0]);const b=gDone(g);const f=ACT.forge.find(x=>x.gear);S.st.acts[f.id]=1;return [a,b,gDone(g)]});
 ck(nm+' 引导要亲手打法宝',!st[0]&&!st[1]&&st[2],st);

 await pg.evaluate(()=>{S.meta.hg={i:99,off:true,done:true}});
 /* 目标弹窗：只露出选中的那一行 */
 await go('cult');await pg.evaluate(()=>goalModal('a1'));const rows=()=>pg.locator('#mbody .lgs:visible,#mbody .fgn:visible').count();
 const r0=await rows();await shot('设目标');await pg.locator('[data-agt=n]').click();const r1=await rows();await pg.locator('[data-agt=none]').click();const r2=await rows();ck(nm+' 目标弹窗行数（默认练到某级，不限时没有输入）',r0===1&&r1===1&&r2===0,[r0,r1,r2]);

 /* 首领计数：斩过首领后从本轮重新数 */
 await pg.evaluate(()=>{const mp=MAPS[0];mp.mons.forEach(id=>S.kills[id]=40);bossC(mp);S.bossC[mpK(mp)]=6});await go('combat');
 const bn=await pg.locator('#view .bn').first().textContent();ck(nm+' 首领计数',bn.includes('6/'),bn);

 /* 炼器卡片各用各的图 */
 await pg.evaluate(()=>{S.xp.forge=XPT[20]});await go('forge');const ic=await pg.evaluate(()=>[...document.querySelectorAll('#view .card .big .sic')].map(e=>e.innerHTML));
 ck(nm+' 炼器图标',ic.length>5&&new Set(ic).size>5,[ic.length,new Set(ic).size]);await shot('炼器');

 /* 修为圆满：按钮在动作卡片之前，消息只记一次，刷新不再记 */
 await pg.evaluate(()=>{S.xp.cult=cultCap()-1;gainXp('cult',50);gainXp('cult',50)});await go('cult');
 const up=await pg.evaluate(()=>{const b=document.querySelector('#view [data-bt=pre]'),c=document.querySelector('#view .cardw');return !!b&&b.getBoundingClientRect().top<c.getBoundingClientRect().top});ck(nm+' 渡劫按钮在最前',up);await shot('修为圆满');
 await pg.evaluate(()=>save());await pg.reload();await pg.waitForTimeout(700);
 const lg=await pg.evaluate(()=>{gainXp('cult',50);return S.logs.filter(l=>JSON.stringify(l).includes('大圆满，可在')).length});ck(nm+' 圆满消息只记一次',lg===1,lg);

 /* 铭刻：先确认，取消不扣 */
 const mk=await pg.evaluate(()=>{const b=Object.keys(GEAR).find(k=>GEAR[k].slot==='head'&&mkBlank(k)),g={u:S.uid++,b,q:0,af:[]};S.gear.push(g);const p=mkPaths(g).find(knowPath);if(!p)return 'nopath';const c=mkCost(g);S.bank[c.k]=c.n;S.gold=c.gold;mkAsk(g.u,p);window._g=g;return [S.gold===c.gold,!g.mk]});
 await pg.locator('[data-x=mno]').click();const m1=await pg.evaluate(()=>!_g.mk&&S.gold>0);await pg.evaluate(()=>mkAsk(_g.u,mkPaths(_g).find(knowPath)));await pg.locator('[data-x=mok]').click();
 const m2=await pg.evaluate(()=>!!_g.mk);ck(nm+' 铭刻先确认',mk[0]&&mk[1]&&m1&&m2,[mk,m1,m2]);

 /* 进行中的字不被脉络小图盖住；青岚宗亲和标签不出卡片 */
 await pg.evaluate(()=>{S.xp.cult=0;start('x1');S.goal={id:'x1',type:'none',done:1280}});await go('cult');
 const run=await pg.evaluate(()=>{const w=document.querySelector('#view .card.on').closest('.cardw'),c=w.querySelector('.cta'),r=document.createRange();r.selectNodeContents(c);const pr=parseFloat(getComputedStyle(c).paddingRight);return [c.textContent,c.getBoundingClientRect().right-pr<=w.querySelector('.maib').getBoundingClientRect().left+1&&c.scrollWidth<=c.clientWidth]});ck(nm+' 进行中文字不被盖住',run[1]&&run[0].includes('1,280'),run);await shot('进行中');
 await pg.evaluate(()=>{S.bt=1;S.sect.id=null;recalc()});await go('sect');
 const sc=await pg.evaluate(()=>{const z=[...document.querySelectorAll('.sectc .zchip.zwp')];return [z.length,z.every(e=>e.getBoundingClientRect().right<=e.closest('.fig').getBoundingClientRect().right-4)]});ck(nm+' 宗门亲和标签在卡片内',sc[0]>0&&sc[1],sc);
 await pg.locator('.sectc').first().evaluate(e=>e.scrollIntoView({block:'center'}));await pg.waitForTimeout(300);await shot('宗门亲和');

 const cm=await pg.evaluate(()=>{const r=()=>colRows().find(x=>x[0]==='mon');const a=r()[2];Object.keys(MONM).forEach(id=>S.meta.codex.mons[id]=1);return [a,r()[2],r()[3]]});ck(nm+' 见闻录妖兽数不超总数',cm[1]===cm[2],cm);
 ck(nm+' 无报错、无横向溢出',!errs.length&&await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),errs)}));
await br.close();console.log(bad?`${bad} 项没过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
