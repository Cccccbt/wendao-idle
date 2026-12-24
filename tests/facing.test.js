// 脸的朝向由动作定，头盔发冠跟着动作换画法（C：「要根据动作来」「应该是装备适配动作」）：正脸两只眼配正面冠，侧脸一只眼配侧面冠
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,1500))};
const p=await(await b.newContext({viewport:{width:1600,height:1000}})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{NOSAVE=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;$('#modal').hidden=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[50];for(const k in ITEMS)S.bank[k]=9999;S.gold=1e7;recalc();S.hp=maxHp();
 window.wearHead=k=>{S.gear=k?[{u:1,b:k,q:1,af:[]}]:[];S.eq=k?{head:1}:{};recalc()};window.HEADS=Object.keys(GEAR).filter(k=>GEAR[k].slot==='head')});
/* 逐顶逐朝向：眼睛数目、用的是哪一面的画法、位置（头心为原点） */
const hd=await p.evaluate(()=>{const o=[];for(const k of [null,...HEADS]){if(k&&!HEADSIDE[k])o.push(k+' 没画侧面');wearHead(k);const art={};
 for(const f of ['front','side','shut']){const d=document.createElement('div');d.innerHTML=`<svg viewBox="-60 -60 120 120" width="600" height="600">${headSvg(look(),0,0,f)}</svg>`;document.body.appendChild(d);
  if(/undefined|NaN/.test(d.innerHTML))o.push([k,f,'坏图']);
  const eyes=[...d.querySelectorAll('circle[r="1.4"][fill="#222"]')].filter(e=>!e.closest('.wr-head')),want={front:2,side:1,shut:0}[f];if(eyes.length!==want)o.push([k,f,'眼睛',eyes.length]);
  /* 不画鼻子：脸上的皮肤色不许超出头的圆 */if([...d.querySelectorAll('[fill="#f1c9a5"]')].length!==1)o.push([k,f,'脸上多了东西']);
  if(k){const h=d.querySelector('.wr-head');art[f]=h.innerHTML;const m=d.querySelector('svg').getScreenCTM(),X=v=>(v-m.e)/m.a,Y=v=>(v-m.f)/m.d,r=h.getBoundingClientRect(),B=Y(r.bottom),L=X(r.left),R=X(r.right),T=Y(r.top);
   if(/stroke="#000/.test(f==='side'?h.innerHTML:''))o.push([k,'侧面描了黑边']);
   if(f==='side'){if(HEADWORN[k]?(B<2||B>9||L>-11||R<11):(B<-7||B>-2.5||R-L<16))o.push([k,f,'位置',L,R,T,B]);if(T<-29)o.push([k,'太高',T])}
   /* 冠和盔不许盖住眼睛 */
   for(const e of eyes){const q=e.getBoundingClientRect(),el=document.elementsFromPoint(q.left+q.width/2,q.top+q.height/2);if(el.length&&el.some(x=>x.closest&&x.closest('.wr-head')))o.push([k,f,'盖住眼睛'])}}
  d.remove()}
 if(k&&(art.side===art.front||art.front!==art.shut))o.push([k,'正侧画法不对'])}return o});
ck('每顶头盔发冠正侧两面都有画法，眼睛数对，不遮眼',!hd.length,hd);
/* 逐个动作：每个系统的每个动作都开一遍，查场景里的脸 */
const sc=await p.evaluate(()=>{const SIDE=['herb','wood','mine','forge','combat'],FRONT=['cult','shen','fa','zhen'],o=[],n={};wearHead('xuantieguan');
 const look1=(tag,want)=>{force=true;render(true);stKey='';stageSync();const h=[...document.querySelectorAll('#stage [class^="hd-"]')];n[tag]=h.map(x=>x.getAttribute('class')).join();if(!h.length)o.push([tag,'没有人']);for(const x of h){const f=x.getAttribute('class').slice(3);if(!want.includes(f))o.push([tag,f]);const w=x.querySelector('.wr-head');if(!w||(f==='side')!==(w.innerHTML===HEADSIDE.xuantieguan.replace(/"\/>/g,'"></path>')||w.innerHTML.includes('15 -2.6')||false))o.push([tag,f,'头盔没跟着转'])}};
 for(const sk of ['herb','wood','mine','forge','cult','shen','fa','zhen','ti','yushou'])for(const a of ACT[sk]||[]){S.view=sk;S.act={sk,id:a.id};S.prog=0;
  const pool=sk==='ti'&&['bath','pool'].includes((TIK[a.id]||TIK.t1)[0]);if(pool)continue;/* 泡在水里不戴冠，单画 */
  look1(sk+' '+a.id,SIDE.includes(sk)?['side']:FRONT.includes(sk)?['shut']:sk==='ti'?{post:['side'],pill:['shut']}[(TIK[a.id]||TIK.t1)[0]]||['front']:[S.beasts.length?'side':'front'])}
 const y=ACT.yushou[0].id;S.beasts=[];addBeast('huoling');if(!S.beasts.length)o.push('没放上灵兽');S.view='yushou';S.act={sk:'yushou',id:y};look1('御兽 有灵兽',['side']);S.beasts=[];S.act=null;
 return{o,n:Object.keys(n).length}}).catch(e=>({o:[e.message],n:0}));
ck(`${sc.n} 个动作的脸朝向都对，头盔跟着转`,!sc.o.length,sc);
/* 斩妖、待机、出征、秘境口、洞府、宗门 */
const sp=await p.evaluate(()=>{const o=[],see=(tag,want)=>{force=true;render(true);stKey='';stageSync();const h=[...document.querySelectorAll('#stage [class^="hd-"]')].map(x=>x.getAttribute('class').slice(3));if(!h.length||h.some(f=>f!==want))o.push([tag,h])};
 S.act=null;S.view='combat';see('斩妖待机','front');S.view='dg';see('秘境口','front');S.view='dong';see('洞府','shut');S.view='ti';see('炼体待机','front');S.view='herb';see('采药待机','side');
 S.view='combat';fight('huoling');see('斩妖','side');S.act=null;
if(!/hd-front/.test(whoPic('0 0 1 1','x')))o.push('角色面板');
 if(!/hd-front/.test(tribScene({})))o.push('渡劫');
 const src=stageSync.toString();if(!/id="mar"[\s\S]*?'side'/.test(src))o.push('宗门出征');if(!/id="whero"[^`]*?hero\('arm'\)/.test(src))o.push('宗门战');return o});
ck('斩妖、待机、洞府、渡劫、残影、角色面板的脸朝向都对',!sp.length,sp);
ck('残影和本人同一朝向',/const heroG=\(\)=>hero\(false,false,true,'','side'\)/.test(require('fs').readFileSync(path.join(__dirname,'../js/moves.js'),'utf8')));
/* 侧身只画靠外的一条手臂，肩在身子里，不从胸口外面长出来（C：「这只手奇怪」） */
const ar=await p.evaluate(()=>{const o=[];S.gear=[];S.eq={};for(const [n,h] of [['拿兵器',hero('arm',false,true)+weaponArm(look())],['拿工具',hero('tool',false,true)+toolArm(look())],['空手',hero(false,false,true,'','side')]]){const m=[...h.matchAll(/<g transform="translate\((-?[\d.]+) -41\) rotate/g)];if(m.length!==1)o.push([n,'手臂数',m.length]);else if(Math.abs(+m[0][1])>3)o.push([n,'肩在身子外',m[0][1]])}return o});
ck('侧身只有一条手臂，肩在身子正中',!ar.length,ar);
/* 所有装备都跟着朝向换（C：「不只是头盔 所有装备都要」）：逐件穿上，侧身的画法和正面不同、和没穿不同、互不相同、没坏图、没黑边 */
const al=await p.evaluate(()=>{const o=[];let n=0;S.gear=[];S.eq={};const F=(h,f)=>hero(h,false,true,'',f),b0=F('arm','side')+weaponArm(look());
 const part=(h,sl)=>{const d=document.createElement('div');d.innerHTML='<svg>'+h+'</svg>';return [...d.querySelectorAll({head:'.wr-head',armor:'.wr-armor,.wr-skirt',back:'.wr-back',feet:'.wr-feet',neck:'.wr-neck',off:'.wr-off'}[sl])].map(e=>(e.closest('g[clip-path]')?e.closest('g[clip-path]').parentNode.getAttribute('transform'):'')+e.getAttribute('transform')+e.innerHTML).join()};
 for(const sl of SLOTS){const seen={};for(const k of Object.keys(GEAR).filter(k=>GEAR[k].slot===sl)){n++;S.gear=[{u:1,b:k,q:1,af:[]}];S.eq={[sl]:1};const s=F('arm','side')+weaponArm(look()),f=F('arm','front');
  if(/undefined|NaN/.test(s))o.push(k+' 坏图');if(!/class="bd-side"/.test(s))o.push(k+' 没侧身');if(s===b0)o.push(k+' 侧身看不出穿了');if(sl!=='ring'){if(seen[s])o.push(k+' 和 '+seen[s]+' 侧身一样');seen[s]=k}
  if(['head','armor','back','feet','neck','off'].includes(sl)){const a=part(s,sl),c=part(f,sl);if(!a||a===c)o.push(k+' 侧身还是正面的画法')}
  if(sl==='armor'&&!/class="wr-skirt"><path d="[^"]*0H13/.test(s))o.push(k+' 侧身长袍没到脚')}}
 return{o,n}});
ck(`${al.n} 件装备侧身时都换成侧面`,!al.o.length,al);
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
