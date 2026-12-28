/* 战斗数值设计线程自己用的（不进仓库）：在实验室的后台线程上加两样。
   1. 一种活 eval：跑一段脚本看明细。
   2. 试「大招占一格」：活里带 dzs:'own'（占本侧一位）或 'opp'（占对面一位）时，五系带五行灭绝、四门带万武归宗的人少一个招位（core.js 的副本里 faSlots、wuSlots 认 self.DZS）。 */
importScripts('worker.js'+self.location.search);
{const o=self.onmessage;self.onmessage=async e=>{const j=e.data,k=(j.c&&j.c.k)||(j.who&&j.who.k)||'',bt=j.c?j.c.bt:j.who?j.who.bt:0,kn=j.kn||{},m=j.dzs||'';
 self.DZS=!m?'':k==='fa5'&&kn['dz.wx.'+bt]>0?(m==='own'?'fa':'wu'):k==='wu4'&&kn['dz.ww.'+bt]>0?(m==='own'?'wu':'fa'):'';self.ZJT=j.zjt||null;self.BRK=j.brk||0;self.TKS=j.tks||0;if(j.kwx&&typeof SPLM!=='undefined')for(const id in j.kwx){self.KW0=self.KW0||{};if(!self.KW0[id])self.KW0[id]={...SPLM[id].kw};SPLM[id].kw={...self.KW0[id],...j.kwx[id]}}self.PZC=j.pzc||null;self.EKM=j.ekm==null?null:j.ekm;self.SPW=j.spw||0;self.SPX=j.spm?p=>{const a=j.spm[FA5.includes(p)?'f':'w'];return Array.isArray(a)?a[labB()]:a}:null;if(typeof ORDC!=='undefined')ORDC={};
 if(j.t!=='eval')return o(e);try{await LREADY;const kn2=JSON.stringify(j.kn);if(kn2!==LWK){labApply(j.kn);LWK=kn2}LABV.cut=1;if(j.who)labSet(j.who);postMessage({id:j.id,r:(0,eval)(j.code)})}catch(x){postMessage({id:j.id,err:x.message})}}}
