/* 回归：「疗伤丹用尽时」三种选择（v0.108.1）
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/potout.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();const pg=await br.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{NOSAVE=true;modal=function(){};S.root=['金'];S.meta.hg={i:99,off:true,done:true};S.zo={0:3};recalc();
 const fox=MONM.fox,out={};
 const run=(mode,queue)=>{stop();S.goal=null;S.queue=[];S.fbk=null;potC().out=mode;S.bank={huichun:0};S.food='huichun';S.hp=maxHp();C.fl=0;
  if(queue){startGoal('zhusnake',{type:'n',v:50},1);S.queue.push({id:'x1',g:{type:'none'}})}else fight('zhusnake');
  MONM.zhusnake.atk0=MONM.zhusnake.atk0||MONM.zhusnake.atk;MONM.zhusnake.atk=mode==='hard'?0:MONM.zhusnake.atk0;/* 硬顶只看退不退；打输停手是另一条规则 */C.mon=null;C.resp=0;S.hp=Math.round(hpLine()*.8);/* 掉到吃丹线下才算缺丹 */let t=0;while(t<5){tick(.2);t+=.2}
  return {act:S.act&&(S.act.sk==='combat'?'combat:'+S.act.id:S.act.id),goal:S.goal&&S.goal.id,fbk:!!S.fbk}};
 out.easy=run('easy');out.stop=run('stop');out.hard=run('hard');out.stopQ=run('stop',true);
 return out});
const want={easy:{act:'combat:shanxiao',goal:null,fbk:true},stop:{act:null,goal:null,fbk:false},hard:{act:'combat:zhusnake',goal:null,fbk:false},stopQ:{act:'x1',goal:'x1',fbk:false}};
let bad=0;for(const k in want){const ok=JSON.stringify(r[k])===JSON.stringify(want[k]);if(!ok)bad++;console.log(ok?'ok  ':'FAIL',k,JSON.stringify(r[k]),ok?'':`（应为 ${JSON.stringify(want[k])}）`)}
if(errs.length){bad++;console.log('页面报错',errs)}
await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
