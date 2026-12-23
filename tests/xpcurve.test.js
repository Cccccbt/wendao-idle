/* 回归：v0.116.4 同一个动作的收获不随等级、境界变少；每级用时不变；老存档换算后等级和本级进度不变
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/xpcurve.test.js（SHOT=目录 时顺便截图） */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([['1600',{viewport:{width:1600,height:900},deviceScaleFactor:2}],['390',devices['iPhone 13']]].map(async([nm,o])=>{
 const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(URL);await pg.waitForTimeout(500);
 const r=await pg.evaluate(()=>{S.root=['金'];S.tested=3;S.meta.hg={i:99,off:true,done:true};recalc();const x=[],m=[];
  for(const l of [1,5,10,15,20,21,40,41,60,61,80,81,98]){S.bt=Math.ceil(l/20)-1;S.xp.cult=XPC[l-1];recalc();x.push([l,L('cult'),+xpGain(ACT.cult[0]).toFixed(4)])}
  S.bt=4;recalc();for(const l of [1,10,19,20,50]){S.xp.mine=XPT[l-1];m.push(+xpGain(ACT.mine[0]).toFixed(4))}
  /* 每级用时：旧收获 1+(20-级)×0.15 倍再除境界系数，对原始曲线；新收获不变，对新曲线 */
  let w=0;for(let l=1;l<99;l++){const e=1+Math.max(0,20-l)*.15,a=(XPD[l]-XPD[l-1])/e;w=Math.max(w,Math.abs((XPT[l]-XPT[l-1])-a),Math.abs((XPC[l]-XPC[l-1])-a*CULTK[Math.ceil(l/20)-1]))}
  return {x,m,w}});
 ck(nm+' 静坐吐纳同一段里各级收获一样，换段才涨',[0,1,2,3,4].every(i=>new Set(r.x.filter(v=>Math.ceil(v[0]/20)-1===i).map(v=>v[2])).size===1)&&r.x.every((v,i)=>!i||v[2]>=r.x[i-1][2])&&r.x.every(v=>v[0]===v[1]),r.x);
 ck(nm+' 技艺各级收获一样',new Set(r.m).size===1,r.m);ck(nm+' 每级用时不变（误差不过 1 点）',r.w<=1.01,r.w);
 /* 老存档：炼体 7 级过半、掘矿 33 级过三成、修为金丹圆满 */
 const q=(l,p)=>`XPD[${l-1}]+(XPD[${l}]-XPD[${l-1}])*${p}`;
 await pg.evaluate(([a,b])=>{S.bt=2;S.xp.ti=eval(a);S.xp.mine=eval(b);S.xp.cult=XPD[60]-1;S.goal={id:ACT.mine[0].id,type:'lv',v:40,done:0,x0:0};S.sv='0.116.3';const t=JSON.stringify(S);NOSAVE=true;localStorage.setItem(KEY,t)},[q(7,.5),q(33,.3)]);
 await pg.reload();await pg.waitForTimeout(800);
 const g=await pg.evaluate(()=>{const p=k=>{const T=xpT(k),l=L(k);return [l,+((S.xp[k]-T[l-1])/(T[l]-T[l-1])).toFixed(2)]};return {f:LOADFAIL&&LOADFAIL.why,ti:p('ti'),mine:p('mine'),cult:L('cult'),cap:S.xp.cult>=cultCap(),alch:S.xp.alch,v:S.sv}});
 ck(nm+' 老存档等级和进度保留',!g.f&&g.ti[0]===7&&Math.abs(g.ti[1]-.5)<.02&&g.mine[0]===33&&Math.abs(g.mine[1]-.3)<.02&&g.cult===60&&g.cap&&g.alch===0,g);
 await pg.reload();await pg.waitForTimeout(700);const g2=await pg.evaluate(()=>[L('ti'),L('mine'),S.xp.cult>=cultCap()]);ck(nm+' 再读一次不重复换算',g2[0]===7&&g2[1]>=33&&g2[2],g2);
 if(SHOT){await pg.evaluate(()=>{$('#modal').hidden=true;S.view='mine';force=dirty=true});await pg.waitForTimeout(500);await pg.screenshot({path:`${SHOT}/掘矿-${nm}.png`});
  await pg.evaluate(()=>{S.bt=1;S.xp.cult=XPC[24];S.view='cult';recalc();start('x1');force=dirty=true});await pg.waitForTimeout(600);await pg.screenshot({path:`${SHOT}/筑基修炼-${nm}.png`})}
 ck(nm+' 无报错',!errs.length,errs)}));
await br.close();console.log(bad?`${bad} 项没过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
