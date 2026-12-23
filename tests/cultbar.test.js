// 每个技艺页的等级进度条都在动作卡片上面；修炼的动作进度条会走
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const p=await(await b.newContext({viewport:{width:1600,height:1000},deviceScaleFactor:2})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{NOSAVE=true;S.root=['金'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.bt=1;S.xp.cult=xpT('cult')[24]+Math.round((xpT('cult')[25]-xpT('cult')[24])*.6);recalc()});
for(const k of ['cult','ti','fa','shen','herb','wood','mine','alch','forge']){const r=await p.evaluate(k=>{S.act=null;S.view=k;start(ACT[k][0].id);force=true;render();const h=document.querySelector('#view .sh .lvb'),c=document.querySelector('#view .card');return {h:h&&h.getBoundingClientRect().top,c:c&&c.getBoundingClientRect().top}},k);ck(k+'：等级进度条在卡片上面',r.h!=null&&r.c!=null&&r.h<r.c,r)}
await p.evaluate(()=>{S.act=null;S.view='cult';start('x1');force=true;render()});
const w=()=>p.evaluate(()=>['ap','np','sbpf'].map(i=>parseFloat(document.getElementById(i).style.width)));
await p.waitForTimeout(300);const a=await w();await p.waitForTimeout(900);const c=await w();ck('静坐吐纳三处动作进度条都在走',c.every((v,i)=>v>a[i]),{a,c});
ck('修炼等级条约六成',await p.evaluate(()=>{const e=document.querySelector('#view .lvb .bar i, #view .lvb i');return e&&Math.abs(parseFloat(e.style.width)-60)<3}));
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'修炼进度条-1600.png'});
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
