/* ===================== 规格 20 第六节：各系统首次开放的上手引导（v0.108.0）=====================
   和炼气期入门引导共用一张引导卡（场景画下面），同一时间只显示一段，不锁别的系统。
   存档（S.meta，跨世保留）：sg.d 已引导/不用教的系统，sg.p 进行中的{i 步数,b 起点计数}，sg.cur 当前显示的，sg.off 关闭；gc 小计数（秘境、妖王、论道、看过的页）。 */
const gcnt=k=>{const c=S.meta.gc=S.meta.gc||{};c[k]=(c[k]||0)+1};
const gflag=k=>{const c=S.meta.gc=S.meta.gc||{};if(!c[k]){c[k]=1;dirty=true}};
const gc0=k=>(S.meta.gc&&S.meta.gc[k])||0;
const sumP=()=>Object.values(S.rootP||{}).reduce((a,b)=>a+b,0)+Object.values(S.guP||{}).reduce((a,b)=>a+b,0);
const pupsX=()=>S.pups.filter(p=>!['dz','yy','avatar'].includes(p.kind));
const LFS=['lf1','lf2','lf3','lf4','lf5'];
/* 画成的战斗符（攻击符、护身符）张数，只做符纸、灵墨不算 */
const fuMade=()=>Object.values(ALLACT).reduce((a,x)=>x.sk==='fu'&&x.out&&Object.keys(x.out).some(o=>ITEMS[o]&&ITEMS[o].fk)?a+(S.st.acts[x.id]||0):a,0);
/* ---- 战斗上手用的几样 ---- */
const pzs=()=>S.view==='zs'?'zs':'combat';/* 出招顺序两页都有，在哪页就在哪页教 */
const sgGo=()=>S.act&&S.act.sk==='combat'?'':'挑一只妖兽开打。';
/* 有空位、又能多占的那一招：先找本侧有空的，再找能拿对面空位的 */const sgHb=()=>{const f=ordFree(),l=hbCan();return l.find(e=>f[e.k]>0)||l[0]};
const sgOk=(b,p)=>[p&&p.ok?1:0,1];
const sgUse=k=>S.spl.map(id=>SPLM[id]).filter(x=>x&&!x.gone&&x.k===k&&mvOpen(x));
const sgFaN=()=>new Set(sgUse('fa').filter(x=>x.dmg&&FA5.includes(x.el)).map(x=>x.el)).size,sgWuN=()=>new Set(sgUse('wu').filter(x=>x.dmg&&MENS.includes(x.men)).map(x=>x.men)).size,sgAux=()=>sgUse('fa').filter(x=>x.aux).map(x=>x.id);
/* 教蓝量图还是战意图：哪样垫手多教哪张（战意从零攒起，开头总要垫一下，所以看次数不看先后） */
const sgBlue=()=>{const l=ordOn(),f=l.some(e=>e.k==='fa'),w=l.some(e=>e.k==='wu');if(f&&w){const o=ordSim().o,n=k=>o.filter(c=>c.p===k).length;return n('zy')>n('mp')?'zy':'mp'}return f?'mp':w?'zy':''};
/* 拿得出材料能铭的第一件，穿着的优先 */
const sgMk=()=>{const w=Object.values(S.eq);return S.gear.filter(g=>GEAR[g.b].rw!==2&&!g.mk&&mkPaths(g).some(p=>p!==mkOwn(g)&&knowPath(p))).filter(g=>{const c=mkCost(g);return has(c.k,c.n)&&S.gold>=c.gold}).sort((a,b)=>w.includes(b.u)-w.includes(a.u))[0]};
const sgV=(x,p)=>typeof x==='function'?x((p||{}).b||[],p||{}):x;
/* 现在教到的那一步：{g,p,f 步骤,x 附加} */
function sgNow(){if(typeof SGM==='undefined'||!sgOn())return null;const s=SGS(),g=SGM[s.cur],p=g&&s.p[s.cur],f=p&&g.st[p.i];return f&&f[6]?{g,p,f,x:f[6]}:null}
/* 做到了那件事：带按钮的步骤只记下来，等玩家点「看懂了」 */
function sgDo(k){if(gains)return;const n=sgNow();if(!n||n.x.do!==k||n.p.m)return;if(n.x.ok)n.p.m=1;else n.p.ok=1;dirty=true}
const SGIC='<svg class="sgi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500a6.500 6.500 0 0 1 3.800 11.800c-.8.6-1 1.200-1 2.200H9.200c0-1-.2-1.600-1-2.200A6.500 6.500 0 0 1 12 2.500z" fill="#ffd97a" stroke="#c58a00" stroke-width="1.300"/><path d="M9.500 18.500h5M10.500 21h3" stroke="#e8c56a" stroke-width="1.800" stroke-linecap="round"/></svg>';
function sgNote(at){const n=sgNow();if(!n||sgV(n.x.at)!==at)return '';const ok=typeof n.x.ok==='function'?n.x.ok(n.p):n.x.ok;return `<div class="sgn">${SGIC}<span><b>${sgV(n.f[1],n.p)}</b>${sgV(n.f[2],n.p)}</span>${ok?'<button class="chip on" data-sgok="1">看懂了 ›</button>':''}</div>`}
const sgAt=at=>{const n=sgNow();return !!n&&sgV(n.x.at)===at};
/* 点「看懂了」：进下一步，下一步还在这一页就滚过去 */
function sgSee(){/* 战斗图在「战况」、排招在「招式配置」：下一步在另一签就切过去 */const n=sgNow();if(n&&S.view==='combat'&&(n.f[5]||['tu','hpt'].includes(n.g.k))&&!document.querySelector('#view .sgn')){if(n.f[5]){cSec='cfg';S.cfgTab=n.f[5]}else cSec='fight';force=dirty=true;render()}
 const e=document.querySelector('#view .sgn');if(!e)return;const top=e.getBoundingClientRect().top,y=Math.max(150,innerHeight*.22);window.scrollTo({top:Math.max(0,scrollY+top-y),behavior:S.meta.rm?'auto':'smooth'})}
function sgClick(d){if(d.sgok){const n=sgNow();if(n)n.p.ok=1;force=dirty=true;render();setTimeout(sgSee,60);return true}
 if(d.sgsee){const n=sgNow();if(!n)return true;const pg=sgV(n.f[0]);S.view=pg;if(n.f[5]){cSec='cfg';S.cfgTab=n.f[5]}else if(pg==='combat')cSec='fight';force=dirty=true;render();setTimeout(sgSee,60);return true}return false}
/* k 系统；nav 左栏哪一行亮光点；pg 打开哪些页时开始（cond 则条件一到就开始）；open 是否已开放；snap 起点计数；st 步骤 [页, 标题, 说明(≤40 字), f(b)→[已做,要做], 单位] */
const SG=[
{k:'shen',n:'神识',nav:'shen',pg:['shen'],open:()=>S.bt>=1||!gOn(),snap:()=>[S.st.acts.shen||0],st:[
 ['shen','观想一次',()=>`在「神识」页观想一次。神识越高，炼丹越容易一炉出双份${S.bt>2?'，也关系心魔劫的道心':''}。`,b=>[(S.st.acts.shen||0)-b[0],1],'次']]},
{k:'farm',n:'灵田',nav:'farm',pg:['farm'],open:()=>S.bt>=1,snap:()=>[S.st.harvest||0],st:[
 ['farm','种下一颗灵种','寻灵草时偶尔得灵种。在「灵田」选一块地种下，等它长大。',b=>[S.farm.some(p=>p.seed)||(S.st.harvest||0)>b[0]?1:0,1],'颗'],
 ['farm','等它成熟','成熟自动收获，闭关也照收；库里还有同种灵种就再耗 1 颗补种。',b=>[(S.st.harvest||0)-b[0],1],'次']]},
{k:'fu',n:'制符',nav:'fu',pg:['fu'],open:()=>S.bt>=1||!gOn(),snap:()=>[fuMade()],st:[
 ['fu',`画一张${gI('fu_qingqi')}`,`用 ${gIn('uq1')} 画成。${gI('fuzhi')}也在「制符」里做，要 ${gIn('u1')}。`,()=>[Math.min(1,GA('uq1')),1],'张'],
 ['fa','放进加成格',`在「炼法」页点「${AIDK.fa.n}」那一格放上它，修习时经验更多，用完自动续。`,()=>[S.aid.fa?1:0,1],'张'],
 ['fu',`画一张${gI('fu_huo')}`,`${gLv('u2')}用 ${gIn('u2')} 画${gI('fu_huo')}，斩妖时打出去。`,b=>[fuMade()-b[0],1],'张'],
 ['combat','带上它',"在斩妖页「招式配置 → 丹符」把它放进攻击符栏，战斗中自动打出。",()=>[(S.fuA&&has(S.fuA))||(S.fuD&&has(S.fuD))?1:0,1],'张','fu']]},
{k:'yushou',n:'御兽',nav:'yushou',pg:['yushou'],open:()=>S.bt>=1,snap:()=>[0],st:[
 ['combat','收服第一只灵兽',`制符里画${gI('fu_ys1')}，斩妖页勾上「收服」，打能收服的妖兽就有几率得到。没有符收不了灵兽。`,()=>[S.beasts.length,1],'只'],
 ['yushou','设为出战','在「御兽」页把它设为出战：分担伤害，平时还自己产出副产物。',()=>[S.beasts.some(x=>x.role==='fight')?1:0,1],'只']]},
{k:'sect',n:'宗门',nav:'sect',pg:['sect'],open:()=>S.bt>=1,snap:()=>[0],st:[
 ['sect','拜入一个宗门','在「宗门」选一家拜入，之后接差事、换宝物。',()=>[inSect()?1:0,1],'家'],
 ['sect','看看宝库和差事','在宗门页看一眼差事栏和宝库，做差事攒贡献来换宝物。',()=>[inSect()&&gc0('v_sect')?1:0,1],'']]},
{k:'dong',n:'洞府',nav:'dong',pg:['dong'],open:()=>S.bt>=1,snap:()=>[0],st:[
 ['dong','建第一间静室','在「洞府」建一间静室，它会加修炼和神识经验。',()=>[(S.dong.b.jingshi||0)>0?1:0,1],'间']]},
{k:'dg',n:'秘境',nav:'dg',pg:['dg'],open:()=>S.bt>=2,snap:()=>[gc0('dg')],st:[
 ['fu','做一张令符','进秘境要同阶令符，在「制符」里制作，不能买卖。',b=>[LFS.some(i=>has(i))||gc0('dg')>b[0]?1:0,1],'张'],
 ['dg','进一次秘境','在「秘境」选一座进去，一层层闯到宝箱为止。',b=>[gc0('dg')-b[0],1],'次']]},
{k:'zhen',n:'布阵',nav:'zhen',pg:['zhen'],open:()=>S.bt>=2,snap:()=>[S.st.acts.zhen||0,S.st.zhenPlaced||0],st:[
 ['zhen','做一个阵盘','在「布阵」炼一个阵盘，生活阵加经验，战阵助战。',b=>[(S.st.acts.zhen||0)-b[0],1],'个'],
 ['zhen','布下阵盘','在布阵页点阵盘把它布下，阵盘按次数起效。',b=>[(S.st.zhenPlaced||0)-b[1],1],'座']]},
{k:'dao',n:'大道',nav:'dao',pg:['dao','cult'],open:()=>S.bt>=2,snap:()=>[0],st:[
 ['cult','参悟大道雏形','在「修炼」页参悟一条大道，之后随修为逐层领悟；道果页收集永久加成。',()=>[S.law?1:0,1],'条']]},
{k:'gf',n:'功法',nav:'gf',cond:1,open:()=>S.gf.length>0,snap:()=>[0],st:[
 ['gf','看看功法加成','打开「功法」页，学会的功法永久生效，熟练度会自己涨。',()=>[gc0('v_gf')?1:0,1],'']]},
{k:'grow',n:'灵根根骨培养',nav:'gen',pg:['gen'],cond:1,open:()=>GROW.lc.concat(GROW.gc).some(i=>has(i)),snap:()=>[sumP()],st:[
 ['gen','提纯或淬骨一次','在「根骨灵根」页，给一系灵根提纯，或给一门根骨淬骨。',b=>[sumP()-b[0],1],'次']]},
{k:'yy',n:'元婴分身',nav:'cult',pg:['cult'],open:()=>S.bt>=3,snap:()=>[0],st:[
 ['cult','给分身派一门修行','在右栏「同时在做」给元婴分身选一门修行，它不超过本体修炼等级。',()=>[S.pups.some(p=>p.kind==='yy'&&p.job)?1:0,1],'个']]},
{k:'kui',n:'傀儡',nav:'kui',pg:['kui'],open:()=>S.bt>=3,snap:()=>[0],st:[
 ['kui','造一具劳作傀',`在「傀儡术」造一具劳作傀，最低一阶用 ${gIn('k1')}。`,()=>[pupsX().length?1:0,1],'具'],
 ['cult','派它去采集','在右栏「同时在做」给傀儡选一份采集差事。',()=>[pupsX().some(p=>p.job)?1:0,1],'具']]},
{k:'avatar',n:'身外化身',nav:'kui',pg:['kui'],open:()=>S.bt>=4,snap:()=>[0],st:[
 ['kui','炼成身外化身','在「傀儡术」炼身外化身。化身只斩本体已斩够 '+(typeof AVMIN==='undefined'?20:AVMIN)+' 只的妖兽。',()=>[S.pups.some(p=>p.kind==='avatar')?1:0,1],'具'],
 ['cult','派化身去历练','在右栏「同时在做」给化身选一处斩妖或秘境。',()=>[S.pups.some(p=>p.kind==='avatar'&&p.job)?1:0,1],'具']]},
{k:'cc',n:'诸宗传承',nav:'sect',pg:['sect'],open:()=>S.bt>=2&&inSect(),snap:()=>[gc0('cc')],st:[
 ['sect','论道一场','在宗门页「诸宗传承」选一家论道，输赢都算；赢了能夺来他宗的专属玩法。',b=>[gc0('cc')-b[0],1],'场']]},
{k:'lsz',n:'聚灵阵',nav:'dong',pg:['dong'],open:()=>S.bt>=2&&(S.dong.b.jingshi||0)>0,snap:()=>[0],st:[
 ['dong','开一档聚灵阵','洞府里的聚灵阵选一档，按小时耗灵石，全部经验都加成。',()=>[(S.lsz||0)>0?1:0,1],'档']]},
{k:'yw',n:'妖王',nav:'yw',cond:1,open:()=>MAPS.some(mp=>(S.kills[mp.boss]||0)>=YWOPEN),snap:()=>[gc0('yw')],st:[
 ['yw','挑战一次妖王','妖王要用引子召出，引子从哪来，悬停妖王卡看。挑战一次，输赢都算。',b=>[gc0('yw')-b[0],1],'次']]},
{k:'life',n:'轮回',nav:'life',cond:1,open:()=>canAsc(),snap:()=>[0],st:[
 ['life','看看轮回结算','「轮回」页列着带走与清掉的东西：道心、功法、见闻录带走，境界物品清掉。不用立刻转世。',()=>[gc0('v_life')?1:0,1],'']]},
/* v0.180 战斗上手：最后一项 {at 说明贴在哪, ok 有「看懂了」按钮, do 要做的那件事}。说明就贴在要看的图、要点的格子旁边（sgNote），一段学完才出下一段 */
{k:'tu',n:'战斗图',nav:'combat',pg:['combat','zs'],open:()=>S.meta.st.kills>0&&S.spells.length>0,snap:()=>[0],st:[
 [pzs,'看懂伤害图','每根柱是一次出手：越高打得越痛，越宽出手越慢，颜色分法术、武技、战法。从左到右就是你排的顺序。',sgOk,'','',{at:'dm',ok:1}],
 [pzs,()=>`看懂${sgBlue()==='zy'?'战意图':'蓝量图'}`,()=>{const k=sgBlue(),N=k==='zy'?'战意':'灵力',o=ordSim().o,f=o.find(c=>c.p===k);return `${k==='zy'?'放武技往下掉，打中、挨打、闪避往上涨':'放法术往下掉，平时慢慢回'}。${N}不够时先打基础战法，图底标红。${f?`你这一套第 ${n2(f.t)} 秒开始不够，卡在「${f.w}」。`:`你这一套${N}一直够用。`}`},(b,p)=>ordOn().length&&!sgBlue()?[1,1]:sgOk(b,p),'','',{at:()=>sgBlue(),ok:1}],
 [pzs,'换一招试试',(b,p)=>p.m?`看「每秒伤害」旁边的箭头：绿的变强，红的变弱。${S.view==='combat'?'「战况」的图上，':'图上的'}虚线是换之前的样子，不满意就换回来。`:'拖动一招换先后，或点一下再点「换招」「再排一次」，看每秒伤害怎么变。',sgOk,'','zs',{at:'chg',ok:p=>p.m,do:'chg'}]]},
{k:'hpt',n:'气血图',nav:'combat',pg:['combat','zs'],open:()=>!!SGS().d.tu&&S.spells.length>0,snap:()=>[0],st:[
 [pzs,'看懂气血图','照现在这一套打一分钟，气血怎么掉。虚线是吃丹线，圆点是服丹，线掉到底就是会倒下。挑妖兽、备丹之前看它。',sgOk,'','',{at:'hp',ok:1}]]},
{k:'lian',n:'元素链',nav:'combat',pg:['combat','zs'],open:()=>!!SGS().d.hpt&&sgFaN()>1,snap:()=>[0],st:[
 [pzs,'排进第二系法术',()=>`你会 ${sgFaN()} 系法术。排两系以上，换一系出手就接一环，法术更痛；只排一系是专精，状态叠得更高。法位满了就点一招「换招」。`,()=>[lianEls().length,2],'系','zs',{at:'top'}],
 [pzs,'看懂五行环','亮着的是你排的几系。顺着箭头接是相生，这一环加倍；不顺着接也算一环，只是不加倍。拖动换先后就能改。',sgOk,'','zs',{at:'top',ok:1}],
 ['combat','打出一环',()=>sgGo()+'换了一系出手，五行环就亮起一环，中间的数字是现在几环。',sgOk,'','',{at:'ring',do:'ring'}]]},
{k:'poz',n:'破绽',nav:'combat',pg:['combat','zs'],open:()=>!!SGS().d.hpt&&(!!SGS().d.lian||sgFaN()<2)&&sgWuN()>1,snap:()=>[0],st:[
 [pzs,'排进第二门武技',()=>`你会 ${sgWuN()} 门武技。排两门以上，妖兽身上就有破绽，武技更痛；只排一门是专精，状态叠得更高。武位满了就点一招「换招」。`,()=>[wuMens().length,2],'门','zs',{at:'top'}],
 ['combat','打出破绽',()=>`${sgGo()}${n2(pozT())} 秒里用两门武技都打中它，它身上就出现「破绽」，门数越多越痛，先后不要紧。`,sgOk,'','',{at:'ring',do:'poz'}]]},
{k:'hb',n:'合并招位',nav:'combat',pg:['combat','zs'],open:()=>!!SGS().d.hpt&&(!!SGS().d.lian||sgFaN()<2)&&(!!SGS().d.poz||sgWuN()<2)&&!!sgHb(),snap:()=>[0],st:[
 [pzs,'把空招位并给一招',()=>{const e=sgHb(),o=e&&ordFree()[e.k]<1;return `${e?`还有空着的${ORN[o?opK(e.k):e.k]}。${o?`先点两个空${ORN[opK(e.k)]}中间的转化按钮，变成一个${ORN[e.k]}，再`:''}点「${ordName(e.id)}」右边的合并按钮`:'点一招右边的合并按钮'}，每并一位伤害 +${pct(ORD.hb)}，用时和消耗不变。以后学了新招，点拆开就能腾出位子。`},()=>[ordOn().some(e=>e.n>1)?1:0,1],'招','zs',{at:'top'}]]},
{k:'aux',n:'辅助法术',nav:'combat',pg:['combat','zs'],open:()=>!!SGS().d.tu&&sgAux().length>0,snap:()=>[0],st:[
 [pzs,'把它排进顺序',()=>`${sgAux().map(id=>`「${SPLM[id].n}」${auxTxt(SPLM[id])}`).join('；')}。辅助法术不打伤害，学会后要自己排，每种一轮一次。`,()=>[ordOn().some(e=>e.k==='fa'&&SPLM[e.id].aux)?1:0,1],'招','zs',{at:'top'}],
 ['combat','放出一次',()=>sgGo()+'轮到它时会自己放，放出时写着它给了什么。',sgOk,'','',{at:'ring',do:'aux'}]]},
{k:'zsb',n:'专属妖宝',nav:'forge',cond:1,open:()=>!S.gear.some(g=>ZSB[g.b])&&!!zspFull(),snap:()=>[0],st:[
 ['forge','用碎片合一件妖宝',()=>{const i=zspFull(),M=i&&isZspM(i)&&ZSBY[i.slice(4)],t=!i?-1:M?M.t:+i[3]-1;return `${i?ITEMS[i].n+`${M&&(S.bank[i]||0)<ZSNEED?'加上通用的':''}攒够 ${ZSNEED} 片了${M?`${(S.bank[i]||0)<ZSNEED?'，先用通用的合成差的几片':''}，能合${M.g.map(b=>`「${GEAR[b].n}」`).join('或')}`:''}。`:''}炼器里九路各有一件专属妖宝，戴上哪件，哪一路的招就多一样打法。${M?'别的几件要斩别的妖兽攒碎片。':'挑你常用的那一路，先用通用碎片合成那只妖兽的碎片。'}`},()=>[S.gear.some(g=>ZSB[g.b])?1:0,1],'件']]},
/* v0.220 三段一步的短引导，用得上时才出；做过的不出（nw） */
{k:'fit',n:'自动搭配',nw:1,nav:'gear',pg:['gear'],open:()=>SLOTS.some(sl=>S.gear.filter(g=>GEAR[g.b].slot===sl).length>1),snap:()=>[0],st:[
 ['gear','看看哪套最强','同一个部位有几件可挑了。点亮着的「自动搭配」，它拿手上的法宝和招式真打着比，先给你看，点「换上」才换。',()=>[gc0('fit')?1:0,1],'']]},
{k:'two',n:'首领那套招',nw:1,nav:'combat',pg:['combat','zs'],open:()=>!!SGS().d.tu&&MAPS.some(mp=>mp.boss&&S.bt>=mp.req&&bossOk(mp)),snap:()=>[0],st:[
 [pzs,'给首领单排一套','首领现身了。出招顺序存着两套，点亮着的下拉切到「打首领和妖王」，那一套首领出场自动换上。没单独排过时，跟平时的一样。',()=>[gc0('osb')?1:0,1],'','zs']]},
{k:'dz',n:'大招',nw:1,nav:'zs',pg:['zs'],open:()=>cjGot(),snap:()=>[0],st:[
 ['zs','参悟一个大招',()=>`残卷用来参悟大招。一路里有一招练到 ${BAL.cjLv} 层，那一路的大招就能点「参悟」，学会后和别的招一样排进顺序。`,()=>[S.spl.some(id=>isDz(SPLM[id]))?1:0,1],'招']]},
{k:'mk',n:'铭刻',nav:'gear',pg:['gear'],cond:0,open:()=>!!sgMk()||S.gear.some(g=>g.mk),snap:()=>[0],st:[
 ['gear','给法宝铭一路',()=>{const g=sgMk();return `铭上你常用的那一路，这件法宝就帮那一路的招。点亮着的「铭刻」挑一路${g?`，${gName(g)}要${ITEMS[mkCost(g).k].n} ×${mkCost(g).n}、${fmt(mkCost(g).gold)} 灵石`:''}。铭过的路切回不花钱。`},()=>[S.gear.some(g=>g.mk)?1:0,1],'件','',{at:'mk'}],
 ['gear','看懂共鸣','每一路一条，数的是穿着的件数。同一路满三件亮起一档，满五件再亮一档，那一路就变强。光标停在上面（手机长按）看加多少。',(b,p)=>Object.keys(MKC).length?sgOk(b,p):[0,1],'','',{at:'reso',ok:1}]]},
];
/* 攒够一件的那种碎片（本境界炼得了的最高一阶，通用的够了先说通用的），没有是空 */
function zspFull(){for(let t=Math.min(4,S.bt);t>=0;t--){if((S.bank[zspOf(t)]||0)>=ZSNEED)return zspOf(t);const l=Object.keys(ZSBY).filter(m=>ZSBY[m].t===t).map(m=>'zsp_'+m).filter(i=>S.bank[i]>0&&zspTot(i)>=ZSNEED).sort((a,b)=>S.bank[b]-S.bank[a]);if(l.length)return l[0]}return ''}
const SGM={};SG.forEach(g=>SGM[g.k]=g);
const SGS=()=>{const m=S.meta;return m.sg||(m.sg={d:{},p:{},cur:null,off:false})};
/* 一段引导只在自己的页出现：左栏那一行、它开始的页、眼下这一步要去的页 */
const sgHere=k=>{const g=SGM[k],p=g&&SGS().p[k],f=p&&g.st[p.i];return !!f&&[g.nav,...(g.pg||[]),sgV(f[0])].includes(S.view)};
/* 这一步要点的东西，写法同 ui.js 的 tgEls */
const SGT={shen:['n1'],fu:[()=>has('fuzhi')?'uq1':'u1','[data-slot^="aid:fa"]','u2'],fit:['[data-at="open"]'],two:['select[data-osv]+.sel'],dz:['.vchips:has(.dzq),[data-dzwu]:not([disabled])']};
const sgT=(k,i)=>{const t=(SGT[k]||[])[i];return typeof t==='function'?t():t||''};
function sgTg(){if(!sgOn())return '';const s=SGS(),k=s.cur;return k&&s.p[k]&&sgHere(k)&&sgT(k,s.p[k].i)||''}
function sgOn(){const g=S.meta.sg;return !!g&&!g.off&&!TESTMODE&&!S.dead&&S.root.length&&!gOn()}
const sgDone=(g,p)=>{const f=g.st[p.i];if(!f)return true;const [c,n]=f[3](p.b||[],p);return c>=n};
function sgFinish(k,quiet){const s=SGS();s.d[k]=1;delete s.p[k];if(s.cur===k)s.cur=null;if(!quiet)log(`已掌握${SGM[k].n}。`,'good');const nx=Object.keys(s.p)[0];if(nx&&!s.cur)s.cur=nx;dirty=force=true}
function sgStep(){if(!sgOn())return;const s=SGS(),v=S.view;(S.meta.gc=S.meta.gc||{})['v_'+v]||gflag('v_'+v);
 for(const k of Object.keys(s.p)){const g=SGM[k],p=s.p[k];if(!g){delete s.p[k];continue}if(k==='fu'&&!p.v2){p.v2=1;if(!p.i)p.b=g.snap()}/* v0.108.1 制符第一步改按画成的战斗符计，旧起点作废 */const was=p.i;while(p.i<g.st.length&&sgDone(g,p)){p.i++;delete p.ok;delete p.m}if(p.i>=g.st.length){sgFinish(k);}else if(p.i!==was)dirty=force=true}
 if(s.cur&&!s.p[s.cur])s.cur=Object.keys(s.p)[0]||null;
 for(const g of SG){if(s.d[g.k]||s.p[g.k]||!g.open())continue;if(!g.cond&&!g.pg.includes(v))continue;
  if(g.nw&&sgDone(g,{i:0,b:[0]})){s.d[g.k]=1;continue}s.p[g.k]={i:0,b:g.snap()};s.cur=g.k;dirty=force=true;break}
 if(s.cur&&!sgHere(s.cur)){const k=Object.keys(s.p).find(sgHere);if(k)s.cur=k}}
function sgBar(gh){if(gh||!sgOn())return '';const s=SGS(),k=s.cur,g=k&&SGM[k],p=g&&s.p[k];if(!p||!sgHere(k))return '';
 const [pg0,t0,d0,f,u,ct,x]=g.st[p.i],pg=typeof pg0==='function'?pg0():pg0,t=sgV(t0,p),d=sgV(d0,p),[c,n]=f(p.b||[],p),open=GDOPEN===100+p.i;
 const chips=Object.keys(s.p).filter(x=>x!==k&&sgHere(x)).map(x=>`<button class="chip sgp" data-sgp="${x}" data-tip="${SGM[x].n}的上手引导还没做完，点这里回去">${SGM[x].n} ›</button>`).join('');
 return `<div class="gdb sgb${open?' gdo':''}"><div class="gdt"><span class="gdn">上手 · ${g.n}${g.st.length>1?` ${p.i+1}/${g.st.length}`:''}</span><b>${t}</b>${u?`<span class="gdc">${Math.min(c,n)} / ${n} ${u}</span>`:''}${chips}<button class="gdsk" data-sgskip="${k}">不用教</button></div>${u?`<div class="gdbar"><span style="width:${Math.min(100,c/n*100)}%"></span></div>`:''}<p>${d}</p><div class="gda">${x?`<button class="chip on" data-sgsee="1">${gAt(pg,ct)?'看这里':'前往'} ›</button>`:gGoBtn(pg,ct,sgT(k,p.i))}<button class="chip gdx" data-gdx="${100+p.i}">${open?'收起 ▴':'展开 ▾'}</button></div></div>`}
/* 左栏光点：开放了、还没教完的系统保持亮着 */
function sgLit(k){if(!sgOn())return false;const s=SGS();return SG.some(g=>g.nav===k&&!s.d[g.k]&&g.open())}
