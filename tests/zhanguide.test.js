// v0.173 战斗与装备引导：第 14 步要真排进一招、问号按版本再亮、修行指南四段、手机不溢出。SHOT=目录/ 存截图
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const one=async([w,h])=>{const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:w<500,isMobile:w<500})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
const shot=async(n,s)=>{if(process.env.SHOT)await (s?p.locator(s).first():p).screenshot({path:`${process.env.SHOT}${n}-${w}.png`})},wide=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{NOSAVE=true;S=freshLife(freshMeta());normalize(S);S.root=['金','水','木'];S.gu=['拳','剑'];S.tested=3;S.meta.hg={i:13,off:false,done:false};$('#modal').hidden=true;checkSpells();recalc();S.view='zs';force=dirty=true;render()});await p.waitForTimeout(400);
ck(w+' 打开招式页不算完成，空格亮着一个',...await p.evaluate(()=>{const r=[S.meta.hg.i,document.querySelectorAll('#ots .emp.gdhl').length,$('.gdb b').textContent];return [r[0]===13&&r[1]===1&&r[2]==='排一招',r]}));
await p.evaluate(()=>{ordMove(0,2);force=dirty=true;render()});ck(w+' 有空格时只换先后不算',await p.evaluate(()=>S.meta.hg.i===13));
await p.locator('#ots .emp.gdhl').scrollIntoViewIfNeeded();await shot('第14步');
const n0=await p.evaluate(()=>ordOn().length);await p.click('#ots .emp.gdhl');await p.waitForTimeout(200);await p.click('#modal [data-opk]:not(.cur)');await p.waitForTimeout(400);
ck(w+' 排进一招就进下一步',...await p.evaluate(n=>[S.meta.hg.i===14&&ordOn().length===n+1,[S.meta.hg.i,ordOn().length]],n0));
await p.evaluate(()=>{S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.meta.help={zs:1,gear:1,queue:1};S.view='combat';cSec='cfg';S.cfgTab='zs';force=dirty=true;render()});await p.waitForTimeout(400);
ck(w+' 看过旧版，招式配置问号再亮；队列的不亮',await p.evaluate(()=>!!document.querySelector('.cfgh .shq.lit')&&!helpLit('queue')));
await p.locator('.cfgh .shq').scrollIntoViewIfNeeded();await shot('招式配置问号');await p.click('.cfgh .shq');await p.waitForTimeout(300);
ck(w+' 点开有说明，之后不再亮',...await p.evaluate(()=>{const t=$('#modal').innerText;return [!$('#modal').hidden&&/出招顺序/.test(t)&&/破绽/.test(t)&&!/五行圆转|辅助法术|根骨灵根/.test(t)&&!helpLit('zs')&&!document.querySelector('.cfgh .shq.lit'),t.slice(0,200)]}));await shot('问号弹窗');
const all=[];for(const bt of [0,1,4]){all.push(await p.evaluate(bt=>{$('#modal').hidden=true;S.bt=bt;S.meta.gsOpen=1;S.view='opt';recalc();force=dirty=true;render();const g=document.querySelector('.gsec'),t=g.innerText;return {bt,h:['出招','流派','铭刻与共鸣','战败'].every(x=>[...g.querySelectorAll('h4')].some(e=>e.textContent===x)),fw:/法武齐鸣/.test(t),yz:/五行圆转/.test(t),ic:[...g.querySelectorAll('.rlz li>i')].every(e=>e.querySelector('svg')&&e.querySelector('svg').innerHTML.length>20),bad:/undefined|NaN/.test(t)}},bt))}
ck(w+' 修行指南四段齐、都有图标、随境界显示',all.every(x=>x.h&&x.ic&&!x.bad&&x.fw===(x.bt>2)&&x.yz===(x.bt>0)),all);
await p.evaluate(()=>[...document.querySelectorAll('.gsec h4')].find(e=>e.textContent==='出招').scrollIntoView());await p.waitForTimeout(200);await shot('修行指南');ck(w+' 不横向溢出',await wide()<=0,await wide());
await p.evaluate(()=>{S.view='gear';force=dirty=true;render()});await p.waitForTimeout(300);ck(w+' 法宝囊问号亮',await p.evaluate(()=>!!document.querySelector('#view .shq.lit')));await p.click('#view .shq');await p.waitForTimeout(200);await p.evaluate(()=>scrollTo(0,document.querySelector('#view .sh').offsetTop-80));await shot('法宝囊问号');
ck(w+' 无报错',!er.length,er)};
await Promise.all([[1600,900],[390,844]].map(one));await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
