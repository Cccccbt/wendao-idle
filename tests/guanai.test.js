/* 修行关隘（规格 63）：每道三样料、三门统一的加成、老存档读进来、三样都要交齐才过、卡片在宽屏和手机上写得全
   用法：node tests/guanai.test.js；SHOT=目录/ 存截图 */
const {chromium}=require('playwright'),path=require('path'),SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const URL='file://'+path.join(__dirname,'..','index.html');
for(const w of [1440,390]){const p=await(await b.newContext({viewport:{width:w,height:900},deviceScaleFactor:SHOT?2:1})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto(URL);await p.waitForTimeout(500);
 if(w===1440){const r=await p.evaluate(()=>{const o={};for(const k in STG)o[k]=sumB(STG[k]);return {o,n:Object.values(STG).flat().map(g=>Object.keys(g.in).length),f:Object.fromEntries(Object.entries(STG).map(([k,l])=>[k,[...new Set(l.filter((g,i)=>i%2===0).map(g=>JSON.stringify(g.b)))].join()]))}});
  const near=(a,b)=>Object.keys({...a,...b}).every(k=>Math.abs((a[k]||0)-(b[k]||0))<1e-9);
  ck('每道三样',r.n.length===30&&r.n.every(x=>x===3),r.n);ck('每境界第一道只给底子，五道一样',r.f.ti==='{"hpp":0.05}'&&r.f.fa==='{"mpp":0.05}'&&r.f.shen==='{"crit":0.01}',r.f);
  ck('炼体加起来',near(r.o.ti,{hpp:.35,red:.09,melee:.1,cdr:.03,cuts_ti:.2,steal:.03,dmg:.1,trib:.1}),r.o.ti);ck('炼法加起来',near(r.o.fa,{mpp:.25,mpRegen:.3,spell:.05,xp_fa:.03,cuts_fa:.2,dmg:.05}),r.o.fa);
  ck('神识加起来',near(r.o.shen,{crit:.05,dodge:.04,dbl_alch:.02,dbl_forge:.015,soul:.2,beast:.1,pupEff:.1,cuts_shen:.2,cdr:.03,xp_all:.03}),r.o.shen)}
 /* 老存档：从 localStorage 真读 */
 await p.evaluate(()=>{NOSAVE=true;S.root=['火'];S.gu=['拳'];S.tested=3;S.bt=1;S.name=S.name||'试';for(const k in SK)S.xp[k]=XPT[39];S.stg={ti:3,fa:3,shen:3};S.sv='0.206.0';S.meta.lastVer='0.206.0';S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.act=null;S.queue=[];S.bank={yijindai:1,fu_zhumai:1,tongxuanxiang:1};S.st.kills=9;S.saved=Date.now();localStorage.clear();localStorage.setItem(KEY,JSON.stringify(S))});
 await p.reload();await p.waitForTimeout(1500);
 let r=await p.evaluate(()=>{NOSAVE=true;recalc();const m=(S.meta.migNote||{rows:[]}).rows.filter(r=>r[0]==='0.207.0').map(r=>r[1]);const g=STG.ti.slice(0,3).reduce((s,g)=>s+(g.b.melee||0),0);return {f:LOADFAIL&&LOADFAIL.why,stg:S.stg,m,g,sv:S.sv}});
 ck(w+' 老存档读得进，已过的不退',!r.f&&r.stg.ti===3&&r.stg.fa===3&&r.stg.shen===3,r);ck(w+' 读档提示两条',r.m.length===2&&/不用重过/.test(r.m[0])&&/妖兽/.test(r.m[1]),r.m);
 await p.evaluate(()=>{SGS().off=true;S.meta.hg={i:99,off:true,done:true};$('#modal').hidden=true});
 /* 缺哪样都过不了，交齐才过，三样都扣 */
 for(const k of ['ti','fa','shen']){r=await p.evaluate(k=>{const a=ALLACT['stg_'+k+3],o={},q=Object.keys(a.in);S.act=null;for(const i of q)S.bank[i]=a.in[i]+1;for(const i of q){S.bank[i]=a.in[i]-1;o[i]=canDo(a);S.bank[i]=a.in[i]+1}o.all=canDo(a);const c0=S.stg[k];start(a.id);for(let t=0;t<400&&S.stg[k]===c0;t++)tick(.1);$('#modal').hidden=true;return {o,q,n:q.map(i=>S.bank[i]||0),up:S.stg[k]-c0,act:S.act}},k);
  ck(`${w} ${k} 缺一样过不了，交齐才过`,r.q.every(i=>/缺少/.test(r.o[i]))&&!r.o.all&&r.up===1&&r.n.every(x=>x===1),r)}
 /* 五个境界的页面：三样料和加成都写着，不溢出 */
 for(const bt of [0,1,2,3,4])for(const k of ['ti','fa','shen']){r=await p.evaluate(([bt,k])=>{S.bt=bt;S.act=null;for(const s in SK)S.xp[s]=XPT[LVCAP[bt]-1];S.stg={ti:bt*2+1,fa:bt*2+1,shen:bt*2+1};const g=STG[k][bt*2+1];S.bank={};Object.entries(g.in).forEach(([i,n],j)=>S.bank[i]=j===2?n-1:n);recalc();S.view=k;$('#modal').hidden=true;force=dirty=true;render();const t=$('#view').innerText,c=$(`#view [data-act="stg_${k}${bt*2+1}"]`)||[...document.querySelectorAll('#view .card,#view .cardw')].find(x=>x.innerText.includes(g.n));
   return {miss:Object.keys(g.in).map(i=>ITEMS[i].n).filter(n=>!t.includes(n)),fx:t.includes(fxText(g.b)),ov:document.documentElement.scrollWidth-innerWidth,bad:/undefined|NaN|\[object/.test($('#view').innerHTML)}},[bt,k]);
  ck(`${w} ${['炼气','筑基','金丹','元婴','化神'][bt]} ${k} 三样料、加成写全，不溢出`,!r.miss.length&&r.fx&&r.ov<=0&&!r.bad,r);
  if(SHOT&&(bt===1||bt===4))await p.screenshot({path:`${SHOT}${w}-${bt}-${k}.png`,fullPage:true})}
 ck(w+' 无脚本报错',!er.length,er)}
await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
