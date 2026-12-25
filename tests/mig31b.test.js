/* 回归：v0.131.0 内容重排（41～80 级）的老存档搬迁和口粮：熟练度、关隘、地界、正在做的事；读两次结果一样；口粮投得进、吃得掉、离线照吃
   用法：node tests/mig31b.test.js */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;S.root=['火'];S.tested=3;S.bt=3;recalc();
 Object.assign(S,{sv:'0.130.0',v31:1,mast:{tx5:100,t5:50,xc10:30,xp3:4,nx9:7},stg:{ti:6,fa:4,shen:5},kills:{huoling:40,bingpo:30},act:{sk:'shen',id:'nx8'},queue:[{id:'fx9',g:{type:'n',v:5}},{id:'a2',g:{type:'n',v:3}}],goal:{id:'nx8',type:'n',v:9,n:1},qBack:null,track:['tx5','t5','h1'],bank:{jingangdan:3,ningl:500,fu_bingpo:2}});delete S.v31b;S.zo={0:3,1:3};S.meta.lastVer='0.130.0';S.pups=[{u:S.uid++,kind:'craft',tier:1,dur:9,job:'f10',prog:3}];
 const cp=o=>JSON.parse(JSON.stringify(o)),m=cp(readSave(JSON.stringify(S)));if(LOADFAIL)return {fail:LOADFAIL.why};const m2=cp(readSave(JSON.stringify(m)));
 const pick=m=>({mast:Object.fromEntries(Object.entries(m.mxp).map(([k,v])=>[k,v/Math.max(10,mGain(ALLACT[k]))])),stg:m.stg,zo:m.zo,act:m.act,q:m.queue.map(x=>x.id),goal:m.goal,track:m.track,bank:m.bank,job:m.pups[0].job});
 const A1=pick(m),A2=pick(m2);
 /* 最老的存档一路读上来，关隘两次搬迁接得上 */
 delete S.v31;delete S.v31b;S.sv='0.129.11';S.stg={ti:7,shen:7};S.meta.lastVer='0.129.11';const o=readSave(JSON.stringify(S));
 return {...A1,two:A2,twice:JSON.stringify(A1)===JSON.stringify(A2),old:o.stg,max:[STG.ti.length,STG.shen.length],gone:Object.keys(ACT31B).filter(k=>ALLACT[k]),to:Object.values({...ACT31,...ACT31B}).filter(k=>!ALLACT[k])}});
ck('读得进来',!r.fail,r.fail);if(!r.fail){
ck('熟练度转给接替的动作',r.mast.tc2===150&&r.mast.xc7===30&&r.mast.xp3===4&&r.mast.nc4===7&&!r.mast.tx5,r.mast);
ck('关隘按拆分后的次序',r.stg.ti===8&&r.stg.shen===6&&r.stg.fa===4,r.stg);
ck('去过的地界四处全开',r.zo[2]===3&&r.zo[3]===3,r.zo);
ck('正在做的换成不耗材料的，排队只留还在的',r.act.id==='n1'&&r.q.join()==='a2'&&!r.goal,[r.act,r.q,r.goal]);
ck('追踪与帮手的活接上，旧物都在',r.track.join()==='tc2,h1'&&r.job==='fm1'&&r.bank.jingangdan===3&&r.bank.fu_bingpo===2,[r.track,r.job,r.bank]);
ck('读两次结果一样',r.twice,r.two);ck('更老的存档两次搬迁接得上',r.old.ti<=r.max[0]&&r.old.shen<=r.max[1]&&r.old.ti>=8,r.old);ck('对照表两头都对',!r.gone.length&&!r.to.length,[r.gone,r.to])}
const k=await p.evaluate(()=>{S.bt=2;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[45]);recalc();S.kl=0;S.act=null;S.sd={h1:1};S.pups=[{u:S.uid++,kind:'labor',tier:1,dur:100,job:'h1',prog:0}];S.bank={ningl:1000,xuanbing:9000,xueputi:9,wuse:0,lingshi:0};
 const l=klList().map(x=>x.id),e0=pupEff(S.pups[0]);klPut('ningl',100);const a=S.kl,left=S.bank.ningl,e1=pupEff(S.pups[0]);tick(10);const b1=S.kl;S.pups[0].job=null;tick(10);const b2=S.kl;klPut('xuanbing',0);klPut('ningl',0);const full=S.kl;
 S.pups=[];for(let i=0;i<8;i++)S.pups.push({u:S.uid++,kind:'labor',tier:4,dur:100,job:'h1',prog:0});const rate=klRate();
 const row=klRow().includes('data-kl');S.bt=0;const none=klRow();return {l,e:e1/e0,a,left,b1,b2,full,rate,row,none}});
ck('只有低一境的草木矿能投',k.l.includes('ningl')&&k.l.includes('xuanbing')&&!k.l.includes('xueputi'),k.l);
ck('一件折段数×5 秒，出活快 25%',k.a===500&&k.left===900&&Math.abs(k.e-1.25)<1e-9,k);
ck('干活才吃，停手不吃，封顶 8 小时',Math.abs(k.b1-490)<.01&&k.b2===k.b1&&k.full<=28800&&k.full>28780,k);
ck('帮手多吃得快；炼气没有口粮',k.rate>1.5&&k.row&&!k.none,k);
ck('没有页面报错',!er.length,er);console.log(bad?bad+' 项失败':'全部通过');await b.close();process.exit(bad?1:0)})();
