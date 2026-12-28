/* 九路专属妖宝与妖宝碎片（规格 38）
   四十五格齐全、同境界数值一致、自带本路铭刻；碎片掉率按气血比、秘境不掉、首领 3 片、妖王 10 片；合成照配方；同一路伤害只算最高一件；提示只有两次
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/zsbao.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage(),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;const o={};
 const P=['火','水','木','土','金','拳','掌','腿','剑'];
 /* 四十五格：每件一种打法（data.js 的 ZXID，规格 53），带 zx_ 键，不再加本路伤害 */
 o.grid=[];for(let t=0;t<5;t++)for(const p of P){const id=ZSG[t][p],G=GEAR[id],fa=FA5.includes(p);
  if(!G||G.slot!==(fa?'off':'hand')||G.tier!==t+1||ADVMK[id]!==p||JSON.stringify(G.yb)!==JSON.stringify({['zx_'+ZXID[id]]:1})||!ZXV[ZXID[id]])o.grid.push([t,p,id]);
  const a=ACT.forge.filter(x=>x.gear===id);if(a.length!==1||a[0].in['zsp'+(t+1)]!==20||a[0].lv!==[5,25,45,65,85][t]||rOf('a:'+a[0].id)!==t)o.grid.push(['配方',t,p]);if(MONM[G.from])o.grid.push(['还会整件掉',id])}
 o.n=new Set(ZSG.flatMap(g=>Object.values(g))).size;o.k=new Set(Object.values(ZXID)).size;o.drop1=MON.filter(m=>m.gd&&ZSB[m.gd[0]]).map(m=>m.id);
 const st=id=>{const {n,yb,c,...g}=GEAR[id];return JSON.stringify([g,GEARV[id]])};o.same=ZSG.map(g=>[new Set(P.slice(0,5).map(p=>st(g[p]))).size,new Set(P.slice(5).map(p=>st(g[p]))).size]);
 /* 掉率 */
 o.rate=[];MAPS.slice(0,5).forEach((mp,s)=>{const h=MONM[mp.zs[3].mons[1]].hp;mp.mons.forEach(id=>{const d=MONM[id].drops.filter(x=>isZsp(x[0]));if(d.length!==1||d[0][0]!=='zsp'+(s+1)||Math.abs(d[0][1]-Math.max(.015,.15*MONM[id].hp/h))>1e-3||d[0][2]!==1)o.rate.push(id)});const b=MONM[mp.boss].drops.find(x=>isZsp(x[0]));if(!b||b[1]!==1||b[2]!==3)o.rate.push(mp.boss)});
 /* 真打：首领三片、秘境不掉、妖王十片；提示两次 */
 S.bt=0;S.bank={};S.meta.zsp={};S.meta.got=[];GOTM=false;GOTQ.length=0;recalc();const hw=MONM[MAPS[0].boss],got=()=>S.meta.got.filter(e=>e.x==='zsp1').length,nq=()=>GOTQ.filter(e=>e.x==='zsp1').length;
 S.act={sk:'combat',id:hw.id};resetC();C.mon=hw;win(hw);o.boss=S.bank.zsp1;o.q1=nq();GOTQ.length=0;
 S.dgRun={mg:0,i:0,list:[]};const b0=S.bank.zsp1;for(let i=0;i<40;i++){try{win(MONM.yaoqin)}catch(e){}}o.dg=S.bank.zsp1-b0;S.dgRun=null;
 add('zsp1',5);o.q2=nq();GOTQ.length=0;add('zsp1',15);o.q3=nq();GOTQ.length=0;add('zsp1',30);o.q4=nq();S.bank.zsp1=0;add('zsp1',25);o.q5=nq();
 const y=YW[0];S.kills[y.id]=2;const z0=S.bank.zsp1;ywWin(MONM[y.id]);o.yw=S.bank.zsp1-z0;
 /* 斩妖双倍不翻碎片 */B.dbl_kill=1;o.dbl=[killD('zsp1'),killD('yaopi')];recalc();
 /* 合一件 */S.xp.forge=XPT[10];S.bank={zsp1:20,yinding:3};S.gear=[];S.eq={};recalc();const a=ACT.forge.find(x=>x.gear==='zs_quan1');o.can=canDo(a);start(a.id);for(let i=0;i<200&&!S.gear.length;i++)tick(.1);o.made=[S.gear.map(g=>g.b),S.bank.zsp1||0,S.bank.yinding||0];stop();
 /* 同一路只算最高。开局的灵根、根骨是随机的，抽到火、掌时自带铭刻会多算一份，这里固定成没有 */S.root=[];S.gu=[];const wear=l=>{S.gear=[];S.eq={};for(const [b,q] of l){const u=S.uid++;S.gear.push({u,b,q,af:[]});S.eq[GEAR[b].slot]=u}recalc();return S.gear};const base=()=>{wear([]);return [B.el_火||0,B.men_掌||0]};const z=base();
 let g=wear([['yb_wuyu',1],['yb_yw5',1]]);o.top=[+(B.el_火-z[0]).toFixed(3),pathOff(g[0],'el_火'),pathOff(g[1],'el_火'),/fxoff/.test(fxOff(g[1],GEAR.yb_yw5.yb)),/fxoff/.test(fxOff(g[0],GEAR.yb_wuyu.yb))];
 g=wear([['zc_xuehe',3],['sw_xh',1]]);o.top2=[+(B.men_掌-z[1]).toFixed(3),B.steal>0,pathOff(g[0],'men_掌'),pathOff(g[0],'steal')];
 g=wear([['yb_yw5',1],['zc_xuehe',1]]);o.top3=[+(B.el_火-z[0]).toFixed(3),pathOff(g[0],'el_火'),pathOff(g[1],'men_掌')];
 return o});
ck('四十五格齐全：部位、阶、打法各不相同、铭刻、配方、境界都对，不再整件掉',!r.grid.length&&r.n===45&&r.k===45&&!r.drop1.length,[r.grid,r.n,r.drop1]);
ck('同境界法器五件一样、护手四件一样',r.same.every(x=>x[0]===1&&x[1]===1),r.same);
ck('碎片掉率按气血比，最低 1.5%；首领必得 3 片',!r.rate.length&&r.boss===3,[r.rate,r.boss]);
ck('秘境里不掉，妖王 10 片，斩妖双倍不翻',r.dg===0&&r.yw===10&&r.dbl[0]===0&&r.dbl[1]>0,[r.dg,r.yw,r.dbl]);
ck('提示只有两次：头一片、头一回攒够 20 片',r.q1===1&&r.q2===0&&r.q3===1&&r.q4===0&&r.q5===0,[r.q1,r.q2,r.q3,r.q4,r.q5]);
ck('20 片加 3 块锭合出一件，材料扣净',!r.can&&r.made[0].join()==='zs_quan1'&&!r.made[1]&&!r.made[2],[r.can,r.made]);
ck('同一路只算最高：金乌羽衣压住另一件火系妖宝，被压的置灰',r.top[0]===.3&&!r.top[1]&&r.top[2]&&r.top[3]&&!r.top[4],r.top);
ck('只压同一路那一条，别的效果照算；不同路互不相干',r.top2[0]===.066&&r.top2[1]&&r.top2[2]&&!r.top2[3]&&r.top3[0]===.15&&!r.top3[1]&&!r.top3[2],[r.top2,r.top3]);
ck('无报错',!errs.length,errs);await br.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
