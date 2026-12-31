/* ===================== 坊市（规格 52，v0.197.0） =====================
   什么都不卖：六家势力收玩家采的、做的东西（收购单），给灵石和声望；声望换少数独有货（XCH），不限量。
   行情影响直接卖出的价；自动卖出每 30 秒照规则卖。页面在 js/fangshiui.js。
   S.mk：rep 累计声望（定等级）、rp 可用声望、ord 收购单（s 是第几个摊位）、oAt 换批时刻、
         sell {id: 保留数}、tl 近一小时进出、ev evAt 行情、aT 自动卖出计时、uid 单号 */
const mk=()=>{S.mk=S.mk||{};const m=S.mk;m.rep=m.rep||0;if(m.rp==null)m.rp=m.rep;/* 老存档：可用声望等于攒下的 */
 m.ord=m.ord||[];m.sell=m.sell||{};m.tl=m.tl||[];if(m.oAt==null)m.oAt=0;if(m.aT==null)m.aT=0;
 m.ord.forEach(o=>{if(o.s==null){const F=mkFree(m),i=FACS.findIndex(f=>f.n===o.f);o.s=F.includes(i)?i:F[0]??0}if(!o.u)o.u=m.uid=(m.uid||0)+1});return m};
const MKN=6,mkFree=m=>[...Array(MKN).keys()].filter(i=>!m.ord.some(o=>o.s===i));
const REPN=[[0,'无名之辈'],[50,'小有名气'],[150,'声名鹊起'],[400,'名动一方'],[1000,'万商敬仰']];
const repLv=()=>{const r=mk().rep;let i=0;REPN.forEach((x,j)=>{if(r>=x[0])i=j});return i};
const mkBonus=()=>repLv()*.05;

/* ---------- 声望换 ---------- */
const mjOf=id=>/^mj_/.test(id)?id.slice(3):'';
const xchSee=()=>[...XCH,...XCHG].filter(x=>x.r<=S.bt&&!(x.g&&S.sect&&'sw_'+S.sect.id===x.id));
/* 秘籍学过、或玉简还在袋里，就不用再换 */
const xchOwn=x=>{if(x.g)return S.gear.some(g=>g.b===x.id)?'已有':'';const b=mjOf(x.id);return !b?'':S.spl.includes(b)?'已学':has(x.id)?'在袋里':''};
function mkXch(id,k=1){const m=mk(),x=xchSee().find(x=>x.id===id);if(!x||xchOwn(x))return 0;k=Math.min(mjOf(id)||x.g?1:Math.floor(k),Math.floor(m.rp/x.p));if(!(k>0))return 0;
 m.rp-=x.p*k;if(x.g){const g=zcGive(id,'坊市声望换得',0);log(`用 ${x.p} 点坊市声望换得「${gName(g)}」`,'good');force=true;return 1}add(x.id,x.n*k);log(`用 ${fmt(x.p*k)} 点坊市声望换得${ITEMS[x.id].n}${x.n*k>1?' ×'+fmt(x.n*k):''}`,'good');force=true;return x.n*k}

/* ---------- 收购单：六家势力各守一个摊位 ---------- */
const FACS=[{n:'丹鼎谷',sk:['herb','alch','farm'],t:'门中丹会将至，急收灵草丹药'},{n:'天剑阁',sk:['mine','forge'],t:'剑阁整修兵库，收矿料与法宝坯料'},{n:'万符门',sk:['fu','zhen','wood'],t:'符阵大比在即，收符箓阵材'},{n:'御灵山',sk:['yushou','kui'],t:'山门扩建，收兽粮妖材'},{n:'散修联盟',sk:['alch','fu'],t:'前线吃紧，收疗伤丹与护身符'},{n:'青岚宗',sk:['cult','shen','herb'],t:'弟子闭关，收修炼用的丹材'}];
/* 品质：名字、报酬倍数、颜色、声望 */
const MKTI=[.5,.8,.95];/* 收购单品质的累计几率分界 */
const OTIER=[['普通',.8,'#cfd7e0',2],['良品',1,'#7fd0a0',4],['上品',1.3,'#6fb8ff',8],['极品',2,'#f2b632',15]];
/* 一单基准报酬按修为等级走，中间等比插值；一单的活炼气 3 分钟、筑基 5 分钟、往后 10 分钟 */
const MKPAY=[[1,200],[20,1900],[40,6800],[60,9000],[80,10000],[99,26000]],MKWK=[3,5,10,10,10];
const mkPayLv=l=>{let i=0;while(i<MKPAY.length-2&&l>MKPAY[i+1][0])i++;const [a,x]=MKPAY[i],[b,y]=MKPAY[i+1];return x*(y/x)**((l-a)/(b-a))};
/* 妖材只收本境界妖兽身上的皮血骨魂和肉 */
const isYao=id=>/^yao(pi|xue|gu|hun)\d?$/.test(id)||id==='yaorou';
const mkYaoL=()=>{const o={};MAPS.filter(mp=>mp.req===S.bt).forEach(mp=>mp.mons.filter(id=>mOpen(id)).forEach(id=>(MONM[id].drops||[]).forEach(d=>{if(isYao(d[0]))(o[d[0]]=o[d[0]]||[]).push([id,d[1]*d[2]])})));return o};
/* 打一只要几秒：用实测，没打过按 8 秒 */
const monSec=id=>{const t=mstat(id);if(t&&MSTAT[id].length>=5)return t.sec;const r=(S.mrec||{})[id];return r&&r.s||8};
/* 出这样妖材最快的那只：[妖兽, 每件几秒] */
const yaoBest=id=>(mkYaoL()[id]||[]).map(([m,n])=>[m,monSec(m)/(n*(1+dropK(MONM[m]||m))*(1+killD(id)))]).sort((a,b)=>a[1]-b[1])[0]||null;
/* 做一件要几秒：能直接采就按采的，否则连同原料一起算；妖材按斩妖速度，再没有就按卖价折 */
const mkGath=id=>GATHER.flatMap(k=>ACT[k]).filter(a=>a.out&&a.out[id]&&!canDo(a,1));
const mkMake=id=>Object.values(ALLACT).filter(a=>a.out&&a.out[id]&&a.in&&!a.self&&!canDo(a,1)).sort((p,q)=>q.lv-p.lv)[0];
function mkSecs(id,dep=0){const g=mkGath(id);if(g.length)return Math.min(...g.map(a=>{const E=effA(a);return E.d/E.out[id]}));
 const a=mkMake(id);if(a&&dep<4){const E=effA(a);let t=E.d;for(const j in E.inp)t+=mkSecs(j,dep+1)*E.inp[j];return t/E.out[id]}
 const y=yaoBest(id);return y?y[1]:ITEMS[id].v/INC[Math.min(4,S.bt)]*3600}
/* 做得出的最高一阶疗伤丹 */
const mkPillTop=()=>['taiyidan','dahuan','shengsheng','huiyuan','huichun'].find(id=>mkMake(id));
function mkPool(f){const p=[];f.sk.forEach(k=>(ACT[k]||[]).forEach(a=>{if(a.out&&!a.sp&&!canDo(a,1)&&a.lv<=L(k)+5)p.push(...Object.keys(a.out))}));
 if(f.n==='御灵山')p.push(...Object.keys(mkYaoL()));if(f.n==='散修联盟'&&mkPillTop())p.push(mkPillTop());
 return [...new Set(p)].filter(id=>ITEMS[id]&&ITEMS[id].v>0&&!noTrade(id)&&S.meta.codex.items[id]&&(!isYao(id)||yaoBest(id)))}
function mkOrderGen(s=0){const bt=Math.min(4,S.bt),m=mk(),f=FACS[s],r=Math.random(),ti=r<MKTI[0]?0:r<MKTI[1]?1:r<MKTI[2]?2:3,g=mkPayLv(L('cult'))*OTIER[ti][1],wk=MKWK[bt]*60;
 /* 一样要多少：用时、市价各平分；一件都放不下的不收。市价按能直接卖到的价，交单至少多两成 */
 const val=id=>Math.max(ITEMS[id].v,sellP(id)),qOf=(id,n)=>Math.floor(Math.min(wk/n/mkSecs(id),g/n/val(id)/1.2)),fit=(l,n)=>l.filter(id=>qOf(id,n)>=1);
 let pool=mkPool(f);let n=1+Math.floor(Math.random()*3);while(n>1&&fit(pool,n).length<n)n--;pool=fit(pool,n);
 if(!pool.length){pool=fit(['ningl','zhu','chitong'],1);n=1}
 const items=pool.sort(()=>Math.random()-.5).slice(0,n).map(id=>{const q=qOf(id,n);return [id,q>=50?Math.floor(q/5)*5:q]});
 return {f:f.n,s,u:m.uid=(m.uid||0)+1,ti,items,g:Math.round(g/10)*10,rep:OTIER[ti][3],lock:false}}
/* 换一批：锁着的留下，空摊位补满。交完的摊位等下一批，不马上补 */
function mkOrdersFill(){const m=mk();m.ord=m.ord.filter(o=>o.lock);mkFree(m).forEach(s=>m.ord.push(mkOrderGen(s)));m.ord.sort((a,b)=>a.s-b.s);m.oAt=S.time+2*3600;force=true}
const mkReady=o=>o.items.every(([id,n])=>has(id,n));
/* 除灵石、声望外另给的 */
const mkExtra=o=>[...(o.ti>=2?[['lingjing',2+S.bt]]:[]),...(o.ti>=3?[['wudao',1],['xisui',1]]:[])];
const mkPay=o=>Math.round(o.g*(1+mkBonus()+(B.ordp||0)));
function mkDeliver(i){const m=mk(),o=m.ord[i];if(!o||!mkReady(o))return;o.items.forEach(([id,n])=>add(id,-n));const g=mkPay(o),ex=mkExtra(o);
 S.gold+=g;m.rep+=o.rep;m.rp+=o.rep;if(o.f==='散修联盟')S.st.sxl=(S.st.sxl||0)+1;mkLog('收购单',g);ex.forEach(([id,n])=>add(id,n));
 log(`交付${o.f}${OTIER[o.ti][0]}收购单：灵石 +${fmt(g)}、坊市声望 +${o.rep}${ex.map(([id,n])=>`、${ITEMS[id].n} ×${n}`).join('')}`,'good');m.ord.splice(i,1);checkDao();force=true}

/* ---------- 把缺的东西排进挂机队列（收购单、备药、动作卡的一键排产共用） ---------- */
function planItems(list){const miss=[],plan=[],virt={...S.bank};
 const prod=id=>Object.values(ALLACT).filter(x=>x.out&&x.out[id]&&!canDo(x,1)).sort((p,q)=>q.lv-p.lv)[0];
 /* 递归：先把原料排在前面（最多三层） */
 /* 妖兽碎片：手里不够的，有通用碎片就排上合成；别的要去斩 */
 const need=(id,n,dep)=>{if(isZsp(id)){const cut=i=>{const u=Math.min(n,virt[i]||0);virt[i]=(virt[i]||0)-u;n-=u;return u};cut(id);if(n&&isZspM(id)){const u=cut(zspGen(id));if(u)plan.push({id:'hsp_'+id.slice(4),g:{type:'n',v:u}})}if(n)miss.push(ITEMS[id].n);return}
  const lack=n-(virt[id]||0);if(lack<=0){virt[id]-=n;return}virt[id]=0;const a=prod(id);if(!a){miss.push(ITEMS[id].n);return}const per=a.out[id]*(a.sk==='alch'?1-burnP(a):1),c=Math.ceil(lack/per);
  if(a.in&&dep<3)for(const k in a.in)need(k,a.in[k]*c,dep+1);plan.push({id:a.id,g:{type:'n',v:c}})};
 list.forEach(([id,n])=>need(id,n,0));return {plan,miss}}
/* 这一单缺的已经在队列里：正在做、排着、待排都算 */
const mkQd=o=>[S.goal,...(S.queue||[]).map(q=>q.g),...(S.pend||[]).map(q=>q.g)].some(g=>g&&g.od===o.u);
/* 战斗队列开着时，挂机队列要等它停下才动：排队时说清楚 */
const fqWait=()=>S.fq.on&&S.act?'等战斗队列停下就开始':'';
function mkPlan(i){const o=mk().ord[i];if(!o||mkReady(o)||mkQd(o))return;
 /* 妖材做不出来，排成去斩妖 */const yao=o.items.filter(([id,n])=>!has(id,n)&&!mkGath(id).length&&!mkMake(id)&&yaoBest(id)),{plan,miss}=planItems(o.items.filter(x=>!yao.includes(x)));
 yao.forEach(([id,n])=>{const m=yaoBest(id)[0];if(fightWhy(m))miss.push(ITEMS[id].n);else plan.push({id:m,f:1,g:{type:'have',item:id,v:n}})});
 plan.forEach(x=>x.g.od=o.u);const no=[...new Set(miss)].join('、');
 if(!plan.length){log(`${no}现在做不了，这一单可以先放着，到点会换`,'');return}
 const qr=qAddBulk(plan);log(`${o.f}收购单：已排进队列 ${qr.q} 项${qr.p?`、待排 ${qr.p} 项`:''}（含前置采集）${no?`；${no}做不了，要另找`:''}${fqWait()?'；'+fqWait():''}`,'');if(!S.act)nextInQueue();force=true}
function mkLog(k,v){const m=mk();m.tl.push([S.time,k,Math.round(v)]);const cut=S.time-3600;while(m.tl.length&&m.tl[0][0]<cut)m.tl.shift()}

/* ---------- 自动卖出：每 30 秒检查一次，超出保留数的按市价卖 ---------- */
function mkAuto(){const m=mk();let sold=0;/* 挂机队列还要用的不卖，否则一边采一边卖，永远凑不够 */const rs=Object.keys(m.sell).length&&(S.goal||S.queue.length)?qFlow().rs:{};for(const id in m.sell){const keep=Math.max(m.sell[id],Math.ceil(rs[id]||0)),have=S.bank[id]||0;if(ITEMS[id]&&!noTrade(id)&&have>keep){const n=have-keep,v=sellP(id)*n;add(id,-n);S.gold+=v;sold+=v}}
 if(sold)mkLog('自动卖出',sold)}
function mkTick(dt){const m=mk();mkEvTick();if(S.time>=m.oAt||m.oAt>S.time+3*3600)mkOrdersFill();m.aT+=dt;if(m.aT>=30){m.aT=0;mkAuto()}}

/* ---------- 行情：每 6 小时一件市场大事，影响各类货物的卖价 ---------- */
const MKEV=[{n:'风平浪静',d:'各类货价平稳',m:{}},{n:'丹道大会',d:'各派丹师云集，灵草抢手',m:{herb:.3}},{n:'妖兽围城',d:'前线吃紧，丹药紧俏',m:{pill:.5,fu:.5}},{n:'新矿脉现世',d:'矿料大量涌入',m:{ore:-.25}},{n:'诸派混战',d:'各派备战，符箓抢手',m:{fu:.2}},{n:'灵气复苏',d:'天材地宝随处可见',m:{herb:-.2}},{n:'山野大旱',d:'灵草歉收',m:{herb:.45}},{n:'兽潮将至',d:'各派备战，妖材被高价收购',m:{yao:.4}},{n:'突破之潮',d:'众修冲关，丹药大涨',m:{pill:.35}}];
let ITCAT=null;function itCat(id){if(!ITCAT){ITCAT={};const map={herb:'herb',farm:'herb',mine:'ore',wood:'ore',forge:'ore',alch:'pill',fu:'fu',zhen:'fu'};Object.values(ALLACT).forEach(a=>{if(a.out&&!a.sp&&map[a.sk])for(const o in a.out)if(!ITCAT[o])ITCAT[o]=map[a.sk]})}
 if(/^y[dy]\d/.test(id)||/^yao(pi|xue|gu|hun)\d?$/.test(id)||['yaorou','yaozha'].includes(id))return 'yao';return ITCAT[id]||'other'}
const CATN={herb:'灵草',ore:'矿木',pill:'丹药',fu:'符阵',yao:'妖材'};
function mkEvTick(){const m=mk();if(m.evAt==null||S.time>=m.evAt||m.evAt>S.time+7*3600){m.ev=Math.random()<.25?0:1+Math.floor(Math.random()*(MKEV.length-1));m.evAt=S.time+6*3600;if(m.ev&&!gains)log(`坊市行情：${MKEV[m.ev].n}——${MKEV[m.ev].d}`,'')}}
const mkMul=id=>{const m=mk(),e=MKEV[m.ev||0];return clamp(1+(e.m[itCat(id)]||0),.5,1.5)};
/* 卖给坊市的价：市价 × 行情 */
const sellP=id=>Math.max(1,Math.round(ITEMS[id].v*mkMul(id)*(1+(B.sellp||0))));
