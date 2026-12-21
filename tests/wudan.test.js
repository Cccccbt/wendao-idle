/* 回归：劫中服丹、回灵、破境丹都会破「不服丹轮回」（v0.108.1 修 H01）
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/wudan.test.js
   需要 playwright（NODE_PATH=$(npm root -g)）。 */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();const pg=await br.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{NOSAVE=true;modal=function(){};
 const out={};const wudan=CHAL.find(c=>c.id==='wudan');
 const prep=(bt,{pill=0,heal=0,mp=0}={})=>{S.root=S.root.length?S.root:['金'];S.bt=bt;S.st.pill=0;S.bank={};if(pill)S.bank[tribPill()]=pill;S.food='huichun';S.mpFood='huiling';if(heal)S.bank.huichun=heal;if(mp&&ITEMS.huiling)S.bank.huiling=mp;recalc()};
 const run=(tier=0)=>{const T=tribNew(false,tier);TRB=T;let g=0;while(!T.done&&g++<99999)tribStep(T,.25);tribEnd();TRB=null;return T};
 /* 1 劫中服疗伤丹：不论成败都算服丹 */
 prep(4,{heal:50});{const T=tribNew(false,0);TRB=T;T.hp=T.hpMax*.3;tribEat(T);out.eatFlag=S.st.pill;TRB=null}
 /* 2 劫中服回灵丹 */
 prep(4,{mp:50});{const T=tribNew(false,0);TRB=T;T.mp=0;tribDrink(T);out.drinkFlag=S.st.pill;TRB=null}
 /* 3 圆满劫带破境丹（不走 finishBreak）：结束时算服丹 */
 prep(4,{pill:1});{const T=tribNew(false,0);out.usePill=T.usePill;TRB=T;T.ok=true;T.done=true;T.tot={hp:0,j:0,p:1,g:0,z:0,m:0,f:0};S.st.pill=0;try{tribEnd()}catch(e){out.endErr=String(e)}out.yuanPillFlag=S.st.pill;TRB=null}
 /* 4 渡劫失败也算（破境丹已耗掉） */
 prep(2,{pill:1});{const T=tribNew(false,0);TRB=T;T.ok=false;T.done=true;T.tot={hp:0,j:0,p:1};tribEnd();out.failPillFlag=S.st.pill;TRB=null}
 /* 5 推演（sim）不算 */
 prep(4,{heal:50,mp:50,pill:1});tribEst(0);out.simFlag=S.st.pill;
 /* 6 什么都没服：不误判 */
 prep(4);{const T=tribNew(false,0);TRB=T;T.ok=true;T.done=true;T.tot={hp:0,j:0,p:1,g:0,z:0,m:0,f:0};tribEnd();out.cleanFlag=S.st.pill;out.cleanOk=wudan.ok();TRB=null}
 out.okAfterEat=(S.st.pill=1,wudan.ok());
 return out});
const want={eatFlag:1,drinkFlag:1,usePill:true,yuanPillFlag:1,failPillFlag:1,simFlag:0,cleanFlag:0,cleanOk:true,okAfterEat:false};
let bad=0;for(const k in want){const ok=r[k]===want[k];if(!ok)bad++;console.log(ok?'ok  ':'FAIL',k,'=',r[k],ok?'':`（应为 ${want[k]}）`)}
if(r.endErr){bad++;console.log('FAIL endErr',r.endErr)}if(errs.length){bad++;console.log('页面报错',errs)}
await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
