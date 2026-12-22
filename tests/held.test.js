// 妖兽被控住（倒地、冰封、震魂）时，斩妖页与场景画的出手条都停在原处，解控后接着走；首领蓄力条同理
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const p=await(await b.newContext({viewport:{width:1600,height:1000},deviceScaleFactor:2})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{NOSAVE=true;S.root=['金'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.bt=2;recalc();S.view='combat';fight('shanxiao');force=dirty=true;render()});
await p.waitForFunction(()=>!!C.mon,null,{timeout:15000});
/* 逐帧取两处条的宽度 */
const smp=(k,ms)=>p.evaluate(([k,ms])=>new Promise(r=>{C.mon.hp=C.mhp=1e9;C.mon.spd=30;C.down=C.frozen=C.stun=0;C.ccImm=99;C.mt=12;if(k)C[k]=ms/1000+5;S.hp=maxHp();const a=[],s=[],t0=performance.now();const f=()=>{const t=performance.now()-t0;if(t>150){a.push(parseFloat($('#mt').style.width));s.push(+document.getElementById('mtb').getAttribute('width'))}if(t<ms)requestAnimationFrame(f);else r({a:[Math.min(...a),Math.max(...a)],s:[Math.min(...s),Math.max(...s)],n:a.length,held:$('#mt').parentNode.classList.contains('held'),t:$('#mivt').textContent,mt:C.mt})};f()}),[k,ms]);
for(const [k,n] of [['down','倒地'],['frozen','冰封'],['stun','震魂']]){const r=await smp(k,1200);ck(n+'：两处出手条一动不动',r.n>5&&r.a[0]===r.a[1]&&r.s[0]===r.s[1]&&r.mt===12&&r.held&&/停/.test(r.t),r);
 if(k==='frozen'&&process.env.SHOT)await p.screenshot({path:process.env.SHOT+'held-1600.png'})}
{const r=await smp('',1200);ck('解控后接着走',r.a[1]-r.a[0]>1&&r.s[1]-r.s[0]>.5&&r.mt>12&&!r.held&&/间隔/.test(r.t),r)}
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
