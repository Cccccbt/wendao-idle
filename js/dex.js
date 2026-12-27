/* v0.125.0 物品图鉴：见闻录的一个标签。全部物品和法宝按类别摆成图标格，没得到过的只给剪影和大致来处；
   数量与「收集 · 物品」同一口径（ITEMS + GEAR）。首次获得记在 S.meta.itf（core.js cxSee） */
let CXPG='sum';
const DEX={cat:'all',st:'all',q:'',pg:0},DEXN=60;
const DEXC=['灵草','灵木','矿石','炼材','妖材','丹药','符箓','阵盘','灵田','秘籍','图谱','珍宝','兵器','防具','饰品','珍藏'];
const DEXI={灵草:['herb','#7fcf7a'],灵木:[SK.wood.ic,'#b98a5a'],矿石:['ore','#9fb8c8'],炼材:['ingot','#d98a5a'],妖材:['paw','#d9b07a'],丹药:['pill','#e98aa8'],符箓:['fu','#e8c56a'],阵盘:['pan','#c890ff'],灵田:['field','#8fe0b0'],秘籍:['book','#7fb8f0'],图谱:['slip','#c890ff'],珍宝:['coin','#f2b632'],兵器:['sword','#9fd0ff'],防具:['body','#8fc0a0'],饰品:['fruit','#7fd0b8'],珍藏:['seal','#f2d36b']};
let DEXL=null;
/* 键：物品 id，法宝前面加 g_，与见闻录一致 */
const dexOn=id=>!ITEMS[id].old||dexGot(id);/* 退场的旧物只有得过的才列 */
function dexList(){const cut=L=>L.filter(x=>(!x.i||dexOn(x.i))&&!(x.g&&GEAR[x.g].old&&!dexGot(x.k))/* 下架的旧装没有来路了，没得到过的不列 */&&cxOk((x.g?'g:':'i:')+(x.g||x.i),dexGot(x.k)));/* 没得到过的只列本境界得得到的 */if(DEXL)return cut(DEXL);const L=[];
 for(const id in ITEMS){let c=itemCat(id);if(c!=='秘籍'&&/^(pu_|df_|zt_|ccf_|cb_|k_)/.test(id))c='图谱';L.push({k:id,i:id,c:DEXC.includes(c)?c:'珍宝',o:ITEMS[id].v||0,n:ITEMS[id].n})}
 for(const b in GEAR){const G=GEAR[b],c=isZC(b)?'珍藏':G.slot==='weapon'?'兵器':['armor','head','hand','feet','back'].includes(G.slot)?'防具':'饰品';L.push({k:'g_'+b,g:b,c,o:(G.tier||0)*10,n:G.n})}
 const ci=c=>DEXC.indexOf(c);L.sort((a,b)=>ci(a.c)-ci(b.c)||a.o-b.o);return cut(DEXL=L)}
const dexGot=k=>!!S.meta.codex.items[k];
/* 手上有、见闻录却没记的（老存档），打开图鉴时补上，不写日期 */
function dexSync(){const c=S.meta.codex.items;let n=0;Object.keys(S.bank).forEach(k=>{if(ITEMS[k]&&S.bank[k]>0&&!c[k]){c[k]=1;n++}});S.gear.forEach(g=>{if(GEAR[g.b]&&!c['g_'+g.b]){c['g_'+g.b]=1;n++}});return n}
/* 来处：没得到过时不说穿名字，只给门路 */
function dexSrc(x,got){if(x.g&&isZC(x.g))return [zcSrc(x.g)];const id=(x.g?'g:':'i:')+(x.g||x.i),es=((MAI.i||{})[id]||[]).map(e=>e.t).sort((a,b)=>maiSrcRank(a)-maiSrcRank(b)),out=[];
 es.forEach(t=>{const N=MAI.n[t];let s;if(N.k==='a'){const a=ALLACT[N.x];s=got?`${SK[a.sk].n} · ${actName(a)}`:`${SK[a.sk].n} ${a.lv} 级`}
  else if(N.k==='m'||N.k==='y'){const mp=MAPS.find(q=>[...q.mons,q.boss].includes(N.x));s=maiSeen(t)?`斩${maiName(t)}`:mp?`斩妖 · ${mp.n}`:'斩妖王'}
  else if(N.k==='c')s='灵田';else if(N.k==='b')s=maiSeen(t)?maiName(t):'灵兽副产物';else if(N.k==='q')s=maiSeen(t)?maiName(t):'奇缘';else s=maiName(t);
  if(s&&!out.includes(s))out.push(s)});
 return out.length?out:['机缘']}
const dexFirst=k=>{const f=(S.meta.itf||{})[k]||(k.startsWith('g_')&&(z=>z&&[z.t,z.bt])((S.meta.zcs||{})[k.slice(2)]));return f?`${new Date(f[0]).toLocaleDateString('zh-CN')} · ${f[2]?`第 ${f[2]} 世 `:''}${REALMS[f[1]]?REALMS[f[1]].n:''}`:'早先得到'};
const dexBy=k=>dexList().find(x=>x.k===k);
TIPS.dex=k=>{const x=dexBy(k);if(!x)return '';const got=dexGot(k),src=dexSrc(x,got);
 if(!got)return tpH('？？？',`${x.c} · 未得到`)+src.slice(0,3).map((s,i)=>tpR(i?'':'来处',s)).join('')+(src.length>3?tpP(`另有 ${src.length-3} 处`,'dim'):'');
 const ft=tpR('首次获得',dexFirst(k));if(x.i){const h=TIPS.item(x.i),i=h.indexOf('</div>')+6;return h.slice(0,i)+ft+h.slice(i)}
 const G=GEAR[x.g],n=S.gear.filter(g=>g.b===x.g).length,st=[['atk','攻击'],['def','防御'],['hp','气血'],['mp','灵力']].filter(([a])=>G[a]),fx=G.fx||G.yb;
 return tpH(`${gArtIc(x.g)} ${G.n}`,n?`已有 ${n} 件`:'手上没有')+ft+tpR('部位',`${GSLOTN[G.slot]} · ${G.tier||1} 阶`)+st.map(([a,b])=>tpR(b,fmt(G[a]))).join('')+(fx&&Object.keys(fx).length?tpP(fxText(fx)):'')+tpR('来处',src.slice(0,2).join('、'))};
function dexTile(x){const got=dexGot(x.k),ic=x.g?gArtIc(x.g):icon(ITEMS[x.i].ic,ITEMS[x.i].c),id=(x.g?'g:':'i:')+(x.g||x.i),go=got&&MAI.ok&&MAI.n[id],t=go?'button':'div';
 return `<${t} class="dxt${got?'':' no'}${x.c==='珍藏'?' zc':''}" data-tipk="dex:${x.k}"${go?` data-mai="${id}"`:''} aria-label="${got?x.n:'未得到的'+x.c}"><span class="dxi">${ic}</span><b>${got?x.n:'？？？'}</b></${t}>`}
function dexGrid(){const q=DEX.q.trim(),L=dexList().filter(x=>(DEX.cat==='all'||x.c===DEX.cat)&&(DEX.st==='all'||(DEX.st==='got')===dexGot(x.k))&&(!q||(dexGot(x.k)&&x.n.includes(q)))),P=Math.max(1,Math.ceil(L.length/DEXN));DEX.pg=clamp(DEX.pg,0,P-1);
 const pg=P>1?`<div class="dxp"><button data-dxp="-1" aria-label="上一页" ${DEX.pg?'':'disabled'}>${chev('lt')}</button><span>${DEX.pg+1} / ${P}</span><button data-dxp="1" aria-label="下一页" ${DEX.pg<P-1?'':'disabled'}>${chev('rt')}</button></div>`:'';
 return L.length?`<div class="dxg">${L.slice(DEX.pg*DEXN,(DEX.pg+1)*DEXN).map(dexTile).join('')}</div>${pg}`:`<p class="empty">${q?'已得的物品里没有叫这个名字的。':DEX.st==='got'?'这一类还没有得到过。':'这一类已经集齐。'}</p>`}
function vDex(){const L=dexList(),by={};L.forEach(x=>{const b=by[x.c]=by[x.c]||[0,0];b[1]++;if(dexGot(x.k))b[0]++});const n=L.filter(x=>dexGot(x.k)).length;
 const chip=(k,nm,a,b,ic)=>`<button class="dxc${DEX.cat===k?' on':''}${a===b?' full':''}" data-dxc="${k}"><span>${ic}${nm}</span><small>${a}/${b}</small><i style="width:${a/b*100}%"></i></button>`;
 return `<div class="fig dxh"><div class="row"><h3>物品图鉴</h3><b>${n} / ${L.length}</b></div>${bar(n/L.length*100)}<div class="dxcs">${chip('all','全部',n,L.length,icon('bag','#7fd0b8'))}${DEXC.filter(c=>by[c]).map(c=>chip(c,c,by[c][0],by[c][1],icon(...DEXI[c]))).join('')}</div>
<div class="dxf"><span class="seg">${[['all','全部'],['got','已得'],['no','未得']].map(([k,t])=>`<button class="${DEX.st===k?'on':''}" data-dxs="${k}">${t}</button>`).join('')}</span><input id="dxq" type="search" placeholder="搜已得物品" aria-label="搜已得物品" autocomplete="off" maxlength="12"></div></div><div id="dxr">${dexGrid()}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cxpg],[data-dxc],[data-dxs],[data-dxp]');if(!b)return;const d=b.dataset;
 if(d.cxpg){CXPG=d.cxpg;scrollTo({top:0})}else if(d.dxc){DEX.cat=DEX.cat===d.dxc?'all':d.dxc;DEX.pg=0}else if(d.dxs){DEX.st=d.dxs;DEX.pg=0}else if(d.dxp){DEX.pg+=+d.dxp;const r=$('#dxr');if(r&&r.getBoundingClientRect().top<0)r.scrollIntoView()}force=dirty=true});
document.addEventListener('input',e=>{if(e.target.id!=='dxq')return;DEX.q=e.target.value;DEX.pg=0;const r=$('#dxr');if(r)setH(r,dexGrid())});
