/* 伤害图里专属妖宝那份（v0.223）：并进招式的从招式里拆出来单列，合计一分不多一分不少；只加快出手、省消耗的写明不单独算；炼气五件的数和悬停
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/zxfd.test.js；SHOT=目录/ 存截图 */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1500,height:950},deviceScaleFactor:process.env.SHOT?2:1}),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok&&!process.env.V?'':JSON.stringify(x))};pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;checkAch=()=>{};S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;
 window.MV={火:'huoqiu',水:'bingzhui',木:'tengfu',土:'luoshi',金:'gengjin',拳:'bengquan',掌:'kaishan',腿:'saotang',剑:'liuyun'};
 window.set=(bt,paths,on,ord)=>{S.bt=bt;for(const k in SK)S.xp[k]=xpT(k)[LVCAP[bt]-1];const P=[...paths];S.root=P.filter(p=>FA5.includes(p));S.gu=P.filter(p=>MENS.includes(p));S.rootP={};S.guP={};S.beasts=[];S.pups=[];SPL.forEach(x=>x.gone||S.spl.includes(x.id)||S.spl.push(x.id));S.gear=[];S.eq={};
  SLOTS.forEach(sl=>{const g={u:S.uid++,b:on.find(x=>GEAR[x].slot===sl)||BLKID(sl,bt+1),q:0,af:[],jx:0};S.gear.push(g);S.eq[sl]=g.u});ordSet(ord||P.map(p=>MV[p]));recalc();recalc();resetC();S.hp=maxHp();S.mp=maxMp()};
 window.run=n=>{let d=0,zx=0,zk={},gap=0;for(let i=0;i<n;i++){const r=dpFight(i*7919+17),s=Object.values(r.by).reduce((a,b)=>a+b,0),q=Object.values(r.zk).reduce((a,b)=>a+b,0);gap=Math.max(gap,Math.abs(s/r.d-1),Math.abs(q-r.by.zx)/r.d);d+=r.d;zx+=r.by.zx;for(const k in r.zk)zk[k]=(zk[k]||0)+r.zk[k]}for(const k in zk)zk[k]/=d;return {d:d/n,zx:zx/d,zk,gap}}});
/* 四十五件：合计对得上，有伤害的都单列得出来 */
const r=await pg.evaluate(()=>{const o=[],P=['火','水','木','土','金','拳','掌','腿','剑'];for(let b=0;b<5;b++)for(const p of P){const id=ZSG[b][p],k=ZXID[id];
  /* 幽火要放别的才炸，火灵心、露珠要灵力紧，残影和石纹要垫战法：各配一招别的，灵力战意照实 */set(b,p+(p==='火'?'拳':''),[id],p==='火'&&b!==3?[MV.火]:undefined);
  const w=run(6);let sh=0,real=0;if(zxIn(k)){const f=zxWorn,W=run(30);zxWorn=()=>[];const n=run(30);zxWorn=f;sh=W.zk[k]||0;real=1-n.d/W.d}o.push({n:GEAR[id].n,k,zx:w.zx,only:Object.keys(w.zk).every(x=>x===k),gap:w.gap,sh,real,in:zxIn(k),fast:!!ZXFAST[k]})}return o});
ck('每招占比加起来就是全部，妖宝那份只记在戴着的那件名下',r.length===45&&r.every(x=>x.gap<1e-9&&x.only),r.filter(x=>x.gap>=1e-9||!x.only));
ck('四十一件都有单列的伤害，四件只加快出手、省消耗的没有',r.filter(x=>x.fast).length===4&&r.every(x=>x.fast?x.zx===0:x.zx>0),r.filter(x=>x.fast?x.zx:!x.zx).map(x=>x.n));
console.log(r.filter(x=>x.in).map(x=>`     ${x.n} 图上 ${(x.sh*100).toFixed(1)}%，摘掉少打 ${(x.real*100).toFixed(1)}%`).join('\n'));
/* 冰甲两拳并一拳、露珠还省灵力，图上只算伤害那份，不和摘掉比 */
ck('并进招式的：图上占几成和摘掉少打几成差不到 3 个百分点',r.filter(x=>x.in&&!['armor','dew','blood'].includes(x.k)).every(x=>Math.abs(x.sh-x.real)<.03),r.filter(x=>x.in&&Math.abs(x.sh-x.real)>=.03));
/* 炼气五件的数，悬停和一句话都跟着 */
const t=await pg.evaluate(()=>[['fox',/25%/],['ice',/75%/],['stone',/180%/],['fang',/满 3 颗/],['tear',/180%/]].filter(([k,re])=>!re.test(zxTxt(k))||!re.test(TIPS.zx(k).replace(/<[^>]+>/g,' ').replace(/满\s+/,'满 '))).map(x=>[x[0],zxTxt(x[0])]));
ck('炼气五件写的是新数',!t.length,t);
/* 界面 */
const show=async(b,p,on,nm)=>{await pg.evaluate(([b,p,on])=>{set(b,p,on);S.act=null;C.mon=null;S.view='combat';force=dirty=true;/* 还没算好时也要画得出来 */DPC={k:'',r:null};render();ordDmg(ordSim())},[b,p,on]);for(let i=0;i<40&&!(await pg.evaluate(()=>!!ordDpsNow()));i++)await pg.waitForTimeout(100);
 const o=await pg.evaluate(()=>{const e=document.createElement('div');e.innerHTML=ordDmg(ordSim());const c=e.querySelector('.dmk.m-zx');return {b:c&&c.querySelector('b').textContent,t:c&&c.outerHTML.replace(/&#10;/g,'\n'),bars:e.querySelectorAll('.dmb u.m-zx').length}});return o};
let u=await show(0,'剑',['zs_jian1']);ck('剑穗：妖宝那格有占比，柱子里有同色一截',/^\d+%$/.test(u.b)&&parseInt(u.b)>3&&/青翎剑穗：占全部伤害/.test(u.t)&&/招式多打/.test(u.t)&&u.bars>0,u);
u=await show(4,'剑',['zs_jian5']);ck('星陨剑穗：写「不单独算伤害」',u.b==='—'&&/不单独算伤害/.test(u.t),u);
u=await show(1,'拳火',['zs_quan2','zs_huo2']);ck('戴两件各写一行',/鸦火珠：占全部伤害/.test(u.t)&&/灰鬃拳扣：.*不单独算伤害/.test(u.t),u);
ck('无报错',!errs.length,errs);await br.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
