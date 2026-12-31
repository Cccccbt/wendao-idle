/* 自动搭配（v0.215.0）：法宝和招式一起搜。搜的时候不动存档；比现在这身强，也不比只排招差；只用手上有的；特殊装备条件不对的不会当成有用；
   界面：先看再换、换上、撤回、停下、中途换装备作废、手机不溢出。
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/autofit.test.js；SHOT=目录/ 存截图 */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
/* 金丹火水两系，穿二阶凡品，袋里有三阶的几套和一堆特殊装备、妖宝 */
const mk=()=>{NOSAVE=true;$('#modal').hidden=true;S.tested=3;loseGear=()=>null;learnSpell=()=>false;gotIt=()=>{};(S.meta.sg=S.meta.sg||{}).off=true;tSetup(2,'火');S.root=['火','水'];S.gu=['拳'];S.spl.forEach(i=>S.shm[i]=MOVEXP[9]);S.gear=[];S.eq={};
 const suit=(t,q,p,on)=>SLOTS.forEach(sl=>{const b=BLKID(sl,t,p);if(b)tMkGear(b,{q,mk:MKSL[sl]==='own'||MKSL[sl].includes(p)?p:null,eq:on})});suit(2,0,'火',1);suit(3,2,'火');suit(3,1,'水');
 Object.keys(GEAR).filter(b=>(GEAR[b].ts||ZSB[b])&&GEAR[b].tier<=3).forEach((b,i)=>i%2&&tMkGear(b,{q:1}));S.bs='pugong';S.food='shengsheng';S.bank.shengsheng=20;recalc();S.cmap=2;S.act=null;S.meta.lastFoe=MAPS[2].mons[0];OSV='w';osUse('w')};
const open=async(w,h)=>{const ph=w<500,p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:process.env.SHOT?2:1,hasTouch:ph,isMobile:ph})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL+'?test=1');await p.waitForTimeout(600);await p.evaluate(()=>{if(!TESTMODE)setMode(true)});/* 切模式会刷新页面，等刷完 */await p.waitForFunction(()=>typeof TESTMODE!=='undefined'&&TESTMODE&&typeof tSetup==='function'&&document.readyState==='complete'&&!!S);await p.waitForTimeout(400);await p.evaluate(mk);return p};
const calc=async()=>{const p=await open(1200,800),R=await p.evaluate(()=>{const o={},st=()=>JSON.stringify([S.eq,S.gear,S.spells,S.spn,S.bs,S.hp,S.gold,S.bank,S.shm]),a=st(),rr=Math.random,A=aoRun(1),r=atRun(1);o.keep=[st()===a,Math.random===rr];
  o.own=SLOTS.every(sl=>!r.e[sl]||gearOf(r.e[sl])&&GEAR[gearOf(r.e[sl]).b].slot===sl);o.fit=aoFit(r.l);
  const m=(v,e)=>{let s=0;for(let i=0;i<60;i++)s+=dpFight(i*3571+99,60,()=>{S.spells=[...v.l];S.spn=[...v.s];S.bs=v.b;if(e)S.eq={...e};recalc()}).d;return s/60},c={l:S.spells,s:spnL(),b:S.bs};o.d=[m(c),m(A),m(r,r.e),r.cur,r.d];
  /* 单系法术：只有五系、四门才起效的那几件，估的时候不算数 */
  const k=atKit(null,'w'),e=k.fit([r.l.find(i=>SPLM[i].el)||'huoqiu']);o.why=SLOTS.map(sl=>gearOf(e[sl])).filter(g=>g&&GEAR[g.b].ts&&TSW[g.b]&&atWith(e,['huoqiu'],()=>uqWhy(g.b))).map(g=>GEAR[g.b].n);
  /* 一身都没有、只有一件的也能算 */const g=S.gear;S.gear=[];S.eq={};recalc();const z=atRun(1);S.gear=[g[0]];const y=atRun(1);o.few=[atK(z.e),y.e[GEAR[g[0].b].slot]===g[0].u];return o});
 ok(R.keep[0]&&R.keep[1],'搜索不动存档、不动随机数',R.keep);ok(R.own&&R.fit,'只穿手上有的，部位对，每招都排得下');
 ok(R.d[2]>R.d[0]*1.2&&R.d[2]>=R.d[1]*1.1,'换一批随机数，比现在强，也比只排招强',R.d);ok(Math.abs(R.d[2]/R.d[4]-1)<.06&&Math.abs(R.d[0]/R.d[3]-1)<.06,'写的前后数和重新打的对得上',R.d);console.log('     现在',R.d[0]|0,'只排招',R.d[1]|0,'一起搭',R.d[2]|0);
 ok(!R.why.length,'条件对不上的特殊装备不当有用',R.why);ok(R.few[0]==='........'&&R.few[1],'一件法宝没有、只有一件都算得出',R.few);await p.close()};
const ui=async(w,h,k)=>{const q=await open(w,h),n0=n=>w+' '+n,shot=async n=>process.env.SHOT&&q.screenshot({path:`${process.env.SHOT}${n}-${w}.png`}),st=()=>q.evaluate(()=>atSig());
 await q.evaluate(k=>{OSV=k;S.view=k==='b'?'gear':'combat';cSec='cfg';S.cfgTab='zs';force=dirty=true},k);await q.waitForTimeout(500);const s0=await st();
 await q.locator('[data-at=open]').first().scrollIntoViewIfNeeded();await shot('1按钮');await q.locator('[data-at=open]').first().click();await q.waitForTimeout(300);ok(await q.evaluate(()=>document.querySelectorAll('#atm .ats').length===9&&[...document.querySelectorAll('#atm button')].every(b=>b.querySelector('svg'))),n0('打开有九个部位，按钮都有图标'));
 await q.locator('#atm [data-at=go]').click();await q.waitForTimeout(700);ok(await q.evaluate(()=>!!document.querySelector('#atm .atp i')&&!!ATJ),n0('有进度'));await shot('2正在算');
 /* 停下；中途换装备作废 */await q.locator('#atm [data-at=stop]').click();ok(await q.evaluate(()=>!ATJ)&&await st()===s0,n0('能停下，什么都没换'));
 await q.locator('#atm [data-at=go]').click();await q.waitForTimeout(300);const u=await q.evaluate(()=>{const u=S.eq.ring;S.eq.ring=null;recalc();return u});await q.waitForTimeout(500);ok(await q.evaluate(()=>!ATJ&&ATR&&!!ATR.bad),n0('中途换装备就作废'));await q.evaluate(u=>{S.eq.ring=u;recalc()},u);
 await q.locator('#atm [data-at=go]').click();const t=Date.now();await q.waitForFunction(()=>!ATJ,null,{timeout:200000});await q.waitForTimeout(500);await shot('3搭好了');console.log('     '+w,(Date.now()-t)/1000,'秒');
 ok(await st()===s0,n0('算好了还没换'));ok(await q.evaluate(()=>{const c=[...document.querySelectorAll('#atm .ats.ch')],n=SLOTS.filter(sl=>ATR.e0[sl]!==ATR.e[sl]).length,x=document.querySelector('#modal .box');return n>0&&c.length===n&&/→/.test(document.querySelector('#atm').innerText)&&x.scrollWidth<=x.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth+1&&!/undefined|NaN/.test(x.innerText)}),n0('写明换哪几件、前后多少，不溢出'));
 const g0=await q.evaluate(()=>[S.gold,S.gear.length].join());await q.locator('#atm [data-at=put]').click();await q.waitForTimeout(500);await shot('4换上了');ok(await st()!==s0&&g0===await q.evaluate(()=>[S.gold,S.gear.length].join()),n0('换上了，没花灵石没少东西'));
 await q.locator('[data-ao=undo]').first().click();await q.waitForTimeout(300);ok(await st()===s0,n0('撤回到原来那身和那套顺序'),[s0,await st()]);await q.close()};
await Promise.all([calc(),ui(1600,1000,'w'),ui(390,844,'b')]);
ok(!errs.length,'没有报错',errs.slice(0,3));await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('失败',e.message);process.exit(1)});
