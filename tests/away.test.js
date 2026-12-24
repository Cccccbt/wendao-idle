/* 回归：v0.141.1 出关时长。页面在后台时浏览器一分钟才让计时器动一次，回来要报总时长和全部收获，不能只报最后一分钟
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/away.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const c=await br.newContext(),pg=await c.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));
/* 可拨的钟：_p 拨网页计时，_w 拨钟表；_h 当作在后台。钟表偏移和前后台跨刷新保留 */
await pg.addInitScript(()=>{const p=performance.now.bind(performance),d=Date.now.bind(Date);window._p=0;window._w=+(sessionStorage._w||0);window._h=sessionStorage._h==='1';performance.now=()=>p()+_p;Date.now=()=>d()+_w;Object.defineProperty(document,'hidden',{get:()=>_h});
 window.HID=v=>{_h=v;sessionStorage._h=v?'1':'';document.dispatchEvent(new Event('visibilitychange'))};window.ADV=(s,sleep)=>{if(!sleep)_p+=s*1000;_w+=s*1000;sessionStorage._w=_w}});
await pg.goto(URL);await pg.waitForTimeout(500);
await pg.evaluate(()=>{S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.meta.lastVer=VERSION;S.orders=[];recalc();start('x1');$('#modal').hidden=true;save()});
const adv=async(s,n=1,sleep)=>{for(let i=0;i<n;i++){await pg.evaluate(([s,z])=>ADV(s,z),[s,sleep]);await pg.waitForTimeout(250)}};
const st=()=>pg.evaluate(()=>({open:!$('#modal').hidden,t:$('#mbody').innerText,xp:S.xp.cult,time:S.time,away:!!S.away}));
const close=()=>pg.evaluate(()=>{$('#modal').hidden=true;$('#mbody').innerHTML=''});
const hid=v=>pg.evaluate(v=>HID(v),v);
const xpIn=t=>{const m=t.match(/修炼 \+([\d,.]+)/);return m?+m[1].replace(/,/g,''):0};

let a=await st();await hid(true);await adv(60,12);let m=await st();ck('在后台时不弹窗',!m.open,m);
await hid(false);await pg.waitForTimeout(300);let b=await st();
ck('后台 12 分钟：报 12 分钟',b.open&&/闭关了 12 分钟/.test(b.t),b);ck('收益按 12 分钟算',b.time-a.time>=720&&b.time-a.time<740,[a.time,b.time]);
ck('窗口里的修为是整段的',Math.abs(xpIn(b.t)-(b.xp-a.xp))<=Math.max(2,(b.xp-a.xp)*.02),[xpIn(b.t),b.xp-a.xp]);ck('报完清掉',!b.away,b);

await close();await hid(true);await adv(3,5);await hid(false);await pg.waitForTimeout(300);b=await st();ck('切走一小会儿不弹窗',!b.open&&!b.away,b);

/* 载入前关掉存档：pagehide 会按拨过的钟再存一次，盖掉离开的时间 */
await close();a=await st();await hid(true);await adv(60,5);await pg.evaluate(()=>{save();NOSAVE=true;ADV(300)});await pg.evaluate(()=>{sessionStorage._h=''});await pg.reload();await pg.waitForTimeout(500);b=await st();
ck('后台页被回收再载入：接着累计',b.open&&/闭关了 10 分钟/.test(b.t),b);ck('回收后收益也是整段',b.time-a.time>=600&&b.time-a.time<625,[a.time,b.time]);

await close();a=await st();await adv(7200,1,true);await pg.waitForTimeout(500);b=await st();ck('电脑睡眠两小时：算进闭关',b.open&&/2 小时/.test(b.t)&&b.time-a.time>=7200,b);

await close();await pg.evaluate(()=>{save();NOSAVE=true;ADV(3600)});await pg.reload();await pg.waitForTimeout(800);b=await st();ck('关页一小时再开：照旧',b.open&&/1 小时 0 分钟/.test(b.t),b);
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
