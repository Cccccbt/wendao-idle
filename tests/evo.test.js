/* 回归：v0.118.0 灵兽进化不选形态、只耗兽丹；老存档形态的特技与攻击不丢不翻倍；五阶样子各不相同，卡片与场景一致
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/evo.test.js（SHOT=目录 时顺便截图） */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([['1600',{viewport:{width:1600,height:1000},deviceScaleFactor:2}],['390',devices['iPhone 13']]].map(async([nm,o])=>{
 const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.setDefaultTimeout(8000);pg.on('pageerror',e=>errs.push(e.message));
 const shot=n=>SHOT?pg.screenshot({path:`${SHOT}/${n}-${nm}.png`}):null;
 await pg.goto(URL);await pg.waitForTimeout(1000);
 /* 0.117 的老档：每种形态一只，算出旧规则下的攻击与特技，再读档比对 */
 const want=await pg.evaluate(()=>{S.root=['金','火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[79]);S.dong.g=4;DONG.forEach(f=>S.dong.b[f.id]=5);recalc();
  const BR=['雷','冰','火','血','灵','雷劫',null],KW={雷:{thunder:1},冰:{freeze:.25},火:{burn:1},血:{steal:.08},灵:{},雷劫:{thunder:1,stun:.2}},w={};S.meta.codex.forms={};
  ['snake','wolf','jiao','fox','skel','huoling','bingpo'].forEach((sp,i)=>{const b=addBeast(sp);b.tier=i%5;b.lv=bLvCap(b);b.hp=1;const f=BR[i];w[b.u]={n:MONM[sp].n,a:bAtk(b)*(f==='雷劫'?1.3:1),h:bMaxHp(b),k:{...(BSK[sp].kw||{}),...(KW[f]||{})},t:b.tier};b.br=f;if(f)S.meta.codex.forms[sp+':'+f]=1});
  ['雷','冰','火','灵','雷劫','血'].forEach(f=>S.meta.codex.forms['snake:'+f]=1);
  S.sv='0.117.0';const t=JSON.stringify(S);NOSAVE=true;localStorage.setItem(KEY,t);return w});
 for(const again of ['','再读一次']){await pg.reload();await pg.waitForTimeout(1000);
  const g=await pg.evaluate(()=>({f:LOADFAIL&&LOADFAIL.why,sn:[0,1,2,3,4].every(i=>S.meta.codex.forms[i?'snake:'+i:'snake']),junk:Object.keys(S.meta.codex.forms).filter(k=>/[^\w:]/.test(k)),pct:formN(),max:TAMEM().length*5,b:Object.fromEntries(S.beasts.map(b=>[b.u,{n:bName(b),a:bAtk(b),h:bMaxHp(b),k:bKw(b),t:b.tier,br:'br' in b}]))}));
  const diff=Object.keys(want).filter(u=>{const a=want[u],b=g.b[u];return !b||b.br||a.n!==b.n||Math.abs(a.a-b.a)>1e-6*a.a||a.h!==b.h||a.t!==b.t||JSON.stringify(Object.entries(a.k).sort())!==JSON.stringify(Object.entries(b.k).sort())});
  ck(`${nm} 老档攻血特技不变${again}`,!g.f&&!diff.length,[g.f,diff.map(u=>[want[u],g.b[u]])]);ck(`${nm} 见闻录形态折成阶位${again}`,g.sn&&!g.junk.length&&g.pct<=g.max,g);await pg.evaluate(()=>{NOSAVE=false;save();NOSAVE=true})}
 /* 进化：只扣兽丹、逐阶到神兽、样子每阶不同 */
 const r=await pg.evaluate(()=>{$('#modal').hidden=true;S.beasts=[];const b=addBeast('snake'),out=[];S.bank.shoudan=0;S.bank.leiji=9;b.lv=10;evolve(b.u);out.push(b.tier);S.bank.shoudan=100;b.lv=9;evolve(b.u);out.push(b.tier);const im=[bstBody('snake',0)];for(let i=0;i<5;i++){b.lv=bLvCap(b);evolve(b.u);im.push(bstBody('snake',b.tier))}return {out,t:b.tier,left:S.bank.shoudan,lj:S.bank.leiji,kw:bKw(b),base:MONM.snake.kw,im:new Set(im).size,same:MON.filter(m=>new Set([0,1,2,3,4].map(t=>bstBody(m.id,t))).size<5).map(m=>m.id),nan:MON.filter(m=>[0,1,2,3,4].some(t=>/NaN|undefined/.test(bstBody(m.id,t)))).map(m=>m.id)}});
 ck(nm+' 不满级或缺兽丹不进化',r.out.join()==='0,0',r);ck(nm+' 逐阶到神兽共耗 20 兽丹',r.t===4&&r.left===80&&r.lj===9&&JSON.stringify(r.kw)===JSON.stringify(r.base||{}),r);ck(nm+' 五阶样子都不同',r.im===5&&!r.same.length&&!r.nan.length,r);
 const sp=await pg.evaluate(()=>{const ids=[...new Set([...MAPS.flatMap(m=>m.mons).filter(i=>TAMEM().some(m=>m.id===i)),...DGS.map(d=>d.beast).filter(Boolean),...Object.values(PETSK)])],bad=[],seen={};for(const id of ids){if(bevOf(id)===BEVA.rival)bad.push(id+' 没有专属样子');for(let t=1;t<5;t++){const h=bstBody(id,t);if(seen[h])bad.push(id+t+' 与 '+seen[h]+' 相同');seen[h]=id+t;const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.innerHTML=h;if([...d.querySelectorAll('path')].some(p=>!/^M[-\d. ,MLHVCSQTAZmlhvcsqtaz]+$/.test(p.getAttribute('d')||'')))bad.push(id+t+' 路径有误')}}return {n:ids.length,bad}});
 ck(nm+' 能收服的每种都有专属五阶',sp.n>=17&&!sp.bad.length,sp);
 /* 界面：卡片、招式配置、场景用同一套样子 */
 await pg.evaluate(()=>{S.beasts=[];S.bank.shoudan=100;['snake','wolf','jiao','fox','skel','huoling','bingpo','leiying'].forEach((sp,i)=>{const b=addBeast(sp);b.tier=i%5;b.lv=i===5||i===1?bLvCap(b):bLvCap(b)-3;b.byp=20*i;b.hp=bMaxHp(b)});S.beasts[4].role='fight';S.beasts[3].role='fight';S.view='yushou';force=dirty=true});await pg.waitForTimeout(600);
 const c=await pg.evaluate(()=>({n:document.querySelectorAll('.bst').length,ok:S.beasts.every((b,i)=>{const t=document.createElement('div');t.innerHTML=bSprite(b.sp,b.tier);return document.querySelectorAll('.bst .bsh .spr')[i].innerHTML===t.innerHTML}),btn:document.querySelectorAll('[data-bevo]').length,mat:/雷击木|寒晶/.test([...document.querySelectorAll('#view .bse')].map(e=>e.innerText+e.innerHTML).join()),over:document.documentElement.scrollWidth>innerWidth}));
 ck(nm+' 灵兽卡用阶位样子',c.n===8&&c.ok&&c.btn===7&&!c.mat&&!c.over,c);
 await pg.evaluate(m=>{document.querySelector('.bsg').scrollIntoView();scrollBy(0,m?-165:-20)},nm==='390');await pg.waitForTimeout(500);await shot('灵兽阶位');
 const tip=await pg.evaluate(()=>{const s=tipOf('bst:'+S.beasts[1].u);return [(s.match(/<svg viewBox="0 0 64 64"/g)||[]).length,/NaN|undefined/.test(s)]});ck(nm+' 五阶一览',tip[0]===5&&!tip[1],tip);
 if(nm==='1600'){await pg.locator('.bst .spr').nth(1).hover();await pg.waitForTimeout(300);await shot('五阶一览')}
 await pg.evaluate(()=>{const b=S.beasts[1];b.lv=bLvCap(b);force=dirty=true});await pg.waitForTimeout(200);await pg.locator('.bst').nth(1).locator('[data-bevo]').click();await pg.waitForTimeout(400);
 ck(nm+' 点按钮进化后头像换新',await pg.evaluate(()=>{const b=S.beasts[1],t=document.createElement('div');t.innerHTML=bSprite(b.sp,2);return b.tier===2&&document.querySelectorAll('.bst .bsh .spr')[1].innerHTML===t.innerHTML}));
 await pg.evaluate(()=>{scrollTo(0,0);S.view='combat';S.cmap=0;S.hp=maxHp();fight('shanxiao');force=dirty=true});await pg.waitForTimeout(1200);
 const sc=await pg.evaluate(()=>{const a=$('#pb').innerHTML,b=S.beasts[4];const t=document.createElementNS('http://www.w3.org/2000/svg','g');t.innerHTML=bScene(b);return a.includes(t.innerHTML)});ck(nm+' 斩妖场景用阶位样子',sc);await shot('斩妖场景');
 /* 渡劫陪伴：满级免兽丹升一阶，未满级长 5 级，神兽不变 */
 const tr=await pg.evaluate(()=>{const run=(tier,lv)=>{S.act={type:'none'};S.beasts=[];S.bank.shoudan=7;const b=addBeast('snake');b.tier=tier;b.lv=lv;b.role='fight';S.bt=2;const T=tribNew(false,0);TRB=T;T.ok=true;T.done=true;T.tot={hp:0,j:0,p:1,g:0,z:0,m:0,f:0};tribEnd();const h=T.okHtml;TRB=null;return [b.tier,b.lv,S.bank.shoudan,/陪你扛过天劫/.test(h)]};return [run(2,30),run(2,12),run(1,20),run(4,50)]});
 ck(nm+' 陪渡天劫',JSON.stringify(tr)===JSON.stringify([[3,30,7,true],[2,17,7,true],[1,20,7,false],[4,50,7,false]]),tr);
 ck(nm+' 无报错',!errs.length,errs)}));
await br.close();console.log(bad?`${bad} 项没过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
