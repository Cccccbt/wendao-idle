/* 回归：品阶外显（v0.109.0）——三种档位的印记、顶条颜色、角色灵光、渡劫结果页、悬停、开关、转世后历世最高
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/pinjie.test.js（SHOT=目录 时顺便截图） */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([['1600',{viewport:{width:1600,height:900},deviceScaleFactor:2}],['390',devices['iPhone 13']]].map(async([nm,o])=>{
 const cx=await br.newContext({...o,defaultBrowserType:undefined}),pg=await cx.newPage(),errs=[];pg.setDefaultTimeout(8000);pg.on('pageerror',e=>errs.push(e.message));
 const shot=n=>SHOT?pg.screenshot({path:`${SHOT}/${n}-${nm}.png`}):null,quiet=()=>pg.evaluate(()=>{$('#modal').hidden=true;document.querySelectorAll('.btcut').forEach(e=>e.remove());document.body.classList.remove('btc')});
 const look=()=>pg.evaluate(()=>({marks:[...document.querySelectorAll('#view .jm .jmk')].map(e=>e.classList[1]).join(),cur:[...document.querySelectorAll('#view .jm')].findIndex(e=>e.classList.contains('cur')),col:getComputedStyle($('#realm b[class^=jc]')).color,ring:document.querySelectorAll('#stage .jgl').length,dust:document.querySelectorAll('#stage .jgm').length,row:new Set([...document.querySelectorAll('#view .jm')].map(e=>Math.round(e.getBoundingClientRect().bottom))).size,ov:document.documentElement.scrollWidth-innerWidth}));
 const cols=[];
 for(const t of [0,1,2]){
  await pg.goto(URL);await pg.evaluate(()=>{NOSAVE=true;localStorage.clear();localStorage.setItem('wendao-mode','test')});await pg.reload();await pg.waitForTimeout(600);
  await pg.evaluate(()=>{S.root=['金'];S.tested=3;S.view='cult';S.xp.cult=cultCap();recalc();start('x1');force=dirty=true});await quiet();await pg.waitForTimeout(400);
  if(t===0){const l=await look();ck(nm+' 炼气期：五枚虚线、无灵光',l.marks==='jn,jn,jn,jn,jn'&&l.cur===-1&&!l.ring,l)}
  await pg.evaluate(t=>{S.jieSel=t;tribStart();TRB.hp=TRB.hpMax=1e9},t);await pg.waitForTimeout(300);await pg.locator('[data-tb=ff]').click();await pg.waitForTimeout(700);
  ck(nm+' 结果页不留应劫按钮',await pg.locator('.tbbt').isHidden());const r=await pg.evaluate(()=>[$('.tbres').firstElementChild.className,$('.jmbig').textContent]);
  ck(`${nm} 第${t+1}档 结果页`,r[0]==='jmbig t'+t&&r[1]===['下品道基此劫另有更高的品阶','上品道基此劫另有更高的品阶','天道筑基此劫已至最高品阶'][t],r);
  await shot(`渡劫结果-第${t+1}档`);
  await pg.locator('.tbres [data-tb=close]').click();await pg.waitForTimeout(3200);await quiet();await pg.waitForTimeout(300);
  await pg.evaluate(()=>save());await pg.reload();await pg.waitForTimeout(900);await quiet();await pg.evaluate(()=>{S.view='cult';force=dirty=true});await pg.waitForTimeout(400);
  const l=await look();cols.push(l.col);ck(`${nm} 第${t+1}档 刷新后印记与灵光`,l.marks===`j${t},jn,jn,jn,jn`&&l.cur===0&&l.ring===(t?1:0)&&l.dust===(t===2?5:0)&&l.ov<=0,l);
  await shot(`修炼页-第${t+1}档`);if(SHOT){await pg.locator('#view .rlm:has(.jmr)').evaluate(e=>e.scrollIntoView({block:'end'}));await pg.waitForTimeout(400);await shot(`境界卡-第${t+1}档`)}}
 ck(nm+' 顶条三种颜色不同',new Set(cols).size===3,cols);
 /* 五次突破都渡过，混合档位 */
 await pg.evaluate(()=>{S.jie={0:2,1:1,2:0,3:2,4:1};S.meta.jieMax={0:2,1:2,2:1,3:2,4:1};S.bt=4;S.xp.cult=cultCap();recalc();force=dirty=true});await pg.waitForTimeout(500);
 let l=await look();ck(nm+' 五枚齐全、放大的是圆满',l.marks==='j2,j1,j0,j2,j1'&&l.cur===4&&l.row===1&&l.ov<=0,l);
 const tips=await pg.evaluate(()=>[0,1,2,3,4].map(i=>tipOf('jie:'+i)));
 ck(nm+' 悬停内容',/四品金丹/.test(tips[1])&&/灵力 \+10%/.test(tips[1])&&/历世最高<\/span><span>一品金丹/.test(tips[1])&&/更高品阶：一品金丹/.test(tips[1])&&!/更高品阶/.test(tips[0])&&/更高品阶：玄婴、圣婴/.test(tips[2]),tips);
 await quiet();const m=pg.locator('#view .jm').nth(1);await m.evaluate(e=>e.scrollIntoView({block:'center'}));await pg.waitForTimeout(500);if(o.hasTouch)await m.evaluate(e=>{const r=e.getBoundingClientRect(),t=new Touch({identifier:1,target:e,clientX:r.left+r.width/2,clientY:r.top+r.height/2});e.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[t]}))});else await m.hover();await pg.waitForTimeout(700);
 /* 页面在最底下，卡片少一行会带出一次滚动，说明收起后 0.2 秒内自己回来 */ck(nm+' 悬停浮层出现',await pg.locator('#tip').waitFor({state:'visible',timeout:1500}).then(()=>true,()=>false));await shot('印记悬停');
 if(!o.hasTouch){await pg.evaluate(()=>scrollTo(0,0));await pg.waitForTimeout(300);/* 滚动会收起说明，先滚到位再移鼠标 */await pg.locator('#realm').hover();await pg.waitForTimeout(400);ck(nm+' 顶条悬停五枚',await pg.locator('#tip .jm').count()===5);await shot('顶条悬停');await pg.mouse.move(5,5)}
 /* 场景画右下角的印记 */
 await pg.evaluate(()=>scrollTo(0,0));await pg.waitForTimeout(500);await quiet();
 const j=await pg.evaluate(()=>{const e=$('#stage .sbj'),b=e.getBoundingClientRect(),s=$('#stage').getBoundingClientRect(),l=$('#stage .sbl').getBoundingClientRect();return {n:e.querySelectorAll('.jmk').length,names:[...e.querySelectorAll('small')].filter(x=>x.offsetWidth).map(x=>x.textContent).join(),in:b.width>0&&b.right<=s.right&&b.bottom<=s.bottom&&b.top>=s.top,clear:b.left>=l.right||b.bottom<=l.top,tip:e.querySelectorAll('[data-tipk^="jie:"]').length}});
 ck(nm+' 场景画右下角印记',j.n===5&&j.names===(o.hasTouch?'':'大成道果')&&j.in&&j.clear&&j.tip===5,j);await shot('场景印记');
 await pg.evaluate(()=>{fight(MAPS[0].mons[0]);S.view='cult';force=dirty=true});await pg.waitForFunction(()=>!$('#sbr').hidden);await pg.waitForTimeout(100);
 const k=await pg.evaluate(()=>{const e=$('#stage .sbj').getBoundingClientRect(),r=$('#sbr').getBoundingClientRect();return [$('#sbr').hidden,e.width,e.bottom,r.top]});
 ck(nm+' 斩妖时不压妖兽血条',!k[0]&&(o.hasTouch?k[1]===0:k[1]>0&&k[2]<=k[3]),k);await shot('场景印记-斩妖中');
 await pg.evaluate(()=>{stop();S.view='herb';force=dirty=true});await pg.waitForTimeout(300);ck(nm+' 别的页不显示',await pg.locator('#stage .sbj').count()===0);
 /* 各场景：有角色的都带灵光，关掉后全没有 */
 await pg.evaluate(()=>{S.jie[4]=2});
 const scenes=()=>pg.evaluate(async()=>{const r={},w=()=>new Promise(f=>setTimeout(f,120));S.hp=maxHp();
  for(const [v,a] of [['cult','x1'],['ti','t1'],['ti','t2'],['herb'],['wood'],['mine'],['forge'],['fa','fa1'],['zhen'],['yushou'],['dong'],['dg'],['combat']]){stop();if(ACT[v]){const id=a||ACT[v].find(x=>!x.self||1).id;S.act={id,sk:v,t:0,dur:9e9}}S.view=v;stKey='';stageSync();r[v+(a||'')]=document.querySelectorAll('#stage .jgl').length;await w()}S.act=null;return r});
 let s=await scenes();ck(nm+' 各场景有灵光',Object.values(s).every(x=>x===1),s);
 await pg.evaluate(()=>{S.act=null;S.view='combat';fight(MAPS[0].mons[0]);force=dirty=true});await pg.waitForTimeout(700);ck(nm+' 战斗中有灵光',(await look()).ring===1,await look());await shot('斩妖-第三档');
 await pg.evaluate(()=>{stop();S.view='opt';force=dirty=true});await pg.waitForTimeout(400);await quiet();await pg.locator('[data-glow]').click();await pg.waitForTimeout(300);
 s=await scenes();ck(nm+' 关掉开关全部无灵光',Object.values(s).every(x=>x===0),s);
 const FX='#stage :is(.jg,.jsp,.jfl,.jda,.jqi,.jms,.jpt)',fx=off=>pg.evaluate(async([FX,off])=>{const r=[];S.meta.noGlow=off;S.view='cult';S.act={id:'x1',sk:'cult',t:0,dur:9e9};for(let b=0;b<=5;b++)for(const t of b?[0,1,2]:[0]){S.bt=Math.min(4,b);S.jie={};for(let i=0;i<b;i++)S.jie[i]=t;stageSync();r.push([b,t,document.querySelectorAll(FX).length,$('#stage svg').innerHTML.length])}S.act=null;return r},[FX,off]);
 const on=await fx(false),of=await fx(true);ck(nm+' 境界异象：每个境界每档都不同，关掉后全无',new Set(on.map(x=>x[3])).size===16&&on.every((x,i)=>x[3]!==of[i][3])&&of.every(x=>x[2]===0),[on,of]);
 ck(nm+' 无报错',!errs.length,errs);await cx.close()}));
await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
