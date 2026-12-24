/* 回归：v0.145.1 坐骑让秘境赶路变快（以前写反，越骑越慢）、普通斩妖不变；办差时长；职责下拉写明各自效果；位置数；老存档的坐骑照旧
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/mount.test.js（SHOT=目录 时顺便截图） */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
for(const [nm,o] of [['1600',{viewport:{width:1600,height:1000},deviceScaleFactor:2}],['390',devices['iPhone 13']]]){
 const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
 await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['金'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=3;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[70]);recalc();S.beasts=[];
  ['shanxiao','yaoqin','shigui'].forEach(addBeast);S.beasts[0].tier=1;S.beasts.forEach(b=>b.hp=bMaxHp(b));S.hp=maxHp()});
 if(nm==='1600'){
  const g=await pg.evaluate(()=>{const b=S.beasts[0],gap=(t,dg)=>{b.role='idle';if(t){b.tier=t;setRole(b.u,'mount')}recalc();C.mon=null;C.heal=0;C.gx=0;C.resp=1.2;S.dgRun=dg?{id:DGS[0].id,i:0}:null;S.act={sk:'combat',id:'shanxiao'};let n=0;while(!C.mon&&n<999){combat(.01);n++}C.mon=null;S.dgRun=null;S.act=null;return n/100};
   const r={dg:[0,1,2,3,4].map(t=>gap(t,1)),map:[0,4].map(t=>gap(t,0))};b.tier=1;b.role='idle';recalc();return r});
  ck('秘境换怪：骑上就更快，阶位越高越快',g.dg.every((x,i)=>!i||x<g.dg[i-1])&&Math.abs(g.dg[0]-1.2)<.03&&Math.abs(g.dg[1]-.53)<.03&&Math.abs(g.dg[4]-.4)<.03,g);
  ck('普通斩妖的换怪间隔不受坐骑影响',g.map[0]===g.map[1],g);
  const m=await pg.evaluate(()=>[0,1,1.25,2].map(misT));ck('办差时长：没坐骑 10 分钟，灵兽阶 8，神兽阶 5',m.join()==='600,600,480,300',m);
  const old=await pg.evaluate(()=>{const o=JSON.parse(JSON.stringify(S));o.sv=o.meta.lastVer='0.145.0';o.beasts[0].role='mount';o.beasts[1].role='fight';const n=readSave(JSON.stringify(o));return n.beasts.map(b=>b.role+b.tier+b.lv)});ck('老存档的坐骑和出战照旧',old.join()==='mount11,fight01,idle01',old)}
 await pg.evaluate(()=>{setRole(S.beasts[0].u,'mount');setRole(S.beasts[1].u,'fight');S.view='yushou';force=dirty=true;render()});await pg.waitForTimeout(300);
 const t=await pg.evaluate(()=>({head:$('#view').innerText,tip:tipOf('bst:'+S.beasts[0].u),op:[...document.querySelectorAll('select[data-brole]')].map(s=>[...s.options].map(o=>o.textContent+'|'+o.dataset.sub+(o.disabled?'|x':'')))}));
 ck(nm+' 御兽页写出坐骑位置数',/出战 1\/3 · 坐骑 1\/1/.test(t.head),t.head.slice(0,300));
 ck(nm+' 下拉写明效果，没进化又不会飞的不能选坐骑',t.op[0].includes('出战|助战、挡伤、发动特技')&&t.op[0].includes('坐骑|秘境赶路、办差更快，不参战')&&!t.op[1][2].endsWith('|x')&&t.op[2].includes('坐骑|进化一次后可骑|x'),t.op);
 ck(nm+' 悬停写出骑它快多少',/1\.20 → 0\.53 秒/.test(t.tip)&&/10 → 8 分钟/.test(t.tip),t.tip);
 const b=pg.locator('.bst .sel').first();await b.scrollIntoViewIfNeeded();await b.click();await pg.waitForTimeout(200);
 const fit=await pg.evaluate(()=>{const p=document.querySelector('.pk-box').getBoundingClientRect();return [...document.querySelectorAll('.pk-o')].every(o=>o.scrollWidth<=o.clientWidth+1)&&p.right<=innerWidth+1&&p.left>=-1});ck(nm+' 下拉的字放得下',fit);
 if(SHOT)await pg.screenshot({path:`${SHOT}/mount-${nm}.png`});
 await pg.evaluate(()=>{closePicker();S.bt=1;S.beasts[0].role='idle';force=dirty=true;render()});await pg.waitForTimeout(200);
 const e=await pg.evaluate(()=>/坐骑/.test($('#view').innerText+[...document.querySelectorAll('select[data-brole]')].map(s=>s.textContent)));ck(nm+' 筑基还用不上坐骑，不列出来',!e);
 ck(nm+' 无报错',!errs.length,errs)}
await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
