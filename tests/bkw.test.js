/* 回归：v0.120.0 灵兽特技都真的生效、没有只写不用的；同攻击下各特技输出相近；悬停说明齐全
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/bkw.test.js（SHOT=目录 时顺便截图） */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([['1600',{viewport:{width:1600,height:1000},deviceScaleFactor:2}],['390',devices['iPhone 13']]].map(async([nm,o])=>{
 const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.setDefaultTimeout(8000);pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(URL);await pg.waitForTimeout(1000);
 await pg.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S.root=['金'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=3;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[70]);S.dong.g=4;DONG.forEach(f=>S.dong.b[f.id]=5);recalc()});
 if(nm==='1600'){
  /* 同一只木桩妖兽前进攻类各打约 130 分钟、防守类 260 分钟，攻击拉平到 1000：有特技对没特技，比输出与你挨的伤害。每 40 秒算换一只，前 20 秒气血满、后 20 秒剩三成（雪獒那一半时间你的气血不足五成；妖禽只在三成以下追猎，按真打的占比给它 12 秒） */
  const r=await pg.evaluate(()=>{HITR.h=[.8,.8];HITR.hp=0;/* 木桩每下打一样重，免得重击的运气盖过特技 */const m0={...MONM.shanxiao},ids=Object.keys(BSK),out={},DF=['shigui','chan','jiao','shixie','bingpo','yinhun','haishou','tianmo','xueao','bingjingdie'];bsCheck();
   const run=(sp,strip)=>{const N=DF.includes(sp)?160000:80000;S.beasts=[];const b=addBeast(sp);b.role='fight';b.tier=2;b.lv=20;b.old={atk:1,kw:{}};b.old.atk=1000/bAtk(b);const sv=BSK[sp];if(strip){BSK[sp]={n:'',kw:{}};MONM.__x=MONM[sp];b.sp='__x';MONM.__x={...MONM[sp],id:'__x'};b.old.atk*=1000/bAtk(b)}
    const M=Object.assign(MONM.shanxiao,{/* 木桩不用山魈自己的准头身法 */acc:undefined,eva:undefined,el:sp==='shanxiao'?'土':MONM[sp].el,hp:1e12,atk:312,spd:2.4});S.spells=[];S.fuD=null;S.act={type:'none'};fight('shanxiao');C.resp=0;let g=0;while(!C.mon&&g++<200)combat(.1);const G=gains;gains={};let dmg=0,tk=0,sh=0;C.sh=0;
    for(let i=0;i<N;i++){const c=i%400;C.mon=M;C.mhp=M.hp*(c<(sp==='yaoqin'?280:200)?1:.29);if(!c){C.weak=0;C.burn=0;C.poison=0;C.chill=0;C.ccImm=0;C.frN=0}S.mp=9999;S.hp=maxHp()*(sp==='xueao'&&c>=200?.45:.9);b.inj=0;b.hp=bMaxHp(b);const h=S.hp,m0=C.mhp,t0=C.dmgBy.ti||0;combat(.1);dmg+=m0-C.mhp-((C.dmgBy.ti||0)-t0);tk+=h-S.hp}
    gains=G;C.mon=null;BSK[sp]=sv;return [dmg/N*10,tk/N*10]};
   for(const sp of ids){const a=run(sp,0),b=run(sp,1);out[sp]=[+(a[0]/b[0]-1).toFixed(2),+(1-a[1]/b[1]).toFixed(2)]}Object.assign(MONM.shanxiao,m0);S.beasts=[];delete MONM.__x;return out});
  console.log('     [输出增加, 你少受伤]',JSON.stringify(r));
  const dps=['shanxiao','yaoqin','fox','wolf','snake','skel','huoling','leiying','xingshou','jinwu','huoweixie','chiyanque','shixingchong'],def=['shigui','chan','jiao','shixie','bingpo','yinhun','haishou','tianmo','xueao','bingjingdie'];
  ck('进攻类拉平：输出都在 +23%～+37%',dps.every(k=>r[k][0]>.23&&r[k][0]<.37),r);ck('防守类拉平：你少受伤都在 12%～30%',def.every(k=>r[k][1]>.12&&r[k][1]<.3),r);
 }
 /* 石甲龟、噬魂鸦：两只一起出战不叠加 */
 const st=await pg.evaluate(()=>{const go=(sp,n)=>{S.beasts=[];for(let i=0;i<n;i++){const b=addBeast(sp)||S.beasts.at(-1);b.role='fight';b.inj=0}return S.beasts.length};
  S.act={type:'none'};fight('shanxiao');let g=0;while(!C.mon&&g++<200)combat(.1);const G=gains;gains={};const mp=n=>{const k=go('hunya',n);C.mhp=1e12;S.mp=0;S.beasts.forEach(b=>{C.mhp=1e12;bStrike(b,C.mon,1)});return [k,S.mp/maxMp()]};const a=mp(1),b=mp(2);const c=(go('shigui',1),guiCut()),n=go('shigui',2),d=guiCut();gains=G;C.mon=null;S.beasts=[];return {a,b,c,n,d,mp:BSK.hunya.mp}});
 ck(nm+' 石甲龟、噬魂鸦两只出战不叠加',st.b[0]===2&&st.n===2&&Math.abs(st.a[1]-st.mp)<1e-6&&Math.abs(st.b[1]-st.mp)<1e-6&&st.c===.2&&st.d===.2,st);
 /* 每种特技独有，副产物也不重复 */
 const u=await pg.evaluate(()=>{const T=TAMEM().map(m=>m.id||m),by=T.map(k=>BYP[k][0]);return {n:T.length,nm:new Set(T.map(k=>BSK[k]&&BSK[k].n)).size,ic:new Set(T.map(k=>BSK[k].ic.join())).size,by:new Set(by).size,bad:by.filter(k=>!ITEMS[k])}});
 ck(nm+' 每种灵兽特技、图标、副产物都不重复',u.n===25&&u.nm===25&&u.ic===25&&u.by===25&&!u.bad.length,u);
 /* 悬停：每只能收服的灵兽都有特技，每个特技都有说明 */
 const t=await pg.evaluate(()=>{C.mon=null;S.act={type:'none'};S.beasts=[];const bad=[];for(const sp of TAMEM().map(m=>m.id||m)){const b=addBeast(sp)||(S.beasts.pop(),addBeast(sp)),ks=bkList(b).map(x=>x.k);if(!ks.length)bad.push(sp+' 无特技');for(const k of ks){const s=tipOf(`bkw:${b.u}:${k}`);if(!s||/NaN|undefined/.test(s)||s.length<60)bad.push(sp+k)}if(/NaN|undefined/.test(tipOf('bst:'+b.u)))bad.push(sp+' 一览')}return bad});
 ck(nm+' 都有特技、都有说明',!t.length,t);
 await pg.evaluate(()=>{S.beasts=[];['shanxiao','wolf','skel','xingshou'].forEach((s,i)=>{const b=addBeast(s);b.tier=i;b.lv=5;b.hp=bMaxHp(b)});S.view='yushou';force=dirty=true});await pg.waitForTimeout(500);
 const n=await pg.locator('.bsk [data-tipk^="bkw:"]').count();ck(nm+' 卡片特技可悬停',n===4,n);
 if(nm==='1600')for(const i of [0,1,2,3]){const k=pg.locator('.bsk [data-tipk^="bkw:"]').nth(i);await k.scrollIntoViewIfNeeded();await pg.waitForTimeout(200);/* 滚动会收起说明，先滚到位再移鼠标 */await k.hover();await pg.waitForTimeout(400);const v=await pg.evaluate(()=>$('#tip').innerText);ck('悬停 '+v.split('\n')[0],v.length>8,v);if(SHOT)await pg.screenshot({path:`${SHOT}/特技悬停-${i}.png`})}
 ck(nm+' 无报错',!errs.length,errs)}));
await br.close();console.log(bad?`${bad} 项没过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
