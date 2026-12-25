// 负石扎马并入举鼎：只剩一个徒手炼体动作，旧存档的熟练度、正在做的、队列、差遣都接上
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const p=await(await b.newContext({viewport:{width:1600,height:1000},deviceScaleFactor:2})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;const free=ACT.ti.filter(a=>!a.in&&!a.stg&&!a.tool).map(a=>[a.id,a.n,a.lv]);
const O={mast:{t1:100,tx0:44},sd:{tx0:1},st:{acts:{t1:100,tx0:44,ti:144}},act:{sk:'ti',id:'tx0'},goal:{id:'tx0',type:'n',v:9},queue:[{id:'x1'},{id:'tx0',g:{type:'n',v:5}}],track:['t1','tx0'],pups:[{u:1,job:'tx0'},{u:2,job:'x1'}],meta:{}};const n=[];
MIGS.find(m=>m[0]==='0.128.8')[1](O,t=>n.push(t));const O2={mast:{x1:3},st:{},meta:{}},n2=[];MIGS.find(m=>m[0]==='0.128.8')[1](O2,t=>n2.push(t));
S.root=['金'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.act=null;S.view='ti';start('t1');force=true;render();return {free,O,n,n2}});
ck('徒手只剩举鼎，1 级可做',JSON.stringify(r.free)==='[["t1","举鼎",1]]',r.free);
ck('熟练度与次数相加',r.O.mast.t1===144&&!('tx0' in r.O.mast)&&r.O.st.acts.t1===144&&r.O.sd.t1===1,r.O);
ck('正在做的、目标、队列、追踪、差遣都接上',!JSON.stringify(r.O).includes('tx0')&&r.O.track.length===1&&r.O.pups[0].job==='t1'&&r.O.queue[1].g.v===5,r.O);
ck('练过的才提示',r.n.length===1&&!r.n2.length,[r.n,r.n2]);
await p.waitForTimeout(1200);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'炼体举鼎-1600.png'});
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
