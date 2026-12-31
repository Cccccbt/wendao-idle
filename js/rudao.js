/* ===================== 入道：每一世开局的一页（v0.219.0，规格 68） =====================
   一页里取道号、挑一系灵根、挑一门根骨，取代测灵碑和验骨台。道号只当名字；密令另走「天机」，只有两条逆命（data.js SECRET）。
   S.rdo=1 这一页还没走完（刷新会再弹），走完 S.tested=3。逆命一立下，系和门当场由天定，存进档里，刷新不会重摇。 */
const MINGGE={
金:{拳:'金刚不坏',掌:'点石成金',腿:'金戈踏阵',剑:'剑心通明'},
木:{拳:'青木长春',掌:'春风化雨',腿:'踏叶无声',剑:'青藤缠剑'},
水:{拳:'怒涛叠浪',掌:'寒潭印月',腿:'踏浪凌波',剑:'行云流水'},
火:{拳:'燎原一拳',掌:'真火炼掌',腿:'流火追风',剑:'离火剑心'},
土:{拳:'力拔山兮',掌:'厚德载物',腿:'厚土崩山',剑:'重岳藏锋'}};
/* 一句话打法 */
const DAFA={火:'层层叠火，叠满炸开',水:'越冻越慢，冻住再炸冰',木:'毒越叠越痛，越拖越强',土:'出手就有护盾，挡下还能反震',金:'一招连打几下',
拳:'叠满震伤，补一记重击',掌:'越打，妖兽越扛不住',腿:'踢得站不稳，叠满踢倒',剑:'攒剑意，一剑斩出'};
const DAOHAO='守拙 听松 云隐 清玄 若虚 玄微 抱朴 归真 长青 望舒 怀素 静渊 无尘 孤鸿 闲云 知白 明夷 沧溟 太冲 观澜 栖霞 青崖 枕流 漱石 扶摇 空谷 照野 寒江 见素 忘机 流照 半山'.split(' ');
const RDMAX=8;
/* n 名字、l 三个现成的、e 系、m 门、v 哪一屏（''｜tj 写天机｜ni 立逆命｜warn 传承没带上）、t 天机里写的字、r 天机的回话 */
let RD=null;
const rdNames=()=>{const p=DAOHAO.filter(x=>x!==RD.n&&!(RD.l||[]).includes(x)),o=[];while(o.length<3)o.push(p.splice(Math.floor(Math.random()*p.length),1)[0]);return o};
const rdLock=()=>!!S.ni;
const rdNm=()=>((RD.n||'').trim()||RD.l[0]).slice(0,RDMAX);
/* 逆命这一世的规矩；老存档带着的旧逆命照旧说 */
const niTxt=()=>`${S.nb?`灵根根骨由天定，引灵、通脉的材料 ×${S.nb}`:'五灵根，根骨只通一门'}${S.ni==='身无长物'?'；灵石归零，不带前世遗泽与传承':''}`;

function rudao(){RD={n:S.daohao&&S.daohao.length<=RDMAX?S.daohao:pick1(DAOHAO),e:'',m:'',v:'',t:'',r:''};RD.l=rdNames();
 /* 旧开局走到一半的：直接走这一页；已立过逆命的照新规矩重定一次 */if(!S.rdo){S.rdo=1;if(S.ni&&!S.nb)niDraw()}
 if(rdLock()){RD.e=S.root[0];RD.m=S.gu[0]}modal(`<div id="rd" data-rdx="1">${rdHtml()}</div>`)}
const rdSync=()=>{const h=document.getElementById('rd');if(h)setH(h,rdHtml())};

/* ---------- 规则 ---------- */
/* 定下一系一门。上一次随手垫的、没挑中的传承都不留 */
function rdSet(e,m){applyRoot({root:[e],mut:{},hd:false,rootP:{},gu:[m]});S.guP={};const g=gwS();g.ry={};g.gy={};g.dt=0;fateFix()}
const niDraw=()=>{S.nb=2;rdSet(pick1(ELS),pick1(MENS))};
function niSet(k){const c=secOf(k);if(!c||S.bt>0||S.ni)return;tjRec(k);S.ni=c.ni;if(c.ni==='身无长物'){wipeInherit();S.gold=0}niDraw();save();force=dirty=true}
/* 没带上的前世传承，一句一样 */
function rdMiss(){if(rdLock())return [];const o=[],R=S.fixRP,G=S.fixGP,T=S.fixTi;if(R&&RD.e!==R.e)o.push(`${R.e}灵根提纯 ${R.n} 次`);if(G&&RD.m!==G.m)o.push(`${G.m}门淬骨 ${G.n} 次`);if(MENS.includes(T)&&RD.m!==T)o.push(`${T}门根骨圆满`);return o}
function rdGo(ok){if(!RD.e||!RD.m)return;if(!ok&&rdMiss().length){RD.v='warn';rdSync();return}
 const nm=rdNm(),e=RD.e,m=RD.m;if(!rdLock())rdSet(e,m);S.daohao=nm;S.tested=3;delete S.rdo;ordSeed();checkSpells();recalc();RD=null;$('#modal').hidden=true;
 log(`${nm}踏上仙途：${e}灵根、${m}门根骨，命格「${MINGGE[e][m]}」。`,'good');force=dirty=true;save();render()}

/* ---------- 画面 ---------- */
const rdFate=(t,tip)=>`<span class="rdf"${tipA('前世传承\n'+tip)}>${icon('wheel','#f2d36b')}<i>${t}</i></span>`;
function rdCard(k,x){const el=k==='e',c=el?ELC[x]:SIGN[x][1],on=RD[k]===x,sk=el?ELEMSK[x].filter(gateOk):[],R=S.fixRP,G=S.fixGP;
 const f=rdLock()?'':el?(R&&R.e===x?rdFate(`提纯 ${R.n}`,`挑${x}灵根，开局就提纯过 ${R.n} 次`):''):G&&G.m===x?rdFate(`淬骨 ${G.n}`,`挑${x}门，开局就淬骨过 ${G.n} 次`):S.fixTi===x?rdFate('圆满',`挑${x}门，开局就是根骨圆满`):'';
 const tip=el?`${x}灵根\n${x}系法术伤害 +${pct(RTB)}\n${sk.map(i=>SK[i].n).join('、')}经验 +${pct(RBC)}`:`${x}门根骨\n${x}门武技伤害 +${pct(GUB)}`;
 return `<button type="button" role="radio" aria-checked="${on}" class="rdc ${k}${on?' on':''}" style="--c:${c}" data-rd="${k}:${x}" ${rdLock()?'disabled':''}${tipA(tip)} aria-label="${x}${el?'灵根':'门根骨'}，${SIGN[x][0]}">${f}<span class="rdi">${el?elDot(x):mvi(MENIC[x],c)}</span>${el?'':`<b>${x}</b>`}<em>${SIGN[x][0]}</em>${el?`<span class="rds">${sk.map(i=>icon(SK[i].ic,SK[i].c)).join('')}</span>`:''}</button>`}
const rdRow=(ic,t)=>`<p${t?'':' class="no"'}>${ic}<span>${t||'还没挑'}</span></p>`;
const rdSec=(ic,c,n,x='')=>`<div class="rdh">${icon(ic,c)}<span>${n}</span>${x}</div>`;
const NIEF=k=>[['root','#8fe0b0','一系灵根、一门根骨由天定，不能挑'],['xisui','#ff9a8a','这一世引灵、通脉的材料都要两倍'],...(k==='身无长物'?[['coin','#f2b632','灵石归零，不带前世的遗物、遗泽和传承']]:[]),['seal','#f2d36b','渡过化神圆满劫，道心和成就各得一次']];
function rdHtml(){const {e,m,v}=RD,lk=rdLock();
 if(v==='tj')return `<h3>天机</h3><p class="rdp">写下一句话。天若有应，这一世便照它走。</p><label class="rdt">${icon('eye','#c890ff')}<input id="rdT" maxlength="12" autocomplete="off" value="${esc(RD.t)}" aria-label="天机"></label><p class="rdr" role="status">${RD.r}</p><div class="rdb two"><button class="btn" data-rd="back">返回</button><button class="btn gold" data-rd="ask">问天</button></div>`;
 if(v==='ni'){const k=RD.t.trim();return `<h3>逆命 · ${k}</h3><p class="rdp">${secOf(k).msg}</p><ul class="rdl">${NIEF(k).map(([i,c,t])=>`<li>${icon(i==='xisui'?'root':i,c)}<span>${t}</span></li>`).join('')}</ul><div class="rdb two"><button class="btn" data-rd="back">返回</button><button class="btn gold" data-rd="ni">立下逆命</button></div>`}
 if(v==='warn')return `<h3>前世传承</h3><p class="rdp">这样挑，前世这些带不过来：</p><ul class="rdl">${rdMiss().map(t=>`<li>${icon('wheel','#f2d36b')}<span>${t}</span></li>`).join('')}</ul><div class="rdb two"><button class="btn gold" data-rd="back">回去改</button><button class="btn" data-rd="skip">不带了，踏上仙途</button></div>`;
 const ti=S.fixTi&&!MENS.includes(S.fixTi)&&TIZHIM[S.fixTi]?rdFate(TIZHIM[S.fixTi].n,S.fixTi==='daoti'?'先天道体随你而来，四门根骨都通':`${TIZHIM[S.fixTi].n}随你而来`):'';
 return `<h3>入道</h3><div class="rdn"><input id="rdN" maxlength="${RDMAX}" autocomplete="off" placeholder="${RD.l[0]}" value="${esc(RD.n)}" aria-label="道号，不填就用${RD.l[0]}">${RD.l.map(x=>`<button type="button" class="chip" data-rd="n:${x}">${x}</button>`).join('')}<button type="button" class="chip rdre" data-rd="more" aria-label="换一批道号" title="换一批"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 8a8 8 0 1 0 1 5M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
${lk?`<p class="rdni"${tipA(niTxt())}>${icon('eye','#c890ff')}<span>逆命「${S.ni}」：灵根根骨已由天定，引灵、通脉的材料 ×${S.nb}</span></p>`:''}
${rdSec('root','#8fe0b0','灵根')}<div class="rdg g5" role="radiogroup" aria-label="灵根">${ELS.map(x=>rdCard('e',x)).join('')}</div>
${rdSec('bone','#e8c56a','根骨',ti)}<div class="rdg g4" role="radiogroup" aria-label="根骨">${MENS.map(x=>rdCard('m',x)).join('')}</div>
<div class="rdm${e&&m?' on':''}" aria-live="polite"><b>${e&&m?MINGGE[e][m]:'命格未定'}</b><div>${rdRow(e?elDot(e):icon('root','#5f7a72'),e&&DAFA[e])}${rdRow(m?mvi(MENIC[m],SIGN[m][1]):icon('bone','#5f7a72'),m&&DAFA[m])}</div></div>
<div class="rdb">${lk||S.bt>0?'':`<button type="button" class="rdtj" data-rd="tj"${tipA('天机\n有话要问天，在这里写')}>${icon('eye','#c890ff')}<span>天机</span></button>`}<button class="btn gold" data-rd="go" ${e&&m?'':'disabled'}>踏上仙途</button></div>`}

function rdAsk(){const t=RD.t.trim();if(!t)RD.r='还没写。';else if(secOf(t)){RD.r='';RD.v='ni'}else RD.r=tjOf(t)?'这句天机已经用尽：灵根根骨，如今由你自己挑。':'天机不应。'}
function rdClick(k){if(k==='again'){/* 测试模式：重走一遍 */S.ni='';S.nb=0;S.tested=0;S.rdo=1;rudao();return}if(!RD)return;const i=k.indexOf(':'),a=i<0?k:k.slice(0,i),x=k.slice(i+1);
 if(a==='go'){rdGo();return}if(a==='skip'){rdGo(1);return}
 if(a==='e'||a==='m'){if(rdLock())return;RD[a]=x}else if(a==='n')RD.n=x;else if(a==='more')RD.l=rdNames();else if(a==='tj'){RD.v='tj';RD.r=''}else if(a==='back')RD.v=RD.v==='ni'?'tj':'';else if(a==='ask')rdAsk();
 else if(a==='ni'){niSet(RD.t.trim());RD.v='';RD.e=S.root[0];RD.m=S.gu[0]}
 rdSync();const f=a==='tj'?document.getElementById('rdT'):document.querySelector(`#rd [data-rd="${k}"]`);if(f)f.focus()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rd]');if(!b||b.disabled)return;e.preventDefault();e.stopPropagation();rdClick(b.dataset.rd)},true);
document.addEventListener('input',e=>{if(!RD)return;if(e.target.id==='rdN')RD.n=e.target.value;else if(e.target.id==='rdT')RD.t=e.target.value},true);
document.addEventListener('keydown',e=>{if(RD&&e.key==='Enter'&&!e.isComposing&&e.target.id==='rdT'){e.preventDefault();rdClick('ask')}},true);
