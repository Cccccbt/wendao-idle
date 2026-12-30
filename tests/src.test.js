/* 回归：v0.117.0 加成来源——每个「组成」算出来等于实际用的数；动作完成时页面就地更新，悬停、展开、下拉都不闪不收
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/src.test.js（SHOT=目录 时顺便截图） */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const rich=()=>{S.root=['金','火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};S.meta.lastVer=VERSION;$('#modal').hidden=true;S.bt=3;Object.keys(SK).forEach(k=>S.xp[k]=xpT(k)[69]);S.stg={ti:4,shen:4};
 S.gf=GF.map(g=>g.id);S.gf.forEach((id,i)=>S.gfm[id]=i%2?LAYERXP[9]:0);S.dao=DAO.slice(0,6).map(d=>d.id);S.daoe=S.dao.slice(0,4);S.jie={0:2,1:1,2:2};S.dong.g=3;DONG.forEach(f=>S.dong.b[f.id]=4);S.gu=['剑','拳'];
 SLOTS.forEach((sl,i)=>{const b=Object.keys(GEAR).filter(k=>GEAR[k].slot===sl&&GEAR[k].tier<=4&&(i%2?GEAR[k].yb||GEAR[k].fx:mkBlank(k))).pop()||Object.keys(GEAR).find(k=>GEAR[k].slot===sl);const g={u:S.uid++,b,q:i%4,af:i%3?[]:[{k:'crit',v:3},{k:'hpp',v:4},{k:'atkp',v:5},{k:'redp',v:2}],jx:i,jl:i===3?2:0};S.gear.push(g);S.eq[sl]=g.u});
 S.spl=SPL.filter(x=>!x.gone).map(x=>x.id);S.spl.forEach((id,i)=>S.shm[id]=MOVEXP[i%10]);S.spells=S.spl.filter(id=>SPLM[id].dmg&&SPLM[id].k==='fa').slice(0,3);S.tools={...S.tools,herb:2,wood:1,mine:3};S.buffs.wudao=9e9;S.buffs.juling=9e9;S.yanshou=2;
 ['yunlu'].concat(TAMEM().map(m=>m.id)).filter(id=>MONM[id]).slice(0,2).forEach((sp,i)=>{const b=addBeast(sp);if(b){b.lv=20;b.tier=2;b.role=i?'idle':'fight'}});S.pups.push({u:S.uid++,kind:'labor',tier:2,dur:100});ACT.herb.forEach(a=>S.mxp[a.id]=MXT[20]);S.gold=1e6;Object.keys(ITEMS).slice(0,60).forEach(k=>S.bank[k]=50);recalc();S.hp=maxHp();S.mp=maxMp();force=dirty=true};
const check=()=>{const out=[],eq=(a,b)=>Math.abs(a-b)<=1e-6*Math.max(1,Math.abs(b));let n=0,named=0;
 const keys=['hp','mp','zy','rm','melee','spell','wu','dmg','tf','red','def','eva','hit:fa:bingpo:土','hit:wu:bingpo:','foehit:bingpo','dodge','crit','critDmg','steal','cdr','bossDmg','mobDmg','drop','mpSave','mprg','flow','trib','shen','power',...ELS.map(e=>'el:'+e),...MENS.map(e=>'men:'+e),...Object.keys(KWN).map(k=>'kw:'+k),...Object.keys(SK).filter(k=>k!=='combat').flatMap(k=>['xp:'+k,'spd:'+k,'dbl:'+k]),...Object.values(ALLACT).filter(a=>SK[a.sk]).flatMap(a=>['at:'+a.id,...(a.xp?['ax:'+a.id]:[]),...(a.sk==='alch'?['ab:'+a.id]:[])]),...S.beasts.flatMap(b=>['ba:'+b.u,'bh:'+b.u]),...S.pups.map(p=>'pe:'+p.u),...S.gear.map(g=>'g:'+g.u),...['atk','def','hp','mp','sp','wsp','crit','dodge'].map(k=>'gs:'+k),...S.spl.filter(id=>SPLM[id]&&SPLM[id].dmg).map(id=>'mv:'+id)];
 for(const k of keys){let o,h;try{o=stGet(k);h=stHtml(o)}catch(e){out.push([k,e.message]);continue}n++;const c=o.calc!=null?o.calc:sCalc(o);if(!eq(c,o.real)&&!(o.round&&Math.abs(c-o.real)<=1))out.push([k,c,o.real]);if(/NaN|undefined|\[object/.test(h))out.push([k,'文字',h.slice(0,200)]);if(tipOf('st:'+k)!==h)out.push([k,'tipOf'])}
 for(const k in B)if(typeof B[k]==='number'&&BS[k]){const a=Object.values(BS[k]).reduce((x,y)=>x+y,0);if(!eq(a,B[k]))out.push(['BS '+k,a,B[k]]);for(const g in BX[k]||{}){const s=Object.values(BX[k][g]).reduce((x,y)=>x+y,0);if(!eq(s,BS[k][g]))out.push(['BX '+k+'/'+g,s,BS[k][g]]);named++}}
 return {n,named,out}};
await Promise.all([['1600',{viewport:{width:1600,height:900},deviceScaleFactor:2}],['390',devices['iPhone 13']]].map(async([nm,o])=>{
 const mob=nm==='390',pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.setDefaultTimeout(8000);pg.on('pageerror',e=>errs.push(e.message));
 const go=async v=>{await pg.evaluate(v=>{$('#modal').hidden=true;S.view=v;cSec='fight';scrollTo(0,0);force=dirty=true},v);await pg.waitForTimeout(400)},shot=n=>SHOT?pg.screenshot({path:`${SHOT}/${n}-${nm}.png`}):null;
 /* 滚动停稳再按；手机上别让数字压在吸顶的场景画下面 */
 const still=()=>pg.evaluate(async()=>{let y=-1,n=0;while(n<4){await new Promise(r=>setTimeout(r,60));if(scrollY===y)n++;else{n=0;y=scrollY}}});
 const over=async l=>{await l.evaluate(e=>{e.scrollIntoView({block:'center'})});await still();await l.evaluate(e=>{const s=document.getElementById('stage').getBoundingClientRect(),r=e.getBoundingClientRect();if(r.top<s.bottom+8)scrollBy(0,r.top-s.bottom-60)});await still();if(!mob){await l.hover();await pg.waitForFunction(()=>!document.getElementById('tip').hidden,null,{timeout:1500}).catch(()=>{});await pg.waitForTimeout(100);return}const b=await l.boundingBox();await pg.evaluate(([x,y])=>{const t=document.elementFromPoint(x,y),T=new Touch({identifier:1,target:t,clientX:x,clientY:y});t.dispatchEvent(new TouchEvent('touchstart',{touches:[T],bubbles:true}))},[b.x+b.width/2,b.y+b.height/2]);await pg.waitForTimeout(650)};
 const tip=()=>pg.evaluate(()=>{const t=document.getElementById('tip');return t.hidden?'':t.innerText});
 await pg.goto(URL);await pg.waitForTimeout(1000); /* 等过更新说明弹窗的 0.8 秒 */
 const r0=await pg.evaluate(check);ck(nm+' 新档组成对得上',r0.n>200&&!r0.out.length,r0.out.slice(0,8));
 await pg.evaluate(rich);await pg.waitForTimeout(300);const r1=await pg.evaluate(check);ck(nm+' 后期档组成对得上',r1.n>250&&r1.named>35&&!r1.out.length,[r1.n,r1.named,r1.out.slice(0,12)]);

 /* 各页数字都能看来源 */
 for(const [v,k,want] of [['cult','hp','炼体'],['cult','xp:cult','静室'],['herb','spd:herb','工具'],['herb','at:'+await pg.evaluate(()=>ACT.herb[0].id),'熟练度'],['gear','gs:def','法衣'],['combat','crit','神识']]){await go(v);const l=pg.locator(`#view [data-tipk="${k==='spd:herb'?'bft:herb':'st:'+k}"]`).first();await over(l);const t=await tip();ck(`${nm} ${v} 悬停 ${k}`,t.includes(want),t.slice(0,200));if(k==='crit'||k==='xp:cult')await shot('悬停-'+k.replace(':','-'));if(mob){ck(`${nm} ${v} 长按不弹目标`,await pg.evaluate(()=>$('#modal').hidden));await pg.evaluate(()=>dispatchEvent(new Event('scroll')))}}

 /* 根底常驻在战况里，敌人信息没开打也在 */
 await go('combat');const c0=await pg.evaluate(()=>({tabs:[...document.querySelectorAll('#view .ctabs button')].map(b=>b.textContent),gd:document.querySelectorAll('#view .gdt').length,ic:[...document.querySelectorAll('#view .gdt')].every(e=>e.firstElementChild.matches('svg,.el')),uniq:new Set([...document.querySelectorAll('#view .gdt>svg.asi')].map(e=>e.innerHTML)).size===document.querySelectorAll('#view .gdt>svg.asi').length,foe:!!document.querySelector('#view .foe .fsts'),det:document.querySelectorAll('#view .gd details').length,ov:document.documentElement.scrollWidth>innerWidth}));
 ck(nm+' 战况含根底与敌人',c0.tabs.join()==='地点,战况,招式配置'&&c0.gd>=30&&c0.ic&&c0.uniq&&c0.foe&&!c0.det&&!c0.ov,c0);await shot('战况');if(mob&&SHOT){await pg.locator('.gd').scrollIntoViewIfNeeded();await pg.waitForTimeout(300);await shot('根底')}

 /* 地点是卡片，弱的排前面；秘境卡同排各行对齐、按钮贴底 */
 ck(nm+' 每处弱的排前面',await pg.evaluate(()=>MAPS.every(m=>m.zs.every(z=>MONM[z.mons[0]].hp<=MONM[z.mons[1]].hp&&MONM[z.mons[0]].atk<=MONM[z.mons[1]].atk))));
 await pg.locator('#view [data-cs="map"]').click();await pg.waitForTimeout(250);await pg.locator('#view [data-mapk="1"]').click();await pg.waitForTimeout(250);ck(nm+' 点地点卡换妖兽',await pg.evaluate(()=>S.cmap===1&&document.querySelectorAll('#view .mpk.on').length===1&&!!document.querySelector('#view [data-fight="snake"]')));
 await go('dg');const al=await pg.evaluate(()=>{const R={};document.querySelectorAll('.dgk').forEach(c=>{const y=Math.round(c.getBoundingClientRect().top);(R[y]=R[y]||[]).push([...c.children].map(e=>Math.round(e.getBoundingClientRect().top-y)).join()+(c.scrollWidth>c.clientWidth?'溢出':''))});return Object.values(R).map(a=>[...new Set(a)])});ck(nm+' 秘境卡对齐',al.length&&al.every(a=>a.length===1&&!/溢出/.test(a[0])),al);

 /* 灵兽卡：同排行行对齐、喂养三等分、进化真的生效（data-evo 曾和奇遇选项撞名，点了没反应） */
 await pg.evaluate(()=>{for(const sp of ['snake','wolf','jiao','fox','skel'])addBeast(sp);S.beasts.forEach((b,i)=>{b.tier=i%5;b.lv=i%2?bLvCap(b):3;b.role='idle'});['linggu','yaorou','shoudan','leiji'].forEach(k=>S.bank[k]=500)});await go('yushou');
 const bc=await pg.evaluate(()=>{const R={},f=[];document.querySelectorAll('.bst').forEach(c=>{const y=Math.round(c.getBoundingClientRect().top);(R[y]=R[y]||[]).push([...c.children].filter(e=>e.nodeName!=='SELECT').map(e=>Math.round(e.getBoundingClientRect().top-y)).join());const w=[...c.querySelectorAll('.bsf .btn')].map(e=>e.getBoundingClientRect());if(w.length!==3||new Set(w.map(r=>Math.round(r.top))).size>1||Math.abs(w[0].width-w[2].width)>1||[...c.children].some(e=>e.scrollWidth>e.clientWidth+1&&!e.matches('.bsk,select')))f.push(c.innerText)});return {rows:Object.values(R).map(a=>[...new Set(a)]),f}});
 ck(nm+' 灵兽卡对齐',bc.rows.length&&bc.rows.every(a=>a.length===1)&&!bc.f.length,bc);
 const ev=pg.locator('[data-bevo]:not([disabled])').first(),eu=+(await ev.getAttribute('data-bevo')),t0=await pg.evaluate(u=>S.beasts.find(b=>b.u===u).tier,eu);await ev.click();await pg.waitForTimeout(200);ck(nm+' 点进化生效',await pg.evaluate(([u,t])=>{const b=S.beasts.find(b=>b.u===u);return b.tier===t+1},[eu,t0]));

 /* 动作完成：节点不换、浮层不闪、展开不收 */
 await go('herb');await pg.evaluate(()=>{start(ACT.herb[0].id);force=dirty=true});await pg.waitForTimeout(300);
 await over(pg.locator('#view .cardw[data-aid] '+(mob?'.stv':'.big')).first()); /* 手机长按大图是设目标，长按数字才出说明 */
 const fl=await pg.evaluate(async()=>{const t=document.getElementById('tip'),c=document.querySelector('#view .cardw[data-aid]'),d=document.createElement('details');let hid=0,anim=0,swaps=0;const n0=S.st.acts.herb||0,mo=new MutationObserver(L=>L.forEach(m=>{if(m.attributeName==='hidden'&&t.hidden)hid++;if(m.attributeName==='class'&&/\bon\b/.test(m.oldValue||'')&&!t.classList.contains('on'))anim++}));mo.observe(t,{attributes:true,attributeOldValue:true});
  const m2=new MutationObserver(L=>L.forEach(m=>{if([...m.removedNodes].some(x=>x.nodeType===1&&x.matches('.cardw,.card,.sh,.grid')))swaps++}));m2.observe($('#view'),{childList:true,subtree:true});
  const shown=!t.hidden;for(let i=0;i<8;i++){for(let j=0;j<60;j++)tick(.2);dirty=true;await new Promise(r=>setTimeout(r,130))}mo.disconnect();m2.disconnect();return {shown,hid,anim,swaps,same:c.isConnected,n:(S.st.acts.herb||0)-n0}});
 ck(nm+' 动作完成时浮层不闪、卡片不换',fl.shown&&!fl.hid&&!fl.anim&&!fl.swaps&&fl.same&&fl.n>3,fl);
 /* 展开与下拉 */
 const op=await pg.evaluate(async()=>{const w=()=>new Promise(r=>setTimeout(r,150));S.view='opt';force=dirty=true;await w();S.view='combat';cSec='cfg';force=dirty=true;await w();const b=document.querySelector('#view button.sel');if(!b)return 'nosel';b.click();const sel=b.previousSibling,on=!!document.querySelector('.pick');for(let i=0;i<4;i++){dirty=force=true;await w()}const r=[on,!!document.querySelector('.pick'),b.isConnected,sel.isConnected,document.querySelectorAll('#view select').length===document.querySelectorAll('#view button.sel').length];closePicker();cSec=null;return r});
 ck(nm+' 下拉打开时刷新不受影响',Array.isArray(op)&&op.every(Boolean),op);
 /* 每页反复刷新：就地更新的结果和整块重画一致 */
 const df=await pg.evaluate(async()=>{const bad=[],norm=e=>{const c=e.cloneNode(true);c.querySelectorAll('button.sel,#pst,#mst,#dpsNow').forEach(x=>x.remove());c.querySelectorAll('*').forEach(x=>{['data-ui','data-tip','title','style','class','open'].forEach(a=>x.removeAttribute(a))});c.querySelectorAll('title').forEach(x=>x.remove());return c.innerHTML};
  stop();for(const e of NAV){const v=e[0];if(/^[#!]/.test(v)||['opt','test'].includes(v)||!gateOk(v))continue;S.view=v;force=true;render();for(let i=0;i<3;i++){S.bank[Object.keys(ITEMS)[i]]=i?77+i:undefined;if(!i)delete S.bank[Object.keys(ITEMS)[0]];S.xp.herb+=50;S.gold+=7;force=true;render()}if(S.view!==v)continue;const a=norm($('#view'));render.v=null;force=true;render();const b=norm($('#view'));if(a!==b){let i=0;while(a[i]===b[i])i++;bad.push([v,a.slice(Math.max(0,i-60),i+60),b.slice(Math.max(0,i-60),i+60)])}}return bad});
 ck(nm+' 就地更新与重画一致',!df.length,df.slice(0,3));
 ck(nm+' 无报错',!errs.length,errs.slice(0,3));
}));
await br.close();process.exit(bad?1:0)})();
