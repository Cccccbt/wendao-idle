/* 回归：v0.122.4 守山外敌有上限：来多少次都不超过境界和品阶的上限，界面显示的就是结算用的，守得住就不扣气运
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/shoushan.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const pg=await br.newPage({viewport:{width:1600,height:1000}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(async()=>{NOSAVE=true;$('#modal').hidden=true;S.root=['金'];S.tested=3;S.meta.hg={i:99,off:true,done:true};S.sect.own=true;const t=S.meta.town=newTown('测',3);t.site='qing';
 const cap={};[0,1,2,3,4].forEach(b=>{S.bt=b;cap[b]=[0,8].map(k=>{t.rk=k;return foePow(t,500)})});
 S.bt=4;t.rk=0;const seq=[1,2,3,10,17,18,81,500,5000].map(n=>foePow(t,n));t.site='dao';const dao=foePow(t,81);t.site='qing';
 /* 第 81 次：防守够高，结算击退，气运不掉；防守不够仍会失利 */
 t.b.hushan=100;t.pfight=false;t.ev=80;t.tick=19;t.qy=60;t.gold=1e6;const sw=t.sw;const shown=foePow(t,t.ev+1);townTick();const win={ev:t.ev,qy:t.qy,sw:t.sw-sw,shown};
 t.b.hushan=0;t.b.yanwu=0;t.tick=19;t.qy=60;const g0=t.gold;townTick();const lose={qy:t.qy,g:t.gold/g0};
 t.b.hushan=100;t.tick=0;t.ev=80;S.view='sect';force=dirty=true;await new Promise(r=>setTimeout(r,500));return {cap,seq,dao,win,lose,html:document.body.innerText.includes(fmt(foePow(t,81))+' 外敌')||document.body.innerText.replace(/\s+/g,'').includes(fmt(foePow(t,81))+'外敌')}});
ck('各境界上限（九品 / 一品）',JSON.stringify(r.cap)===JSON.stringify({0:[80,144],1:[200,360],2:[500,900],3:[1500,2700],4:[3000,5400]}),r.cap);
ck('前期照旧每次强两成五，后面封顶',r.seq[0]===100&&r.seq[1]===125&&r.seq.every((x,i)=>!i||x>=r.seq[i-1])&&r.seq.slice(-4).every(x=>x===3000),r.seq);
ck('海外仙岛仍 -20%',r.dao===2400,r.dao);
ck('第 81 次守得住：声望 +5，气运不掉',r.win.ev===81&&r.win.qy>=60&&r.win.sw>=5,r.win);
ck('防守不够照样失利',r.lose.qy<50&&r.lose.g<.85,r.lose);
ck('界面显示的外敌战力就是结算用的',r.html,r);ck('无报错',!errs.length,errs);
await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})();
