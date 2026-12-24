// 熟稔：等级、经验条、升级提示；上限 99，前 30 级节奏和好处与旧版一致；技艺到顶后多出来的经验折成熟稔。界面数字统一两位小数
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,1500))};
for(const [nm,w,h] of [['电脑',1600,1000],['手机',390,844]]){const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:process.env.SHOT?2:1})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{NOSAVE=true;const hi=setInterval(()=>{},1e9);for(let i=0;i<=hi;i++)clearInterval(i);S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.meta.lastVer=VERSION;$('#modal').hidden=true;
const o={},a=ACT.alch[0];o.lv=[0,1,3,4,15,16,899,900,5000,MLT[99]-1,MLT[99],1e7].map(n=>{S.mast[a.id]=n;const m=mastP(a.id);return [mlv(a.id),+(m.cur/a.xp).toFixed(3),+(m.need/a.xp).toFixed(3),m.full]});
o.old=[];for(let n=0;n<=900;n++)if(mlvOf(n)!==Math.floor(Math.sqrt(n)))o.old.push(n);o.mono=MLT.every((v,l)=>!l||v>MLT[l-1]&&mSpd(l)>mSpd(l-1)&&mBurnCut(l)>mBurnCut(l-1))&&MLT.slice(2).every((v,i)=>v-MLT[i+1]>=MLT[i+1]-MLT[i]);o.top=[mSpd(30),mSpd(99),mBurnCut(30),mBurnCut(99),MLT[99]].map(x=>+x.toFixed(4));
for(const i in a.in)S.bank[i]=1e6;const logs=()=>S.log?JSON.stringify(S.log):$('#log').textContent,cnt=()=>(document.body.innerHTML+logs()).split('熟稔升到 4 级').length-1;const L0=log,seen=[];log=(t,c)=>{seen.push(t);L0(t,c)};
S.mast[a.id]=15;complete(a);o.up=seen.filter(t=>/熟稔升到 4 级/.test(t)).length;complete(a);o.once=seen.filter(t=>/熟稔升到/.test(t)).length;S.mast[a.id]=15;gains={xp:{},items:{}};complete(a);gains=null;o.off=seen.filter(t=>/熟稔升到/.test(t)).length;o.n=S.mast[a.id];log=L0;

// 技艺到顶：多出来的经验折熟稔；没到顶不折；跨过上限的那一次只折多出来的部分；99 级、修为、帮手、丢材料的动作
const H=ACT.herb[0],ov=(k,x,f)=>{S.xp[k]=x;const n0=S.mast[H.id]||0,x0=S.xp[k],a1=k==='cult'?ACT.cult.find(q=>!q.in):H;const m0=S.mast[a1.id]||0;(f||complete)(a1);return +((S.mast[a1.id]||0)-m0).toFixed(4)};const g=axp(H)*xpMul('herb');
const cp=XPT[lvCap('herb')]-1;o.ov={no:ov('herb',0),cap:ov('herb',cp),half:ov('herb',cp-g/2),want:+(1+.5*xpMul('herb')).toFixed(4),wh:+(1+.25*xpMul('herb')).toFixed(4),cult:ov('cult',cultCap()),wc:+(1+.5*xpMul('cult')).toFixed(4),pup:ov('herb',cp,q=>complete(q,{kind:'labor',tier:1,dur:100,job:q.id}))};S.bt=4;o.ov.top=ov('herb',XPT[98]);o.ov.x99=S.xp.herb===XPT[98];S.xp.herb=cp;S.bt=0;S.xp.herb=XPT[lvCap('herb')]-1;const E=effA(H);o.eff=[+E.mE.toFixed(4),o.ov.want];S.xp.herb=0;S.xp.cult=0;
S.xp.alch=XPT[12];S.mast[a.id]=137;S.view='alch';force=true;render(true);const c=document.querySelector(`[data-aid="${a.id}"]`),m=c.querySelector('.mast');o.card=m.textContent;o.c1=n2(16*a.xp);o.c2=fmt(23*a.xp);const bi=m.querySelector('.bar i');o.w=bi.style.width;o.over=c.scrollWidth-c.clientWidth;
o.tip=tipOf('act:'+a.id).replace(/<[^>]+>/g,' ');o.n2=[n2(3),n2(2.1),n2(1234.567),n2(-.5),n2(.001),n2(2.999),pct(.7),pct(.0125),pct(.29),sp1(.05),sp1(-.125)];return o});
ck(nm+' 前 30 级节奏不变，上限 99',JSON.stringify(r.lv)==='[[0,0,1,false],[1,0,3,false],[1,2,3,false],[2,0,5,false],[3,6,7,false],[4,0,9,false],[29,58,59,false],[30,0,61,false],'+JSON.stringify(r.lv.slice(8)).slice(1)&&!r.old.length&&r.mono&&r.lv[8][0]>50&&r.lv[8][0]<70&&r.lv[9][0]===98&&r.lv[10][0]===99&&r.lv[11][3]===true,[r.lv,r.old,r.mono]);
ck(nm+' 好处：30 级不变，99 级略高',JSON.stringify(r.top.slice(0,4))==='[0.15,0.1983,0.45,0.5535]'&&r.top[4]>3e4&&r.top[4]<4e4,r.top);
ck(nm+' 到顶后多出来的经验折熟稔',r.ov.no===1&&r.ov.cap===r.ov.want&&Math.abs(r.ov.half-r.ov.wh)<.002&&r.ov.cult===r.ov.wc&&r.ov.pup===+(1+(r.ov.want-1)/2).toFixed(4)&&r.ov.top>1&&r.ov.x99&&r.eff[0]===r.eff[1],[r.ov,r.eff]);
ck(nm+' 升级只说一次，离线不说',r.up===1&&r.once===1&&r.off===1&&r.n===16,r);
ck(nm+' 卡片有等级、进度和进度条',r.card.includes(`熟稔 11 级 · ${r.c1}/${r.c2}`)&&Math.abs(parseFloat(r.w)-16/23*100)<.1&&r.over<=0,r);
ck(nm+' 悬停写等级与经验',r.tip.includes(`等级 11 / 99 · ${r.c1} / ${r.c2} 经验`)&&/用时 -5\.50%/.test(r.tip),r.tip);
ck(nm+' 两位小数',JSON.stringify(r.n2)===JSON.stringify(['3','2.10','1,234.57','-0.50','0','3','70%','1.25%','29%','+5%','-12.50%']),r.n2);
if(process.env.SHOT){await p.waitForTimeout(300);await p.screenshot({path:process.env.SHOT+`熟稔经验条-${nm}.png`});if(w>1000){await p.locator('[data-aid]').first().hover();await p.waitForTimeout(700);await p.screenshot({path:process.env.SHOT+'熟稔悬停.png'})}}
ck(nm+' 无报错',!er.length,er)}
await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
