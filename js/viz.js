/* ===================== 图形化小部件（v0.104.0） =====================
   把「一串说明文字」换成带图标的数值卡、进度条、对比条、倒计时环、效果标签。
   说明一律放进 data-tip（悬停 / 手机长按看），不在页面上直写。 */
const tipA=s=>s?` data-tip="${String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}"`:'';
/* 数值卡：图标 + 小标题 + 大数字，可带一条细进度条或若干格 */
function vTile(o){const p=o.bar!=null?clamp(o.bar,0,1):null;
return `<div class="vt ${o.cls||''}"${tipA(o.tip)}><span class="vti">${icon(o.ic,o.c)}</span><span class="vtb"><small>${o.l}</small><b>${o.v}</b>${o.sub?`<em>${o.sub}</em>`:''}${p!=null?`<i class="vbar"><i style="width:${(p*100).toFixed(1)}%;${o.bc?`background:${o.bc}`:''}"></i></i>`:''}${o.pips?vPips(o.pips[0],o.pips[1],o.bc):''}</span></div>`}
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
return `<div class="vflow"><div class="vfr in"><span>入</span><i><i style="width:${(inc/m*100).toFixed(1)}%"></i></i><b>+${fmt(inc)}</b></div><div class="vfr out"><span>出</span><i><i style="width:${(out/m*100).toFixed(1)}%"></i></i><b>-${fmt(out)}</b></div><div class="vnet ${net>=0?'up':'dn'}">${net>=0?'▲':'▼'} ${net>=0?'+':''}${fmt(net)}<small>${unit||''}</small></div></div>`}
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
 vTile({ic:'flag',c:'#f2b632',l:'声望',v:fmt(t.sw),tip:'每点声望每次结算带来 0.2 灵石香火。\n击退外敌、宗门战、吞并都涨声望；晋升品阶也看声望。'}),
 vTile({ic:'gem',c:'#7fd8ff',l:'灵脉',v:`${t.lm}<small> 阶</small>`,pips:[t.lm,6],bc:'#7fd8ff',tip:`灵脉阶数 ×3 是建筑等级上限（现 ${t.lm*3}）。\n占领灵脉、吞并宗门各 +1 阶。`}),
 vTile({ic:'book',c:'#c890ff',l:'传承',v:fmt(t.b.cangjing*5),tip:'藏经阁每级 +5。'}),
 vTile({ic:'sword',c:'#bfe8ff',l:'宗门战力',v:fmt(townPower(t)),tip:`演武场、弟子、核心弟子、守山灵兽合计，再乘理念、品阶、镇宗之宝加成${t.pfight?'；含宗主亲自出手':''}。\n占领疆域、宗门战、守山都看它。`}),
 `<div class="vt"${tipA(`天时三相轮转，每相 15 次结算。\n弟子上缴：平常 ×1，灵潮 ×1.5，灵气枯竭 ×0.7。\n${15-t.tick%15} 次结算后转入「${PH[(ph+1)%3]}」。`)}><span class="vti">${icon('wheel',PHC[ph])}</span><span class="vtb"><small>天时</small><b style="color:${PHC[ph]}">${phase}</b><i class="vpip">${PH.map((n,i)=>`<i class="${i===ph?'on':''}" style="${i===ph?`background:${PHC[i]}`:''}"></i>`).join('')}</i></span></div>`
].join('')}</div>`;
/* 库银 */
const gold=vCard('coin','#f2b632','库银',`<span${tipA(f.net<0?`照这样可维持约 ${tFmt(g/(-f.net)*60)}`:'')}>约 ${h>=0?'+':''}${fmt(h)} / 小时</span>`,
 `<div class="vbig">${fmt(g)}</div>${vFlow(f.inc,f.out,'每次结算')}${t.owe?vChips([['seal','欠发俸禄','库银见底：气运每次 -3，暂停招募','r','#ff8a7a']]):g<f.out*10?vChips([['seal','暂停招新','库银不足 10 次俸禄，暂停招新弟子','y','#ffd76a']]):''}<div class="acts"><button class="btn sm" data-tgive="1000">拨款 1,000</button><button class="btn sm" data-tgive="10000">拨款 1 万</button><button class="btn sm" data-ttake="1">提取一半</button></div>`,
 `每 60 秒结算一次，产出进储物袋，灵石进宗门库银。\n弟子干活上缴灵石，每人每次领 1 灵石俸禄；升级建筑先用库银。\n入：弟子上缴、城池赋税、声望香火、附庸上缴。出：俸禄。`);
/* 供养 */
const gl=gyLv(t),gy=S.bt>=2?vCard('pill','#e98aa8','供养',gl?`每小时 ${fmt(gyCost(gl))}`:'',
 `<select id="gySel" aria-label="供养档位">${GYN.map((n,i)=>`<option value="${i}" ${i===gl?'selected':''}>${n}${i?`（每小时 ${fmt(gyCost(i))}）`:''}</option>`).join('')}</select>${vChips([['body',`产出 ×${GYM[gl]}`,'弟子产出倍率',gl?'g':'dim','#e6c7a0'],['pan',`守宗 +${pct(GYD[gl])}`,'防守加成',gl?'g':'dim','#c890ff'],['gear',`代工 +${pct(GYE[gl])}`,'弟子代工效率',gl?'g':'dim','#9fb8b0']])}`,
 '供养弟子提高产出、守宗和代工效率。\n每次结算先扣库银，不够用你的灵石补，都不够自动降档。不供养时不耗灵石。')
 :vCard('pill','#e98aa8','供养','金丹起',`${vChips([['body','产出','金丹起可供养','dim','#e6c7a0'],['pan','守宗','','dim','#c890ff'],['gear','代工','','dim','#9fb8b0']])}`,'金丹起可供养弟子，提高产出、守宗和代工效率。','dim');
/* 守山：外敌 + 被夺之宗来犯 */
const left=20-t.tick%20,ep=Math.round(80*1.25**(t.ev+1)*(tSite(t)==='dao'?.8:1)),mp=townDef(t),I=S.ccInv,held=ccHeld();
let cc='';if(held){if(I){const ip=ccInvPow(I.v),rem=I.at-S.time;cc=`<div class="vsep"></div><div class="vrow">${vRing(rem<=0?1:1-rem/86400,rem<=0?'临门':rem<3600?Math.ceil(rem/60)+'分':Math.round(rem/3600)+'时',`${SECTM[I.v].n}来犯${rem<=0?'：已兵临山门':`：${tFmt(rem)}后`}\n守不住：封存一份这家的传承，被劫两成库银。`,'#e2483a')}<div class="grow">${vVs(mp,ip,'防守',SECTM[I.v].n,`你握有 ${held} 份夺来的传承，来犯战力随之提高`)}</div></div>`}else cc=`<div class="vsep"></div>${vChips([['seal','暂无宗门来犯',`握有 ${held} 份夺来的传承`,'g','#8fe0b0']])}`}
const def=vCard('pan','#c890ff','守山','',
 `<div class="vrow">${vRing(1-left/20,`${left}次`,`外敌每 20 次结算来一次，还有 ${left} 次（约 ${tFmt(left*60)}）。\n击退：声望 +5，得库银；失利：气运 -15，库银被劫两成。`)}<div class="grow">${vVs(mp,ep,'防守','外敌',`下一次外敌战力约 ${fmt(ep)}，每来一次强两成五`)}</div></div>${cc}<label class="vrow" style="font-size:13px"><span>外敌来犯时</span><select id="pfSel"><option value="0" ${t.pfight?'':'selected'}>交给守宗弟子</option><option value="1" ${t.pfight?'selected':''}>亲自出手</option></select></label>`,
 '防守 = 宗门战力 × 加成 + 护山大阵 + 盟友助战。\n亲自出手时你的战力计入宗门战力。');
return `<h4>${esc(t.name)}</h4>${rank}${tiles}<div class="vgrid">${gold}${gy}${def}</div>`}

/* ---------- 宗门建筑：图标 + 等级条 + 效果 + 升级花费（图标） ---------- */
const TBIC={juchu:['house','#e6c7a0'],tianfeng:['herb','#7fcf7a'],kuangmai:['ore','#b8c4cc'],linchang:['log','#c9a24a'],dantang:['pill','#e98aa8'],qitang:['ingot','#f2b632'],cangjing:['book','#c890ff'],yanwu:['sword','#bfe8ff'],hushan:['pan','#c890ff'],zushi:['seal','#e2483a'],shoufeng:['paw','#f2b632'],kuidian:['puppet','#9fb8b0']};
function townBldg(t){const mx=t.lm*3;return `<div class="bldg">${TOWNB.map(b=>{const l=t.b[b.id],c=Math.round(300*1.7**l),mat=DONGMAT[Math.min(3,Math.floor(l/3))][0],q=5+l*3,top=l>=mx,[ic,cl]=TBIC[b.id]||['house','#7fd0b8'],okG=(t.gold||0)+S.gold>=c,okM=has(mat,q),I=ITEMS[mat];
return `<div class="bld ${top?'max':''}"><div class="bhd"${tipA(`${b.n}\n现在：${b.d(l)}${b.need&&l?`（需弟子 ${b.need*l}）`:''}${top?'':`\n下一级：${b.d(l+1)}`}${top?`\n已到灵脉上限 ${mx} 级，灵脉升阶后可再升`:''}`)}>${icon(ic,cl)}<b>${b.n}</b><em>${l} / ${mx}</em></div>${vPips(l,mx,top?'var(--gold)':'var(--jade)')}<div class="fx">${b.d(l)}</div><div class="ft">${top?vChips([['seal','已到上限','灵脉升阶后上限 +3','y','#ffd76a']]):`<span class="vch ${okG?'':'r'}"${tipA('先用库银，不够用你的灵石')}>${icon('coin','#f2b632')}${fmt(c)}</span><span class="vch ${okM?'':'r'}" data-tipk="item:${mat}">${icon(I.ic,I.c)}×${q}</span>`}${top?"":`<button class="btn sm" data-tup="${b.id}">升级</button>`}</div></div>`}).join('')}</div>`}

/* ---------- 洞府设施：同宗门建筑卡 ---------- */
function dongFac(d,mx){return `<div class="bldg">${DONG.map(f=>{const l=d.b[f.id]||0,k=dongCost(f,l);
if(f.g&&d.g<f.g)return `<div class="bld dim"${tipA(`每级：${f.d(1)}\n洞府升到${DONGG[f.g]}后可建`)}><div class="bhd">${icon(f.ic,'#7fd0b8')}<b>${f.n}</b><em>${DONGG[f.g]}</em></div>${vPips(0,mx)}<div class="fx tool">未建</div></div>`;
const top=l>=mx,ok=S.gold>=k.c&&k.it.every(([i,q])=>has(i,q));
return `<div class="bld ${top?'max':''}"><div class="bhd"${tipA(`${f.n}\n现在：${l?f.d(l):'未建'}${top?`\n已到当前品阶上限 ${mx} 级`:`\n下一级：${f.d(l+1)}`}`)}>${icon(f.ic,'#7fd0b8')}<b>${f.n}</b><em>${l} / ${mx}</em></div>${vPips(l,mx,top?'var(--gold)':'var(--jade)')}<div class="fx">${l?f.d(l):'<span class="tool">未建</span>'}</div><div class="ft">${top?vChips([['seal','已到上限','洞府品阶提高后上限提高','y','#ffd76a']]):`<span class="vch ${S.gold>=k.c?'':'r'}">${icon('coin','#f2b632')}${fmt(k.c)}</span>${k.it.map(([i,q])=>`<span class="vch ${has(i,q)?'':'r'}" data-tipk="item:${i}">${icon(ITEMS[i].ic,ITEMS[i].c)}×${q}</span>`).join('')}<button class="btn sm pri" data-dup="${f.id}" ${ok?'':'disabled'}>${l?'升级':'建造'}</button>`}</div></div>`}).join('')}</div>`}

/* ---------- 秘境卡：天象、首通、宝箱、隐藏关、令符都改成带图标的标签，细节悬停看 ---------- */
function dgChips(d){const lf='lf'+(d.req+1),n=S.bank[lf]||0,F=d.first.gf&&GFM[d.first.gf],got=S.dgc.firsts[d.id],hid=d.hidden&&L('shen')>=d.hidden.shen;
return `<div class="dgc">${vChips(d.afx.map(x=>['',AFX[x].n,AFX[x].d,'y']))}<span class="vchips">${F?`<span class="vch ${got?'g':''}"${tipA(`首通得《${F.n}》${got?'（已得）':''}`)}>${icon('book','#c890ff')}首通${got?' ✓':''}</span>`:''}<span class="vch"${tipA(`宝箱：${fmt(d.gold[0])}–${fmt(d.gold[1])} 灵石`)}>${icon('coin','#f2b632')}${fmt(d.gold[0])}–${fmt(d.gold[1])}</span>${d.loot.map(l=>`<span class="dgl" data-tipk="item:${l[0]}">${icon(ITEMS[l[0]].ic,ITEMS[l[0]].c)}</span>`).join('')}</span><span class="vchips">${d.hidden?`<span class="vch ${hid?'g':'dim'}"${tipA(hid?'神识足以察觉此处的隐藏关卡':'碑文残缺，似乎还藏着什么……')}>${icon('eye',hid?'#c890ff':'#777')}${hid?'隐藏关':'？？？'}</span>`:''}<span class="vch ${n?'':'r'}" data-tipk="item:${lf}">${icon(ITEMS[lf].ic,ITEMS[lf].c)}${ITEMS[lf].n} ×${fmt(n)}</span></span></div>`}

/* ---------- 诸宗传承：顶部三张数值卡 ---------- */
function ccTop(t){const n=ccSects().length,held=ccHeld(),own=hasTown()&&S.sect.own,I=S.ccInv;let inv;
if(!own)inv=vTile({ic:'pan',c:'#777',l:'来犯',v:'无',sub:'没有自建宗门',tip:'没有自建宗门，不会被来犯'});
else if(!I||!held)inv=vTile({ic:'pan',c:'#c890ff',l:'来犯',v:'暂无',sub:`防守 ${fmt(townDef(t))}`});
else{const ep=ccInvPow(I.v),mp=townDef(t),rem=I.at-S.time;inv=`<div class="vt ${mp>=ep?'':'warn'}"${tipA(ccDefTxt(t))}>${vRing(rem<=0?1:1-rem/86400,rem<=0?'临门':rem<3600?Math.ceil(rem/60)+'分':Math.round(rem/3600)+'时','','#e2483a')}<span class="vtb"><small>${SECTM[I.v].n}来犯</small>${vVs(mp,ep,'防守','来犯')}</span></div>`}
return `<div class="vtiles cct">${vTile({ic:'flag',c:'#e2483a',l:'已夺宗门',v:`${n}<small>/ ${CCMAX}</small>`,pips:[Math.min(n,CCMAX),CCMAX],bc:'#e2483a',tip:'一世最多夺五家，转世清空'})}${vTile({ic:'book',c:'#c890ff',l:'握有传承',v:`${held}<small> 份</small>`,tip:'每家三份：真传兵器谱、长老一招一方、宗主专属玩法'})}${inv}</div>`}
/* 玩法说明：右上角一个小标签，悬停看全文 */
const vInfo=s=>`<span class="vinfo"${tipA(s)}>？ 玩法</span>`;
/* 把「a +1%，b +2%；开局 20 级」这类一句话拆成标签 */
const vSplit=(txt,cls)=>`<span class="vchips">${String(txt||'').split(/[；;，]\s*/).filter(Boolean).map(t=>`<span class="vch ${cls||''}">${t}</span>`).join('')}</span>`;
