/* 回归：v0.188.0 法宝强化新规则（规格 46）：品质看熟练度、升品融同件、升阶补差价、祭炼转移与取回、筑基开祭炼
   用法：node tests/gearup.test.js   加 -v 看数 */
const {chromium}=require('playwright'),path=require('path');const V=process.argv.includes('-v');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok&&!V?'':JSON.stringify(x))};
p.on('pageerror',e=>er.push(e.message));await p.goto(process.env.URL||'file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;
 window.RS=(bt=4)=>{S=freshLife(freshMeta());resetC();S.root=['火'];S.gu=['拳'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=bt;for(const k in SK)S.xp[k]=XPT[LVCAP[bt]-1];S.spl.push(SPL.find(s=>!s.gone&&s.el==='火').id);S.gold=1e9;for(const k of ['mofengsha','xingshamoshi','chiyangmoshi','xingsuimoshi','hunyuanmoshi','lingjing',...MKMAT.flat()])S.bank[k]=1e5;S.gear=[];S.eq={};recalc();$('#modal').hidden=true};
 window.G=(b,o)=>{const g={u:S.uid++,b,q:0,af:[],...o};S.gear.push(g);return g};window.W=(t,sl='weapon')=>BLKID(sl,t,'火')});
/* 一、品质 */
{const r=await p.evaluate(()=>{RS();const a=ACT.forge.find(x=>x.gear===W(3)),o={};for(const [l,q] of [[0,0],[4,0],[5,1],[9,1],[10,2],[19,2],[20,3],[60,3]]){S.mxp[a.id]=MXT[l];const s=new Set();for(let i=0;i<4000;i++){S.gear=[];s.add(newGear(a.gear).q)}o[l]=[[...s].join(),q]}
  S.mxp[a.id]=0;const b0=B.quality;B.quality=1;o.bonus5=[qlOf(a.id)+'',1];B.quality=.99;o.bonus4=[qlOf(a.id)+'',0];B.quality=b0;
  const z=ACT.forge.find(x=>x.gear&&GEAR[x.gear].zc),gin=ACT.forge.find(x=>x.gin);o.zc=[qlOf(z.id)+'',2];o.gin=[qlOf(gin.id)+'',3];
  /* 真做：卡上写的和做出来的一样，连做到换档 */S.gear=[];const mis=[];for(let i=0;i<40;i++){for(const k in a.in)S.bank[k]=99;const q=qlOf(a.id),x=qlNext(a),n=S.gear.length;complete(a);S.gear.slice(n).forEach(g=>{if(g.q!==q)mis.push([i,q,g.q])});if(x&&i===0)window.__n=x}
  o.real=[mis.length+'',0];const aa=[];S.mxp[a.id]=0;let n=0;const x0=qlNext(a);while(qlOf(a.id)<1){for(const k in a.in)S.bank[k]=99;complete(a);n++}o.next=[n+'',x0.n];return o}).catch(e=>({err:[e.message,'']}));
 for(const k in r)ck('品质 '+k,String(r[k][0])===String(r[k][1]),r[k])}
/* 二、升品 */
{const r=await p.evaluate(()=>{RS();const o={};for(let t=1;t<=6;t++){const g=G(W(t)),k=upMat(t),n0=S.bank[k];for(let i=0;i<3;i++)gearUp(g.u);o['t'+t]=[n0-S.bank[k],6*t,g.q];S.gear=[]}
  const g=G(W(5)),k=upMat(5);let n0=S.bank[k];for(let i=0;i<3;i++){G(W(5));gearUp(g.u,1)}o.melt=[n0-S.bank[k],16,g.q];o.left=[S.gear.length,1,3];
  /* 有同件时不替玩家决定：什么都不动，弹出来问 */const h=G(W(5)),d=G(W(5),{jx:3,mk:'火',mks:['火']});n0=S.bank[k];gearUp(h.u);o.ask=[h.q+(S.bank[k]-n0)+(S.gear.length-3),0,$('#modal').hidden?0:3];
  /* 先融没下过本钱的 */const e=G(W(5),{q:1});o.pick=[upDup(h)===g?0:upDup(h)===e?1:2,1,3];S.eq.weapon=e.u;o.pick2=[upDup(h)===d||upDup(h)===g?1:0,1,3];return o});
 for(const k in r)ck('升品 '+k,r[k][0]===r[k][1]&&r[k][2]===3,r[k])}
/* 三、升阶 */
{const r=await p.evaluate(()=>{const o={},snap=()=>({...S.bank,gold:S.gold}),dif=(a)=>{const d={};for(const k in a)if(a[k]!==(k==='gold'?S.gold:S.bank[k]))d[k]=a[k]-(k==='gold'?S.gold:S.bank[k]);return JSON.stringify(d)};
  RS();let g=G(W(3),{q:2});G(W(4));let s=snap();tierUp(g.u,1);o.q=[dif(s),JSON.stringify({xingshamoshi:5})];
  RS();g=G(W(3),{q:2});G(W(4),{q:0});G(W(4),{q:2});G(W(4),{q:3});s=snap();tierUp(g.u,1);o.free=[dif(s)+g.q+S.gear.length,'{}23'];
  RS();g=G(W(5));mkDo(g.u,'火');mkDo(g.u,'');G(W(6));s=snap();const Z=mkCostT('weapon',6),A=mkCostT('weapon',5);tierUp(g.u,1);o.mk=[dif(s),JSON.stringify({[Z.k]:8,gold:Z.gold-A.gold||undefined})];
  RS();g=G(W(3),{q:3});G(W(4));S.bank.xingshamoshi=9;tierUp(g.u,1);o.lack=[gT(g)+tuInfo(g).lack.join(),'3st'];
  RS();g=G(W(4),{jx:10});G(W(5));S.gold=1000;const k=tuInfo(g);const lj=S.bank.lingjing;tierUp(g.u);const asked=!$('#modal').hidden;tierUp(g.u,1);o.drop=[asked+'|'+(g.jx<10)+'|'+(S.bank.lingjing-lj===jxLjs(4,0,10)-jxLjs(5,0,g.jx))+'|'+(S.gold>=0),'true|true|true|true'];
  RS();g=G(W(2),{jx:10});G(W(3));S.gold=1e8;s=S.bank.lingjing;tierUp(g.u,1);o.二升三补灵晶=[g.jx+'|'+(s-S.bank.lingjing),'10|'+(55-jxLjs(2,0,10))];
  RS();g=G(W(2),{jx:10});G(W(3));S.gold=1e8;S.bank.lingjing=0;tierUp(g.u,1);o.灵晶不够掉层=[(g.jx<10&&g.jx>0)+'|'+(S.bank.lingjing===jxLjs(2,0,10)-jxLjs(3,0,g.jx))+'|'+(S.bank.lingjing>=0),'true|true|true'];
  RS();g=G(W(3));G(W(4),{jx:4});const g0=S.gold,l0=S.bank.lingjing;tierUp(g.u);const a2=!$('#modal').hidden;tierUp(g.u,1);o.eatjx=[a2+'|'+(S.gold-g0)+'|'+(S.bank.lingjing-l0),'true|'+Math.floor(jxCum(4,4)*.8)+'|10'];
  RS();g=G(W(3));G(W(3),{t:4});o.up=[tuInfo(g).lack.join(),'d'];return o});
 for(const k in r)ck('升阶 '+k,r[k][0]===r[k][1],r[k])}
/* 四、祭炼 */
{const r=await p.evaluate(()=>{const o={};RS(0);let g=G(W(1));jxGear(g.u);o.炼气不能祭=[g.jx||0,0];RS(1);g=G(W(2));jxGear(g.u);o.筑基能祭=[g.jx,1];RS();
  const T=(a,l,b)=>jxTo(G(W(a),{jx:l}),G(W(b))).l;o.例=[[T(5,10,5),T(5,5,5),T(5,10,6),T(4,10,5)].join(),'9,4,8,4'];
  RS();g=G(W(5),{jx:5});const h=G(W(5),{jx:3}),m=jxTo(g,h);o.接着往上=[m.l0===3&&m.l>3&&m.gold>=0&&m.lj>=0,true];
  S.eq.weapon=g.u;S.act={id:'huwang',sk:'combat'};C.mon=MONM.huwang;jxMove(g.u,h.u);o.首领战不能转=[g.jx,5];C.mon=MON.find(x=>!x.boss&&!x.yw);jxMove(g.u,h.u);o.斩小妖能转=[g.jx+'|'+(h.jx===m.l),'0|true'];S.act=null;C.mon=null;
  /* 来回一百次只少不多：随机祭、转、取回、卖、融，全程各持一份账：手上 + 身上按标价 */
  const R=(()=>{let a=7;return()=>(a=(a*16807)%2147483647)/2147483647})();let worst=0;for(let n=0;n<100;n++){RS();S.gold=1e8;S.bank.lingjing=1e4;S.bank.cuifeng=n%2?1e4:0;const t=1+Math.floor(R()*6),u=1+Math.floor(R()*6),sl=['weapon','ring','armor'][n%3];g=G(W(t,sl));const g0=S.gold,l0=S.bank.lingjing;
   for(let c=0;c<6;c++){const l=1+Math.floor(R()*10);let x=S.gear[0]||G(W(t,sl));while((x.jx||0)<l)jxGear(x.u);const y=G(W(u,sl),{});jxMove(x.u,y.u);const w=c%4,z=y.jx?y:x;if(w===0)jxMove(z.u,null);else if(w===1)gearOut([z]);else if(w===2){const v=G(z.b);gearUp(v.u,1)}else{jxMove(z.u,x===z?y.u:x.u)}
    S.gear.forEach(q=>{if(q.jx)jxMove(q.u,null)});worst=Math.max(worst,S.gold-g0,S.bank.lingjing-l0)}}
  o.来回一百次只少不多=[worst,0];
  /* 祭了再升阶再取回，也只少不多 */let w2=0;for(let t=1;t<=5;t++)for(let l=1;l<=10;l++)for(const lj of [55,1e4]){RS();S.gold=1e9;S.bank.lingjing=lj;S.bank.cuifeng=l%2?20:0;g=G(W(t));const g0=S.gold;while((g.jx||0)<l)jxGear(g.u);G(W(t+1));tierUp(g.u,1);if(gT(g)!==t+1)w2=1e9;jxMove(g.u,null);w2=Math.max(w2,S.gold-g0,S.bank.lingjing-lj)}
  o.祭过再升阶再取回只少不多=[w2,0];return o});
 for(const k in r)ck('祭炼 '+k,r[k][0]===r[k][1],r[k])}
/* 五、界面真点一遍 */
{await p.evaluate(()=>{RS(2);window.A=G(W(3),{q:1,jx:4});window.D=G(W(3));window.N=G(W(4));S.eq.weapon=A.u;S.view='gear';force=dirty=true;render(true)});
 await p.click('[data-gup="'+await p.evaluate(()=>A.u)+'"]');await p.click('[data-gupm$=":1"]');ck('点升品、点融同件',await p.evaluate(()=>A.q===2&&!S.gear.includes(D)));
 await p.evaluate(()=>{force=dirty=true;render(true)});await p.click('[data-jxm]');await p.click('[data-jxgo$=":'+await p.evaluate(()=>N.u)+'"]');ck('点转祭炼、选新件',await p.evaluate(()=>!A.jx&&N.jx>0&&$('#modal').hidden),await p.evaluate(()=>[A.jx,N.jx]));
 const t=await p.evaluate(()=>{force=dirty=true;render(true);return ['gup:'+A.u,'tup:'+A.u,'jx:'+A.u,'jxm:'+N.u,'ql:'+ACT.forge.find(x=>x.gear===W(3)).id,'ql:'].map(k=>tipOf(k))});ck('悬停都写得出来',t.every(x=>x.length>40&&!/undefined|NaN/.test(x)),t);
 const n=await p.evaluate(()=>[...document.querySelectorAll('.gacts')].map(x=>x.children.length));ck('每件七格',n.every(x=>x===7),n)}
/* 六、旧存档从浏览器里真读一遍：读得出来，法宝原样，只退二阶以下多付的灵晶，再读不重复退 */
{const pick=()=>p.evaluate(()=>({fail:typeof LOADFAIL!=='undefined'&&LOADFAIL?String(LOADFAIL.why||1):'',lj:S.bank.lingjing||0,g:JSON.stringify([S.gear,S.lost&&S.lost.g,S.cc&&S.cc.tj&&S.cc.tj.g])}));
 const w=await p.evaluate(()=>{NOSAVE=true;RS(2);G(W(2),{q:2,jx:10,mk:'火',mks:['火']});G(W(1),{q:1,jx:3,t:3});G(W(1),{jx:4,t:2});G(W(3),{q:3,jx:5});S.eq.weapon=S.gear[0].u;S.lost={g:{u:S.uid++,b:BLKID('ring',2),q:1,jx:6,af:[]},sl:'ring',m:'gujiang',n:'白骨魔将',t:S.time};S.cc={tj:{n:1,seal:[1],cd:0,mode:'lun',hate:0,shut:0,g:{u:S.uid++,b:W(2),q:3,jx:2,af:[]}}};S.bank.lingjing=100;
  const o=JSON.parse(JSON.stringify(S));o.sv='0.187.0';o.meta.lastVer='0.187.0';delete o.v188;o.last=Date.now();localStorage.setItem(KEY,JSON.stringify(o));return JSON.stringify([o.gear,o.lost.g,o.cc.tj.g])});
 await p.reload();await p.waitForTimeout(800);const a=await pick();ck('旧存档读得出来',!a.fail,a.fail);ck('旧存档法宝原样',a.g===w,[a.g,w]);ck('旧存档退差 29+5+11+1',a.lj===146,a.lj);
 await p.evaluate(()=>{NOSAVE=false;writeSave(S)});await p.reload();await p.waitForTimeout(800);const c=await pick();ck('再读不重复退',!c.fail&&c.lj===146,c)}
ck('没有页面报错',!er.length,er);console.log(bad?bad+' 项不过':'全部通过');await b.close();process.exit(bad?1:0)})();
