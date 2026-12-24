// 「根骨灵根」页：三签都能画，提纯、淬骨、添系、添门、换门、圆满、炼成、混沌、道体都能点成，花费照规则扣
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
for(const w of process.env.W?[+process.env.W]:[1600,1280,390]){const p=await(await b.newContext({viewport:{width:w,height:900}})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
 const put=o=>p.evaluate(o=>{NOSAVE=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.tested=3;S.bodies=[];S.body=S.body2=null;S.hd=false;S.mut={};S.gw=null;S.gold=1e7;S.bank={};for(const i in ITEMS)S.bank[i]=1000;Object.assign(S,o);S.gw=null;gwS();S.gw.awk={金:9,水:999,木:999};S.st.acts={...S.st.acts,alch:9999,ti:9999,herb:99999,fu:9999};S.st.swingW=99999;S.st.elKills=Object.fromEntries(ELS.map(e=>[e,500]));for(const k in SK)S.xp[k]=XPT[60];S.bsm={...S.bsm,hanshan:9999};recalc();gwOpen('root');render()},o);
 const go=async s=>{const e=p.locator(s).first();if(!await e.count()||!await e.isEnabled())return false;await e.click();await p.waitForTimeout(60);return true};
 const tidy=async n=>{for(const t of ['root','gu','ti']){if(!await p.locator(`.gwtb [data-gwt="${t}"]`).count()){ck(`${w} ${n} ${t} 没到境界，签不出现`,t==='ti'&&await p.evaluate(()=>S.bt<2));continue}await p.click(`.gwtb [data-gwt="${t}"]`);const r=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,/undefined|NaN|\[object/.test($('#view').innerHTML)]);ck(`${w} ${n} ${t} 不溢出、无坏字`,r[0]<=0&&!r[1],r);const q=await p.evaluate(()=>{const bad=[],row={};document.querySelectorAll('.gwcd').forEach(c=>{const y=Math.round(c.getBoundingClientRect().top);(row[y]=row[y]||[]).push(c)});
  for(const y in row){const L=row[y],sig=c=>[Math.round(c.getBoundingClientRect().height),...[...c.children].map(x=>Math.round(x.getBoundingClientRect().top))].join();if(new Set(L.map(sig)).size>1)bad.push(L.map(sig))}
  document.querySelectorAll('.gwfr,.gwsh,.gwif,.gwhd').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)bad.push(e.innerText)});return bad});ck(`${w} ${n} ${t} 同排逐层对齐、行内不挤出`,!q.length,q)}};
 ck(w+' 炼气期没有这一页',await p.evaluate(()=>{S.bt=0;return !navVis('gen')}));
 for(const bt of [1,2,3,4]){await put({bt,root:['火'],gu:['拳'],rootP:{},guP:{}});await tidy(['炼气','筑基','金丹','元婴','化神'][bt])}
 await put({bt:2,root:['火'],gu:['拳'],rootP:{},guP:{}});
 let g0=await p.evaluate(()=>S.gold);await go('[data-gw="puri:火"]');let r=await p.evaluate(()=>({n:S.rootP.火,l:S.bank.jiaozhu,j:S.bank.huo_jp,g:S.gold}));ck(w+' 提纯扣料',r.n===1&&r.l===980&&r.j===999&&g0-r.g===18000,r);
 await go('[data-gw="puri:火"]');await go('[data-gwx="r火"]');await go('[data-gw="mut:火"]');ck(w+' 灵根圆满',await p.evaluate(()=>S.gw.ry.火===1));
 await go('[data-gwx="r水"]');await go('[data-gw="yinling:水"]');ck(w+' 添系',await p.evaluate(()=>S.root.includes('水')));
 await p.evaluate(()=>{S.bank.shui_jp=0;force=dirty=true;render()});await go('[data-gw="jp:水"]');ck(w+' 缺精魄当场换',await p.evaluate(()=>S.bank.shui_jp===1));
 await p.click('.gwtb [data-gwt="gu"]');await go('[data-gw="cui:拳"]');await go('[data-gw="cui:拳"]');await go('[data-gwx="g拳"]');await go('[data-gw="gy:拳"]');r=await p.evaluate(()=>[S.guP.拳,S.gw.gy.拳]);ck(w+' 淬骨与根骨圆满',r[0]===2&&r[1]===1,r);
 await go('[data-gwx="g剑"]');await go('[data-gw="tongmai:剑"]');ck(w+' 添门',await p.evaluate(()=>S.gu.includes('剑')));
 await p.click('.gwtb [data-gwt="ti"]');await go('[data-gw="tz:danxin"]');ck(w+' 百艺体质',await p.evaluate(()=>S.body2==='danxin'));await go('[data-body2=""]');ck(w+' 停下体质',await p.evaluate(()=>!S.body2));
 await p.click('.gwtb [data-gwt="gu"]');await go('[data-gwx="g掌"]');await go('[data-gwyj="掌"]');await go('[data-gw="yijin:拳:掌"]');r=await p.evaluate(()=>[S.gu.join(''),S.guP.拳,$('#modal').hidden]);ck(w+' 换门',r[0]==='掌剑'&&r[1]===undefined&&r[2],r);
 await put({bt:4,root:['金','木','水','火','土'],gu:['拳','掌','腿','剑'],rootP:{金:3,木:3,水:3,火:3,土:3},guP:{拳:3,掌:3,腿:3,剑:3}});
 for(const e of '金水火')await go(`[data-gw="mut:${e}"]`);await go('[data-gw="hd"]');ck(w+' 混沌灵根',await p.evaluate(()=>S.hd));await p.evaluate(()=>{$('#modal').hidden=true});
 await p.click('.gwtb [data-gwt="gu"]');for(const m of '拳腿剑')await go(`[data-gw="gy:${m}"]`);await go('[data-gw="dt"]');ck(w+' 先天道体',await p.evaluate(()=>S.gw.dt===1));await p.evaluate(()=>{$('#modal').hidden=true});await tidy('全满');
 for(const [v,t] of [['cult','root'],['fa','root'],['ti','gu']]){await p.evaluate(v=>{S.view=v;force=dirty=true;render()},v);await p.locator('#view .gwj').first().click();r=await p.evaluate(()=>[S.view,GWT]);ck(`${w} ${v} 页跳转`,r[0]==='gen'&&r[1]===t,r)}
 await put({bt:2,root:['火'],gu:['拳'],rootP:{},guP:{}});await p.evaluate(()=>{S.bank={};force=dirty=true;render()});await go('[data-gwmap]');r=await p.evaluate(()=>[S.view,S.cmap]);ck(w+' 点来处去斩妖',r[0]==='combat'&&r[1]===1,r);
 ck(w+' 无脚本报错',!er.length,er)}
await b.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
