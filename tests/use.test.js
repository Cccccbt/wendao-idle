/* 用途简介：每张动作卡、每样物品的悬浮窗都要说清是什么、有什么用，而且和配方、效果数据对得上（v0.133.0）
   用法：node tests/use.test.js */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1440,height:900}}),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
/* 新档和各境界各查一遍：没见过的东西也不能是空的 */
for(const bt of [0,2,4]){const r=await p.evaluate(bt=>{NOSAVE=true;modal=()=>{};S.bt=bt;for(const k in SK)S.xp[k]=bt?XPT[Math.min(98,LVCAP[bt])]||0:0;recalc();const o={no:[],odd:[],tip:[],num:[]},J=/undefined|NaN|\[object|。。|，。|、。|「」|（）/;
 const see=(n,u)=>{if(!u||u.length<6)o.no.push(n);else if(J.test(u)||!/[。…！？]$/.test(u))o.odd.push(n+'：'+u)};
 for(const a of Object.values(ALLACT)){if(!rAct(a))continue;/* 本境界够不着的不显示（v0.139.0） */const u=actUse(a);see(actName(a),u);if(!TIPS.act(a.id).includes(u))o.tip.push(actName(a))}
 for(const i in ITEMS){if(ITEMS[i].old)continue;const u=itemUse(i),I=ITEMS[i],n=I.n;see(n,u);if(!TIPS.item(i).includes(u))o.tip.push(n);
  /* 效果的数、修行的门类和每份的数、关隘名都要写出来 */
  if(I.heal&&!u.includes(fmt(I.heal)))o.num.push(n+' 气血');if(I.fk&&!u.includes(fmt(I.pw)))o.num.push(n+' 威力');
  const tr=consR(i).filter(a=>['cult','ti','fa','shen','yushou'].includes(a.sk)&&!a.gear)[0];
  if(tr&&rAct(tr)&&rOf('i:'+i)<=S.bt&&!I.heal&&!I.mp){if(tr.stg){if(!u.includes(STG[tr.stg.sk][tr.stg.i].n))o.num.push(n+' 关隘')}else if(!u.includes(n2(xpGain(tr)/tr.in[i])))o.num.push(n+' 每份')}}
 return o},bt);const T='炼气 筑基 金丹 元婴 化神'.split(' ')[bt]+'：';
 ck(T+'每个动作、每样物品都有用途简介',!r.no.length,r.no.slice(0,9));ck(T+'没有残句',!r.odd.length,r.odd.slice(0,5));ck(T+'悬浮窗里看得到',!r.tip.length,r.tip.slice(0,9));ck(T+'数目和数据一致',!r.num.length,r.num.slice(0,9))}
const y=await p.evaluate(()=>itemUse('yangqisan'));ck('养气散写明炼法时用、涨炼法经验',/炼法时用/.test(y)&&/炼法经验/.test(y),y);
ck('没有页面报错',!er.length,er);await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
