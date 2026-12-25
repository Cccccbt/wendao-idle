/* 五项数值（动作时间、双倍、收获量、经验、熟练度）各有图标，十门生活系统的页头都摆出来，数字和实际生效的一致 */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});let bad=0;const errs=[];p.on('pageerror',e=>errs.push(e.message));
const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x))};
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=3;for(const k in SK)S.xp[k]=XPT[45];S.tools.herb=2;S.pool.herb=poolMax('herb')*.6;recalc();
const o={ic:new Set(Object.values(BFI)).size,pg:{}};for(const k of ['herb','wood','mine','farm','alch','forge','fu','zhen','kui','yushou','ti']){S.view=k;force=true;render(true);
 const e=document.querySelector('.bfrow');o.pg[k]={n:e?[...e.querySelectorAll('small')].map(x=>x.textContent).join():'',ov:document.documentElement.scrollWidth-innerWidth,v:e?[...e.querySelectorAll('b')].map(x=>x.textContent):[]}}
S.view='herb';force=true;render(true);o.card=[...document.querySelectorAll('.card .meta')][0].querySelectorAll('.bfi').length;const a=ACT.herb[0];o.real=pct(1-dur(a)/(a.t*(1-mSpd(mlv(a.id)))));o.dbl=pct(B.dbl_herb);o.tip=['yld:farm','spd:herb','dbl:herb'].map(k=>TIPS.st(k)).join('');o.bfm=TIPS.bfm('herb');o.bft=TIPS.bft('herb');return o});
ok('五个图标各不相同',r.ic===5,r.ic);
for(const k in r.pg){const q=r.pg[k],w=k==='ti'?'动作时间,经验,熟练度':k==='farm'?'动作时间,双倍,收获量,经验':'动作时间,双倍,收获量,经验,熟练度';ok(k+' 页头徽章齐全，手机不撑宽',q.n===w&&q.ov<=0,q)}
ok('动作时间徽章等于实际缩短',r.pg.herb.v[0]==='-'+r.real,[r.pg.herb.v,r.real]);ok('双倍徽章等于实际双倍',r.pg.herb.v[1]===r.dbl,[r.pg.herb.v,r.dbl]);ok('动作卡带图标',r.card>=3,r.card);ok('动作时间悬停和徽章同一个数',r.bft.includes(r.pg.herb.v[0]),r.bft);ok('悬停能打开',r.tip.length>50&&!/undefined|NaN/.test(r.tip+r.bfm+r.bft)&&/工具/.test(r.bft)&&/收获量/.test(r.tip)&&/熟练度/.test(r.bfm),r);ok('无报错',!errs.length,errs);
await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
