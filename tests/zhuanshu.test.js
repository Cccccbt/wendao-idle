/* 专属妖宝的新打法（规格 53）：火修五件
   狐火珠攒团咬人、鸦火珠跟着灼烧啄、火灵心扣气血放火法、幽泉火珠攒满再炸、金乌炎珠升日头扑击；别处火系加成再多，写的百分数也不变；不戴时什么都不变；文字没有空数
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/zhuanshu.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage(),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.tested=3;const o={},near=(a,b,e=1.5)=>Math.abs(a-b)<=e;
 S.bt=3;S.root=['火'];for(const k in SK)S.xp[k]=XPT[78];S.beasts=[];S.pups=[];S.food=null;S.gu=[];S.spl=[...new Set([...S.spl,'huoqiu','sanmei','aux_huo'])];
 const R=Math.random,M=MONM.yanmo,evs=()=>FX.filter(e=>e.k==='zx').map(e=>e.e);
 /* 穿上 id，站到打不死的炎魔面前；暴击、闪避都关掉 */
 const on=(id,...more)=>{S.gear=[];S.eq={};for(const b of [id,...more].filter(Boolean)){const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[GEAR[b].slot]=u}S.spells=['huoqiu'];S.spn=null;recalc();S.hp=maxHp();S.mp=maxMp();S.act={sk:'combat',id:M.id};resetC();C.mon=M;C.mhp=1e12;C.bm={t:0,ar:0,sh:0,cast:null,ph:1,nc:0,ns:0};C.wm={};FX.length=0;GAINS0=null;return zxC()};
 let GAINS0;const lost=f=>{const h=C.mhp;Math.random=()=>.999;f();Math.random=R;return h-C.mhp};
 const ev=k=>FX.filter(e=>e.k==='zx'&&e.e===k);
 /* 一下打多少：上一招 1000 的 v */
 const pure=k=>1000*ZXV[k].v;
 /* 狐火珠 */
 let z=on('yb_huzhu');z.d=1000;for(let i=0;i<5;i++)zxBoom();o.fox=[z.fox.length,z.fox.map(f=>f.i).join()];zxTick(1.9);const f0=C.mhp;const fl=lost(()=>zxTick(.2));o.foxHit=[fl,3*hitOf(pure('fox'))];o.foxN=z.fox.map(f=>f.n).join();C.mon=null;const n0=JSON.stringify(z.fox);zxTick(5);o.foxKeep=n0===JSON.stringify(z.fox);C.mon=M;for(let i=0;i<60;i++)zxTick(.2);o.foxEnd=z.fox.length;
 function hitOf(d){const h=C.mhp,q=[HITSP,HITMEN,HITCAT];HITSP=null;HITMEN='';HITCAT='量';Math.random=()=>.999;hitMon(d,'fa',{});Math.random=R;[HITSP,HITMEN,HITCAT]=q;const x=h-C.mhp;C.mhp=h;return x}
 /* 鸦火珠：头一次点着啄一口，妖兽每次出手再啄 */
 z=on('zs_huo2');z.d=1000;C.burn=4;C.burnN=1;o.crow=[lost(()=>zxPeck()),hitOf(pure('crow')*4)];C.burn=0;o.crow0=lost(()=>zxPeck());C.burnN=0;FX.length=0;lost(()=>{HITSP=null;hitMon(1,'fa',{burn:1})});o.crowLit=ev('lit').length||(Math.random=()=>0,hitMon(1,'fa',{burn:1}),Math.random=R,ev('lit').length);
 C.mhp=1;C.burn=5;Math.random=()=>.999;const hp0=S.hp;monHit(M,1);Math.random=R;o.crowKill=[C.mhp<=0,S.hp===hp0];
 /* 火灵心 */
 z=on('yb_huoxin');const sp=SPLM.huoqiu;S.mp=0;const h0=S.hp;o.pay=[zxPay(sp,10),near(h0-S.hp,maxHp()*.06,1e-6),z.cd,near(zxMul(sp),1+ZXV.blood.v,1e-9),zxPay(sp,10)];zxDone(sp);o.payEnd=[zxMul(sp),z.pay];zxGap(99);S.hp=maxHp()*.6;o.payLow=zxPay(sp,10);S.hp=maxHp();S.mp=99;o.payRich=zxPay(sp,10);
 S.mp=0;z.cd=0;C.oi=0;FX.length=0;for(let i=0;i<200&&!ev('blood').length;i++)ordGo({mon:M}.mon);o.payReal=ev('blood').length;
 /* 幽泉火珠 */
 on('');const cap0=stCap('火');z=on('zs_huo4');z.d=1000;o.cap=stCap('火')-cap0;C.burn=7;zxCast(SPLM.aux_huo);o.g7=C.burn;C.burn=8;zxCast(sp);o.gFire=C.burn;const e8=hitOf(pure('ghost'));o.ghost=[lost(()=>zxCast(SPLM.aux_huo)),e8,C.burn];C.burn=10;const e10=hitOf(pure('ghost')*100/64);o.ghost10=[lost(()=>zxCast(SPLM.aux_huo)),e10];C.burn=cap0+2;C.burnN=1;FX.length=0;Math.random=()=>0;hitMon(1,'fa',{burn:3});Math.random=R;o.gNoPop=[C.burn>=cap0+2,FX.some(e=>/灼爆/.test(e.v))];
 /* 金乌炎珠 */
 z=on('zs_huo5');z.d=1000;for(let i=0;i<6;i++)zxDone(sp);o.sun=[z.sun,C.burn];o.sunHit=[lost(()=>{for(let i=0;i<81;i++)zxTick(.1)}),hitOf(pure('sun'))];zxDone(SPLM.aux_huo);o.sunAux=z.sun;const wu=Object.values(SPLM).find(x=>x.k==='wu'&&!x.aux);zxDone(wu);o.sunDn=z.sun;zxDone(wu);o.sunLo=z.sun;zxDone(sp);zxDone(sp);const s2=z.sun;zxDone(sp,1);zxDone(wu,1);o.sunMiss=[s2,z.sun];
 /* 换一只：日头不落，灼烧要等头一招出手 */{const c0=C.mon;C.mon=null;C.mhp=0;C.resp=0;C.ow=0;for(let i=0;i<60&&!C.mon;i++)combat(.1);o.sunNew=[z.sun,C.burn];zxDone(sp,1);o.sunNew.push(C.burn);C.mon=c0;C.mhp=1e12}
 /* 不折算：再戴一件 +30% 火，还是打上一招的那么多 */
 on('yb_huzhu');const a=B.el_火||0;z=on('yb_huzhu','yb_wuyu');z.d=1000;zxBoom();o.add=[(B.el_火||0)>a,near(lost(()=>zxTick(2.01)),hitOf(1000*ZXV.fox.v))];
 /* 不戴：什么都不发生 */
 z=on('');z.d=1000;C.burn=9;FX.length=0;zxBoom();zxPeck();zxLit();zxCast(SPLM.aux_huo);zxDone(sp);zxTick(9);o.off=[C.burn,FX.length,z.sun,z.fox.length,zxPay(sp,1e9),zxMul(sp)];
 /* 伤害记账：另算一份，不混进法术 */
 z=on('zs_huo2');z.d=1000;C.burn=3;C.fd={};Math.random=()=>.999;zxPeck();Math.random=R;o.fd=Object.keys(C.fd).join();
 /* 文字 */
 o.txt=Object.entries(ZXID).filter(e=>zxP9(e[1])==='火').map(([id,k])=>{on(id);const y=zxC();y.d=1000;C.burn=5;y.fox=[{i:1,t:1,n:3}];y.sun=4;return [k,fxText(GEAR[id].yb),TIPS.zx(k),JSON.stringify(zxFxMe())]});
 return o});
ck('狐火珠：最多三团，再多顶掉最早的；两秒各咬一口；换妖兽不散；咬满五口散去',r.fox[0]===3&&r.fox[1]==='3,4,5'&&Math.abs(r.foxHit[0]-r.foxHit[1])<=3&&r.foxN==='4,4,4'&&r.foxKeep&&r.foxEnd===0,r);
ck('鸦火珠：按灼烧层数啄，没灼烧不啄，头一次点着也啄',Math.abs(r.crow[0]-r.crow[1])<=1&&r.crow[0]>0&&r.crow0===0&&r.crowLit===1,[r.crow,r.crow0,r.crowLit]);
ck('鸦火珠：妖兽抬手被啄死就打不出来',r.crowKill[0]&&r.crowKill[1],r.crowKill);
ck('火灵心：灵力不够扣 6% 气血，伤害加成对，七秒一次',r.pay[0]&&r.pay[1]&&r.pay[2]===7&&r.pay[3]&&!r.pay[4]&&r.payEnd[0]===1&&!r.payEnd[1],[r.pay,r.payEnd]);
ck('火灵心：气血不高于六成不扣，灵力够不扣，真出招时会触发',!r.payLow&&!r.payRich&&r.payReal===1,[r.payLow,r.payRich,r.payReal]);
ck('幽泉火珠：上限多三层，八层前不炸，放火法不炸，放别的全炸，满了不灼爆',r.cap===3&&r.g7===7&&r.gFire===8&&Math.abs(r.ghost[0]-r.ghost[1])<=1&&r.ghost[2]===0&&Math.abs(r.ghost10[0]-r.ghost10[1])<=1&&r.gNoPop[0]&&!r.gNoPop[1],r);
ck('金乌炎珠：四格封顶，灼烧不少于格数，八秒扑一次，辅助招不落，武技落三格',r.sun[0]===4&&r.sun[1]>=4&&Math.abs(r.sunHit[0]-r.sunHit[1])<=1&&r.sunAux===4&&r.sunDn===1&&r.sunLo===0,r);
ck('金乌炎珠：没打中不升也不落；换妖兽日头不落，放出头一招才点着',r.sunMiss.join()==='2,2'&&r.sunNew.join()==='2,0,2',[r.sunMiss,r.sunNew]);
ck('别处火系加成再多，写的百分数也不变',r.add.every(Boolean),r.add);
ck('不戴时什么都不变',JSON.stringify(r.off)==='[9,0,0,0,false,1]',r.off);
ck('伤害单独记一份',r.fd==='火鸦',r.fd);
ck('说明、悬停、状态标签都有字，没有空数',r.txt.every(x=>x.slice(1).every(s=>s&&s.length>20&&!/undefined|NaN|\[object/.test(s))),r.txt);
ck('无报错',!errs.length,errs);await br.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
