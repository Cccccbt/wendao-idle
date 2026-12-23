// 熟稔按技艺经验的样子显示：等级、本级进度、升级提示；升级节奏与好处不变。界面数字统一两位小数
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,1500))};
for(const [nm,w,h] of [['电脑',1600,1000],['手机',390,844]]){const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:process.env.SHOT?2:1})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{NOSAVE=true;const hi=setInterval(()=>{},1e9);for(let i=0;i<=hi;i++)clearInterval(i);S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.meta.lastVer=VERSION;$('#modal').hidden=true;
const o={},a=ACT.alch[0];o.lv=[0,1,3,4,15,16,899,900,5000].map(n=>{S.mast[a.id]=n;const m=mastP(a.id);return [mlv(a.id),m.cur,m.need,m.full]});
for(const i in a.in)S.bank[i]=1e6;const logs=()=>S.log?JSON.stringify(S.log):$('#log').textContent,cnt=()=>(document.body.innerHTML+logs()).split('熟稔升到 4 级').length-1;const L0=log,seen=[];log=(t,c)=>{seen.push(t);L0(t,c)};
S.mast[a.id]=15;complete(a);o.up=seen.filter(t=>/熟稔升到 4 级/.test(t)).length;complete(a);o.once=seen.filter(t=>/熟稔升到/.test(t)).length;S.mast[a.id]=15;gains={xp:{},items:{}};complete(a);gains=null;o.off=seen.filter(t=>/熟稔升到/.test(t)).length;o.n=S.mast[a.id];log=L0;
S.xp.alch=XPT[12];S.mast[a.id]=137;S.view='alch';force=true;render(true);const c=document.querySelector(`[data-aid="${a.id}"]`),m=c.querySelector('.mast');o.card=m.textContent;const bi=m.querySelector('.bar i');o.w=bi.style.width;o.over=c.scrollWidth-c.clientWidth;
o.tip=tipOf('act:'+a.id).replace(/<[^>]+>/g,' ');o.n2=[n2(3),n2(2.1),n2(1234.567),n2(-.5),n2(.001),n2(2.999),pct(.7),pct(.0125),pct(.29),sp1(.05),sp1(-.125)];return o});
ck(nm+' 升级节奏不变',JSON.stringify(r.lv)==='[[0,0,1,false],[1,0,3,false],[1,2,3,false],[2,0,5,false],[3,6,7,false],[4,0,9,false],[29,58,59,false],[30,0,0,true],[30,0,0,true]]',r.lv);
ck(nm+' 升级只说一次，离线不说',r.up===1&&r.once===1&&r.off===1&&r.n===16,r);
ck(nm+' 卡片有等级、进度和进度条',/熟稔 11 级 · 16\/23/.test(r.card)&&Math.abs(parseFloat(r.w)-16/23*100)<.1&&r.over<=0,r);
ck(nm+' 悬停写等级与经验',/等级 11 \/ 30 · 16 \/ 23 经验/.test(r.tip)&&/用时 -5\.50%/.test(r.tip),r.tip);
ck(nm+' 两位小数',JSON.stringify(r.n2)===JSON.stringify(['3','2.10','1,234.57','-0.50','0','3','70%','1.25%','29%','+5%','-12.50%']),r.n2);
if(process.env.SHOT){await p.waitForTimeout(300);await p.screenshot({path:process.env.SHOT+`熟稔经验条-${nm}.png`});if(w>1000){await p.locator('[data-aid]').first().hover();await p.waitForTimeout(700);await p.screenshot({path:process.env.SHOT+'熟稔悬停.png'})}}
ck(nm+' 无报错',!er.length,er)}
await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
