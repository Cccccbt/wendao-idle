/* 妖兽研究（v0.140.0）：门槛按类别、老存档层数只升不降、已圆满的全局加成不变少
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/resnum.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const pg=await br.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.bt=4;recalc()});
const T=async(n,f)=>{const r=await pg.evaluate(f);ck(n,r===true,r)};
await T('普通妖兽 40 种、都分了类，首领 6 种',()=>{const l=RESMON(),a=l.filter(m=>!m.boss);return a.length===40&&a.every(m=>m.cls===1||m.cls===2)&&l.length===46||[a.length,l.length]});
await T('斩够次数刚好圆满，差一只不圆满',()=>{const r=[];for(const m of RESMON()){const n=m.boss?10:m.cls===1?120:80;S.meta.res={[m.id]:n-2};resKill(m);if(resLv(m)!==4)r.push(m.n);resKill(m);if(resLv(m)!==5)r.push(m.n)}return !r.length||r});
await T('任何旧斩杀数，新层数都不低于旧层数',()=>{const O=[10,50,200,500,1500],B=[1,5,15,40,100],r=[];for(const m of RESMON())for(let k=0;k<=1500;k++){S.meta.res={[m.id]:k};if(resLv(m)<(m.boss?B:O).filter(t=>k>=t).length)r.push([m.n,k])}return !r.length||r.slice(0,3)});
await T('全部圆满：斩妖 +16%、首领 +12%',()=>{S.meta.res={};S.meta.resOld=0;RESMON().forEach(m=>S.meta.res[m.id]=120);recalc();const a=BS.mobDmg['妖兽研究'],b=BS.bossDmg['妖兽研究'];return Math.abs(a-.16)<1e-9&&Math.abs(b-.12)<1e-9||[a,b]});
await T('老存档迁移：斩杀数不动，圆满 3 种仍是 +3%，重复读档不变',()=>{const l=RESMON().filter(m=>!m.boss),o=JSON.parse(JSON.stringify(S));delete o.meta.resOld;o.meta.res={[l[0].id]:1500,[l[1].id]:4000,[l[2].id]:1500,[l[3].id]:3};const w=JSON.stringify(o.meta.res);runMigs(o,'0.139.1',()=>{});if(JSON.stringify(o.meta.res)!==w||o.meta.resOld!==3)return o.meta.resOld;o.meta.res[l[4].id]=1500;runMigs(o,'0.139.1',()=>{});if(o.meta.resOld!==3)return '重复迁移变了';S=o;recalc();const v=BS.mobDmg['妖兽研究'];return Math.abs(v-.03)<1e-9||v});
await T('秘境里斩血河老祖照常计数',()=>{S.meta.res={};S.bt=4;for(const k in SK)S.xp[k]=XPT[90];S.clue=true;add('lf3',5);recalc();enterDg('xuehe');if(!S.dgRun)return '没进秘境';for(let i=0;i<20000&&S.dgRun&&!resK('xuehe');i++){S.hp=maxHp();tick(.5);if(C.mon)C.mhp=Math.min(C.mhp,1)}const n=resK('xuehe');stop();S.dgRun=null;return n===1||n});
await T('万妖图志跨世只领一次',()=>{S.meta.chal={};RESMON().forEach(m=>S.meta.res[m.id]=120);const d=S.meta.daoxin;chalCol();const a=S.meta.daoxin-d;chalCol();return a>=150&&S.meta.daoxin-d===a&&!!S.meta.chal.resall||a});
await T('悬停和弹窗写的是新次数',()=>{const m=RESMON().find(m=>m.cls===2);S.meta.res={[m.id]:3};resModal(m.id);const t=$('#modal').textContent;$('#modal').hidden=true;return /圆满 · 80/.test(t)&&/0\.4%/.test(t)&&/3\/5/.test(resTag(m))||[t,resTag(m)]});
/* 真读档：v0.139.1 的存档从头加载页面（迁移在 core.js 之前跑） */
const raw=await pg.evaluate(()=>{const o=JSON.parse(JSON.stringify(S)),l=RESMON().filter(m=>!m.boss);o.sv='0.139.1';o.meta.lastVer='0.139.1';delete o.meta.resOld;delete o.act;o.meta.res={[l[0].id]:1500,[l[1].id]:600};return [KEY,JSON.stringify(o)]});
const cx=await br.newContext(),p2=await cx.newPage();p2.on('pageerror',e=>errs.push(e.message));await cx.addInitScript(([k,v])=>localStorage.setItem(k,v),raw);await p2.goto(URL);await p2.waitForTimeout(1200);
const r2=await p2.evaluate(()=>({f:LOADFAIL&&LOADFAIL.why,o:S.meta.resOld,n:resDone().mob,res:Object.values(S.meta.res).slice(0,2)}));ck('旧版存档真读档：正常打开，600 只的也算圆满',!r2.f&&r2.o===1&&r2.n===2&&r2.res[0]>=1500&&r2.res[1]>=600,r2);
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
