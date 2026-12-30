/* 出招顺序（v0.169.0，规格 32A）：循环、垫手、错位、重复、招位数、换怪与首领、方案、迁移、离线、界面拖动。
   用法：仓库根目录开 python3 -m http.server 8765，node tests/order.test.js */
const {chromium}=require('playwright');let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
const open=async(w=1600,h=1000,o={})=>{const c=await b.newContext({viewport:{width:w,height:h},...o}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&errs.push(m.text()));await p.goto('http://localhost:8765/?test=1');await p.waitForTimeout(600);await p.evaluate(()=>{if(!TESTMODE)setMode(true)});await p.waitForTimeout(400);
 await p.evaluate(()=>{document.getElementById('modal').hidden=true;S.tested=3;loseGear=()=>null;window.sleepTick=tick;tSetup(2,'火');S.root=['火','水'];S.gu=['拳','掌'];recalc();window.dry=(n,pre)=>{/* 只跑战斗，记下每次出手 */const L=[],c0=spCast,d0=doBasic;spCast=(id,...a)=>{L.push(id);return c0(id,...a)};doBasic=(x,m)=>{L.push('b:'+x.id+(C.pad?'/'+C.pad:''));return d0(x,m)};for(let i=0;i<n;i++){S.hp=maxHp();if(pre)pre(i);combat(.1)}spCast=c0;doBasic=d0;return L};
 window.big=()=>{const m=C.mon;if(m){C.mhp=m.hp}}});return p};
const p=await open();
const R=await p.evaluate(()=>{const o={},go=l=>{resetC();ordSet(l);S.act={sk:'combat',id:MAPS[2].mons[0]};C.resp=0};
 o.slot=[0,1,2,3,4].map(bt=>{const b0=S.bt,f=S.xp.fa,t=S.xp.ti;S.bt=bt;S.xp.fa=xpT('fa')[LVCAP[bt]-1];S.xp.ti=xpT('ti')[0];const r=[faSlots(),wuSlots()];S.bt=b0;S.xp.fa=f;S.xp.ti=t;return r});
 ['bengquan','kaishan','bingzhui','huoqiu'].forEach(x=>S.spl.includes(x)||S.spl.push(x));
 go(['danhuo','sanmei','danhuo']);o.loop=dry(120,()=>{S.mp=maxMp();big()}).slice(0,9);
 go(['danhuo','sanmei']);o.nobs=dry(80,()=>{S.mp=maxMp();big()}).slice(0,6);
 go(['danhuo','sanmei']);S.mp=0;o.pad=dry(40,()=>{S.mp=0;big()}).slice(0,3);o.padPtr=C.oi;S.mp=maxMp();o.padAfter=dry(20,big)[0];
 go(['bengquan','danhuo']);C.zy=0;C.oi=0;o.zy=dry(12,()=>{C.zy=0;S.mp=maxMp();big()}).slice(0,2);
 go([]);o.empty=dry(40,big).slice(0,2);
 const P=l=>{ordSet(l);return ordPlan().map(e=>e.on?e.x?'x':'1':'0').join('')};
 o.fit=P(['danhuo','danhuo','danhuo','danhuo','danhuo','danhuo','danhuo']);/* 4 法位 + 4 武位错两招 */
 o.fit2=P(['danhuo','danhuo','danhuo','danhuo','danhuo','bengquan','bengquan','bengquan']);o.can=[ordCan('danhuo'),ordCan('bengquan')];
 ordSet(['danhuo','danhuo']);const a=splDmg(SPLM.danhuo);ordSet(['danhuo']);o.zz=[a,splDmg(SPLM.danhuo)];ordSet(['danhuo','sanmei']);o.zz.push(splDmg(SPLM.danhuo));
 /* 换普通妖兽不重置、首领与换目标从头 */
 go(['danhuo','sanmei','longyan']);dry(12,()=>{S.mp=maxMp();big()});while(!C.mon)combat(.05);C.oi=2;C.ow=9;C.mhp=0;S.mp=maxMp();for(let t=0;t<12&&!(o.keep&&o.keep[0]);t++){let g=0;while(!C.mon)combat(.05);C.oi=t%3;C.mhp=1;C.burn=0;C.ow=0;for(;g<200&&C.mon;g++)combat(.05);const at=C.oi;for(g=0;g<200&&!C.mon;g++)combat(.01);o.keep=[at,C.oi]}
 C.oi=2;resetC();o.reset=C.oi;
 /* 方案 */
 ordSet(['sanmei','danhuo','sanmei']);presetSave(0);ordSet([]);presetLoad(0);o.preset=[...S.spells];
 /* 进阶：每一处都换 */
 ordSet(['huoqiu','bengquan','huoqiu']);const e=SPLM.huoqiu.evo;S.spl=S.spl.filter(x=>x!==e);evoMove('huoqiu');o.evo=[S.spells,e];
 return o});
ok(JSON.stringify(R.slot)==='[[2,2],[3,2],[4,2],[5,2],[6,2]]','法位跟炼法、武位跟炼体，2 起到 6',R.slot);
ok(R.loop.join().startsWith('danhuo,sanmei,danhuo,danhuo,sanmei,danhuo,danhuo'),'从左到右循环，同一招能排两次',R.loop);
ok(R.nobs.length>4&&R.nobs.every(x=>x[1]!==':'),'灵力够就轮不到基础战法',R.nobs);
ok(R.pad.length&&R.pad.every(x=>x==='b:pugong/mp')&&R.padPtr===0&&R.padAfter==='danhuo','灵力不够垫普攻，指针不动，攒够接着放',[R.pad,R.padPtr,R.padAfter]);
ok(R.zy[0]==='b:pugong/zy','战意不够也垫',R.zy);ok(R.empty.length&&R.empty[0].startsWith('b:'),'一招没排也会普攻',R.empty);
ok(R.fit==='1111xx0','法位满了拿两个武位错位，再多标灰',R.fit);ok(R.fit2==='11110111','对立空位不够两个就不错位',R.fit2);ok(!/^x?$/.test(R.can[0])&&R.can[1]==='','能不能再排的原因',R.can);
ok(R.zz[0]===R.zz[1]&&R.zz[2]===R.zz[1],'招式本身的伤害不随排法变（专精、链另算）',R.zz);
ok(R.keep[0]>0&&R.keep[1]===R.keep[0],'换普通妖兽不重置指针',R.keep);ok(R.reset===0,'重来从第一招',R.reset);
ok(R.preset.join()==='sanmei,danhuo,sanmei','方案带顺序',R.preset);ok(R.evo[0].join()===[R.evo[1],'bengquan',R.evo[1]].join(),'进阶替换每一处',R.evo);
const M=await p.evaluate(()=>{const s=JSON.parse(JSON.stringify(S));s.sv='0.168.0';delete s.v169;s.bt=1;s.spells=['huoqiu',null,'bingzhui','bengquan'];s.presets=[{n:'旧',spells:['bengquan',null,'huoqiu']},null,null,null,null];const k=s.spl;['huoqiu','bingzhui','bengquan'].forEach(x=>k.includes(x)||k.push(x));for(const m of MIGS)if(m[0]==='0.169.0')m[1](s);return [s.spells,s.presets[0].spells]}).catch(e=>[String(e)]);
ok(M[0]&&M[0].join&&M[0].join()==='huoqiu,bingzhui,@bs'&&M[1].join()==='bengquan,huoqiu,@bs','老存档原样搬，战法补在最后',M);
/* 合并招位（v0.188，规格 39） */
const H=await p.evaluate(()=>{const o={},P=(l,n)=>{ordSet(l,0,n);return ordPlan().map(e=>e.on?(e.x?'x':'')+(e.n||1):'0').join()};S.root=['火','水'];S.gu=['拳','掌'];
 if(!S.spl.includes('aux_huo'))S.spl.push('aux_huo');recalc();
 o.slots=[faSlots(),wuSlots()];o.plan=[P(['danhuo','bengquan'],[9,2]),P(['danhuo','sanmei'],[3,3]),P(['aux_huo','danhuo'],[4,2]),P(['danhuo','danhuo'],[2,2]),P(['danhuo','danhuo','danhuo','danhuo','danhuo'],[1,1,1,1,4])];
 /* 对面空位两个算一位：先用本侧，零头不算，对面有招就少拿 */
 const Q=(l,n)=>{ordSet(l,0,n);return ordPlan().map(e=>(e.n||1)+'/'+(e.c||0)).join()+' '+Object.values(ordFree()).join()};
 o.cross=[Q(['danhuo'],[9]),Q(['danhuo'],[5]),Q(['danhuo','bengquan'],[9,1]),Q(['danhuo','bengquan'],[1,9]),Q(['danhuo','sanmei'],[2,9]),Q(['danhuo','aux_huo'],[9,9])];
 ordSet(['danhuo'],0,[6]);o.cmax=[spanMax(ordPlan()[0]),spanOwn(ordPlan()[0]),ordCan('bengquan')];o.hint=[hbHint()];ordSet(['danhuo'],0,[1]);o.hint.push(hbHint());ordSet(['danhuo'],0,[3]);o.hint.push(hbHint());
 P(['danhuo'],[4]);o.free=[ordFree(),ordCan('sanmei'),ordCan('bengquan')];
 /* 同一串随机数：直接伤害每多一位 +10%，用时、灵力不变 */
 const one=n=>{S.shm.danhuo=MOVEXP[9];ordSet(['danhuo'],0,[n]);resetC();S.act={sk:'combat',id:MAPS[2].mons[0]};while(!C.mon)combat(.05);S.mp=maxMp();let a=9;const r0=Math.random,h0=hitMon;let d=0;Math.random=()=>{a=a*16807%2147483647;return a/2147483647};hitMon=(x,...z)=>{d=x;return h0(x,...z)};C.burn=0;C.oi=0;const m0=S.mp;let t=0;for(let i=0;i<9&&!d;i++){S.mp=m0;t=ordGo(C.mon)}Math.random=r0;hitMon=h0;return [d,t,m0-S.mp]};
 const A=one(1);o.up=[2,3,4,5,6].map(n=>{const B=one(n);return [B[0]/A[0],B[1]===A[1],B[2]===A[2]]});
 /* 推算跟着变；拖动、方案、进阶、再读档都带着占位数 */
 const D=n=>{S.shm.danhuo=MOVEXP[9];ordSet(['danhuo'],0,[n]);let s=0;for(let i=0;i<8;i++)s+=dpFight(i*77+5,60).d;return s/8};o.dp=D(4)/D(1);
 ordSet(['danhuo','sanmei'],0,[1,3]);ordMove(1,0);o.mv=[S.spells.join(),S.spn.join()];presetSave(0);ordSet(['bengquan']);o.reset=S.spn.join();presetLoad(0);o.pre=S.spn.join();ordSpan(1,2);ordSpan(0,1);o.span=ordPlan().map(e=>e.n).join();
 const s=JSON.parse(JSON.stringify(S));normalize(s);o.keep=s.spn.join();delete s.spn;normalize(s);o.old=s.spn.join();s.spn=[99,-3];normalize(s);o.bad=s.spn.join();delete S.spn;o.none=ordPlan().map(e=>e.n).join();
 ordSet(['danhuo'],0,[6]);const b0=S.bt;S.bt=1;recalc();o.shrink=ordPlan()[0].n;S.bt=b0;recalc();o.back=ordPlan()[0].n;
 /* 转化、合并两步：先转两个空武位，再并进去；拆开后转化位先空着，能转回去；本侧要用就自动作废 */
 const V=()=>[ordPlan().map(e=>e.n+'/'+e.c).join(),S.ocv|0,spanNow(ordPlan()[0])].join(' ');ordSet(['danhuo'],0,[4]);S.ocv=0;o.cv=[V()];ordConv('wu');o.cv.push(V());ordConv('fa');o.cv.push(V());ordSpan(0,5);o.cv.push(V());ordSpan(0,4);o.cv.push(V());ordBack();o.cv.push(V());ordConv('wu');ordConv('wu');ordConv('wu');o.cv.push(V());ordAdd('bengquan');o.cv.push(V());ordSet(['danhuo','danhuo','danhuo','danhuo']);S.ocv=1;ordAdd('sanmei');o.cv.push([ordPlan()[4].x,S.ocv].join());S.ocv=0;resetC();S.act=null;return o});
ok(H.slots.join()==='4,4'&&H.plan.join('|')==='5,2|3,3|1,2|2,2|1,1,1,1,x2','多占的先用本侧空位，先排下所有招再分；辅助招不能多占，放在转化位上的招也能并',H.plan);
ok(H.cross.join('|')==='6/2 0,0|5/1 0,2|5/1,1/0 0,1|1/0,5/1 1,0|2/0,4/2 0,0|5/2,1/0 0,0','本侧用完才拿对面的空位，两个算一位，零头不算',H.cross);
ok(H.cv.join('|')==='4/0 0 4|4/0 1 5|4/0 1 5|5/1 0 5|4/0 1 5|4/0 0 4|4/0 2 6|4/0,1/0 1 5|true,0','转化和合并分两步，能拆开、能转回',H.cv);
ok(H.cmax.join()==='6,4,武位都占着，先把合并的大招位调小'&&H.hint[0]===''&&/可合并/.test(H.hint[1])&&/可合并/.test(H.hint[2]),'最多占到本侧加对面一半；有空位能并就提醒，合并过以后新空出来的也提醒，占满了不提醒',[H.cmax,H.hint]);
ok(H.free[0].fa===0&&H.free[0].wu===4&&H.free[1]==='x'&&H.free[2]==='','并进去的位算占用，对面的不动',H.free);
ok(H.up.every((x,i)=>Math.abs(x[0]-1-.1*(i+1))<.002&&x[1]&&x[2]),'每多一位直接伤害 +10%，用时和灵力不变',H.up);
ok(H.dp>1.03&&H.dp<1.25,'伤害推算跟着涨，持续伤害不涨',H.dp);
ok(H.mv.join('|')==='sanmei,danhuo|3,1'&&H.pre==='3,1'&&H.reset==='1','换先后、存取方案都带占位数，换一套从一位起',[H.mv,H.pre,H.reset]);
ok(H.span==='1,2'&&H.keep==='1,2'&&H.old==='1,1'&&H.bad==='9,1'&&H.none==='1,1','老存档每招一位，坏数据收回范围里',[H.span,H.keep,H.old,H.bad,H.none]);
ok(H.shrink===4&&H.back===6,'招位变少自己缩小，变回来又长回去',[H.shrink,H.back]);
/* 界面 */
await p.evaluate(()=>{resetC();ordSet(['danhuo','sanmei','longyan']);S.act=null;S.view='combat';cSec='cfg';S.cfgTab='zs';force=dirty=true});await p.waitForTimeout(500);
const box=async(pg,i)=>{const e=pg.locator('#ots .ot').nth(i);await e.scrollIntoViewIfNeeded();return e.boundingBox()},mid=q=>[q.x+q.width/2,q.y+q.height/2];
{const a=mid(await box(p,0)),c=await box(p,2);await p.mouse.move(...a);await p.mouse.down();await p.mouse.move(a[0]+20,a[1]);await p.mouse.move(c.x+c.width-6,a[1],{steps:6});await p.mouse.up();await p.waitForTimeout(350);ok((await p.evaluate(()=>S.spells.join()))==='sanmei,longyan,danhuo','鼠标拖动换序',await p.evaluate(()=>S.spells))}
await p.locator('#ots .ot').nth(1).click();await p.waitForTimeout(300);await p.locator('[data-oact=dup]').click();await p.waitForTimeout(300);ok((await p.evaluate(()=>S.spells.join()))==='sanmei,longyan,longyan,danhuo','再排一次');
await p.locator('[data-oact=l]').click();await p.waitForTimeout(300);await p.locator('[data-oact=l]').click();await p.waitForTimeout(300);ok((await p.evaluate(()=>S.spells.join()))==='longyan,sanmei,longyan,danhuo','左移跟着选中的走',await p.evaluate(()=>S.spells));
await p.locator('[data-oact=out]').click();await p.waitForTimeout(300);ok((await p.evaluate(()=>S.spells.join()))==='sanmei,longyan,danhuo','拿掉');
{await p.locator('#ots .ot').first().click();await p.waitForTimeout(300);await p.locator('#mvd .hbs').click();await p.waitForTimeout(300);await p.locator('.pk-o').nth(1).click();await p.waitForTimeout(400);const z=await p.evaluate(()=>[S.spn.join(),document.querySelector('#ots .ot').classList.contains('hb'),(document.querySelector('#ots .ohb')||{}).textContent,document.querySelector('#ots .ohb').dataset.tip,document.querySelector('#ots .ot').offsetWidth/document.querySelectorAll('#ots .ot')[1].offsetWidth]);ok(z[0]==='2,1,1'&&z[1]&&z[2]==='×2'&&/占 2 位，伤害 \+10%/.test(z[3])&&z[4]>1.9,'下拉选占两位，那一格变两格宽',z);await p.evaluate(()=>{ordSpan(0,1);$('#modal').hidden=true});await p.waitForTimeout(300)}
{const T=()=>p.evaluate(()=>[S.ocv|0,ordPlan()[0].n,document.querySelectorAll('#ots .cz').length].join()),K=async s=>{await p.locator(s).first().click();await p.waitForTimeout(300);return T()},r=[await K('[data-ozh=wu]'),await K('[data-ozb]'),await K('[data-ohb="0"]'),await K('[data-ocf="0"]')];ok(r.join('|')==='1,1,1|0,1,0|0,2,0|0,1,0','点按钮转化、转回、合并、拆开',r)}
await p.locator('[data-onew=wu]').first().click();await p.waitForTimeout(300);await p.locator('#agb [data-opk=bengquan],#modal [data-opk=bengquan]').first().click();await p.waitForTimeout(300);ok((await p.evaluate(()=>S.spells.join()))==='sanmei,longyan,danhuo,bengquan','空招位选招，排在最后',await p.evaluate(()=>S.spells));
ok(await p.evaluate(()=>[...document.querySelectorAll('.ot,.orm,.ors')].every(e=>e.querySelector('svg')&&(e.dataset.oi!==undefined||(e.dataset.tip||'').length))),'每格都有图标，招位以外都有悬停说明');
/* 蓝量图：推算要和真打对得上 */
{const m=await p.evaluate(()=>{['neck','ring','off'].forEach(s=>S.eq[s]=null);ordSet(['danhuo','sanmei','longyan','bengquan']);const M=MONM[MAPS[2].boss],g=ordSim(60,M).o.filter(c=>c.t<60),h=M.hp;M.hp=1e15;resetC();S.act={sk:'combat',id:M.id};while(!C.mon)combat(.02);C.oi=0;C.ow=0;C.zy=0;S.mp=maxMp();let n=0,l=0;const og=ordGo;ordGo=x=>{const t=og(x);n++;if(C.pad==='mp')l++;return t};for(let i=0;i<1200;i++){S.time+=.05;S.hp=maxHp();C.mhp=C.mon.hp;C.pfz=0;combat(.05);FX.length=0}ordGo=og;M.hp=h;resetC();S.act=null;return [g.length,n,g.filter(c=>c.p==='mp').length,l]});ok(Math.abs(m[0]-m[1])<=2&&Math.abs(m[2]-m[3])<=2&&m[2]>0,'蓝量图推算的出手、垫手次数和真打一致',m);
await p.evaluate(()=>{cSec='fight';force=dirty=true});await p.waitForTimeout(300);ok(await p.evaluate(()=>document.querySelector('.omp polyline')&&document.querySelectorAll('.omb.lo').length>0&&[...document.querySelectorAll('.omb')].every(e=>e.dataset.tip&&!/NaN|undefined/.test(e.dataset.tip))),'蓝量图画出来，每次出手可悬停');
await p.evaluate(()=>{ordSet(['bengquan','kaishan']);force=dirty=true});await p.waitForTimeout(300);ok(await p.evaluate(()=>!document.querySelector('.omp.k-mp')&&!!document.querySelector('.omp.k-zy polyline')),'全是武技就只画战意图')}
/* 战意图：腿法会倒地、失衡，也要和真打对得上。真打有运气，打 16 场取平均；攒满再放时推算本来就偏少约 0.09，所以留到 0.12 */
for(const [b,e,st] of [[1,'拳','now'],[2,'掌','full'],[3,'腿','now'],[4,'拳','full']]){const m=await p.evaluate(([b,e,st])=>{const s0=S.zyStrat;S.gu=[e];tSetup(b,e);S.zyStrat=st;const M=MONM[MAPS[b].boss],h=M.hp;M.hp=1e15;S.act={sk:'combat',id:M.id};const g=ordSim(60,M).o,og=ordGo;let n=0,l=0;ordGo=x=>{const t=og(x);n++;if(C.pad==='zy')l++;return t};for(let r=0;r<16;r++){resetC();S.act={sk:'combat',id:M.id};while(!C.mon)combat(.02);C.oi=0;C.ow=0;C.zy=zyMax()*.5;S.mp=maxMp();for(let i=0;i<1200;i++){S.time+=.05;S.hp=maxHp();C.mhp=C.mon.hp;C.pfz=0;C.msh=0;combat(.05);FX.length=0}}ordGo=og;M.hp=h;S.zyStrat=s0;return [g.filter(c=>c.p==='zy').length/g.length,l/n]},[b,e,st]);ok(Math.abs(m[0]-m[1])<.12,`战意图与真打对得上（${b}${e} ${st}）`,m)}
await p.evaluate(()=>{tSetup(2,'火');S.act=null;ordSet(['bengquan','kaishan','danhuo']);S.view='combat';cSec='fight';force=dirty=true});await p.waitForTimeout(400);ok(await p.evaluate(()=>document.querySelectorAll('.omp').length===4&&[...document.querySelectorAll('.omb')].every(e=>!/NaN|undefined/.test(e.dataset.tip))),'法武混排四张图都画');
await p.evaluate(()=>{S.act={sk:'combat',id:MAPS[2].mons[0]};cSec='fight';force=dirty=true});await p.waitForTimeout(900);const seen=new Set();for(let i=0;i<14;i++){await p.waitForTimeout(250);seen.add(await p.evaluate(()=>[...document.querySelectorAll('.cdi')].findIndex(x=>x.classList.contains('cur'))))}ok([...seen].filter(x=>x>=0).length>1,'战斗中指针在走',[...seen]);
ok(!await p.evaluate(()=>/冷却/.test(document.querySelector('.skb').textContent+[...document.querySelectorAll('.skb [data-tip]')].map(e=>e.dataset.tip))),'招式不再写冷却');
const q=await open(390,844,{hasTouch:true,isMobile:true});await q.evaluate(()=>{ordSet(['danhuo','sanmei','longyan']);S.view='combat';cSec='cfg';S.cfgTab='zs';force=dirty=true});await q.waitForTimeout(500);
{const a=mid(await box(q,0)),c=await box(q,2),cd=await q.context().newCDPSession(q),T=(t,x,y)=>cd.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x,y}]});await T('touchStart',...a);await q.waitForTimeout(450);for(let i=1;i<=6;i++)await T('touchMove',a[0]+(c.x+c.width-6-a[0])*i/6,a[1]);await T('touchEnd');await q.waitForTimeout(400);ok((await q.evaluate(()=>S.spells.join()))==='sanmei,longyan,danhuo','手机按住拖动换序',await q.evaluate(()=>S.spells))}
ok(await q.evaluate(()=>document.documentElement.scrollWidth<=391),'手机不横向溢出');
ok(!errs.length,'没有控制台报错',errs.slice(0,3));await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
