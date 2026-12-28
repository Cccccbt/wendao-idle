/* 新方案：一组改过的数，页面顶上「线上 / 新方案」一键切换。没有就写 null。
   {n:'名字', d:'日期', kn:{数的 id:值}, kits:{boss:{'4|火':['火 招*占位 …']},farm:{},low:{},grad:{}}}
   id 见 /mnt/project-files/lab/旋钮清单.json；kits 是在新数下重搜出来的排法，写法同 kits.js，和原有的合在一起挑最快的 */
var LABPLAN=null;
/* 新方案里一定没有的几条，不用在 kn 里再写：兼修的四张暗表、体法合一、持剑给法术加成、法武齐鸣 */
if(LABPLAN){const z={jf:0,fw:0};for(let b=0;b<5;b++){z['tfh.'+b]=0;for(const p of '金水木火土')z[`ke.${p}.${b}`]=1;for(const p of '拳掌腿剑')z[`kd.${p}.${b}`]=1;for(let i=0;i<4;i++)z[`duf.${i}.${b}`]=1;for(let i=0;i<3;i++)z[`duw.${i}.${b}`]=1}LABPLAN.kn={...z,...LABPLAN.kn}}
if(LABPLAN&&LABPLAN.kits&&typeof LABK!=='undefined')for(const t in LABPLAN.kits)for(const k in LABPLAN.kits[t])LABK[t][k]=[...LABPLAN.kits[t][k],...(LABK[t][k]||[])];
