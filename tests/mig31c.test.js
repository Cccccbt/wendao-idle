/* 回归：v0.132.0 内容重排（81～99 级）的老存档搬迁、五阶傀儡、混元磨石、虚空鳐裂空
   用法：node tests/mig31c.test.js */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;S.root=['火'];S.tested=3;S.bt=4;recalc();const cp=o=>JSON.parse(JSON.stringify(o));
 Object.assign(S,{sv:'0.131.0',v31:1,v31b:1,mast:{tx12:100,xc13:30,nx14:7,yx17:3},stg:{ti:9,fa:8,shen:9},kills:{tianmo:40},act:{sk:'fa',id:'fx13'},queue:[{id:'xc11',g:{type:'n',v:5}},{id:'ax16',g:{type:'n',v:3}}],goal:{id:'fx13',type:'n',v:9,n:1},qBack:null,track:['tx13','h1'],bank:{zhenwen:9,z_tiandi:2,taiqing:3}});delete S.v31c;S.zo={0:3,1:3,2:3,3:3};S.meta.lastVer='0.131.0';S.pups=[{u:S.uid++,kind:'avatar',tier:5,dur:9}];
 const m=cp(readSave(JSON.stringify(S)));if(LOADFAIL)return {fail:LOADFAIL.why};const m2=cp(readSave(JSON.stringify(m)));const pick=m=>({mast:Object.fromEntries(Object.entries(m.mxp).map(([k,v])=>[k,v/Math.max(10,mGain(ALLACT[k]))])),stg:m.stg,zo:m.zo,act:m.act,q:m.queue.map(x=>x.id),goal:m.goal,track:m.track,bank:m.bank,av:m.pups.map(x=>x.kind)});const A1=pick(m),A2=pick(m2);
 /* 没破金身的不多算；没到过化神的不开地方 */
 S.stg={ti:8,shen:8,fa:0};S.bt=3;S.kills={};S.zo={0:3,1:3,2:3,3:3};delete S.v31c;const o=readSave(JSON.stringify(S));
 return {...A1,twice:JSON.stringify(A1)===JSON.stringify(A2),low:o.stg,lz:o.zo[4],gone:Object.keys(ACT31C).filter(k=>ALLACT[k]),to:Object.values({...ACT31,...ACT31B,...ACT31C}).filter(k=>!ALLACT[k])}});
ck('读得进来',!r.fail,r.fail);if(!r.fail){
ck('熟练度转给接替的动作',r.mast.tc8===100&&r.mast.xc13===30&&r.mast.nc7===7&&r.mast.yd2x===3&&!r.mast.tx12,r.mast);
ck('金身、神念分身拆开后都算破',r.stg.ti===10&&r.stg.shen===10&&r.stg.fa===8,r.stg);ck('没破的不多算，没到的不开',r.low.ti===8&&r.low.shen===8&&r.lz==null,[r.low,r.lz]);
ck('天外魔域四处全开',r.zo[4]===3,r.zo);ck('正在做的、排队的换好',r.act.id==='fa1'&&r.q.join()==='ax16'&&!r.goal&&r.track.join()==='tc9,h1',[r.act,r.q,r.goal,r.track]);
ck('旧物、化身都在',r.bank.zhenwen===9&&r.bank.z_tiandi===2&&r.av[0]==='avatar',[r.bank,r.av]);ck('读两次结果一样',r.twice);ck('对照表两头都对',!r.gone.length&&!r.to.length,[r.gone,r.to])}
const k=await p.evaluate(()=>{S.bt=4;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[97]);S.stg={ti:0,fa:0,shen:0};const c0=avCap();S.stg.shen=AVG+1;const c1=avCap();recalc();
 S.pups=[{u:1,kind:'labor',tier:5,dur:99,job:null},{u:2,kind:'dan',tier:5,dur:99,job:null},{u:3,kind:'avatar',tier:5}];const e=pupEff0(S.pups[0]),nm=S.pups.map(pupName),cap=pupLvCap(S.pups[1]);
 const um=upMat(6);S.dong.g=0;S.gold=1e9;S.bank={z_juling:2,lingjing:3,fu_ys5:1};const tf=tameFu(MONM.xukongyao);
 const box=document.createElement('button');box.dataset.dmove='1';document.body.appendChild(box);box.click();const dg=S.dong.g,left=S.bank.z_juling||0;
 /* 裂空：两只虚空鳐出战，三击开一道，出手用掉 */
 S.beasts=[];S.act={sk:'combat',id:'tianmozun'};resetC();S.zo[4]=3;combat(.2);for(let i=0;i<30&&!C.mon;i++)combat(.2);const x=addBeast('xukongyao'),y=addBeast('xukongyao');[x,y].forEach(b=>{b.role='fight';b.inj=0});const m=C.mon;C.mhp=m.hp=1e12;
 for(let i=0;i<6;i++)bStrike(y,m,1);const r0=C.rift||0;bStrike(x,m,1);bStrike(x,m,1);const r1=C.rift||0;bStrike(x,m,1);const r2=C.rift;hitMon(100,'kui',{});const r3=C.rift;hitMon(100,'ti',{});return {c0,c1,e,nm,cap,um,tf,dg,left,r0,r1,r2,r3,r4:C.rift,add:BSK.xukongyao.add}});
ck('神念分身多一具化身',k.c1===k.c0+1,k);ck('五阶傀儡叫神机傀，效率高过四阶，九十九级的方子也会做',k.e>1&&/^神机傀/.test(k.nm[0])&&k.nm[2]==='身外化身'&&k.cap===99,k);
ck('六阶升品用混元磨石，化神妖兽用五阶御兽符',k.um==='hunyuanmoshi'&&k.tf==='fu_ys5',k);ck('洞府升品用聚灵阵盘',k.dg===1&&k.left===0,k);
ck('裂空三击开一道、出手用掉，两只不叠加',k.r0===0&&k.r1===0&&k.r2===k.add&&k.r3===k.add&&k.r4===0,k);
ck('没有页面报错',!er.length,er);console.log(bad?bad+' 项失败':'全部通过');await b.close();process.exit(bad?1:0)})();
