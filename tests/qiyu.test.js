/* 回归：奇遇小球（v0.108.2）——没有奇遇不显示，点一下展开，选完收起，旧存档等着的奇遇照样能点
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/qiyu.test.js（SHOT=目录 时顺便截图） */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
for(const [nm,o] of [['1600',{viewport:{width:1600,height:900},deviceScaleFactor:2}],['1280',{viewport:{width:1280,height:720}}],['900',{viewport:{width:900,height:800}}],['390',devices['iPhone 13']]]){
 const cx=await br.newContext({...o,defaultBrowserType:undefined}),pg=await cx.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(URL);await pg.waitForTimeout(600);
 await pg.evaluate(()=>{S.root=['金'];S.tested=3;S.meta.hg={i:99,off:true,done:true};S.gold=5e4;$('#modal').hidden=true;recalc();start('x1');for(let i=0;i<40;i++)log('测试消息 '+i);LOGALL=true;force=dirty=true});
 await pg.waitForTimeout(400);
 ck(nm+' 无奇遇不显示',await pg.locator('#qyb').isHidden()&&await pg.locator('#qyp').isHidden());
 /* 等着处理的奇遇存进档里，刷新后（等于读旧档）小球要在 */
 await pg.evaluate(()=>{S.ev={done:{},next:S.time+9999,pend:'qiren'};save()});await pg.reload();await pg.waitForTimeout(900);
 await pg.evaluate(()=>{$('#modal').hidden=true;for(let i=0;i<40;i++)log('测试消息 '+i);LOGALL=true;force=dirty=true});await pg.waitForTimeout(300);
 ck(nm+' 读档后小球出现、卡片未展开',await pg.locator('#qyb').isVisible()&&await pg.locator('#qyp').isHidden());
 const g=await pg.evaluate(()=>{const q=$('#qyb').getBoundingClientRect(),s=$('#rside').getBoundingClientRect();return {q:[q.left,q.top,q.right,q.bottom],side:[s.left,s.top,s.right,s.bottom],w:innerWidth,h:innerHeight,ov:document.documentElement.scrollWidth-innerWidth}});
 ck(nm+' 在屏幕内、无横向溢出',g.q[2]<=g.w&&g.q[3]<=g.h&&g.ov<=0,g);
 if(g.w>1100)ck(nm+' 不压右栏',g.side[3]<=g.q[1],g);
 else{await pg.evaluate(()=>scrollTo(0,1e6));await pg.waitForTimeout(300);const e=await pg.evaluate(()=>[$('#rside').getBoundingClientRect().bottom,$('#qyb').getBoundingClientRect().top]);ck(nm+' 滚到底时不压内容',e[0]<=e[1],e);await pg.evaluate(()=>scrollTo(0,0));await pg.waitForTimeout(300)}
 if(SHOT)await pg.screenshot({path:`${SHOT}/小球-${nm}.png`});
 const hit=()=>o.hasTouch?pg.locator('#qyb').tap():pg.locator('#qyb').click();
 await hit();ck(nm+' 点一下展开',await pg.locator('#qyp').isVisible()&&await pg.locator('#qyp [data-evo]').count()===2);
 await pg.mouse.move(5,300);await pg.waitForTimeout(300);if(SHOT)await pg.screenshot({path:`${SHOT}/展开-${nm}.png`});
 await hit();ck(nm+' 再点收起',await pg.locator('#qyp').isHidden()&&await pg.locator('#qyb').isVisible());
 await hit();await pg.locator('#qyp [data-evo="0"]').click();await pg.waitForTimeout(300);
 const r=await pg.evaluate(()=>({gold:S.gold,pend:S.ev.pend,done:S.ev.done.qiren,t:$('#qyp').textContent}));
 ck(nm+' 选完：扣灵石、记完成、球消失、显示结果',r.gold<5e4&&!r.pend&&r.done===1&&/你买下了/.test(r.t)&&await pg.locator('#qyb').isHidden(),r);
 await pg.evaluate(()=>{S.ev.res[1]=S.time});await pg.waitForTimeout(400);ck(nm+' 结果到时收起',await pg.locator('#qyp').isHidden());
 /* 真实触发 */
 await pg.evaluate(()=>{S.ev.next=0;evTick()});await pg.waitForTimeout(300);ck(nm+' 触发后只出小球',await pg.locator('#qyb').isVisible()&&await pg.locator('#qyp').isHidden());
 ck(nm+' 无报错',!errs.length,errs);await cx.close()}
await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
