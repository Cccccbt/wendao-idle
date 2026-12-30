/* 百艺场景动画（js/craft.js）：每个动作都画得出、有人、没有坏数字；进度小幅回退时火花不重复冒；减少动效、待命也正常。
   用法：node tests/craft.test.js */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,1200))};
const p=await b.newPage({viewport:{width:1280,height:900}}),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;for(let i=0;i<9999;i++)clearInterval(i);window.requestAnimationFrame=()=>0;S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.bt=4;for(const k in SK)S.xp[k]=XPT[98];for(const k in ITEMS)S.bank[k]=9999;S.dong.b.tian=3;syncPlots();S.farm.forEach((x,i)=>{const k=Object.keys(CROPS)[i];x.seed=k;x.t=CROPS[k].t*[.1,1,.5,.8,0][i]});recalc();
 const o=[],st=()=>document.querySelector('#stage>svg').innerHTML;let n=0,T=2e5;const see=(tag,act)=>{const h=st();if(/NaN|undefined|Infinity/.test(h))o.push([tag,h.match(/.{30}(NaN|undefined|Infinity).{10}/)?.[0]]);if(/^zhen| zhen /.test(tag)?!h.includes(SITTER('#c8a0f0').slice(0,60)):!/class="hd-side"/.test(h))o.push([tag,'没有人'])};
 S.beasts=TAMEM().slice(0,3).map((m,i)=>({u:i+1,sp:m.id,tier:1,lv:5,role:i?'':'fight',inj:0,n:''}));
 const go=(sk,id)=>{S.view=sk;S.act=id?{sk,id}:null;S.prog=0;stKey='';stageSync()},draw=q=>{const a=S.act&&ALLACT[S.act.id];T+=33;lastTickAt=T;S.prog=a?q*dur(a):0;frame(T)};
 for(const rm of [0,1]){S.meta.rm=rm;for(const sk of ['wood','mine','alch','forge','fu','kui','herb','zhen','yushou']){go(sk);draw(0);see(sk+' 待命');for(const a of ACT[sk]){go(sk,a.id);n++;for(const q of [0,.03,.2,.45,.6,.72,.8,.9,1]){draw(q);see(`${sk} ${a.id} ${q}`)}}}go('farm');for(let i=0;i<200;i+=20){T+=600;draw(0);see('灵田 '+i)}}S.meta.rm=0;
 /* 主修九路 × 手里九类兵器和空手：十种场景都画得出，动作真的在动 */
 const ZH=ACT.fu.find(a=>a.out&&/纸$/.test(ITEMS[Object.keys(a.out)[0]].n)).id,MO=ACT.fu.find(a=>a.out&&/墨$/.test(ITEMS[Object.keys(a.out)[0]].n)).id,TEN=[['wood','w2'],['mine','m1'],['herb','h2'],['alch','a4'],['forge','f1'],['forge','f2'],['fu','u2'],['fu',ZH],['fu',MO],['zhen','z4'],['kui','k3'],['yushou','y1'],['yushou','yx0'],['yushou','yx3'],['farm',null]];
 const wp={};for(const b in GEAR)if(GEAR[b].slot==='weapon'&&GEAR[b].tier===3)wp[GEAR[b].wt||'剑']=b;for(const m of P9){S.root=FA5.includes(m)?[m]:['木'];S.gu=WU4.includes(m)?[m]:[];const x=SPL.find(x=>(x.k==='wu'?x.men:x.el)===m&&!x.aux&&!x.gone&&mvOpen(x));S.spl=[x.id];S.spells=[x.id];if(fmPath()!==m)o.push([m,'主修不对',fmPath()]);
 for(const w of [...P9,'']){S.gear=S.gear.filter(g=>g.u!==999);delete S.eq.weapon;if(w){S.gear.push({u:999,b:wp[w],q:2,af:[]});S.eq.weapon=999}for(const [sk,id] of TEN){go(sk,id);n++;const seen=new Set();for(const q of [0,.03,.2,.36,.5,.72,.86,1]){if(!id)T+=900;draw(q);see(`${m}修拿${w||'空手'} ${sk} ${id} ${q}`);seen.add(st())}if(seen.size<4)o.push([m,w,sk,id,'画面不动'])}}}
 /* 计时回退一点点：每轮的火花、碎屑次数和不回退时一样 */
 const cnt=(sk,id,j)=>{go(sk,id);ANIMS=[];let c=0;for(let k=0;k<240;k++){draw(Math.max(0,Math.min(1,k/240+(k%2?-j:j))));c+=ANIMS.filter(x=>!x.seen&&(x.seen=1)).length}return c};
 for(const [sk,id] of [['wood','w2'],['mine','m1'],['forge','f1'],['forge','f2'],['alch','a4'],['fu','u2'],['kui','k3'],['herb','h2'],['zhen','z4']]){const a=cnt(sk,id,0),b=cnt(sk,id,.004);if(a!==b||!a)o.push([sk,id,'火花次数',a,b])}
 /* 炼丹的转速不随页面开了多久变：同一段进度，开十秒和开三小时，珠子每帧走的距离一样 */
 {S.root=['水'];S.gu=[];const x=SPL.find(x=>x.el==='水'&&!x.aux&&!x.gone&&mvOpen(x));S.spl=[x.id];S.spells=[x.id];S.gear.push({u:999,b:wp.水,q:2,af:[]});S.eq.weapon=999;const far=T0=>{T=T0;go('alch','a4');let m=0,l=null;for(let k=0;k<100;k++){draw(.35+k*.004);const q=document.getElementById('crof').getAttribute('transform').match(/-?[\d.]+/g);if(l)m=Math.max(m,Math.hypot(q[0]-l[0],q[1]-l[1]));l=q}return m},a=far(1e4),b=far(1.08e7);if(b>a*1.3||b>6)o.push(['炼丹转速随时间变快',a,b])}
 return{o,n}});
ck(`${r.n} 次动作的场景都有人、没有坏数字，火花次数固定`,!r.o.length,r.o.slice(0,8));ck('无报错',!er.length,er);
console.log(bad?'有失败':'全部通过');await b.close();process.exit(bad?1:0)})();
