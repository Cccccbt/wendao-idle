/* 回归：法宝强化规则（规格 46、69）：炼出来都是凡品、升品只融同件、升阶品质直接带过去、祭炼一次养到几层与全身祭炼、转移与取回、筑基开祭炼、旧存档真读一遍
   用法：node tests/gearup.test.js   加 -v 看数 */
const {chromium}=require('playwright'),path=require('path');const V=process.argv.includes('-v');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok&&!V?'':JSON.stringify(x))};
p.on('pageerror',e=>er.push(e.message));await p.goto(process.env.URL||'file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;
 window.RS=(bt=4)=>{S=freshLife(freshMeta());resetC();S.root=['火'];S.gu=['拳'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=bt;for(const k in SK)S.xp[k]=XPT[LVCAP[bt]-1];S.spl.push(SPL.find(s=>!s.gone&&s.el==='火').id);S.gold=1e9;for(const k of ['lingjing',...MKMAT.flat()])S.bank[k]=1e5;S.gear=[];S.eq={};recalc();$('#modal').hidden=true};
 window.G=(b,o)=>{const g={u:S.uid++,b,q:0,af:[],...o};S.gear.push(g);return g};window.W=(t,sl='weapon')=>BLKID(sl,t,'火')});
/* 一、品质：炼出来一律凡品，熟练度和炼器品质加成都不影响；合铸极品，一世一件的上品 */
{const r=await p.evaluate(()=>{RS();const a=ACT.forge.find(x=>x.gear===W(3)),z=ACT.forge.find(x=>x.gear&&GEAR[x.gear].zc),gin=ACT.forge.find(x=>x.gin),o={},b0=B.quality;
  for(const l of [0,20,60])for(const Q of [0,5.2]){S.mxp[a.id]=MXT[l];B.quality=Q;const s=new Set();for(let i=0;i<2000;i++){S.gear=[];newGear(a.gear);s.add(S.gear[0].q)}for(let i=0;i<20;i++){S.gear=[];for(const k in a.in)S.bank[k]=99;complete(a);S.gear.forEach(g=>s.add(g.q))}o[l+'/'+Q]=[[...s].join(),'0']}B.quality=b0;
  const mk=x=>{S.gear=[];(x.gin||[]).forEach(b=>G(b));for(const k in x.in||{})S.bank[k]=999;complete(x);const g=S.gear.find(g=>g.b===x.gear);return g?g.q:'没炼出'};o.珍藏上品=[mk(z),2];o.合铸极品=[mk(gin),3];
  S.meta.gsell=null;return o});
 for(const k in r)ck('品质 '+k,String(r[k][0])===String(r[k][1]),r[k])}
/* 二、升品：一共 2 件良、4 件上、7 件极，融的那件是几品就抵几件，多的留着；不花别的 */
{const r=await p.evaluate(()=>{const o={},L=()=>S.gear.length,st=g=>g.q+'/'+(g.qp||0)+'/'+L(),N=(t,n,x)=>Array.from({length:n},()=>G(W(t),x).u);RS();
  const bank=JSON.stringify(S.bank)+S.gold;let g=G(W(3));gearUp(g.u,N(3,1));o.一件到良品=[st(g),'1/0/1'];gearUp(g.u,N(3,2));o.再两件到上品=[st(g),'2/0/1'];gearUp(g.u,N(3,3));o.再三件到极品=[st(g),'3/0/1'];o.不花别的=[JSON.stringify(S.bank)+S.gold,bank];
  RS();g=G(W(3));gearUp(g.u,N(3,6));o.一次六件到极品=[st(g),'3/0/1'];
  RS();g=G(W(3));gearUp(g.u,N(3,1,{q:1}));o.融良品抵两件=[st(g),'1/1/1'];gearUp(g.u,N(3,1));o.留着的算到下一品=[st(g),'2/0/1'];
  RS();g=G(W(3));gearUp(g.u,N(3,1,{q:2}));o.融上品抵四件=[st(g),'2/1/1'];gearUp(g.u,N(3,2));o.上品多融一件再两件到极品=[st(g),'3/0/1'];
  RS();g=G(W(3));gearUp(g.u,N(3,1,{qp:0,q:2,}));gearUp(g.u,N(3,1,{q:1,qp:1}));o.融的那件自己多融的也算=[st(g),'3/0/1'];
  RS();g=G(W(3));const us=N(3,9);gearUp(g.u,us);o.到极品就停不多吃=[st(g),'3/0/4'];
  RS();g=G(W(3));const wn=G(W(3)),sj=G(BLKID('weapon',3,'剑')),hi=G(W(4));S.eq.weapon=wn.u;gearUp(g.u,[wn.u,g.u,sj.u,hi.u]);o.穿着的自己的别种的别阶的都不融=[st(g),'0/0/4'];o.剑只融剑杖只融杖=[upSame(g).length+'|'+upSame(sj).length,'0|0'];
  RS();g=G(W(3));const up=G(W(3),{t:4}),b4=G(W(4));o.升过阶的和高一阶白板是同件=[upSame(up).map(x=>x.u).join(),String(b4.u)];
  RS();g=G(W(3));const d=G(W(3),{jx:3}),e=G(W(3));o.一次选够先挑没养过的=[(upPick(g,1)||[]).map(x=>x.u).join(),String(e.u)];o.养过的不自动选=[upPick(g,2)===null,true];
  const g0=S.gold,l0=S.bank.lingjing;gearUp(g.u,[d.u]);o.融掉养过的退祭炼=[(S.gold-g0)+'|'+(S.bank.lingjing-l0),Math.floor(jxCum(3,3)*.8)+'|'+jxLjs(3,0,3)];
  /* 自动卖：没穿也没养的每种留一件；穿着的先留够升到极品要的；有了极品再来的只留一件 */RS();S.meta.gsell=1;for(let i=0;i<9;i++)newGear(W(3));o.自动卖没在养的留一件=[S.gear.length,1];const w0=S.gear[0];S.eq.weapon=w0.u;for(let i=0;i<9;i++)newGear(W(3));o.自动卖穿着的留够七件=[S.gear.length,7];gearUp(w0.u,S.gear.slice(1).map(x=>x.u));for(let i=0;i<3;i++)newGear(W(3));o.有了极品再来的至多留一件=[w0.q===3&&S.gear.filter(x=>x!==w0).length<=1,true];
  RS();S.meta.gsell=1;g=G(W(3),{q:2,qp:1});S.eq.weapon=g.u;for(let i=0;i<5;i++)newGear(W(3));o.已经升到上品多一件的再留两件=[S.gear.length,3];S.meta.gsell=null;return o});
 for(const k in r)ck('升品 '+k,String(r[k][0])===String(r[k][1]),r[k])}
/* 三、升阶：品质直接带过去，不用补料 */
{const r=await p.evaluate(()=>{const o={},snap=()=>({...S.bank,gold:S.gold}),dif=(a)=>{const d={};for(const k in a)if(a[k]!==(k==='gold'?S.gold:S.bank[k]))d[k]=a[k]-(k==='gold'?S.gold:S.bank[k]);return JSON.stringify(d)};
  RS();let g=G(W(3),{q:2,qp:1}),s;G(W(4));s=snap();tierUp(g.u,1);o.品质和多融的都带过去=[dif(s)+gT(g)+g.q+(g.qp||0)+S.gear.length,'{}4211'];
  RS();g=G(W(3),{q:2});const w=[0,2,3].map(q=>G(W(4),{q}));s=snap();tierUp(g.u,1);o.先吃件数最少的白板=[dif(s)+g.q+S.gear.length+S.gear.includes(w[0]),'{}23false'];
  RS();g=G(W(3));G(W(4),{q:2});tierUp(g.u,1);o.白板品质更高就取高的=[g.q,2];
  RS();g=G(W(5));mkDo(g.u,'火');mkDo(g.u,'');G(W(6));s=snap();const Z=mkCostT('weapon',6),A=mkCostT('weapon',5);tierUp(g.u,1);o.mk=[dif(s),JSON.stringify({[Z.k]:8,gold:Z.gold-A.gold||undefined})];
  RS();g=G(W(4),{jx:10});G(W(5));S.gold=1000;const k=tuInfo(g);const lj=S.bank.lingjing;tierUp(g.u);const asked=!$('#modal').hidden;tierUp(g.u,1);o.drop=[asked+'|'+(g.jx<10)+'|'+(S.bank.lingjing-lj===jxLjs(4,0,10)-jxLjs(5,0,g.jx))+'|'+(S.gold>=0),'true|true|true|true'];
  RS();g=G(W(2),{jx:10});G(W(3));S.gold=1e8;s=S.bank.lingjing;tierUp(g.u,1);o.二升三补灵晶=[g.jx+'|'+(s-S.bank.lingjing),'10|'+(55-jxLjs(2,0,10))];
  RS();g=G(W(2),{jx:10});G(W(3));S.gold=1e8;S.bank.lingjing=0;tierUp(g.u,1);o.灵晶不够掉层=[(g.jx<10&&g.jx>0)+'|'+(S.bank.lingjing===jxLjs(2,0,10)-jxLjs(3,0,g.jx))+'|'+(S.bank.lingjing>=0),'true|true|true'];
  RS();g=G(W(3));G(W(4),{jx:4});const g0=S.gold,l0=S.bank.lingjing;tierUp(g.u);const a2=!$('#modal').hidden;tierUp(g.u,1);o.eatjx=[a2+'|'+(S.gold-g0)+'|'+(S.bank.lingjing-l0),'true|'+Math.floor(jxCum(4,4)*.8)+'|10'];
  RS();g=G(W(3));G(W(3),{t:4});o.up=[tuInfo(g).lack.join(),'d'];return o});
 for(const k in r)ck('升阶 '+k,r[k][0]===r[k][1],r[k])}
/* 四、祭炼 */
{const r=await p.evaluate(()=>{const o={};RS(0);let g=G(W(1));jxGear(g.u);o.炼气不能祭=[g.jx||0,0];RS(1);g=G(W(2));jxGear(g.u);o.筑基能祭=[g.jx,1];RS();
  const T=(a,l,b)=>jxTo(G(W(a),{jx:l}),G(W(b))).l;o.例=[[T(5,10,5),T(5,5,5),T(5,10,6),T(4,10,5)].join(),'9,4,7,3'];
  RS();g=G(W(5),{jx:5});const h=G(W(5),{jx:3}),m=jxTo(g,h);o.接着往上=[m.l0===3&&m.l>3&&m.gold>=0&&m.lj>=0,true];
  S.eq.weapon=g.u;S.act={id:'huwang',sk:'combat'};C.mon=MONM.huwang;jxMove(g.u,h.u);o.首领战不能转=[g.jx,5];C.mon=MON.find(x=>!x.boss&&!x.yw);jxMove(g.u,h.u);o.斩小妖能转=[g.jx+'|'+(h.jx===m.l),'0|true'];S.act=null;C.mon=null;
  /* 来回一百次只少不多：随机祭、转、取回、卖、融，全程各持一份账：手上 + 身上按标价 */
  const R=(()=>{let a=7;return()=>(a=(a*16807)%2147483647)/2147483647})();let worst=0;for(let n=0;n<100;n++){RS();S.gold=1e8;S.bank.lingjing=1e4;S.bank.cuifeng=n%2?1e4:0;const t=1+Math.floor(R()*6),u=1+Math.floor(R()*6),sl=['weapon','ring','armor'][n%3];g=G(W(t,sl));const g0=S.gold,l0=S.bank.lingjing;
   for(let c=0;c<6;c++){const l=1+Math.floor(R()*10);let x=S.gear[0]||G(W(t,sl));while((x.jx||0)<l)jxGear(x.u);const y=G(W(u,sl),{});jxMove(x.u,y.u);const w=c%4,z=y.jx?y:x;if(w===0)jxMove(z.u,null);else if(w===1)gearOut([z]);else if(w===2){const v=G(z.b);gearUp(v.u,[z.u])}else{jxMove(z.u,x===z?y.u:x.u)}
    S.gear.forEach(q=>{if(q.jx)jxMove(q.u,null)});worst=Math.max(worst,S.gold-g0,S.bank.lingjing-l0)}}
  o.来回一百次只少不多=[worst,0];
  /* 总价：前五层照旧每层 ×1.6，第六层起 ×1.25 */{const b=JXBASE[5];o.十层总价=[jxCum(5,10),Math.round(b*(1+1.6+1.6**2+1.6**3+1.6**4*(1+1.25+1.25**2+1.25**3+1.25**4+1.25**5)))]}
  RS();S.gold=1e9;g=G(W(5));{const c=jxNeed([[g,7]]),g0=S.gold,l0=S.bank.lingjing;jxGear(g.u,7);o.一次祭到第七层付的和写的一样=[g.jx+'|'+(g0-S.gold)+'|'+(l0-S.bank.lingjing),'7|'+c.gold+'|'+c.lj];
   let q=0;const y=G(W(5));for(let i=0;i<7;i++)jxGear(y.u);o.一层一层祭灵石不更便宜=[g0-c.gold-S.gold>=c.gold-7,true]}
  RS();S.gold=1e9;S.bank.cuifeng=2;g=G(W(5));{const c=jxNeed([[g,7]]),f=jxCum(5,7);jxGear(g.u,7);o.淬锋石先抵最贵两层各两成=[c.cf+'|'+(Math.abs(c.save-.2*(jxP(5,6)+jxP(5,5)))<=1)+'|'+(Math.abs(c.gold+c.save-f)<=1)+'|'+(S.bank.cuifeng||0),'2|true|true|0']}
  /* 全身祭炼：钱够全到，钱不够从最低的补，补完最高最低不差超过原来 */RS();S.gold=1e9;SLOTS.forEach((sl,i)=>{const x=G(BLKID(sl,5,sl==='weapon'?'火':undefined),{jx:i%4});S.eq[sl]=x.u});recalc();{const p0=jxAll(10),c=jxNeed(p0.L),g0=S.gold;jxDo(p0.L);o.全身一次祭满=[SLOTS.map(s=>eqG(s).jx).join('')+'|'+(g0-S.gold===c.gold)+'|'+p0.full,'101010101010101010|true|true']}
  SLOTS.forEach((sl,i)=>eqG(sl).jx=i%4);S.gold=jxCum(5,3)*4;{const p0=jxAll(10),g0=S.gold;const ok=jxDo(p0.L),v=SLOTS.map(s=>eqG(s).jx);o.钱不够先补最低的=[ok+'|'+p0.full+'|'+(S.gold>=0)+'|'+(Math.max(...v)-Math.min(...v)<=1),'true|false|true|true']}
  /* 劫淬不占层 */RS();S.gold=1e9;g=G(W(5),{jx:10,jl:3});{const a3=wlG(g);g.jl=0;const a0=wlG(g);o.祭满再淬三次照样加=[a3-a0,3*BAL.wl.atk.gear.weapon.j[4]];g.jl=3;g.jx=6;jxGear(g.u,10);o.淬过的照样能祭满=[g.jx+'|'+g.jl,'10|3']}
  /* 祭了再升阶再取回，也只少不多：灵石、灵晶够与不够，淬锋石零到二十颗，升一阶或两阶 */let w2=-1e9,use=1;for(let t=1;t<=5;t++)for(let l=1;l<=10;l++)for(const lj of [55,1e4])for(const cf of [0,3,14,40])for(const poor of [0,.3,.7]){RS();S.gold=1e9;S.bank.lingjing=lj;S.bank.cuifeng=cf;g=G(W(t));const g0=S.gold;while((g.jx||0)<l)jxGear(g.u);
   for(let u=t+1;u<=Math.min(6,t+2);u++){G(W(u));let hid=0;if(poor){hid=S.gold-Math.floor((jxCum(u,l)-jxCum(u-1,l))*poor);S.gold-=hid}const k=tuInfo(g),c0=S.bank.cuifeng||0,x0=S.gold;if(k.cf>k.keep||k.pay+k.save!==Math.max(0,jxCum(u,k.keep)-jxCum(u-1,g.jx||0)))use=0;tierUp(g.u,1);if(gT(g)!==u||c0-(S.bank.cuifeng||0)!==k.cf||x0-S.gold!==k.pay)use=0;S.gold+=hid}
   jxMove(g.u,null);w2=Math.max(w2,S.gold-g0,S.bank.lingjing-lj)}
  o.升阶写的淬锋石和灵石与实付一致=[use,1];RS();S.gold=1e9;S.bank.cuifeng=3;g=G(W(5),{jx:10});G(W(6));{const k=tuInfo(g),d=JXBASE[6]-JXBASE[5];o.淬锋石先用最高三层=[k.cf+'|'+(Math.abs(k.save-.2*d*1.6**4*(1.25**5+1.25**4+1.25**3))<=1),'3|true']}
  o.祭过再升阶再取回只少不多=[w2<=0,true];return o});
 for(const k in r)ck('祭炼 '+k,r[k][0]===r[k][1],r[k])}
/* 五、界面真点一遍 */
{await p.evaluate(()=>{RS(2);window.A=G(W(3),{q:1,jx:4});window.D=G(W(3));window.D2=G(W(3));window.N=G(W(4));S.eq.weapon=A.u;S.view='gear';force=dirty=true;render(true)});
 await p.click('[data-gup="'+await p.evaluate(()=>A.u)+'"]');ck('升品弹窗默认选够到付得起的最高一品',await p.evaluate(()=>UPM.us.length===2&&!!document.querySelector('.upq.on[data-upq="2"]')),await p.evaluate(()=>UPM));
 await p.click(`[data-upt="${await p.evaluate(()=>D2.u)}"]`);ck('点一下去掉一件，升不上去',await p.evaluate(()=>UPM.us.length===1&&!document.querySelector('.upq.on[data-upq="2"]')));await p.click('[data-upq="2"]');await p.click('[data-upgo]');ck('点升品、融两件',await p.evaluate(()=>A.q===2&&!S.gear.includes(D)&&!S.gear.includes(D2)&&$('#modal').hidden));
 await p.waitForTimeout(100);await p.click('[data-gup="'+await p.evaluate(()=>A.u)+'"]');ck('不够时也打得开，按钮点不动',await p.evaluate(()=>!$('#modal').hidden&&document.querySelector('[data-upgo]').disabled&&/还差 <b>3<\/b> 件/.test($('#modal').innerHTML)),await p.evaluate(()=>$('#modal').innerText));await p.evaluate(()=>{$('#modal').hidden=true;force=dirty=true;render(true)});
 await p.click('[data-jx="'+await p.evaluate(()=>A.u)+'"]');await p.click('[data-jxn="8"]');await p.click('[data-jxok]');ck('点祭炼、选到第八层',await p.evaluate(()=>A.jx===8),await p.evaluate(()=>A.jx));
 await p.evaluate(()=>{const x=G(BLKID('ring',3),{jx:1});S.eq.ring=x.u;window.X=x;force=dirty=true;render(true)});await p.click('[data-jxall]');await p.click('[data-jxan="9"]');await p.click('[data-jxaok]');ck('全身祭到第九层',await p.evaluate(()=>A.jx===9&&X.jx===9),await p.evaluate(()=>[A.jx,X.jx]));
 await p.evaluate(()=>{force=dirty=true;render(true)});await p.click('[data-jxm="'+await p.evaluate(()=>A.u)+'"]');await p.click('[data-jxgo$=":'+await p.evaluate(()=>N.u)+'"]');ck('点转祭炼、选新件',await p.evaluate(()=>!A.jx&&N.jx>0&&$('#modal').hidden),await p.evaluate(()=>[A.jx,N.jx]));
 const t=await p.evaluate(()=>{force=dirty=true;render(true);return ['gup:'+A.u,'tup:'+A.u,'jx:'+A.u,'jxm:'+N.u,'ql:'+ACT.forge.find(x=>x.gin).id,'ql:'].map(k=>tipOf(k))});ck('悬停都写得出来',t.every(x=>x.length>40&&!/undefined|NaN/.test(x)),t);
 const n=await p.evaluate(()=>[...document.querySelectorAll('.gacts')].map(x=>x.children.length));ck('每件七格',n.every(x=>x===7),n)}
/* 六、旧存档从浏览器里真读一遍：磨石折灵石、祭炼第六层起多花的退回、一世一件的提到极品；再读不重复 */
{const pick=()=>p.evaluate(()=>({fail:typeof LOADFAIL!=='undefined'&&LOADFAIL?String(LOADFAIL.why||1):'',gold:S.gold,st:Object.keys(S.bank).filter(k=>/moshi$|^mofengsha$/.test(k)).join(),lj:S.bank.lingjing,g:[...S.gear,S.lost&&S.lost.g,S.cc&&S.cc.tj&&S.cc.tj.g].map(g=>[g.b,g.q,g.jx||0,g.jl||0].join('/')),q:S.queue.length,mx:[S.mxp.fb3||0,S.mxp.fb6||0]}));
 const w=await p.evaluate(()=>{NOSAVE=true;RS(2);const one=Object.keys(GEAR).find(b=>GEAR[b].ts&&!/^[fv]$/.test(TSM[b].src)),two=Object.keys(GEAR).find(b=>GEAR[b].ts&&TSM[b].src==='v');
  G(W(3),{q:2,jx:10,jl:2});G(W(2),{q:1,jx:5});G(one,{q:1});G(two,{q:1});S.eq.weapon=S.gear[0].u;S.lost={g:{u:S.uid++,b:BLKID('ring',3),q:1,jx:7,af:[]},sl:'ring',m:'gujiang',n:'白骨魔将',t:S.time};S.cc={tj:{n:1,seal:[1],cd:0,mode:'lun',hate:0,shut:0,g:{u:S.uid++,b:one,q:0,jx:6,af:[]}}};
  S.bank={lingjing:100,mofengsha:4,xingshamoshi:3,hunyuanmoshi:1};S.gold=1000;S.mxp={fb3:5,fb6:70};S.queue=[];const old=(t,l)=>{let c=0;for(let i=0;i<l;i++)c+=JXBASE[t]*1.6**i;return Math.round(c)},t1=GEAR[one].tier,back=old(3,10)-jxCum(3,10)+old(3,7)-jxCum(3,7)+old(t1,6)-jxCum(t1,6);
  const o=JSON.parse(JSON.stringify(S));o.sv='0.219.0';o.meta.lastVer='0.219.0';delete o.v222;o.last=Date.now();localStorage.setItem(KEY,JSON.stringify(o));return {gold:1000+4*50+3*130+1272+back,g:[W(3)+'/2/10/2',W(2)+'/1/5/0',one+'/3/0/0',two+'/1/0/0',BLKID('ring',3)+'/1/7/0',one+'/3/6/0']}});
 await p.reload();await p.waitForTimeout(800);const a=await pick(),tx=await p.evaluate(()=>document.body.innerText+JSON.stringify(S.log||[]));ck('旧存档读得出来',!a.fail,a.fail);ck('旧存档磨石折灵石、祭炼多花的退回',a.gold===w.gold&&!a.st&&a.lj===100,[a,w.gold]);ck('旧存档一世一件的提到极品，别的不动',a.g.join()===w.g.join(),[a.g,w.g]);ck('磨石方子的熟练转给同级器具',a.mx.join()==='75,0',a.mx);
 await p.evaluate(()=>{NOSAVE=false;writeSave(S)});await p.reload();await p.waitForTimeout(800);const c=await pick();ck('再读不重复退',!c.fail&&c.gold===a.gold&&c.g.join()===a.g.join(),c)}
ck('没有页面报错',!er.length,er);console.log(bad?bad+' 项不过':'全部通过');await b.close();process.exit(bad?1:0)})();
