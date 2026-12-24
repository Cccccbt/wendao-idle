/* 回归：v0.154.0 护身符斩妖时每下只挡一半；别的护盾仍全额挡；渡劫时的护盾量不变
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/fudun.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1600,height:1000}}),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(700);
const r=await p.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[49];S.beasts=[];S.food=null;recalc();
 const o={},R=Math.random,near=(a,b)=>Math.abs(a-b)<=1.01;
 const hit=(fu,sh,fsh)=>{S.fuD=fu;S.bank.fu_taiyi=9;S.act={sk:'combat',id:'xueao'};resetC();C.mon=MONM.xueao;C.mhp=1e9;C.bm={};C.yw=null;C.sh=sh;C.fsh=fsh;S.hp=maxHp();Math.random=()=>.01;const h=S.hp;monHit(MONM.xueao,1);Math.random=R;return {lose:h-S.hp,sh:C.sh,fsh:C.fsh,left:S.bank.fu_taiyi}};
 const no=hit(null,0,0),D=no.lose,cap=Math.round(ITEMS.fu_taiyi.pw*(1+L('fu')*.02)*(1+(B.fu||0)));o.D=D;
 const a=hit('fu_taiyi',0,0);o.half=near(a.lose,D/2)&&near(cap-a.fsh,D/2)&&a.left===8;
 const b=hit('fu_taiyi',0,50);o.keep=b.left===9&&near(b.fsh,0)&&near(b.lose,D-50);
 const c=hit(null,1e6,0);o.full=c.lose===0&&near(1e6-c.sh,D);
 const d=hit('fu_taiyi',D/2,1e5);o.order=d.sh===0&&near(d.lose,D/4)&&d.left===9;o.raw=[a,b,c,d];
 o.trib=fuShield('fu_taiyi')===cap;
 C.sh=0;C.fsh=0;S.fuD='fu_taiyi';hit('fu_taiyi',0,0);const f=fxMe().find(x=>x.k==='fsh');o.tip=!!f&&f.from===ITEMS.fu_taiyi.n&&!/NaN|undefined/.test(JSON.stringify(f));
 o.txt=autoUse().includes('每下替你挡一半伤害')&&itemUse('fu_taiyi').includes('每下挡一半伤害')&&!itemUse('fu_wl').includes('一半');return o});
ck('测试用的一击有伤害',r.D>0,r);ck('护身符每下只挡一半，另一半掉气血，用掉一张',r.half,r);ck('护盾没破不补新的，见底时只挡剩下的',r.keep,r);ck('别的护盾仍全额挡',r.full,r);ck('两种护盾都在时，先挡别的护盾，余下的再挡一半',r.order,r);ck('渡劫时的护盾量不变',r.trib,r);ck('战斗状态单独成一格',r.tip,r);ck('说明写清每下挡一半',r.txt,r);
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
