/* 回归：v0.129.9 除人王外所有法宝都能改铭：只换铭刻的路，自带那一路免费切回，花费一次，共鸣按当前的路数
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/mkall.test.js   截图：SHOT=目录 */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
const setup=()=>{NOSAVE=true;$('#modal').hidden=true;S.root=[...ELS];S.gu=[...MENS];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;for(const k in SK)S.xp[k]=XPT[50];S.gold=1e9;for(const p of P9){const x=SPL.find(s=>!s.gone&&(s.k==='wu'?s.men===p:s.el===p));if(x&&!S.spl.includes(x.id))S.spl.push(x.id)}for(const r of MKMAT)for(const k of r)S.bank[k]=9999;S.gear=[];S.eq={};recalc();S.view='gear';force=true;render(true)};
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
for(const [nm,o] of [['1600',{viewport:{width:1600,height:1000},deviceScaleFactor:SHOT?2:1}],['390',devices['iPhone 13']]]){const c=await br.newContext({...o,defaultBrowserType:undefined}),pg=await c.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);await pg.evaluate(setup);
 if(nm==='1600'){const r=await pg.evaluate(()=>{const bad=[];let n=0;for(const b in GEAR){const G=GEAR[b],g={u:S.uid++,b,q:1,af:[]};if(!wlMkSlot(G.slot))continue;fmShape(g);S.gear=[g];S.eq={[G.slot]:g.u};recalc();if(G.rw===2){if(mkAble(g)||!/data-rwf/.test(mkSel(g)))bad.push([b,'人王']);continue}
   n++;const own=mkOwn(g),p=mkPaths(g).find(x=>x!==own),snap=()=>JSON.stringify([gName(g),gStat(g),wtOf(g),fxText(G.fx||G.yb||{}),gArtIc(g.b,wtOf(g))]),a=snap(),g0=S.gold,cst=mkCost(g);
   if(!/data-mk=/.test(mkSel(g)))bad.push([b,'没有下拉']);mkDo(g.u,p);if(gMk(g)!==p||S.gold!==g0-cst.gold||MKC[p]!==1||(own&&MKC[own]))bad.push([b,p,own,gMk(g),MKC]);if(snap()!==a)bad.push([b,'别的变了']);
   const g1=S.gold;mkDo(g.u,null);if(gMk(g)!==own||S.gold!==g1)bad.push([b,'回自带',own,gMk(g)]);mkDo(g.u,p);if(gMk(g)!==p||S.gold!==g1)bad.push([b,'切回要钱']);if(own){mkDo(g.u,own);if(gMk(g)!==own||g.mk||S.gold!==g1)bad.push([b,'选自带'])}}return {n,bad:bad.slice(0,5)}});
  ck(`${r.n} 件都能改铭，只换路、只花一次、自带免费切回`,r.n>150&&!r.bad.length,r);
  const w=await pg.evaluate(()=>[Object.values(MKSL).every(Array.isArray),mkPaths({b:'qingfeng'}).length,mkPaths({b:'sw_tj'}).length]);ck('兵器九路都能铭，镇派兵器也行',w[0]&&w[1]===9&&w[2]===9,w);
  const f=await pg.evaluate(()=>{S.gear=[];S.eq={};SLOTS.forEach(sl=>{const b=Object.keys(ADVMK).find(k=>GEAR[k]&&GEAR[k].slot===sl)||'yb_longjiao',g={u:S.uid++,b,q:1,af:[],fm:sl==='weapon'?'火':undefined};S.gear.push(g);S.eq[sl]=g.u;if(mkPaths(g).includes('火'))mkDo(g.u,'火')});recalc();return MKC.火});ck('整套改成一路，共鸣件数跟着算',f>=5,f);
  const l=await pg.evaluate(()=>{const g=S.gear[1],a=gMk(g);S.act={sk:'combat',id:'yanlong'};C.mon=MONM.yanlong;mkDo(g.u,mkPaths(g).find(x=>x!==a));const r=gMk(g)===a;S.act=null;C.mon=null;return r});ck('首领战中不能改',l,l)}
 /* 真点一遍下拉与确认 */
 await pg.evaluate(()=>{S.eq={};S.gear=[{u:9001,b:'yb_huoxin',q:1,af:[]},{u:9002,b:'yb_huqiu',q:1,af:[]}];recalc();force=true;render(true)});await pg.waitForTimeout(300);
 await pg.evaluate(()=>{const s=document.querySelector('select[data-mk="9001"]');(s.nextSibling&&s.nextSibling.classList.contains('sel')?s.nextSibling:s).scrollIntoView({block:'center'})});await pg.locator('select[data-mk="9001"] + button.sel').click();await pg.waitForTimeout(300);if(SHOT)await pg.screenshot({path:`${SHOT}/改铭-${nm}.png`});
 const pk=await pg.evaluate(()=>document.querySelector('.pick').innerText);ck(nm+' 下拉列出自带和可改的路',/铭刻 · 火（自带）/.test(pk)&&/切回不花钱/.test(pk)&&/铭刻 · 水/.test(pk)&&/首次铭刻/.test(pk),pk);
 await pg.evaluate(()=>{closePicker();mkAsk(9001,'水')});await pg.locator('[data-x=mok]').click();await pg.waitForTimeout(200);ck(nm+' 确认后改成水',await pg.evaluate(()=>gMk(gearOf(9001))==='水'&&/铭水/.test($('#view').innerText)),0);
 const tp=await pg.evaluate(()=>[TIPS.st('g:9001'),TIPS.st('g:9002')].map(h=>{const d=document.createElement('div');d.innerHTML=h;return d.innerText||d.textContent}));ck(nm+' 悬停分开写自带和现铭',/自带\s*火，随时切回/.test(tp[0])&&/现铭\s*水 · /.test(tp[0])&&/自带\s*腿 · /.test(tp[1])&&!/现铭/.test(tp[1]),tp);
 if(SHOT&&nm==='1600'){await pg.mouse.move(800,3);await pg.locator('#view .gi [data-tipk="st:g:9001"]').hover();await pg.waitForTimeout(400);await pg.screenshot({path:`${SHOT}/改铭后悬停.png`})}
 ck(nm+' 不溢出、无报错',!errs.length&&await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),errs);await c.close()}
await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
