/* 回归：v0.130.0 内容重排的老存档搬迁：熟练度、关隘、地界、灵田、正在做的事；读两次结果一样
   用法：node tests/mig31.test.js */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;S.root=['火'];S.tested=3;S.bt=1;recalc();
 Object.assign(S,{sv:'0.129.11',mast:{t2:100,tx2:50,tx3:30,t1:9,a2:7},stg:{ti:2,shen:1},kills:{snake:40,wolf:30},act:{sk:'ti',id:'tx3'},queue:[{id:'fx2',g:{type:'n',v:5}},{id:'a2',g:{type:'n',v:3}}],goal:{id:'tx3',type:'n',v:9,n:1},qBack:null,track:['tx2','tx3','h1'],
  farm:[{seed:'s_anshen',t:50,fert:true},{seed:'s_ningl',t:9,fert:false}],bank:{anshen:2,yaoyu:3,cuiti:4,s_lingzhi:6,s_anshen:1}});delete S.v31;delete S.zo;S.meta.lastVer='0.129.11';S.pups=[{u:S.uid++,kind:'labor',tier:1,dur:9,job:'mx3',prog:3}];
 const raw=JSON.stringify(S),m=readSave(raw);if(LOADFAIL)return {fail:LOADFAIL.why};const s1=JSON.stringify(m),m2=JSON.parse(JSON.stringify(readSave(s1)));
 const notes=(m.meta.migNote||{rows:[]}).rows.filter(x=>x[0]==='0.130.0'||/四十级|关隘|灵田|1～40/.test(JSON.stringify(x))).length;
 return {mast:Object.fromEntries(Object.entries(m.mxp).map(([k,v])=>[k,v/Math.max(10,mGain(ALLACT[k]))])),stg:m.stg,zo:m.zo,act:m.act,q:m.queue.map(x=>x.id),goal:m.goal,track:m.track,farm:m.farm.slice(0,2),bank:m.bank,job:m.pups[0].job,twice:JSON.stringify(m2.mxp)===JSON.stringify(m.mxp)&&!m.mast&&JSON.stringify(m2.stg)===JSON.stringify(m.stg)&&m2.bank.anshen===m.bank.anshen,notes,gone:Object.keys(ACT31).filter(k=>ALLACT[k]),to:Object.values(ACT31).filter(k=>!ALLACT[k])}});
ck('读得进来',!r.fail,r.fail);if(!r.fail){
ck('熟练度转给接替的动作',r.mast.tb2===100&&r.mast.tb5===80&&r.mast.t1===9&&r.mast.a2===7&&!r.mast.t2,r.mast);
ck('关隘加成不少，炼法从头破',r.stg.ti===3&&r.stg.shen===2&&r.stg.fa===0,r.stg);
ck('去过的地界四处全开',r.zo&&r.zo[0]===3,r.zo);
ck('正在做的换成不耗材料的，排队只留还在的',r.act&&r.act.id==='t1'&&r.q.join()==='a2'&&!r.goal,[r.act,r.q,r.goal]);
ck('追踪与帮手的活接上',r.track.join()==='tb5,h1'&&r.job==='m4',[r.track,r.job]);
ck('撤下的作物折成收成，旧物都在',r.farm[0].seed===null&&r.farm[1].seed==='s_ningl'&&r.bank.anshen===7&&r.bank.yaoyu===3&&r.bank.s_lingzhi===6,[r.farm,r.bank]);
ck('读两次结果一样',r.twice,r);ck('变更说明写了',r.notes>=3,r.notes);ck('对照表两头都对',!r.gone.length&&!r.to.length,[r.gone,r.to])}
ck('没有页面报错',!er.length,er);console.log(bad?bad+' 项失败':'全部通过');await b.close();process.exit(bad?1:0)})();
