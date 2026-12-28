/* 新方案：一组改过的数，页面顶上「线上 / 新方案」一键切换。没有就写 null。
   {n:'名字', d:'日期', kn:{数的 id:值}, kits:{boss:{'4|火':['火 招*占位 …']},farm:{},low:{},grad:{}}}
   id 见 /mnt/project-files/lab/旋钮清单.json；kits 是在新数下重搜出来的排法，写法同 kits.js，和原有的合在一起挑最快的 */
var LABPLAN=null;
if(LABPLAN&&LABPLAN.kits&&typeof LABK!=='undefined')for(const t in LABPLAN.kits)for(const k in LABPLAN.kits[t])LABK[t][k]=[...LABPLAN.kits[t][k],...(LABK[t][k]||[])];
