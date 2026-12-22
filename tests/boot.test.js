/* 回归：带身外化身的存档，ui2.js 晚到时也能正常启动，不误弹「存档没能读出来」（v0.112.2）
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/boot.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await (await br.newContext()).newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(URL);await pg.waitForTimeout(500);
await pg.evaluate(()=>{S.root=['金'];S.tested=3;S.bt=4;S.pups=[{u:S.uid++,kind:'avatar',tier:5,corpse:0,dur:100,job:null,prog:0,fight:false}];save();NOSAVE=true});errs.length=0;
await pg.route('**/js/ui2.js*',async r=>{await new Promise(f=>setTimeout(f,600));r.continue()});
await pg.reload();await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>({fail:!!LOADFAIL,bt:S.bt,av:S.pups.length})),ok=!r.fail&&r.bt===4&&r.av>=1&&!errs.length;
console.log(ok?'全部通过':'FAIL '+JSON.stringify([r,errs]));await br.close();process.exit(ok?0:1)})();
