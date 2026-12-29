// 熟练度：独立的经验值，按表查等级，上限 99；做一次加若干，高级动作给得多；技艺到顶后多出来的经验折进来；老存档换算。界面数字统一两位小数
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,1500))};
for(const [nm,w,h] of [['电脑',1600,1000],['手机',390,844]]){const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:process.env.SHOT?2:1})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{NOSAVE=true;const hi=setInterval(()=>{},1e9);for(let i=0;i<=hi;i++)clearInterval(i);S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.meta.lastVer=VERSION;$('#modal').hidden=true;
const o={},a=ACT.alch[0],G=mGain(a);o.lv=[0,9,10,39,40,MXT[30]-1,MXT[30],MXT[99]-1,MXT[99],1e9].map(x=>{S.mxp[a.id]=x;const m=mastP(a.id);return [mlv(a.id),m.cur,m.need,m.full]});
o.mono=MXT.every((v,l)=>!l||v>MXT[l-1]&&mSpd(l)>mSpd(l-1)&&mBurnCut(l)>mBurnCut(l-1))&&MXT.slice(2).every((v,i)=>v-MXT[i+1]>=MXT[i+1]-MXT[i]);o.top=[mSpd(30),mSpd(99),mBurnCut(30),mBurnCut(99),MXT[99]].map(x=>+x.toFixed(4));
// 每次给多少：同一门里等级和用时都更高的，给得更多；工具、傀儡、关隘不给
o.gain=[];for(const k in ACT)for(const x of ACT[k]){if(x.tool||x.pup||x.stg||x.sp){if(mGain(x))o.gain.push(x.id);continue}if(!(mGain(x)>0))o.gain.push(x.id);for(const y of ACT[k])if(!(y.tool||y.pup||y.stg||y.sp)&&y.lv>=x.lv+20&&y.t>=x.t&&mGain(y)<=mGain(x))o.gain.push(x.id+'>'+y.id)}
// 老存档：次数换成经验值，等级不降，次数还在
o.mig=[];for(const x of Object.values(ALLACT)){if(!mGain(x))continue;for(const n of [1,37,899,900,5000]){const O={mast:{[x.id]:n,f_x:3},st:{}};migMxp(O);if(mlvOf(O.mxp[x.id])<Math.min(30,Math.floor(Math.sqrt(n)))||O.mast||O.st.acts[x.id]!==n||'f_x' in O.mxp)o.mig.push(x.id+n)}}
for(const i in a.in)S.bank[i]=1e6;const L0=log,seen=[];log=(t,c)=>{seen.push(t);L0(t,c)};const up=()=>seen.filter(t=>/熟练度升到/.test(t)).length;
S.mxp[a.id]=MXT[4]-1;complete(a);o.up=seen.filter(t=>/熟练度升到 4 级/.test(t)).length;complete(a);o.once=up();S.mxp[a.id]=MXT[4]-1;gains={xp:{},items:{}};complete(a);gains=null;o.off=up();o.n=S.mxp[a.id]===MXT[4]-1+G;log=L0;
// 技艺到顶：每个境界的上限都算；没到顶不折；跨过上限的那一次只折多出来的部分；修为、帮手也折；只加到正在做的动作
const H=ACT.herb[0],gh=mGain(H),d=(a1,f)=>{const m0=S.mxp[a1.id]||0;(f||complete)(a1);return (S.mxp[a1.id]||0)-m0},eq=(x,y)=>Math.abs(x-y)<1e-6,C1=ACT.cult.find(q=>!q.in);o.ov=[];
for(let b=0;b<5;b++){S.bt=b;const cp=lvCap('herb')>=99?XPT[98]:XPT[lvCap('herb')]-1;S.xp.herb=0;if(!eq(d(H),gh))o.ov.push(b+'没到顶');const g=()=>axp(H)*xpMul('herb');
S.xp.herb=cp;const want=gh*(1+.5*xpMul('herb')),E=effA(H);if(!eq(d(H),want)||!eq(E.mE,want)||S.xp.herb!==cp)o.ov.push(b+'到顶');S.xp.herb=cp-g()/2;if(Math.abs(d(H)-gh*(1+.25*xpMul('herb')))>1e-3)o.ov.push(b+'跨过');
S.xp.herb=cp;if(!eq(d(H,q=>complete(q,{kind:'labor',tier:1,dur:100,job:q.id})),gh*(1+.25*xpMul('herb'))))o.ov.push(b+'帮手');
S.xp.cult=cultCap();if(!eq(d(C1),mGain(C1)*(1+.5*xpMul('cult'))))o.ov.push(b+'修为')}
o.other=Object.keys(S.mxp).filter(k=>![H.id,C1.id,a.id].includes(k));S.bt=0;S.xp.herb=S.xp.cult=0;
S.mxp[a.id]=1370;
S.xp.alch=XPT[12];S.view='alch';force=true;render(true);const c=document.querySelector(`[data-aid="${a.id}"]`),m=c.querySelector('.mast');o.card=m.textContent;const bi=m.querySelector('.bar i');o.w=bi.style.width;o.over=c.scrollWidth-c.clientWidth;
o.tip=tipOf('act:'+a.id).replace(/<[^>]+>/g,' ');o.n2=[n2(3),n2(2.1),n2(1234.567),n2(-.5),n2(.001),n2(2.999),pct(.7),pct(.0125),pct(.29),sp1(.05),sp1(-.125)];return o});
ck(nm+' 按经验表查等级，上限 99',JSON.stringify(r.lv.slice(0,7))==='[[0,0,10,false],[0,9,10,false],[1,0,30,false],[1,29,30,false],[2,0,50,false],[29,589,590,false],[30,0,610,false]]'&&r.lv[7][0]===98&&r.lv[8][0]===99&&r.lv[9][3]===true&&r.mono,[r.lv,r.mono]);
ck(nm+' 高级动作一次给得多',!r.gain.length,r.gain);ck(nm+' 老存档等级不降，次数还在',!r.mig.length,r.mig.slice(0,20));
ck(nm+' 好处：30 级不变，99 级略高',JSON.stringify(r.top.slice(0,4))==='[0.15,0.1983,0.45,0.5535]'&&r.top[4]>8e5&&r.top[4]<1e6,r.top);
ck(nm+' 五个境界到顶后多出来的经验都折进正在做的动作',!r.ov.length&&!r.other.length,[r.ov,r.other]);
ck(nm+' 升级只说一次，离线不说',r.up===1&&r.once===1&&r.off===1&&r.n,r);
ck(nm+' 卡片有等级、进度和进度条',r.card.includes('熟练度 11 级 · 160/230')&&Math.abs(parseFloat(r.w)-16/23*100)<.1&&r.over<=0,r);
ck(nm+' 悬停写等级与经验',r.tip.includes('等级 11 / 99 · 160 / 230 经验')&&/用时 -5\.50%/.test(r.tip),r.tip);
ck(nm+' 两位小数',JSON.stringify(r.n2)===JSON.stringify(['3','2.10','1,234.57','-0.50','0','3','70%','1.25%','29%','+5%','-12.50%']),r.n2);
if(process.env.SHOT){await p.waitForTimeout(300);await p.screenshot({path:process.env.SHOT+`熟练度条-${nm}.png`});if(w>1000){await p.locator('[data-aid]').first().hover();await p.waitForTimeout(700);await p.screenshot({path:process.env.SHOT+'熟练度悬停.png'})}}
ck(nm+' 无报错',!er.length,er)}
await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
