/* 回归：五只首领的本事（v0.210，C 2026-12-30）：到点就放、闪不开、护盾能挡；冰封震魂只往后推，解控马上放，倒地照放；血线以下加快；
   和白骨甲、玄甲各走各的计时；斩妖页有「下一次本事还有几秒」，每样本事有自己的图标，说明放悬停
   用法：node tests/boss.test.js（SHOT=目录 顺便截图） */
const {chromium,devices}=require('playwright'),path=require('path'),SHOT=process.env.SHOT;
const URL=process.env.URL||'file://'+path.join(__dirname,'..','index.html');
(async()=>{const br=await chromium.launch();let bad=0;const errs=[],ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const open=async o=>{const p=await(await br.newContext(o)).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(800);return p};
const p=await open({viewport:{width:1500,height:1000},deviceScaleFactor:SHOT?2:1});
const r=await p.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;const o={},DT=.05;
 S=freshLife(freshMeta());S.bt=4;S.tested=3;S.root=['火'];S.gu=['腿'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;for(const k in SK)S.xp[k]=XPT[98];S.spl=[];S.spells=[];recalc();
 /* 记下每一下：[秒, 名字, 掉血]。人不还手、不会死 */const H=[],mh=monHit;let t=0;monHit=(m,x,tag,ab)=>{const a=C.taken,s=C.sh;mh(m,x,tag,ab);H.push([+t.toFixed(2),tag||'',C.taken-a,!!ab,s-C.sh])};
 const run=(id,sec,f)=>{H.length=0;stop();S.act={sk:'combat',id};resetC();C.mon=null;S.hp=maxHp();for(let i=0;i<60&&!C.mon;i++)combat(DT);H.length=0;C.bm.at=0;C.bm.nx=null;C.mt=0;for(t=0;t<sec-1e-9;t+=DT){S.hp=maxHp();S.mp=0;C.oi=0;C.ow=9;C.mhp=C.mon.hp;if(f)f(t);C.bsT=0;combat(DT);if(!C.mon)break}return H.filter(x=>x[3]).map(x=>[x[1],x[0]])};
 const near=(a,b)=>a.length===b.length&&a.every((x,i)=>x[0]===b[i][0]&&Math.abs(x[1]-b[i][1])<.12);
 o.hu=run('huwang',17);o.huOk=near(o.hu,[['狐火',4],['狐火',10],['狐火',16]]);
 o.burn=(()=>{let b=0;run('huwang',5,t=>{b=Math.max(b,C.pburn)});return b})();
 o.gu=run('gujiang',10);o.guOk=near(o.gu,[['骨刺',4],['骨刺',9]]);o.ar=C.bm.ar;/* 白骨甲开场两层，每 4 秒一层，不被骨刺清掉计时 */
 o.long=run('yanlong',13,t=>{C.mhp=C.mon.hp*.4});o.longOk=near(o.long,[['龙息',4],['召唤',8],['龙息',8],['龙息',12]].sort((a,b)=>a[1]-b[1]))||near(o.long,[['龙息',4],['龙息',8],['召唤',8],['龙息',12]]);
 o.xw=run('xuanwu',11,t=>{o.sh4=o.sh4||C.bm.sh>0&&t});o.xwOk=near(o.xw,[['寒潮',4],['寒潮',10]]);
 o.mo=run('tianmozun',9);o.moOk=near(o.mo,[['天魔焰',4],['召唤',8]]);
 o.mo2=run('tianmozun',9,t=>{C.mhp=C.mon.hp*(t>2?.5:1)});o.mo2Ok=o.mo2.filter(x=>x[0]==='魔影').length===2;
 /* 闪不开：身法顶天、开着身法，平常的下全躲，本事照中 */{const m=MONM.huwang,a=m.acc;m.acc=1;const l=[],k=[];for(let n=0;n<6;n++){run('huwang',11,()=>{C.dodgeT=5});l.push(...H.filter(x=>x[3]));k.push(...H.filter(x=>!x[3]))}o.dodge=[l.length===12&&l.every(x=>x[2]>0),k.filter(x=>!x[2]).length>k.length*.5];m.acc=a}
 /* 护盾能挡 */run('huwang',5,()=>{C.sh=1e9});o.shield=H.filter(x=>x[3]).map(x=>[x[2],x[4]>0]);
 /* 冰封推后：3 到 6 秒冻着，解冻那一刻放，下一次从那一刻起再数 6 秒 */o.fz=run('huwang',13.5,t=>{C.frozen=t>=3&&t<6?.2:Math.min(C.frozen,.01)});o.fzOk=o.fz.length===2&&o.fz[0][1]>=6&&o.fz[0][1]<6.4&&Math.abs(o.fz[1][1]-o.fz[0][1]-6)<.12;
 o.down=run('huwang',5,t=>{C.down=.5});/* 倒地照放 */
 /* 最重一下不过气血上限六成（攻击调高也封住） */{const m=MONM.huwang,a=m.atk;m.atk=1e6;H.length=0;run('huwang',5);o.cap=H.every(x=>x[2]<=Math.round(maxHp()*.6)+1);m.atk=a}
 /* 数和图标 */o.num=Object.entries(BAL.boss).every(([k,v])=>MONM[k].hp===v.hp&&MONM[k].atk===v.atk&&MONM[k].spd===v.spd);
 const ks=[...new Set(Object.values(BAL.boss).flatMap(b=>b.ab.map(a=>a.k)))];o.ic=ks.length===7&&new Set(ks.map(k=>fxIc(k))).size===7&&ks.every(k=>MVG[k]&&BSA[k]);
 o.zm=[MONM.cc_dd_d&&MONM.cc_dd_d.atk,MONM.yanlong.atk];o.txt=boTxt(MONM.tianmozun);monHit=mh;return o});
ck('狐火：开战 4 秒，之后每 6 秒，并灼身 3 秒',r.huOk&&r.burn>2.8,[r.hu,r.burn]);ck('骨刺每 5 秒；白骨甲自己每 4 秒加一层，互不清零',r.guOk&&r.ar===4,[r.gu,r.ar]);
ck('龙息气血过半后每 4 秒，召唤每 8 秒',r.longOk,r.long);ck('寒潮每 6 秒；玄甲照旧开战 4 秒缩一次',r.xwOk&&r.sh4>3.9&&r.sh4<4.3,[r.xw,r.sh4]);ck('天魔焰、召唤',r.moOk,r.mo);ck('魔影六成以下才有，每 6 秒',r.mo2Ok,r.mo2);
ck('本事闪不开，平常的下还闪得开',r.dodge.every(Boolean),r.dodge);ck('护盾能挡',r.shield.length===1&&!r.shield[0][0]&&r.shield[0][1],r.shield);ck('冰封只往后推，解冻马上放，从放出那一刻再数',r.fzOk,r.fz);ck('倒地照放',r.down.length===1,r.down);
ck('一下最多打掉六成',r.cap);ck('首领的气血、攻击、出手照数值表',r.num);ck('七样本事各有各的图标和画面',r.ic);ck('说明里没有蓄力、打断，写着闪不开',/闪不开/.test(r.txt)&&!/蓄力|打断/.test(r.txt),r.txt);
for(const [n,d] of [['1500',{viewport:{width:1500,height:1000},deviceScaleFactor:SHOT?2:1}],['390',{...devices['iPhone 13']}]]){const q=await open(d);
 await q.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S=freshLife(freshMeta());S.bt=4;S.tested=3;S.root=['火'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;for(const k in SK)S.xp[k]=XPT[98];S.meta.kills={tianmozun:900};S.spl=[];S.spells=[];recalc();S.view='combat';cSec='fight';S.act={sk:'combat',id:'tianmozun'};resetC();force=dirty=true;render()});
 await q.waitForFunction(()=>!!C.mon&&C.bm.at>1,null,{timeout:15000});await q.evaluate(()=>{S.hp=maxHp();C.sh=1e9;C.mhp=C.mon.hp*.55});await q.waitForTimeout(400);
 const u=await q.evaluate(()=>{const c=document.getElementById('mcw'),x=()=>document.getElementById('mcs').textContent;return new Promise(z=>{const a=x();setTimeout(()=>z({hid:c.hidden,n:document.getElementById('mcn').textContent,svg:!!c.querySelector('svg'),a,b:x(),of:c.scrollWidth>c.clientWidth+1,chips:[...document.querySelectorAll('.boch .dch')].map(e=>[e.textContent,!!e.querySelector('svg'),e.dataset.tipk]),fx:fxList('m').filter(e=>/^ab/.test(e.k)).map(e=>e.n)}),500)})});
 ck(n+'：小条写着下一样本事和还有几秒，会走',!u.hid&&u.svg&&/天魔焰|魔影|召唤/.test(u.n)&&/秒后放/.test(u.a)&&u.a!==u.b&&!u.of,u);ck(n+'：三样本事列成图标',u.chips.length===3&&u.chips.every(x=>x[1]),u.chips);ck(n+'：悬停的状态里有每样本事',u.fx.length===3,u.fx);
 const tp=await q.evaluate(()=>[TIPS.boab('tianmozun.abmo'),TIPS.boab('gujiang.armor')].map(h=>h.replace(/<[^>]*>/g,'')));ck(n+'：悬停写明怎么放',/每 6 秒/.test(tp[0])&&/每 4 秒/.test(tp[0])&&/闪不开/.test(tp[0])&&/白骨甲/.test(tp[1]),tp);
 await q.evaluate(()=>{C.frozen=9;C.bm.nx=[0,99,99]});await q.waitForTimeout(300);ck(n+'：冻着时写「解控就放」',await q.evaluate(()=>document.getElementById('mcs').textContent==='解控就放'));
 if(SHOT){await q.evaluate(()=>{C.frozen=0;C.mhp=C.mon.hp*.5});await q.waitForTimeout(900);await q.locator('.foe').first().screenshot({path:`${SHOT}/boss-bar-${n}.png`})}await q.context().close()}
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
