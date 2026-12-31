/* ===================== 图形化小部件（v0.104.0） =====================
   把「一串说明文字」换成带图标的数值卡、进度条、对比条、倒计时环、效果标签。
   说明一律放进 data-tip（悬停 / 手机长按看），不在页面上直写。 */
/* 小箭头：画出来的，不靠文字符号，各种字体下都在正中 */
const chev=d=>`<svg class="ichev ${d}" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 10.2 8 5.8l4.5 4.4"/></svg>`;
const crossI='<svg class="ichev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
const tipA=s=>s?` data-tip="${String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}"`:'';
/* 数值卡：图标 + 小标题 + 大数字，可带一条细进度条或若干格 */
function vTile(o){const p=o.bar!=null?clamp(o.bar,0,1):null;
return `<div class="vt ${o.cls||''}"${o.tipk?` data-tipk="${o.tipk}"`:tipA(o.tip)}><span class="vti">${icon(o.ic,o.c)}</span><span class="vtb"><small>${o.l}</small><b>${o.v}</b>${o.sub?`<em>${o.sub}</em>`:''}${p!=null?`<i class="vbar"><i style="width:${(p*100).toFixed(1)}%;${o.bc?`background:${o.bc}`:''}"></i></i>`:''}${o.pips?vPips(o.pips[0],o.pips[1],o.bc):''}</span></div>`}
/* 格子：n/max，已有的点亮 */
function vPips(n,max,c){return `<i class="vpip">${Array.from({length:max},(_,i)=>`<i class="${i<n?'on':''}"${i<n&&c?` style="background:${c}"`:''}></i>`).join('')}</i>`}
/* 效果标签：[图标, 文字, 提示, 类名] */
function vChips(list){return `<span class="vchips">${list.filter(Boolean).map(([ic,txt,tip,cls,c])=>`<span class="vch ${cls||''}"${tipA(tip)}>${ic?icon(ic,c):''}${txt}</span>`).join('')}</span>`}
/* 对比条：我方 a 对 敌方 b；左青右红，中线是均势 */
function vVs(a,b,la,lb,tip){const f=a+b>0?a/(a+b):.5,ok=a>=b;
return `<div class="vvs ${ok?'ok':'bad'}"${tipA(tip)}><div class="vvsl"><span>${la} <b>${fmt(a)}</b></span><span><b>${fmt(b)}</b> ${lb}</span></div><i class="vvsb"><i style="width:${(f*100).toFixed(1)}%"></i><s></s></i></div>`}
/* 倒计时环：已过的比例 f，中间写剩余 */
function vRing(f,mid,tip,c){const r=15,L=2*Math.PI*r,d=clamp(f,0,1)*L;
return `<span class="vring"${tipA(tip)}><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="${r}" class="bg"/>${d>.5?`<circle cx="18" cy="18" r="${r}" class="fg" style="stroke-dasharray:${d.toFixed(1)} ${L.toFixed(1)};${c?`stroke:${c}`:''}"/>`:''}</svg><b>${mid}</b></span>`}
/* 收支条：收入、支出按同一比例画两根，旁边写净值箭头 */
function vFlow(inc,out,unit){const m=Math.max(inc,out,1),net=inc-out;
return `<div class="vflow"><div class="vfr in"><span>入</span><i><i style="width:${(inc/m*100).toFixed(1)}%"></i></i><b>+${n2(inc)}</b></div><div class="vfr out"><span>出</span><i><i style="width:${(out/m*100).toFixed(1)}%"></i></i><b>-${n2(out)}</b></div><div class="vnet ${net>=0?'up':'dn'}">${net>=0?'▲':'▼'} ${net>=0?'+':''}${n2(net)}<small>${unit||''}</small></div></div>`}
/* 阶梯：几层节点连成一线，已到的点亮，悬停看每层 */
function vTrack(names,l,tips,prog){return `<div class="vtrk">${names.map((n,i)=>`<span class="vtn ${i<l?'d':i===l?'c':''}"${tipA(tips&&tips[i])}><i></i><small>${n}</small></span>`).join(`<b class="vtl"></b>`)}${prog!=null?`<i class="vtp" style="--p:${clamp(prog,0,1)}"></i>`:''}</div>`}
/* 一张小面板：标题行（图标 + 名字 + 右侧附注）+ 内容 */
function vCard(ic,c,title,right,body,tip,cls){return `<div class="vcard ${cls||''}"><div class="vch2"${tipA(tip)}>${icon(ic,c)}<b>${title}</b>${right?`<span>${right}</span>`:''}</div>${body}</div>`}

/* ---------- 自建宗门 · 总览（原来是四行字加两段说明） ---------- */
const TRIC={'灵脉':['gem','#7fd8ff'],'声望':['flag','#f2b632'],'弟子':['body','#e6c7a0'],'宗主境界':['lotus','#e98aa8'],'建筑总等级':['house','#7fcf7a'],'金丹以上核心弟子':['core','#f2b632']};
function townTop(t,rk,nx,st,id,phase){
const f=townFlow(t),g=t.gold||0,h=f.net*60,cap=townCap(t),ph=Math.floor(t.tick/15)%3,PH=['平常','灵潮','灵气枯竭'],PHC=['#9fb8b0','#7fd8ff','#c9a24a'];
/* 品阶条 */
const reqs=nx?`<div class="vreq">${nx.map(([n,v,need,u,ok])=>{const [ic,c]=TRIC[n]||['seal','#ccc'],isR=n==='宗主境界';return vTile({ic,c,l:n,v:isR?`${REALMS[v].n}<small>/ ${REALMS[need].n}</small>`:`${fmt(v)}<small>/ ${fmt(need)}${u?' '+u:''}</small>`,bar:need?v/need:1,cls:ok?'ok':''})}).join('')}</div>`:'';
const rank=`<div class="vrank"><div class="rk"${tipA(`品阶加成：收入 +${rk*8}%、居所上限 +${rk*5}、宗门战力 +${rk*10}%`)}>${icon('flag','#f2b632')}<span><b>${TRANK[rk][0]}</b><small>${TRANK[rk][1]}</small></span></div>${vPips(rk+1,9)}${vChips([
 t.founder&&['seal',`祖师 ${esc(t.founder)}`,t.founded?`开山于第 ${t.founded} 世`:'','', '#c9a24a'],
 st&&['map',st.n,st.d,'','#7fcf7a'],
 id&&['book',id.n,id.d,'','#c890ff'],
 rk&&['coin',`收入 +${rk*8}%`,'品阶加成','g','#f2b632'],rk&&['house',`居所 +${rk*5}`,'品阶加成','g','#7fcf7a'],rk&&['sword',`战力 +${rk*10}%`,'品阶加成','g','#bfe8ff']])}${nx?`<span class="vch y"${tipA(`晋升${TRANK[rk+1][0]}「${TRANK[rk+1][1]}」要满足下面几项`)}>${icon('flag','#f2b632')}晋升${TRANK[rk+1][0]}</span>`:''}${reqs}</div>`;
/* 数值卡 */
const tiles=`<div class="vtiles">${[
 vTile({ic:'body',c:'#e6c7a0',l:'弟子',v:`${t.disc}<small>/ ${cap}</small>`,bar:t.disc/cap,tip:'弟子干活上缴灵石，每人每次结算领 1 灵石俸禄。\n弟子居所升级、宗门品阶提高上限。'}),
 vTile({ic:'fruit',c:t.qy>=30?'#7fcf7a':'#ff8a7a',l:'气运',v:`${t.qy}<small>/ 100</small>`,bar:t.qy/100,bc:t.qy>=30?'':'#d9614f',cls:t.qy<30?'warn':'',tip:'气运 30 以下，弟子上缴打六折。\n祖师殿每次结算添气运；外敌得手、欠发俸禄会掉气运。'}),
 vTile({ic:'flag',c:'#f2b632',l:'声望',v:fmt(t.sw),tip:'每点声望每次结算带来 0.20 灵石香火。\n击退外敌、宗门战、吞并都涨声望；晋升品阶也看声望。'}),
 vTile({ic:'gem',c:'#7fd8ff',l:'灵脉',v:`${t.lm}<small> 阶</small>`,pips:[t.lm,6],bc:'#7fd8ff',tip:`灵脉阶数 ×3 是建筑等级上限（现 ${t.lm*3}）。\n占领灵脉、吞并宗门各 +1 阶。`}),
 vTile({ic:'book',c:'#c890ff',l:'传承',v:fmt(t.b.cangjing*5),tip:'藏经阁每级 +5。'}),
 vTile({ic:'sword',c:'#bfe8ff',l:'宗门战力',v:fmt(townPower(t)),tipk:'sv:tpow'}),
 `<div class="vt"${tipA(`天时三相轮转，每相 15 次结算。\n弟子上缴：平常 ×${n2(TIANSHI[0])}，灵潮 ×${n2(TIANSHI[1])}，灵气枯竭 ×${n2(TIANSHI[2])}。\n${TSN-t.tick%TSN} 次结算后转入「${PH[(ph+1)%3]}」。`)}><span class="vti">${icon('wheel',PHC[ph])}</span><span class="vtb"><small>天时</small><b style="color:${PHC[ph]}">${phase}</b>${skyChip(t)}<i class="vpip">${PH.map((n,i)=>`<i class="${i===ph?'on':''}" style="${i===ph?`background:${PHC[i]}`:''}"></i>`).join('')}</i></span></div>`
].join('')}</div>${qyWarnChips(t)}`;
/* 库银 */
const gold=vCard('coin','#f2b632','库银',`<span${tipA(f.net<0?`照这样可维持约 ${tFmt(g/(-f.net)*60)}`:'')}>约 ${h>=0?'+':''}${fmt(h)} / 小时</span>`,
 `<div class="vbig">${fmt(g)}</div><div data-tipk="sv:inc">${vFlow(f.inc,f.out,'每次结算')}</div>${t.owe?vChips([['seal','欠发俸禄','库银见底：气运每次 -3，暂停招募','r','#ff8a7a']]):g<f.out*10?vChips([['seal','暂停招新','库银不足 10 次俸禄，暂停招新弟子','y','#ffd76a']]):''}<div class="acts"><button class="btn sm" data-tgive="1000">拨款 1,000</button><button class="btn sm" data-tgive="10000">拨款 1 万</button><button class="btn sm" data-ttake="1">提取一半</button></div>`,
 `每 60 秒结算一次，产出进储物袋，灵石进宗门库银。\n弟子干活上缴灵石，每人每次领 1 灵石俸禄；升级建筑先用库银。\n入：弟子上缴、城池赋税、声望香火、附庸上缴。出：俸禄。`);
/* 供养 */
const gl=gyLv(t),gy=S.bt>=2?vCard('pill','#e98aa8','供养',gl?`每小时 ${fmt(gyCost(gl))}`:'',
 `<select id="gySel" aria-label="供养档位">${GYN.map((n,i)=>`<option value="${i}" ${i===gl?'selected':''}>${n}${i?`（每小时 ${fmt(gyCost(i))}）`:''}</option>`).join('')}</select>${vChips([['body',`产出 ×${GYM[gl]}`,'弟子产出倍率',gl?'g':'dim','#e6c7a0'],['pan',`守宗 +${pct(GYD[gl])}`,'防守加成',gl?'g':'dim','#c890ff'],['gear',`代劳 +${pct(GYE[gl])}`,'弟子代劳效率',gl?'g':'dim','#9fb8b0']])}`,
 '供养弟子提高产出、守宗和代劳效率。\n每次结算先扣库银，不够用你的灵石补，都不够自动降档。不供养时不耗灵石。')
 :vCard('pill','#e98aa8','供养','金丹起',`${vChips([['body','产出','金丹起可供养','dim','#e6c7a0'],['pan','守宗','','dim','#c890ff'],['gear','代劳','','dim','#9fb8b0']])}`,'金丹起可供养弟子，提高产出、守宗和代劳效率。','dim');
/* 守山：外敌 + 被夺之宗来犯 */
const left=FOE.every-t.tick%FOE.every,ep=foePow(t,t.ev+1),mp=townDef(t),I=S.ccInv,held=ccHeld();
let cc='';if(held){if(I){const ip=ccInvPow(I.v),rem=I.at-S.time;cc=`<div class="vsep"></div><div class="vrow">${vRing(rem<=0?1:1-rem/86400,rem<=0?'临门':rem<3600?Math.ceil(rem/60)+'分':Math.round(rem/3600)+'时',`${SECTM[I.v].n}来犯${rem<=0?'：已兵临山门':`：${tFmt(rem)}后`}\n守不住：封存一份这家的传承，被劫两成库银。`,'#e2483a')}<div class="grow">${vVs(mp,ip,'防守',SECTM[I.v].n,`你握有 ${held} 份夺来的传承，来犯战力随之提高`)}</div></div>`}else cc=`<div class="vsep"></div>${vChips([['seal','暂无宗门来犯',`握有 ${held} 份夺来的传承`,'g','#8fe0b0']])}`}
const def=vCard('pan','#c890ff','守山','',
 `<div class="vrow">${vRing(1-left/20,`${left}次`,`外敌每 20 次结算来一次，还有 ${left} 次（约 ${tFmt(left*60)}）。\n击退：声望 +5，得库银；失利：气运 -15，库银被劫两成。`)}<div class="grow">${vVs(mp,ep,'防守','外敌',`下一次外敌战力 ${fmt(ep)}${foePow(t,t.ev+2)>ep?'，每来一次强两成五':'，已到上限'}\n上限看宗主境界和宗门品阶，现在是 ${fmt(foePow(t,99))}`)}</div></div>${foeChips(t)}${cc}<label class="vrow" style="font-size:13px"><span>外敌来犯时</span><select id="pfSel"><option value="0" ${t.pfight?'':'selected'}>交给守宗弟子</option><option value="1" ${t.pfight?'selected':''}>亲自出手</option></select></label>`,
 '防守 = 宗门战力 × 加成 + 护山大阵 + 盟友助战。\n亲自出手时你的战力计入宗门战力。');
return `<h4>${esc(t.name)}</h4>${rank}${tiles}<div class="vgrid">${gold}${gy}${def}</div>`}

/* ---------- 宗门建筑：图标 + 等级条 + 效果 + 升级花费（图标） ---------- */
const TBIC={juchu:['house','#e6c7a0'],tianfeng:['herb','#7fcf7a'],kuangmai:['ore','#b8c4cc'],linchang:['log','#c9a24a'],dantang:['pill','#e98aa8'],qitang:['ingot','#f2b632'],cangjing:['book','#c890ff'],yanwu:['sword','#bfe8ff'],hushan:['pan','#c890ff'],zushi:['seal','#e2483a'],shoufeng:['paw','#f2b632'],kuidian:['puppet','#9fb8b0']};
function townBldg(t){const mx=t.lm*3;return `<div class="bldg">${TOWNB.map(b=>{const l=t.b[b.id],c=Math.round(300*1.7**l),mat=DONGMAT[Math.min(3,Math.floor(l/3))][0],q=5+l*3,top=l>=mx,[ic,cl]=TBIC[b.id]||['house','#7fd0b8'],okG=(t.gold||0)+S.gold>=c,okM=has(mat,q),I=ITEMS[mat];
return `<div class="bld ${top?'max':''}"><div class="bhd"${tipA(`${b.n}\n现在：${b.d(l)}${b.need&&l?`（需弟子 ${b.need*l}）`:''}${top?'':`\n下一级：${b.d(l+1)}`}${top?`\n已到灵脉上限 ${mx} 级，灵脉升阶后可再升`:''}`)}>${icon(ic,cl)}<b>${b.n}</b><em>${l} / ${mx}</em></div>${vPips(l,mx,top?'var(--gold)':'var(--jade)')}<div class="fx">${b.d(l)}</div><div class="ft">${top?vChips([['seal','已到上限','灵脉升阶后上限 +3','y','#ffd76a']]):`<span class="vch ${okG?'':'r'}"${tipA('先用库银，不够用你的灵石')}>${icon('coin','#f2b632')}${fmt(c)}</span><span class="vch ${okM?'':'r'}" data-tipk="item:${mat}">${icon(I.ic,I.c)}×${q}</span>`}${top?"":`<button class="btn sm" data-tup="${b.id}">升级</button>`}</div></div>`}).join('')}</div>`}

/* ---------- 洞府设施：同宗门建筑卡 ---------- */
function dongFac(d,mx){return `<div class="bldg">${DONG.map(f=>{const l=d.b[f.id]||0,k=dongCost(f,l);if(!l&&S.bt<(({zhentai:2,kuifang:3})[f.id]||0))return '';
if(f.g&&d.g<f.g)return `<div class="bld dim"${tipA(`每级：${f.d(1)}\n洞府升到${DONGG[f.g]}后可建`)}><div class="bhd">${icon(f.ic,'#7fd0b8')}<b>${f.n}</b><em>${DONGG[f.g]}</em></div>${vPips(0,mx)}<div class="fx tool">未建</div></div>`;
const top=l>=mx,ok=S.gold>=k.c&&k.it.every(([i,q])=>has(i,q));
return `<div class="bld ${top?'max':''}"><div class="bhd"${tipA(`${f.n}\n现在：${l?f.d(l):'未建'}${top?`\n已到当前品阶上限 ${mx} 级`:`\n下一级：${f.d(l+1)}`}`)}>${icon(f.ic,'#7fd0b8')}<b>${f.n}</b><em>${l} / ${mx}</em></div>${vPips(l,mx,top?'var(--gold)':'var(--jade)')}<div class="fx">${l?f.d(l):'<span class="tool">未建</span>'}</div><div class="ft">${top?vChips([['seal','已到上限','洞府品阶提高后上限提高','y','#ffd76a']]):`<span class="vch ${S.gold>=k.c?'':'r'}">${icon('coin','#f2b632')}${fmt(k.c)}</span>${k.it.map(([i,q])=>`<span class="vch ${has(i,q)?'':'r'}" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)}${has(i,q)?'':ITEMS[i].n}×${q}</span>`).join('')}<button class="btn sm pri" data-dup="${f.id}" ${ok?'':'disabled'}>${l?'升级':'建造'}</button>`}</div></div>`}).join('')}</div>`}

/* ---------- 秘境卡：天象、首破、宝箱、隐藏关、令符都改成带图标的标签，细节悬停看 ---------- */
function dgChips(d){const F=d.first.gf&&GFM[d.first.gf],got=S.dgc.firsts[d.id],hid=d.hidden&&L('shen')>=d.hidden.shen;
return `${chestChips(d)}${vChips([...d.afx.map(x=>['',AFX[x].n,AFX[x].d,'y']),d.seal?['','禁制','有禁制的秘境更凶险','r']:null,d.sect?['flag','宗门','宗门秘境，真传弟子以上可入','','#7fd0b8']:null])}<span class="vchips">${d.hidden?`<span class="vch ${hid?'g':'dim'}"${tipA(hid?'神识足以察觉此处的隐藏关卡':'碑文残缺，似乎还藏着什么……')}>${icon('eye',hid?'#c890ff':'#777')}${hid?'隐藏关':'？？？'}</span>`:''}${F?`<span class="vch ${got?'g':''}"${tipA(`首破得《${F.n}》${got?'（已得）':''}`)}>${icon('book','#c890ff')}首破${got?' ✓':''}</span>`:''}</span>${S.bt>=2?`<span class="dchs">${(TSDGS[d.id]||[]).map(b=>tsDch(b,'首破')).join('')}</span>`:''/* 没有特殊装备的秘境也留空行，同排才对得齐 */}<span class="vchips"><span class="vch"${tipA(`宝箱：${fmt(d.gold[0])}–${fmt(d.gold[1])} 灵石`)}>${icon('coin','#f2b632')}${fmt(d.gold[0])}–${fmt(d.gold[1])}</span></span><span class="dgls">${d.loot.map(l=>`<span class="dgl" data-tipk="item:${l[0]}">${icon(ITEMS[l[0]].ic,ITEMS[l[0]].c)}</span>`).join('')}</span>`}
const dgLf=d=>{const lf='lf'+(d.req+1),n=S.bank[lf]||0;return `<span class="vch ${n?'':'r'}" data-tipk="item:${lf}">${icon(ITEMS[lf].ic,ITEMS[lf].c)}${ITEMS[lf].n} ×${fmt(n)}</span>`};

/* ---------- 诸宗传承：顶部三张数值卡 ---------- */
function ccTop(t){const n=ccSects().length,held=ccHeld(),own=hasTown()&&S.sect.own,I=S.ccInv;let inv;
if(!own)inv=vTile({ic:'pan',c:'#777',l:'来犯',v:'无',sub:'没有自建宗门',tip:'没有自建宗门，不会被来犯'});
else if(!I||!held)inv=vTile({ic:'pan',c:'#c890ff',l:'来犯',v:'暂无',sub:`防守 ${fmt(townDef(t))}`});
else{const ep=ccInvPow(I.v),mp=townDef(t),rem=I.at-S.time;inv=`<div class="vt ${mp>=ep?'':'warn'}"${tipA(ccDefTxt(t))}>${vRing(rem<=0?1:1-rem/86400,rem<=0?'临门':rem<3600?Math.ceil(rem/60)+'分':Math.round(rem/3600)+'时','','#e2483a')}<span class="vtb"><small>${SECTM[I.v].n}来犯</small>${vVs(mp,ep,'防守','来犯')}</span></div>`}
return `<div class="vtiles cct">${vTile({ic:'flag',c:'#e2483a',l:'已夺宗门',v:`${n}<small>/ ${CCMAX}</small>`,pips:[Math.min(n,CCMAX),CCMAX],bc:'#e2483a',tip:rLife()?'一世最多夺五家，转世清空':'最多夺五家'})}${vTile({ic:'book',c:'#c890ff',l:'握有传承',v:`${held}<small> 份</small>`,tip:'每家三份：真传兵器谱、长老一招一方、宗主专属玩法'})}${inv}</div>`}
/* 玩法说明：右上角一个小标签，悬停看全文 */
const vInfo=s=>`<span class="vinfo"${tipA(s)}>玩法</span>`;
/* 把「a +1%，b +2%；开局 20 级」这类一句话拆成标签 */
const vSplit=(txt,cls)=>`<span class="vchips">${String(txt||'').split(/[；;，]\s*/).filter(Boolean).map(t=>`<span class="vch ${cls||''}">${t}</span>`).join('')}</span>`;

/* ---------- 账簿：数值卡 + 进出条形图（v0.105.0） ---------- */
/* 进出条：每行一个物品，正数向右青、负数向左红，按本组最大值缩放 */
function vRates(rows,unit){if(!rows.length)return '';const m=Math.max(...rows.map(r=>Math.abs(r.v)),1);
return `<div class="vrates">${rows.map(r=>{const w=Math.abs(r.v)/m*50;return `<div class="vrr"${r.tipk?` data-tipk="${r.tipk}"`:tipA(r.tip)}><span class="vrn">${r.h||''}<i>${r.n}</i></span><i class="vrb"><i class="${r.v<0?'neg':'pos'}" style="${r.v<0?`right:50%`:`left:50%`};width:${w.toFixed(1)}%"></i><s></s></i><b class="${r.v<0?'neg':'pos'}">${ph(r.v)}</b>${r.sub?`<span class="vch ${r.bad?'r':''}">${r.sub}</span>`:'<span></span>'}</div>`}).join('')}${unit?`<small class="tool vru">${unit}</small>`:''}</div>`}
const itH=k=>ITEMS[k]?icon(ITEMS[k].ic,ITEMS[k].c):'';
function ledRealV(){const R=ledRates();if(!R)return `<p class="tool">挂机满一分钟后开始统计（只算在线时间，离线收益另算）。</p>`;
const xs=Object.entries(R.xp).sort((x,y)=>y[1]-x[1]).slice(0,6),its=Object.entries(R.it).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).slice(0,8);
return `<div class="vtiles"${tipA(`最近 ${Math.round(R.min)} 分钟的实际变化折成每小时，主身、分身、傀儡、战斗都算在内。`)}>${vTile({ic:'coin',c:'#f2b632',l:'灵石 / 小时',v:ph(R.gold),cls:R.gold<0?'warn':''})}${R.kills?vTile({ic:'sword',c:'#ff9a7a',l:'斩妖 / 小时',v:n2(R.kills)}):''}${xs.map(([k,v])=>`<div class="vt"><span class="vti">${sysIcon(k)}</span><span class="vtb"><small>${SK[k]?SK[k].n:k}${k==='cult'?'修为':'经验'}</small><b>${ph(v)}</b></span></div>`).join('')}</div>${vRates(its.map(([k,v])=>({h:itH(k),n:itN(k),v,tipk:'item:'+k,sub:v<0&&S.bank[k]?`够 ${hrs2(S.bank[k]/-v)}`:'',bad:v<0&&S.bank[k]/-v<1})),'每小时')}`}
function ledCurV(){const a=S.act&&ALLACT[S.act.id],m=S.act&&S.act.sk==='combat'&&MONM[S.act.id];
if(m){const fs=S.fights.filter(f=>f.n===m.n),use=fs.length?fs:S.fights,t=use.length?use.reduce((s,f)=>s+f.t,0)/use.length:0;
 if(!t)return `<h4>正在斩${m.n}</h4><p class="tool">打完几只后这里会算出每小时收益。</p>`;
 const kph=3600/(t+1.2),gold=(m.gold[0]+m.gold[1])/2*kdGold(m),dm=1+dropK(m);let cv=0;const rows=dropSee(m).map(([id,p,q])=>{const v=p*dm*q*(1+killD(id))*kph;cv+=v*cultVal(id);return {h:itH(id),n:itN(id),v,tipk:'item:'+id,sub:cultVal(id)?`折修为 ${n2(v*cultVal(id))}`:''}});
 return `<h4>正在斩${m.n}</h4><div class="vtiles">${vTile({ic:'wheel',c:'#9fb8b0',l:'平均每场',v:`${t.toFixed(2)}<small> 秒</small>`,tip:`取最近 ${use.length} 场`})}${vTile({ic:'sword',c:'#ff9a7a',l:'只 / 小时',v:n2(kph)})}${vTile({ic:'coin',c:'#f2b632',l:'灵石 / 小时',v:ph(gold*kph)})}${cv?vTile({ic:'core',c:'#f2b632',l:'妖丹折修为',v:ph(cv),tip:'掉落的妖丹全部拿去炼化'}):''}</div>${vRates(rows,'掉落 · 每小时')}`}
if(!a)return '<p class="tool">现在待命。开始任意动作后，这里会算出它每小时的收益。</p>';
const d=dur(a),n=3600/d,f=a.sk==='alch'?burnP(a):0,rows=[];let lim=Infinity;
if(a.in)for(const k in a.in){const q=a.in[k]*n,hv=S.bank[k]||0;lim=Math.min(lim,hv/q);rows.push({h:itH(k),n:itN(k),v:-q,tipk:'item:'+k,sub:`够 ${hrs2(hv/q)}`,bad:hv/q<1})}
if(a.out)for(const k in a.out)rows.push({h:itH(k),n:itN(k),v:outE(a,k)*n*(1-f),tipk:'item:'+k,sub:f?`炸炉 ${pct(f)}`:''});
return `<h4>正在${actName(a)}</h4><div class="vtiles">${vTile({ic:'wheel',c:'#9fb8b0',l:'每次用时',v:`${d.toFixed(2)}<small> 秒</small>`})}${vTile({ic:'gear',c:'#9fb8b0',l:'次 / 小时',v:n2(n)})}<div class="vt"><span class="vti">${sysIcon(a.sk)}</span><span class="vtb"><small>${SK[a.sk].n}${a.sk==='cult'?'修为':'经验'} / 小时</small><b>${ph(xpGain(a)*n)}</b></span></div>${a.in?vTile({ic:'bag',c:'#c9a24a',l:'材料能撑',v:hrs2(lim),cls:lim<1?'warn':''}):''}${a.gear?vTile({ic:'robe',c:'#c890ff',l:'法宝 / 小时',v:n2(n)}):''}</div>${vRates(rows,'每小时')}${a.sk==='cult'&&a.in&&capStop()?vChips([['seal','修为已圆满，会自动停下','','y','#ffd76a']]):''}`}
/* 几成：按现在的招式、灵力见底之后能放出多少 */
const mpCheng=x=>x>=.995?'全部':x>=.95?'九成半':`${['不到一','一','二','三','四','五','六','七','八','九'][Math.floor(x*10+.001)]}成${x>=.1&&x*10%1>=.4&&x*10%1<.999?'半':''}`;
function mpBlockV(){const b=mpBudget();if(!b.ls.length)return '<p class="tool">没有装备耗灵的法术。</p>';
const r1=n2;
return `<div class="vtiles" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${vTile({ic:'wheel',c:'#e2483a',l:'全力放，每秒要',v:r1(b.sp)})}${vTile({ic:'gem',c:'#7fd8ff',l:'每秒回',v:r1(b.rg),sub:`上限 ${fmt(b.mx)}`})}${vTile({ic:'scroll',c:'#8fe0b0',l:'能放',v:mpCheng(b.out),bar:b.out,bc:'#7fb8f0',tip:'灵力见底之后，招式能放出的比例；放不出时用普通攻击垫着，顺序停在原处。\n满灵开打时能先全力放一阵。'})}</div><div class="vcard"${tipA('按当前招式配置估算，按出招顺序一轮一轮放。')}>${vFlow(b.rg,b.sp,'每秒净变化')}${vChips(b.ls.map(([nm,c])=>[`gem`,`${nm} ${n2(c)}`,'每次施放耗灵','','#7fd8ff']))}</div>`}

/* ---------- 技艺五项数值的图标（v0.157）：动作时间、双倍、收获量、经验、熟练度；全游戏写到这五样都用这一套 ---------- */
const BFN={t:'动作时间',d:'双倍',y:'收获量',x:'经验',m:'熟练度'};
const BFI={
/* 沙漏 */t:'<path d="M5 2.5h14M5 21.5h14" stroke="#c98f4a" stroke-width="2.6" stroke-linecap="round"/><path d="M7 4h10c0 4.2-3.6 5.6-3.6 8S17 15.8 17 20H7c0-4.2 3.6-5.6 3.6-8S7 8.2 7 4z" fill="#173c44" stroke="#8fd8ea" stroke-width="1.5"/><path d="M8.9 7.6h6.2c-.8 1.7-2.3 2.5-3.1 3.9-.8-1.4-2.3-2.2-3.1-3.9zM8.2 19.2c.3-2.6 2-3.7 3.8-4.7 1.8 1 3.5 2.1 3.8 4.7z" fill="#ffd97a"/>',
/* 两颗一样的灵珠叠着 */d:'<circle cx="15.3" cy="9" r="6.3" fill="#b0407e" stroke="#ffb3d6" stroke-width="1.4"/><circle cx="8.9" cy="14.8" r="6.8" fill="#e8649f" stroke="#ffd3e6" stroke-width="1.4"/><circle cx="6.9" cy="12.5" r="1.7" fill="#fff" opacity=".8"/><path d="M19 16.5v5.500M16.250 19.250h5.5" stroke="#ffe07a" stroke-width="2.2" stroke-linecap="round"/>',
/* 装满的竹篓 */y:'<circle cx="8" cy="8.2" r="3.2" fill="#8fdc7a"/><circle cx="15.8" cy="8" r="3.4" fill="#ff9a5a"/><circle cx="11.9" cy="5.6" r="3.3" fill="#ffd97a"/><path d="M3 10.5h18l-2.6 10.3a1.5 1.5 0 0 1-1.5 1.2H7.1a1.5 1.5 0 0 1-1.5-1.2z" fill="#a8743f"/><path d="M4.3 14.2h15.400M5.2 17.9h13.600M9 11l1 10.500M15 11l-1 10.5" stroke="#5c3a1c" stroke-width="1.2"/><path d="M2.6 10.5h18.8" stroke="#d9a868" stroke-width="2.2" stroke-linecap="round"/>',
/* 往上升的箭头叠两层 */x:'<path d="M12 2l8.5 8.6h-4.7v3.6H8.2v-3.6H3.5z" fill="#6fe0a8" stroke="#1f6a4e" stroke-width="1.1" stroke-linejoin="round"/><path d="M8.2 16.3h7.6v2H8.2zM8.2 20h7.6v2H8.2z" fill="#6fe0a8"/>',
/* 一圈圈的年轮，做得越久圈越多 */m:'<circle cx="12" cy="12" r="10" fill="#3a3470" stroke="#a8a0ff" stroke-width="1.6"/><circle cx="12" cy="12" r="6.2" fill="none" stroke="#c4bfff" stroke-width="1.6"/><circle cx="12" cy="12" r="2.6" fill="#ffe07a"/><path d="M12 2v3.8" stroke="#ffe07a" stroke-width="2" stroke-linecap="round"/>'};
const bfi=k=>`<svg class="bfi" viewBox="0 0 24 24" role="img" aria-label="${BFN[k]}">${BFI[k]}</svg>`;
/* 双倍、收获量：修行四门没有产出，不算 */
const bfDbl=k=>NOOUT.includes(k)?0:B['dbl_'+k]||0;
const bfYld=k=>NOOUT.includes(k)?0:(k==='farm'?B.farm||0:0)+(B['yld_'+k]||0);
/* 一组加成写成「图标 名字 数值」：说明里只属于这一门，不再重复技艺名 */
const bfFx=o=>Object.entries(o).map(([k,v])=>{const p=k.split('_')[0];return p==='xp'?`${bfi('x')}经验 +${pct(v)}`:p==='spd'?`${bfi('t')}速度 +${pct(v)}`:p==='cut'?`${bfi('t')}间隔 -${pct(v)}`:p==='cuts'?`${bfi('t')}每次 -${n2(v)} 秒`:p==='dbl'?`${bfi('d')}双倍 +${pct(v)}`:p==='yld'?`${bfi('y')}收获量 +${pct(v)}`:p==='low'?`${bfi('y')}${k==='low_farm'?'每次多收':'低阶产物每次'} +${n2(v)} ${k==='low_farm'?'株':'件'}`:''}).join(' ');
/* 技艺页头的一排徽章（熟练度是每个动作各自的，只写在动作卡上，C：「不用总的熟练度」）：图标、名字、数字；没有加成的灰着；悬停列来源 */
function bfRow(k){const it=(i,v,on,tip)=>`<span class="bfb${on?'':' off'}" ${tip?`data-tipk="${tip}"`:''}>${bfi(i)}<span><small>${k==='cult'&&i==='x'?'修为':BFN[i]}</small><b>${v}</b></span></span>`;
 const r=SX.spd(k).real,cs=cutS(k),lw=B['low_'+k]||0,xm=xpMul(k)*aidXk(k),d=bfDbl(k),y=bfYld(k),noOut=['cult','ti','fa','shen'].includes(k);
 return `<div class="bfrow">${it('t',[cs?`-${n2(cs)} 秒`:'',r>1?'-'+pct(1-1/r):r<1?'+'+pct(1/r-1):''].filter(Boolean).join(' ')||'无加成',r!==1||cs>0,'bft:'+k)}${noOut?'':it('d',d?pct(d):'无加成',d>0,'st:dbl:'+k)+it('y',[lw?`+${n2(lw)} ${k==='farm'?'株':'件'}`:'',y?'+'+pct(y):''].filter(Boolean).join(' ')||'无加成',y>0||lw>0,'st:yld:'+k)}${it('x','×'+xm.toFixed(2),xm!==1,'st:xp:'+k)}</div>`}
