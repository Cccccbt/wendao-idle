/* 回归：v0.145.0 炼气期灵石。妖兽掉的灵石真打得到；炼气丹卖价不低于材料价 1.5 倍；
   卖丹不过头：连采带炼每小时的灵石，不高于同段一阶齐装斩妖所得（灵石加卖掉妖丹以外的掉落，八只平均；妖丹留着修炼）；坊市买价仍是卖价 2.5 倍；老存档不变
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/gold.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const pg=await br.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=0;for(const k in SK)S.xp[k]=XPT[17];S.orders=[];mk().ev=0;
 for(const sl of SLOTS){const b=Object.keys(GEAR).find(x=>GEAR[x].slot===sl&&GEAR[x].tier===1&&!GEAR[x].yb&&!GEAR[x].arch&&!GEAR[x].nr);if(b){const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[sl]=u}}recalc()});
/* 每只真打二十分钟 */
const hunt=await pg.evaluate(()=>MAPS[0].mons.map(id=>{const m=MONM[id];S.bank={huichun:1e6};S.food='huichun';stop();S.goal=null;S.queue=[];S.bossC={};S.retreat=0;S.zo={0:3};S.gold=0;mk().sell={};const k0=S.kills[id]||0;S.hp=maxHp();fight(id);let t=0;for(;t<1200&&S.act;t+=.25){tick(.25);FX.length=0}
 const n=(S.kills[id]||0)-k0;return {n:m.n,k:n,per:S.gold/n,lo:m.gold[0],hi:m.gold[1],h:S.gold*3600/t,all:(S.gold+Object.keys(S.bank).filter(i=>i!=='huichun'&&i!=='yd1'&&!noTrade(i)).reduce((a,i)=>a+ITEMS[i].v*S.bank[i],0))*3600/t}}));
ck('八只妖兽掉的灵石落在写明的范围，平均数对得上',hunt.every(x=>x.k>50&&Math.abs(x.per/((x.lo+x.hi)/2)-1)<.2),hunt);
const cap=hunt.reduce((a,x)=>a+x.all,0)/hunt.length;console.log('     斩妖八只平均每小时：只算灵石',Math.round(hunt.reduce((a,x)=>a+x.h,0)/hunt.length),'，连掉落（不含妖丹）',Math.round(cap));
/* v0.151.0：地点越往后越难，后面的妖兽每只给得多但打得慢，所以按每小时比：刚筑基、穿一阶旧装，回头打炼气不比打筑基第一处的同类妖兽赚 */
const back=await pg.evaluate(()=>{const x0={...S.xp};S.bt=1;recalc();const r=[...MAPS[0].mons,...MAPS[1].zs[0].mons].map(id=>{S.bank={huichun:1e6};S.food='huichun';stop();S.goal=null;S.queue=[];S.retreat=0;S.zo={0:3,1:3};S.gold=0;S.hp=maxHp();fight(id);let t=0;for(;t<1200&&S.act;t+=.25){tick(.25);FX.length=0}return [MONM[id].n,Math.round(S.gold*3600/t)]});stop();S.bt=0;Object.assign(S.xp,x0);mk().ev=0;mk().sell={};recalc();return r});
ck('刚筑基回头打炼气，每小时灵石不超过筑基第一处较好的那只',back.slice(0,8).every(x=>x[1]<=Math.max(back[8][1],back[9][1])),back);console.log('     ',back.map(x=>x.join(' ')).join('、'));
const P=await pg.evaluate(()=>{stop();return ACT.alch.filter(a=>a.out&&a.in&&!a.pu&&!a.cc&&a.lv<=20).map(a=>{for(const k in SK)S.xp[k]=XPT[Math.min(20,a.lv+5)-1];recalc();let T=0,V=0,D=0;
 for(const i in a.in){const v=ITEMS[i].v*a.in[i],t=Math.min(...['herb','wood','mine'].flatMap(k=>ACT[k]).filter(x=>x.out&&x.out[i]&&x.lv<=a.lv).map(x=>dur(x)/x.out[i]));V+=v;if(isFinite(t))T+=t*a.in[i];else D+=v}
 const E=effA(a),id=Object.keys(a.out)[0],v=ITEMS[id].v;return {id,n:ITEMS[id].n,v,mat:V,sell:sellP(id),buy:mkPrice(id),h:T?(v*E.succ-D)/(T+E.d)*3600:0}})});
ck('炼气丹共 16 种，卖价都不低于材料价 1.5 倍',P.length===16&&P.every(x=>x.v>=1.5*x.mat),P.filter(x=>x.v<1.5*x.mat));
/* 口径（设计线程 2026-12-24 定）：灵石加卖掉妖丹以外的掉落，同段妖兽平均。没有豁免，各境界全部丹方见 danjia.test.js */
ck('连采带炼卖丹每小时不高于斩妖所得',P.every(x=>x.h<=cap),P.filter(x=>x.h>cap));
console.log('     卖丹每小时',P.map(x=>x.n+' '+Math.round(x.h)).join('、'));
ck('坊市实卖价等于定价，买价是 2.5 倍',P.every(x=>x.sell===x.v&&(x.id==='zhuji'||x.buy===Math.ceil(x.v*2.5))),P);
const old=await pg.evaluate(()=>{const o=JSON.parse(JSON.stringify(S));o.sv='0.144.1';o.meta.lastVer='0.144.1';o.gold=1234;o.bank={juqi:7,tongqiaodan:3,yd1:9};const n=readSave(JSON.stringify(o));return [n.gold,n.bank.juqi,n.bank.tongqiaodan,n.bank.yd1]});
ck('老存档的灵石和丹药一样不少',old.join()==='1234,7,3,9',old);
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
