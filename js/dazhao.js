/* ===================== 大招（规格 65，新方案第八版） =====================
   十一个：九路各一个单修大招（d9_金……），外加五行灭绝（dz_wx）、万武归宗（dz_ww）。数都在 bal.js 的 BAL.d9、BAL.dz。
   和别的招一样排进出招顺序、占招位、能合并、花灵力或战意；出手用时一律 1 秒。
   · 五行灭绝：看上一次放完以后接上过几系（出过手就算），每多一系再乘一次；放完重新数。排了它就当五系都排了，出手时顺着上一招相生接一环，后面接哪一系都接得上。
   · 万武归宗：看打中过几门，同样每多一门再乘一次。排了它就当四门都排了，自己那一下吃满四门的破绽。
   · 单修大招给自己挂一个状态。普通妖兽一只接一只打时接着算（赶路也算时间），换目标、战败、首领出场就清。 */
/* 说明里那半句「五行灭绝不算」：有这一招的境界才写 */const d9Wx=()=>balV(BAL.dz.wx.v)>0?'、五行灭绝':'';
const D9N={金:'千刃连环',水:'凝冰成刃',木:'噬妖藤',火:'红莲业火',土:'磐石势',拳:'怒涛连拳',掌:'大手印',腿:'无影',剑:'悬剑阵'};
/* 一句话说清怎么打：{m} 主数，{m%} 写成百分数，{w} 主数乘主力招一秒的威力（和招上写的威力同一个单位），别的是 BAL.d9 那一行里的名字 */
const D9T={火:'把妖兽身上的灼烧全炸掉，每层炸出威力 {w}；叠满或只差 {near} 层时炸两遍。炸完灼烧清零',
 水:'之后 {t} 秒，每一招水法（基础战法{wx}不算）按寒气层数加伤，每层 +{m%}。这段时间不冻眼前这只妖兽、寒气也不拖慢它，换下一只就照常',
 木:'种一根藤，活 {t} 秒，每放一招木法多活 {feed} 秒。每秒抽一下，妖兽中几层毒就抽几份，每份威力 {w}',
 土:'起势 {t} 秒，护盾每挡下一击，下一招土法{wt}就加重 {m%}，盾越厚加得越多。别路的招一出手，势就散了',
 金:'紧接着 {n} 招里的金法，连击几率加 {m%}。夹了别的招也占一招的名额',
 拳:'{t} 秒内拳法快到 {m} 倍，战意消耗同比少；这段时间每打出一次崩解再续 {ext} 秒',
 掌:'紧接着 {n} 招先不打出去，掌法的伤害攒起来，乘 {m} 倍一次拍出，破甲照叠。没攒够就又放一次大手印，先把攒着的拍出去。夹了别路的招，那一下就白放了',
 腿:'{t} 秒内，妖兽身上每层失衡多 {m%} 的机会打空，这样闪开的反踢 {kick} 脚。它自己这一下不叠失衡，失衡要靠别的腿法招打出来',
 剑:'妖兽身上几层剑痕就悬几把飞剑。之后每出一次剑意斩，飞剑齐射一轮，每把威力 {w}，射 {n} 轮散'};
/* 本路主力招：看境界定死（炼气一式、筑基二式、金丹起三式），d9R 是它一秒的威力 */
const d9M=p=>SPLM[BAL.d9[p].main[Math.min(2,balB())]],d9R=p=>{const x=d9M(p);return x.dmg*ORD.d/x.cd},d9V=p=>balV(BAL.d9[p].v),
 d9Txt=p=>D9T[p].replace(/\{(m%?|[a-z]+)\}/g,(_,k)=>k==='w'?+(d9V(p)*d9R(p)).toFixed(1):k==='m'?+d9V(p).toFixed(2):k==='wx'?d9Wx():k==='wt'?(d9Wx()?'（五行灭绝不算）':''):k==='m%'?+(d9V(p)*100).toFixed(1)+'%':BAL.d9[p][k]);
const DZD=Object.fromEntries([['wx','接上过一种五行','五种','排了它就当五系都排了，前后接哪一系都接得上',4],['ww','打中过一门武道','四门','排了它就当四门都排了，自己这一下吃满四门的破绽',3]].map(([q,a,b,c,n])=>[q,()=>`放完重新数：${a}是招上写的威力，再多一${q==='wx'?'种':'门'}就乘 ${BAL.dz[q].m}，${b}齐了是 ${BAL.dz[q].m**n} 倍；一${q==='wx'?'种':'门'}都没有就打不出伤害。${c}`]));
{const G=(x,o)=>{for(const k in o)Object.defineProperty(x,k,{get:o[k],set(){},enumerable:true,configurable:true});SPL.push(x);SPLM[x.id]=x};
for(const p in BAL.d9){const o=BAL.d9[p],wu=MENS.includes(p),x={id:'d9_'+p,n:D9N[p],k:wu?'wu':'fa',el:wu?'':p,cd:ORD.d,kw:{},src:'dz',d9:p,tong:1};if(wu)x.men=p;if(p==='剑')x.wq=1;
 const per=()=>balV(o.c)*ORD.d/d9M(p).cd;/* 按一秒算花主力招的几倍，出手正好 1 秒 */
 G(x,{dmg:()=>+((p==='火'?d9V(p):balV(o.b))*d9R(p)).toFixed(4),d:()=>d9Txt(p),...(wu?{zy:()=>d9M(p).zy*per()}:{cost:()=>balV(d9M(p).cost)*per()})})}
for(const q of ['wx','ww']){const o=BAL.dz[q],wu=q==='ww',x={id:'dz_'+q,n:wu?'万武归宗':'五行灭绝',k:wu?'wu':'fa',el:'',cd:ORD.d,kw:{},src:'dz',dz:q,tong:1};if(wu)x.men='';G(x,{dmg:()=>balV(o.v),d:DZD[q],...(wu?{zy:()=>o.z}:{cost:()=>balV(o.c)})})}}
/* ---------- 五行灭绝、万武归宗 ---------- */
/* 上一次大招以后接上过哪几系（wx）、打中过哪几门（ww）；换一只妖兽重新数 */
const dzS=q=>{C.dzS=C.dzS||{};return C.dzS[q]=C.dzS[q]||new Set()},dzX=q=>Math.pow(BAL.dz[q].m,Math.max(0,dzS(q).size-1));
/* 出手前：五行灭绝当成上一招所生的那一系；万武归宗让四门破绽只在这一下全开，真打中过的那几门照旧记着 */
function dzEl(sp){if(!sp.dz)return sp;if(sp.dz==='ww'){C.wm=C.wm||{};const w=(C.ft||0)-Math.max(0,pozT()-.001);MENS.forEach(x=>{if(!(C.wm[x]>w))C.wm[x]=w});return sp}
 const l=C.ln||{},r=l.r&&l.r.length?l.r[l.r.length-1].el:'';return Object.create(sp,{el:{value:SHENG[l.el]||SHENG[r]||'木'}})}
/* 一路的加成里去掉专属妖宝给的那一份 */
const ybOff=(k,e)=>{let v=B[k+e]||0;const Z=new Set(ZSG.map(z=>z[e]));for(const sl of SLOTS){const g=eqG(sl);if(g&&Z.has(g.b))v-=((GEAR[g.b].yb||{})[k+e]||0)+((GEAR[g.b].fx||{})[k+e]||0)}return Math.max(0,v)};
/* 大招打多少：各系、各门的练度、灵根根骨、铭刻取平均，再按凑了几种乘 */
function dzDmg(sp,lv){const q=sp.dz,wx=q==='wx',E=wx?lianEls():wuMens(),k=dzS(q).size,x=dzX(q);C.dzL=x;if(!E.length||!k)return 0;
 return (wx?E.reduce((a,e)=>a+faDmg(sp.dmg,lv)*(1+ybOff('el_',e))*(hasEl(e)?1+RTB*(B.elx?2:1):1),0)/E.length*(1+(k>4?resoF().fin:0))
  :E.reduce((a,p)=>a+wuDmg(sp.dmg,lv)*guMen(p)*(1+(B.wuElDmg||0)+ybOff('men_',p)),0)/E.length*(1+pozM(pozN())))*x}
/* ---------- 九个单修大招 ---------- */
/* 挂在自己身上的都在 C.d9：shui teng tu quan tui 到几秒为止，tk 藤攒的秒数，tuN 攒的势，jin 还剩几招，zhang {left,acc}，jian {n 几把,left 几轮}，sw 是不是放凝冰成刃时的那一只 */
const D9K=['shui','teng','tu','quan','tui'],d9S=()=>C.d9=C.d9||{},d9A=k=>!!C.d9&&(C.d9[k]||0)>(C.ft||0);
let D9X=1/* 红莲业火炸几份 */,D9H=0/* 大手印正攒着 */,D9JIN=0/* 千刃连环加的连击 */;
/* 换了一只：普通妖兽接着算，时间照剩下的续上；首领或换了目标就清 */
function d9Next(m){const z=C.fresh||m.boss?null:C.d9,t=(C.ft||0)+(C.d9g||0);if(z){D9K.forEach(k=>{if(z[k])z[k]=Math.max(0,z[k]-t)});z.sw=0}C.d9=z}
/* 出手前：给别的招记账。返回要带到出手后的几样 */
function d9Pre(sp,wu){const q=sp.d9,z=d9S(),o={burn:C.burn||0,hold:0};D9X=1;D9JIN=0;D9H=0;
 if(q){if(q==='火')D9X=Math.max(1e-6/* 身上没有灼烧时不炸，只照火法点上几层 */,o.burn*(o.burn>=stCap('火')-BAL.d9.火.near?2:1));return o}
 /* 磐石势只留给紧接着的土法 */if((wu||sp.el!=='土')&&(z.tuN>0||d9A('tu')))z.tuN=z.tu=0;
 if(z.jin>0){z.jin--;if(!wu&&sp.el==='金'&&!sp.aux)D9JIN=d9V('金')}
 if(!wu&&sp.el==='木'&&!sp.aux&&d9A('teng'))z.teng+=BAL.d9.木.feed;
 if(z.zhang&&z.zhang.left>0){o.hold=D9H=1;z.zhang.stk=0}return o}
/* 攒着时：先不打，掌法那一下记进去，破甲照叠一层 */
function d9Hold(d,src){const z=d9S().zhang;if(z&&HITMEN==='掌'&&src==='ti'){z.acc+=d;if(!HITBS&&HITCAT==='武技'&&!z.stk){z.stk=1;wuStack('掌',C.mon,1,0)}}return 0}
function d9Pai(m){const z=d9S(),a=z.zhang.acc*d9V('掌');z.zhang=null;if(a>0&&C.mon===m&&C.mhp>0){HITMEN='掌';HITCAT='大手印';const r=hitMon(a,'ti',{});HITMEN='';HITCAT='';fxHit('大手印','d9t_掌',r)}}
/* 出手后：h0 是出手前妖兽的气血。打死了妖兽也照样挂上，留给下一只 */
function d9Post(sp,o,m,h0){D9X=1;D9JIN=0;D9H=0;const z=d9S();if(o.hold){if(z.zhang&&!--z.zhang.left)d9Pai(m);return}
 if(z.tuUse)z.tuN=z.tuUse=0;const q=sp.d9;if(!q)return;const t=C.ft||0,dead=C.mon!==m||C.mhp<=0,P=BAL.d9[q];
 if(q==='火'){if(!dead&&o.burn&&C.mhp<h0)C.burn=0}
 else if(q==='水'){z.shui=t+P.t;z.sw=1;C.ccImm=Math.max(C.ccImm||0,P.t)}
 else if(q==='木'){z.teng=Math.max(z.teng||0,t+P.t);z.tk=z.tk||0}
 else if(q==='土')z.tu=t+P.t;/* 再放一次只续时间，攒着的势不清 */
 else if(q==='金')z.jin=P.n;
 else if(q==='拳')z.quan=t+P.t;
 else if(q==='掌'){/* 还没攒够又放一次：先把攒着的拍出去，不白丢 */const a=dead&&z.zhang?z.zhang.acc:0;if(z.zhang&&!dead)d9Pai(m);z.zhang={left:P.n,acc:a}}
 else if(q==='腿')z.tui=t+P.t;
 else z.jian={n:wsOf('剑'),left:P.n}}
/* 水、土：这一招法术多打几成。基础战法、五行灭绝不吃，也不把磐石势攒的势用掉（五行灭绝出手时当成某一系，但大招的放大只管普通法术，C 2026-12-30「可以」） */
function d9Up(src){if(src!=='fa'||!C.d9||!HITSP||HITSP.k!=='fa'||HITSP.aux||HITSP.dz||HITBS)return 1;let k=1;if(HITSP.el==='水'&&d9A('shui'))k*=1+d9V('水')*(C.chill||0);if(HITSP.el==='土'&&!HITSP.d9&&d9A('tu')&&C.d9.tuN>0){k*=1+C.d9.tuN;C.d9.tuUse=1}return k===1?1:bm('d9',k)}
/* 凝冰成刃开着：寒气不拖慢放出时的那一只 */const d9Shui=()=>d9A('shui')&&C.d9.sw;
/* 噬妖藤：每秒抽一下 */
function d9Teng(dt){if(!C.mon||C.mhp<=0||!d9A('teng'))return;const z=C.d9;z.tk+=dt;if(z.tk<1)return;z.tk-=1;const n=C.poison||0;if(!n)return;HITCAT='噬妖藤';const r=hitMon(faDmg(d9V('木')*d9R('木')*n,pathLv('木',false)),'fa',{});HITCAT='';fxHit('噬妖藤','d9t_木',r)}
/* 磐石势：盾每挡一下攒一分，s 是挡之前的盾 */const d9Dun=s=>{if(d9A('tu'))C.d9.tuN=(C.d9.tuN||0)+d9V('土')*(1+s/maxHp())};
/* 怒涛连拳：出手用时、战意消耗乘多少 */const d9Q=x=>x.men==='拳'&&!x.d9&&d9A('quan')?1/Math.max(.1,d9V('拳')):1;
/* 无影：妖兽出手时另掷一次，失衡几层多几分打空 */const d9Wy=()=>d9A('tui')&&Math.random()<d9V('腿')*wsOf('腿')?1:0;
/* 悬剑阵：每次剑意斩齐射一轮 */
function d9Jian(m){const z=C.d9&&C.d9.jian;if(!z||!(z.left>0)||C.mon!==m||C.mhp<=0)return;z.left--;if(!z.n)return;HITCAT='悬剑阵';const r=hitMon(wuDmg(d9V('剑')*d9R('剑')*z.n,pathLv('剑',true))*guMen('剑')*(1+(B.wuElDmg||0)+(B.men_剑||0)),'ti',{});HITCAT='';fxHit('悬剑阵','d9t_剑',r)}

/* ---------- 怎么得（规格 65 第七节）：残卷 + 参悟 ----------
   残卷只从「这一世头一回打赢」来：五个首领、五只妖王各一份绝学残卷，金丹、元婴首领另给万武归宗、五行灭绝的专用残卷。
   记在 S.cj[妖兽 id]=1（转世清零）。不能买卖。参悟：本路（或四门、五系各）有一招练到 BAL.cjLv 层，再耗一份残卷 */
Object.assign(ITEMS,{
cj_jx:{n:'绝学残卷',ic:'cj',c:'#ecd9ae',v:0,nt:1,cj:1,d:`九路绝学通用。一路里有一招练到 ${BAL.cjLv} 层，就能在招式页用它参悟这一路的大招。每一世头一回打赢各境界首领、妖王各得一份，不能买卖。`},
cj_ww:{n:'万武归宗残卷',ic:'cjw',c:'#e6cdb0',v:0,nt:1,cj:1,d:`拳、掌、腿、剑四门各有一招练到 ${BAL.cjLv} 层，就能在招式页用它参悟万武归宗。每一世头一回打赢炎龙得一份，不能买卖。`},
cj_wx:{n:'五行灭绝残卷',ic:'cjx',c:'#e2d6ef',v:0,nt:1,cj:1,d:`金、木、水、火、土五系各有一招练到 ${BAL.cjLv} 层，就能在招式页用它参悟五行灭绝。每一世头一回打赢玄武真灵得一份，不能买卖。`}});
const CJM={huwang:['cj_jx'],gujiang:['cj_jx'],yanlong:['cj_jx','cj_ww'],xuanwu:['cj_jx','cj_wx'],tianmozun:['cj_jx']};YW.forEach(y=>CJM[y.id]=['cj_jx']);
const isDz=x=>!!(x&&(x.d9||x.dz)),DZL=SPL.filter(isDz),cjOf=x=>x.d9?'cj_jx':'cj_'+x.dz;
/* 这个大招要练的几路 */const dzPs=x=>x.d9?[x.d9]:x.dz==='wx'?FA5:MENS;
/* 一路里练得最深的一招几层（辅助招、大招不算） */const dzLv=p=>{let l=0;for(const id of S.spl){const y=SPLM[id];if(y&&!y.aux&&!y.gone&&!isDz(y)&&(y.k==='wu'?y.men:y.el)===p)l=Math.max(l,splLv(id))}return l};
/* 哪个境界才有：单修的炼气就有，万武归宗金丹，五行灭绝元婴 */const dzRm=x=>x.d9?0:balB0(BAL.dz[x.dz].v);
/* 能练的那几路：单修看本路的灵根根骨；两个大合招有其中一路就列出来 */const dzPath=x=>dzPs(x).some(ownPath);
/* 这一世得过残卷以后，招式页才列出学得了的大招 */const cjGot=()=>Object.keys(S.cj||{}).length>0||['cj_jx','cj_ww','cj_wx'].some(i=>has(i));
const dzSee=x=>cjGot()&&S.bt>=dzRm(x)&&dzPath(x);
/* 两行条件：[图标用的路, 说明, 有几, 要几] */const dzNeed=x=>{const n=BAL.cjLv,L=dzPs(x);return x.d9?[[x.d9,'本路一招',dzLv(x.d9),n]]:L.map(p=>[p,p+(FA5.includes(p)?'系':'门'),dzLv(p),n])};
const dzOk=x=>dzNeed(x).every(r=>r[2]>=r[3])&&has(cjOf(x));
function dzWu(id){const x=SPLM[id];if(!isDz(x)||S.spl.includes(id)||!dzSee(x)||!dzOk(x))return;add(cjOf(x),-1);learnSpell(id,`参悟${ITEMS[cjOf(x)].n}，悟出绝学「${x.n}」！`)}
/* 头一回打赢：秘境里的、宗门请来的不算 */
function cjWin(m){const L=CJM[m.id];if(!L||S.dgRun||m.war||m.jz||m.qy||m.cc||(S.cj=S.cj||{})[m.id])return;S.cj[m.id]=1;L.forEach(i=>add(i,1));log(`头一回打赢${m.n}，得${L.map(i=>ITEMS[i].n).join('、')}！凑齐条件，在招式页参悟`,'good');force=true}
/* 首领、妖王卡上的首胜奖励 */const cjDch=id=>(CJM[id]||[]).map(i=>`<span class="dch ybd" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)}<i>${ITEMS[i].n}</i><em>${(S.cj||{})[id]?'已得':'首胜'}</em></span>`).join('');
const dzPIc=p=>ZSC[p][0]();
const dzSrc=x=>`参悟${ITEMS[cjOf(x)].n}`;
/* 招式卡上的条件：本路几层、残卷几份，齐了亮起参悟 */
const dzNeedH=x=>{const ok=(b,ic,t,tip)=>`<span class="vch dzq ${b?'g':''}"${tipA(tip)}>${ic}${t}${b?ori('ok'):''}</span>`,c=cjOf(x),h=S.bank[c]||0,go=dzOk(x);
 return `<div class="vchips">${dzNeed(x).map(([p,t,a,b])=>ok(a>=b,dzPIc(p),`${t} ${Math.min(a,b)}/${b} 层`,x.d9?`${p}${FA5.includes(p)?'系':'门'}任意一招练到 ${b} 层，辅助招不算`:`${t}任意一招练到 ${b} 层，辅助招不算`)).join('')}${ok(h>0,icon(ITEMS[c].ic,ITEMS[c].c),`${ITEMS[c].n} ${Math.min(h,1)}/1`,ITEMS[c].d)}</div><div class="acts"><button class="btn pri" data-dzwu="${x.id}" ${go?'':'disabled'}>${ori('canwu')}参悟</button></div>`};
