/* 出招顺序存两套（规格 65 第十节第 6 小节）：平时斩妖、打首领和妖王。首领出场自动换，打完换回；熟练按两套合起来分；老存档抄一份。
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/ordset.test.js（SHOT=目录 出图） */
const {chromium}=require('playwright');const U=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+(ok?'':' '+JSON.stringify(x)))};
(async()=>{const b=await chromium.launch(),er=[];const page=async(raw,o)=>{const c=await b.newContext({viewport:{width:1500,height:1000},deviceScaleFactor:SHOT?2:1,...o}),p=await c.newPage();p.on('pageerror',e=>er.push(e.message));
  if(raw){await p.goto(U.replace('index.html','README.md'));await p.evaluate(r=>localStorage.setItem('wendao-full-v5',r),raw)}await p.goto(U);await p.waitForTimeout(500);return p};
const stopT=()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true};
const base=`S=freshLife(freshMeta());resetC();OSV='w';S.bt=2;S.tested=3;S.root=['火','水'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.spl=['huoqiu','bingzhui','bengquan','liuyun','d9_火'];for(const k in SK)S.xp[k]=xpT(k)[50];S.shm={huoqiu:0,bingzhui:0,bengquan:0};S.spells=['huoqiu'];S.spn=[1];S.bs='pugong';S.kills={yanlong:1};S.cmap=2;recalc();S.hp=maxHp();S.mp=maxMp();`;
const p=await page();await p.evaluate(stopT);
const r=await p.evaluate(base=>{eval(base);const o={},now=()=>S.spells.join()+'*'+spnL().join(''),both=()=>[osGet('w').sp.join(),osGet('b').sp.join()];
 /* 没单独排：两套一样，改平时那套首领跟着变 */ordSet(['huoqiu','bengquan'],'pugong');o.same=[both(),S.os.b];
 /* 看首领那套改一招，平时那套不动 */OSV='b';ordV(()=>ordSet(['bingzhui','huoqiu'],'pugong',[1,2]));o.sep=[both(),now(),S.osc];OSV='w';ordV(()=>ordSet(['bengquan'],'pugong'));o.sep2=both();
 /* 首领、妖王、普通妖兽出场各用哪套 */const spawn=id=>{S.act={sk:'combat',id};C.mon=null;C.resp=0;C.heal=0;for(let i=0;i<30&&!C.mon;i++)combat(.05);return [S.osl,now(),OSV]};o.mon=spawn(MAPS[2].mons[0]);o.boss=spawn('yanlong');o.mon2=spawn(MAPS[2].mons[0]);o.yw=spawn(YW[2].id);stop();o.stop=[S.osl,now()];
 /* 秘境小妖用平时那套，秘境里的首领用首领那套 */const d=DGS.find(d=>d.list.some(i=>MONM[i]&&MONM[i].boss)&&d.req<=2),bi=d.list.findIndex(i=>MONM[i]&&MONM[i].boss),mi=d.list.findIndex(i=>MONM[i]&&!MONM[i].boss);const dg=i=>{S.dgRun={id:d.id,i,hidden:false};S.act={sk:'combat',id:d.list[i]};C.mon=null;C.resp=0;C.heal=0;for(let j=0;j<30&&!C.mon;j++)combat(.05);return S.osl};o.dg=[dg(mi),dg(bi)];S.dgRun=null;stop();
 /* 正打着首领时改平时那套：眼下这场不受影响 */spawn('yanlong');C.oi=1;const c0=[now(),C.oi];OSV='w';ordV(()=>ordSet(['huoqiu','huoqiu'],'pugong'));o.live=[c0,[now(),C.oi],both()];stop();
 /* 熟练：两套合起来分，总量不变 */osUse('w');S.os.b={sp:['bingzhui','huoqiu'],sn:[1,2],bs:'pugong',ocv:0};S.spells=['huoqiu'];S.spn=[1];S.shm={huoqiu:0,bingzhui:0,bengquan:0};mvTime(BAL.mvs*4);o.shm=[S.shm.huoqiu,S.shm.bingzhui].map(x=>+(x/mstM()).toFixed(6));
 S.os.b=null;S.shm={huoqiu:0};mvTime(BAL.mvs*4);o.shm1=+(S.shm.huoqiu/mstM()).toFixed(6);
 /* 进化两套一起换名 */S.os.b={sp:['bingzhui','huoqiu'],sn:[1,2],bs:'pugong',ocv:0};S.shm.huoqiu=MOVEXP[9];mvTime(1);o.evo=both();
 /* 学新招两套都排 */S.spl=S.spl.filter(x=>x!=='d9_火');S.spells=['lieyan'];S.spn=[1];S.os.b={sp:['lieyan','lieyan'],sn:[1,1],bs:'pugong',ocv:0};learnSpell('d9_火');o.learn=both();
 /* 方案存两套、读两套 */presetSave(0);osUse('w');S.spells=['lieyan'];S.spn=[1];S.os.b=null;presetLoad(0);o.pre=both();
 /* 临时摊开另一套出错也收得回来 */try{ordWith('b',()=>{throw 1})}catch(e){}o.back=[S.osc,OSD];
 /* 推算：平时那套看普通妖兽，首领那套看首领 */S.meta.lastFoe=null;S.act=null;C.mon=null;o.foe=[!!dpFoe().boss,ordWith('b',()=>dpFoe().id),aoFoe().boss?1:0,ordWith('b',()=>aoFoe().id)];const k0=JSON.stringify([S.spells,S.os,S.osc]);const f=ordWith('b',()=>hpFight(1,60,{m:MONM.yanlong}));o.sim=JSON.stringify([S.spells,S.os,S.osc])===k0&&f.end>0;return o},base);
ck('没单独排首领那套：两套一样，跟着平时那套走',r.same[0][0]==='huoqiu,bengquan'&&r.same[0][1]==='huoqiu,bengquan'&&r.same[1]===null,r.same);
ck('改首领那套只动首领那套，再改平时那套也互不影响',r.sep[0].join('|')==='huoqiu,bengquan|bingzhui,huoqiu'&&r.sep[1]==='huoqiu,bengquan*11'&&r.sep[2]==='w'&&r.sep2.join('|')==='bengquan|bingzhui,huoqiu',[r.sep,r.sep2]);
ck('首领、妖王出场换首领那套，下一只普通妖兽换回来，停手换回来',r.mon[0]==='w'&&r.boss.join()==='b,bingzhui,huoqiu*12,b'&&r.mon2.join()==='w,bengquan*1,w'&&r.yw[0]==='b'&&r.stop.join()==='w,bengquan*1',r);
ck('秘境小妖用平时那套，秘境里的首领用首领那套',r.dg.join()==='w,b',r.dg);ck('打着首领改平时那套，这一场的顺序和指针不变',JSON.stringify(r.live[0])===JSON.stringify(r.live[1])&&r.live[2].join('|')==='huoqiu,huoqiu|bingzhui,huoqiu',r.live);
ck('熟练：4 点按 3:1 分给两套里占的招位，总量不变',r.shm.join()==='3,1'&&r.shm1===4,[r.shm,r.shm1]);ck('进化时两套里的招一起换',r.evo.join('|')==='lieyan|bingzhui,lieyan',r.evo);ck('新学的招两套都排进去',r.learn.every(x=>/d9_火$/.test(x)),r.learn);
ck('方案存两套、读回两套',r.pre.join('|')===r.learn.join('|'),r.pre);ck('中途出错也换得回来',r.back.join()==='w,0',r.back);ck('推算和自动排招：平时那套照普通妖兽，首领那套照首领',!r.foe[0]&&r.foe[1]==='yanlong'&&!r.foe[2]&&r.foe[3]==='yanlong'&&r.sim,r.foe);
/* 自动排招照妖兽 */
const a=await p.evaluate(base=>{eval(base);tSetup(2,'水');S.act=null;S.cmap=2;S.meta.lastFoe=null;const m=aoFoe(),j=()=>JSON.stringify([S.spells,S.os,S.bank,S.hp,S.kills]),k=j(),v=aoRun(3,m);const o={id:m.id,boss:!!m.boss,keep:j()===k,v,fit:aoFit(v.l)};const M=c=>{let t=0;for(let i=0;i<40;i++)t+=hpFight(i*977+5,60,{m,pre:()=>{S.spells=[...c.l];S.spn=[...c.s];S.bs=c.b;recalc()}}).kn;return t/40/60};o.new=M(v);o.old=M({l:S.spells,s:spnL(),b:S.bs});return o},base);
ck(`照${a.id}排：不动存档，排得下，斩得不比原来慢（每只 ${(1/a.old).toFixed(2)} → ${(1/a.new).toFixed(2)} 秒）`,!a.boss&&a.keep&&a.fit&&a.new>=a.old*.99&&Math.abs(a.new/a.v.d-1)<.06,a);
/* 老存档：首领那套抄一份 */
const raw=await p.evaluate(base=>{eval(base);S.spells=['huoqiu','bengquan'];S.spn=[2,1];const o=JSON.parse(JSON.stringify(S));o.sv='0.208.3';delete o.v210;delete o.os;delete o.osc;delete o.osl;return JSON.stringify(o)},base);
const q=await page(raw),z=await q.evaluate(()=>[S.osc,S.osl,S.spells.slice(0,2).join(),S.os.b&&S.os.b.sp.slice(0,2).join(),S.os.b&&S.os.b.sn.slice(0,2).join(),typeof LOADFAIL!=='undefined'&&LOADFAIL]);ck('老存档读进来：首领那套照原来的顺序抄了一份',z.slice(0,5).join('|')==='w|w|huoqiu,bengquan|huoqiu,bengquan|2,1'&&!z[5],z);await q.context().close();
/* 更老的存档：v0.193 要替他并空位的，首领那套跟着一起并；v0.169 以前顺序和方案里的五行灭绝换成新的大招，不掉出来 */
{const mk=(sv,del)=>p.evaluate(([sv,del,base])=>{eval(base);S.bt=4;S.root=['金','木','水','火','土'];S.spl=['huoqiu','bengquan','wuxingmie'];S.spells=['wuxingmie','huoqiu'];S.presets=[{n:'甲',spells:['wuxingmie','huoqiu'],eq:{},bs:'pugong'},null,null,null,null];delete S.spn;const o=JSON.parse(JSON.stringify(S));o.sv=sv;for(const k of ['v210','os','osc','osl',...del])delete o[k];return JSON.stringify(o)},[sv,del,base]);
 for(const [sv,del] of [['0.178.0',['v193']],['0.165.0',['v193','v169','v184']]]){const q=await page(await mk(sv,del));await q.waitForFunction(()=>!S.aoq,null,{timeout:60000});const z=await q.evaluate(()=>{const f=x=>x.sp.join()+'*'+x.sn.join();return {w:f(osGet('w')),b:f(osGet('b')),n:spnL().reduce((a,x)=>a+x,0),old:(S.aom?S.aom.o.sp:S.spells).join(),pre:S.presets[0].spells.join()}});
  ck(`${sv} 的存档：空位两套一起并好，一样的顺序`,z.w===z.b&&z.n>2,z);ck(`${sv} 的存档：排着的五行灭绝换成新的，方案里也在`,z.old.includes('dz_wx')&&z.pre==='dz_wx,huoqiu',z);await q.context().close()}}
/* 点一次自动排招两套都排，撤回一起撤；正打着首领时也一样 */
for(const live of [0,1]){const s=await page();await s.evaluate(stopT);await s.evaluate(([b,live])=>{eval(b);tSetup(2,'水');S.os={w:null,b:null};S.osc=S.osl='w';S.act=null;S.cmap=2;OSV='w';ordSet([S.spells[0]],'pugong');if(live){S.act={sk:'combat',id:'yanlong'};C.mon=null;for(let i=0;i<60&&!C.mon;i++)combat(.05)}},[base,live]);
 const st=()=>s.evaluate(()=>JSON.stringify([osGet('w'),osGet('b'),!!S.os.b])),a=await st();await s.evaluate(()=>ordV(()=>aoClick('go')));await s.waitForFunction(()=>!AOJ,null,{timeout:90000});const z=await s.evaluate(()=>[!AOR.bad&&AOR.w.mob,!AOR.bad&&AOR.b.foe,osGet('w').sp.join()+osGet('w').sn,osGet('b').sp.join()+osGet('b').sn,AOR.w.gain,AOR.b.A&&AOR.b.A.w]),c=await st();
 ck((live?'正打着首领：':'')+'自动排招点一次，平时那套照妖兽、首领那套照首领，都换上',!!z[0]&&z[1]==='yanlong'&&c!==a&&z[2]!==z[3]&&z[4]>0,z);await s.evaluate(()=>ordV(()=>aoClick('undo')));ck((live?'正打着首领：':'')+'撤回两套一起撤，首领那套照旧跟着平时那套',await st()===a,[a,await st()]);await s.context().close()}
/* 界面 */
for(const [w,h] of [[1500,1000],[390,844]]){const s=await page(null,{viewport:{width:w,height:h}});await s.evaluate(b=>{NOSAVE=true;eval(b);S.act=null;S.view='combat';cSec='cfg';S.cfgTab='zs';force=dirty=true;render();$('#modal').hidden=true},base);await s.waitForTimeout(500);const t=()=>s.evaluate(()=>[...document.querySelectorAll('#ots .ot[data-oi] b')].map(e=>e.textContent).join());
 const A=await t();await s.locator('.sel.aos').first().click();await s.waitForTimeout(300);ck(w+' 下拉里两套都有图标，写明还和平时一样',await s.evaluate(()=>{const l=[...document.querySelectorAll('.pick .pk-o')];return l.length===2&&l.every(x=>x.querySelector('svg'))&&/还和平时一样/.test(l[1].innerText)}));if(SHOT)await s.screenshot({path:`${SHOT}/ordset-pick-${w}.png`});
 await s.locator('.pick .pk-o').nth(1).click();await s.waitForTimeout(300);await s.evaluate(()=>{ordClick({oadd:'bengquan'});force=dirty=true});await s.waitForTimeout(400);const B=await t();if(SHOT)await s.screenshot({path:`${SHOT}/ordset-b-${w}.png`});
 await s.evaluate(()=>{OSV='w';force=dirty=true});await s.waitForTimeout(300);ck(w+' 切到首领那套加一招，切回来平时那套没变',await t()===A&&B!==A,[A,B,await t()]);ck(w+' 不横向溢出',await s.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await s.context().close()}
ck('页面无报错',!er.length,er.slice(0,4));await b.close();console.log(bad?bad+' 项没过':'全过');process.exit(bad?1:0)})().catch(e=>{console.log('失败',e.message);process.exit(1)});
