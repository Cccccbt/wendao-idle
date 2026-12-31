/* 回归：v0.122.1 妖兽先站好再挨打：秒杀时每只都完整露面、招式打到再倒；刷怪间隔不变；切页回来妖兽还在；减少动效照常
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/enter.test.js */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const run=async(nm,o,sp,bs)=>{const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(1000);
 const r=await pg.evaluate(async([sp,bs])=>{NOSAVE=true;$('#modal').hidden=true;S.root=['金'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[90]);SPL.forEach(x=>{if(!S.spl.includes(x.id))S.spl.push(x.id)});if(bs)S.bs=bs;S.spells=sp;const b=addBeast('wolf');b.tier=4;b.role='fight';b.hp=bMaxHp(b);recalc();S.hp=maxHp();S.view='combat';S.cmap=0;fight('shanxiao');force=dirty=true;
  const k0=S.meta.st.kills,T0=performance.now(),lives=[];let on=null,prev=null;const G=id=>document.getElementById(id);
  const look=()=>{const e=G('mh');return {full:!!e&&!!e.firstChild&&+(e.getAttribute('opacity')??1)>.98,x:e?+(/translate\(([-\d.]+)/.exec(e.getAttribute('transform'))||[0,0])[1]:0}};
  /* 从能挨打（C.mon 有了）那一帧起看：站好没有；它死时本体或替身还在不在 */
  const born=[];let both=0,empty=0,walk=0,ghost=0,deaths=0,kt=[];
  await new Promise(done=>{const f=()=>{S.hp=maxHp();S.mp=maxMp();C.zy=99;const m=C.mon;if(m&&!prev){const l=look();born.push({...l,hp:C.mhp===m.hp})}if(!m&&prev){deaths++;kt.push(performance.now());requestAnimationFrame(()=>{const g=G('mg');if(g&&g.firstChild)ghost++})}{const g=G('mg'),h=G('mh'),gh=!!(g&&g.firstChild),vis=!!(h&&h.firstChild);if(gh&&vis)both++;if(!gh&&!vis&&!m)empty++;if(vis&&!m){const x=look().x;if(Math.abs(x-440)>1&&C.mAt<performance.now()-400)walk++}}prev=m;performance.now()-T0<16000?requestAnimationFrame(f):done()};setTimeout(()=>requestAnimationFrame(f),0)});
  const gap=kt.slice(1).map((x,i)=>x-kt[i]).sort((a,b)=>a-b);
  const kills=S.meta.st.kills-k0;/* 切页再回来 */S.act={type:'none'};S.view='cult';force=dirty=true;await new Promise(r=>setTimeout(r,500));S.view='combat';S.cmap=4;MONM.tianmo.hp=1e12;/* 够厚，免得回来那一刻正好刚打死 */fight('tianmo');force=dirty=true;await new Promise(r=>setTimeout(r,1500));const back=look().full;S.view='cult';force=dirty=true;await new Promise(r=>setTimeout(r,300));S.view='combat';force=dirty=true;await new Promise(r=>setTimeout(r,600));
  return {both,empty,walk,born:born.slice(1),deaths,ghost,kills,gap:Math.round(gap[gap.length>>1]||0),back,back2:look().full,left:G('mg')?G('mg').childElementCount:-1}},[sp,bs]);await pg.close();return {...r,errs}};
const A=await Promise.all([run('1600',{viewport:{width:1600,height:1000}},['longyan','fentianhuo','wanjian','tatian']),run('390',devices['iPhone 13'],['jifeng','bengquan','huoqiu','bingzhui']),run('rm',{viewport:{width:1600,height:1000},reducedMotion:'reduce'},['longyan','bengquan','huoqiu','bingzhui'])]);
['1600','390','减少动效'].forEach((nm,i)=>{const r=A[i];console.log('    ',nm,'击杀',r.kills,'间隔中位',r.gap+'ms');
 ck(nm+' 能挨打时妖兽都已完整站好',r.born.length>=3&&r.born.every(b=>b.full),r.born.filter(b=>!b.full));
 ck(nm+' 每只都从满血打起（没有余劲）',r.born.every(b=>b.hp),r.born);
 if(i<2)ck(nm+' 旧的倒完、空一下，新的才原地浮现',r.both===0&&r.empty>=r.deaths*2&&r.walk===0,r);
 if(i<2)ck(nm+' 每只死后都等招式打到再倒',r.ghost>=r.deaths-1,r);
 ck(nm+' 切页回来妖兽还在，无报错',r.back&&r.back2&&!r.errs.length,r)});
await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})();
