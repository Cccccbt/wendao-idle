/* 斩妖页战斗图表（v0.182.2）：战况里两处伤害统计都跟着战斗走；四张战斗图在战况里画出，斩妖页招式配置里不再有，招式页还有。
   用法：仓库根目录开 python3 -m http.server 8765，node tests/dpstot.test.js */
const {chromium}=require('playwright');let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
for(const o of [{viewport:{width:1600,height:1000}},{viewport:{width:390,height:844},isMobile:true,hasTouch:true}]){const w=o.viewport.width,c=await b.newContext(o),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:8765/?test=1');await p.waitForTimeout(500);await p.evaluate(()=>{if(!TESTMODE)setMode(true)});await p.waitForTimeout(700);
 /* 先停在战况页再开打，看的是就地更新，不是整页重画 */
 await p.evaluate(()=>{document.getElementById('modal').hidden=true;S.tested=3;tSetup(2,'火');tSuit(2,'火',0);recalc();S.hp=maxHp();S.mp=maxMp();S.act=null;C.mon=null;C.fd={};C.ft=0;S.fights=[];S.view='combat';cSec='fight';force=dirty=true});await p.waitForTimeout(500);
 await p.evaluate(()=>{/* 打不死，免得一只接一只时正好撞上清零 */MONM[MAPS[2].mons[0]].hp=1e12;fight(MAPS[2].mons[0])});
 const f=()=>p.evaluate(()=>['#dpsNow','#dpsTot'].map(q=>{const e=document.querySelector(q);return [document.querySelectorAll(q).length,e?e.querySelectorAll('.dpsbar i').length:-1,e?e.innerText.replace(/\s+/g,' '):'']}));
 await p.waitForFunction(()=>Object.keys(C.fd||{}).length>0,null,{timeout:15000});await p.waitForTimeout(1200);
 const r=await f();ok(r.every(x=>x[0]===1&&x[1]>0),`${w}：打斗中「每秒输出」和「伤害统计 · 本场」都有占比条`,r);
 const g=await p.waitForFunction(()=>document.querySelectorAll('.k-dm .dmb').length&&document.querySelector('.k-hp polyline'),null,{timeout:15000}).then(()=>true,()=>false);
 const h=await p.evaluate(()=>[...document.querySelectorAll('.omp')].map(e=>[e.className,e.offsetWidth,e.offsetHeight]));ok(g&&h.length>=3&&h.every(x=>x[1]>200&&x[2]>80),`${w}：打斗中战况里的图都画出来`,h);
 const n=async f=>{await p.evaluate(f);await p.waitForTimeout(400);return p.evaluate(()=>document.querySelectorAll('.omp').length)};
 const cf=await n(()=>{cSec='cfg';S.cfgTab='zs';force=dirty=true}),zs=await n(()=>{S.view='zs';force=dirty=true});ok(cf===0&&zs>=3,`${w}：斩妖页招式配置里没有图，招式页有`,[cf,zs]);await c.close()}
ok(!errs.length,'没有控制台报错',errs.slice(0,3));await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e);process.exit(1)});
