// 身上穿的跟着装备变：九个部位换哪件就变哪件；手臂有袖子、接在肩上、平时和动手时都不举手（举鼎除外）
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,1200))};
const src=fs.readFileSync(path.join(__dirname,'../js/stage.js'),'utf8');
ck('没有场景单独画光胳膊',(src.match(/stroke="#f1c9a5"/g)||[]).length===1,src.match(/.{50}stroke="#f1c9a5".{20}/g));/* 唯一一处是举鼎托底的手掌 */
const p=await(await b.newContext({viewport:{width:1600,height:1000}})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[50];for(const k in ITEMS)S.bank[k]=9999;S.gold=1e7;recalc();
 const out={same:[],nan:[],n:0};const fig=()=>[hero('arm',false,true)+weaponArm(look()),hero(false,false,true),SITTER('#2f8f7a')];S.gear=[];S.eq={};const base=fig();
 for(const sl of SLOTS){const seen={};for(const k of Object.keys(GEAR).filter(k=>GEAR[k].slot===sl)){const g={u:S.uid++,b:k,q:1,af:[]};S.gear=[g];S.eq={[sl]:g.u};const f=fig();out.n++;if(/undefined|NaN/.test(f.join('')))out.nan.push(k);
  if(f[0]===base[0])out.same.push(k+' 斗法没变');if(f[1]===base[1])out.same.push(k+' 站着没变');if(f[2]===base[2]&&sl!=='feet'&&!(sl==='weapon'&&GEAR[k].wt==='腿'))out.same.push(k+' 打坐没变');
  if(sl!=='ring'){if(seen[f[0]])out.same.push(k+' 和 '+seen[f[0]]+' 一样');seen[f[0]]=k}}}
 return out});
ck(`${r.n} 件法宝穿上后身上都有变化，互不相同`,!r.same.length&&!r.nan.length,r);
/* 脖子：主角站着坐着都露出一截，领口不顶到下巴，也不能长（C：脖子太长了） */
const nk=await p.evaluate(async()=>{S.gear=[];S.eq={};const g={u:S.uid++,b:'xingyi',q:1,af:[]};S.gear=[g];S.eq={armor:g.u};recalc();const o={};for(const [n,h] of [['斗法',hero('arm',false,true)],['站着',hero(false,false,true)],['打坐',SITTER('#2f8f7a')],['弟子',MINI('#2f8f7a')]]){const d=document.createElement('div');d.innerHTML=`<svg viewBox="-60 -110 120 120" width="600" height="600">${h}</svg>`;document.body.appendChild(d);const N=d.querySelector('.nk'),A=d.querySelector('.wr-armor'),c=[...d.querySelectorAll('circle[fill="#f1c9a5"]')].find(x=>+x.getAttribute('r')>=6&&+x.getAttribute('cy')<-25),B=c.getBoundingClientRect();const nb=N&&N.getBoundingClientRect(),top=A?A.getBoundingClientRect().top:nb&&nb.bottom;o[n]=!!N&&nb.top<B.bottom&&(A?nb.bottom>top&&top>=B.bottom+10:nb.bottom>B.bottom+10)&&nb.bottom<=B.bottom+24;d.remove()}return o});
ck('人物有脖子，只露一小截',Object.values(nk).every(Boolean),nk);
/* 各场景跑一阵，右臂角度始终朝下，手低于肩，袖子在 */
await p.evaluate(()=>{S.gear=[];S.eq={};for(const [sl,k] of [['armor','xingyi'],['weapon','xingyun'],['hand','xingwenhuwan']]){const g={u:S.uid++,b:k,q:1,af:[]};S.gear.push(g);S.eq[sl]=g.u}recalc();S.hp=maxHp()});
const ids=await p.evaluate(()=>[['combat','huoling'],...['herb','wood','mine'].map(k=>[k,ACT[k][0].id]),['forge',ACT.forge.find(a=>a.gear).id],['forge',ACT.forge.find(a=>a.out&&!a.gear).id],['combat',''],['ti','']]);
for(const [v,id] of ids){const q=await p.evaluate(async([v,id])=>{S.act=null;S.view=v;if(id)v==='combat'?fight(id):start(id);force=true;render(true);stageSync();const bad=[];const W=new Set();const t0=performance.now();let k=0;
 while(performance.now()-t0<(id?1100:200)){await new Promise(requestAnimationFrame);const h=document.querySelector('#rh');if(v==='combat'&&id&&k++===3){HM.mo='chop';HM.at=performance.now();HM.dur=700;HM.h=.5}
  if(h){W.add(h.getAttribute('transform'));if(!/rotate\(72\)/.test(h.parentNode.getAttribute('transform')))bad.push(h.parentNode.getAttribute('transform'));if(!h.previousElementSibling||h.previousElementSibling.tagName!=='path')bad.push('没袖子')}else if(id||v==='combat')bad.push('没有手')}
 return{bad:[...new Set(bad)],mv:W.size}},[v,id]);ck(`${v}${id?' '+id:' 待机'}：手臂垂着、有袖子${id?'，手里的东西会动':''}`,!q.bad.length&&(!id||v==='herb'/* 灵盘在掌上自转，不靠手腕 */||q.mv>3),q)}
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
