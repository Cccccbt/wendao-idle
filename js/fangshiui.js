/* ===================== 坊市页面与夜市街场景（规格 52，v0.197.0） =====================
   场景画六个摊位，一摊一张收购单：气泡里是要的东西，备齐了摊位亮灯；点摊位跳到它的卡片。
   下面依次是六张收购单、声望换、自动卖出。样图和画法来自生产设计线程（夜市街）。 */
/* 六家的主色、暗色、徽记 */
const FAIRF={'丹鼎谷':['#3f9a62','#2b6e45','alch'],'天剑阁':['#4a7fc4','#325a90','forge'],'万符门':['#c8962e','#8f6a1c','fu'],'御灵山':['#c4683a','#8c4524','yushou'],'散修联盟':['#8a62c8','#5f4192','combat'],'青岚宗':['#2f9a9a','#1f6c70','herb']};
/* 小图标：声望、灵石、锁、沙漏、备齐、排队、交付、钱箱、涨跌 */
const fsv=(b,c='')=>`<svg class="mi ${c}" viewBox="0 0 24 24" aria-hidden="true">${b}</svg>`;
const FI={rep:fsv('<path d="M7 2h10l-1.5 6h-7z" fill="#c8402f"/><path d="M9.6 2h4.8l-.8 6h-3.2z" fill="#f0d9a0"/><circle cx="12" cy="15" r="7" fill="#f2b632"/><circle cx="12" cy="15" r="5" fill="none" stroke="#a8701a" stroke-width="1.2"/><path d="M12 11.6l1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z" fill="#8a5210"/>'),
stone:fsv('<path d="M12 1.6l6 6.4-6 14-6-14z" fill="#7fe0c0"/><path d="M6 8h12M12 1.6V22" stroke="#fff9" stroke-width="1"/>'),
lock:fsv('<rect x="5" y="10.5" width="14" height="10" rx="2" fill="#f2b632"/><path d="M8 10.5V7.5a4 4 0 018 0v3" fill="none" stroke="#f2b632" stroke-width="2.2"/><circle cx="12" cy="15.4" r="1.7" fill="#4a3208"/>'),
unlock:fsv('<rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10.5V7.5a4 4 0 017.6-1.6" fill="none" stroke="currentColor" stroke-width="1.8"/>'),
glass:fsv('<path d="M6 2.5h12M6 21.5h12" stroke="#d9b07a" stroke-width="2.2" stroke-linecap="round"/><path d="M7.5 3.5h9c0 5-3 6-3 8.5s3 3.5 3 8.5h-9c0-5 3-6 3-8.5s-3-3.5-3-8.5z" fill="#cfe8ff33" stroke="#d9b07a" stroke-width="1.3"/><path d="M9 19.5c.5-2.5 2-3.5 3-4.5 1 1 2.5 2 3 4.5zM9.5 7h5L12 10.5z" fill="#f2b632"/>'),
tick:fsv('<circle cx="12" cy="12" r="10" fill="#2f8f63"/><path d="M7 12.5l3.5 3.5L17 8.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'),
queue:fsv('<rect x="4" y="3" width="13" height="18" rx="2" fill="#7fd0b8"/><path d="M7 7.5h7M7 11.5h7M7 15.5h4" stroke="#0e3a34" stroke-width="1.7" stroke-linecap="round"/><circle cx="18" cy="17.5" r="5" fill="#0e3a34" stroke="#7fd0b8" stroke-width="1.3"/><path d="M18 15v5M15.5 17.5h5" stroke="#7fd0b8" stroke-width="1.7" stroke-linecap="round"/>'),
hand:fsv('<path d="M3 13l5-4h6l3 2.5h4v7h-4.5L12 21l-9-3z" fill="#5a3a0a"/><path d="M12 1.5l4.5 3.5L12 9 7.5 5z" fill="#1f7a63"/>'),
chest:fsv('<path d="M3 11c0-6 18-6 18 0z" fill="#b9793a"/><rect x="3" y="11" width="18" height="9" rx="1" fill="#8a5424"/><path d="M3 11h18" stroke="#f2b632" stroke-width="1.8"/><rect x="10" y="9" width="4" height="5" rx="1" fill="#f2b632"/>'),
up:fsv('<path d="M12 4l7 8h-4.5v8h-5v-8H5z" fill="#ff7a5a"/>'),down:fsv('<path d="M12 20l7-8h-4.5V4h-5v8H5z" fill="#6fb8ff"/>'),chev:fsv('<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>')};
const fEmb=f=>{const k=FAIRF[f][2];return k==='combat'?icon('cross','#e8dcff'):icon(SK[k].ic,SK[k].c)};
const fIc=id=>icon(ITEMS[id].ic,ITEMS[id].c);

/* ---------- 场景 ---------- */
const FAIR=(()=>{
const at=(s,x,y,w)=>s.replace(/^<svg[^>]*viewBox="([^"]+)"[^>]*>/,(m,v)=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="${v}">`);
const lant=(x,y,s=1,c='#ff6a3a')=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="24" fill="${c}" opacity=".13"/><path d="M0 -13v-6" stroke="#2a1410" stroke-width="1.5"/><rect x="-5" y="-13" width="10" height="3" fill="#5a2a14"/><ellipse rx="10" ry="10.5" fill="${c}"/><ellipse rx="4.5" ry="10.5" fill="#ffd98a" opacity=".75"/><rect x="-5" y="9.5" width="10" height="3" fill="#5a2a14"/><path d="M0 12v8" stroke="#ffcf7a" stroke-width="1.8"/></g>`;
const keeper=(c,d,k)=>`<g><path d="M-17 34c0-24 5-34 17-34s17 10 17 34z" fill="${c}"/><path d="M-5 0l5 13 5-13" fill="#f4e8d0"/><path d="M-17 34c1-14 3-21 7-26l4 26zM17 34c-1-14-3-21-7-26l-4 26z" fill="${d}"/><circle cy="-11" r="11.5" fill="#f1c9a5"/>${[`<path d="M-12 -12c0-15 24-15 24 0-5-5-19-5-24 0z" fill="#1d1d24"/><circle cy="-24" r="4.5" fill="#1d1d24"/>`,`<path d="M-12 -12c0-15 24-15 24 0-5-5-19-5-24 0z" fill="#1d1d24"/><path d="M-9 -20h18l-3-7H-6z" fill="${d}"/>`,`<path d="M-21 -15L0 -29l21 14c-10 3-32 3-42 0z" fill="#c9a55e"/><path d="M-21 -15L0 -29l21 14" fill="none" stroke="#8a6a30" stroke-width="1.2"/>`][k%3]}<circle cx="-4" cy="-9" r="1.3" fill="#1d1d24"/><circle cx="4" cy="-9" r="1.3" fill="#1d1d24"/><path d="M-3 -4.5q3 2.2 6 0" stroke="#a8553a" stroke-width="1.2" fill="none"/></g>`;
const goods=k=>[`<g><path d="M-52 0l3-13h22l3 13z" fill="#a87a42"/><path d="M-50 -13c0-9 20-9 24 0z" fill="#6fae5a"/><circle cx="-43" cy="-18" r="3" fill="#ff8aa0"/><circle cx="-34" cy="-19" r="3" fill="#ffd76a"/></g><g fill="#7fb8a0"><path d="M26 0v-13q0-5 4-5h6q4 0 4 5V0z"/><rect x="29" y="-22" width="8" height="4" fill="#c8402f"/></g><path d="M44 0v-9q0-4 3-4h5q3 0 3 4V0z" fill="#cfe0d8"/>`,
`<g><rect x="-54" y="-12" width="30" height="12" fill="#8a5a2c"/><path d="M-51 -12l4-8 6 5 5-7 7 10z" fill="#8f9fb4"/></g><g stroke-linecap="round"><path d="M30 0V-26" stroke="#dfe8f2" stroke-width="4"/><path d="M25 -6h10" stroke="#f2b632" stroke-width="3"/><path d="M42 0V-22" stroke="#b8cbe4" stroke-width="4"/><path d="M37 -6h10" stroke="#c8402f" stroke-width="3"/></g>`,
`<g>${[-50,-40,-30].map((x,i)=>`<rect x="${x}" y="${-19-i%2*3}" width="8" height="${19+i%2*3}" fill="#ffd76a"/><path d="M${x+4} ${-15-i%2*3}v10" stroke="#c8402f" stroke-width="2"/>`).join('')}</g><path d="M24 0l3-10h26l3 10z" fill="#3a2a22"/><ellipse cx="40" cy="-10" rx="13" ry="3" fill="#0e0e14"/><path d="M49 -10l7-16" stroke="#c9a55e" stroke-width="3" stroke-linecap="round"/>`,
`<g fill="none" stroke="#c9a55e" stroke-width="1.8"><rect x="-54" y="-24" width="26" height="24" rx="4" fill="#3a2216"/><path d="M-47 -24v24M-41 -24v24M-35 -24v24"/></g><circle cx="-41" cy="-8" r="6" fill="#ffb03a"/><path d="M26 0c0-10 28-10 28 0z" fill="#e8dcc0"/><path d="M30 -9q10-9 20 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
`<g fill="#c8402f"><path d="M-54 0v-10q0-6 5-6h7q5 0 5 6V0z"/><rect x="-50" y="-20" width="9" height="4" fill="#f2d9a0"/></g><path d="M-34 0v-8q0-5 4-5h5q4 0 4 5V0z" fill="#3f7ac0"/><path d="M26 0h28l-4-14H30z" fill="#6a4a2a"/><path d="M31 -14l3-6h12l3 6z" fill="#8a6238"/>`,
`<g><path d="M-54 0l3-11h26l3 11z" fill="#7a8f8a"/><path d="M-46 -11q-2-14-8-15M-40 -11q0-18 2-20M-34 -11q3-12 9-13" stroke="#5fae6a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-38" cy="-31" r="4" fill="#ff8a9a"/></g><path d="M28 0c0-9 24-9 24 0z" fill="#d8ece6"/><path d="M36 -8c-4-8 0-12 4-16 4 4 8 8 4 16z" fill="#7fe0c0"/>`][k];
/* 一个摊位。o 为空：这一单交完了，摊主收了摊，等下一批 */
function stall(f,o,i,x,b,s){const [c,d]=FAIRF[f],w=74,ok=!!o&&mkReady(o),t=o?OTIER[o.ti][2]:'',n=o?o.items.length:0,bw=n*38+14;
const aw=Array.from({length:7},(_,k)=>{const e=(2*w+12)/7,a=-w-6+k*e;return `<path d="M${a+3-(k-3)*1.2} -150H${a+e+3-(k-2)*1.2}L${a+e} -116a${e/2} 8 0 01-${e} 0z" fill="${k%2?'#f1e3c4':c}"/>`}).join('');
return `<g class="fstl${ok?' rd':''}${o?'':' cl'}" data-stall="${i}" transform="translate(${x} ${b}) scale(${s})">
<ellipse cy="3" rx="${w+16}" ry="9" fill="#000" opacity=".35"/>${ok?`<ellipse class="fstg" cy="6" rx="${w+26}" ry="15" fill="#ffcf6a" opacity=".22"/>`:''}
<rect x="${-w+4}" y="-122" width="${2*w-8}" height="82" fill="${ok?'#4a2c1a':'#24161a'}"/>${ok?`<ellipse class="fstg" cy="-80" rx="${w-8}" ry="38" fill="#ffc46a" opacity=".28"/>`:o?`<ellipse cy="-80" rx="${w-18}" ry="30" fill="#ffc46a" opacity=".08"/>`:''}
${o?`<g transform="translate(0 -73)">${keeper(c,d,i)}</g>`:''}
<rect x="${-w}" y="-124" width="6" height="124" fill="#6a4226"/><rect x="${w-6}" y="-124" width="6" height="124" fill="#6a4226"/>
${o?`<g transform="translate(0 -42)">${goods(i)}</g>`:`<path d="M${-w+6} -118h${2*w-12}v76h-${2*w-12}z" fill="${d}" opacity=".55"/>${[-48,-24,0,24,48].map(k=>`<path d="M${k} -118v76" stroke="#0004" stroke-width="2"/>`).join('')}`}
<rect x="${-w-4}" y="-43" width="${2*w+8}" height="7" rx="2" fill="#a8703a"/><rect x="${-w}" y="-36" width="${2*w}" height="36" fill="#74451f"/><path d="M${-w} -24H${w}M-37 -36V0M0 -36V0M37 -36V0" stroke="#57310f" stroke-width="1.6"/>
<path d="M-26 -39h52v29l-26 9-26-9z" fill="${d}"/><path d="M-26 -39h52v29l-26 9-26-9z" fill="none" stroke="#f2d9a0" stroke-width="1.4"/>${at(fEmb(f),-12,-36,24)}
${aw}<path d="M${-w+2} -150H${w-2}" stroke="#5a3418" stroke-width="5" stroke-linecap="round"/>
<g transform="translate(0 -158)"><rect x="-42" y="-13" width="84" height="25" rx="3" fill="#2a1710" stroke="#c9963a" stroke-width="1.6"/><text y="5.5" text-anchor="middle" font-size="17" fill="#ffe2a0" font-family="'Noto Serif SC',serif" font-weight="700" letter-spacing="1">${f}</text></g>
${lant(-w-2,-100,.72,ok?'#ff8a3a':'#7a3a2c')}${lant(w+2,-100,.72,ok?'#ff8a3a':'#7a3a2c')}
${o?`<g transform="translate(0 -204)"><path d="M-7 21l7 10 7-10z" fill="#fff6e0"/><rect x="${-bw/2}" y="-23" width="${bw}" height="45" rx="13" fill="#fff6e0" stroke="${t}" stroke-width="3.5"/>${o.items.map(([id,q],k)=>{const cx=-bw/2+26+k*38,h=S.bank[id]||0;return `<g class="stw">${at(fIc(id),cx-15,-16,30)}${h>=q?at(FI.tick,cx+4,3,15):`<rect x="${cx-15}" y="15" width="30" height="4" rx="2" fill="#0002"/><rect x="${cx-15}" y="15" width="${Math.max(2,Math.round(30*h/q))}" height="4" rx="2" fill="#d8743a"/>`}</g>`}).join('')}</g>`:''}
<rect x="${-w-6}" y="-230" width="${2*w+12}" height="236" fill="transparent"/></g>`}
const walker=(x,y,s,c,h,flip=1)=>`<g transform="translate(${x} ${y}) scale(${s*flip} ${s})"><ellipse cy="1" rx="13" ry="3" fill="#0006"/><path d="M-10 0l3-30q7-6 14 0l3 30z" fill="${c}"/><path d="M4 -24l11 10" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cy="-37" r="8" fill="#f1c9a5"/><path d="M-8 -38c0-11 16-11 16 0-4-3-12-3-16 0z" fill="#1d1d24"/>${h?`<rect x="10" y="-15" width="12" height="11" rx="2" fill="#a8703a"/>`:`<circle cy="-47" r="3" fill="#1d1d24"/>`}</g>`;
function night(W,H,hz){let r='';const R=[[0,120,46],[105,90,64],[210,130,40],[330,100,58],[W/2-40,0,0],[W-430,110,52],[W-320,96,66],[W-225,120,44],[W-110,130,60]];
R.forEach(([x,w,h],i)=>{if(!w)return;const y=hz-h;r+=`<g><rect x="${x+10}" y="${y}" width="${w-20}" height="${h+30}" fill="#2a1a2c"/><path d="M${x-8} ${y+4}q14-4 20-20h${w-24}q6 16 20 20z" fill="#1c1122"/>${[0,1,2].map(k=>`<rect x="${x+22+k*(w-50)/3}" y="${y+14}" width="11" height="14" fill="${(i+k)%3?'#ffb85a':'#4a2c3a'}" opacity=".85"/>`).join('')}</g>`});
return `<defs><linearGradient id="nsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141030"/><stop offset=".55" stop-color="#3a1e42"/><stop offset="1" stop-color="#8a4238"/></linearGradient><linearGradient id="nrd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a34"/><stop offset="1" stop-color="#2c1c22"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#nsk)"/>${Array.from({length:34},(_,i)=>`<circle cx="${Math.round(Math.abs(Math.sin(i*12.9898)*43758.5)%1*W)}" cy="${Math.round(Math.abs(Math.sin(i*78.233)*12345.6)%1*hz*.6)}" r="${i%4?1:1.7}" fill="#fff" opacity="${.35+i%3*.2}"/>`).join('')}<circle cx="${W*.86}" cy="52" r="48" fill="#ffe9b0" opacity=".1"/><circle cx="${W*.86}" cy="52" r="27" fill="#ffefc4"/><path d="M0 ${hz}C${W*.1} ${hz-90} ${W*.18} ${hz-120} ${W*.27} ${hz-50}S${W*.45} ${hz-150} ${W*.56} ${hz-60} ${W*.75} ${hz-130} ${W} ${hz-40}V${hz+40}H0z" fill="#2c1838"/>${r}<rect y="${hz}" width="${W}" height="${H-hz}" fill="url(#nrd)"/>${[.12,.28,.5,.78].map(k=>`<path d="M0 ${hz+(H-hz)*k}H${W}" stroke="#1c1016" stroke-width="1.6" opacity=".5"/>`).join('')}${Array.from({length:15},(_,i)=>{const x=W/2+(i-7)*W/13;return `<path d="M${W/2+(x-W/2)*.75} ${hz}L${W/2+(x-W/2)*1.7} ${H}" stroke="#1c1016" stroke-width="1.4" opacity=".4"/>`}).join('')}`}
const rope=(W,y,n,s,sag)=>{const p=k=>[W*k/n,y];let h='';for(let k=0;k<n;k++){const a=p(k),b=p(k+1),m=[(a[0]+b[0])/2,y+sag];h+=`<path d="M${a[0]} ${a[1]}Q${m[0]} ${y+sag*2} ${b[0]} ${b[1]}" stroke="#1a0e14" stroke-width="1.8" fill="none"/>`;for(const t of [.25,.5,.75]){const X=a[0]+(b[0]-a[0])*t,Y=y+sag*4*t*(1-t);h+=lant(X,Y+13*s,s)}}return h};
const paifang=(x,b,s)=>`<g transform="translate(${x} ${b}) scale(${s})"><rect x="-74" y="-150" width="13" height="150" fill="#8a2c22"/><rect x="61" y="-150" width="13" height="150" fill="#8a2c22"/><rect x="-86" y="-128" width="172" height="11" fill="#6a2018"/><rect x="-80" y="-166" width="160" height="40" fill="#24465a"/><path d="M-104 -160q24-4 34-24h140q10 20 34 24z" fill="#1c3a44"/><path d="M-104 -160q24-4 34-24h140q10 20 34 24" stroke="#c9963a" stroke-width="2" fill="none"/><text y="-136" text-anchor="middle" font-size="27" fill="#ffe2a0" font-family="'Ma Shan Zheng',serif" letter-spacing="8" x="4">坊市</text></g>`;
const at0=i=>{const o=mk().ord.find(o=>o.s===i);return [o?o.f:FACS[i].n,o||null,i]};
/* 手机：一屏三摊，左右滑；电脑：六摊一条街 */
const phone=pg=>`<svg viewBox="0 0 366 276" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${night(366,276,112)}${rope(366,22,2,.5,9)}${[0,1,2].map(i=>stall(...at0(pg*3+i),62+i*121,226,.71)).join('')}${pg?walker(52,262,.85,'#7a5a8a',0):walker(20,258,.8,'#5a6a9a',1)}${pg?'':`<g transform="translate(183 258) scale(.84)">${hero()}</g>`}${pg?walker(330,258,.8,'#4a7a6a',1,-1):walker(318,262,.85,'#9a5a4a',0,-1)}</svg>`;
const wide=()=>`<svg viewBox="0 0 1040 372" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${night(1040,372,196)}${paifang(520,236,.92)}${rope(1040,16,4,.72,13)}${[92,254,414,626,786,948].map((x,i)=>stall(...at0(i),x,i===2||i===3?294:308,.95)).join('')}${walker(176,346,1.05,'#5a6a9a',1)}${walker(334,338,1,'#7a5a8a',0,-1)}<g transform="translate(520 354) scale(1.42)">${hero()}</g>${walker(708,340,1,'#4a7a6a',1,-1)}${walker(866,350,1.08,'#9a5a4a',0)}</svg>`;
return {phone,wide}})();
const fMob=()=>innerWidth<=760;
/* 场景要不要重画：换了单、备货多少（按一成一档）、行情、屏宽档 */
const fairKey=()=>{const m=mk();return [fMob()?1:0,m.ev||0,...m.ord.map(o=>o.s+':'+o.u+':'+o.items.map(([id,n])=>Math.floor(Math.min(1,(S.bank[id]||0)/n)*10)).join('.'))].join(',')};
const hms=t=>{t=Math.max(0,Math.ceil(t));const p=n=>String(n).padStart(2,'0');return `${Math.floor(t/3600)}:${p(Math.floor(t/60)%60)}:${p(t%60)}`};
const EVIC={herb:()=>icon('herb','#9fe0c8'),ore:()=>icon(SK.mine.ic,SK.mine.c),pill:()=>icon('pill','#f28aa0'),fu:()=>icon(SK.fu.ic,SK.fu.c),yao:()=>icon('bone','#e6dcc0')};
/* 右上角两枚小标：行情、几时换一批 */
function fairChips(){const m=mk(),e=MKEV[m.ev||0],L=Object.entries(e.m),t=tipA(`行情 · ${e.n}\n${e.d}${L.length?'\n'+L.map(([k,v])=>`${CATN[k]}卖价 ${v>0?'+':'-'}${pct(Math.abs(v))}`).join('\n'):''}\n${tFmt(m.evAt-S.time)}后变`);
return `<div class="fcr">${L.map(([k,v])=>`<span class="sch ${v>0?'hot':'cold'}"${t}>${v>0?FI.up:FI.down}${EVIC[k]()}${CATN[k]} ${v>0?'+':'-'}${pct(Math.abs(v))}</span>`).join('')||`<span class="sch"${t}>${icon('coin')}平价</span>`}<span class="sch"${tipA('多久换一批收购单\n锁着的留下；交完的摊位也等这时候再上新')}>${FI.glass}<b id="fairT">${hms(m.oAt-S.time)}</b></span></div>`}
let FAIRPG=0;
const fairScene=()=>fMob()?`<div class="fwrap">${FAIR.phone(0)}${FAIR.phone(1)}</div><div class="fdots" aria-hidden="true"><i class="${FAIRPG?'':'on'}"></i><i class="${FAIRPG?'on':''}"></i></div>`:FAIR.wide();
/* 重画后滑到原来那一屏 */
function fairAfter(el){const w=el.querySelector('.fwrap');if(!w)return;w.scrollLeft=FAIRPG*w.clientWidth;w.addEventListener('scroll',()=>{const p=w.scrollLeft>w.clientWidth/2?1:0;if(p!==FAIRPG){FAIRPG=p;el.querySelectorAll('.fdots i').forEach((x,i)=>x.classList.toggle('on',i===p))}},{passive:true})}
function fairTick(){const e=document.getElementById('fairT');if(e){const t=hms(mk().oAt-S.time);if(e.textContent!==t)e.textContent=t}}
function fairGo(i){const c=document.querySelector(`.oc[data-oc="${i}"]`);if(!c)return;c.scrollIntoView({block:'center',behavior:S.meta.rm?'auto':'smooth'});c.classList.remove('hit');void c.offsetWidth;c.classList.add('hit')}

/* ---------- 收购单卡片 ---------- */
const fTier=o=>`<span class="ql" style="--q:${OTIER[o.ti][2]}"${tipA(`${OTIER[o.ti][0]}收购单\n报酬 ×${n2(OTIER[o.ti][1])}，声望 +${o.rep}${mkExSee(o).map(([i,n])=>`，另给${ITEMS[i].n} ×${n}`).join('')}`)}>${[0,1,2,3].map(k=>`<i class="${k<=o.ti?'on':''}"></i>`).join('')}${OTIER[o.ti][0]}</span>`;
/* 本境界还碰不到的赠品照给，但不先写出来 */
const mkExSee=o=>mkExtra(o).filter(([id])=>rOk('i:'+id));
const fGood=([id,n])=>{const h=S.bank[id]||0,ok=h>=n;return `<div class="gd ${ok?'ok':''}" data-tipk="item:${id}">${fIc(id)}${ok?FI.tick:''}<b>${fmt(h)}<small>/${fmt(n)}</small></b><s><i style="width:${Math.min(100,h/n*100).toFixed(1)}%"></i></s><em>${ITEMS[id].n}</em></div>`};
const fPay=o=>`<div class="py"><span${tipA(`灵石 ${fmt(mkPay(o))}${mkPay(o)>o.g?`\n底价 ${fmt(o.g)}，声望等级和别的加成多给 ${pct(mkPay(o)/o.g-1)}`:''}`)}>${FI.stone}<b>${fmt(mkPay(o))}</b></span><span${tipA('坊市声望\n攒着升等级，也能拿来换东西')}>${FI.rep}<b>+${o.rep}</b></span>${mkExSee(o).map(([i,n])=>`<span class="xx" data-tipk="item:${i}">${fIc(i)}<b>${n}</b></span>`).join('')}</div>`;
function fCard(o,i){const ok=mkReady(o),qd=!ok&&mkQd(o),F=FAIRF[o.f],fa=FACS.find(x=>x.n===o.f);
return `<article class="oc ${ok?'rd':''}" data-oc="${o.s}" style="--f:${F[0]};--fd:${F[1]}"><header><span class="em"${tipA(`${o.f}\n${fa.t}`)}>${fEmb(o.f)}</span><h3>${o.f}</h3>${fTier(o)}<button class="lk ${o.lock?'on':''}" data-mklock="${i}" aria-pressed="${!!o.lock}" aria-label="${o.lock?'已锁定':'锁定'}"${tipA(o.lock?'已锁定：换批时留着这一单\n点一下解锁':'点一下锁定：换批时留着这一单')}>${o.lock?FI.lock:FI.unlock}</button></header><div class="gs n${o.items.length}">${o.items.map(fGood).join('')}</div>${fPay(o)}${ok?`<button class="go" data-mkdel="${i}">${FI.hand}交付</button>`:qd?`<button class="qq in" disabled${tipA('缺的已经排在挂机队列里，做好了这里就能交付')}>${FI.glass}在队列里</button>`:`<button class="qq" data-mkplan="${i}"${tipA('把缺的连同要用的原料一起排进挂机队列；妖材排成去斩妖'+(fqWait()?'\n'+fqWait():''))}>${FI.queue}排进队列去做</button>`}</article>`}
const fDone=s=>`<article class="oc dn" data-oc="${s}"${tipA('这一单交完了，等下一批')}>${FI.tick}<h3>${FACS[s].n}</h3><span>已交付</span></article>`;

/* ---------- 声望换 ---------- */
const xIc=x=>x.g?gArtIc(x.id):fIc(x.id);
function xCell(x,one){const own=xchOwn(x);if(x.g)return `<button class="ex ${own?'own':mk().rp<x.p?'no':''}" data-xchm="${x.id}"${tipA(`${gNm({b:x.id})}\n${gStatTxt({b:x.id,q:0,af:[]})}\n${fxText(GEAR[x.id].fx)}`)}>${xIc(x)}<em>${gNm({b:x.id})}</em><b>${own?`${FI.tick}${own}`:`${FI.rep}${x.p}`}</b></button>`;const I=ITEMS[x.id],b=mjOf(x.id),nm=b?SPLM[b].n:I.n;
return `<button class="ex ${own?'own':mk().rp<x.p?'no':''}" data-xchm="${x.id}" data-tipk="item:${x.id}">${fIc(x.id)}${one?`<span><em>${nm}</em><small>${itemUse(x.id)||I.d||''}</small></span>`:`<em>${nm}${x.n>1?' ×'+x.n:''}</em>`}<b>${own?`${FI.tick}${own}`:`${FI.rep}${x.p}`}</b></button>`}
function fRep(){const m=mk(),l=repLv(),lo=REPN[l][0],nx=REPN[l+1],A=xchSee(),L=A.filter(x=>!x.g),G=A.filter(x=>x.g);
return `<section class="rp"><div class="rl"><div class="rk"${tipA(`坊市声望 ${fmt(m.rep)} · ${REPN[l][1]}\n收购单多给 ${pct(mkBonus())}${nx?`\n到 ${nx[0]} 升「${nx[1]}」，多给 ${pct((l+1)*.05)}`:''}\n换东西只花可用的，等级不会掉`)}>${FI.rep}<div><h3>${REPN[l][1]}</h3><s><i style="width:${nx?((m.rep-lo)/(nx[0]-lo)*100).toFixed(1):100}%"></i></s><small>${fmt(m.rep)}${nx?` / ${nx[0]}`:''}</small></div></div><div class="av"${tipA('可用声望：交一单得多少就多多少，换东西时花掉')}><small>可用</small>${FI.rep}<b>${fmt(m.rp)}</b></div></div><div class="xs${L.length===1?' one':''}">${L.map(x=>xCell(x,L.length===1)).join('')}</div>${G.length?`<div class="xs xg${G.length>4?' x5':''}"${tipA(`各宗的镇派兵器，出来都是凡品${rOf('g:rw_tiangang')<=S.bt?'\n五柄合得成天罡剑':''}`)}>${G.map(x=>xCell(x)).join('')}</div>`:''}</section>`}
/* 点开一样：说明、手里有几件、换几份 */
function xchModal(id){const x=xchSee().find(x=>x.id===id);if(!x)return;const own=xchOwn(x),max=Math.floor(mk().rp/x.p),book=!!mjOf(id)||x.g,I=x.g?{n:gNm({b:id}),d:`${gStatTxt({b:id,q:0,af:[]})} · ${fxText(GEAR[id].fx)}`}:ITEMS[id],ks=book?[1]:[...new Set([1,10,max])].filter(k=>k===1||k<=max).sort((a,b)=>a-b);
modal(`<h3 class="xmh">${xIc(x)}${I.n}</h3><p>${x.g?I.d:itemUse(id)||I.d||''}</p><p class="xmr"><span>${icon('bag','#c9a26a')}手里 <b>${fmt(x.g?S.gear.filter(g=>g.b===id).length:S.bank[id]||0)}</b></span><span>${FI.rep}可用 <b>${fmt(mk().rp)}</b></span></p><div class="acts">${own?`<span class="chip">${FI.tick}${own}</span>`:ks.map(k=>`<button class="btn ${k===1?'pri':''}" data-xch="${id}:${k}" ${k<=max?'':'disabled'}>${xIc(x)}×${fmt(x.n*k)}<span class="xmp">${FI.rep}${fmt(x.p*k)}</span></button>`).join('')}</div>`)}

/* ---------- 自动卖出 ---------- */
let MKOPEN=false;
/* 保留数一格一格调 */
const MKSTEP=[0,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000,100000];
const mkStep=(v,d)=>d>0?MKSTEP.find(x=>x>v)??v:[...MKSTEP].reverse().find(x=>x<v)??0;
const mkCan=id=>ITEMS[id]&&ITEMS[id].v>0&&!noTrade(id);
function fSell(){const m=mk(),R=Object.entries(m.sell).filter(([id])=>ITEMS[id]),T={};m.tl.forEach(([t,k,v])=>{if(t>=S.time-3600)T[k]=(T[k]||0)+v});
return `<section class="dr ${MKOPEN?'op':''}"><button class="drh" data-mkopen="1" aria-expanded="${MKOPEN}">${FI.chest}<b${tipA('手里超过保留数的，每 30 秒按市价自动卖掉，离线也照做')}>自动卖出</b>${MKOPEN?'':R.slice(0,fMob()?3:6).map(([i,k])=>`<span class="ru">${fIc(i)}<small>留 ${fmt(k)}</small></span>`).join('')}<i class="sp"></i><span class="sch"${tipA('近 1 小时坊市进出'+(Object.keys(T).length?'\n'+Object.entries(T).map(([k,v])=>`${k} ${v>=0?'+':''}${fmt(v)}`).join('\n'):'\n还没有'))}>${FI.stone}近 1 小时 +${fmt(T['自动卖出']||0)}</span>${FI.chev}</button>${MKOPEN?`<div class="db">${R.map(([i,k])=>`<div class="rr"><span data-tipk="item:${i}">${fIc(i)}</span><div><em>${ITEMS[i].n}</em><small>手里 ${fmt(S.bank[i]||0)}</small></div><span class="stp"${tipA('保留多少')}><button data-mkst="${i}:-1" aria-label="${ITEMS[i].n}少留一些" ${k>0?'':'disabled'}>−</button><b>${fmt(k)}</b><button data-mkst="${i}:1" aria-label="${ITEMS[i].n}多留一些">+</button></span><button class="rx" data-mkrm="${i}" aria-label="不再自动卖${ITEMS[i].n}">×</button></div>`).join('')}<button class="rr add" data-mkpick="1"><b>＋</b>加一样货</button></div>`:''}</section>`}
function mkPickM(){const m=mk(),L=Object.keys(S.bank).filter(k=>S.bank[k]>0&&mkCan(k)&&m.sell[k]==null).sort((a,b)=>S.bank[b]*sellP(b)-S.bank[a]*sellP(a));
modal(`<h3>选一样自动卖的货</h3><p class="tool">选好后先保留 100，回来再调。</p><div class="acts mkpk">${L.map(k=>`<button class="ex" data-mkadd="${k}" data-tipk="item:${k}">${fIc(k)}<em>${ITEMS[k].n}</em><b>${fmt(S.bank[k])}</b></button>`).join('')||'<p class="empty">手里没有能卖的货。</p>'}</div>`)}

function vShop(){const m=mk();return `<div class="mA"><div class="oa">${[...Array(MKN).keys()].map(s=>{const i=m.ord.findIndex(o=>o.s===s);return i<0?fDone(s):fCard(m.ord[i],i)}).join('')}</div>${fRep()}${fSell()}</div>`}

document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const st=t.closest('[data-stall]');if(st){fairGo(+st.dataset.stall);return}
const b=t.closest('[data-mklock],[data-mkdel],[data-mkplan],[data-xchm],[data-xch],[data-mkopen],[data-mkst],[data-mkrm],[data-mkpick],[data-mkadd]');if(!b||b.disabled)return;const d=b.dataset,m=mk();
if(d.mklock!==undefined){const o=m.ord[+d.mklock];if(o)o.lock=!o.lock}
else if(d.mkdel!==undefined)mkDeliver(+d.mkdel);
else if(d.mkplan!==undefined)mkPlan(+d.mkplan);
else if(d.xchm){xchModal(d.xchm);return}
else if(d.xch){const [id,k]=d.xch.split(':');mkXch(id,+k);if(mjOf(id)||GEAR[id])$('#modal').hidden=true;else xchModal(id)}
else if(d.mkopen)MKOPEN=!MKOPEN;
else if(d.mkst){const [id,k]=d.mkst.split(':');m.sell[id]=mkStep(m.sell[id]||0,+k)}
else if(d.mkrm)delete m.sell[d.mkrm];
else if(d.mkpick){mkPickM();return}
else if(d.mkadd){m.sell[d.mkadd]=100;$('#modal').hidden=true;log(`${ITEMS[d.mkadd].n}超过 100 就自动卖出`,'')}
force=dirty=true;render()});
addEventListener('resize',()=>{if(S.view==='shop')dirty=true});
