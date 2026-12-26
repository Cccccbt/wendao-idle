/* 只有御兽符才能收妖（v0.170.0）：技艺不再送灵兽、斩妖、秘境幼崽、孵蛋都要符且各耗一张、转世身份给符、老灵兽保留
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/yushoufu.test.js；SHOT=目录 出图 */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1600,height:1000}}),errs=[];let bad=0;
const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(700);
await p.evaluate(()=>{S.name='测';S.tested=3;S.root=['金'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;for(const k in SK)S.xp[k]=xpT(k)[90];recalc();S.hp=maxHp();
 window.FU=['fu_ys1','fu_ys2','fu_ys3','fu_ys4','fu_ys5','fu_yushou'];window.clr=()=>{S.beasts=[];FU.forEach(k=>S.bank[k]=0)};
 window.rig=(v,f)=>{const r=Math.random;Math.random=()=>v;try{return f()}finally{Math.random=r}}});
/* 技艺：九成九必中的随机数下各做一遍也没有灵兽 */
let r=await p.evaluate(()=>{clr();const o=[];for(const sk of ['herb','wood','mine','alch','forge','fu','zhen']){const a=ACT[sk].find(x=>x.lv<=L(sk));for(const i in a.in||{})S.bank[i]=99;S.act={sk,id:a.id};try{rig(1e-9,()=>complete(a))}catch(e){o.push(sk+e.message)}}S.act=null;S.farm[0]={seed:Object.keys(CROPS)[0],t:1e9};rig(1e-9,()=>harvest(0));return {o,n:S.beasts.length,by:S.meta.st.by}});
ck('八门技艺做完不再送灵兽',r.n===0&&!r.o.length&&r.by.herb>0,r);
/* 斩妖 */
r=await p.evaluate(()=>{const go=(fu,on)=>{clr();S.tame=on;if(fu)S.bank[fu]=1;S.act={type:'none'};S.act={sk:'combat',id:'wolf'};C.mon={...MONM.wolf};C.mhp=0;rig(.001,()=>win(C.mon));return [S.beasts.length,tameN()]};const o={no:go(null,true),yes:go('fu_ys1',true),off:go('fu_ys1',false)};S.act=null;C.mon=null;return o});
ck('斩妖：没符收不到，有符收到且耗一张，关掉不耗',JSON.stringify(r)==='{"no":[0,0],"yes":[1,0],"off":[0,1]}',r);
/* 秘境幼崽 */
r=await p.evaluate(()=>DGS.filter(d=>d.beast).map(d=>{const m=MONM[d.beast],go=fu=>{clr();if(fu)S.bank[fu]=1;rig(.01,()=>dgChest(d));return [S.beasts.map(b=>b.sp).join(),tameN()]};const need=tameNeed(m);return {id:d.id,need,no:go(null),yes:go(need),low:need==='fu_ys1'?null:go('fu_ys1')}}));
ck('秘境幼崽：没符或低阶符收不到，有符耗一张',r.length===5&&r.every((x,i)=>x.need==='fu_ys'+(i+1)&&x.no[0]===''&&x.yes[0]&&x.yes[1]===0&&(!x.low||(x.low[0]===''&&x.low[1]===1))),r);
/* 孵蛋 */
r=await p.evaluate(()=>{clr();S.bank.tongling_egg=1;S.bank.fu_ys1=2;['wolf','huoling'].forEach(k=>S.meta.codex.mons[k]=1);useItem('tongling_egg');const q=id=>document.querySelector(`[data-hatch="${id}"]`),o={dis:q('huoling').disabled,en:!q('wolf').disabled,ic:!!q('wolf').querySelectorAll('svg')[1]};eggHatch('huoling');o.a=[S.beasts.length,S.bank.tongling_egg,S.bank.fu_ys1];return o});
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'/孵蛋.png'});
await p.click('[data-hatch="wolf"]');r.b=await p.evaluate(()=>[S.beasts.map(b=>b.sp+b.tier).join(),S.bank.tongling_egg||0,S.bank.fu_ys1]);
ck('孵蛋：缺符的灰掉、蛋不丢，有符耗一张',r.dis&&r.en&&r.ic&&JSON.stringify(r.a)==='[0,1,2]'&&JSON.stringify(r.b)==='["wolf1",0,1]',r);
/* 转世身份 */
r=await p.evaluate(()=>{clr();IDENT.find(x=>x.id==='shou').go();return [S.beasts.length,S.bank.fu_ys1]});ck('万兽亲和给三张符、不给灵兽',r[0]===0&&r[1]===3,r);
/* 老灵兽：存一份带偶遇记录的旧档再读 */
await p.evaluate(()=>{clr();addBeast('snake');addBeast('yanlong');S.pets={herb:1};S.sv='0.169.0';save()});
await p.evaluate(()=>{const k=KEY,s=JSON.parse(localStorage[k]);s.sv='0.169.0';window.save=()=>{};localStorage[k]=JSON.stringify(s)}).catch(()=>{});
await p.reload();await p.waitForTimeout(800);r=await p.evaluate(()=>S.beasts.map(b=>b.sp).join());ck('老存档的灵兽保留',r==='snake,yanlong',r);
ck('没有报错',!errs.length,errs);await br.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
