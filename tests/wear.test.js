// 身上穿的跟着装备变：九个部位换哪件就变哪件；手臂有袖子、接在肩上、平时和动手时都不举手（举鼎除外）
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,1200))};
const src=fs.readFileSync(path.join(__dirname,'../js/stage.js'),'utf8');
ck('没有场景单独画光胳膊',!/stroke="#f1c9a5"/.test(src),src.match(/.{50}stroke="#f1c9a5".{20}/g));
const p=await(await b.newContext({viewport:{width:1600,height:1000}})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[50];for(const k in ITEMS)S.bank[k]=9999;S.gold=1e7;recalc();
 const out={same:[],nan:[],n:0};const fig=()=>[hero('arm',false,true)+weaponArm(look()),hero(false,false,true),SITTER('#2f8f7a')];S.gear=[];S.eq={};const base=fig();
 for(const sl of SLOTS){const seen={};for(const k of Object.keys(GEAR).filter(k=>GEAR[k].slot===sl)){const g={u:S.uid++,b:k,q:1,af:[]};S.gear=[g];S.eq={[sl]:g.u};const f=fig();out.n++;if(/undefined|NaN/.test(f.join('')))out.nan.push(k);
  if(f[0]===base[0])out.same.push(k+' 斗法没变');if(f[1]===base[1])out.same.push(k+' 站着没变');if(f[2]===base[2]&&sl!=='feet'&&!(sl==='weapon'&&GEAR[k].wt==='腿'))out.same.push(k+' 打坐没变');
  if(sl!=='ring'){if(seen[f[0]])out.same.push(k+' 和 '+seen[f[0]]+' 一样');seen[f[0]]=k}}}
 return out});
ck(`${r.n} 件法宝穿上后身上都有变化，互不相同`,!r.same.length&&!r.nan.length,r);
/* 默认每件都用自己的颜色。打开「衣饰同色」后，高级法宝仍不变，普通装备跟法衣走：三到六阶成套用原图，其余换到法衣的色相（规格 42） */
const st=await p.evaluate(()=>{const o=[],bad=(...x)=>o.push(x.join(' ')),SL=['head','armor','back','off','hand','feet','neck','ring'],put=L=>{S.gear=[];S.eq={};for(const b of L){const g={u:S.uid++,b,q:2,af:[]};S.gear.push(g);S.eq[GEAR[b].slot]=g.u}},of=(sl,f)=>Object.keys(GEAR).filter(k=>GEAR[k].slot===sl&&f(k));
const AR=of('armor',()=>1),cols=h=>[...new Set((h.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi)||[]).map(c=>hex3(c).toLowerCase()))],far=(h,to)=>cols(h).filter(c=>{const [q,z,l]=hsl(c),d=Math.abs((q-hsl(to)[0]+540)%360-180);return z>.12&&l>.15&&l<.9&&d>12});
/* 每个部位在站、坐、侧身三种画法里画出来的样子 */
const parts=(L,sl)=>({head:()=>[hatSvg(L,0,0,false),hatSvg(L,0,0,true)],back:()=>[capeSvg(L),capeSvg(L,1),capeSide(L)],feet:()=>[shoeSvg(L),shoeSide(L)],ring:()=>[ringDot(L,0,0)]}[sl]||(()=>[wearSvg(L,sl,0,0,1)]))();
let n=0;for(const hue of [false,true]){S.meta.wearHue=hue;for(const k of Object.keys(GEAR)){const sl=GEAR[k].slot;if(!SL.includes(sl))continue;const adv=isAdv(k);if(adv&&!(WEAR[k]||[]).length)bad(k,'没有穿戴配色');if(sl==='armor')continue;
 put([k]);const own=parts(look(),sl).join('\n');for(const a of AR){n++;put([a,k]);const L=look(),now=parts(L,sl).join('\n'),same=GEAR[a].tier===GEAR[k].tier&&GEAR[k].tier>=3&&!isAdv(a);
  if(!hue||adv||same){if(now!==own)bad(hue?'开':'关',k,'配',a,'变色了')}else if(sl!=='ring'){const f=far(now,L.robe);if(f.length)bad(k,'配',a,'没跟法衣走',f)}}}}S.meta.wearHue=false;
/* 整个人：全身高级法宝，各页的站、坐、侧身都用原色 */
put(SL.map(sl=>of(sl,isAdv)[1]));{const L=look(),all=[hero(false,false,true),hero('arm',false,true),SITTER('#2f8f7a')];for(const sl of ['head','back','feet']){const w=parts(L,sl).map(h=>cols(h));all.forEach((h,i)=>{if(sl==='feet'&&i===2)return;/* 打坐看不到靴子 */if(!w.some(c=>c.every(x=>cols(h).includes(x))))bad(sl,'第',i,'种姿势不是原色')})}}
return {n,bad:o.length,o:o.slice(0,8)}});
ck(`默认都是本色，开「衣饰同色」后普通装备跟法衣走（${st.n} 种搭配）`,!st.bad&&st.n>1000,st);
const sw=await p.evaluate(()=>{const o=[],put=L=>{S.gear=[];S.eq={};for(const b of L){const g={u:S.uid++,b,q:2,af:[]};S.gear.push(g);S.eq[GEAR[b].slot]=g.u}};const N=(sl,t)=>Object.keys(GEAR).find(k=>GEAR[k].slot===sl&&GEAR[k].tier===t&&!isAdv(k));put([N('armor',3),N('head',5),N('feet',4)]);recalc();const old=S.view;S.view='opt';
const see=()=>{force=true;render(true);stageSync();return{t:document.querySelector('[data-hue]').textContent,h:document.querySelector('#stage .wr-head').innerHTML}};const a=see();document.querySelector('[data-hue]').click();const b=see();document.querySelector('[data-hue]').click();const c=see();S.view=old;return{t:[a.t,b.t,c.t],ch:a.h!==b.h,bk:a.h===c.h}}).catch(e=>e.message);
ck('玉简里的开关点了就生效，再点变回来',sw.t&&sw.t.join()==='已关闭,已开启,已关闭'&&sw.ch&&sw.bk,sw);
/* 长袍：法衣一直垂到脚面，和没穿时一样长 */
const lg=await p.evaluate(()=>{const o=[];for(const k of Object.keys(GEAR).filter(k=>GEAR[k].slot==='armor')){const g={u:S.uid++,b:k,q:1,af:[]};S.gear=[g];S.eq={armor:g.u};if(!/class="wr-skirt"><path d="[^"]*0H17/.test(hero(false,false,true)))o.push(k)}return o});
ck('法衣都是垂到脚的长袍',!lg.length,lg);
/* 头和身体：不画脖子，下巴压住领口一点，不能悬空（C：身体和头没有链接；加脖子之前的打坐我喜欢） */
const nk=await p.evaluate(()=>{S.gear=[];S.eq={};recalc();const o={};for(const [n,h,q] of [['斗法',hero('arm',false,true),'path.rb-side'],['站着',hero(false,false,true),'path[d^="M-14 0l4-46"]'],['打坐',SITTER('#2f8f7a'),'path[d^="M-20 -4c0-24"]'],['弟子',MINI('#2f8f7a'),'path[d^="M-7 0l2-22"]']]){const d=document.createElement('div');d.innerHTML=`<svg viewBox="-60 -110 120 120" width="600" height="600">${h}</svg>`;document.body.appendChild(d);const c=[...d.querySelectorAll('circle[fill="#f1c9a5"]')].find(x=>+x.getAttribute('r')>=6&&+x.getAttribute('cy')<-25);const g=(c.getBoundingClientRect().bottom-d.querySelector(q).getBoundingClientRect().top)/5;o[n]=+g.toFixed(1);d.remove()}return o});
ck('头接在身体上，下巴压住领口一点',Object.values(nk).every(g=>g>=.8&&g<=3.5),nk);
/* 发冠和盔（C：你这头盔放在哪）：冠底压在发际，不悬在头顶，不盖眼睛；冠箍箍住额头；盔要罩住整个头顶 */
const hd=await p.evaluate(()=>{const o=[];for(const k of Object.keys(GEAR).filter(k=>GEAR[k].slot==='head')){if(!HEADFIT[k]&&!HEADWORN[k])o.push(k+' 没配位置');const g={u:S.uid++,b:k,q:1,af:[]};S.gear=[g];S.eq={head:g.u};
for(const [n,h,y] of [['站着',hero(false,false,true),-55],['打坐',SITTER('#2f8f7a'),-52]]){const d=document.createElement('div');d.innerHTML=`<svg viewBox="-60 -110 120 120" width="600" height="600">${h}</svg>`;document.body.appendChild(d);const m=d.querySelector('svg').getScreenCTM(),r=d.querySelector('.wr-head').getBoundingClientRect(),X=v=>(v-m.e)/m.a,Y=v=>(v-m.f)/m.d-y;
const L=X(r.left),R=X(r.right),T=Y(r.top),B=Y(r.bottom);d.remove();if(HEADWORN[k]){if(L>-11||R<11||T>-13||B<2||B>9)o.push([k,n,L,R,T,B])}else if(B<-7||B>-2.5||R-L<17||T<-28)o.push([k,n,L,R,T,B])}}return o});
ck('发冠箍在额上，盔罩住头，不悬空不遮眼',!hd.length,hd);
/* C：「顺便把边框黑线去掉」：身上的穿戴和兵器不描黑边 */
const bk=await p.evaluate(()=>{S.gear=[];S.eq={};for(const sl of SLOTS){const g={u:S.uid++,b:Object.keys(GEAR).find(k=>GEAR[k].slot===sl),q:1,af:[]};S.gear.push(g);S.eq[sl]=g.u}const L=look(),h=hero('arm',false,true)+weaponArm(L)+SITTER('#2f8f7a')+liftArms(L,16,-90);return h.match(/<g [^>]*stroke="#000[4-9]"[^>]*>|<path [^>]*fill="#[^>]*stroke="#000[4-9]"[^>]*>/g)||[]});
ck('身上不描黑边',!bk.length,bk);
/* 各场景跑一阵，右臂角度始终朝下，手低于肩，袖子在 */
await p.evaluate(()=>{S.gear=[];S.eq={};for(const [sl,k] of [['armor','xingyi'],['weapon','xingyun'],['hand','xingwenhuwan']]){const g={u:S.uid++,b:k,q:1,af:[]};S.gear.push(g);S.eq[sl]=g.u}recalc();S.hp=maxHp()});
const ids=await p.evaluate(()=>[['combat','huoling'],...['herb','wood','mine'].map(k=>[k,ACT[k][0].id]),['forge',ACT.forge.find(a=>a.gear).id],['forge',ACT.forge.find(a=>a.out&&!a.gear).id],['combat',''],['ti','']]);
for(const [v,id] of ids){const q=await p.evaluate(async([v,id])=>{S.act=null;S.view=v;if(id)v==='combat'?fight(id):start(id);force=true;render(true);stageSync();const bad=[];const W=new Set();const t0=performance.now();let k=0;
 while(performance.now()-t0<(id?1100:200)){await new Promise(requestAnimationFrame);const h=document.querySelector('#rh');if(v==='combat'&&id&&k++===3){HM.mo='chop';HM.at=performance.now();HM.dur=700;HM.h=.5}
  if(h){W.add(h.getAttribute('transform'));if(!/rotate\((72|50)\)/.test(h.parentNode.getAttribute('transform')))bad.push(h.parentNode.getAttribute('transform'));if(!h.previousElementSibling||h.previousElementSibling.tagName!=='path')bad.push('没袖子')}else if(id||v==='combat')bad.push('没有手')}
 return{bad:[...new Set(bad)],mv:W.size}},[v,id]);ck(`${v}${id?' '+id:' 待机'}：手臂垂着、有袖子${id?'，手里的东西会动':''}`,!q.bad.length&&(!id||v==='herb'/* 灵盘在掌上自转，不靠手腕 */||q.mv>3),q)}
/* 举重物：掌心贴着重物底边，动起来也不脱手；手臂在头两侧不挡脸；法衣自带的垂袖收掉 */
/* 服丹的练法配着加成格里的器具练（v0.160） */
for(const [id,aid] of [['t1'],['tb1','tongshadai'],['tb2','zhenshi'],['tb6','fuzhongzhuang'],['tb6','sushentai']]){const q=await p.evaluate(async([id,aid])=>{for(const k in SK)S.xp[k]=XPT[50];recalc();S.act=null;S.view='ti';S.aidT={};S.aid={};if(aid){add(aid,50);S.aid.ti=aid}for(const i in ALLACT[id].in||{})add(i,50);start(id);tick(.01);force=true;render(true);stageSync();const bad=[];if(!S.act||S.act.id!==id)return['没做起来'];
 for(let i=0;i<25;i++){await new Promise(requestAnimationFrame);const k=document.querySelector('#hero').getScreenCTM().a,rk=document.querySelector('#rock').getBoundingClientRect(),hd=[...document.querySelectorAll('#hero circle[fill="#f1c9a5"]')].find(c=>+c.getAttribute('r')===11).getBoundingClientRect(),h=[...document.querySelectorAll('.lift ellipse')].map(e=>e.getBoundingClientRect());
  if(h.length!==2)bad.push('手数 '+h.length);for(const r of h){const g=(r.top-rk.bottom)/k;if(g>.5||g<-4)bad.push('手离重物 '+g.toFixed(1));if(r.left<rk.left-2*k||r.right>rk.right+2*k)bad.push('手在重物外');if(r.right>hd.left&&r.left<hd.right)bad.push('手挡脸')}
  if(!document.querySelector('#hero #armcl path').getAttribute('d').includes('H11V'))bad.push('垂袖没收')}return[...new Set(bad)]},[id,aid]);ck('举重物 '+id+(aid?' '+aid:'')+'：双手托住，不挡脸，没有多余的袖子',!q.length,q)}
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
