/* 战斗日志（v0.201.0）：开着和关着打出来一模一样、每一行的算式对得上、不进存档、离线和推算不记、三处页面都有、手机不溢出。
   用法：仓库根目录开 python3 -m http.server 8765，node tests/blog.test.js（V=1 看每场记了什么） */
const {chromium}=require('playwright');let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c||x===undefined?'':' '+JSON.stringify(x).slice(0,1500)));if(!c)bad++};
const RND=s=>{let a=s;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
(async()=>{const b=await chromium.launch(),errs=[];
const open=async o=>{const c=await b.newContext(o),p=await c.newPage();await p.addInitScript(RND,7);p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8765/?test=1');await p.waitForTimeout(500);await p.evaluate(()=>{if(!TESTMODE)setMode(true)});await p.waitForTimeout(600);
 await p.evaluate(()=>{document.getElementById('modal').hidden=true;S.tested=3;NOSAVE=true;const RAW=JSON.stringify(S);
  window.seed=s=>{let a=s;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
  /* 摆一个人：几路一起就各排一招。bare 脱光、没丹（会打输） */
  window.prep=(bt,ps,o={})=>{S=JSON.parse(RAW);for(const k in C)delete C[k];resetC();recalc();S.root=[];S.gu=[];S.bt=0;seed(3);const g=[];ps.forEach(p=>{tSetup(bt,p);g.push([...S.spells]);S.spells=[]});S.xp.cult=xpT('cult')[LVCAP[bt]-1];recalc();
   if(ps.length>1){const l=g.map(x=>x[0]).filter(Boolean);if(o.aux)SPL.filter(x=>x.aux&&S.root.includes(x.el)).slice(0,2).forEach(x=>{S.spl.push(x.id);l.push(x.id)});ordSet(l)}else S.spells=g[0];
   (o.beast||[]).forEach(id=>{const q={u:S.uid++,sp:id,lv:30,xp:0,tier:1,hp:0,inj:0,role:'fight'};q.hp=bMaxHp(q);S.beasts.push(q)});if(o.pup)S.pups.push({u:S.uid++,kind:'war',tier:3,fight:1});
   if(o.fu){S.fuA=Object.keys(ITEMS).find(i=>ITEMS[i].pw&&ITEMS[i].el==='火');S.bank[S.fuA]=500}
   if(o.bare){S.gear=[];for(const k in S.eq)S.eq[k]=null;S.food=null}
   S.retreat=0;S.time=1000;recalc();S.hp=maxHp();S.mp=maxMp();S.act=null;C.mon=null;S.queue=[]};
  window.foe=(bt,f)=>f==='b'?MAPS[bt].boss:f==='y'?YW[bt].id:MAPS[bt].mons[f];
  /* 直接跑战斗，不等钟 */
  window.go=(id,sec,hx=1)=>{const h=MONM[id].hp;MONM[id].hp*=hx;S.act={sk:'combat',id};resetC();C.resp=0;for(let t=0;t<sec&&S.act;t+=.1){S.time+=.1;combat(.1);if(FX.length>50)FX.length=0}MONM[id].hp=h}});return p};
const p=await open({viewport:{width:1400,height:1000}});
const CASES=[[2,['火'],1,{},1],[2,['金','木','水','火','土'],'b',{aux:1,fu:1,pup:1,beast:['wolf','chan','xukongyao','skel']},30],[3,['拳','掌','腿','剑'],'b',{},30],[3,['水','剑'],'b',{beast:['shigui','bingpo']},20],[4,['土','火'],'y',{},4],[4,['剑','木'],'b',{},20],[2,['剑'],'b',{bare:1},1],[3,['火','木'],'y',{bare:1,beast:['skel','shixie']},1],[4,['拳','掌'],'y',{bare:1},3],[3,['金'],'y',{},5],[1,['木'],2,{},1],[0,['火'],0,{},1]];
const ends=new Set(),keys=new Set();
for(const c of CASES){const r=await p.evaluate(([bt,ps,f,o,hx])=>{const T0=Date.now;Date.now=()=>1.8e12;const run=off=>{prep(bt,ps,o);for(const k in MSTAT)delete MSTAT[k];BL.off=off;const n0=BL.n;seed(11);S.mk=null;try{go(foe(bt,f),90,hx)}finally{BL.off=0}const srt=o=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.keys(o).sort().map(k=>[k,srt(o[k])])):o;/* 第一遍开头几只还没攒够实测，记进存档的先后会差一位，只比内容 */return {s:JSON.stringify(srt(S))+JSON.stringify(C.fd)+C.taken+Math.random(),fs:BL.fs.filter(x=>x.id>n0)}};
  const A=run(1),B=run(0);Date.now=T0;const bad=[],D=document.createElement('div'),keys=new Set();
  B.fs.forEach(f=>{f.rows.forEach(r=>{(r.hits||[]).forEach(h=>{const e=h.b*h.f.reduce((a,x)=>a*x[1],1)-(h.ab||0);h.f.forEach(x=>{keys.add(x[0]);if(!BLF[x[0]])bad.push(['没名字的倍数',x[0]])});if(!h.ys&&Math.abs(e-h.v)>Math.max(2,Math.abs(e)*.005))bad.push(['算式对不上',r.n,h,e])});
    if(r.b){const g=k=>r.f.filter(x=>(x[0]==='cap')===k).reduce((a,x)=>a*x[1],1),e=(r.b*g(false)-(r.ab||0))*g(true),v=(r.in||[]).filter(x=>!x[1]).reduce((a,x)=>a+x[0],0);if(Math.abs(e-v)>2)bad.push(['挨打算式',r,e])}
    const h=blRowH(r,f),t=TIPS.bl(f.id+'.'+r.i);if(!t||/NaN|undefined|Infinity|null/.test(h+t))bad.push(['坏字',h+t]);D.innerHTML=h;if([...D.querySelectorAll('.blc,.bli')].some(x=>!x.querySelector('svg')))bad.push(['没图标',h])});
   if(/NaN|undefined/.test(blHeadH(f)))bad.push(['场头',blHeadH(f)])});
  const L=B.fs[B.fs.length-1],fd=Object.values(C.fd||{}).reduce((a,b)=>a+b,0);
  return {same:A.s===B.s,bad:bad.slice(0,3),n:bad.length,rows:B.fs.reduce((a,f)=>a+f.rows.length,0),none:A.fs.length,ends:B.fs.map(f=>f.end),keys:[...keys],d:L.dealt,fd,tk:L.taken,ct:C.taken,cut:L.cut}},c);
 const n=`境界 ${c[0]} ${c[1].join('')} 对 ${c[2]}`;ok(r.same&&r.none===0,`开关日志，打完的存档逐字一样：${n}`);ok(!r.n&&r.rows>0,`每一行的底子乘倍数等于打出的数，字和图标都在：${n}`,r.bad);
 ok(r.d>=r.fd-2&&r.d<=r.fd*1.05+2&&Math.abs(r.tk-r.ct)<2,`合计和伤害统计、挨打统计对得上：${n}`,r);r.ends.forEach(e=>ends.add(e));r.keys.forEach(k=>keys.add(k));if(process.env.V)console.log(n,r.rows,r.ends.join())}
ok(ends.has('win')&&ends.has('lose'),'赢和输都记到了',[...ends]);ok(['lian','crit','poz','ar','ke','hb','det'].filter(k=>!keys.has(k)).length<=2,'元素链、破绽、骨甲这些倍数都见过',[...keys]);
let r=await p.evaluate(()=>{prep(2,['火']);const n0=BL.n,c0=BL.fs.length;S.act={sk:'combat',id:foe(2,1)};resetC();const e=enc().length;offline(1800,true);document.getElementById('modal').hidden=true;const off=BL.n===n0;S.act=null;C.mon=null;hpFight(5);dpFight(5,20);const sim=BL.n===n0&&BH===null;go(foe(2,1),200);const s=JSON.stringify(S);return {off,sim,fs:BL.fs.length,save:!/"rows"|"hits"/.test(s)&&!('BL' in S)}});
ok(r.off,'离线结算不记');ok(r.sim,'战斗图的推算不记');ok(r.fs<=21,'只留最近几场',r);ok(r.save,'不进存档');
r=await p.evaluate(()=>{prep(2,['火']);BL.off=0;const n0=BL.n;go(foe(2,'b'),3,40);stop();const f=BL.fs[BL.fs.length-1];go(foe(2,'b'),400,1e5);const g=BL.fs.find(x=>x.id===f.id+1);return {e:f.end,n:f.rows.length,m:g.rows.length,cut:g.cut}});ok(r.e==='off'&&r.n>0,'撤离记成撤',r);ok(r.m<=400,'一场最多四百行',r);
/* 快慢：开着关着各打一遍，取三次里最快的 */
r=await p.evaluate(()=>{const t=off=>{let m=1e9;for(let i=0;i<4;i++){prep(2,['火','金']);BL.off=off;seed(5);const a=performance.now();go(foe(2,1),400);m=Math.min(m,performance.now()-a)}BL.off=0;return m};t(0);const off=t(1),on=t(0);return {off,on,per:(on-off)/4000}});ok(r.per<.05,'每一步多花不到二十分之一毫秒',r);
/* 页面 */
const page=(pg,bt,f,view)=>pg.evaluate(([bt,f,view])=>{prep(bt,bt===3?['拳','掌','腿','剑']:['金','木','水','火','土'],{beast:['wolf'],aux:1});BU.hold=0;BU.pin=0;BU.flt='all';S.kills[MAPS[bt].boss]=5;S.view=view;cSec='fight';const id=foe(bt,f);if(view==='dg')S.dgRun={id:DGS[0].id,i:0,t0:S.time,mg:0};go(id,8,60);stop();force=dirty=true;setTimeout(()=>{const e=document.getElementById('blg');if(e)e.scrollIntoView()},250)},[bt,f,view]);
for(const [v,bt,f] of [['combat',2,'b'],['yw',2,'y'],['dg',2,'b']]){await page(p,bt,f,v);await p.waitForTimeout(500);r=await p.evaluate(()=>({n:document.querySelectorAll('#bll .blr').length,one:document.querySelectorAll('.blg').length,h:!!document.querySelector('.blh')}));ok(r.n>0&&r.one===1&&r.h,`${v} 页有日志`,r)}
await page(p,2,'b','combat');await p.waitForTimeout(400);
r=await p.evaluate(async()=>{const L=()=>document.getElementById('bll'),n=()=>L().querySelectorAll('.blr').length,w=ms=>new Promise(r=>setTimeout(r,ms)),o={};const x=()=>[...L().querySelectorAll('.blr time')].slice(0,1).map(e=>+e.textContent)[0];S.act={sk:'combat',id:foe(2,'b')};const m=MONM[foe(2,'b')],h=m.hp;m.hp*=99;resetC();C.resp=0;await w(2500);o.a=n();await w(2500);o.b=n();o.dup=(()=>{const f=L().querySelector('.blf'),i=[...f.querySelectorAll('[data-bi]')].map(e=>+e.dataset.bi);return i.every((v,k)=>!k||i[k-1]>v)})();o.same=L().querySelector('.blf').querySelectorAll('[data-bi]').length===BL.cur.rows.length;
 L().scrollTop=40;const y=n();await w(2500);o.hold=n()===y&&!document.getElementById('blnew').hidden;document.getElementById('blnew').click();await w(300);o.go=n()>y;
 document.querySelector('[data-bl="flt:foe"]').click();await w(200);o.flt=[...L().querySelectorAll('.blr')].filter(e=>e.offsetHeight).every(e=>/k-foe|k-pill/.test(e.className));
 document.querySelector('[data-bl="fold"]').click();await w(300);o.fold=!document.getElementById('bll')&&S.meta.blf===1;document.querySelector('[data-bl="fold"]').click();await w(300);o.un=!!L()&&!S.meta.blf;m.hp=h;return o});
ok(r.b>r.a&&r.dup&&r.same,'打着的时候新行补在上面，不重不漏',r);ok(r.hold&&r.go,'往下翻着看时先不动，点一下回到最新',r);ok(r.flt,'筛选只留那一类',r);ok(r.fold&&r.un,'能收起，记得住',r);
{await p.evaluate(()=>{stop();/* 首胜掉落的弹窗先收起 */document.getElementById('modal').hidden=true;document.querySelector('[data-bl="flt:all"]').click();document.getElementById('blg').scrollIntoView()});const e=await p.$('#bll .blr.k-me');await e.hover();await p.waitForTimeout(500);r=await p.evaluate(()=>{const t=document.getElementById('tip');return {h:t.hidden,t:t.innerText}});ok(!r.h&&/第 .* 秒/.test(r.t),'手停在行上弹出算法',r)}
const q=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await page(q,3,'b','combat');await q.waitForTimeout(500);r=await q.evaluate(()=>({w:document.documentElement.scrollWidth,o:[...document.querySelectorAll('#bll .blr')].filter(e=>e.scrollWidth>e.clientWidth+1).length,n:document.querySelectorAll('#bll .blr').length}));ok(r.w<=391&&!r.o&&r.n>0,'手机不横向溢出',r);
ok(!errs.length,'没有控制台报错',[...new Set(errs)].slice(0,3));await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e);process.exit(1)});
