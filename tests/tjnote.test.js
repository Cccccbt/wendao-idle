/* 升阶改算法的读档提示（v0.199.0，规格 54）：升过阶的老存档第一次读档弹一次，写明哪几件重算、气血和每秒伤害从多少到多少，每一项都有图标；
   原来的数要和旧版本真算出来的一样；再读不弹；没有升过阶的法宝、只升过白板的不出；只在囊里的只列名字。
   一律写进 localStorage 再重新载入，走真读档。用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/tjnote.test.js；SHOT=目录/ 出截图 */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';let bad=0;const ok=(c,n,x)=>{console.log((c?'通过 ':'失败 ')+n+(c?'':' '+JSON.stringify(x)));if(!c)bad++};
(async()=>{const b=await chromium.launch(),errs=[];
const open=async(set,sv='0.198.0')=>{const p=await(await b.newContext({viewport:{width:1400,height:900},deviceScaleFactor:2})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL+'?test=1');await p.waitForTimeout(500);await p.evaluate(()=>{if(!TESTMODE)setMode(true)});await p.waitForFunction(()=>typeof tSetup==='function'&&typeof tjUp==='function'&&TESTMODE);await p.waitForTimeout(300);
 const w=await p.evaluate(([set,sv])=>{S.tested=3;(0,eval)('('+set+')')();TJWAS=1;recalc();const h=maxHp();TJWAS=0;recalc();const o=JSON.parse(JSON.stringify(S));o.sv=sv;o.meta.lastVer=sv;delete o.v199;delete o.tjq;delete o.tjo;delete o.meta.migNote;o.v193=1;delete o.aoq;delete o.hbq;o.st.kills=o.meta.st.kills=99;o.last=Date.now();NOSAVE=true;localStorage.setItem(KEY,JSON.stringify(o));return {was:h,now:maxHp()}},[String(set),sv]);
 await p.reload();await p.waitForTimeout(1600);return [p,w]};
const see=p=>p.evaluate(()=>{const e=$('.tjn');return {f:LOADFAIL,shown:!$('#modal').hidden,o:S.tjo,q:S.tjq,t:e&&e.textContent,ic:e?e.querySelectorAll('.tjg svg').length:0,g:e?[...e.querySelectorAll('.tjg')].map(x=>x.textContent+'|'+x.dataset.tip):[],hp:maxHp(),n:e?e.querySelectorAll('.aoun>svg').length:0}});
const base=()=>{tSetup(4,'火');S.root=['火'];S.gu=['掌']};
const put=(b,t,on)=>{const u=S.uid++;S.gear.push({u,b,q:1,af:[],...(t?{t}:{})});if(on)S.eq[GEAR[b].slot]=u;return u};
const mk=src=>`()=>{const base=${base},put=${put};base();${src}}`;
{const [p,w]=await open(mk("put('yb_huqiu',5,1);put('yb_xiejia',5,1);put('yb_yingguan',5,1);put('yb_huqiu',4,0)")).catch(e=>{console.log(e.message);process.exit(1)}),r=await see(p);
 ok(!r.f&&r.shown&&r.o&&r.o.g.length&&r.o.b.length===1&&!r.q,'升过阶的老存档：弹一次，身上的和囊里的分开列',r);
 ok(r.o.h[0]===w.was&&r.o.h[1]===w.now&&r.hp===w.now,'气血前后和两套算法真算的一样',[r.o,w]);ok(r.o.h[1]<r.o.h[0]&&/最大一击/.test(r.t),'气血少了，提醒看一眼最大一击',r.t);
 ok(r.o.d[0]>0&&r.o.d[1]>0&&/每秒伤害/.test(r.t)&&/气血/.test(r.t)&&r.n>=2&&r.ic>=r.g.length,'两个数和每件法宝都有图标',r);ok(r.g.every(x=>/→/.test(x)),'每件悬停写明哪几项变了',r.g);console.log('     ',r.t);
 if(process.env.SHOT)for(const [n,w,h] of [['电脑',1400,900],['手机',390,844]]){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(500);await p.screenshot({path:process.env.SHOT+`升阶重算提示-${n}.png`})}
 await p.evaluate(()=>save());await p.reload();await p.waitForTimeout(1600);const c=await p.evaluate(()=>({hid:$('#modal').hidden||!$('.tjn'),again:/tjn/.test(noteHtml(S.meta.migNote)),q:S.tjq}));ok(c.hid&&c.again&&!c.q,'再读不弹，玉简里还能再看',c);await p.close()}
{const [p]=await open(mk("put('yb_huqiu',5,0)"));const r=await see(p);ok(!r.f&&r.o&&!r.o.g.length&&r.o.b.length===1&&!r.o.h&&r.t&&!/气血/.test(r.t),'只在囊里：列名字，不写气血',r);await p.close()}
{const [p]=await open(mk('')),r=await see(p);ok(!r.f&&!r.o&&!r.t,'没有升过阶的：不出',r);await p.close()}
{const [p]=await open(mk("const l=Object.keys(GEAR).filter(i=>!isAdv(i)&&GEAR[i].slot==='armor'&&GEAR[i].tier===1);put(l[0],5,1)")),r=await see(p);ok(!r.f&&!r.o&&!r.t,'只升过普通法宝的：算法没变，不出',r);await p.close()}
ok(!errs.length,'无报错',errs);await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
