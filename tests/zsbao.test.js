/* 九路专属妖宝与妖宝碎片（规格 38，碎片按规格 64：打谁掉谁）
   四十五格齐全、同境界数值一致、自带本路铭刻；一件对一只妖兽、法修件五行和妖兽一致；掉率、秘境不掉、首领 3 片、妖王 10 片；
   扣碎片先本只、再通用、点了才三片顶一片；同一路伤害只算最高一件；提示；炼器卡跳到妖兽；储物袋收一格；老存档真读
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/zsbao.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage(),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;const o={};
 const P=['火','水','木','土','金','拳','掌','腿','剑'],N=[.15,.18,.22,.26,.3];
 /* 四十五格 */
 o.grid=[];for(let t=0;t<5;t++)for(const p of P){const id=ZSG[t][p],G=GEAR[id],fa=FA5.includes(p),k=(fa?'el_':'men_')+p;
  if(!G||G.slot!==(fa?'off':'hand')||G.tier!==t+1||ADVMK[id]!==p||JSON.stringify(G.yb)!==JSON.stringify({[k]:N[t]}))o.grid.push([t,p,id]);
  const a=ACT.forge.filter(x=>x.gear===id);if(a.length!==1||a[0].in['zsp_'+ZSM[t][p]]!==20||(fa&&MONM[ZSM[t][p]].el!==p)||!MAPS[t].mons.includes(ZSM[t][p])||a[0].lv!==[5,25,45,65,85][t]||rOf('a:'+a[0].id)!==t)o.grid.push(['配方',t,p]);if(MONM[G.from])o.grid.push(['还会整件掉',id])}
 o.n=new Set(ZSG.flatMap(g=>Object.values(g))).size;o.drop1=MON.filter(m=>m.gd&&ZSB[m.gd[0]]).map(m=>m.id);
 const st=id=>{const {n,yb,c,...g}=GEAR[id];return JSON.stringify([g,GEARV[id]])};o.same=ZSG.map(g=>[new Set(P.slice(0,5).map(p=>st(g[p]))).size,new Set(P.slice(5).map(p=>st(g[p]))).size]);
 /* 掉率 */
 o.rate=[];MAPS.slice(0,5).forEach((mp,s)=>{const h=MONM[mp.zs[3].mons[1]].hp;if(new Set(Object.values(ZSM[s])).size!==8)o.rate.push('八只没用全');mp.mons.forEach(id=>{const d=MONM[id].drops.filter(x=>isZsp(x[0])),w=mp.zs[0].mons.includes(id)?[.1,.1,.05,.05,.05][s]:.15*MONM[id].hp/h;if(d.length!==1||d[0][0]!=='zsp_'+id||Math.abs(d[0][1]-w)>1e-3||d[0][2]!==1||w<.05||w>.1501)o.rate.push(id);if(ITEMS['zsp_'+id].n!==MONM[id].n+'碎片')o.rate.push('名字 '+id)});const b=MONM[mp.boss].drops.find(x=>isZsp(x[0]));if(!b||b[1]!==1||b[2]!==3)o.rate.push(mp.boss)});
 /* 真打：首领三片、秘境不掉、妖王十片；提示两次 */
 S.bt=0;S.bank={};S.meta.zsp={};S.meta.got=[];GOTM=false;GOTQ.length=0;recalc();const hw=MONM[MAPS[0].boss],got=()=>S.meta.got.filter(e=>e.x==='zsp1').length,nq=()=>GOTQ.filter(e=>e.x==='zsp1').length;
 S.act={sk:'combat',id:hw.id};resetC();C.mon=hw;win(hw);o.boss=S.bank.zsp1;o.q1=nq();GOTQ.length=0;
 S.dgRun={mg:0,i:0,list:[]};const b0=S.bank.zsp1+(S.bank.zsp_yaoqin||0);for(let i=0;i<40;i++){try{win(MONM.yaoqin)}catch(e){}}o.dg=S.bank.zsp1+(S.bank.zsp_yaoqin||0)-b0;S.dgRun=null;
 add('zsp1',5);o.q2=nq();GOTQ.length=0;add('zsp1',15);o.q3=nq();GOTQ.length=0;add('zsp1',30);o.q4=nq();S.bank.zsp1=0;add('zsp1',25);o.q5=nq();
 const y=YW[0];S.kills[y.id]=2;const z0=S.bank.zsp1;ywWin(MONM[y.id]);o.yw=S.bank.zsp1-z0;
 /* 斩妖双倍不翻碎片 */B.dbl_kill=1;o.dbl=[killD('zsp1'),killD('yaopi')];recalc();
 /* 合一件 */S.xp.forge=XPT[10];S.queue=[];S.goal=null;const a=ACT.forge.find(x=>x.gear==='zs_quan1'),mk=bank=>{S.bank={...bank};S.gear=[];S.eq={};S.act=null;recalc()},run=()=>{for(let i=0;i<200&&!S.gear.length;i++)tick(.1);const z={};for(const k in S.bank)if(isZsp(k))z[k]=S.bank[k];const r=[S.gear.map(g=>g.b).join(),JSON.stringify(z),S.bank.yinding||0];stop();return r};
 mk({zsp1:20,yinding:3});o.can=canDo(a);start(a.id);o.made=run();/* 只有老碎片也合得出 */
 mk({zsp_boar:14,zsp1:9,zsp_fox:50,yinding:3});start(a.id);o.ord=run();
 mk({zsp_boar:14,zsp1:2,zsp_fox:7,zsp_wolf:9,zsp_snake:90,yinding:6});o.short=canDo(a);start(a.id);o.noact=!S.act;o.use=JSON.stringify(zsPlan('zsp_boar',20,1).use);zsGo(a.id);o.goal=S.goal&&S.goal.v;o.alt=run();o.altEnd=S.zsAlt||0;
 mk({zsp_boar:14,zsp_fox:17,yinding:3});o.few=zsPlan('zsp_boar',20,1).ok;
 mk({zsp_boar:14,zsp_fox:18,yinding:3});S.zsAlt=a.id;start(a.id);stop();o.stop=[S.zsAlt||0,canDo(a)];
 /* 头一回斩掉：给它自己的；每境界头一种提一次，加上通用的够一件再提 */
 S.meta.zsp={};S.meta.got=[];GOTQ.length=0;S.zsf={};S.bank={};zspFirst(MONM.fox);zspFirst(MONM.boar);zspFirst(MONM.fox);o.first=[S.bank.zsp_fox,S.bank.zsp_boar,GOTQ.filter(e=>isZsp(e.x)).map(e=>e.x).join()];GOTQ.length=0;add('zsp1',12);o.tip2=GOTQ.map(e=>e.x).join();o.full=zspFull();GOTQ.length=0;add('zsp1',3);add('zsp_fox',2);o.tip3=GOTQ.map(e=>e.x).join();
 /* 排队补料：碎片不够的写成要另找，通用的算进去 */S.bank={zsp_boar:14,zsp1:6};o.plan=[planItems([['zsp_boar',20]]).miss.length,planItems([['zsp_boar',21]]).miss.length];
 /* 同一路只算最高 */const wear=l=>{S.gear=[];S.eq={};for(const [b,q] of l){const u=S.uid++;S.gear.push({u,b,q,af:[]});S.eq[GEAR[b].slot]=u}recalc();return S.gear};const base=()=>{wear([]);return [B.el_火||0,B.men_掌||0]};const z=base();
 let g=wear([['yb_wuyu',1],['zs_huo4',1]]);o.top=[+(B.el_火-z[0]).toFixed(3),pathOff(g[0],'el_火'),pathOff(g[1],'el_火'),/fxoff/.test(fxOff(g[1],GEAR.zs_huo4.yb)),/fxoff/.test(fxOff(g[0],GEAR.yb_wuyu.yb))];
 g=wear([['zc_xuehe',3],['zs_zhang5',1]]);o.top2=[+(B.men_掌-z[1]).toFixed(3),B.steal>0,pathOff(g[0],'men_掌'),pathOff(g[0],'steal')];
 g=wear([['yb_huzhu',1],['zs_quan1',1]]);o.top3=[+(B.el_火-z[0]).toFixed(3),pathOff(g[0],'el_火'),pathOff(g[1],'men_拳')];
 return o});
ck('四十五格齐全：部位、阶、本路效果、铭刻、配方、境界都对，不再整件掉',!r.grid.length&&r.n===45&&!r.drop1.length,[r.grid,r.n,r.drop1]);
ck('同境界法器五件一样、护手四件一样',r.same.every(x=>x[0]===1&&x[1]===1),r.same);
ck('一只妖兽只掉自己那种碎片，第一处 10%／5%，其余按气血比；首领必得通用 3 片',!r.rate.length&&r.boss===3,[r.rate,r.boss]);
ck('秘境里不掉，妖王 10 片，斩妖双倍不翻',r.dg===0&&r.yw===10&&r.dbl[0]===0&&r.dbl[1]>0,[r.dg,r.yw,r.dbl]);
ck('通用碎片提示只有两次：头一片、头一回攒够 20 片',r.q1===1&&r.q2===0&&r.q3===1&&r.q4===0&&r.q5===0,[r.q1,r.q2,r.q3,r.q4,r.q5]);
ck('20 片加 3 块锭合出一件，材料扣净',!r.can&&r.made[0]==='zs_quan1'&&r.made[1]==='{}'&&!r.made[2],[r.can,r.made]);
ck('先扣本只的，再扣通用的，别的妖兽的不动',r.ord[0]==='zs_quan1'&&r.ord[1]==='{"zsp1":3,"zsp_fox":50}',r.ord);
ck('不点「用别的补」就合不了，点了三片顶一片、多的先扣、别境界的不动、只管一件',/缺少/.test(r.short)&&r.noact&&r.use==='[["zsp_boar",14],["zsp1",2],["zsp_wolf",9],["zsp_fox",3]]'&&r.goal===1&&r.alt[0]==='zs_quan1'&&r.alt[1]==='{"zsp_fox":4,"zsp_snake":90}'&&r.alt[2]===3&&!r.altEnd&&!r.few&&!r.stop[0]&&/缺少/.test(r.stop[1]),[r.short,r.noact,r.use,r.goal,r.alt,r.altEnd,r.few,r.stop]);
ck('头一回斩掉多给它自己的碎片；提示不只只都弹，加上通用的够一件时提',r.first.join('|')==='8|8|zsp_fox'&&/^zsp_/.test(r.tip2)&&!r.tip2.includes(',')&&/^zsp_/.test(r.full)&&r.tip3==='',[r.first,r.tip2,r.full,r.tip3]);
ck('排队补料认得通用碎片',r.plan.join()==='0,1',r.plan);
ck('同一路只算最高：金乌羽衣压住元婴火珠，被压的置灰',r.top[0]===.3&&!r.top[1]&&r.top[2]&&r.top[3]&&!r.top[4],r.top);
ck('只压同一路那一条，别的效果照算；不同路互不相干',r.top2[0]===.3&&r.top2[1]&&r.top2[2]&&!r.top2[3]&&r.top3[0]===.15&&!r.top3[1]&&!r.top3[2],[r.top2,r.top3]);
/* 界面 */
const u=await pg.evaluate(()=>{const o={};S.bt=0;S.zo={0:3};S.act=null;S.bank={zsp_boar:12,zsp1:3,zsp_fox:30,yinding:3};S.gear=[];S.xp.forge=XPT[12];recalc();S.view='forge';actF.forge='专属妖宝';force=dirty=true;render();
 const c=document.querySelector('[data-aid="fzs_quan1"]');o.bar=c.querySelector('.zsb em').textContent;o.w=[...c.querySelectorAll('.zsp3 u')].map(x=>x.style.width).join();o.btn=!!c.querySelector('[data-zsx]');o.no=!!document.querySelector('[data-aid="fzs_huo1"] [data-zsx]');
 c.querySelector('[data-zsx]').click();o.ask=[$('#modal').hidden,$('#modal').textContent.includes('扣 15 片'),!!S.act];$('#modal').hidden=true;
 c.querySelector('[data-zsm]').click();o.go=[S.view,S.cmap,!!document.querySelector('.mbw [data-fight="boar"]'),S.act&&S.act.id];
 o.mon=document.querySelector('[data-fight="boar"] .zmn em').textContent;o.two=document.querySelectorAll('[data-fight="shigui"] .zmg').length;
 S.view='bank';sel=null;force=dirty=true;render();o.cells=[...document.querySelectorAll('.bmain [data-sel]')].map(b=>b.dataset.sel).filter(x=>/zsp/.test(x)).join();document.querySelector('.bmain [data-sel="@zsp"]').click();render();o.open=document.querySelectorAll('.zsdet .slot').length;return o});
ck('炼器卡：进度算本只加通用，三色画对，够补才有「用别的补」；点了先弹窗写明扣几片',u.bar==='15 / 20'&&u.w==='60%,15%,25%'&&u.btn&&!u.no&&!u.ask[0]&&u.ask[1]&&!u.ask[2],u);
ck('点妖兽头像跳到那只，不动手上的事；妖兽卡写着进度，管两件的画两件',u.go.join()==='combat,0,true,'&&u.mon==='15 / 20'&&u.two===2,[u.go,u.mon,u.two]);
ck('储物袋里碎片收成一格，点开是三种',u.cells==='@zsp'&&u.open===3,[u.cells,u.open]);
/* 老存档从 localStorage 真读 */
await pg.evaluate(()=>{S.bank={zsp1:33,zsp2:5,yinding:3};S.gear=[{u:9001,b:'zs_tui5',q:2,af:[]},{u:9002,b:'zs_tu3',q:1,af:[]}];S.eq={hand:9001};S.zsf={fox:1};S.st.kills=99;S.act=null;S.queue=[];S.root=['火'];S.gu=['拳'];S.tested=3;S.sv='0.207.0';S.meta.lastVer='0.207.0';S.saved=Date.now();localStorage.clear();localStorage.setItem(KEY,JSON.stringify(S))});
await pg.reload();await pg.waitForTimeout(800);
const d=await pg.evaluate(()=>{NOSAVE=true;const r=[S.bank.zsp1,S.bank.zsp2,S.gear.map(g=>GEAR[g.b].n+g.q).join(),S.eq.hand,(S.meta.migNote||{rows:[]}).rows.filter(r=>r[0]==='0.208.0').map(r=>r[1])];const f=S.bank.zsp_fox||0;zspFirst(MONM.fox);r.push((S.bank.zsp_fox||0)-f,canDo(ALLACT.fzs_huo1));return r});
ck('老存档：碎片一片不少、直接能合，妖宝只改名，领过的头一回不补发，读档提示两条',d[0]===33&&d[1]===5&&d[2].startsWith('魇影缠带2,熔岩土珠1')&&d[3]===9001&&d[4].length===2&&/一阶 33 片、二阶 5 片/.test(d[4][0])&&d[5]===0&&d[6]==='',d);
ck('无报错',!errs.length,errs);await br.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
