/* 回归：v0.122.0 法术、武技、基础战法每一招都有自己的图标和出手画面；逐招放一遍不报错、不留残渣；真打时用得上；招式卡、招式配置、战斗里图标一致；减少动效时静止
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/moves.test.js */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const SET=()=>{NOSAVE=true;$('#modal').hidden=true;S.root=[...ELS];S.gu=[...MENS];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[79]);SPL.forEach(x=>{if(!S.spl.includes(x.id))S.spl.push(x.id)});recalc();S.hp=maxHp();S.mp=maxMp()};
await Promise.all([['1600',{viewport:{width:1600,height:1000}}],['390',devices['iPhone 13']]].map(async([nm,o])=>{
 const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(URL);await pg.waitForTimeout(1000);await pg.evaluate(SET);
 const r=await pg.evaluate(()=>{const all=[...SPL,...Object.values(BSM)],ic={},dup=[],nv=[];for(const x of all){if(!MVI[x.id]||!MVA[x.id]){nv.push(x.id);continue}const h=MVI[x.id]('a','b','w','d'),k=MVA[x.id].pre+''+MVA[x.id].on;for(const q of [h,k]){if(ic[q])dup.push([ic[q],x.id]);ic[q]=x.id}if(!HMO[MVA[x.id].h])nv.push(x.id+':动作')}
  const stale=[...Object.keys(MVI),...Object.keys(MVA)].filter(k=>!SPLM[k]&&!BSM[k]&&!k===LIANMV.id),undef=all.filter(x=>/undefined|NaN/.test(moveIcon(x))).map(x=>x.id);return {n:all.length,nv,dup,stale,undef}});
 ck(`${nm} ${r.n} 招都有图标、动作、画面`,!r.nv.length&&!r.stale.length&&!r.undef.length,r);ck(nm+' 图标和画面没有两招相同',!r.dup.length,r.dup);
 /* 真打一场，再逐招放 */
 const go=await pg.evaluate(()=>{S.view='combat';S.cmap=4;fight('tianmo');force=dirty=true;return !!S.act}).catch(e=>e.message);
 await pg.waitForTimeout(1200);
 const res=await pg.evaluate(async()=>{const out=[],W=ms=>new Promise(r=>setTimeout(r,ms)),ids=[...Object.keys(SPLM),...Object.keys(BSM)];if(stScene!=='combat')return ['没进战斗画面 '+stScene];
  window.tick=()=>{};FX.length=0;const fx=document.getElementById('fx');const base=()=>fx.querySelectorAll('*').length;await W(1500);const b0=base();
  for(let i=0;i<ids.length;i+=8){const L=ids.slice(i,i+8);let mx=0;for(const id of L){const b=base();HM.at=-1e9;const t=playMove(id);if(base()<=b&&!t&&t!==0)out.push(id);await W(t+60);if(base()<=b0)out.push(id+' 没画面');if(/NaN|undefined/.test(fx.innerHTML))out.push(id+' NaN')}}
  await W(1800);if(base()>b0)out.push('残渣 '+(base()-b0));return out});
 ck(nm+' 逐招放完：都有画面、没有坏数、没有残渣',!res.length,res);ck(nm+' 无报错',!errs.length,errs);await pg.close()}));
/* 真打：配上招，战斗自己会放；图标各处一致 */
{const pg=await br.newPage({viewport:{width:1600,height:1000}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(1000);await pg.evaluate(SET);
 const r=await pg.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.spells=['huoqiu','bingzhui','bengquan','youshen'];const seen={};const o=playMove;let moved=0;S.view='combat';S.cmap=4;fight('tianmo');force=dirty=true;
  const L=[];FX.push=function(...a){a.forEach(e=>{if(e.k==='spell')seen[e.id]=(seen[e.id]||0)+1});return Array.prototype.push.apply(this,a)};
  for(let i=0;i<80;i++){await W(100);S.hp=maxHp();S.mp=maxMp();C.zy=99;const m=/translate\(([-\d.]+)/.exec((document.getElementById('ph')||document.body).getAttribute('transform')||'');if(m)moved=Math.max(moved,Math.abs(+m[1]-200))}
  const bar=[...document.querySelectorAll('.cdi:not(#cdib) .mvi')].map(e=>e.dataset.mv+e.innerHTML);const want=S.spells.map(id=>{const d=document.createElement('div');d.innerHTML=moveIcon(SPLM[id]);return id+d.firstChild.innerHTML});
  const d=document.createElement('div');d.innerHTML=spCardO('huoqiu').ic;return {seen:Object.keys(seen),moved,bar:bar.length&&bar.every((x,i)=>x===want[i]),n:bar.length,card:'huoqiu'+d.firstChild.innerHTML===want[0]}});
 ck('真打会放配上的招，人物有动作',['huoqiu','bingzhui','bengquan'].every(k=>r.seen.includes(k))&&r.moved>40,r);ck('战斗招式栏和招式卡图标一致',r.bar&&r.card,r);ck('真打无报错',!errs.length,errs);await pg.close()}
/* 减少动效 */
{const pg=await (await br.newContext({viewport:{width:1600,height:1000},reducedMotion:'reduce'})).newPage();await pg.goto(URL);await pg.waitForTimeout(900);await pg.evaluate(SET);
 const r=await pg.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.spells=['huoqiu','bengquan'];S.view='combat';S.cmap=4;fight('tianmo');force=dirty=true;await W(900);let n=0,mv=0;for(let i=0;i<30;i++){await W(100);S.hp=maxHp();n=Math.max(n,document.getElementById('fx').childElementCount);const m=/translate\(([-\d.]+)/.exec(document.getElementById('ph').getAttribute('transform'));mv=Math.max(mv,Math.abs(+m[1]-200))}return {n,mv}});
 ck('减少动效时没有画面、人物不冲',r.n===0&&r.mv===0,r)}
await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})();
