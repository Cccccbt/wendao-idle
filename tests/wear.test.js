// 身上穿的跟着装备变：九个部位换哪件就变哪件；手臂有袖子、接在肩上、平时和动手时都不举手（举鼎除外）
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,1200))};
const src=fs.readFileSync(path.join(__dirname,'../js/stage.js'),'utf8');
ck('没有场景单独画光胳膊',(src.match(/stroke="#f1c9a5"/g)||[]).length===1,src.match(/.{50}stroke="#f1c9a5".{20}/g));/* 唯一一处是举鼎托底的手掌 */
const p=await(await b.newContext({viewport:{width:1600,height:1000}})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[50];for(const k in ITEMS)S.bank[k]=9999;S.gold=1e7;recalc();
 const out={same:[],nan:[],n:0};const fig=()=>[hero('arm',false,true)+weaponArm(look()),hero(false,false,true),SITTER('#2f8f7a')];S.gear=[];S.eq={};const base=fig();
 for(const sl of SLOTS){if(sl==='off')continue;/* 法器不画在身上：C 嫌装备太花哨 */const seen={};for(const k of Object.keys(GEAR).filter(k=>GEAR[k].slot===sl)){const g={u:S.uid++,b:k,q:1,af:[]};S.gear=[g];S.eq={[sl]:g.u};const f=fig();out.n++;if(/undefined|NaN/.test(f.join('')))out.nan.push(k);
  if(f[0]===base[0])out.same.push(k+' 斗法没变');if(f[1]===base[1])out.same.push(k+' 站着没变');if(f[2]===base[2]&&sl!=='feet'&&!(sl==='weapon'&&GEAR[k].wt==='腿'))out.same.push(k+' 打坐没变');
  if(sl!=='ring'){if(seen[f[0]])out.same.push(k+' 和 '+seen[f[0]]+' 一样');seen[f[0]]=k}}}
 return out});
ck(`${r.n} 件法宝穿上后身上都有变化，互不相同`,!r.same.length&&!r.nan.length,r);
/* 素色：衣冠不搬法宝囊的细图，每个部位至多两种颜色 */
const pl=await p.evaluate(()=>{const o=[];for(const k of Object.keys(GEAR).filter(k=>!['weapon','off'].includes(GEAR[k].slot))){const sl=GEAR[k].slot,g={u:S.uid++,b:k,q:4,af:[]};S.gear=[g];S.eq={[sl]:g.u};if(sl!=='ring'&&isAdv(k)&&!WEAR[k])o.push(k+' 没配色');if(sl==='head'&&!WCROWN[k])o.push(k+' 没冠形');const d=document.createElement('div');d.innerHTML=`<svg>${hero(false,false,true)}</svg>`;for(const w of d.querySelectorAll('.wr-'+sl)){const c=new Set((w.outerHTML.match(/#[0-9a-f]{3,8}/gi)||[]));if(c.size>2||w.querySelectorAll('*').length>4)o.push(k)}}return o});
ck('身上只用素色大色块',!pl.length,pl);
/* 成套同色系：同阶一整套，身上除肤发外只有这一阶的三个颜色 */
const st=await p.evaluate(()=>{const o=[];for(let t=1;t<=6;t++){S.gear=[];S.eq={};for(const sl of ['head','armor','back','hand','feet','neck']){const g={u:S.uid++,b:Object.keys(GEAR).find(k=>GEAR[k].slot===sl&&GEAR[k].tier===t&&!isAdv(k)),q:2,af:[]};S.gear.push(g);S.eq[sl]=g.u}for(const h of [hero(false,false,true),SITTER('#2f8f7a')]){const d=document.createElement('div');d.innerHTML=`<svg>${h}</svg>`;const c=new Set();for(const w of d.querySelectorAll('[class^="wr-"]'))for(const x of w.outerHTML.match(/#[0-9a-f]{6}/gi)||[])c.add(x);const x=[...c].filter(x=>!WSET[t].includes(x));if(x.length)o.push([t,x])}}return o});
ck('同一套装备色调统一',!st.length,st);
/* 头和身体：不画脖子，下巴压住领口一点，不能悬空（C：身体和头没有链接；加脖子之前的打坐我喜欢） */
const nk=await p.evaluate(()=>{S.gear=[];S.eq={};recalc();const o={};for(const [n,h,q] of [['斗法',hero('arm',false,true),'path[d^="M-14 0l4-46"]'],['站着',hero(false,false,true),'path[d^="M-14 0l4-46"]'],['打坐',SITTER('#2f8f7a'),'path[d^="M-20 -4c0-24"]'],['弟子',MINI('#2f8f7a'),'path[d^="M-7 0l2-22"]']]){const d=document.createElement('div');d.innerHTML=`<svg viewBox="-60 -110 120 120" width="600" height="600">${h}</svg>`;document.body.appendChild(d);const c=[...d.querySelectorAll('circle[fill="#f1c9a5"]')].find(x=>+x.getAttribute('r')>=6&&+x.getAttribute('cy')<-25);const g=(c.getBoundingClientRect().bottom-d.querySelector(q).getBoundingClientRect().top)/5;o[n]=+g.toFixed(1);d.remove()}return o});
ck('头接在身体上，下巴压住领口一点',Object.values(nk).every(g=>g>=.8&&g<=3.5),nk);
/* 各场景跑一阵，右臂角度始终朝下，手低于肩，袖子在 */
await p.evaluate(()=>{S.gear=[];S.eq={};for(const [sl,k] of [['armor','xingyi'],['weapon','xingyun'],['hand','xingwenhuwan']]){const g={u:S.uid++,b:k,q:1,af:[]};S.gear.push(g);S.eq[sl]=g.u}recalc();S.hp=maxHp()});
const ids=await p.evaluate(()=>[['combat','huoling'],...['herb','wood','mine'].map(k=>[k,ACT[k][0].id]),['forge',ACT.forge.find(a=>a.gear).id],['forge',ACT.forge.find(a=>a.out&&!a.gear).id],['combat',''],['ti','']]);
for(const [v,id] of ids){const q=await p.evaluate(async([v,id])=>{S.act=null;S.view=v;if(id)v==='combat'?fight(id):start(id);force=true;render(true);stageSync();const bad=[];const W=new Set();const t0=performance.now();let k=0;
 while(performance.now()-t0<(id?1100:200)){await new Promise(requestAnimationFrame);const h=document.querySelector('#rh');if(v==='combat'&&id&&k++===3){HM.mo='chop';HM.at=performance.now();HM.dur=700;HM.h=.5}
  if(h){W.add(h.getAttribute('transform'));if(!/rotate\(72\)/.test(h.parentNode.getAttribute('transform')))bad.push(h.parentNode.getAttribute('transform'));if(!h.previousElementSibling||h.previousElementSibling.tagName!=='path')bad.push('没袖子')}else if(id||v==='combat')bad.push('没有手')}
 return{bad:[...new Set(bad)],mv:W.size}},[v,id]);ck(`${v}${id?' '+id:' 待机'}：手臂垂着、有袖子${id?'，手里的东西会动':''}`,!q.bad.length&&(!id||v==='herb'/* 灵盘在掌上自转，不靠手腕 */||q.mv>3),q)}
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
