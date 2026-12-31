/* 回归：v0.156.1 法宝囊每件的操作格：上下各卡同一格左右对齐、等高、字不被截断；按钮仍能用
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/gearrow.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
const setup=bt=>{NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=bt;for(const k in SK)S.xp[k]=XPT[50];S.gold=1e9;for(const p of P9){const x=SPL.find(s=>!s.gone&&(s.k==='wu'?s.men===p:s.el===p));if(x&&!S.spl.includes(x.id))S.spl.push(x.id)}
 S.gear=[];S.eq={};let u=9001;for(const b in GEAR){if(!wlMkSlot(GEAR[b].slot))continue;const g={u:u++,b,q:u%4,af:[],jx:bt>1?[0,3,9,10][u%4]:0};fmShape(g);S.gear.push(g)}for(const k in ITEMS)S.bank[k]=12345;S.eq[GEAR[S.gear[0].b].slot]=9001;recalc();S.view='gear';force=true;render(true)};
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
for(const w of [1600,1100,390,340])for(const bt of [0,4]){const pg=await br.newPage({viewport:{width:w,height:1000}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(500);await pg.evaluate(setup,bt);await pg.waitForTimeout(300);
 const r=await pg.evaluate(()=>{const cut=[],xs={};let n=0;document.querySelectorAll('#view .glist').forEach((L,li)=>L.querySelectorAll('.gacts').forEach(A=>{n++;const a=A.getBoundingClientRect();
   [...A.children].forEach((c,i)=>{const r=c.getBoundingClientRect();(xs[li+':'+i]=xs[li+':'+i]||new Set()).add([r.left,r.top-a.top,r.width,r.height].map(Math.round).join());
    const box=c.matches('.gmkc')?c.querySelector('.sel'):c,q=box.getBoundingClientRect();box.querySelectorAll('b,small').forEach(t=>{const k=t.getBoundingClientRect();if(k.left<q.left-.5||k.right>q.right+.5||t.scrollWidth>t.clientWidth+1&&getComputedStyle(t).display!=='inline')cut.push(t.textContent)})})}));
  return {n,cut:[...new Set(cut)].slice(0,6),off:Object.entries(xs).filter(([,s])=>s.size>1).map(([k,s])=>[k,[...s].slice(0,3)]),wide:document.documentElement.scrollWidth>innerWidth}});
 ck(`${w} 宽、境界 ${bt}：${r.n} 件逐格对齐、不截断、不溢出`,r.n>100&&!r.cut.length&&!r.off.length&&!r.wide&&!errs.length,{...r,errs});
 if(w===1600&&bt===4){await pg.click('[data-eqg="9001"]');const a=await pg.evaluate(()=>!Object.values(S.eq).includes(9001));const t=await pg.evaluate(()=>{const g=S.gear.find(g=>g.q<3&&!Object.values(S.eq).includes(g.u));return [g.u,g.q]});await pg.click(`[data-gup="${t[0]}"]`);await pg.waitForTimeout(200);
  ck('卸下、升品点得动',a&&await pg.evaluate(([u,q])=>!$('#modal').hidden&&!!document.querySelector('.ups'),t),t);
  await pg.evaluate(()=>{$('#modal').hidden=true});const v=await pg.locator('.gmkc').first();await v.hover();await pg.waitForTimeout(600);ck('悬停铭刻写出全名',await pg.evaluate(()=>/铭刻 · |这一路/.test(document.querySelector('#tip').innerText)),await pg.evaluate(()=>document.querySelector('#tip').innerText))}
 await pg.close()}
await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
