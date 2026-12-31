/* 平衡实验室：九路各自的单修大招，加「大招算系算门」（规格 65、新方案第八版，C 2026-12-29 点头）。游戏里还没有，写进游戏以后这个文件就可以拿掉。
   装在 rules.js 后面、sim.js 前面。LABV.d9[路][境界] 是每个大招的主数，0 就是这一组数里没有这一招，别的规矩也全都不起作用，和线上一模一样。
   R 是「主力招一秒的威力」：每路每境界一个定数，取本路主线那一式（炼气一式、筑基二式、金丹起三式）的威力 ÷ 出手秒数，不跟顺序里排了什么招走（总设计 2026-12-29 定）
   换妖兽清什么照线上的规矩（总设计 2026-12-30 定）：妖兽身上的层数每只都清；大招挂在自己身上的（几秒内、紧接着几招、攒着的势和掌、藤、飞剑）在普通妖兽之间留着，换目标、战败、首领出场才清。两只之间赶路的工夫也算在那几秒里 */
const LD9={金:'千刃连环',水:'凝冰成刃',木:'噬妖藤',火:'红莲业火',土:'磐石势',拳:'怒涛连拳',掌:'大手印',腿:'无影',剑:'悬剑阵'},labD9V=p=>LABV.d9[p][labB()],labD9On=(p,b)=>LABV.d9[p][b??labB()]>0;
const LRM={金:['gengjin','jinren','qianren'],水:['bingzhui','hanbing','bingpo'],木:['tengfu','chanling','wanmu'],火:['huoqiu','lieyan','fentianhuo'],土:['luoshi','feiyan','shanbeng'],拳:['bengquan','lieshan','pojun'],掌:['kaishan','cuiyue','fantian'],腿:['saotang','xuanfeng','tatian'],剑:['liuyun','jinghong','tianhe']};
/* 一路的主力招：{r 一秒的威力, t 出手几秒, c 放一次的消耗（招上写的那个数）} */
const labR=p=>{const x=SPLM[LRM[p][Math.min(2,labB())]],t=x.cd/ORD.d;return {r:x.dmg/t,t,c:x.k==='wu'?x.zy:x.cost,id:x.id}};
/* 一句话说清怎么打：{m} 是主数，{m%} 写成百分数，别的是 LABV.d9p 里的名字。游戏里的说明和页面上的悬停都用它，数跟着左边改。{w} 是主数乘主力招一秒的威力，和招上写的威力同一个单位 */
const LD9T={火:'把妖兽身上的灼烧全炸掉，每层炸出威力 {w}；叠满或只差 {火near} 层时炸两遍。炸完灼烧清零',
 水:'之后 {水t} 秒，每一招水法（基础战法、五行灭绝不算）按寒气层数加伤，每层 +{m%}。这段时间不冻眼前这只妖兽、寒气也不拖慢它，换下一只就照常',
 木:'种一根藤，活 {木t} 秒，每放一招木法多活 {木feed} 秒。每秒抽一下，妖兽中几层毒就抽几份，每份威力 {w}',
 土:'起势 {土t} 秒，护盾每挡下一击，下一招土法就加重 {m%}，盾越厚加得越多，五行灭绝不算。别路的招一出手，势就散了',
 金:'紧接着 {金n} 招里的金法，连击几率加 {m%}。夹了别的招也占一招的名额',
 拳:'{拳t} 秒内拳法快到 {m} 倍，战意消耗同比少；这段时间每打出一次崩解再续 {拳ext} 秒',
 掌:'紧接着 {掌n} 招先不打出去，掌法的伤害攒起来，乘 {m} 倍一次拍出，破甲照叠。没攒够就又放一次大手印，先把攒着的拍出去。夹了别路的招，那一下就白放了',
 腿:'{腿t} 秒内，妖兽身上每层失衡多 {m%} 的机会打空，这样闪开的反踢 {腿kick} 脚<腿st|。它自己这一下不叠失衡，失衡要靠别的腿法招打出来>',
 剑:'妖兽身上几层剑痕就悬几把飞剑。之后每出一次剑意斩，飞剑齐射一轮，每把威力 {w}，射 {剑n} 轮散'};
/* <名字|一句话>：LABV.d9p 里这个数是 0 才写这一句 */const labD9T=p=>LD9T[p].replace(/<(.+?)\|(.+?)>/g,(_,k,s)=>LABV.d9p[k]?'':s).replace(/\{(m%?|w|.[a-z]+)\}/g,(_,k)=>k==='w'?+(labD9V(p)*labR(p).r).toFixed(1):k==='m'?+labD9V(p).toFixed(3):k==='m%'?+(labD9V(p)*100).toFixed(1)+'%':LABV.d9p[k]);
/* 消耗：主力招一秒实际付的 × LABV.d9c[路][境界] × 出手秒数。灵力不是照招上的数一比一收（MPB 那条 0.3 次方的线），倒着算回去，真付的才正好是几倍 */
for(const p in LD9){const wu=labDao.has(p),x={id:'d9_'+p,n:LD9[p],k:wu?'wu':'fa',el:wu?'':p,d9:p,kw:{},src:'start'},G=(k,f)=>Object.defineProperty(x,k,{get:f,enumerable:true,configurable:true});if(wu)x.men=p;if(p==='剑')x.wq=1;
 G('cd',()=>LABV.d9p.cd*ORD.d);G('dmg',()=>labD9On(p)?Math.max(.01,(p==='火'?labD9V(p):LABV.d9b[p][labB()])*labR(p).r):0);G('d',()=>labD9T(p));
 const F=()=>LABV.d9c[p][labB()]*LABV.d9p.cd/labR(p).t;if(wu)G('zy',()=>labR(p).c*F());else G('cost',()=>labR(p).c*Math.pow(F(),1/.3));SPL.push(x);SPLM[x.id]=x}
/* ---------- 打起来 ---------- */
/* 挂在自己身上的：shui teng tu quan tui 到几秒为止，tk 藤攒的秒数，tuN 攒的势，jin 还剩几招，zhang {left,acc}，jian {n 几把,left 几轮} */
const labD9C=()=>{if(C.d9w!==C.wm||!C.d9){C.d9w=C.wm;C.d9={}}return C.d9},labD9A=k=>!!C.d9&&C.d9w===C.wm&&(C.d9[k]||0)>(C.ft||0);
/* 换了一只：普通妖兽接着算（每只妖兽的 C.ft 从 0 数起，时间照剩下的续上），首领或换了目标就清 */
{const o=combat;combat=dt=>{C.d9g=C.mon?0:(C.d9g||0)+dt;const w=C.wm,t0=(C.ft||0)+C.d9g,f=C.fresh;o(dt);if(C.wm===w||!C.mon)return;const z=C.d9&&C.d9w===w&&w&&!f&&!C.mon.boss?C.d9:{};for(const k of ['shui','teng','tu','quan','tui'])if(z[k])z[k]=Math.max(0,z[k]-t0);C.d9=z;C.d9w=C.wm}}
let LD9X=1,LD9H=0,LD9K=0;
const labWuD=(n,p)=>n*(1+L('ti')*.03)*labL9(labLv(p,true),p)*rmP(false,p)*wuP()*guMen(p)*(1+(B.wuElDmg||0)+(B['men_'+p]||0)),labD9Fx=(p,v)=>{LABDZ.d9+=v/(C.mon?C.mon.hp:1);labFx(LD9[p],'d9_'+p,v)};
/* 每一下打出去之前 */
{const o=hitMon;hitMon=(d,src,kw)=>{if(LD9H){/* 大手印：先不打，掌法那一下攒着，破甲照叠一层 */const z=labD9C().zhang;if(z&&HITMEN==='掌'&&src==='ti'){z.acc+=d;if(!HITBS&&HITCAT==='武技'&&!z.stk){z.stk=1;wuStack('掌',C.mon,1,0)}}return 0}
 if(src==='fa'&&HITSP&&HITSP.k==='fa'&&!HITSP.aux&&!HITSP.dz&&!(HITBS&&LABV.d9bs)/* 五行灭绝、基础战法不吃凝冰成刃和磐石势，也不把势用掉 */){if(HITSP.el==='水'&&labD9A('shui'))d*=1+labD9V('水')*(C.chill||0);if(HITSP.el==='土'&&!HITSP.d9&&labD9A('tu')&&C.d9.tuN>0){d*=1+C.d9.tuN;C.d9.tuUse=1}}
 return o(d,src,kw)}}
{const o=spCast;spCast=(sid,sp,wu,cost,m)=>{const q=sp.d9,p=labPath(sp),P=LABV.d9p,z=labD9C(),h0=C.mhp;let jin=0,hold=0;
 if(!q){/* 磐石势只留给紧接着的土法 */if(P.土tight&&(wu||sp.el!=='土')&&(z.tuN>0||labD9A('tu')))z.tuN=z.tu=0;
  if(z.jin>0){z.jin--;if(!wu&&sp.el==='金'&&!sp.aux)jin=1}if(!wu&&sp.el==='木'&&!sp.aux&&labD9A('teng'))z.teng+=P.木feed;
  if(z.zhang&&z.zhang.left>0){hold=1;z.zhang.stk=0}}
 else LD9X=q==='火'?Math.max(1e-6/* 身上没有灼烧时不炸，只照火法点上几层 */,(C.burn||0)*((C.burn||0)>=stCap('火')-P.火near?2:1)):1;
 const LD9N=C.burn||0;LABV.jin=jin?labD9V('金'):0;LD9H=hold;try{o(sid,sp,wu,cost,m)}finally{LABV.jin=0;LD9H=0;LD9X=1}
 const pai=()=>{const a=z.zhang.acc*labD9V('掌');z.zhang=null;if(a>0&&C.mon===m&&C.mhp>0){HITMEN='掌';HITCAT='大手印';const r=hitMon(a,'ti',{});HITMEN='';HITCAT='';labD9Fx('掌',r)}};if(hold){if(!--z.zhang.left)pai();return}
 if(z.tuUse)z.tuN=z.tuUse=0;if(!q)return;LABDZ.n9++;LABDZ.d9+=Math.max(0,Math.min(h0,h0-C.mhp))/m.hp;/* 这一下打死了妖兽也照样挂上，留给下一只 */const t=C.ft||0,dead=C.mon!==m||C.mhp<=0;
 ({火(){if(!dead&&LD9N&&C.mhp<h0)C.burn=0},水(){z.shui=t+P.水t;z.shuiW=C.wm;C.ccImm=Math.max(C.ccImm||0,P.水t)},木(){z.teng=Math.max(z.teng||0,t+P.木t);z.tk=z.tk||0},土(){/* 再放一次只续时间，攒着的势不清 */z.tu=t+P.土t},金(){z.jin=P.金n},拳(){z.quan=t+P.拳t},掌(){/* 还没攒够又放一次：先把攒着的拍出去，不白丢 */const a=dead&&z.zhang?z.zhang.acc:0;if(z.zhang&&!dead)pai();z.zhang={left:P.掌n,acc:a}},腿(){z.tui=t+P.腿t},剑(){z.jian={n:wsOf('剑'),left:P.剑n}}})[q]()}}
/* 水：开着时寒气不拖慢妖兽，也不冻它；这两条只管放出时那一只，换下一只照常（战斗数值设计 2026-12-30 定） */if(!labNo('妖兽出手快慢')){const o=monRate;monRate=m=>{if(!labD9A('shui')||C.d9.shuiW!==C.wm)return o(m);const c=C.chill;C.chill=0;try{return o(m)}finally{C.chill=c}}}
/* 木：每秒抽一下 */{const o=combat;combat=dt=>{o(dt);if(!C.mon||C.mhp<=0||!labD9A('teng'))return;const z=C.d9;z.tk+=dt;if(z.tk<1)return;z.tk-=1;const n=C.poison||0;if(!n)return;HITCAT='噬妖藤';const r=hitMon(labFaD(labD9V('木')*labR('木').r*n,labLv('木',false),'木'),'fa',{});HITCAT='';labD9Fx('木',r)}}
/* 土：盾每挡一下攒一分 */if(!labNo('护盾挡下多少')){const o=shTake;shTake=d=>{const s=C.sh||0,a=o(d);if(a>0&&s>0&&labD9A('tu'))C.d9.tuN=(C.d9.tuN||0)+labD9V('土')*(1+LABV.d9p.土thick*s/maxHp());return a}}
/* 拳：快几倍、战意同比少，崩解续秒 */const labQ=x=>x.men==='拳'&&!x.d9&&labD9A('quan')?1/Math.max(.1,labD9V('拳')):1;
if(!labNo('出手用时')){const o=spT;spT=i=>o(i)*labQ(SPLM[i])}if(!labNo('战意消耗')){const o=zyPay;zyPay=x=>o(x)*labQ(x)}
{const o=wuStack;wuStack=(men,m,d,crit)=>{const b=C.bjN||0;o(men,m,d,crit);if((C.bjN||0)>b&&labD9A('quan'))C.d9.quan+=LABV.d9p.拳ext}}
/* 腿：妖兽真出手时另掷一次，失衡几层多几分打空；这样闪开的多踢几脚。界面上看几率时不掷 */let LD9M=0;if(!labNo('妖兽准头')){const o=monCh,h=monHit;monHit=(...a)=>{LD9M=1;try{return h(...a)}finally{LD9M=0}};monCh=m=>{const c=o(m);if(!LD9M)return c;LD9K=labD9A('tui')&&Math.random()<labD9V('腿')*wsOf('腿')?1:0;return LD9K?0:c}}
/* 腿法招牌（C 2026-12-29 22:35「ok」）：LABV.tkn>0 时，腿法招式打中妖兽后 tkn 秒内闪开才反踢，打在护盾上也算打中，基础战法和反踢自己不算；无影那一掷闪开的不受限制。
   C.wm 每只妖兽换新的，拿它认人，上一只身上记的时间不会带到下一只 */
{const o=LABHIT;LABHIT=(sp,wu)=>{if(wu&&sp.men==='腿'&&!LD9H){C.tuiW=C.wm;C.tuiT=C.ft||0}o(sp,wu)}}
{const o=LABKICK;LABKICK=m=>{const k=LD9K;LD9K=0;if(!k&&LABV.tkn>0&&!(C.tuiW&&C.tuiW===C.wm&&(C.ft||0)-C.tuiT<=LABV.tkn))return;for(let i=0,n=k?LABV.d9p.腿kick:1;i<n;i++)o(m)}}
/* 无影自己那一下不叠失衡（C 同一句点头）：LABV.d9p.腿st=0。四门破绽照记 */
{const o=wuStack;wuStack=(men,m,d,crit)=>{if(men==='腿'&&LABMV&&LABMV.d9&&!LABV.d9p.腿st){(C.wm=C.wm||{}).腿=C.ft||0;return}o(men,m,d,crit)}}
/* 剑：每次剑意斩齐射一轮 */{const o=jyCheck;jyCheck=()=>{const j=S.st.jyz||0,m=C.mon;o();const z=C.d9&&C.d9w===C.wm&&C.d9.jian;if(!((S.st.jyz||0)>j)||!z||!(z.left>0)||C.mon!==m||C.mhp<=0)return;z.left--;if(!z.n)return;HITCAT='悬剑阵';const r=hitMon(labWuD(labD9V('剑')*labR('剑').r*z.n,'剑'),'ti',{});HITCAT='';labD9Fx('剑',r)}}
/* 亲手打那一行小字：这个大招现在开着没有、还剩多少 */
const labD9S=p=>{const z=C.d9&&C.d9w===C.wm&&C.mon?C.d9:{},T=k=>Math.max(0,(z[k]||0)-(C.ft||0)),s=k=>T(k).toFixed(1)+' 秒',q=v=>'+'+(v*100).toFixed(0)+'%',n=C.burn||0;return {p,...{
 火:()=>n?{on:n>=stCap('火')-LABV.d9p.火near,t:`灼烧 ${n} 层${n>=stCap('火')-LABV.d9p.火near?'，炸两遍':''}`}:null,水:()=>T('shui')?{on:1,t:`${s('shui')} · 寒气 ${C.chill||0} 层 ${q(labD9V('水')*(C.chill||0))}`}:null,木:()=>T('teng')?{on:1,t:`藤 ${s('teng')} · 毒 ${C.poison||0} 层`}:null,
 土:()=>T('tu')?{on:1,t:`${s('tu')} · 下一招 ${q(z.tuN||0)}`}:null,金:()=>z.jin>0?{on:1,t:`还管 ${z.jin} 招`}:null,拳:()=>T('quan')?{on:1,t:`快拳 ${s('quan')}`}:null,掌:()=>z.zhang?{on:1,t:`再攒 ${z.zhang.left} 招`}:null,
 腿:()=>T('tui')?{on:1,t:`${s('tui')} · 多闪 ${q(labD9V('腿')*wsOf('腿'))}`}:null,剑:()=>z.jian&&z.jian.left>0?{on:1,t:`${z.jian.n} 把 · 还射 ${z.jian.left} 轮`}:null}[p]()||{on:0,t:''}}};
/* ---------- 大招算系算门（LABV.dza，C 2026-12-29：「大招也算系。五行灭绝算全系」「万武算四门」） ----------
   排了五行灭绝就当五系都排了，排了万武归宗就当四门都排了；这两招自己「多一系、多一门多乘一次」数的还是别的招，不算这一条 */
{const o=lianOf;lianOf=()=>{const r=o();if(!LABV.dza||r.dza)return r;r.dza=1;const q=new Set(r.o.filter(x=>x.on).map(x=>x.id));if(q.has('dz_wx'))r.f=[...FA5];if(q.has('dz_ww'))r.w=[...MENS];return r}}
/* 五行灭绝出手时当成上一招所生的那一系，后面接哪一系都接得上；万武归宗出手时四门破绽全开，这样开出来的只留 LABV.dzt 秒（0 是只管它自己这一下），真打中的那几门照旧记着 */
{const o=spCast;spCast=(sid,sp,wu,cost,m)=>{if(!LABV.dza||!sp.dz)return o(sid,sp,wu,cost,m);if(sp.dz==='ww'){C.wm=C.wm||{};const w0=(C.ft||0)-Math.max(0,pozT()-Math.max(.001,LABV.dzt));MENS.forEach(x=>{if(!(C.wm[x]>w0))C.wm[x]=w0});return o(sid,sp,wu,cost,m)}
 const l=C.ln||{},r=l.r&&l.r.length?l.r[l.r.length-1].el:'';sp.el=SHENG[l.el]||SHENG[r]||'木';try{return o(sid,sp,wu,cost,m)}finally{sp.el='';if(C.ln)C.ln.el='全'}}}
/* ---------- 图标和出手画面：图标每招单独画，画面先借本路已有的一招 ---------- */
{const g=(x,y,r,s,h)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${h}</g>`,L=(d,c,w=1.6,o=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`,
 pet=(c)=>`<path d="M0 0Q-5.500 -8 0 -16Q5.500 -8 0 0z" fill="${c}"/>`,sw=(a,b)=>`<path d="M0 -9L1.900 -6V4H-1.900V-6z" fill="${b}"/><path d="M0 -9V4H1.900V-6z" fill="${a}"/><path d="M-3.600 4H3.600V5.600H-3.600z" fill="#c9973a"/><path d="M-.8 5.600H.8V9H-.8z" fill="#6a4426"/>`,
 fs=(a,b,d)=>`<rect x="-6" y="-5.500" width="12" height="11" rx="3.200" fill="${a}"/><path d="M-3 -5.500V-1M0 -5.500V-1M3 -5.500V-1" stroke="${d}" stroke-width="1"/><path d="M-5.500 1H2.500" stroke="${b}" stroke-width="2.200" stroke-linecap="round"/>`,
 boot=(a,b)=>`<path d="M-4 -10H2V1Q8 2 9 6V8H-4z" fill="${a}"/><path d="M-4 8H9V10H-4z" fill="${b}"/>`;
Object.assign(MVI,{
 d9_火:(a,b,w)=>[-74,74].map(r=>g(16,26,r,.92,pet('#a81e1a'))).join('')+[-42,42].map(r=>g(16,27,r,1.05,pet('#d8322a'))).join('')+g(16,28,0,1.15,pet(a))+`<path d="M16.500 2Q22 9 20.500 13.500A4.600 4.600 0 0 1 11.500 13.500Q11 10 13.500 8 14 10 15 10 17 7 16.500 2z" fill="${b}"/><path d="M16.300 9Q18.600 12 18 14.500A2.100 2.100 0 0 1 14 14.500Q14 12 16.300 9z" fill="${w}"/>`,
 d9_水:(a,b,w)=>`<path d="M28 3L25 14 11 27 6 26 5 21 18 7z" fill="${a}"/><path d="M28 3L18 7 5 21 6 26z" fill="${b}"/><path d="M28 3L6 26" stroke="${w}" stroke-width="1.200"/>`+L('M3 29L9 23',w,2.400)+[[8,8],[26,23],[20,28]].map(([x,y],i)=>g(x,y,0,i?.55:.8,[0,60,120].map(r=>`<path d="M0 -5V5" stroke="${w}" stroke-width="1.700" transform="rotate(${r})"/>`).join(''))).join(''),
 d9_木:(a,b,w,d)=>L('M5 30Q3 19 12 18T18 12',a,3.600)+`<path d="M13 10Q14 2 23 3 30 4 30 9L20 11 29 14Q28 21 20 20 13 18 13 10z" fill="${a}"/><path d="M20 11L30 9 28.500 11.500 29 14z" fill="${d}"/><path d="M23 10.400L24.300 13.400 25.500 9.800zM26 9.900L27.200 12.500 28.300 9.400z" fill="${w}"/>`+L('M20 6Q24 4.500 27 6',b,1.400)+L('M9 18L6 14M6 24L2 22M12 18L13 23',b,1.800),
 d9_土:(a,b,w,d)=>`<path d="M6 29Q4 23 10 22H23Q28 23 26 29z" fill="${a}"/><path d="M9 21Q8 15 14 15H20Q25 16 23 21z" fill="${b}"/><path d="M12 14Q11 9 16 9T20 14z" fill="${a}"/><path d="M12 24h7M13 17.500h5" stroke="${d}" stroke-width="1.100"/>`+L('M3 17A13.500 13.500 0 0 1 29 17',w,2.200)+L('M7 9L4.500 6M16 4V1M25 9L27.500 6',b,1.700),
 d9_金:(a,b,w)=>[[10,20],[22,20],[16,11]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${i===2?b:a}" stroke-width="2.600"/>`).join('')+[[4,27,-135],[28,27,135],[16,2.500,0]].map(([x,y,r])=>g(x,y,r,1,`<path d="M0 -3L2.800 4H-2.800z" fill="${w}"/>`)).join(''),
 d9_拳:(a,b,w,d)=>L('M1 27Q6 20 11 26T21 26 31 25',b,2.400)+L('M3 31Q9 26 14 30T27 30',a,1.800)+`<g opacity=".4">${g(7,10,-8,.8,fs(a,b,d))}</g><g opacity=".7">${g(13,12,-8,.95,fs(a,b,d))}</g>`+g(21,14,-8,1.150,fs(b,w,d)),
 d9_掌:(a,b,w,d)=>`<rect x="3" y="3" width="26" height="26" rx="2" fill="none" stroke="${a}" stroke-width="2.400"/><path d="M3 9H7M25 9H29M3 23H7M25 23H29" stroke="${b}" stroke-width="1.600"/>`+g(16,17,0,1,`<path d="M-5.800 0V-6M-2 -1V-9.500M2 -1V-9.500M5.800 0V-6M-6 5L-9 .5" stroke="${b}" stroke-width="3.200" stroke-linecap="round"/><path d="M-7.400 -1H7.400V4Q6.500 9.500 0 9.500T-7.400 4z" fill="${b}"/><circle cy="3.500" r="2.600" fill="none" stroke="${d}" stroke-width="1.300"/>`),
 d9_腿:(a,b,w)=>`<g opacity=".28">${g(8,18,0,1,boot(a,a))}</g><g opacity=".55">${g(14,16,0,1.050,boot(a,a))}</g>`+g(20,14,0,1.150,boot(b,w))+L('M2 7H9M1 12H6M3 29H12',w,1.500,.8),
 d9_剑:(a,b,w)=>`<ellipse cx="16" cy="26" rx="13" ry="4" fill="none" stroke="${a}" stroke-width="1.700" stroke-dasharray="6 2.500"/>`+[[5.500,15,.78],[26.500,15,.78],[10.600,12.500,.95],[21.400,12.500,.95],[16,12,1.200]].map(([x,y,s])=>g(x,y,180,s,sw(a,w))).join('')});
Object.entries({火:'sanmei',水:'hanbing',木:'chanling',土:'zhenyue',金:'qianren',拳:'pojun',掌:'fantian',腿:'lianhuan',剑:'wanjian'}).forEach(([p,i])=>MVA['d9_'+p]=MVA[i])}
