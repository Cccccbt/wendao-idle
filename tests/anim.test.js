/* 回归：v0.121.0 战斗伙伴动画：真打时每种灵兽和战傀都会动、都有自己的招式画面，挨打、闪避、重伤有反应；放完不留残渣，切页不报错，减少动效时静止
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/anim.test.js */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([['1600',{viewport:{width:1600,height:1000}}],['390',devices['iPhone 13']]].map(async([nm,o])=>{
 const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(URL);await pg.waitForTimeout(1000);
 const miss=await pg.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S.root=['金'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[79]);S.dong.g=4;DONG.forEach(f=>S.dong.b[f.id]=5);recalc();bsCheck();
  return Object.keys(BSK).filter(k=>!PMO[k]||!PSKFX[k])});ck(nm+' 每种灵兽都有动作和招式画面',!miss.length,miss);
 const go=(sps,w)=>pg.evaluate(([sps,w])=>{S.act={type:'none'};S.beasts=[];S.pups=[];S.hp=maxHp();sps.forEach(s=>{const b=addBeast(s);b.tier=2;b.lv=5;b.role='fight';b.hp=bMaxHp(b)});for(let i=0;i<w;i++)S.pups.push({u:S.uid++,kind:'war',tier:2,dur:100,fight:true,corpse:i===1});S.view='combat';S.cmap=4;fight('tianmo');force=dirty=true;
  window.__mv={};if(!window.__sp){window.__sp=1;const f=()=>{for(const u in PPOS){const e=document.getElementById('pa'+u);if(!e)continue;const m=/translate\(([-\d.]+)/.exec(e.getAttribute('transform')||'');const p=PPOS[u];__mv[p.sp]=Math.max(__mv[p.sp]||0,Math.abs(m?+m[1]:0),1-(+e.getAttribute('opacity')))}requestAnimationFrame(f)};f()}},[sps,w]);
 /* 真打：每批四只，跑过一轮出手 */
 const mv={};for(const batch of [['shanxiao','fox','wolf','snake'],['skel','jiao','huoling','shixie'],['leiying','bingpo','yinhun','haishou'],['tianmo','xingshou','jinwu']]){await go(batch,3);await pg.waitForTimeout(5200);Object.assign(mv,await pg.evaluate(()=>__mv))}
 ck(nm+' 真打时 15 种灵兽和战傀都动了',Object.keys(mv).length===16&&Object.entries(mv).every(([k,v])=>v>(k==='tianmo'?.5:6)),mv);
 /* 各种窗口宽度下伙伴和妖兽都完整露出来 */
 if(nm==='1600'){await go(['leiying','fox'],1);const cut=[];for(const w of [800,1000,1280,1440,1920]){await pg.setViewportSize({width:w,height:900});await pg.waitForTimeout(700);const r=await pg.evaluate(()=>{const s=$('#stage').getBoundingClientRect();return [...Object.values(PPOS).map(p=>stPos($('#stage'),p.x-p.w*.62,0)[0]),s.width-stPos($('#stage'),495,0)[0]].map(Math.round)});if(r.some(x=>x<0))cut.push([w,r])}ck('各宽度都不裁伙伴和妖兽',!cut.length,cut);await pg.setViewportSize({width:1600,height:1000});await pg.waitForTimeout(600)}
 /* 挨打、闪避、重伤 */
 const h=await pg.evaluate(async()=>{const b=S.beasts[0],w=ms=>new Promise(r=>setTimeout(r,ms));window.combat=()=>{};await w(1200);document.querySelectorAll('#stage .dmg').forEach(e=>e.remove());const out=[];
  for(const x of [{v:88},{miss:1},{v:9,down:true}]){FX.push({k:'bhurt',u:b.u,...x});await w(260);out.push([...document.querySelectorAll('#stage .dmg')].map(e=>e.textContent).join());await w(1100)}return out});
 ck(nm+' 挨打闪避重伤都有显示',h[0].includes('-88')&&h[1].includes('闪避')&&h[2].includes('重伤'),h);
 await pg.waitForTimeout(1500);const left=await pg.evaluate(()=>document.querySelectorAll('#fx > *').length);ck(nm+' 放完不留残渣',left===0,left);
 /* 出手到一半切页 */
 await pg.evaluate(()=>{S.beasts.forEach(b=>FX.push({k:'beast',u:b.u,sp:b.sp,tier:b.tier,v:1,trig:true,lv:5}))});await pg.waitForTimeout(120);await pg.evaluate(()=>{S.view='cult';force=dirty=true});await pg.waitForTimeout(900);
 /* 减少动效 */
 await go(['wolf','leiying'],1);const st=await pg.evaluate(async()=>{S.meta.rm=true;await new Promise(r=>setTimeout(r,300));const g=()=>Object.keys(PPOS).map(u=>document.getElementById('pa'+u).getAttribute('transform')).join('|');const a=g();S.beasts.forEach(b=>FX.push({k:'beast',u:b.u,sp:b.sp,tier:2,v:1}));await new Promise(r=>setTimeout(r,350));const z=g();S.meta.rm=false;return [a===z,a]});ck(nm+' 减少动效时静止',st[0],st);
 ck(nm+' 无报错',!errs.length,errs)}));
await br.close();console.log(bad?`${bad} 项没过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
