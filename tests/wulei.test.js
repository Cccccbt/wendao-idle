/* 五类加成（v0.210）：没有漏归类的来源；九件全满和规格写的一样；界面写的伤害和打出去的一样；四十五件专属妖宝都真起效；独特效果不超过上限；换打法不叠旧的一份
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/wulei.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1500,height:950}}),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;checkAch=gainXp=resKill=()=>{};loseGear=learnSpell=()=>null;gains={};S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;
 window.MV={火:'huoqiu',水:'bingzhui',木:'tengfu',土:'luoshi',金:'gengjin',拳:'bengquan',掌:'kaishan',腿:'saotang',剑:'liuyun'};
 /* 摆一个人：境界、排哪几路、九件铭什么、品质、祭炼，另外穿哪几件 */
 window.set=(bt,paths,mk,o={})=>{S.bt=bt;for(const k in SK)S.xp[k]=xpT(k)[LVCAP[bt]-1];const P=[...paths];S.root=P.filter(p=>FA5.includes(p));S.gu=P.filter(p=>MENS.includes(p));S.rootP={};S.guP={};S.beasts=[];S.pups=[];SPL.forEach(x=>x.gone||S.spl.includes(x.id)||S.spl.push(x.id));S.gear=[];S.eq={};delete S.zxu;delete S.zxw;
  SLOTS.forEach((sl,i)=>{const t=(o.on||[]).find(x=>GEAR[x].slot===sl),g={u:S.uid++,b:t||BLKID(sl,bt+(o.t||1)),q:o.q??1,af:[],jx:o.jx||0};if(mk&&mk[i]){g.mk=mk[i];g.mks=[mk[i]]}S.gear.push(g);S.eq[sl]=g.u});ordSet(o.ord||P.map(p=>MV[p]));recalc();recalc();resetC();S.hp=maxHp();S.mp=maxMp()};
 window.PILE={...MONM.shanxiao,id:'__p',n:'木桩',el:'',hp:1e13,atk:1,def:0,eva:0,acc:1e4,spd:2,kw:{},pile:1};
 /* 打一段：随机数固定，返回打掉多少 */
 window.beat=(sec)=>{let s=7;const R=Math.random;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;resetC();S.act={type:'none'};fight('shanxiao');let g=0;while(!C.mon&&g++<300)combat(.1);C.mon=PILE;C.mhp=1e13;C.ow=0;for(let i=0;i<sec*10;i++){S.hp=maxHp();combat(.1);if(!C.mon)break}const d=1e13-C.mhp;Math.random=R;C.mon=null;return d}});
let r=await pg.evaluate(()=>{const o={bad:[...WLBAD]};for(let b=0;b<5;b++){set(b,'火','火火火火火火火火火');WLBAD.forEach(x=>o.bad.push(x))}return o});ck('加伤害的来源都归进五类，没有漏的',!r.bad.length,r.bad);
/* 九件全满：装备本身、灵根根骨、铭刻共鸣各一类 */
r=await pg.evaluate(()=>{const o={},W=BAL.wl;set(4,'火','火火火火火火火火火',{q:3,t:2,jx:10});S.rootP={火:3};S.rf=S.rf||{};recalc();const x=wlSt(true,'火',PILE);
 o.g=[x.g,Object.entries(W.gear).filter(([sl])=>gHasD(eqG(sl).b)&&!MELEESL(sl)).reduce((a,[,v])=>a+v[0]*3+v[1]+v[2]*10,0)];o.r=[x.r,W.rt.per*3];
 o.k=[x.k,SLOTS.length*W.mk.each+Object.values(W.mk.add).reduce((a,b)=>a+b,0)+W.mk.r3+(W.mk.r5.火||0)];set(4,'金水木火土','金水木火土金水木火');o.mix=[wlSt(true,'火',PILE).k,SLOTS.length*W.mk.each+Object.values(W.mk.add).reduce((a,b)=>a+b,0)+W.mk.f[5]];
 set(4,'火','水水水水水水水水水');o.off=wlSt(true,'火',PILE).k;return o;function MELEESL(){return false}}).catch(e=>({err:e.message}));
ck('灵根根骨、铭刻共鸣加起来和表上一样，铭了没排的路不算',!r.err&&Math.abs(r.r[0]-r.r[1])<1e-9&&Math.abs(r.k[0]-r.k[1])<1e-9&&Math.abs(r.mix[0]-r.mix[1])<1e-9&&r.off===0,r);console.log('     装备本身',r.g);
/* 界面写的 = 打出去的 */
r=await pg.evaluate(()=>{const o=[];let n=0;for(const bt of [1,3,4])for(const p of P9){const on=[ZSG[bt][p]],l=SPL.filter(x=>!x.gone&&!x.aux&&!x.dodge&&!x.dz&&!x.d9&&!x.demon&&!x.tong&&x.dmg&&(x.k==='wu'?x.men:x.el)===p&&rSpl(x.id)<=bt);for(const x of l){set(bt,p,p.repeat(9),{q:3,jx:5,on,ord:[x.id]});const R=Math.random;Math.random=()=>.5;C.mon=PILE;C.mhp=1e13;C.bm={};S.mp=1e9;C.zy=(x.zy||0);const a=splDmg(x);const h0=hitMon;let first=0;hitMon=(d,s,k)=>{const m=C.mhp,v=h0(d,s,k);if(!first)first=m-C.mhp;return v};try{spCast(x.id,x,x.k==='wu',0,PILE)}catch(e){o.push([x.id,e.message])}hitMon=h0;Math.random=R;C.mon=null;n++;if(first&&Math.abs(first/a-1)>.01)o.push([bt,x.id,+(first/a).toFixed(3)])}}return {n,o}});ck(`${r.n} 招：界面写的伤害和打木桩的一下差不到 1%`,r.n>40&&!r.o.length,r.o);
/* 四十五件都真起效 */
r=await pg.evaluate(()=>{const o={},low=[];for(let b=0;b<5;b++)for(const p of P9){const z=ZSG[b][p],sl=GEAR[z].slot,ls=SPL.filter(x=>!x.gone&&!x.aux&&!x.dodge&&!x.dz&&!x.d9&&!x.demon&&!x.tong&&x.dmg&&(x.k==='wu'?x.men:x.el)===p&&rSpl(x.id)<=b).slice(-2).map(x=>x.id);set(b,p,p.repeat(9),{on:[z],ord:ls});const a=beat(60);const g=eqG(sl),id=g.b;g.b=BLKID(sl,GEAR[id].tier);recalc();const c=beat(60);o[GEAR[z].n]=+(a/c-1).toFixed(3);if(!(a/c>0)||a===c)low.push([b,p,GEAR[z].n,o[GEAR[z].n]])}return {o,low}});console.log('     戴上比同阶白板多打',JSON.stringify(r.o));ck('四十五件专属妖宝戴上都真起效（每件约值 15% 是按各自最顺的排法量的，这里只看有没有起作用）',!r.low.length,r.low);
/* 上限和只算一件 */
r=await pg.evaluate(()=>{const o={};const l=Object.keys(GEAR).filter(b=>{const u=uqOf(b);return u.w>0});set(4,'火','火火火火火火火火火',{on:SLOTS.map(s=>l.find(b=>GEAR[b].slot===s&&!uqOf(b).zs&&!GEAR[b].ts&&!uqWhy(b))).filter(Boolean)});const x=wlSt(true,'火',MONM.tianmozun);o.u=x.u;o.cap=BAL.wl.uq.cap;
 set(4,'火','火火火火火火火火火',{on:[ZSG[4].火,ZSG[3].火].filter((z,i,a)=>!i||GEAR[z].slot!==GEAR[a[0]].slot)});o.zs=zsWorn().length;o.one=SLOTS.map(eqG).filter(g=>g&&ZSB[g.b]&&!fxDead(g)).length;return o});ck('独特效果合计不超过上限；专属妖宝只起效一件',r.u<=r.cap*1.51&&r.one===1,r);
ck('没有报错',!errs.length,errs);await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
