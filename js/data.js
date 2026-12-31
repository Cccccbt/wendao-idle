/* ===================== 游戏数据 ===================== */
const ELS=['金','木','水','火','土'];
const KE={金:'木',木:'土',土:'水',水:'火',火:'金'}; // A 克 KE[A]
const SHENG={金:'水',水:'木',木:'火',火:'土',土:'金'}; // A 生 SHENG[A]
const ELC={金:'#f2d36b',木:'#7fcf7a',水:'#7fb8f0',火:'#ff8a6a',土:'#d9b07a',魂:'#c890ff'};

/* ---- 物品（可堆叠） ---- */
const ITEMS={
// 灵草与灵田
ningl:{n:'凝露草',ic:'herb',c:'#9fe0c8',v:2},chiyan:{n:'赤炎花',ic:'herb',c:'#e2483a',v:6},anshen:{n:'安神草',ic:'herb',c:'#c8b0f0',v:9},xuanbing:{n:'玄冰莲',ic:'herb',c:'#9cc8ff',v:15},lingzhi:{n:'九叶灵芝',ic:'herb',c:'#b06ad0',v:35},
linggu:{n:'灵谷',ic:'grain',c:'#f2d36b',v:4,d:'灵兽饲料，也用来炼兽丹与安神香'},
s_ningl:{n:'凝露草种',ic:'seed',c:'#9fe0c8',v:3,seed:1},s_linggu:{n:'灵谷种',ic:'seed',c:'#f2d36b',v:4,seed:1},s_chiyan:{n:'赤炎花种',ic:'seed',c:'#e2483a',v:8,seed:1},s_anshen:{n:'安神草种',ic:'seed',c:'#c8b0f0',v:10,seed:1},s_xuanbing:{n:'玄冰莲种',ic:'seed',c:'#9cc8ff',v:20,seed:1},s_lingzhi:{n:'灵芝孢子',ic:'seed',c:'#b06ad0',v:45,seed:1},
yaozha:{n:'药渣',ic:'grain',c:'#8a6a4a',v:1,d:'炼丹剩下的药渣{1|，施进灵田能增产五成}'},
// 灵木
zhu:{n:'青竹',ic:'log',c:'#6fae5a',v:2},wutong:{n:'梧桐木',ic:'log',c:'#b9874a',v:6},leiji:{n:'雷击木',ic:'log',c:'#5a5a7a',v:15},jianmu:{n:'建木枝',ic:'log',c:'#e0b040',v:35},
// 矿石
chitong:{n:'赤铜矿',ic:'ore',c:'#e08a4a',v:3},xuantie:{n:'玄铁矿',ic:'ore',c:'#2b3038',v:8},hanjing:{n:'寒晶',ic:'ore',c:'#a8e4ff',v:18},xingchen:{n:'星辰砂',ic:'ore',c:'#ffd76a',v:40},
zhusha:{n:'朱砂',ic:'ore',c:'#d0303a',v:6,d:'掘灵矿副产物{1|，调制灵墨}{2|与阵纹}'},lingjing:{n:'灵晶',ic:'gem',c:'#c890ff',v:60,d:'掘矿时偶得，祭炼法宝用，也能当灵石使'},
// 锭
tongding:{n:'赤铜锭',ic:'ingot',c:'#e08a4a',v:9},tieding:{n:'玄铁锭',ic:'ingot',c:'#4a5260',v:29},handing:{n:'寒晶锭',ic:'ingot',c:'#a8e4ff',v:66},xingding:{n:'星辰锭',ic:'ingot',c:'#ffd76a',v:150},
// 妖兽材料
zixiadan:{n:'紫霞丹',ic:'pill',c:'#d08ae0',v:300,d:'服紫霞丹修炼时消耗'},xuepudan:{n:'血菩丹',ic:'pill',c:'#e2483a',v:159,d:'服血菩丹修炼时消耗'},jiuqiaodan:{n:'九窍丹',ic:'pill',c:'#ffd76a',v:534,d:'服九窍丹修炼时消耗'},
yd5:{n:'五阶妖丹',ic:'core',c:'#ff5ac8',v:2400},yy1:{n:'一阶妖元丹',ic:'pill',c:'#e08060',v:72,d:'以妖丹为主药炼成，炼化所得远胜生吞'},yy2:{n:'二阶妖元丹',ic:'pill',c:'#a060e0',v:240,d:'以妖丹为主药炼成，炼化所得远胜生吞'},yy3:{n:'三阶妖元丹',ic:'pill',c:'#60a0e0',v:480,d:'以妖丹为主药炼成，炼化所得远胜生吞'},yy4:{n:'四阶妖元丹',ic:'pill',c:'#f2c050',v:1230,d:'以妖丹为主药炼成，炼化所得远胜生吞'},yy5:{n:'五阶妖元丹',ic:'pill',c:'#ff7ad8',v:5000,d:'以妖丹为主药炼成，炼化所得远胜生吞'},
yd1:{n:'一阶妖丹',ic:'core',c:'#d0603a',v:15},yd2:{n:'二阶妖丹',ic:'core',c:'#8a3ad0',v:45},yd3:{n:'三阶妖丹',ic:'core',c:'#3a8ad0',v:120},yd4:{n:'四阶妖丹',ic:'core',c:'#f2b632',v:300},
yaogu:{n:'一阶妖骨',ic:'bone',c:'#efe6d2',v:2},yaoxue:{n:'一阶妖血',ic:'blood',c:'#b3261e',v:2},yaopi:{n:'一阶妖皮',ic:'skin',c:'#b9874a',v:2},yaohun:{n:'二阶妖魂',ic:'soul',c:'#c890ff',v:25,d:'炼化以涨神识'},yaorou:{n:'妖兽肉',ic:'meat',c:'#c86a5a',v:5,d:'灵兽饲料'},
// 丹药
huichun:{n:'回春丹',ic:'pill',c:'#f28aa0',v:2,heal:90},peiyuan:{n:'培元丹',ic:'pill',c:'#e67a3a',v:3,heal:250},huanhun:{n:'九转还魂丹',ic:'pill',c:'#d0304e',v:130,heal:450},
juqi:{n:'聚气丹',ic:'pill',c:'#8fe0b0',v:24,d:'服聚气丹修炼时消耗'},yaoyu:{n:'药浴丹',ic:'pill',c:'#e6a23a',v:14,d:'药浴淬体时消耗'},
qingxin:{n:'清心丹',ic:'pill',c:'#cfe8ff',v:30,d:'神识修行时服用'},anxiang:{n:'安神香',ic:'pill',c:'#b8a0e0',v:23,d:'点香观想，涨神识'},
shoudan:{n:'兽丹',ic:'pill',c:'#d9b07a',v:62,d:'喂给灵兽大涨经验，也是灵兽进化材料'},
yanshou:{n:'延寿丹',ic:'pill',c:'#7fcf7a',v:305,d:'从前添寿元的旧丹，如今用不上了，可以卖掉'},
xisui:{n:'洗髓丹',ic:'pill',c:'#e4f4ff',v:250,use:'xisui',d:'易筋换一门根骨时用（金丹起，在「根骨灵根」页）'},
wudao:{n:'悟道茶',ic:'tea',c:'#8fc46a',v:81,use:'buff',bf:'wudao',uses:150,d:'所有经验 ×1.50，管 150 次'},
zhuji:{n:'筑基丹',ic:'pill',c:'#f2b632',v:128,bv:150,d:'渡筑基小劫时自动服用，雷伤 -15%'},jinyuan:{n:'金元丹',ic:'pill',c:'#ffd23a',v:500,d:'渡金丹小劫时自动服用，雷伤 -15%'},ningying:{n:'凝婴丹',ic:'pill',c:'#c890ff',v:1100,bv:1500,d:'渡元婴劫时自动服用，天雷伤害 -15%'},huashen:{n:'化神丹',ic:'pill',c:'#f4fbff',v:2180,bv:5000,d:'渡化神天劫{4|、圆满劫}时自动服用，天雷伤害 -15%'},
// 符
fuzhi:{n:'符纸',ic:'paper',c:'#6fae5a',v:5},lingmo:{n:'灵墨',ic:'blood',c:'#3a1a4a',v:14,d:'朱砂调妖血而成'},
fu_huo:{n:'火弹符',ch:'火',ic:'fu',c:'#e2483a',v:19,fk:'atk',pw:15,el:'火'},fu_lei:{n:'雷火符',ic:'fu',c:'#7a5af0',v:80,fk:'atk',pw:55,el:'金'},fu_wl:{n:'五雷正法符',ic:'fu',c:'#3a6af0',v:151,fk:'atk',pw:210,el:'金'},
fu_jin:{n:'金光符',ic:'fu',c:'#c58a00',v:30,fk:'def',pw:70},fu_xw:{n:'玄武符',ic:'fu',c:'#1f6a5a',v:96,fk:'def',pw:300},
fu_xing:{n:'神行符',ic:'fu',c:'#2f8f7a',v:25,use:'buff',bf:'shenxing',uses:100,d:'寻灵草、取灵木、掘灵矿速度 +25%，管 100 次'},fu_fengrang:{n:'丰穰符',ic:'fu',c:'#d9a868',v:170,use:'buff',bf:'fengrang',uses:100,d:'寻灵草、取灵木、掘灵矿收获量 +20%，管 100 次'},fu_ling:{n:'聚灵符',ic:'fu',c:'#c890ff',v:36,use:'buff',bf:'juling',uses:100,d:''},
fu_hufa:{n:'护法符',ic:'fu',c:'#f2b632',v:49,d:'渡筑基{1|、金丹}小劫时自动使用，雷威 -5%（与功法、顿悟等合计最多 -10%）'},fu_yushou:{n:'御兽符',ic:'fu',c:'#d9b07a',v:35,d:'斩妖时妖兽气血低于两成时有几率收服'},fu_pojin:{n:'破禁符',ic:'fu',c:'#9cc8ff',v:127,d:'进入有禁制的秘境'},
// 阵
zhenwen:{n:'核心阵纹',ic:'pan',c:'#d0303a',v:12,d:'阵盘与傀儡的核心部件'},
z_juling:{n:'聚灵阵盘',ic:'pan',c:'#f28aa0',v:40,zl:'life',zb:{xp_cult:.2},d:'生活阵：修炼经验 +20%'},
z_jingxin:{n:'静心阵盘',ic:'pan',c:'#cfe8ff',v:50,zl:'life',zb:{cut_shen:.1},d:'生活阵：神识间隔 -10%'},
z_wuxing:{n:'五行阵盘',ic:'pan',c:'#7fcf7a',v:70,zl:'life',zb:{spd_herb:.15,spd_wood:.15,spd_mine:.15},d:'生活阵：采集速度 +15%'},
z_dihuo:{n:'地火阵盘',ic:'pan',c:'#ff8a3a',v:110,zl:'life',zb:{spd_alch:.15,spd_forge:.15,spd_fu:.15},d:'生活阵：炼丹、炼器、制符速度 +15%'},
z_sha:{n:'诛邪杀阵盘',ic:'pan',c:'#e2483a',v:180,zl:'war',zb:{dmg:.05},d:'战斗阵：伤害 +5%（占 5 神识）'},
z_mi:{n:'迷踪阵盘',ic:'pan',c:'#9cc8ff',v:86,zl:'war',zb:{eva:25,red:.05},d:'战斗阵：身法 +20，减伤 5%（占 5 神识）'},
z_hufa:{n:'护法阵盘',ic:'pan',c:'#f2b632',v:300,d:'渡劫时布下护法阵，每道雷先由阵法吸收一部分（破甲雷只吸收一半）{2|，阵法耐久随布阵等级提升}'},z_pojin:{n:'破禁阵盘',ic:'pan',c:'#9cc8ff',v:200,d:'进入有禁制的秘境'},
// 傀儡部件
kq_qu:{n:'傀儡躯干',ic:'puppet',c:'#b9874a',v:60},kq_jie:{n:'傀儡关节',ic:'puppet',c:'#5c6470',v:88},
// 杂项
lingmai:{n:'灵脉图',ic:'map',c:'#d9c79a',v:800,use:'lingmai',d:'按图迁居，洞府品阶提升一级'},
xuehe_clue:{n:'血河碑拓',ic:'slip',c:'#8a1a1a',v:0,d:'一块残碑的拓片，提到一处名叫「血河」的{2|秘境}{<2|地方}……'},
leijie:{n:'雷劫晶',ic:'gem',c:'#9cc8ff',v:500,d:'天劫残留的晶石，能卖不少灵石'},
/* 扩充材料与成品 */
qingye:{n:'青叶草',ic:'herb',c:'#9fe0a0',v:4},
ziyun:{n:'紫云花',ic:'herb',c:'#c890ff',v:13},
xuelian:{n:'天山雪莲',ic:'herb',c:'#eaf6ff',v:17},
longxian:{n:'龙涎草',ic:'herb',c:'#7fd0b8',v:27},
xueputi:{n:'血菩提',ic:'herb',c:'#e2483a',v:34},
qicai:{n:'七彩灵花',ic:'herb',c:'#f2b2e0',v:44},
huolingguo:{n:'火灵果',ic:'herb',c:'#ff8a3a',v:56},
tianxin:{n:'天心莲',ic:'herb',c:'#ffd76a',v:72},
youming:{n:'幽冥花',ic:'herb',c:'#7a5af0',v:91},
wannian:{n:'万年参',ic:'herb',c:'#d9b07a',v:117},
jiuzhuan:{n:'九转还魂草',ic:'herb',c:'#8fe0b0',v:149},
daocao:{n:'九叶道草',ic:'herb',c:'#a8e4a0',v:190},
xianling:{n:'仙灵果',ic:'herb',c:'#ffe07a',v:242},
hundunlian:{n:'混沌青莲',ic:'herb',c:'#6fe0c8',v:309},
songmu:{n:'青松木',ic:'log',c:'#5f8a5a',v:4},
tanxiang:{n:'檀香木',ic:'log',c:'#b9874a',v:6},
tiemu:{n:'铁木',ic:'log',c:'#6c7686',v:12},
hanzhu:{n:'寒竹',ic:'log',c:'#bfe8ff',v:15},
zitan:{n:'紫檀灵木',ic:'log',c:'#8a4a6a',v:28},
xuefeng:{n:'血枫木',ic:'log',c:'#c0403a',v:38},
luohun:{n:'落魂木',ic:'log',c:'#6a5a8a',v:51},
yanghun:{n:'养魂木',ic:'log',c:'#7fb8a0',v:68},
fusang:{n:'扶桑木',ic:'log',c:'#ff9a5a',v:91},
xingmu:{n:'星纹木',ic:'log',c:'#9cc8ff',v:122},
busi:{n:'不死木',ic:'log',c:'#8fd06a',v:164},
qinglong:{n:'青龙木',ic:'log',c:'#4fc0a0',v:220},
jianmushen:{n:'建木神枝',ic:'log',c:'#e8c56a',v:294},
baiyin:{n:'白银矿',ic:'ore',c:'#d8dde4',v:4},
chijin:{n:'赤金矿',ic:'ore',c:'#e8b04a',v:6},
zijing:{n:'紫晶',ic:'ore',c:'#b07ae0',v:12},
xuanhuang:{n:'玄黄石',ic:'ore',c:'#c9a46a',v:28},
huolingshi:{n:'火灵石',ic:'ore',c:'#ff6a3a',v:38},
leiwenshi:{n:'雷纹石',ic:'leiwen',c:'#8a7aff',v:51},
gengjin:{n:'庚金',ic:'ore',c:'#f2e2a0',v:68},
yunxing:{n:'陨星铁',ic:'ore',c:'#5a6a8a',v:91},
tianwaitie:{n:'天外玄铁',ic:'ore',c:'#3a3a6a',v:122},
hundunshi:{n:'混沌石',ic:'ore',c:'#4a5a5a',v:164},
wuse:{n:'五色神石',ic:'ore',c:'#f2a0c0',v:220},
xirang:{n:'息壤',ic:'ore',c:'#a08a5a',v:294},
huiyuan:{n:'回元丹',ic:'pill',c:'#f28a8a',v:6,heal:100},
huiling:{n:'回灵散',ic:'pill',c:'#9cc8ff',v:12,d:'从前回灵力用的旧丹，如今用不上了，可以卖掉'},yangling:{n:'养灵丹',ic:'pill',c:'#7fb8f0',v:40,d:'从前回灵力用的旧丹，如今用不上了，可以卖掉'},xuanling:{n:'玄灵丹',ic:'pill',c:'#5a9ae8',v:110,d:'从前回灵力用的旧丹，如今用不上了，可以卖掉'},lingquanlu:{n:'灵泉露',ic:'pill',c:'#6ad0f0',v:190,d:'从前回灵力用的旧丹，如今用不上了，可以卖掉'},taiqingye:{n:'太清玉液',ic:'pill',c:'#c8e8ff',v:420,d:'从前回灵力用的旧丹，如今用不上了，可以卖掉'},
zifu:{n:'紫府丹',ic:'pill',c:'#c890ff',v:82,d:'服紫府丹修炼时消耗'},
cuiti:{n:'淬体丹',ic:'pill',c:'#b0683a',v:72,d:'炼体时服用'},
yangshen:{n:'养神丹',ic:'pill',c:'#cfe8ff',v:81,d:'服养神丹修炼神识时消耗'},
ningyuan:{n:'凝元丹',ic:'pill',c:'#5fd0e8',v:72,d:'炼法时服用'},
longxiandan:{n:'龙涎丹',ic:'pill',c:'#7fd0b8',v:116,d:'服龙涎丹修炼时消耗'},
shengsheng:{n:'生生造化丹',ic:'pill',c:'#ff9aa0',v:11,heal:350},
jingangdan:{n:'金刚丹',ic:'pill',c:'#c89a2a',v:115,d:'炼体时服用'},
qicaidan:{n:'七彩灵丹',ic:'pill',c:'#f2b2e0',v:185,d:'七彩观想时消耗'},
tianxindan:{n:'天心丹',ic:'pill',c:'#ffd76a',v:333,d:'天心修炼时消耗'},
youmingdan:{n:'幽冥丹',ic:'pill',c:'#7a5af0',v:302,d:'幽冥炼魂时消耗'},
dahuan:{n:'大还丹',ic:'pill',c:'#ff6a6a',v:51,heal:800},
wanshoudan:{n:'万寿丹',ic:'pill',c:'#d9b07a',v:516,d:'万寿炼体时消耗'},
jiuzhuandan:{n:'九转还魂丹',ic:'pill',c:'#8fe0b0',v:263,d:'还魂养神时消耗'},
taiqing:{n:'太清丹',ic:'pill',c:'#a8e4ff',v:763,d:'太清炼法时消耗'},
xianlingdan:{n:'仙灵丹',ic:'pill',c:'#ffe07a',v:927,d:'仙灵修炼时消耗'},
jiuzhuanjin:{n:'九转金丹',ic:'pill',c:'#ffcf3a',v:1074,heal:2000},
gengding:{n:'庚金锭',ic:'ingot',c:'#f2e2a0',v:213,d:'炼器材料'},
hunding:{n:'混沌锭',ic:'ingot',c:'#4a6a6a',v:545,d:'炼器材料'},
fu_huoyan:{n:'火鸦符',ic:'fu',c:'#ff8a3a',v:38,fk:'atk',pw:40,el:'火'},
fu_tiebu:{n:'铁布符',ic:'fu',c:'#a9b4c4',v:82,fk:'def',pw:180},
fu_bingpo:{n:'冰魄符',ic:'fu',c:'#bfe8ff',v:88,fk:'atk',pw:110,el:'水'},
fu_dajl:{n:'大聚灵符',ic:'fu',c:'#c890ff',v:83,use:'buff',bf:'juling',uses:300,d:''},
fu_gengjin:{n:'庚金剑符',ic:'fu',c:'#f2e2a0',v:187,fk:'atk',pw:300,el:'金'},
fu_taiyi:{n:'太乙护身符',ic:'fu',c:'#e8c56a',v:140,fk:'def',pw:700},
fu_jiutian:{n:'九天雷符',ic:'fu',c:'#8a7aff',v:302,fk:'atk',pw:450,el:'金'},
fu_dashen:{n:'大神行符',ic:'fu',c:'#2f8f7a',v:168,use:'buff',bf:'shenxing',uses:300,d:'寻灵草、取灵木、掘灵矿速度 +25%，管 300 次'},
fu_sanmei:{n:'三昧真火符',ic:'fu',c:'#ff6a3a',v:241,fk:'atk',pw:750,el:'火'},
fu_mingwang:{n:'不动明王符',ic:'fu',c:'#ffcf3a',v:353,fk:'def',pw:1600},
fu_taishang:{n:'太上敕令符',ic:'fu',c:'#a8e4ff',v:683,fk:'atk',pw:1200,el:'金'},
fu_jingang:{n:'金刚不坏符',ic:'fu',c:'#e8c56a',v:397,fk:'def',pw:3000},
fu_zhanxian:{n:'斩仙符',ic:'fu',c:'#ff4a4a',v:517,fk:'atk',pw:2000,el:'金'},
z_baicao:{n:'百草阵盘',ic:'pan',c:'#9fe0a0',v:120,zl:'life',zb:{yld_herb:.06,yld_wood:.06,yld_mine:.06}},
z_danhuo:{n:'丹火大阵盘',ic:'pan',c:'#ff8a3a',v:146,zl:'life',zb:{dbl_alch:.03,dbl_fu:.03,cut_forge:.05}},
z_wanjian:{n:'万剑杀阵盘',ic:'pan',c:'#f2e2a0',v:185,zl:'war',zb:{dmg:.06}},
z_zhoutian:{n:'周天星斗阵盘',ic:'pan',c:'#9cc8ff',v:195,zl:'life',zb:{xp_cult:.3,xp_fa:.2}},
z_liangyi:{n:'两仪微尘阵盘',ic:'pan',c:'#cfe8ff',v:226,zl:'war',zb:{eva:40,red:.1}},
z_jiugong:{n:'九宫聚灵阵盘',ic:'pan',c:'#f28aa0',v:328,zl:'life',zb:{xp_cult:.4,xp_ti:.2,xp_shen:.2}},
z_dutian:{n:'都天神煞阵盘',ic:'pan',c:'#c0403a',v:433,zl:'war',zb:{dmg:.07}},
z_bagua:{n:'先天八卦阵盘',ic:'pan',c:'#ffd76a',v:395,zl:'life',zb:{spd_alch:.3,spd_forge:.3,spd_fu:.3}},
z_zhuxian:{n:'诛仙剑阵盘',ic:'pan',c:'#ff4a4a',v:624,zl:'war',zb:{dmg:.08,steal:.05}},
z_wanxiang:{n:'万象聚灵阵盘',ic:'pan',c:'#c890ff',v:879,zl:'life',zb:{xp_all:.15}},
z_hunyuan:{n:'混元一气阵盘',ic:'pan',c:'#6fe0c8',v:681,zl:'war',zb:{red:.15,eva:30}},
z_tiandi:{n:'天地大阵盘',ic:'pan',c:'#ffe07a',v:1271,zl:'life',zb:{xp_all:.25}},
xilingguo:{n:'洗灵果',ic:'pill',c:'#9fe0a0',v:3000,use:'xiling',d:'去掉一系灵根，灵根越少越精纯'},
jin_jp:{n:'金之精魄',ic:'gem',c:'#f2e2a0',v:1500,use:'jingpo',el:'金',d:'提纯金灵根用'},
mu_jp:{n:'木之精魄',ic:'gem',c:'#7fcf7a',v:1500,use:'jingpo',el:'木',d:'提纯木灵根用'},
shui_jp:{n:'水之精魄',ic:'gem',c:'#7fb8f0',v:1500,use:'jingpo',el:'水',d:'提纯水灵根用'},
huo_jp:{n:'火之精魄',ic:'gem',c:'#ff7a5a',v:1500,use:'jingpo',el:'火',d:'提纯火灵根用'},
tu_jp:{n:'土之精魄',ic:'gem',c:'#d9b07a',v:1500,use:'jingpo',el:'土',d:'提纯土灵根用'},
leisui:{n:'雷霆灵髓',ic:'gem',c:'#a88aff',v:5000,use:'mutate',el:'金',d:'金系灵根圆满所需的灵髓，另需事迹做满、该系提纯两次'},
bingsui:{n:'玄冰灵髓',ic:'gem',c:'#bfe8ff',v:5000,use:'mutate',el:'水',d:'水系灵根圆满所需的灵髓，另需事迹做满、该系提纯两次'},
fengsui:{n:'青岚灵髓',ic:'gem',c:'#8fe0b0',v:5000,use:'mutate',el:'木',d:'木系灵根圆满所需的灵髓，另需事迹做满、该系提纯两次'},
yansui:{n:'赤炎灵髓',ic:'gem',c:'#ff7a3a',v:5000,use:'mutate',el:'火',d:'火系灵根圆满所需的灵髓，另需事迹做满、该系提纯两次'},
ansui:{n:'幽冥灵髓',ic:'gem',c:'#8a6ab0',v:5000,use:'mutate',el:'土',d:'土系灵根圆满所需的灵髓，另需事迹做满、该系提纯两次'}
};

/* ---- 法宝底材（实例化，带品质与词条） ---- */
const GEAR={
qingfeng:{n:'青锋剑',slot:'weapon',atk:5,el:'金',tier:1,c:'#7fd0b8'},qingyun:{n:'青云袍',slot:'armor',def:4,hp:20,tier:1,c:'#6fb0c8'},
xuanjian:{n:'玄铁重剑',slot:'weapon',atk:12,el:'土',tier:2,c:'#5c6470'},xuangui:{n:'玄龟甲',slot:'armor',def:9,hp:60,tier:2,c:'#4a6a58'},
hanshuang:{n:'寒霜剑',slot:'weapon',atk:22,el:'水',tier:3,c:'#bfe8ff'},bingcan:{n:'冰蚕衣',slot:'armor',def:16,hp:130,tier:3,c:'#e4f4ff'},
xingyun:{n:'星陨剑',slot:'weapon',atk:38,el:'金',tier:4,c:'#ffd76a'},xingyi:{n:'星辰法衣',slot:'armor',def:28,hp:260,tier:4,c:'#3a3a8a'},
qingyuguan:{n:'青玉冠',slot:'head',def:2,hp:15,tier:1,c:'#c9a46a'},xuantieguan:{n:'玄铁冠',slot:'head',def:5,hp:40,tier:2,c:'#a9b4c4'},bingpoguan:{n:'冰魄冠',slot:'head',def:9,hp:90,tier:3,c:'#bfe8ff'},xingchenguan:{n:'星辰冠',slot:'head',def:16,hp:180,tier:4,c:'#ffd76a'},
wenyupei:{n:'温玉佩',slot:'neck',mp:15,tier:1,c:'#c9a46a'},lingwenpei:{n:'灵纹佩',slot:'neck',mp:35,sp:0.03,tier:2,c:'#a9b4c4'},hanyupei:{n:'寒玉佩',slot:'neck',mp:70,sp:0.06,tier:3,c:'#bfe8ff'},xinghunpei:{n:'星魂佩',slot:'neck',mp:130,sp:0.1,tier:4,c:'#ffd76a'},
zhupifeng:{n:'青竹披风',slot:'back',def:1,hp:10,tier:1,c:'#c9a46a'},shoupichang:{n:'兽皮大氅',slot:'back',def:3,hp:35,tier:2,c:'#a9b4c4'},bingcanpifeng:{n:'冰蚕披风',slot:'back',def:6,hp:80,tier:3,c:'#bfe8ff'},xinghepifeng:{n:'星河披风',slot:'back',def:11,hp:160,tier:4,c:'#ffd76a'},
tongling:{n:'青铜铃',slot:'off',sp:0.05,mp:10,tier:1,c:'#c9a46a'},xuanhulu:{n:'玄铁葫芦',slot:'off',sp:0.1,mp:20,tier:2,c:'#a9b4c4'},hanbingjing:{n:'寒冰镜',slot:'off',sp:0.16,mp:40,tier:3,c:'#bfe8ff'},xingdoupan:{n:'星斗盘',slot:'off',sp:0.24,mp:70,tier:4,c:'#ffd76a'},
tonghuwan:{n:'铜护腕',slot:'hand',wsp:0.05,atk:2,tier:1,c:'#c9a46a'},tiehuwan:{n:'玄铁护腕',slot:'hand',wsp:0.1,atk:5,crit:0.02,tier:2,c:'#a9b4c4'},hanjinghuwan:{n:'寒晶护腕',slot:'hand',wsp:0.16,atk:9,crit:0.03,tier:3,c:'#bfe8ff'},xingwenhuwan:{n:'星纹护腕',slot:'hand',wsp:0.24,atk:16,crit:0.05,tier:4,c:'#ffd76a'},
tongjie:{n:'赤铜戒',slot:'ring',atk:1,mp:10,tier:1,c:'#c9a46a'},tiejie:{n:'玄铁戒',slot:'ring',wsp:0.03,atk:3,mp:20,tier:2,c:'#a9b4c4'},hanjingjie:{n:'寒晶戒',slot:'ring',wsp:0.06,atk:6,mp:40,tier:3,c:'#bfe8ff'},xingchenjie:{n:'星辰戒',slot:'ring',wsp:0.1,atk:10,mp:70,tier:4,c:'#ffd76a'},
buxue:{n:'云纹布靴',slot:'feet',def:1,dodge:0.02,tier:1,c:'#c9a46a'},jifengxue:{n:'疾风靴',slot:'feet',def:3,dodge:0.04,tier:2,c:'#a9b4c4'},taxuexue:{n:'踏雪靴',slot:'feet',def:5,dodge:0.06,tier:3,c:'#bfe8ff'},xingbuxue:{n:'星步靴',slot:'feet',def:9,dodge:0.08,tier:4,c:'#ffd76a'},
zxweapon:{n:'紫霄剑',slot:'weapon',atk:65,el:'金',tier:5,c:'#c890ff'},
zxarmor:{n:'紫霄道袍',slot:'armor',def:48,hp:442,tier:5,c:'#c890ff'},
zxhead:{n:'紫霄冠',slot:'head',def:27,hp:306,tier:5,c:'#c890ff'},
zxneck:{n:'紫霄佩',slot:'neck',mp:221,sp:0.17,tier:5,c:'#c890ff'},
zxback:{n:'紫霄披风',slot:'back',def:19,hp:272,tier:5,c:'#c890ff'},
zxoff:{n:'紫霄钟',slot:'off',sp:0.41,mp:119,tier:5,c:'#c890ff'},
zxhand:{n:'紫霄护腕',slot:'hand',wsp:0.41,atk:27,crit:0.07,tier:5,c:'#c890ff'},
zxring:{n:'紫霄戒',slot:'ring',wsp:0.17,atk:17,mp:119,tier:5,c:'#c890ff'},
zxfeet:{n:'紫霄靴',slot:'feet',def:15,dodge:0.11,tier:5,c:'#c890ff'},
hyweapon:{n:'混元剑',slot:'weapon',atk:106,el:'火',tier:6,c:'#ff7a3a'},
hyarmor:{n:'混元道袍',slot:'armor',def:78,hp:728,tier:6,c:'#ff7a3a'},
hyhead:{n:'混元冠',slot:'head',def:45,hp:504,tier:6,c:'#ff7a3a'},
hyneck:{n:'混元佩',slot:'neck',mp:364,sp:0.28,tier:6,c:'#ff7a3a'},
hyback:{n:'混元披风',slot:'back',def:31,hp:448,tier:6,c:'#ff7a3a'},
hyoff:{n:'混元珠',slot:'off',sp:0.67,mp:196,tier:6,c:'#ff7a3a'},
hyhand:{n:'混元护腕',slot:'hand',wsp:0.67,atk:45,crit:0.11,tier:6,c:'#ff7a3a'},
hyring:{n:'混元戒',slot:'ring',wsp:0.28,atk:28,mp:196,tier:6,c:'#ff7a3a'},
hyfeet:{n:'混元靴',slot:'feet',def:25,dodge:0.18,tier:6,c:'#ff7a3a'}
};
const SLOTS=['head','neck','back','weapon','armor','off','hand','ring','feet'];
const GSLOTN={head:'发冠',neck:'玉佩',back:'披风',weapon:'兵器',armor:'法衣',off:'法器',hand:'护腕',ring:'灵戒',feet:'云靴'};
const QN=['凡品','良品','上品','极品'],QC=['#93ada6','#7fcf7a','#7fb8f0','#f2b632'];
const AFFIX=[
{k:'atkp',n:'攻击 +{v}%',r:[5,15]},{k:'crit',n:'暴击 +{v}%',r:[3,10]},{k:'steal',n:'吸血 {v}%',r:[2,6]},{k:'combo',n:'连击 {v}%',r:[5,12]},
{k:'burn',n:'灼烧几率 {v}%',r:[5,15]},{k:'freeze',n:'冰封几率 {v}%',r:[4,10]},{k:'thunder',n:'雷击几率 {v}%',r:[5,12]},
{k:'reflect',n:'反震 {v}%',r:[5,15]},{k:'hpp',n:'气血 +{v}%',r:[5,15]},{k:'redp',n:'减伤 {v}%',r:[2,6]}];

/* ---- 技艺 ---- */
const SK={
cult:{n:'修炼',ic:'lotus',c:'#f28aa0',g:'修行'},ti:{n:'炼体',ic:'body',c:'#d9a07a',g:'修行'},fa:{n:'炼法',ic:'flame',c:'#ff7a3a',g:'修行'},shen:{n:'神识',ic:'eye',c:'#c890ff',g:'修行'},
herb:{n:'寻灵草',ic:'herb',c:'#9fe0c8',g:'采集'},wood:{n:'取灵木',ic:'log',c:'#6fae5a',g:'采集'},mine:{n:'掘灵矿',ic:'ore',c:'#e08a4a',g:'采集'},farm:{n:'灵田',ic:'field',c:'#7fcf7a',g:'采集'},
alch:{n:'炼丹',ic:'pill',c:'#f2b632',g:'百艺'},forge:{n:'炼器',ic:'anvil',c:'#7fd0b8',g:'百艺'},fu:{n:'制符',ic:'fu',c:'#e2483a',g:'百艺'},zhen:{n:'布阵',ic:'pan',c:'#c890ff',g:'百艺'},kui:{n:'傀儡术',ic:'puppet',c:'#d9b07a',g:'百艺',req:3},
yushou:{n:'御兽',ic:'paw',c:'#ffb03a',g:'伙伴'}};
const GATHER=['herb','wood','mine'];
const TOOLN={herb:['寻灵罗盘','青玉灵盘','玄铁灵盘','寒晶灵盘'],wood:['竹木飞剑','青钢飞剑','玄铁飞剑','寒晶飞剑'],mine:['青石开山印','精铁开山印','玄铁开山印','寒晶开山印']};
const TOOLIC={herb:'compass',wood:'sword',mine:'seal'},TOOLC=['#9a8a6a','#e08a4a','#4a5260','#a8e4ff'];

/* 法术：dmg 基础伤害 cost 灵力 cd 冷却 el 五行 kw 关键词 */
const ACT={
cult:[
{id:'x1',lv:1,t:3,xp:10,n:'静坐吐纳',d:'引气入体'}],
ti:[
{id:'t1',lv:1,t:3,xp:10,n:'举鼎',d:'打熬筋骨'}],
fa:[
{id:'fa1',lv:1,t:3,xp:10,n:'静心观想',d:'观想灵台，凝练法力'}],
shen:[
{id:'n1',lv:1,t:3,xp:10,n:'观想',d:'澄心观想'}],
herb:[],
wood:[],
mine:[],
alch:[
],
forge:[
],
fu:[
],
zhen:[
],
kui:[
],
yushou:[{id:'y1',lv:1,t:4,xp:15,n:'驯兽',d:'陪灵兽练习（需有灵兽）'}]
};
ACT.forge.sort((a,b)=>a.lv-b.lv);
/* ---- v0.56 装备特色：固定特效、同阶多选、妖兽专属材料、秘境残兵、宗门器谱、人王剑谱 ---- */
Object.assign(ITEMS,{
langya:{n:'狼王牙',ic:'bone',c:'#d8d0c0',v:40,d:'黑风妖狼掉落（有保底），炼狼牙刃'},
weimao:{n:'九尾灵毛',ic:'skin',c:'#f4f4f4',v:120,d:'九尾狐王掉落（有保底）。铭刻一阶、二阶法宝，炼啸月狼牙坠，也作妖王引子'},
nilin:{n:'蛟龙逆鳞',ic:'gem',c:'#5aa0b0',v:150,d:'黑水蛟掉落（有保底），炼碧落刺、龙鳞甲'},
gusui:{n:'魔将骨髓',ic:'bone',c:'#e8d8b0',v:300,d:'白骨魔将掉落（有保底）。铭刻三阶法宝，炼覆海蛟鳞冠，也作妖王引子'},
leiling:{n:'雷鹰翎羽',ic:'skin',c:'#7a8aff',v:500,d:'雷鹰掉落（有保底），炼器的料'},
longxin:{n:'炎龙心火',ic:'flame',c:'#ff6a2a',v:1500,d:'炎龙掉落（有保底），炼焚天剑'},
guike:{n:'玄龟甲壳',ic:'bone',c:'#4a8a7a',v:1500,d:'渊海玄龟掉落（有保底），炼玄武盾、长生玉佩'},
wuxue:{n:'玄武精血',ic:'blood',c:'#2f8f7a',v:4000,d:'玄武真灵掉落（有保底），炼破魔剑'},
wuyu:{n:'金乌真羽',ic:'flame',c:'#ffd23a',v:4000,d:'金乌掉落（有保底），炼器的料'},
mogu:{n:'天魔骨',ic:'bone',c:'#a02a3a',v:10000,d:'天魔尊掉落（有保底），炼天魔骨剑'},
pu_hongchen:{n:'红尘剑谱',ic:'slip',c:'#f2d36b',v:5000,pu:1,d:'器谱，留在储物袋里即可：炼器里可合铸红尘剑。来源：炼器 60 级后炼飞剑时偶遇老铸剑师'},
pu_wuxing:{n:'五行剑谱',ic:'slip',c:'#7fcf7a',v:5000,pu:1,d:'器谱，留在储物袋里即可：炼器里可合铸五行剑。来源：玄武真灵'},
pu_wanyao:{n:'万妖剑谱',ic:'slip',c:'#ff9a3a',v:5000,pu:1,d:'器谱，留在储物袋里即可：炼器里可合铸万妖剑。来源：天魔尊'},
pu_tiangang:{n:'天罡剑谱',ic:'slip',c:'#9cc8ff',v:5000,pu:1,d:'器谱，留在储物袋里即可：炼器里可合铸天罡剑。来源：宗门宝库（真传以上），或自建宗门打赢宗门战'},
pu_taigu:{n:'太古剑谱',ic:'slip',c:'#c8a878',v:5000,pu:1,d:'器谱，留在储物袋里即可：炼器里可合铸太古剑。来源：寒渊、天外魔域秘境宝箱'},
pu_renwang:{n:'人王剑谱',ic:'slip',c:'#ffe27a',v:20000,pu:1,d:'器谱，留在储物袋里即可：炼器里可铸人王剑。来源：五柄合剑同在身边时，五剑共鸣自悟'},
cb_duanshui:{n:'断水残剑',ic:'sword',c:'#8ab0c0',v:200,d:'落霞秘境宝箱所得（有保底）。在炼器里修复成断水剑'},
cb_baigu:{n:'白骨古剑残片',ic:'sword',c:'#d8c8a8',v:600,d:'万骨冢宝箱所得（有保底）。在炼器里修复成白骨古剑'},
cb_fentian:{n:'焚天古剑残锋',ic:'sword',c:'#e2783a',v:2000,d:'焚天秘境宝箱所得（有保底）。在炼器里修复成焚天古剑'},
cb_hanyuan:{n:'寒渊沉剑',ic:'sword',c:'#9cc8ff',v:6000,d:'寒渊秘境宝箱所得（有保底）。在炼器里修复成寒渊古剑'},
cb_tianwai:{n:'天外陨剑',ic:'sword',c:'#c890ff',v:15000,d:'天外魔域秘境宝箱所得（有保底）。在炼器里修复成天外陨剑'}});
/* 妖兽专属材料：[材料, 掉率]，连续未掉满 ceil(2.5/掉率) 只必掉 */
const SPMAT={huwang:['weimao',.3],gujiang:['gusui',.3],yanlong:['longxin',.25],xuanwu:['wuxue',.25],tianmozun:['mogu',.25]};
/* 秘境残兵：通关宝箱 25%，连续 4 次没出必出 */
const DGRELIC={luoxia:'cb_duanshui',wangu:'cb_baigu',fentian:'cb_fentian',hanyuan:'cb_hanyuan',tianwai:'cb_tianwai'};
/* fx：固定特效（随品质 ×1+0.1·品）；arch：流派标签；nr：不进随机掉落 */
Object.assign(GEAR,{
qingteng:{n:'青藤剑',slot:'weapon',atk:4,el:'木',tier:1,c:'#6fae5a',arch:'毒修',fx:{kw_poison:1}},
langyaren:{n:'狼牙刃',slot:'weapon',atk:4,el:'金',tier:1,c:'#d8d0c0',arch:'速攻',fx:{kw_combo:.15}},
huanyue:{n:'幻月披风',slot:'back',def:2,hp:20,tier:1,c:'#e8e0ff',arch:'身法',fx:{eva:5,soul:.05}},
biluo:{n:'碧落刺',slot:'weapon',atk:10,el:'木',tier:2,c:'#5aa0b0',arch:'破甲',fx:{kw_pierce:.3}},
xuewen:{n:'血纹刀',slot:'weapon',atk:10,el:'土',tier:2,c:'#b3261e',arch:'吸血',fx:{steal:.04,hpp:.05}},
zhanyao:{n:'斩妖刀',slot:'weapon',atk:11,el:'金',tier:2,c:'#e8d8b0',arch:'斩妖',fx:{mobDmg:.15}},
longlin:{n:'龙鳞甲',slot:'armor',def:10,hp:70,tier:2,c:'#5aa0b0',arch:'反震',fx:{red:.03,kw_reflect:.06}},
fentian:{n:'焚天剑',slot:'weapon',atk:22,el:'火',tier:3,c:'#ff6a2a',arch:'烈火',fx:{kw_burn:.3,'el_火':.08}},
leiyu:{n:'雷羽剑',slot:'weapon',atk:20,el:'金',tier:3,c:'#7a8aff',arch:'雷修',fx:{kw_thunder:.25,crit:.03}},
zhenyue:{n:'镇岳重剑',slot:'weapon',atk:27,el:'土',tier:3,c:'#8a7a5a',arch:'重击',fx:{critDmg:.4}},
yulei:{n:'御雷靴',slot:'feet',def:5,dodge:.06,tier:3,c:'#7a8aff',arch:'渡劫',fx:{kw_thunder:.08,trib:.03}},
hanpo:{n:'寒魄剑',slot:'weapon',atk:34,el:'水',tier:4,c:'#bfe8ff',arch:'控制',fx:{kw_freeze:.12}},
pomo:{n:'破魔剑',slot:'weapon',atk:34,el:'金',tier:4,c:'#2f8f7a',arch:'破魔',fx:{bossDmg:.18}},
lingshu:{n:'灵枢剑',slot:'weapon',atk:32,el:'木',tier:4,c:'#9fe0c8',arch:'节能',fx:{mpSave:.2,mpRegen:.25}},
xuanwudun:{n:'玄武盾',slot:'off',sp:.12,mp:40,tier:4,c:'#4a8a7a',arch:'厚土',fx:{red:.05,kw_reflect:.1}},
changsheng:{n:'长生玉佩',slot:'neck',mp:110,sp:.08,tier:4,c:'#9fe0c8',arch:'长生',fx:{hpp:.12}},
zhanjie:{n:'斩劫剑',slot:'weapon',atk:58,el:'金',tier:5,c:'#a8e4ff',arch:'渡劫',fx:{trib:.08}},
jinwujian:{n:'金乌剑',slot:'weapon',atk:62,el:'火',tier:5,c:'#ffd23a',arch:'烈火',fx:{kw_burn:.3,'el_火':.12}},
mogujian:{n:'天魔骨剑',slot:'weapon',atk:66,el:'土',tier:5,c:'#a02a3a',arch:'天魔',fx:{steal:.05,bossDmg:.1}},
/* 宗门器谱：宗门宝库兑换 */
sw_ql:{n:'青岚剑',slot:'weapon',atk:22,el:'木',tier:3,c:'#2f8f7a',nr:1,sect:'ql',arch:'百艺',fx:{xp_all:.03,melee:.05}},
sw_dd:{n:'丹火剑',slot:'weapon',atk:20,el:'火',tier:3,c:'#e2783a',nr:1,sect:'dd',arch:'丹修',fx:{'el_火':.1,burnRed:.1}},
sw_tj:{n:'天剑',slot:'weapon',atk:24,el:'金',tier:3,c:'#9cc8ff',nr:1,sect:'tj',arch:'剑修',fx:{melee:.1,crit:.03}},
sw_wf:{n:'符纹剑',slot:'weapon',atk:20,el:'水',tier:3,c:'#c9a6ff',nr:1,sect:'wf',arch:'符修',fx:{fu:.15,spell:.05}},
sw_yl:{n:'御灵剑',slot:'weapon',atk:20,el:'土',tier:3,c:'#d9b07a',nr:1,sect:'yl',arch:'御兽',fx:{beast:.15}},
sw_xh:{n:'饮血刀',slot:'weapon',atk:60,el:'',tier:5,c:'#c0303a',nr:1,sect:'xh',arch:'血修',fx:{steal:.04,melee:.06}},
/* 秘境古剑：残兵修复 */
gj_duanshui:{n:'断水剑',slot:'weapon',atk:6,el:'水',tier:1,c:'#8ab0c0',nr:1,arch:'控制',fx:{kw_freeze:.06}},
gj_baigu:{n:'白骨古剑',slot:'weapon',atk:13,el:'金',tier:2,c:'#d8c8a8',nr:1,arch:'魂修',fx:{soul:.1,kw_pierce:.15}},
gj_fentian:{n:'焚天古剑',slot:'weapon',atk:24,el:'火',tier:3,c:'#e2783a',nr:1,arch:'烈火',fx:{kw_burn:.2,dmg:.04}},
gj_hanyuan:{n:'寒渊古剑',slot:'weapon',atk:38,el:'水',tier:4,c:'#9cc8ff',nr:1,arch:'控制',fx:{kw_freeze:.08,red:.03}},
gj_tianwai:{n:'天外陨剑',slot:'weapon',atk:66,el:'土',tier:5,c:'#c890ff',nr:1,arch:'重击',fx:{dmg:.06,critDmg:.2}},
/* 人王剑谱：五柄合剑与人王剑 */
rw_hongchen:{n:'红尘剑',slot:'weapon',atk:60,el:'金',tier:5,c:'#f2d36b',nr:1,rw:1,arch:'红尘',fx:{xp_all:.05,melee:.1}},
rw_wuxing:{n:'五行剑',slot:'weapon',atk:58,el:'',tier:5,c:'#7fcf7a',nr:1,rw:1,arch:'五行',fx:{'el_金':.1,'el_木':.1,'el_水':.1,'el_火':.1,'el_土':.1,dmg:.05}},
rw_wanyao:{n:'万妖剑',slot:'weapon',atk:58,el:'金',tier:5,c:'#ff9a3a',nr:1,rw:1,arch:'斩妖',fx:{mobDmg:.2,steal:.03}},
rw_tiangang:{n:'天罡剑',slot:'weapon',atk:58,el:'金',tier:5,c:'#9cc8ff',nr:1,rw:1,arch:'破魔',fx:{bossDmg:.15,red:.04}},
rw_taigu:{n:'太古剑',slot:'weapon',atk:60,el:'土',tier:5,c:'#c8a878',nr:1,rw:1,arch:'破甲',fx:{kw_pierce:.3,crit:.05}},
rw_renwang:{n:'人王剑',slot:'weapon',atk:125,el:'',tier:6,c:'#ffe27a',nr:1,rw:2,arch:'人王',fx:{dmg:.15,crit:.05,xp_all:.05},bsb:{pugong:.25,jifeng:.25,pojunj:.25,cangfeng:.25,b_yujian:.25}}});
const RWB=[
{id:'hongchen',n:'红尘剑',g:'rw_hongchen',d:'从青锋剑开始，各阶段的常规飞剑',s:['qingfeng','xuanjian','hanshuang','xingyun','zxweapon']},
{id:'wuxing',n:'五行剑',g:'rw_wuxing',d:'金木水火土，五行法器各一件',s:['wp_lun4','wp_zhang4','wp_zhu4','wp_fan4','wp_yin4']},
{id:'wanyao',n:'万妖剑',g:'rw_wanyao',d:'妖兽与首领身上的妖宝',s:['yb_gubang','yb_gudao','yb_longjiao','yb_yingguan','yb_wuyu']},
{id:'tiangang',n:'天罡剑',g:'rw_tiangang',d:'五大正道宗门的传承器谱',s:['sw_ql','sw_dd','sw_tj','sw_wf','sw_yl']},
{id:'taigu',n:'太古剑',g:'rw_taigu',d:'秘境里出土、修复如初的上古残兵',s:['gj_duanshui','gj_baigu','gj_fentian','gj_hanyuan','gj_tianwai']}];
/* 下架的旧剑还认：料位上写新的那件，手里有旧剑可以直接投，得到过旧剑也算这一格（v0.197.0） */
const RWALT={wp_lun4:'langyaren',wp_zhang4:'qingteng',wp_zhu4:'hanpo',wp_fan4:'fentian',wp_yin4:'zhenyue',yb_yingguan:'leiyu',yb_wuyu:'jinwujian'};
const rwGot=(c,x)=>!!(c['g_'+x]||RWALT[x]&&c['g_'+RWALT[x]]);
const RWSET={};RWB.forEach(b=>b.s.forEach(x=>RWSET[x]=b.id));
/* 合剑与人王剑：普通炼器方子，gin 为要消耗的法宝（法宝囊里闲置的，任意品质） */
RWB.forEach((b,i)=>ACT.forge.push({id:'fw'+i,lv:60,t:8,xp:3000,n:'合铸'+b.n,pu:'pu_'+b.id,in:{gengding:4,lingjing:10},gin:[...b.s],gear:b.g}));
ACT.forge.push({id:'fw5',lv:80,t:10,xp:20000,n:'铸人王剑',pu:'pu_renwang',in:{hunding:3,lingjing:30},gin:RWB.map(b=>b.g),gear:'rw_renwang'});
const PUDROP={xuanwu:['pu_wuxing',.15],tianmozun:['pu_wanyao',.12]},PUDG={hanyuan:.15,tianwai:.25};
ACT.forge.push(
{id:'fs1',lv:6,t:4,xp:32,in:{tongding:2,zhu:3,yaopi:1},gear:'qingteng'},
{id:'fs2',lv:9,t:4,xp:34,in:{tongding:2,langya:2},gear:'langyaren'},
{id:'fs3',lv:12,t:4,xp:36,in:{tongding:2,weimao:1,yaopi:2},gear:'huanyue'},
{id:'fs4',lv:20,t:5,xp:85,in:{tieding:3,nilin:1,wutong:2},gear:'biluo'},
{id:'fs5',lv:21,t:5,xp:85,in:{tieding:3,yaoxue:4},gear:'xuewen'},
{id:'fs6',lv:23,t:5,xp:90,in:{tieding:3,gusui:1,yaogu:3},gear:'zhanyao'},
{id:'fs7',lv:24,t:5,xp:90,in:{tieding:4,nilin:2},gear:'longlin'},
{id:'fs8',lv:36,t:6,xp:190,in:{handing:3,longxin:1,lingjing:2},gear:'fentian'},
{id:'fs9',lv:38,t:6,xp:190,in:{handing:3,leiling:2,lingjing:1},gear:'leiyu'},
{id:'fs10',lv:40,t:6.5,xp:200,in:{handing:5,yaogu:6},gear:'zhenyue'},
{id:'fs11',lv:41,t:6,xp:200,in:{handing:2,leiling:1,yaopi:4},gear:'yulei'},
{id:'fs12',lv:56,t:7,xp:430,in:{xingding:3,hanjing:6,lingjing:2},gear:'hanpo'},
{id:'fs13',lv:57,t:7,xp:430,in:{xingding:3,wuxue:1},gear:'pomo'},
{id:'fs14',lv:58,t:7,xp:430,in:{xingding:3,jianmu:3,lingjing:2},gear:'lingshu'},
{id:'fs15',lv:58,t:7,xp:430,in:{xingding:2,guike:2},gear:'xuanwudun'},
{id:'fs16',lv:59,t:7,xp:430,in:{xingding:2,guike:1,lingjing:2},gear:'changsheng'},
{id:'fs17',lv:66,t:7,xp:1000,in:{gengding:3,leiwenshi:3},gear:'zhanjie'},
{id:'fs18',lv:68,t:7,xp:1050,in:{gengding:3,wuyu:2},gear:'jinwujian'},
{id:'fs19',lv:72,t:7.5,xp:1100,in:{gengding:3,mogu:1},gear:'mogujian'});

/* ---- v0.63 多用途材料与特殊丹药：丹方需先得到（df_*，留在储物袋即可），未得的方子不显示 ---- */
Object.assign(ITEMS,{
wufadan:{n:'悟法丹',ic:'pill',c:'#c890ff',v:225,use:'gfxp',d:'服下后指定一部功法增加其圆满所需熟练度的 10%'},
mingxin:{n:'明心丹',ic:'pill',c:'#9fdcff',v:245,use:'mvxp',d:'服下后排进顺序的招式各增 20 熟练度，选中的基础战法增 150 熟练度'},
shouxuedan:{n:'兽血淬体丹',ic:'pill',c:'#c0503a',v:36,use:'tixp',tx:.2,d:'妖兽精血淬体：炼体经验 +本级所需的 20%'},
longxuedan:{n:'龙血淬体丹',ic:'pill',c:'#e04a4a',v:540,use:'tixp',tx:.6,d:'蛟龙精血淬体：炼体经验 +本级所需的 60%'},
lingshoudan:{n:'灵兽丹',ic:'pill',c:'#d9b07a',v:155,use:'beastxp',d:'出战灵兽各得 300 经验'},
qh_jin:{n:'庚金亲和丹',ic:'pill',c:'#f2e2a0',v:600,use:'elaff',el:'金',d:'金系亲和 +150（同用金系招式斩妖 150 只）'},
qh_mu:{n:'乙木亲和丹',ic:'pill',c:'#7fcf7a',v:600,use:'elaff',el:'木',d:'木系亲和 +150'},
qh_shui:{n:'癸水亲和丹',ic:'pill',c:'#7fb8f0',v:600,use:'elaff',el:'水',d:'水系亲和 +150'},
qh_huo:{n:'丙火亲和丹',ic:'pill',c:'#ff7a5a',v:600,use:'elaff',el:'火',d:'火系亲和 +150'},
qh_tu:{n:'戊土亲和丹',ic:'pill',c:'#d9b07a',v:600,use:'elaff',el:'土',d:'土系亲和 +150'},
lieyangdan:{n:'烈阳丹',ic:'pill',c:'#ff8a3a',v:220,use:'buff',bf:'lieyang',uses:100,d:'火系法术伤害 +5%，管 100 只妖兽'},
hanpodan:{n:'寒魄丹',ic:'pill',c:'#bfe8ff',v:220,use:'buff',bf:'hanpo',uses:100,d:'水系法术伤害 +5%，管 100 只妖兽'},
leimingdan:{n:'雷鸣丹',ic:'pill',c:'#a88aff',v:220,use:'buff',bf:'leiming',uses:100,d:'金系法术伤害 +5%，管 100 只妖兽'},
qingmudan:{n:'青木丹',ic:'pill',c:'#8fe0b0',v:220,use:'buff',bf:'qingmu',uses:100,d:'木系法术伤害 +5%，管 100 只妖兽'},
jubaoxiang:{n:'聚宝香',ic:'incense',c:'#ffd24a',v:160,use:'buff',bf:'jubao',uses:100,d:'斩妖双倍 +20%：妖丹、妖材有几率掉两份，管 100 只妖兽'},
luxindan:{n:'炉心丹',ic:'pill',c:'#ffb45a',v:260,use:'buff',bf:'luxin',uses:100,d:'全部经验 +5%，管 100 次'},
houtudan:{n:'厚土丹',ic:'pill',c:'#c9a46a',v:220,use:'buff',bf:'houtu',uses:100,d:'土系法术伤害 +5%、减伤 +5%，管 100 只妖兽'}});
/* 直接服用、直接贴的限时加成：只在做这些事时起效，做一次扣一次（v0.164）。清心丹、聚灵符是旧版用掉还没用完的 */
const GA3=['herb','wood','mine'],BUFSK={shenxing:GA3,fengrang:GA3,lieyang:['combat'],hanpo:['combat'],leiming:['combat'],qingmu:['combat'],houtu:['combat'],chihe:['combat'],jubao:['combat'],tongling:['yushou','combat'],qingxin:['shen'],juling:['cult','ti'],wudao:null,luxin:null};/* null：什么都算 */
const BUFFB={lieyang:{'el_火':.05},hanpo:{'el_水':.05},leiming:{'el_金':.05},qingmu:{'el_木':.05},houtu:{'el_土':.05,red:.05},qingxin:{cut_shen:.12},fengrang:{yld_herb:.2,yld_wood:.2,yld_mine:.2},jubao:{dbl_kill:.2},chihe:{melee:.05},luxin:{xp_all:.05}};
/* 六种斗法丹：同时服着几种，每斩一只只扣剩得最多的那种一次，一样多照这个次序（cntUse） */
const DOUF=['lieyang','hanpo','leiming','qingmu','houtu','chihe'];
const DF=[
['wufa','悟法丹',null,'炼丹偶得；丹鼎谷藏经阁'],
['mingxin','明心丹',null,'炼丹偶得；丹鼎谷藏经阁'],
['shouxue','兽血淬体丹',null,'斩杀黑风妖狼偶得'],
['longxue','龙血淬体丹',null,'斩杀黑水蛟偶得'],
['qinhe','五行亲和丹',null,'炼丹偶得（一张丹方含五种）'],
['zhandan','斗法丹',null,'炼丹偶得（一张丹方含六种）'],
['luxin','炉心丹',null,'奇缘「炉中丹方」']];
DF.forEach(([id,n,a,src])=>{ITEMS['df_'+id]={n:n+'丹方',ic:'slip',c:'#f2b632',v:2000,pu:1,d:`丹方，留在储物袋里即可：炼丹里可炼${n}。来源：${src}`};if(a)ACT.alch.push({...a,pu:'df_'+id})});
Object.assign(ITEMS,{df_lingshou:{n:'灵兽丹丹方',ic:'slip',c:'#f2b632',v:2000,pu:1,d:'旧丹方。灵兽丹如今人人会炼，这张方子留作纪念'}});
const DFDROP={wolf:['df_shouxue',.06],jiao:['df_longxue',.06]};
const DFROLL=['df_wufa','df_mingxin','df_qinhe','df_zhandan'];
/* 百艺至宝：每门技艺一件终极器物。图谱靠技艺圆满领悟（等级+累计次数后，每次活动偶得，带保底），方子未得图谱前隐藏；至宝留在储物袋即生效，不可出售 */
const ZBAO=[
{id:'zb_shennong',n:'神农鼎',ic:'ding',c:'#f2b632',isk:'alch',sk:'forge',lv:86,need:3000,in:{hunding:3,taiqing:2,jiuzhuandan:2,wanshoudan:2,dahuan:16},b:{dbl_alch:.1,spd_alch:.1,xp_alch:.1,burnRed:.3},why:'丹火将熄未熄之际，炉壁映出一尊古鼎虚影，鼎纹你一笔一笔记了下来',d:'上古神农尝百草、炼百丹之鼎。'},
{id:'zb_zaohua',n:'造化炉',ic:'furnace',c:'#ff7a3a',isk:'forge',sk:'forge',lv:95,need:3000,in:{hunding:5,wuse:3,xirang:2,lingjing:30},b:{dbl_forge:.15,spd_forge:.1},why:'千锤万炼之后，地火忽然倒卷成炉形，你看清了它的每一道火脉',d:'熔炼天地、再造万物之炉。'},
{id:'zb_qingdi',n:'青帝锄',ic:'hoe',c:'#8fe0b0',isk:'herb',sk:'forge',lv:88,need:3000,in:{hunding:3,hundunlian:1,xianling:2,daocao:2,jianmushen:1},b:{dbl_herb:.15,spd_herb:.1,farm:.25},why:'采药时一株老参开口说话，指点你去看山中一柄青色古锄的残痕',d:'青帝司春，一锄落处百草生。'},
{id:'zb_kaishan',n:'开山神镐',ic:'pick',c:'#e08a4a',isk:'mine',sk:'forge',lv:90,need:3000,in:{hunding:3,xirang:2,wuse:2,tianwaitie:3},b:{dbl_mine:.15,spd_mine:.15,lingjing:.5},why:'矿脉深处一面石壁上刻着开山图，镐痕至今未平',d:'大禹治水时开山所用的神镐。'},
{id:'zb_jianmu',n:'建木神斧',ic:'axe',c:'#6fae5a',isk:'wood',sk:'forge',lv:89,need:3000,in:{hunding:3,jianmushen:2,qinglong:3,busi:3},b:{dbl_wood:.15,spd_wood:.15},why:'伐到一截建木残根，年轮里藏着一柄斧形的纹路',d:'传说中曾砍下建木一枝的神斧。'},
{id:'zb_tianji',n:'天机笔',ic:'brush',c:'#e2483a',isk:'fu',sk:'fu',lv:92,need:3000,in:{jianmuzhi:10,taiyinmo:15,fu_taishang:3,fu_jingang:3},b:{fu:.2,dbl_fu:.15,spd_fu:.1},why:'一道符画到最后一笔，朱砂自己走了下去，在纸上写出了一支笔的炼法',d:'一笔落下，可泄天机。'},
{id:'zb_qiankun',n:'乾坤阵盘',ic:'pan',c:'#c890ff',isk:'zhen',sk:'zhen',lv:92,need:3000,in:{z_hunyuan:2,z_wanxiang:2,xrding:4,jjding:2},b:{zch:.5,yld_zhen:.1,dbl_zhen:.1},why:'刻到第三千道阵纹时，满室阵纹自行流转，合成一面乾坤盘的图样',d:'一盘之中自有乾坤。'},
{id:'zb_hetu',n:'河图洛书',ic:'hetu',c:'#9fe0c8',isk:'shen',sk:'zhen',lv:90,need:1500,in:{putimu:5,taiyinmo:10,taiqing:1,hundunlian:1},b:{xp_cult:.1,xp_shen:.15,xp_ti:.05,xp_fa:.05,bt:.05},why:'神游太虚时见龙马负图、神龟背书，醒来后满纸都是黑白点数',d:'天地之数尽在其中，参之可明大道。'},
{id:'zb_wanshou',n:'万兽图录',ic:'beastbook',c:'#ffb03a',isk:'yushou',sk:'fu',lv:85,need:1500,in:{jianmuzhi:10,taiyinmo:10,yd5:3,xianlingdao:10},b:{beast:.2,dbl_yushou:.1,spd_yushou:.1},why:'灵兽们围着你伏了一圈，你忽然看懂了它们身上的纹路',d:'录尽天下妖兽真形。'}];
ZBAO.forEach((z,k)=>{z.pu='zt_'+z.id.slice(3);ITEMS[z.id]={n:z.n,ic:z.ic,c:z.c,v:50000,zbao:z,d:`百艺至宝。${z.d}留在储物袋里即生效，不可出售。`};
ITEMS[z.pu]={n:z.n+'图谱',ic:'slip',c:z.c,v:5000,pu:1,d:`至宝图谱，留在储物袋里即可：${SK[z.sk].n}里可炼${z.n}（${z.lv} 级）。`};
ACT[z.sk].push({id:'zb'+k,lv:z.lv,t:30,xp:6000,in:z.in,out:{[z.id]:1},pu:z.pu,zbao:1})});
/* 妖兽研究：累计斩杀（跨世累计）分五层，越研究越好打、掉得越多 */
const RESN=['未识','初识','识性','通晓','精研','圆满'];
/* 层数门槛分两档：普通妖兽、首领（v0.161.0 普通妖兽不再分轻松、苦战，统一 80 只圆满） */
const REST={mob:[5,12,25,45,80],boss:[1,2,4,6,10]},resT=m=>REST[m.boss?'boss':'mob'];
/* 每只圆满的全局加成：普通、首领。普通妖兽共 40 种，全满 +16% */
/* 研究满一种给所有小妖、首领加的掉落：RESMOB、RESBOSS，在 bal.js 末尾 */
const RESD=['看清战斗特性；对它伤害 +1%','看清完整掉率；它的掉落 +15%','对它伤害 +2%、受它伤害 -10%；专属材料几率 +30%','它身上的丹方、器谱、功法遗藏几率翻倍；收服几率 +20%','对它伤害 +4%、受伤 -15%、掉落 +30%；普通妖兽每圆满一种，所有小妖掉落 +0.1%；首领每圆满一只，所有首领掉落 +1%'];
/* 炼体、炼法、神识阶段：到等级后做一次「关隘」动作（耗材料），逐阶得到永久加成；不卡等级。
   规格 63：每道三样 = 本门用品（写在第一位，别处按第一样认用品）、本门的丹或符、一样妖兽独有材料；每境界第一道只给底子（气血、灵力上限、暴击），最后一道给大头，三门同境界同一类 */
const STG={
ti:[{n:'淬皮',lv:5,in:{cuipizhen:1,tongpidan:5,shoujin:3},b:{hpp:.05},d:'兽筋牵着银针刺遍周身，皮如韧革'},
{n:'锻骨',lv:20,in:{duanguchui:1,shougudan:10,shedan:10},b:{red:.04},d:'敷上蛇胆，乌金重锤一寸寸敲过，骨节渐密，更经得住打'},
{n:'固骨',lv:25,in:{guguding:1,cuiti:10,yaorou:4},b:{hpp:.05},d:'寒晶为钉定住周身骨骼，再以妖兽肉补足血气'},
{n:'易筋',lv:40,in:{yijindai:1,jiaolindan:15,youlin:15},b:{melee:.1,cdr:.03},d:'冰魄带缠身，幽磷冷火烘开筋络，出手更重也更快'},
{n:'洗髓',lv:45,in:{xisuizhen:1,jingangdan:15,yimi:8},b:{hpp:.05},d:'以针引蚁蜜入骨，洗去髓中杂质，血气更足'},
{n:'炼血',lv:60,in:{lianxueding:1,fenxuedan:20,rongyanhe:20},b:{hpp:.05,cuts_ti:.2},d:'熔岩核投进赤阳鼎，坐在鼎中把周身血气炼过一遍，往后炼体更快'},
{n:'换血',lv:65,in:{huanxuezhen:1,yugudan:20,xueaosui:10},b:{hpp:.05},d:'以针引出凡血，雪獒髓化作新血补入'},
{n:'淬骨',lv:80,in:{cuiguchi:1,longxiangdan:25,diefen:25},b:{hpp:.05,steal:.03},d:'蝶粉调进星髓灌骨，骨色如玉，伤敌时能夺回血气'},
{n:'金身',lv:85,in:{jinshending:1,sushendan:25,xingmi:15},b:{hpp:.05},d:'金身钉钉住周身大穴，星蜜封口，淬出金身'},
{n:'不坏',lv:99,in:{jinshenlu:1,hongmengdan:30,xukonglin:30},b:{red:.05,dmg:.1,trib:.1},d:'披虚空鳞入混元炉中烧炼，金身自此不坏，雷劫也难伤'}],
fa:[{n:'开窍',lv:5,in:{kaiqiaodan:1,yangqisan:5,xiaomao:3},b:{mpp:.05},d:'以山魈毛通窍，灵窍初开，灵力有了容身之处'},
{n:'通窍',lv:20,in:{tongqiaodan:1,yinlingdan:10,huhao:10},b:{mpRegen:.05},d:'狐尾毫点过周身窍穴，连成一片，打斗时灵力回得更快'},
{n:'通脉',lv:25,in:{fu_tongmai:1,ningyuan:10,mangpi:4},b:{mpp:.05},d:'蟒皮裹身护住经脉，以符力冲开，灵力积得更厚'},
{n:'筑脉',lv:40,in:{fu_zhumai:1,yinleidan:15,yingu:15},b:{spell:.05,xp_fa:.03},d:'以阴骨为架重筑经脉，如渠引水，法术更重，炼法也更顺'},
{n:'凝丹',lv:45,in:{fu_ningdan:1,juyuandan:15,huojing:8},b:{mpp:.05},d:'火精煅烧，法力凝而成丹，灵力更厚'},
{n:'丹纹',lv:60,in:{fu_danwen:1,fentiandan:20,leiling:20},b:{mpRegen:.05,cuts_fa:.2},d:'雷鹰翎羽引雷，在丹上刻出纹路，灵力回转更快，炼法也更快'},
{n:'养婴',lv:65,in:{fu_yangying:1,guyingdan:20,bingjing:10},b:{mpp:.05},d:'冰精镇住心火，以符温养元婴，灵力更厚'},
{n:'婴变',lv:80,in:{fu_yingbian:1,xuanmingdan:25,jiaojin:25},b:{mpRegen:.1},d:'蛟筋为络，元婴蜕变，灵力生生不息'},
{n:'分神',lv:85,in:{fu_fenshen:1,canfadan:25,mopi:15},b:{mpp:.05},d:'魔皮为屏，神念附于法力，一分为二，灵力更厚'},
{n:'合道',lv:99,in:{fu_hedao:1,zhenmodan:30,wuyu:30},b:{mpRegen:.1,dmg:.05},d:'燃起金乌真羽，法力与天地相合，灵力不竭，出手更重'}],
shen:[{n:'入定',lv:5,in:{rudingxiang:3,anxiang:5,xiaomao:3},b:{crit:.01},d:'山魈毛捻作香芯，一炷香里心念不动，更看得清要害'},
{n:'守一',lv:20,in:{shouyixiang:3,dingshendan:10,huhao:10},b:{dodge:.02,dbl_alch:.02,dbl_forge:.015},d:'狐尾毫悬在鼻前而不颤，守住一念：身法更灵，炼丹、炼器都更容易一炉两件'},
{n:'凝神',lv:25,in:{dinghunxiang:3,jingxinxiang:10,mangpi:4},b:{crit:.01},d:'披蟒皮静坐，神识细入毫芒，更看得清要害'},
{n:'通玄',lv:40,in:{tongxuanxiang:3,lianhundan:15,yingu:15},b:{soul:.1,beast:.05,pupEff:.05},d:'以阴骨问幽，识破虚妄，神魂更凝练，御兽更从容'},
{n:'入微',lv:45,in:{zhenhunxiang:3,fu_juqi:10,huojing:8},b:{crit:.01},d:'盯住火精里跳动的火苗，神识细入微尘，更看得清要害'},
{n:'神游',lv:60,in:{shenyouxiang:3,chihundan:20,leiling:20},b:{soul:.1,beast:.05,pupEff:.05,cuts_shen:.2},d:'雷鹰翎羽引路，神识离体远游，御兽更从容，修炼神识也更快'},
{n:'定念',lv:65,in:{dingnianxiang:3,fu_ningyuan:15,bingjing:10},b:{crit:.01},d:'怀抱冰精，一念定住，不为外物所动，更看得清要害'},
{n:'化念',lv:80,in:{huanianxiang:3,jiuzhuandan:25,jiaojin:25},b:{cdr:.03,dodge:.02},d:'蛟筋为弦，一念化万念，战斗时心念更快，身法更灵'},
{n:'神念分身',lv:85,in:{fenshenxiang:3,fu_wufa:15,mopi:15},b:{crit:.01},d:'魔皮为躯，神念凝成分身：身外化身上限 +1'},
{n:'太虚',lv:99,in:{taixuxiang:3,bulaodan:30,wuyu:30},b:{xp_all:.03},d:'燃金乌真羽照路，神游太虚，万法皆明，学什么都更快'}]};
const STGSRC={ti:'炼体阶段',fa:'炼法阶段',shen:'神识阶段'};
for(const k in STG)STG[k].forEach((g,i)=>ACT[k].push({id:'stg_'+k+i,n:'关隘 · '+g.n,lv:g.lv,t:20,xp:g.lv*30,role:'gate',in:g.in,stg:{sk:k,i},d:g.d,self:1}));
/* 主题秘境的钥匙（留在储物袋即可） */
Object.assign(ITEMS,{k_yaowang:{n:'药王令',ic:'slip',c:'#8fe0b0',v:3000,pu:1,d:'药王遗府的通行令。来源：奇缘「隐藏药园」'},
tongling_egg:{n:'通灵兽蛋',ic:'egg',c:'#ffd9a0',v:3000,use:'egg',d:'从斩过的妖兽里选一种孵化，要用一张对应境界的御兽符，破壳就是灵兽阶。来源：奇缘「幼兽求救」'},
k_qizong:{n:'器宗残图',ic:'slip',c:'#e08a4a',v:3000,pu:1,d:'太古器宗遗址的残图。来源：奇缘「古修洞府」'},
k_leize:{n:'雷泽令',ic:'slip',c:'#a88aff',v:3000,pu:1,d:'雷泽的通行令。来源：斩杀雷鹰偶得（有保底）'},
k_longzu:{n:'龙族遗骨',ic:'slip',c:'#7fd0e0',v:3000,pu:1,d:'指向龙族遗迹的遗骨。来源：斩杀炎龙偶得（有保底）'}});
const KEYDROP={leiying:['k_leize',.02,'雷鹰羽下藏着一枚雷泽令'],yanlong:['k_longzu',.12,'炎龙的骸骨里有一截龙族遗骨']};
/* 奇缘：某门技艺练到一定程度后偶然触发，分几步推进，最后得永久加成与独有物品。每世可各走一遍。
   sk='combat' 时按修炼等级算开启（斩妖本身没有等级）；gf 给表里第一部还没学会的功法，都学会了给 gfx */
const QYC=[
{id:'dongfu',n:'古修洞府',sk:'mine',lv:30,p:.003,start:'你在矿脉深处挖出一枚残破玉简，字迹斑驳，似乎记着一处古修洞府',steps:[
 {t:'残破玉简上的字迹要以神识才能读出',need:()=>L('shen')>=35?'':'需要神识 35 级',btn:'解读玉简'},
 {t:'玉简指向一座被禁制封住的洞府，要以紫晶锭和灵墨破开禁制',cost:{ziding:10,lingmo:10},btn:'破开禁制'},
 {t:'洞府深处，一具守府傀儡睁开了眼',fight:'qy_guard',btn:'挑战守府傀儡'}],
 b:{dbl_forge:.075},items:{k_qizong:1,lingjing:20},rd:'得到古修的炼器手札（炼器双倍 +7.5%）和「器宗残图」'},
{id:'caiyao',n:'崖上采药人',sk:'herb',lv:10,p:.006,start:'采药时听见崖上有人呼救，是个采药人失足挂在半山腰的老松上',steps:[
 {t:'崖壁湿滑，要先扎一架竹梯',cost:{zhu:10},btn:'扎竹梯'},
 {t:'采药人摔断了腿，先用丹药止血',cost:{huichun:15},btn:'喂下回春丹'},
 {t:'背他下山，走走停停要一刻钟',wait:900}],
 b:{},items:{ningl:10},rd:'采药人把祖传的「游身靴」送给了你'},
{id:'liehu',n:'山中老猎户',sk:'combat',lv:10,p:.006,start:'山道上遇见一位老猎户，他盯着你的步子看了半天，说你出手总慢半拍',steps:[
 {t:'老猎户要看看你的本事，带他去斩妖',cnt:()=>S.meta.st.kills,n:30,u:'只妖兽'},
 {t:'老猎户想要几张妖皮补屋顶',cost:{yaopi:8},btn:'送上妖皮'}],
 b:{},items:{langya:3},rd:'老猎户教你抢先一步，把脚上的「先手靴」脱给了你'},
{id:'yaoyuan',n:'隐藏药园',sk:'herb',lv:40,p:.003,start:'采药时，一阵雾气后隐约露出一片无人照看的药园',steps:[
 {t:'药园被迷雾护着，要以神识看破',need:()=>L('shen')>=30?'':'需要神识 30 级',btn:'看破迷雾'},
 {t:'一条守园灵蛇盘在园门，饿得眼睛发红',cost:{yaorou:20},btn:'喂饱灵蛇'},
 {t:'园中灵药将熟未熟，守上一个时辰',wait:3600}],
 b:{dbl_herb:.05,farm:.1},items:{k_yaowang:1,tianxin:3,xueputi:5},rd:'采得满园灵药，园主遗下的药王令（寻灵草双倍 +5%、灵田产量 +10%）'},
{id:'qiling',n:'器灵初醒',sk:'forge',lv:65,p:.004,gear:1,start:'刚出炉的法宝里传来一个细小的声音：「……饿……」',steps:[
 {t:'器灵太虚弱，要以阴魂丝温养',cost:{yinhunsi:10},btn:'以阴魂丝温养'},
 {t:'器灵想见识天地，带它斩妖历练',cnt:()=>S.meta.st.kills,n:100,u:'只妖兽'},
 {t:'器灵要随你一同经历天劫才能稳固',need:()=>S.bt>=3?'':'需要元婴境界',btn:'与器灵同心'}],
 b:{dmg:.05,crit:.03},items:{},rd:'器灵认主，护你斩妖（伤害 +5%、暴击 +3%）'},
{id:'qianshi',n:'前世残梦',sk:'cult',lv:85,p:.002,start:'静坐时，你梦见自己站在一座陌生的山门前，身旁的人叫着另一个名字',steps:[
 {t:'继续静修，梦境会越来越清晰',cnt:()=>(S.st.acts||{}).cult||0,n:300,u:'次修炼'},
 {t:'以神识追溯梦中的前世',need:()=>L('shen')>=60?'':'需要神识 60 级',btn:'追溯前世'},
 {t:'前世未了的执念化作心魔拦在路上',fight:'qy_xinmo',btn:'斩前世心魔'}],
 b:{xp_all:.03},items:{},daoxin:30,rd:'想起了前世所学（全部经验 +3%），道心 +30'},
{id:'yihai',n:'前辈遗骸',sk:'combat',lv:40,p:.003,start:'山洞深处，一位前辈的遗骸盘膝而坐，石壁上刻着半篇功法',steps:[
 {t:'前辈坐化已久，先伐木为棺，让他入土为安',cost:{yinchen:30},btn:'安葬前辈'},
 {t:'石壁上的半篇功法残缺不全，要以神识参悟',need:()=>L('shen')>=45?'':'需要神识 45 级',btn:'参悟石刻'},
 {t:'参悟的动静惊醒了守洞的妖物',fight:'qy_dongyao',btn:'斩守洞妖物'}],
 b:{bossDmg:.04},items:{},gf:['leiyin','jinghong'],gfx:{lingjing:20},rd:'承前辈遗泽（首领伤害 +4%），补全了石壁上的功法'},
{id:'youshou',n:'幼兽求救',sk:'yushou',lv:15,p:.003,start:'林间一只幼兽被兽群围攻，浑身是血，朝你哀鸣',steps:[
 {t:'幼兽伤得很重，先用丹药吊住性命',cost:{huichun:50},btn:'救下幼兽'},
 {t:'幼兽醒了，饿得直叫',cost:{linggu:40},btn:'喂养幼兽'},
 {t:'幼兽要在厮杀里长出野性，带它斩妖',cnt:()=>S.meta.st.kills,n:200,u:'只妖兽'}],
 b:{beast:.15,byp:.15},items:{tongling_egg:1},rd:'幼兽归山前衔来一枚兽蛋谢你，从此百兽亲近（灵兽伤害 +15%、灵兽副产物 +15%）'},
{id:'danfang',n:'炉中丹方',sk:'alch',lv:45,p:.003,start:'丹炉里的火苗忽然扭成一行行古篆，是一张残缺的古丹方',steps:[
 {t:'古篆转瞬即逝，要以神识记下',need:()=>L('shen')>=40?'':'需要神识 40 级',btn:'抄下古篆'},
 {t:'残方缺了几味药，只能一炉一炉试',cnt:()=>(S.st.acts||{}).alch||0,n:200,u:'次炼丹'},
 {t:'只差一味主药，以三阶妖元丹补全',cost:{yy3:3},btn:'补全丹方'}],
 b:{pillEff:.05,dbl_alch:.05},items:{df_luxin:1},rd:'古方补全（丹药效果 +5%、炼丹双倍 +5%），得「炉心丹丹方」'}];
/* 几率逐次累加，到开启等级后最迟第 QYMAX 次动作必定开启 */
const QYMAX=600;
const QYCM={};QYC.forEach(q=>QYCM[q.id]=q);
const ZBM={};ZBAO.forEach(z=>ZBM[z.id]=z);
for(const k in ACT)ACT[k].forEach(a=>a.sk=k);
/* 数值：各技艺经验倍率（相对原始数值） */
const XPM={cult:.17,ti:.36,fa:.36,shen:.31,herb:.32,wood:.33,mine:.33,alch:.52,forge:1.2,fu:1.57,zhen:1.03,kui:.35,yushou:.24};
for(const k in ACT)ACT[k].forEach(a=>{a.xp=Math.max(1,Math.round(a.xp*(XPM[k]||1)))});
/* 高阶材料须亲自出手：60 级以上采集点，不能差遣，需神识感应 */
for(const k of GATHER)ACT[k].forEach(x=>{if(x.lv>=60){x.self=1;x.shen=x.lv-30}});
/* 战傀制造所需材料 ×5（规格 10 尾项；已造好的不补收） */
ACT.kui.forEach(a=>{if(a.pup&&a.pup.kind==='war')for(const k in a.in)a.in[k]*=5});
/* 秘境令符：每个境界一种，进一趟秘境（打到宝箱为止）耗一张同阶令符。制符制作，不能买卖。
   方子跨斩妖（二类妖兽专属材料）、采药伐木采矿（符纸、阵纹、阵盘原料）、布阵（阵盘）、制符 */
const LFN=[['游山令','#9fe0c8'],['探幽令','#7fcf7a'],['入渊令','#7fb8f0'],['镇海令','#c890ff'],['破界令','#ffd23a']];
LFN.forEach(([n,c],i)=>{ITEMS['lf'+(i+1)]={n:n,ic:'fu',c,v:0,nt:1,lf:1,d:`${['炼气','筑基','金丹','元婴','化神'][i]}秘境的入场令符，进一趟秘境（打到宝箱为止）耗一张。制符制作，可交给{3|傀儡或}弟子代劳，不能买卖。`}});
/* 规格 09B 宗门传承：六宗各一方（胜长老得，本宗真传宝库换方笺）。方子带 cc，未得此方不能做 */
Object.assign(ITEMS,{
jiuzhuanhc:{n:'九转回春丹',ic:'pill',c:'#ff7a8a',v:17,heal:525,d:'丹鼎谷秘方。回复量是同阶回复丹（生生造化丹）的 1.50 倍'},
tonglingdan:{n:'通灵丹',ic:'pill',c:'#d9b07a',v:220,use:'buff',bf:'tongling',uses:600,d:'御灵山秘方。灵兽契约（亲密）增长翻倍，管 600 次'},
fu_xuanshui:{n:'玄水护身符',ic:'fu',c:'#6fb8ff',v:380,fk:'def',pw:2400,d:'万符门秘方。护盾量是同阶防御符（不动明王符）的 1.50 倍'},
cuifeng:{n:'淬锋石',ic:'ore',c:'#9cc8ff',v:300,d:'天剑阁秘方。留在储物袋里，祭炼时一层耗一颗，那层省两成灵石；升阶补祭炼差价时一层耗一颗，同样省两成。留到最高阶用最省'},
yangyuandan:{n:'青岚养元丹',ic:'pill',c:'#2f8f7a',v:636,d:'青岚宗秘方。服养元丹修炼时消耗，修为是同阶修炼丹（九窍丹）的 1.20 倍'},
chihedan:{n:'赤河丹',ic:'pill',c:'#c0303a',v:220,use:'buff',bf:'chihe',uses:100,d:'武技伤害 +5%，拳掌腿剑都算，管 100 只妖兽'}});
const CCREC={dd:['alch',{id:'ccdd',lv:55,t:6.2,xp:560,in:{xueputi:1,lingzhi:2,longxian:1,chiyan:3},out:{jiuzhuanhc:15}}],
yl:['alch',{id:'ccyl',lv:48,t:5.5,xp:300,in:{lingshoudan:1,lingzhi:2},out:{tonglingdan:1}}],
wf:['fu',{id:'ccwf',lv:78,t:6.6,xp:2300,in:{fuzhi:3,lingmo:4,tianwaitie:1,xuanhuang:1},out:{fu_xuanshui:1}}],
tj:['forge',{id:'cctj',lv:70,t:6,xp:1500,in:{hanjing:3,lingjing:1},out:{cuifeng:1}}],
ql:['alch',{id:'ccql',lv:80,t:7,xp:1000,in:{jiuzhuan:1,wannian:1,tianxin:1,lingzhi:3},out:{yangyuandan:1}}],
xh:['alch',{id:'ccxh',lv:85,t:7,xp:1800,in:{yaoxue:20,huiyuan:24,wannian:1},out:{chihedan:1}}]};
for(const id in CCREC){const [sk,a]=CCREC[id];ACT[sk].push({...a,sk,cc:id})}
ACT.cult.push({id:'xp4',lv:70,t:6.4,xp:5932,n:'服青岚养元丹',in:{yangyuandan:1},sk:'cult',cc:'ql'});
/* ================= 规格 31A：1～40 级重排 =================
   规矩：一境界二十级，每门系统每段五档（1、5、10、15、20／21、25、30、35、40）；配方只用本段材料；修行不直接吃草木矿；灵晶不进配方。
   经验已是最终值，不再乘上面的倍率。算法：摊入备料后的每秒经验按 最长链 10：进阶 7：初阶 6：基础 5：不耗材料 1.5，整段练满的用时与重排前相同。
   role 修行的档；ex 样板之外特意留下的；mid 原料到锭、纸、墨那一步；req 所需境界（材料要等灵田等系统开放）。tests/reach.test.js 逐条查 */
Object.assign(ITEMS,{
/* 灵草、灵木、灵矿 */
bainian:{n:'百年灵芝',ic:'herb',c:'#c8783a',v:12},yuehua:{n:'月华草',ic:'herb',c:'#dfe6ff',v:42},jingxinlan:{n:'静心兰',ic:'herb',c:'#b9a4ff',v:3,d:'灵田所种，气味宁神，炼兽丹'},youtan:{n:'幽昙花',ic:'herb',c:'#8f7ae0',v:14,d:'灵田所种，夜里开花。静心香、定魂香、通玄香的主药'},yulumi:{n:'玉露米',ic:'grain',c:'#d8f0e0',v:12,d:'灵田所种的灵米，喂养灵兽，也炼灵兽丹'},
zizhu:{n:'紫竹',ic:'log',c:'#9a5ac8',v:9},yinchen:{n:'阴沉木',ic:'log',c:'#3f4a52',v:42},wujin:{n:'乌金矿',ic:'ore',c:'#6a5c3a',v:10},bingpoyin:{n:'冰魄银',ic:'ore',c:'#d8f2ff',v:48},
s_qingye:{n:'青叶草种',ic:'seed',c:'#9fe0a0',v:6,seed:1},s_ziyun:{n:'紫云花种',ic:'seed',c:'#c890ff',v:22,seed:1},s_xuelian:{n:'雪莲子',ic:'seed',c:'#eaf6ff',v:30,seed:1},s_jingxinlan:{n:'静心兰种',ic:'seed',c:'#b9a4ff',v:3,seed:1},s_youtan:{n:'幽昙花种',ic:'seed',c:'#8f7ae0',v:18,seed:1},s_yulumi:{n:'玉露米种',ic:'seed',c:'#d8f0e0',v:16,seed:1},
/* 锭与纸 */
yinding:{n:'白银锭',ic:'ingot',c:'#d8dde4',v:14},jinding:{n:'赤金锭',ic:'ingot',c:'#e8b04a',v:20},wuding:{n:'乌金锭',ic:'ingot',c:'#8a7440',v:32},ziding:{n:'紫晶锭',ic:'ingot',c:'#b07ae0',v:52},bingding:{n:'冰魄锭',ic:'ingot',c:'#d8f2ff',v:160},leizhi:{n:'雷纹纸',ic:'paper',c:'#7a7ab0',v:18},
/* 妖兽独有材料：一种妖兽一样 */
shoujin:{n:'兽筋',ic:'tendon',c:'#d9a07a',v:8,d:'铁背野猪身上的老筋{1|，炼兽丹}'},shedan:{n:'蛇胆',ic:'gall',c:'#5a9a4a',v:12,d:'竹影蛇的胆，炼守一佩'},shiguike:{n:'石龟壳',ic:'shell',c:'#8a8a6a',v:14,d:'石甲龟的背壳{2|，炼落霞护腕、困兽阵盘}{1|，也作铭刻}'},baojin:{n:'豹筋',ic:'tendon',c:'#e8803a',v:16,d:'赤瞳豹的腿筋，炼观隙冠，也作铭刻与妖王引子'},lingyu:{n:'灵羽',ic:'feather',c:'#7fd0a0',v:16,d:'青翼妖禽的翎羽，炼文武袍{1|，也助灵兽化形}'},
mangpi:{n:'蟒皮',ic:'skin',c:'#3f8a4a',v:24,d:'碧鳞蟒的整皮，画二阶御兽符'},chanzhu:{n:'寒蟾珠',ic:'bead',c:'#9fd8e8',v:40,d:'寒潭蟾口中的珠子{2|，炼骨纹冠与诛邪杀阵盘}'},leiwengu:{n:'雷纹骨',ic:'bone',c:'#c8b0ff',v:44,d:'雷纹豹身上带雷纹的骨，画引雷符，也作铭刻'},hunyu:{n:'魂羽',ic:'feather',c:'#6a5a9a',v:48,d:'噬魂鸦的黑羽，炼寻瑕冠，也助灵兽化形'},
/* 丹与香 */
yangqisan:{n:'养气散',ic:'pill',c:'#a8d8f0',v:10,d:'修炼法力时服用'},naqisan:{n:'纳气散',ic:'pill',c:'#bfe8a0',v:20,d:'修炼时服用{1|，灵兽共修也用}'},rudingxiang:{n:'入定香',ic:'incense',c:'#b8a0e0',v:18,d:'过神识关隘「入定」时点燃'},kaiqiaodan:{n:'开窍丹',ic:'pill',c:'#7fc8b0',v:18,d:'过炼法关隘「开窍」时服用'},ningshendan:{n:'凝神丹',ic:'pill',c:'#6fa8e8',v:30,d:'修炼法力时服用'},dingshendan:{n:'定神丹',ic:'pill',c:'#d0c8ff',v:36,d:'修炼神识时服用'},yinlingdan:{n:'引灵丹',ic:'pill',c:'#5a8af0',v:59,d:'修炼法力时服用'},shouyixiang:{n:'守一香',ic:'incense',c:'#9a7ad0',v:59,d:'过神识关隘「守一」时点燃'},tongqiaodan:{n:'通窍丹',ic:'pill',c:'#4aa8a0',v:120,d:'过炼法关隘「通窍」时服用'},
jingxinxiang:{n:'静心香',ic:'incense',c:'#8f7ae0',v:72,d:'修炼神识时点燃'},ningqidan:{n:'凝气丹',ic:'pill',c:'#d8a8f0',v:63,d:'修炼时服用，灵兽同修也用'},dinghunxiang:{n:'定魂香',ic:'incense',c:'#6a5ab0',v:60,d:'过神识关隘「凝神」时点燃'},lianhundan:{n:'炼魂丹',ic:'pill',c:'#a88ae8',v:158,d:'修炼神识时服用'},tongxuanxiang:{n:'通玄香',ic:'incense',c:'#c8d0ff',v:191,d:'过神识关隘「通玄」时点燃'},
/* 炼体器具 */
tongshadai:{n:'铜砂袋',ic:'sandbag',c:'#e08a4a',v:36,d:'缚在身上负重炼体，砂漏尽即废'},cuipizhen:{n:'淬皮银针',ic:'needle',c:'#d8dde4',v:44,d:'过炼体关隘「淬皮」时用'},fuzhongyi:{n:'玄铁剔骨刀',ic:'boneknife',c:'#7d8ba3',v:90},shouguzhuang:{n:'兽骨哨',ic:'whistle',c:'#e8d8b0',v:85},duanguchui:{n:'乌金锻骨锤',ic:'hammer',c:'#8a7440',v:106,d:'过炼体关隘「锻骨」时用'},
hanjingzhuang:{n:'寒晶桩',ic:'post',c:'#a8e4ff',v:260,d:'寒气透骨的晶桩，撞碎一根筋骨便密一分'},guguding:{n:'固骨钉',ic:'nail',c:'#a8c8d8',v:158,d:'过炼体关隘「固骨」时用'},zijinglun:{n:'紫晶砂轮',ic:'wheel2',c:'#b07ae0',v:180,d:'贴身打磨皮肉的砂轮'},xingchenzhongjia:{n:'星辰捕网',ic:'net',c:'#ffd76a',v:582},yijindai:{n:'冰魄易筋带',ic:'belt',c:'#d8f2ff',v:494,d:'过炼体关隘「易筋」时用'},

/* 符与阵 */
fu_ys1:{n:'一阶御兽符',ch:'驯',ic:'fu',c:'#d9b07a',v:14,d:'斩杀炼气境的妖兽时有几率收服'},fu_ys2:{n:'二阶御兽符',ch:'御',ic:'fu',c:'#a8c86a',v:46,d:'斩杀妖兽时有几率收服，筑基境的妖兽要用它'},fu_yinqi:{n:'引气符',ch:'引',ic:'fu',c:'#7fc8e8',v:34,d:'贴身运气，修炼法力时消耗'},fu_tongmai:{n:'通脉符',ch:'脉',ic:'fu',c:'#5aa8d8',v:43,d:'过炼法关隘「通脉」时用'},fu_yinlei:{n:'引雷符',ch:'雷',ic:'fu',c:'#8a7aff',v:136,d:'引天雷淬炼法力，修炼法力时消耗'},fu_zhumai:{n:'筑脉符',ch:'筑',ic:'fu',c:'#4a78c8',v:209,d:'过炼法关隘「筑脉」时用'},
z_kunshou:{n:'困兽阵盘',ic:'pan',c:'#c89a6a',v:70,zl:'war',zb:{red:.08},d:'战斗阵：减伤 8%，法术、武技准头各加一截，境界越高加得越多（占 5 神识）'},z_juyuan:{n:'聚元阵盘',ic:'pan',c:'#7fb8f0',v:150,zl:'life',zb:{xp_ti:.1,xp_fa:.1},d:'生活阵：炼体、炼法经验 +10%'}});
Object.assign(ITEMS.nilin,{n:'逆鳞',d:'黑水蛟掉落。织星辰捕网{3|、二阶战傀}，也作铭刻与妖王引子'});ITEMS.langya.d='旧材料，如今的黑风妖狼不再掉落，可以卖掉';
ITEMS.lingmo.d='朱砂调成，画高一等的符要用';ITEMS.lingjing.d='掘矿时偶得。祭炼法宝用，也能当灵石使';ITEMS.huiyuan.heal=250;
Object.assign(ITEMS,{xiaomao:{n:'山魈毛',ic:'fur',c:'#8a6242',v:8,d:'山魈背上的硬毛{1|，画一阶御兽符}'},huhao:{n:'狐尾毫',ic:'tailhair',c:'#e2682a',v:10,d:'赤焰狐尾尖的细毫{2|，画游山令}'},langchi:{n:'狼牙',ic:'fang',c:'#e8e2d0',v:10,d:'黑风妖狼的獠牙，炼啸月狼牙坠'},youlin:{n:'幽磷',ic:'phos',c:'#6fe0b8',v:25,d:'游魂散去后飘着的磷火，点青磷魂灯'}});
/* 二至五阶妖皮、妖血、妖骨和三至五阶妖魂，颜色跟同阶妖丹走 */
[['二','#8a5ac0',5,6,5],['三','#4a8ad0',16,18,16,30],['四','#d8a032',40,44,40,75],['五','#e05ab0',150,160,150,300]].forEach(([n,c,p,x,g,h],i)=>{const t=i+2;
 Object.assign(ITEMS,{['yaopi'+t]:{n:n+'阶妖皮',ic:'skin',c,v:p},['yaoxue'+t]:{n:n+'阶妖血',ic:'blood',c,v:x},['yaogu'+t]:{n:n+'阶妖骨',ic:'bone',c,v:g}});if(h)ITEMS['yaohun'+t]={n:n+'阶妖魂',ic:'soul',c,v:h}});
for(const t of ['','2','3','4','5']){const w=['炼气','筑基','金丹','元婴','化神'][t?t-1:0]+'境的';ITEMS['yaopi'+t].d=w+'兽类都掉，做防具';ITEMS['yaoxue'+t].d=w+'兽类都掉，炼灵兽吃的丹';ITEMS['yaogu'+t].d=w+'兽类都掉，做饰物';if(ITEMS['yaohun'+t])ITEMS['yaohun'+t].d=(t?w:'筑基境的')+'灵体、骷髅、傀和魔都掉，'+(t>2?'做魂灯':'炼悟法丹')}
ITEMS.yaoxue.d='炼气境的兽类都掉，炼兽血淬体丹';ITEMS.yaogu.d='炼气境的兽类都掉，做饰物、兽骨哨{3|和一阶战傀}';
ITEMS.linggu.d='灵兽饲料，也炼兽丹';ITEMS.yaorou.d='灰鬃山猪的肉，炼灵兽丹';ITEMS.fu_yushou.d='旧制的御兽符，仍能用：斩妖时有几率收服';
const A31={
cult:[
{id:'x2',lv:1,t:3,xp:22,n:'炼化一阶妖丹',in:{yd1:1},role:'base'},
{id:'xb1',lv:5,t:3.2,xp:41,n:'服纳气散',in:{naqisan:1},role:'low'},
{id:'x3',lv:10,t:3.5,xp:51,n:'服聚气丹',in:{juqi:1},role:'mid'},
{id:'xy1',lv:15,t:3.7,xp:126,n:'服一阶妖元丹',in:{yy1:1},role:'top'},
{id:'x4',lv:21,t:4.2,xp:87,n:'炼化二阶妖丹',in:{yd2:1},role:'base'},
{id:'xb2',lv:25,t:4.4,xp:208,n:'服凝气丹',in:{ningqidan:1},role:'low'},
{id:'xc1',lv:30,t:4.6,xp:249,n:'服紫府丹',in:{zifu:1},role:'mid'},
{id:'xy2',lv:35,t:4.8,xp:525,n:'服二阶妖元丹',in:{yy2:1},role:'top'}],
ti:[
{id:'tb1',lv:1,t:3,xp:12,n:'服铜皮丹',in:{tongpidan:1},role:'base'},
{id:'tb2',lv:10,t:3.5,xp:17.5,n:'服壮骨丹',in:{zhuanggudan:1},role:'mid'},
{id:'tb3',lv:15,t:3.7,xp:45,n:'服兽骨丹',in:{shougudan:1},role:'top'},
{id:'tb4',lv:21,t:4.2,xp:50,n:'服淬体丹',in:{cuiti:1},role:'base'},
{id:'tb5',lv:30,t:4.6,xp:62,n:'服强筋丹',in:{qiangjindan:1},role:'mid'},
{id:'tb6',lv:35,t:4.8,xp:137,n:'服蛟鳞丹',in:{jiaolindan:1},role:'top'}],
fa:[
{id:'fab1',lv:1,t:3,xp:12.5,n:'服养气散',in:{yangqisan:1},role:'base'},
{id:'fab2',lv:10,t:3.5,xp:22,n:'服凝神丹',in:{ningshendan:1},role:'mid'},
{id:'fab3',lv:15,t:3.7,xp:45,n:'服引灵丹',in:{yinlingdan:1},role:'top'},
{id:'fab4',lv:21,t:4.2,xp:45,n:'服凝元丹',in:{ningyuan:1},role:'base'},
{id:'fab5',lv:30,t:4.6,xp:70.5,n:'服蕴灵丹',in:{yunling:1},role:'mid'},
{id:'fab6',lv:35,t:4.8,xp:136,n:'服引雷丹',in:{yinleidan:1},role:'top'}],
shen:[
{id:'n2',lv:1,t:3,xp:9.5,n:'点安神香',in:{anxiang:1},role:'base'},
{id:'nb1',lv:10,t:3.5,xp:16.5,n:'服清心丹',in:{qingxin:1},role:'mid'},
{id:'nb2',lv:15,t:3.7,xp:25,n:'服定神丹',in:{dingshendan:1},role:'top'},
{id:'nb3',lv:21,t:4.2,xp:70,n:'点静心香',in:{jingxinxiang:1},role:'base'},
{id:'nx1',lv:30,t:4.6,xp:96,n:'服养神丹',in:{yangshen:1},role:'mid'},
{id:'nb4',lv:35,t:4.8,xp:145,n:'服炼魂丹',in:{lianhundan:1},role:'top'}],
herb:[
{id:'h1',lv:1,t:3,xp:4.8,out:{ningl:1},seed:'s_ningl'},
{id:'hx0',lv:5,t:3.2,xp:5.6,out:{qingye:1},seed:'s_qingye'},
{id:'h2',lv:10,t:3.5,xp:6.8,out:{chiyan:1},seed:'s_chiyan'},
{id:'h5',lv:15,t:3.7,xp:8,out:{anshen:1},seed:'s_jingxinlan'},
{id:'h6',lv:20,t:4,xp:9.6,out:{bainian:1},seed:'s_linggu'},
{id:'h3',lv:21,t:4.2,xp:13.3,out:{xuanbing:1},seed:'s_xuanbing'},
{id:'hx1',lv:25,t:4.4,xp:15.4,out:{ziyun:1},seed:'s_ziyun'},
{id:'hx2',lv:30,t:4.6,xp:17.8,out:{xuelian:1},seed:'s_xuelian'},
{id:'h4',lv:35,t:4.8,xp:20.6,out:{lingzhi:1},seed:'s_yulumi'},
{id:'h7',lv:40,t:5,xp:23.8,out:{yuehua:1},seed:'s_youtan'}],
wood:[
{id:'w1',lv:1,t:3,xp:5,out:{zhu:1}},
{id:'wx0',lv:5,t:3.2,xp:5.9,out:{songmu:1}},
{id:'w2',lv:10,t:3.5,xp:7.1,out:{wutong:1}},
{id:'wx1',lv:15,t:3.7,xp:8.3,out:{tanxiang:1}},
{id:'w5',lv:20,t:4,xp:9.9,out:{zizhu:1}},
{id:'w3',lv:21,t:4.2,xp:15,out:{leiji:1}},
{id:'wx2',lv:25,t:4.4,xp:17.4,out:{tiemu:1}},
{id:'wx3',lv:30,t:4.6,xp:20.1,out:{hanzhu:1}},
{id:'w4',lv:35,t:4.8,xp:23.2,out:{jianmu:1}},
{id:'w6',lv:40,t:5,xp:26.8,out:{yinchen:1}}],
mine:[
{id:'m1',lv:1,t:3,xp:5.5,out:{chitong:1}},
{id:'mx0',lv:5,t:3.2,xp:6.4,out:{baiyin:1}},
{id:'m2',lv:10,t:3.5,xp:7.8,out:{xuantie:1}},
{id:'mx1',lv:15,t:3.7,xp:9.1,out:{chijin:1}},
{id:'m5',lv:20,t:4,xp:10.9,out:{wujin:1}},
{id:'m3',lv:21,t:4.2,xp:15,out:{hanjing:1}},
{id:'mzs',lv:25,t:4.4,xp:17.4,out:{zhusha:1}},
{id:'mx2',lv:30,t:4.6,xp:20.2,out:{zijing:1}},
{id:'m4',lv:35,t:4.8,xp:23.3,out:{xingchen:1}},
{id:'m6',lv:40,t:5,xp:26.9,out:{bingpoyin:1}}],
alch:[
{id:'a1',lv:1,t:2,xp:8.5,in:{ningl:3},out:{huichun:5}},
{id:'a7',lv:1,t:2,xp:7.5,in:{ningl:2,zhu:1},out:{anxiang:1}},
{id:'b1',lv:1,t:2,xp:8.5,in:{ningl:2,zhu:1},out:{yangqisan:1}},
{id:'pt1',lv:1,t:2,xp:9.5,in:{ningl:2,zhu:1},out:{tongpidan:1}},
{id:'b2',lv:5,t:3,xp:11.5,in:{qingye:2,songmu:1},out:{naqisan:1}},
{id:'b3',lv:5,t:3,xp:11,in:{qingye:2,songmu:1},out:{rudingxiang:1}},
{id:'b4',lv:5,t:3,xp:11.5,in:{qingye:2,songmu:1},out:{kaiqiaodan:1}},
{id:'a2',lv:10,t:3.5,xp:14,in:{chiyan:2,qingye:1},out:{juqi:1}},
{id:'a5',lv:10,t:3.5,xp:14.5,in:{chiyan:2,wutong:1},out:{qingxin:1}},
{id:'a6',lv:10,t:3.5,xp:49,in:{shoujin:2,linggu:1,jingxinlan:2,yd1:1},out:{shoudan:1},req:1},
{id:'b5',lv:10,t:3.5,xp:14.5,in:{chiyan:2,wutong:1},out:{ningshendan:1}},
{id:'pt10',lv:10,t:3.5,xp:11.5,in:{chiyan:1,wutong:1},out:{zhuanggudan:1}},
{id:'ay1',lv:15,t:4,xp:27,in:{yd1:2,anshen:2},out:{yy1:1}},
{id:'b6',lv:15,t:4,xp:17.5,in:{anshen:2,tanxiang:1},out:{dingshendan:1}},
{id:'b7',lv:15,t:4,xp:24,in:{anshen:2,tanxiang:1,yd1:1},out:{yinlingdan:1}},
{id:'ad3',lv:15,t:4,xp:102,in:{yaoxue:3,yaogu:2,tanxiang:1},out:{shouxuedan:1},pu:'df_shouxue',ex:1},
{id:'pt15',lv:15,t:4,xp:23,in:{anshen:1,yd1:2},out:{shougudan:1}},
{id:'a4',lv:20,t:6,xp:45,in:{bainian:3,yd1:3},out:{zhuji:1}},
{id:'b8',lv:20,t:4.5,xp:21,in:{anshen:2,zizhu:1,bainian:1},out:{shouyixiang:1}},
{id:'b9',lv:20,t:4.5,xp:43,in:{bainian:1,zizhu:2,yd1:3},out:{tongqiaodan:1}},
{id:'ax0',lv:21,t:4.5,xp:36,in:{xuanbing:3},out:{huiyuan:12}},
{id:'b10',lv:21,t:4.5,xp:41,in:{youtan:2,leiji:1},out:{jingxinxiang:1}},
{id:'pf21',lv:21,t:4.5,xp:40.5,in:{xuanbing:2,leiji:1},out:{ningyuan:1}},
{id:'pt21',lv:21,t:4.5,xp:40.5,in:{xuanbing:2,leiji:1},out:{cuiti:1}},
{id:'b11',lv:25,t:4.8,xp:43,in:{ziyun:2,tiemu:1},out:{ningqidan:1}},
{id:'b12',lv:25,t:4.8,xp:47,in:{youtan:2,tiemu:1},out:{dinghunxiang:1}},
{id:'ad1',lv:25,t:5,xp:83,in:{ziyun:2,youtan:1,yaohun:1},out:{wufadan:1},pu:'df_wufa',ex:1},
{id:'ax1',lv:30,t:5,xp:48,in:{xuelian:2,xuanbing:1},out:{zifu:1}},
{id:'ax3',lv:30,t:5,xp:49,in:{xuelian:2,hanzhu:1},out:{yangshen:1}},
{id:'ad5',lv:30,t:5,xp:147,in:{yaorou:2,yulumi:2,yaoxue2:1,yd2:1},out:{lingshoudan:1}},
{id:'ad2',lv:30,t:5,xp:49,in:{xuelian:2,hanzhu:1},out:{mingxin:1},pu:'df_mingxin',ex:1},
{id:'pf30',lv:30,t:5,xp:49,in:{xuelian:2,hanzhu:1},out:{yunling:1}},
{id:'pt30',lv:30,t:5,xp:39,in:{xuelian:1,hanzhu:1},out:{qiangjindan:1}},
{id:'ay2',lv:35,t:5.4,xp:79,in:{yd2:2,lingzhi:2},out:{yy2:1}},
{id:'b13',lv:35,t:5.4,xp:58,in:{lingzhi:2,jianmu:1},out:{lianhundan:1}},
{id:'pf35',lv:35,t:5.4,xp:74,in:{lingzhi:2,jianmu:1,yd2:1},out:{yinleidan:1}},
{id:'pt35',lv:35,t:5.4,xp:68,in:{lingzhi:1,yd2:2},out:{jiaolindan:1}},
{id:'a10',lv:40,t:7.5,xp:130,in:{yuehua:3,yd2:3},out:{jinyuan:1}},
{id:'b14',lv:40,t:6,xp:84,in:{youtan:2,yinchen:1,yuehua:1},out:{tongxuanxiang:1}},
{id:'a11',lv:40,t:5,xp:78,in:{youtan:2,yuehua:2},out:{wudao:1},ex:1}],
forge:[
{id:'f1',lv:1,t:2.5,xp:12,in:{chitong:2},out:{tongding:1},mid:1},
{id:'fb1',lv:1,t:2,xp:41,in:{tongding:4},out:{tongshadai:1}},
{id:'f1b',lv:5,t:2.7,xp:14,in:{baiyin:2},out:{yinding:1},mid:1},
{id:'fb2',lv:5,t:3,xp:29,in:{yinding:2},out:{cuipizhen:1}},
{id:'f4',lv:10,t:3,xp:17,in:{xuantie:2},out:{tieding:1},mid:1},
{id:'fb3',lv:10,t:3.5,xp:54,in:{tieding:3,wutong:1},out:{fuzhongyi:1}},
{id:'f4b',lv:15,t:3.2,xp:20,in:{chijin:2},out:{jinding:1},mid:1},
{id:'fb4',lv:15,t:4,xp:139,in:{jinding:3,yaogu:2,yd1:2},out:{shouguzhuang:1}},
{id:'f4c',lv:20,t:3.4,xp:24,in:{wujin:2},out:{wuding:1},mid:1},
{id:'fb5',lv:20,t:4.5,xp:93,in:{wuding:2,zizhu:1,yd1:3},out:{duanguchui:1}},
{id:'f7',lv:21,t:3.5,xp:37,in:{hanjing:2},out:{handing:1},mid:1},
{id:'fb7',lv:21,t:4.5,xp:137,in:{handing:4},out:{hanjingzhuang:1}},
{id:'fb8',lv:25,t:4.8,xp:90,in:{handing:2},out:{guguding:1}},
{id:'f7b',lv:30,t:3.8,xp:50,in:{zijing:2},out:{ziding:1},mid:1},
{id:'fb9',lv:30,t:5,xp:159,in:{ziding:3,hanzhu:1},out:{zijinglun:1}},
{id:'f12',lv:35,t:4,xp:58,in:{xingchen:2},out:{xingding:1},mid:1},
{id:'fb10',lv:35,t:5.4,xp:347,in:{xingding:3,nilin:2,yd2:2},out:{xingchenzhongjia:1}},
{id:'f7d',lv:40,t:4.2,xp:67,in:{bingpoyin:2},out:{bingding:1},mid:1},
{id:'fb11',lv:40,t:6,xp:242,in:{bingding:2,yinchen:1,yd2:3},out:{yijindai:1}}],
fu:[
{id:'u1',lv:1,t:1.5,xp:11.5,in:{zhu:1},out:{fuzhi:1},mid:1},
{id:'uq1',lv:1,t:2,xp:20,in:{fuzhi:1,zhu:1},out:{fu_qingqi:1}},
{id:'u5',lv:1,t:2,xp:55,in:{fuzhi:1,xiaomao:1},out:{fu_ys1:1},req:1},
{id:'u2',lv:5,t:3,xp:39,in:{fuzhi:1,yinding:1,qingye:1},out:{fu_huo:1}},
{id:'lp1',lv:5,t:112.5,xp:680,in:{fuzhi:6,z_wuxing:3,huhao:1},out:{lf1:1},lf:1,req:2},
{id:'u4',lv:10,t:3.5,xp:48,in:{fuzhi:1,wutong:1,tieding:1},out:{fu_jin:1}},
{id:'u7',lv:15,t:4,xp:40,in:{fuzhi:1,tanxiang:1,anshen:1},out:{fu_xing:1}},
{id:'ux0',lv:20,t:4.5,xp:71,in:{fuzhi:1,zizhu:1,wuding:1},out:{fu_huoyan:1}},
{id:'u6',lv:20,t:4.5,xp:97,in:{fuzhi:2,zizhu:1,wuding:1},out:{fu_hufa:1},ex:1},
{id:'u1b',lv:21,t:1.8,xp:24,in:{leiji:1},out:{leizhi:1},mid:1},
{id:'u5b',lv:21,t:4.5,xp:108,in:{leizhi:1,mangpi:1},out:{fu_ys2:1}},
{id:'ub1',lv:21,t:4.5,xp:59,in:{leizhi:1,xuanbing:1},out:{fu_yinqi:1}},
{id:'u3',lv:25,t:2,xp:29,in:{zhusha:1},out:{lingmo:2},mid:1},
{id:'ub2',lv:25,t:4.8,xp:70,in:{lingmo:2,ziyun:1},out:{fu_tongmai:1}},
{id:'lp2',lv:25,t:212.5,xp:1944,in:{leizhi:10,z_mi:5,yingu:1},out:{lf2:1},lf:1,req:2},
{id:'u9b',lv:30,t:5,xp:88,in:{leizhi:2,hanzhu:4,xuelian:4},out:{fu_fengrang:1},ex:1},
{id:'u8',lv:30,t:5,xp:80,in:{lingmo:2,xuelian:1},out:{fu_ling:1}},
{id:'u9',lv:30,t:5,xp:105,in:{leizhi:1,ziding:1,hanzhu:1},out:{fu_lei:1}},
{id:'ub3',lv:35,t:5.4,xp:206,in:{lingmo:2,lingzhi:1,leiwengu:1,yd2:1},out:{fu_yinlei:1}},
{id:'ux1',lv:35,t:5.4,xp:123,in:{leizhi:1,xingding:1,jianmu:1},out:{fu_tiebu:1}},
{id:'ub4',lv:40,t:6,xp:215,in:{lingmo:1,yinchen:1,yuehua:1,yd2:3},out:{fu_zhumai:1}}],
zhen:[
{id:'z2',lv:1,t:2,xp:33,in:{tongding:2,ningl:1},out:{z_juling:1}},
{id:'z4',lv:5,t:3,xp:27,in:{yinding:1,songmu:1},out:{z_wuxing:1}},
{id:'zn1',lv:10,t:3.5,xp:78,in:{tieding:2,shiguike:1},out:{z_kunshou:1}},
{id:'z5',lv:15,t:4,xp:60,in:{jinding:2,tanxiang:1},out:{z_dihuo:1}},
{id:'z3',lv:20,t:6,xp:79,in:{wuding:2,zizhu:1},out:{z_jingxin:1}},
{id:'zn2',lv:21,t:4.5,xp:105,in:{handing:2,xuanbing:1},out:{z_juyuan:1}},
{id:'z8',lv:25,t:4.8,xp:54,in:{lingmo:1,tiemu:1},out:{z_mi:1}},
{id:'z6',lv:30,t:5,xp:195,in:{ziding:2,chanzhu:1},out:{z_sha:1}},
{id:'zx0',lv:35,t:5.4,xp:165,in:{xingding:2,jianmu:1},out:{z_baicao:1}},
{id:'z9',lv:40,t:7.5,xp:207,in:{bingding:2,yinchen:1},out:{z_hufa:1}}],
kui:[
{id:'k1',lv:1,t:2,xp:3.5,in:{zhu:2,ningl:1},pup:{kind:'labor',tier:1}},
{id:'kb1',lv:5,t:3,xp:6,in:{songmu:1,qingye:1,yd1:1},pup:{kind:'dan',tier:1}},
{id:'k2',lv:10,t:3.5,xp:17,in:{tieding:2,wutong:1,yaogu:1},pup:{kind:'war',tier:1}},
{id:'kb2',lv:15,t:4,xp:12,in:{jinding:2,tanxiang:1},pup:{kind:'qi',tier:1}},
{id:'kb3',lv:20,t:6,xp:22,in:{wuding:2,zizhu:1,yd1:2},pup:{kind:'hufa',tier:1}},
{id:'k3',lv:21,t:4.5,xp:6.5,in:{leiji:2,xuanbing:1},pup:{kind:'labor',tier:2}},
{id:'kb4',lv:25,t:4.8,xp:8.5,in:{tiemu:1,ziyun:1,yd2:1},pup:{kind:'dan',tier:2}},
{id:'k4',lv:30,t:5,xp:23,in:{ziding:2,hanzhu:1,nilin:1},pup:{kind:'war',tier:2}},
{id:'kb5',lv:35,t:5.4,xp:18,in:{xingding:2,jianmu:1},pup:{kind:'qi',tier:2}},
{id:'kb6',lv:40,t:7.5,xp:29,in:{bingding:2,yinchen:1,yd2:2},pup:{kind:'hufa',tier:2}}],
yushou:[
{id:'yx0',lv:5,t:3.2,xp:16.5,n:'灵谷喂养',in:{linggu:3},d:'需有灵兽'},
{id:'yx3',lv:10,t:3.5,xp:90,n:'兽丹温养',in:{shoudan:1},d:'需有灵兽'},
{id:'yb1',lv:15,t:3.7,xp:105,n:'灵兽化形',in:{lingyu:3},d:'需有灵兽'},
{id:'yb2',lv:20,t:4,xp:121,n:'灵兽共修',in:{naqisan:5},d:'需有灵兽'},
{id:'yb3',lv:25,t:4.4,xp:172,n:'玉露米喂养',in:{yulumi:6},d:'需有灵兽'},
{id:'yb4',lv:30,t:4.6,xp:290,n:'灵兽丹温养',in:{lingshoudan:1},d:'需有灵兽'},
{id:'yb5',lv:35,t:4.8,xp:386,n:'化形淬羽',in:{hunyu:4},d:'需有灵兽'},
{id:'yb6',lv:40,t:5,xp:475,n:'灵兽同修',in:{ningqidan:5},d:'需有灵兽'}]
};
for(const k in A31)ACT[k].push(...A31[k]);
/* 一阶（赤铜）、二阶（玄铁）、三阶（寒晶）法宝：每阶依次是兵器、饰物、防具三档 [等级, 用时, 经验, 材料] */
const G31={'1':[[1,4,39,{tongding:3,zhu:1}],[5,3.5,58,{yinding:2,songmu:1,yaogu:1}],[1,4,69,{tongding:3,yaopi:2}]],'2':[[10,5,58,{tieding:3,wutong:1}],[15,4.5,79,{jinding:2,tanxiang:1,yaogu:1}],[20,5,137,{wuding:3,yaopi:2}]],'3':[[21,6,126,{handing:3,leiji:1}],[25,5.5,159,{handing:2,tiemu:1,yaogu2:1}],[30,6,270,{ziding:3,yaopi2:2}]]};
Object.entries({f2:'qingfeng',f3:'qingyun',f16:'qingyuguan',f20:'wenyupei',f24:'zhupifeng',f28:'tongling',f32:'tonghuwan',f36:'tongjie',f40:'buxue',f5:'xuanjian',f17:'xuantieguan',f21:'lingwenpei',f6:'xuangui',f25:'shoupichang',f29:'xuanhulu',f33:'tiehuwan',f37:'tiejie',f41:'jifengxue',f8:'hanshuang',f18:'bingpoguan',f22:'hanyupei',f26:'bingcanpifeng',f9:'bingcan',f30:'hanbingjing',f34:'hanjinghuwan',f38:'hanjingjie',f42:'taxuexue'}).forEach(([id,gear])=>{const g=GEAR[gear],[lv,t,xp,m]=G31[g.tier][g.slot==='weapon'?0:['neck','ring','off','hand'].includes(g.slot)?1:2];ACT.forge.push({id,lv,t,xp,in:{...m},gear})});
ACT.forge.push({id:'fr1',req:2,lv:10,t:5,xp:53,in:{cb_duanshui:1,...{tieding:3}},gear:'gj_duanshui',n:'修复断水剑',ex:1},{id:'fr2',req:2,lv:25,t:6,xp:235,in:{cb_baigu:1,...{handing:3,yaohun:2}},gear:'gj_baigu',n:'修复白骨古剑',ex:1});
/* 采集法器：[等级, 经验, 材料] */
GATHER.forEach(sk=>[[5,37,{tongding:2,zhu:2}],[15,69,{tieding:3,wutong:2}],[25,140,{handing:3,tiemu:1}]].forEach(([lv,xp,m],i)=>ACT.forge.push({id:`tl_${sk}_${i+1}`,lv,t:4+i,xp,in:m,tool:{sk,t:i+1},ex:1})));
/* ================= 规格 31B：41～80 级重排（金丹 41～60、元婴 61～80），规矩同上 ================= */
Object.assign(ITEMS,{
/* 灵草、灵木、灵矿 */
zhuguo:{n:'朱果',ic:'fruit',c:'#f0402a',v:70,d:'炼凝婴丹的主药，也画丹纹符'},
xuanmingzhi:{n:'玄冥芝',ic:'herb',c:'#4a5a9a',v:190,d:'炼化神丹的主药，也画婴变符'},
fengqi:{n:'凤栖木',ic:'log',c:'#d8305a',v:80},
wanhuai:{n:'万年槐',ic:'log',c:'#8a9a4a',v:270},
chiyangtong:{n:'赤阳铜',ic:'ore',c:'#ffb46a',v:82},
xingsui:{n:'星髓',ic:'ore',c:'#b9a4ff',v:270},
ningxiang:{n:'凝香草',ic:'herb',c:'#e8b0a0',v:24,d:'灵田所种，紫檀香的主药'},
chidao:{n:'赤灵稻',ic:'grain',c:'#e2663a',v:22,d:'灵田所种的灵稻，喂养灵兽，也炼育灵丹'},
chenhunlan:{n:'沉魂兰',ic:'herb',c:'#3f3a7a',v:80,d:'灵田所种，扶桑香的主药'},
yusuimi:{n:'玉髓米',ic:'grain',c:'#f4f0dc',v:76,d:'灵田所种的灵米，喂养灵兽，也炼化形丹'},
s_ningxiang:{n:'凝香草种',ic:'seed',c:'#e8b0a0',v:24,seed:1},
s_chidao:{n:'赤灵稻种',ic:'seed',c:'#e2663a',v:26,seed:1},
s_longxian:{n:'龙涎草种',ic:'seed',c:'#7fd0b8',v:34,seed:1},
s_xueputi:{n:'血菩提子',ic:'seed',c:'#e2483a',v:40,seed:1},
s_qicai:{n:'七彩灵花种',ic:'seed',c:'#f2b2e0',v:48,seed:1},
s_chenhunlan:{n:'沉魂兰种',ic:'seed',c:'#3f3a7a',v:70,seed:1},
s_yusuimi:{n:'玉髓米种',ic:'seed',c:'#f4f0dc',v:76,seed:1},
s_tianxin:{n:'天心莲子',ic:'seed',c:'#ffd76a',v:90,seed:1},
s_wannian:{n:'万年参籽',ic:'seed',c:'#d9b07a',v:110,seed:1},
s_youming:{n:'幽冥花种',ic:'seed',c:'#7a5af0',v:130,seed:1},
/* 锭、纸、墨 */
xhding:{n:'玄黄锭',ic:'ingot',c:'#c9a46a',v:63},
ljding:{n:'雷纹锭',ic:'ingot',c:'#7a8aff',v:114},
cyding:{n:'赤阳锭',ic:'ingot',c:'#ffb46a',v:184},
yxding:{n:'陨星锭',ic:'ingot',c:'#6a80b0',v:204},
wsding:{n:'五色锭',ic:'ingot',c:'#f2a0c0',v:493},
xsding:{n:'星髓锭',ic:'ingot',c:'#b9a4ff',v:605},
tanzhi:{n:'紫檀纸',ic:'paper',c:'#a05a80',v:31},
fuszhi:{n:'扶桑纸',ic:'paper',c:'#ff9a5a',v:102},
huomo:{n:'火灵墨',ic:'ink',c:'#e2583a',v:21,d:'火灵石研成，画符用'},
xingmo:{n:'星墨',ic:'ink',c:'#4a5ac0',v:68,d:'天外玄铁研成，画符用'},
/* 妖兽独有材料 */
huojing:{n:'火精',ic:'jing',c:'#ff7a3a',v:60,d:'火灵散去后凝下的一点真火，炼焚天披风、画三阶御兽符'},
yimi:{n:'蚁蜜',ic:'honey',c:'#e8a23a',v:66,d:'赤甲蚁巢里的蜜，炼育灵丹'},
xigu:{n:'蜥骨',ic:'ribs',c:'#c8b48a',v:74,d:'石蜥的肋骨，画入渊令要用'},
xieweizhen:{n:'蝎尾针',ic:'sting',c:'#a8c04a',v:82,d:'火尾蝎的毒针，炼百裂冠'},
rongyanhe:{n:'熔岩核',ic:'magma',c:'#ff6a2a',v:104,d:'熔岩傀胸口的火核，炼万剑杀阵盘'},
yanmojiao:{n:'炎魔角',ic:'mohorn',c:'#8a2a2a',v:118,d:'炎魔的断角，画焚天符'},
queling:{n:'雀翎',ic:'feather',c:'#ff5a3a',v:124,d:'赤焰雀的尾翎，炼两仪袍，也助灵兽化形'},
bingjing:{n:'冰精',ic:'jing',c:'#9fe0ff',v:190,d:'冰魄散去后凝下的一点寒精，炼寒渊甲、画四阶御兽符'},
xueaosui:{n:'雪獒髓',ic:'marrow',c:'#e8f0ff',v:205,d:'雪獒的骨髓，炼化形丹'},
yinhunsi:{n:'阴魂丝',ic:'silk',c:'#a08ae0',v:245,d:'阴魂散成的丝，画镇海令'},
jiaojin:{n:'蛟筋',ic:'tendon',c:'#5ab0c8',v:280,d:'寒渊蛟的大筋，做神石缚妖索与四阶战傀'},
diefen:{n:'蝶粉',ic:'dust',c:'#c8f0ff',v:290,d:'冰晶蝶翅上的粉，炼都天神煞阵盘'},
hansui:{n:'寒髓',ic:'drip',c:'#6ac0f0',v:340,d:'冰甲巨人体内的寒髓，画玄冥符'},
youquanzhu:{n:'幽泉珠',ic:'bead',c:'#6a5af0',v:360,d:'幽泉灵的珠子，炼太一冠，也助灵兽化形'},
/* 丹与香 */
zitanxiang:{n:'紫檀香',ic:'incense',c:'#a05a7a',v:85,d:'修炼神识时点燃'},
zhenhunxiang:{n:'镇魂香',ic:'incense',c:'#c86a4a',v:139,d:'过神识关隘「入微」时点燃'},
yulingdan:{n:'育灵丹',ic:'pill',c:'#a8c86a',v:435,d:'灵兽爱吃的丹药，温养灵兽用'},
chihundan:{n:'赤魂丹',ic:'pill',c:'#e0506a',v:201,d:'修炼神识时服用'},
shenyouxiang:{n:'神游香',ic:'incense',c:'#e0a060',v:222,d:'过神识关隘「神游」时点燃'},
fusangxiang:{n:'扶桑香',ic:'incense',c:'#ff9a5a',v:281,d:'修炼神识时点燃'},
dingnianxiang:{n:'定念香',ic:'incense',c:'#6aa0c0',v:466,d:'过神识关隘「定念」时点燃'},
huaxingdan:{n:'化形丹',ic:'pill',c:'#7fd8c8',v:965,d:'助灵兽化形的丹药，温养灵兽用'},
huanianxiang:{n:'化念香',ic:'incense',c:'#7a9a5a',v:694,d:'过神识关隘「化念」时点燃'},
/* 炼体器具 */
zhenshi:{n:'玄黄镇石',ic:'slab',c:'#c9a46a',v:282,d:'压在背上行功的石碑，压裂即废'},
xisuizhen:{n:'洗髓针',ic:'needle',c:'#e8d8a0',v:177,d:'过炼体关隘「洗髓」时用'},
cuimaihuan:{n:'雷纹淬脉环',ic:'bangle',c:'#7a8aff',v:440,d:'套在腕上引雷探脉，妖材藏在哪处一探便知，石片碎尽即废'},
zhanjia:{n:'庚金猎叉',ic:'huntfork',c:'#f2e2a0',v:793},
lianxueding:{n:'赤阳炼血鼎',ic:'cauldron',c:'#ff9a4a',v:727,d:'过炼体关隘「炼血」时用'},
fuzhongzhuang:{n:'陨铁负重桩',ic:'post',c:'#6a80b0',v:914,d:'扛着行走的陨铁桩，桩断方休'},
huanxuezhen:{n:'换血针',ic:'needle',c:'#d8503a',v:581,d:'过炼体关隘「换血」时用'},
mopan:{n:'混沌磨盘',ic:'mill',c:'#5a7a7a',v:1393,d:'碾开妖骨，取尽其中材料，磨平即废'},
baojia:{n:'神石缚妖索',ic:'bindrope',c:'#f2a0c0',v:2375},
cuiguchi:{n:'星髓淬骨池',ic:'pool',c:'#b9a4ff',v:2142,d:'过炼体关隘「淬骨」时用'},
/* 符与阵 */
fu_ys3:{n:'三阶御兽符',ic:'fu',c:'#e8a05a',v:102,d:'斩杀妖兽时有几率收服，金丹境的妖兽要用它',ch:'契'},
fu_ys4:{n:'四阶御兽符',ic:'fu',c:'#7fb0e0',v:327,d:'斩杀妖兽时有几率收服，元婴境的妖兽要用它',ch:'伏'},
fu_juqi:{n:'聚气符',ic:'fu',c:'#8fd8f0',v:65,d:'贴身而用，修炼法力时消耗',ch:'聚'},
fu_ningdan:{n:'凝丹符',ic:'fu',c:'#f0b040',v:85,d:'过炼法关隘「凝丹」时用',ch:'丹'},
fu_fentian:{n:'焚天符',ic:'fu',c:'#ff5a3a',v:302,d:'引地火淬炼法力，修炼法力时消耗',ch:'焚'},
fu_danwen:{n:'丹纹符',ic:'fu',c:'#e08ac8',v:477,d:'过炼法关隘「丹纹」时用',ch:'纹'},
fu_ningyuan:{n:'凝元符',ic:'fu',c:'#6fd0b0',v:195,d:'贴身固元，修炼法力时消耗',ch:'元'},
fu_yangying:{n:'养婴符',ic:'fu',c:'#f0a8b8',v:283,d:'过炼法关隘「养婴」时用',ch:'婴'},
fu_chuqiao:{n:'出窍符',ic:'fu',c:'#a0a8ff',v:254,d:'引元婴出窍吐纳，修炼法力时消耗',ch:'窍'},
fu_xuanming:{n:'玄冥符',ic:'fu',c:'#4a6ab0',v:832,d:'引玄冥寒气淬炼法力，修炼法力时消耗',ch:'冥'},
fu_yingbian:{n:'婴变符',ic:'fu',c:'#c070f0',v:1285,d:'过炼法关隘「婴变」时用',ch:'变'},
z_sancai:{n:'三才聚灵阵盘',ic:'pan',c:'#f2b0d0',v:171,d:'生活阵：修炼经验 +25%',zl:'life',zb:{xp_cult:.25}},
z_xiaozhou:{n:'小周天阵盘',ic:'pan',c:'#8ab8ff',v:213,d:'生活阵：炼法、神识间隔 -12%',zl:'life',zb:{cut_fa:.12,cut_shen:.12}},
z_jiuzhuan:{n:'九转丹火阵盘',ic:'pan',c:'#ff6a5a',v:1351,d:'生活阵：炼丹、制符双倍 +6%，炼器间隔 -8%',zl:'life',zb:{dbl_alch:.06,dbl_fu:.06,cut_forge:.08}}});
Object.assign(ITEMS.leiling,{ic:'feather',v:96,d:'雷鹰的翎羽。做庚金猎叉{3|、三阶战傀}，也作铭刻与妖王引子'});Object.assign(ITEMS.guike,{ic:'shell',v:230,d:'渊海玄龟的背甲，作铭刻与妖王引子'});ITEMS.longxin.d='炎龙掉落（有保底）。铭刻四阶法宝，也作妖王引子';ITEMS.wuxue.d='玄武真灵掉落（有保底）。铭刻五阶法宝，也作妖王引子';ITEMS.wuyu.d='金乌掉落（有保底）。铭刻六阶法宝，也作妖王引子';ITEMS.mogu.d='天魔尊掉落（有保底）。铭刻六阶法宝，也作妖王引子';
ITEMS.gengding.v=150;ITEMS.hunding.v=360;ITEMS.lingmo.ic='ink';ITEMS.lingjing.d='掘矿时偶得。祭炼法宝用，也能当灵石使';ITEMS.z_liangyi.d='战斗阵：身法 +32，减伤 10%（占 5 神识）。也用来画入渊令';
for(const [k,d] of [['longxiandan','修炼时服用'],['qicaidan','修炼神识时服用'],['tianxindan','修炼时服用'],['youmingdan','修炼神识时服用'],['jiuzhuandan','修炼神识时服用']])ITEMS[k].d=d;
const A31B={
cult:[
{id:'x5',lv:41,t:5,xp:346,n:'炼化三阶妖丹',in:{yd3:1},role:'base'},
{id:'xp2',lv:45,t:5.2,xp:911,n:'服血菩丹',in:{xuepudan:1},role:'low'},
{id:'xc4',lv:50,t:5.4,xp:1091,n:'服龙涎丹',in:{longxiandan:1},role:'mid'},
{id:'xy3',lv:55,t:5.6,xp:2139,n:'服三阶妖元丹',in:{yy3:1},role:'top'},
{id:'x6',lv:61,t:6,xp:1432,n:'炼化四阶妖丹',in:{yd4:1},role:'base'},
{id:'xp3',lv:65,t:6.2,xp:4145,n:'服九窍丹',in:{jiuqiaodan:1},role:'low'},
{id:'xc7',lv:70,t:6.4,xp:4943,n:'服天心丹',in:{tianxindan:1},role:'mid'},
{id:'xy4',lv:75,t:6.6,xp:9061,n:'服四阶妖元丹',in:{yy4:1},role:'top'}],
ti:[
{id:'tc1',lv:41,t:5,xp:158,n:'服金刚丹',in:{jingangdan:1},role:'base'},
{id:'tc2',lv:50,t:5.4,xp:193,n:'服雷髓丹',in:{leisuidan:1},role:'mid'},
{id:'tc3',lv:55,t:5.6,xp:389,n:'服焚血丹',in:{fenxuedan:1},role:'top'},
{id:'tc4',lv:61,t:6,xp:616,n:'服玉骨丹',in:{yugudan:1},role:'base'},
{id:'tc5',lv:70,t:6.4,xp:736,n:'服血髓丹',in:{xuesuidan:1},role:'mid'},
{id:'tc6',lv:75,t:6.6,xp:1407,n:'服龙象丹',in:{longxiangdan:1},role:'top'}],
fa:[
{id:'fac1',lv:41,t:5,xp:146,n:'服聚元丹',in:{juyuandan:1},role:'base'},
{id:'fac2',lv:50,t:5.4,xp:221,n:'服归元丹',in:{guiyuandan:1},role:'mid'},
{id:'fac3',lv:55,t:5.6,xp:408,n:'服焚天丹',in:{fentiandan:1},role:'top'},
{id:'fac4',lv:61,t:6,xp:653,n:'服固婴丹',in:{guyingdan:1},role:'base'},
{id:'fac5',lv:70,t:6.4,xp:977,n:'服出窍丹',in:{chuqiaodan:1},role:'mid'},
{id:'fac6',lv:75,t:6.6,xp:1750,n:'服玄冥丹',in:{xuanmingdan:1},role:'top'}],
shen:[
{id:'nc1',lv:41,t:5,xp:312,n:'点紫檀香',in:{zitanxiang:1},role:'base'},
{id:'nc2',lv:50,t:5.4,xp:291,n:'服七彩灵丹',in:{qicaidan:1},role:'mid'},
{id:'nc3',lv:55,t:5.6,xp:434,n:'服赤魂丹',in:{chihundan:1},role:'top'},
{id:'nc4',lv:61,t:6,xp:917,n:'点扶桑香',in:{fusangxiang:1},role:'base'},
{id:'nx6',lv:70,t:6.4,xp:692,n:'服幽冥丹',in:{youmingdan:1},role:'mid'},
{id:'nx11',lv:75,t:6.6,xp:1025,n:'服还魂丹',in:{jiuzhuandan:1},role:'top'}],
herb:[
{id:'hx3',lv:41,t:5,xp:42,out:{longxian:1},seed:'s_longxian'},
{id:'hx4',lv:45,t:5.2,xp:48.4,out:{xueputi:1},seed:'s_xueputi'},
{id:'hx5',lv:50,t:5.4,xp:55.6,out:{qicai:1},seed:'s_qicai'},
{id:'hx6',lv:55,t:5.6,xp:63.8,out:{huolingguo:1},seed:'s_chidao'},
{id:'hc1',lv:60,t:5.8,xp:73.1,out:{zhuguo:1},seed:'s_ningxiang'},
{id:'hx7',lv:61,t:6,xp:187.7,out:{tianxin:1},seed:'s_tianxin'},
{id:'hx9',lv:65,t:6.2,xp:214.6,out:{wannian:1},seed:'s_wannian'},
{id:'hx8',lv:70,t:6.4,xp:245.2,out:{youming:1},seed:'s_youming'},
{id:'hx10',lv:75,t:6.6,xp:279.8,out:{jiuzhuan:1},seed:'s_yusuimi'},
{id:'hc2',lv:80,t:6.8,xp:319,out:{xuanmingzhi:1},seed:'s_chenhunlan'}],
wood:[
{id:'wx4',lv:41,t:5,xp:42,out:{zitan:1}},
{id:'wx5',lv:45,t:5.2,xp:48.4,out:{xuefeng:1}},
{id:'wx6',lv:50,t:5.4,xp:55.6,out:{luohun:1}},
{id:'wx7',lv:55,t:5.6,xp:63.8,out:{yanghun:1}},
{id:'wc1',lv:60,t:5.8,xp:73.1,out:{fengqi:1}},
{id:'wx8',lv:61,t:6,xp:188.8,out:{fusang:1}},
{id:'wx9',lv:65,t:6.2,xp:215.9,out:{xingmu:1}},
{id:'wx10',lv:70,t:6.4,xp:246.6,out:{busi:1}},
{id:'wx11',lv:75,t:6.6,xp:281.4,out:{qinglong:1}},
{id:'wc2',lv:80,t:6.8,xp:320.9,out:{wanhuai:1}}],
mine:[
{id:'mx4',lv:41,t:5,xp:42.3,out:{xuanhuang:1}},
{id:'mx5',lv:45,t:5.2,xp:48.7,out:{huolingshi:1}},
{id:'mx6',lv:50,t:5.4,xp:56,out:{leiwenshi:1}},
{id:'mx7',lv:55,t:5.6,xp:64.3,out:{gengjin:1}},
{id:'mc1',lv:60,t:5.8,xp:73.7,out:{chiyangtong:1}},
{id:'mx8',lv:61,t:6,xp:188.8,out:{yunxing:1}},
{id:'mx9',lv:65,t:6.2,xp:215.9,out:{tianwaitie:1}},
{id:'mx10',lv:70,t:6.4,xp:246.6,out:{hundunshi:1}},
{id:'mx11',lv:75,t:6.6,xp:281.4,out:{wuse:1}},
{id:'mc2',lv:80,t:6.8,xp:320.9,out:{xingsui:1}}],
alch:[
{id:'ad4',lv:40,t:6,xp:145,in:{nilin:2,yuehua:1},out:{longxuedan:1},pu:'df_longxue',ex:1},
{id:'ax6',lv:41,t:5.5,xp:135,in:{longxian:3},out:{shengsheng:15}},
{id:'c1',lv:41,t:5.5,xp:218,in:{ningxiang:2,zitan:1},out:{zitanxiang:1}},
{id:'pf41',lv:41,t:5.5,xp:149,in:{longxian:2,zitan:1},out:{juyuandan:1}},
{id:'pt41',lv:41,t:5.5,xp:149,in:{longxian:2,zitan:1},out:{jingangdan:1}},
{id:'ap2',lv:45,t:5.7,xp:155,in:{xueputi:2,xuefeng:1},out:{xuepudan:1}},
{id:'c2',lv:45,t:5.7,xp:141,in:{xueputi:2,xuefeng:1},out:{zhenhunxiang:1}},
{id:'ax5',lv:50,t:6,xp:176,in:{qicai:2,longxian:1},out:{longxiandan:1}},
{id:'ax8',lv:50,t:6,xp:179,in:{qicai:2,luohun:1},out:{qicaidan:1}},
{id:'c3',lv:50,t:6,xp:552,in:{yimi:2,chidao:2,yaoxue3:1,yd3:1},out:{yulingdan:1}},
{id:'a13',lv:50,t:6,xp:179,in:{qicai:3},out:{xisui:1},ex:1},
{id:'ad7',lv:50,t:6,xp:180,in:{qicai:2,xueputi:2},out:{jubaoxiang:1},ex:1},
{id:'ad6',lv:50,t:6,xp:221,in:{qicai:2,longxian:1,yd3:1},out:{luxindan:1},pu:'df_luxin',ex:1},
{id:'pf50',lv:50,t:6,xp:179,in:{qicai:2,luohun:1},out:{guiyuandan:1}},
{id:'pt50',lv:50,t:6,xp:145,in:{qicai:1,luohun:1},out:{leisuidan:1}},
{id:'ay3',lv:55,t:6.4,xp:268,in:{yd3:2,huolingguo:2},out:{yy3:1}},
{id:'c4',lv:55,t:6.4,xp:208,in:{huolingguo:2,yanghun:1},out:{chihundan:1}},
{id:'az0',lv:55,t:6,xp:199,in:{huolingguo:2,huolingshi:1},out:{lieyangdan:1},pu:'df_zhandan',ex:1},
{id:'az1',lv:55,t:6,xp:190,in:{longxian:2,xuanhuang:1},out:{hanpodan:1},pu:'df_zhandan',ex:1},
{id:'az2',lv:55,t:6,xp:195,in:{xueputi:2,leiwenshi:1},out:{leimingdan:1},pu:'df_zhandan',ex:1},
{id:'az3',lv:55,t:6,xp:192,in:{longxian:2,luohun:1},out:{qingmudan:1},pu:'df_zhandan',ex:1},
{id:'az4',lv:55,t:6,xp:198,in:{huolingguo:2,xuanhuang:1},out:{houtudan:1},pu:'df_zhandan',ex:1},
{id:'az5',lv:55,t:6,xp:193,in:{xueputi:2,huolingshi:1},out:{chihedan:1},pu:'df_zhandan',ex:1},
{id:'pf55',lv:55,t:6,xp:252,in:{huolingguo:2,yanghun:1,yd3:1},out:{fentiandan:1}},
{id:'pt55',lv:55,t:6,xp:224,in:{huolingguo:1,yd3:2},out:{fenxuedan:1}},
{id:'a14',lv:60,t:8.5,xp:432,in:{zhuguo:3,yd3:3},out:{ningying:1}},
{id:'c5',lv:60,t:7,xp:261,in:{xueputi:2,fengqi:1,zhuguo:1},out:{shenyouxiang:1}},
{id:'aq0',lv:60,t:6,xp:221,in:{qicai:2,gengjin:1},out:{qh_jin:1},pu:'df_qinhe',ex:1},
{id:'aq1',lv:60,t:6,xp:180,in:{zhuguo:1,luohun:1},out:{qh_mu:1},pu:'df_qinhe',ex:1},
{id:'aq2',lv:60,t:6,xp:216,in:{zhuguo:1,longxian:2},out:{qh_shui:1},pu:'df_qinhe',ex:1},
{id:'aq3',lv:60,t:6,xp:225,in:{huolingguo:1,zhuguo:1,chiyangtong:1},out:{qh_huo:1},pu:'df_qinhe',ex:1},
{id:'aq4',lv:60,t:6,xp:219,in:{xueputi:2,chiyangtong:1},out:{qh_tu:1},pu:'df_qinhe',ex:1},
{id:'ax11',lv:61,t:6.5,xp:626,in:{tianxin:3},out:{dahuan:8}},
{id:'c6',lv:61,t:6.5,xp:1233,in:{chenhunlan:2,fusang:1},out:{fusangxiang:1}},
{id:'pf61',lv:61,t:6.5,xp:694,in:{tianxin:2,fusang:1},out:{guyingdan:1}},
{id:'pt61',lv:61,t:6.5,xp:694,in:{tianxin:2,fusang:1},out:{yugudan:1}},
{id:'ap3',lv:65,t:6.7,xp:716,in:{wannian:2,xingmu:1},out:{jiuqiaodan:1}},
{id:'c7',lv:65,t:6.7,xp:635,in:{wannian:2,xingmu:1},out:{dingnianxiang:1}},
{id:'ax9',lv:70,t:7,xp:812,in:{youming:2,tianxin:1},out:{tianxindan:1}},
{id:'ax10',lv:70,t:7,xp:822,in:{youming:2,busi:1},out:{youmingdan:1}},
{id:'c8',lv:70,t:7,xp:2649,in:{xueaosui:2,yusuimi:2,yaoxue4:1,yd4:1},out:{huaxingdan:1}},
{id:'pf70',lv:70,t:7,xp:822,in:{youming:2,busi:1},out:{chuqiaodan:1}},
{id:'pt70',lv:70,t:7,xp:659,in:{wannian:1,busi:1},out:{xuesuidan:1}},
{id:'ay4',lv:75,t:7.4,xp:1153,in:{yd4:2,jiuzhuan:2},out:{yy4:1}},
{id:'ax13',lv:75,t:7.4,xp:948,in:{jiuzhuan:2,qinglong:1},out:{jiuzhuandan:1}},
{id:'pf75',lv:75,t:7.4,xp:1141,in:{jiuzhuan:2,qinglong:1,yd4:1},out:{xuanmingdan:1}},
{id:'pt75',lv:75,t:7.4,xp:975,in:{jiuzhuan:1,yd4:2},out:{longxiangdan:1}},
{id:'a15',lv:80,t:9.5,xp:1836,in:{xuanmingzhi:3,yd4:3},out:{huashen:1}},
{id:'c9',lv:80,t:8,xp:1160,in:{wannian:2,wanhuai:1,xuanmingzhi:1},out:{huanianxiang:1}}],
forge:[
{id:'fm1',lv:41,t:4.2,xp:89,in:{xuanhuang:2},out:{xhding:1},mid:1},
{id:'fc1',lv:41,t:5.5,xp:328,in:{xhding:4},out:{zhenshi:1}},
{id:'fc2',lv:45,t:5.7,xp:213,in:{xhding:2},out:{xisuizhen:1}},
{id:'fr3',lv:45,t:7,xp:303,n:'修复焚天古剑',in:{cb_fentian:1,xhding:3},gear:'gj_fentian',req:2,ex:1},
{id:'fm2',lv:50,t:4.5,xp:117,in:{leiwenshi:2},out:{ljding:1},mid:1},
{id:'fc3',lv:50,t:6,xp:375,in:{ljding:3,luohun:1},out:{cuimaihuan:1}},
{id:'fi0',lv:55,t:4.7,xp:135,in:{gengjin:2},out:{gengding:1},mid:1},
{id:'fc4',lv:55,t:6.4,xp:750,in:{gengding:3,leiling:2,yd3:2},out:{zhanjia:1}},
{id:'fm3',lv:60,t:5,xp:157,in:{chiyangtong:2},out:{cyding:1},mid:1},
{id:'fc5',lv:60,t:7,xp:537,in:{cyding:2,fengqi:1,yd3:3},out:{lianxueding:1}},
{id:'fm4',lv:61,t:5,xp:470,in:{yunxing:2},out:{yxding:1},mid:1},
{id:'fc7',lv:61,t:6.5,xp:1732,in:{yxding:4},out:{fuzhongzhuang:1}},
{id:'fc8',lv:65,t:6.7,xp:1122,in:{yxding:2},out:{huanxuezhen:1}},
{id:'fr4',lv:65,t:7.5,xp:1562,n:'修复寒渊古剑',in:{cb_hanyuan:1,yxding:3},gear:'gj_hanyuan',req:3,ex:1},
{id:'fi1',lv:70,t:5.4,xp:618,in:{hundunshi:2},out:{hunding:1},mid:1},
{id:'fc9',lv:70,t:7,xp:1964,in:{hunding:3,busi:1},out:{mopan:1}},
{id:'fm5',lv:75,t:5.6,xp:707,in:{wuse:2},out:{wsding:1},mid:1},
{id:'fc10',lv:75,t:7.4,xp:3632,in:{wsding:3,jiaojin:2,yd4:2},out:{baojia:1}},
{id:'fm6',lv:80,t:6,xp:821,in:{xingsui:2},out:{xsding:1},mid:1},
{id:'fc11',lv:80,t:8,xp:2668,in:{xsding:2,wanhuai:1,yd4:3},out:{cuiguchi:1}}],
fu:[
{id:'um1',lv:41,t:2,xp:55,in:{zitan:1},out:{tanzhi:1},mid:1},
{id:'u5c',lv:41,t:5.5,xp:232,in:{tanzhi:1,huojing:1},out:{fu_ys3:1}},
{id:'uc1',lv:41,t:5.5,xp:141,in:{tanzhi:1,longxian:1},out:{fu_juqi:1}},
{id:'u10',lv:41,t:5,xp:177,in:{tanzhi:2,xuanhuang:1},out:{fu_pojin:1},ex:1},
{id:'um2',lv:45,t:2.2,xp:65,in:{huolingshi:1},out:{huomo:2},mid:1},
{id:'uc2',lv:45,t:5.7,xp:163,in:{huomo:2,xueputi:1},out:{fu_ningdan:1}},
{id:'lp3',lv:45,t:342,xp:5824,in:{tanzhi:12,z_liangyi:5,xigu:1},out:{lf3:1},lf:1,ex:1},
{id:'ux3',lv:50,t:6,xp:186,in:{huomo:2,qicai:1},out:{fu_dajl:1}},
{id:'u12',lv:50,t:6,xp:171,in:{tanzhi:1,leiwenshi:1,luohun:1},out:{fu_wl:1}},
{id:'uc3',lv:55,t:6.4,xp:437,in:{huomo:2,huolingguo:1,yanmojiao:1,yd3:1},out:{fu_fentian:1}},
{id:'ux4',lv:55,t:6.4,xp:199,in:{tanzhi:1,gengjin:1,yanghun:1},out:{fu_gengjin:1}},
{id:'uc4',lv:60,t:7,xp:463,in:{huomo:1,fengqi:1,zhuguo:1,yd3:3},out:{fu_danwen:1}},
{id:'ux5',lv:60,t:6,xp:292,in:{tanzhi:2,chiyangtong:1},out:{fu_taiyi:1},ex:1},
{id:'um3',lv:61,t:2.3,xp:306,in:{fusang:1},out:{fuszhi:1},mid:1},
{id:'u5d',lv:61,t:6.5,xp:1191,in:{fuszhi:1,bingjing:1},out:{fu_ys4:1}},
{id:'uc5',lv:61,t:6.5,xp:787,in:{fuszhi:1,tianxin:1},out:{fu_ningyuan:1}},
{id:'um4',lv:65,t:2.5,xp:357,in:{tianwaitie:1},out:{xingmo:2},mid:1},
{id:'uc6',lv:65,t:6.7,xp:903,in:{xingmo:2,wannian:1},out:{fu_yangying:1}},
{id:'ux7',lv:65,t:6,xp:719,in:{xingmo:1,xingmu:1},out:{fu_dashen:1},ex:1},
{id:'lp4',lv:65,t:507.5,xp:39476,in:{fuszhi:14,z_xiaozhou:5,yinhunsi:1},out:{lf4:1},lf:1,ex:1},
{id:'uc7',lv:70,t:7,xp:1027,in:{xingmo:2,youming:1},out:{fu_chuqiao:1}},
{id:'ux6',lv:70,t:7,xp:946,in:{fuszhi:1,hundunshi:1,busi:1},out:{fu_jiutian:1}},
{id:'uc8',lv:75,t:7.4,xp:2233,in:{xingmo:2,jiuzhuan:1,hansui:1,yd4:1},out:{fu_xuanming:1}},
{id:'ux9',lv:75,t:7.4,xp:1094,in:{fuszhi:1,wuse:1,qinglong:1},out:{fu_mingwang:1}},
{id:'uc9',lv:80,t:8,xp:2384,in:{xingmo:1,wanhuai:1,xuanmingzhi:1,yd4:3},out:{fu_yingbian:1}}],
zhen:[
{id:'zc1',lv:41,t:5.5,xp:295,in:{xhding:2,longxian:1},out:{z_sancai:1}},
{id:'z7',lv:41,t:6,xp:207,in:{xhding:1,zitan:1},out:{z_pojin:1},ex:1},
{id:'zx4',lv:45,t:5.7,xp:149,in:{huomo:1,xuefeng:1},out:{z_liangyi:1}},
{id:'zx2',lv:50,t:6,xp:510,in:{ljding:2,rongyanhe:1},out:{z_wanjian:1}},
{id:'zx1',lv:55,t:6.4,xp:452,in:{gengding:2,yanghun:1},out:{z_danhuo:1}},
{id:'zx3',lv:60,t:7,xp:529,in:{cyding:2,fengqi:1},out:{z_zhoutian:1}},
{id:'zx5',lv:61,t:6.5,xp:1234,in:{yxding:2,tianxin:1},out:{z_jiugong:1}},
{id:'zc2',lv:65,t:6.7,xp:617,in:{xingmo:1,xingmu:1},out:{z_xiaozhou:1}},
{id:'zx6',lv:70,t:7,xp:2008,in:{hunding:2,diefen:1},out:{z_dutian:1}},
{id:'zc3',lv:75,t:7.4,xp:1863,in:{wsding:2,qinglong:1},out:{z_jiuzhuan:1}},
{id:'zx7',lv:80,t:8,xp:2166,in:{xsding:2,xuanmingzhi:1},out:{z_bagua:1}}],
kui:[
{id:'k5',lv:41,t:5.5,xp:12,in:{zitan:2,longxian:1},pup:{kind:'labor',tier:3}},
{id:'kc1',lv:45,t:5.7,xp:15,in:{xuefeng:1,xueputi:1,yd3:1},pup:{kind:'dan',tier:3}},
{id:'k6',lv:50,t:6,xp:39,in:{ljding:2,luohun:1,leiling:1},pup:{kind:'war',tier:3}},
{id:'kc2',lv:55,t:6.4,xp:32,in:{gengding:2,yanghun:1},pup:{kind:'qi',tier:3}},
{id:'kc3',lv:60,t:8.5,xp:49,in:{cyding:2,fengqi:1,yd3:2},pup:{kind:'hufa',tier:3}},
{id:'k7',lv:61,t:6.5,xp:55,in:{fusang:2,tianxin:1},pup:{kind:'labor',tier:4}},
{id:'kc4',lv:65,t:6.7,xp:65,in:{xingmu:1,wannian:1,yd4:1},pup:{kind:'dan',tier:4}},
{id:'k8',lv:70,t:7,xp:167,in:{hunding:2,busi:1,jiaojin:1},pup:{kind:'war',tier:4}},
{id:'kc5',lv:75,t:7.4,xp:142,in:{wsding:2,qinglong:1},pup:{kind:'qi',tier:4}},
{id:'kc6',lv:80,t:9.5,xp:211,in:{xsding:2,wanhuai:1,yd4:2},pup:{kind:'hufa',tier:4}}],
yushou:[
{id:'yc1',lv:45,t:5.2,xp:809,n:'赤灵稻喂养',in:{chidao:6},d:'需有灵兽'},
{id:'yc2',lv:50,t:5.4,xp:868,n:'育灵丹温养',in:{yulingdan:1},d:'需有灵兽'},
{id:'yc3',lv:55,t:5.6,xp:951,n:'雀翎化形',in:{queling:4},d:'需有灵兽'},
{id:'yc4',lv:60,t:5.8,xp:1118,n:'血菩丹共修',in:{xuepudan:4},d:'需有灵兽'},
{id:'yc5',lv:65,t:6.2,xp:5243,n:'玉髓米喂养',in:{yusuimi:6},d:'需有灵兽'},
{id:'yc6',lv:70,t:6.4,xp:4284,n:'化形丹温养',in:{huaxingdan:1},d:'需有灵兽'},
{id:'yc7',lv:75,t:6.6,xp:3857,n:'幽泉化形',in:{youquanzhu:4},d:'需有灵兽'},
{id:'yc8',lv:80,t:6.8,xp:5323,n:'九窍丹共修',in:{jiuqiaodan:4},d:'需有灵兽'}]
};
for(const k of GATHER)A31B[k].forEach(a=>{if(a.lv>=60){a.self=1;a.shen=a.lv-30}});/* 60 级以上采集点须亲自出手，同上 */
for(const k in A31B)ACT[k].push(...A31B[k]);
/* 四阶（星陨）、五阶（紫霄）法宝：每阶依次是兵器、饰物、防具三档 */
const G31B={'4':[[41,7,298,{xhding:3,zitan:1}],[45,6.5,356,{xhding:2,xuefeng:1,yaogu3:1}],[50,7,591,{ljding:3,yaopi3:2}]],'5':[[61,8,1561,{yxding:3,fusang:1}],[65,7.5,1780,{yxding:2,xingmu:1,yaogu4:1}],[70,8,2897,{hunding:3,yaopi4:2}]]};
Object.entries({f13:'xingyun',f19:'xingchenguan',f23:'xinghunpei',f27:'xinghepifeng',f14:'xingyi',f31:'xingdoupan',f35:'xingwenhuwan',f39:'xingchenjie',f43:'xingbuxue',fg0:'zxweapon',fg1:'zxarmor',fg2:'zxhead',fg3:'zxneck',fg4:'zxback',fg5:'zxoff',fg6:'zxhand',fg7:'zxring',fg8:'zxfeet'}).forEach(([id,gear])=>{const g=GEAR[gear],[lv,t,xp,m]=G31B[g.tier][g.slot==='weapon'?0:['neck','ring','off','hand'].includes(g.slot)?1:2];ACT.forge.push({id,lv,t,xp,in:{...m},gear})});
/* ================= 规格 31C：81～99 级重排（化神段），规矩同上 ================= */
Object.assign(ITEMS,{
/* 灵草、灵木、灵矿 */
bulaoteng:{n:'不老藤',ic:'herb',c:'#c06a3a',v:360,d:'炼五阶妖元丹、不老炼神丹，也画镇魔符'},
taichuzhi:{n:'太初芝',ic:'herb',c:'#d8c8ff',v:430,d:'炼九转金丹的主药，也画合道符'},
leiyinzhu:{n:'雷音竹',ic:'log',c:'#5a7af0',v:320},
putimu:{n:'菩提木',ic:'log',c:'#6a9a3a',v:350},
pantaomu:{n:'蟠桃木',ic:'log',c:'#f09ab0',v:390},
fuyaomu:{n:'扶摇木',ic:'log',c:'#b8a8f0',v:450},
taiyinsha:{n:'太阴玄砂',ic:'ore',c:'#4a4a9a',v:320},
taiyangjin:{n:'太阳精金',ic:'ore',c:'#ffc21a',v:350},
hongmengshi:{n:'鸿蒙石',ic:'ore',c:'#7a5ab0',v:390},
hunyuanjin:{n:'混元金',ic:'ore',c:'#e88a5a',v:450},
wangyoulan:{n:'忘忧兰',ic:'herb',c:'#e08ad0',v:200,d:'灵田所种，建木香的主药'},
xianlingdao:{n:'仙灵稻',ic:'grain',c:'#c8f0a0',v:190,d:'灵田所种的灵稻，喂养灵兽，也炼万兽丹'},
s_wangyoulan:{n:'忘忧兰种',ic:'seed',c:'#e08ad0',v:150,seed:1},
s_xianlingdao:{n:'仙灵稻种',ic:'seed',c:'#c8f0a0',v:160,seed:1},
s_daocao:{n:'九叶道草种',ic:'seed',c:'#a8e4a0',v:190,seed:1},
s_xianling:{n:'仙灵果核',ic:'seed',c:'#ffe07a',v:210,seed:1},
s_hundunlian:{n:'混沌青莲子',ic:'seed',c:'#6fe0c8',v:240,seed:1},
/* 锭、纸、墨 */
xrding:{n:'息壤锭',ic:'ingot',c:'#a08a5a',v:659},
jjding:{n:'精金锭',ic:'ingot',c:'#ffc21a',v:784},
hmding:{n:'鸿蒙锭',ic:'ingot',c:'#7a5ab0',v:874},
hyding:{n:'混元锭',ic:'ingot',c:'#e88a5a',v:1008},
jianmuzhi:{n:'建木纸',ic:'paper',c:'#e8c56a',v:329},
taiyinmo:{n:'太阴墨',ic:'ink',c:'#8a8af0',v:179,d:'太阴玄砂研成，画符用'},
/* 妖兽独有材料 */
mopi:{n:'魔皮',ic:'skin',c:'#6a2a5a',v:620,d:'天魔的皮，画五阶御兽符'},
xingmi:{n:'星蜜',ic:'honey',c:'#8ab0ff',v:660,d:'噬星虫巢里的蜜，炼万兽丹'},
xinggu:{n:'星骨',ic:'ribs',c:'#ffe08a',v:700,d:'星兽的骨，炼归一珠'},
yingsi:{n:'影丝',ic:'silk',c:'#5a6a8a',v:740,d:'影魔散成的丝，画破界令'},
xukonglin:{n:'虚空鳞',ic:'voidscale',c:'#5ad0e0',v:860,d:'虚空鳐身上的鳞，炼天外陨戒与诛仙剑阵盘'},
mojiangjiao:{n:'魔将角',ic:'mohorn',c:'#5a5a7a',v:980,d:'魔将的断角，画镇魔符'},
yanjing:{n:'魇晶',ic:'nightgem',c:'#b05ae0',v:1040,d:'魇魔眼中的晶，炼太极袍，也助灵兽化形'},
/* 丹与香 */
taiyidan:{n:'太乙回春丹',ic:'pill',c:'#ff5a7a',v:128,heal:2000},
qiongjiang:{n:'琼浆玉露',ic:'pill',c:'#a8b8ff',v:407,d:'从前回灵力用的旧丹，如今用不上了，可以卖掉'},
jianmuxiang:{n:'建木香',ic:'incense',c:'#e8c56a',v:777,d:'修炼神识时点燃'},
daocaodan:{n:'道草丹',ic:'pill',c:'#a8e4a0',v:900,d:'修炼时服用，灵兽共修也用'},
fenshenxiang:{n:'分神香',ic:'incense',c:'#5a8af0',v:1059,d:'过神识关隘「神念分身」时点燃'},
wanshoudan5:{n:'万兽丹',ic:'pill',c:'#e0a83a',v:4592,d:'灵兽爱吃的丹药，温养灵兽用'},
bulaodan:{n:'不老炼神丹',ic:'pill',c:'#c87a5a',v:1243,d:'修炼神识时服用'},
taixuxiang:{n:'太虚香',ic:'incense',c:'#f0f0ff',v:1434,d:'过神识关隘「太虚」时点燃'},
/* 炼体器具 */
sushentai:{n:'息壤塑身台',ic:'altar',c:'#a08a5a',v:2952,d:'躺在台上受息壤重压，台面塌尽即废'},
jinshending:{n:'金身钉',ic:'needle',c:'#ffc83a',v:1842,d:'过炼体关隘「金身」时用'},
jjmopan:{n:'精金磨盘',ic:'mill',c:'#ffc21a',v:3026,d:'精金铸的磨，再硬的妖骨也碾得开，磨平即废'},
hmbaojia:{n:'鸿蒙困妖笼',ic:'cage',c:'#9a78d8',v:8299},
jinshenlu:{n:'混元金身炉',ic:'cauldron',c:'#e8a83a',v:8699,d:'过炼体关隘「不坏」时用'},
/* 符与阵 */
fu_ys5:{n:'五阶御兽符',ic:'fu',c:'#d08af0',v:1063,d:'斩杀妖兽时有几率收服，化神境的妖兽要用它',ch:'降'},
fu_wufa:{n:'悟法符',ic:'fu',c:'#3f8f4a',v:581,d:'贴身参悟，修炼法力时消耗',ch:'悟'},
fu_fenshen:{n:'分神符',ic:'fu',c:'#6aa0f0',v:672,d:'过炼法关隘「分神」时用',ch:'分'},
fu_zhenmo:{n:'镇魔符',ic:'fu',c:'#c04a6a',v:3688,d:'镇住魔气淬炼法力，修炼法力时消耗',ch:'镇'},
fu_hedao:{n:'合道符',ic:'fu',c:'#f0f0ff',v:7433,d:'过炼法关隘「合道」时用',ch:'合'},
z_zaohua:{n:'造化阵盘',ic:'pan',c:'#e88a5a',v:2395,d:'生活阵：修炼经验 +15%，炼法、神识经验 +30%',zl:'life',zb:{xp_cult:.15,xp_fa:.3,xp_shen:.3}}});
for(const [k,d] of [['taiqing','修炼神识时服用'],['xianlingdan','修炼时服用'],['wanshoudan','炼制神农鼎用'],['lingjing','掘矿时偶得{1|。祭炼用}{4|，也炼造化炉}，也能当灵石使'],['wuyu','金乌的翎羽。做鸿蒙困妖笼、五阶战傀，也作铭刻与妖王引子'],['z_hunyuan','战斗阵：伤害 +50%，减伤 15%，闪避 +30（占 5 神识）。也用来画破界令']])ITEMS[k].d=d;
for(const [k,v] of [['wanshoudan',900],['xianlingdan',905],['taiqing',1084],['yy5',6182],['jiuzhuanjin',9509],['fu_taishang',747],['fu_jingang',1113],['fu_zhanxian',1203],['z_wanxiang',1689],['z_hunyuan',559],['z_zhuxian',2719],['z_tiandi',2762],['wuyu',900]])ITEMS[k].v=v;
ITEMS.wuyu.ic='feather';delete ITEMS.jiuzhuanjin.heal;ITEMS.jiuzhuanjin.d='渡圆满劫的破境丹';
const A31C={
cult:[
{id:'x8',lv:81,t:7,xp:5367,n:'炼化五阶妖丹',in:{yd5:1},role:'base'},
{id:'xp5',lv:85,t:7.2,xp:16768,n:'服道草丹',in:{daocaodan:1},role:'low'},
{id:'xc13',lv:90,t:7.4,xp:19937,n:'服仙灵丹',in:{xianlingdan:1},role:'mid'},
{id:'xy5',lv:95,t:7.6,xp:34680,n:'服五阶妖元丹',in:{yy5:1},role:'top'}],
ti:[
{id:'tc7',lv:81,t:7,xp:3607,n:'服塑身丹',in:{sushendan:1},role:'base'},
{id:'tc8',lv:90,t:7.4,xp:4311,n:'服精元丹',in:{jingyuandan:1},role:'mid'},
{id:'tc9',lv:95,t:7.6,xp:7686,n:'服鸿蒙丹',in:{hongmengdan:1},role:'top'}],
fa:[
{id:'fac7',lv:81,t:7,xp:3831,n:'服参法丹',in:{canfadan:1},role:'base'},
{id:'fac8',lv:90,t:7.4,xp:5695,n:'服青莲丹',in:{qingliandan:1},role:'mid'},
{id:'fac9',lv:95,t:7.6,xp:9917,n:'服镇魔丹',in:{zhenmodan:1},role:'top'}],
shen:[
{id:'nc5',lv:81,t:7,xp:10294,n:'点建木香',in:{jianmuxiang:1},role:'base'},
{id:'nc6',lv:90,t:7.4,xp:6355,n:'服太清丹',in:{taiqing:1},role:'mid'},
{id:'nc7',lv:95,t:7.6,xp:9367,n:'服不老炼神丹',in:{bulaodan:1},role:'top'}],
herb:[
{id:'hx11',lv:81,t:7,xp:791,out:{daocao:1},seed:'s_daocao'},
{id:'hx12',lv:85,t:7.2,xp:900,out:{xianling:1},seed:'s_xianling'},
{id:'hx13',lv:90,t:7.4,xp:1024,out:{hundunlian:1},seed:'s_hundunlian'},
{id:'hd1',lv:95,t:7.6,xp:1163,out:{bulaoteng:1},seed:'s_wangyoulan'},
{id:'hd2',lv:99,t:7.8,xp:1321,out:{taichuzhi:1},seed:'s_xianlingdao'}],
wood:[
{id:'wx12',lv:81,t:7,xp:786,out:{jianmushen:1}},
{id:'wd1',lv:85,t:7.2,xp:895,out:{leiyinzhu:1}},
{id:'wd2',lv:90,t:7.4,xp:1018,out:{putimu:1}},
{id:'wd3',lv:95,t:7.6,xp:1157,out:{pantaomu:1}},
{id:'wd4',lv:99,t:7.8,xp:1314,out:{fuyaomu:1}}],
mine:[
{id:'mx12',lv:81,t:7,xp:786,out:{xirang:1}},
{id:'md1',lv:85,t:7.2,xp:895,out:{taiyinsha:1}},
{id:'md2',lv:90,t:7.4,xp:1018,out:{taiyangjin:1}},
{id:'md3',lv:95,t:7.6,xp:1157,out:{hongmengshi:1}},
{id:'md4',lv:99,t:7.8,xp:1314,out:{hunyuanjin:1}}],
alch:[
{id:'cd1',lv:81,t:7.5,xp:2944,in:{daocao:3},out:{taiyidan:5}},
{id:'cd2',lv:81,t:7.5,xp:7034,in:{wangyoulan:2,jianmushen:1},out:{jianmuxiang:1}},
{id:'pf81',lv:81,t:7.5,xp:3258,in:{daocao:2,jianmushen:1},out:{canfadan:1}},
{id:'pt81',lv:81,t:7.5,xp:3258,in:{daocao:2,jianmushen:1},out:{sushendan:1}},
{id:'cd3',lv:85,t:7.8,xp:3367,in:{xianling:2,leiyinzhu:1},out:{daocaodan:1}},
{id:'cd5',lv:85,t:7.8,xp:2924,in:{xianling:2,leiyinzhu:1},out:{fenshenxiang:1}},
{id:'ax12',lv:85,t:7.5,xp:3313,in:{xianling:2,leiyinzhu:1},out:{wanshoudan:1},ex:1},
{id:'ax15',lv:90,t:8.1,xp:3807,in:{hundunlian:2,daocao:1},out:{xianlingdan:1}},
{id:'ax14',lv:90,t:8.1,xp:3847,in:{hundunlian:2,putimu:1},out:{taiqing:1}},
{id:'cd6',lv:90,t:8.1,xp:13149,in:{yaoxue5:1,xingmi:2,xianlingdao:2,yd5:1},out:{wanshoudan5:1}},
{id:'pf90',lv:90,t:8.1,xp:3847,in:{hundunlian:2,putimu:1},out:{qingliandan:1}},
{id:'pt90',lv:90,t:8.1,xp:3105,in:{hundunlian:1,putimu:1},out:{jingyuandan:1}},
{id:'ay5',lv:95,t:8.5,xp:5135,in:{yd5:2,bulaoteng:2},out:{yy5:1}},
{id:'cd7',lv:95,t:8.5,xp:4412,in:{bulaoteng:2,pantaomu:1},out:{bulaodan:1}},
{id:'pf95',lv:95,t:8.5,xp:5195,in:{bulaoteng:2,pantaomu:1,yd5:1},out:{zhenmodan:1}},
{id:'pt95',lv:95,t:8.5,xp:4292,in:{bulaoteng:1,yd5:2},out:{hongmengdan:1}},
{id:'ax16',lv:99,t:10.5,xp:8045,in:{taichuzhi:3,yd5:3},out:{jiuzhuanjin:1}},
{id:'cd8',lv:99,t:9,xp:5271,in:{xianling:2,fuyaomu:1,taichuzhi:1},out:{taixuxiang:1}}],
forge:[
{id:'fm7',lv:81,t:6,xp:2211,in:{xirang:2},out:{xrding:1},mid:1},
{id:'fd1',lv:81,t:7.5,xp:8080,in:{xrding:4},out:{sushentai:1}},
{id:'fd2',lv:85,t:7.8,xp:5234,in:{xrding:2},out:{jinshending:1}},
{id:'fr5',lv:85,t:8,xp:7154,n:'修复天外陨剑',in:{cb_tianwai:1,xrding:3},gear:'gj_tianwai',req:4,ex:1},
{id:'fm8',lv:90,t:6.4,xp:2875,in:{taiyangjin:2},out:{jjding:1},mid:1},
{id:'fd3',lv:90,t:8.1,xp:9084,in:{jjding:3,putimu:1},out:{jjmopan:1}},
{id:'fm9',lv:95,t:6.6,xp:3274,in:{hongmengshi:2},out:{hmding:1},mid:1},
{id:'fd4',lv:95,t:8.5,xp:15739,in:{hmding:3,wuyu:2,yd5:2},out:{hmbaojia:1}},
{id:'fma',lv:99,t:7,xp:3776,in:{hunyuanjin:2},out:{hyding:1},mid:1},
{id:'fd5',lv:99,t:9,xp:11760,in:{hyding:2,fuyaomu:1,yd5:3},out:{jinshenlu:1}}],
fu:[
{id:'um5',lv:81,t:2.6,xp:1223,in:{jianmushen:1},out:{jianmuzhi:1},mid:1},
{id:'u5e',lv:81,t:7.5,xp:4471,in:{jianmuzhi:1,mopi:1},out:{fu_ys5:1}},
{id:'ud1',lv:81,t:7.5,xp:3168,in:{jianmuzhi:1,daocao:1},out:{fu_wufa:1}},
{id:'um6',lv:85,t:2.8,xp:1420,in:{taiyinsha:1},out:{taiyinmo:2},mid:1},
{id:'ud2',lv:85,t:7.8,xp:3638,in:{taiyinmo:2,xianling:1},out:{fu_fenshen:1}},
{id:'lp5',lv:85,t:609.5,xp:165578,in:{jianmuzhi:16,z_hunyuan:5,yingsi:1},out:{lf5:1},lf:1,ex:1},
{id:'ux10',lv:90,t:8.1,xp:4125,in:{taiyinmo:2,hundunlian:1},out:{fu_taishang:1}},
{id:'ux11',lv:90,t:8.1,xp:3806,in:{jianmuzhi:1,taiyangjin:1,putimu:1},out:{fu_jingang:1}},
{id:'ud3',lv:95,t:8.5,xp:8377,in:{taiyinmo:2,bulaoteng:1,mojiangjiao:1,yd5:1},out:{fu_zhenmo:1}},
{id:'ux12',lv:95,t:8.5,xp:4375,in:{jianmuzhi:1,hongmengshi:1,pantaomu:1},out:{fu_zhanxian:1}},
{id:'ud4',lv:99,t:9,xp:8988,in:{taiyinmo:1,fuyaomu:1,taichuzhi:1,yd5:3},out:{fu_hedao:1}}],
zhen:[
{id:'zx9',lv:81,t:7.5,xp:4639,in:{xrding:2,daocao:1},out:{z_wanxiang:1}},
{id:'zx10',lv:85,t:7.8,xp:2302,in:{taiyinmo:1,leiyinzhu:1},out:{z_hunyuan:1}},
{id:'zx8',lv:90,t:8.1,xp:7204,in:{jjding:2,xukonglin:1},out:{z_zhuxian:1}},
{id:'zd1',lv:95,t:8.5,xp:6917,in:{hmding:2,pantaomu:1},out:{z_zaohua:1}},
{id:'zx11',lv:99,t:9,xp:7969,in:{hyding:2,taichuzhi:1},out:{z_tiandi:1}}],
kui:[
{id:'kd1',lv:81,t:7.5,xp:374,in:{jianmushen:2,daocao:1},pup:{kind:'labor',tier:5}},
{id:'k10',lv:81,t:20,xp:2443,in:{xrding:8,yd5:5},pup:{kind:'avatar',tier:5},req:4,ex:1},
{id:'kd2',lv:85,t:7.8,xp:426,in:{leiyinzhu:1,xianling:1,yd5:1},pup:{kind:'dan',tier:5}},
{id:'kd3',lv:90,t:8.1,xp:1094,in:{jjding:2,putimu:1,wuyu:1},pup:{kind:'war',tier:5}},
{id:'kd4',lv:95,t:8.5,xp:960,in:{hmding:2,pantaomu:1},pup:{kind:'qi',tier:5}},
{id:'kd5',lv:99,t:10.5,xp:1373,in:{hyding:2,fuyaomu:1,yd5:2},pup:{kind:'hufa',tier:5}}],
yushou:[
{id:'yd1x',lv:85,t:7.2,xp:30092,n:'仙灵稻喂养',in:{xianlingdao:6},d:'需有灵兽'},
{id:'yd2x',lv:90,t:7.4,xp:20587,n:'万兽丹温养',in:{wanshoudan5:1},d:'需有灵兽'},
{id:'yd3x',lv:95,t:7.6,xp:15286,n:'魇晶化形',in:{yanjing:4},d:'需有灵兽'},
{id:'yd4x',lv:99,t:7.8,xp:24217,n:'道草丹共修',in:{daocaodan:4},d:'需有灵兽'}]
};
for(const k of GATHER)A31C[k].forEach(a=>{a.self=1;a.shen=a.lv-30});/* 60 级以上采集点须亲自出手，同上 */
for(const k in A31C)ACT[k].push(...A31C[k]);
/* 六阶（混元）法宝：兵器、饰物、防具三档 */
const G31C=[[81,8.5,7145,{xrding:3,jianmushen:1}],[85,8,7831,{xrding:2,leiyinzhu:1,yaogu5:1}],[90,8.5,12563,{jjding:3,yaopi5:2}]];
Object.entries({fg9:'hyweapon',fg10:'hyarmor',fg11:'hyhead',fg12:'hyneck',fg13:'hyback',fg14:'hyoff',fg15:'hyhand',fg16:'hyring',fg17:'hyfeet'}).forEach(([id,gear])=>{const g=GEAR[gear],[lv,t,xp,m]=G31C[g.slot==='weapon'?0:['neck','ring','off','hand'].includes(g.slot)?1:2];ACT.forge.push({id,lv,t,xp,in:{...m},gear})});
/* v0.160 炼法、炼体每个境界都服丹（C 2026-12-25）：每境界三样，补在各段旧器具、旧符的位置上 */
Object.assign(ITEMS,{yunling:{n:'蕴灵丹',ic:'pill',c:'#7a9cf0',v:80,d:'炼法时服用'},
yinleidan:{n:'引雷丹',ic:'pill',c:'#8a6af8',v:225,d:'炼法时服用'},
juyuandan:{n:'聚元丹',ic:'pill',c:'#6fc8d8',v:115,d:'炼法时服用'},
guiyuandan:{n:'归元丹',ic:'pill',c:'#4a8ad8',v:185,d:'炼法时服用'},
fentiandan:{n:'焚天丹',ic:'pill',c:'#ff6a3a',v:336,d:'炼法时服用'},
guyingdan:{n:'固婴丹',ic:'pill',c:'#b0c0ff',v:290,d:'炼法时服用'},
chuqiaodan:{n:'出窍丹',ic:'pill',c:'#9a90f0',v:302,d:'炼法时服用'},
xuanmingdan:{n:'玄冥丹',ic:'pill',c:'#3a5ac0',v:706,d:'炼法时服用'},
canfadan:{n:'参法丹',ic:'pill',c:'#58b088',v:755,d:'炼法时服用'},
qingliandan:{n:'青莲丹',ic:'pill',c:'#4ac8b0',v:1084,d:'炼法时服用'},
zhenmodan:{n:'镇魔丹',ic:'pill',c:'#b03a78',v:3931,d:'炼法时服用'},
tongpidan:{n:'铜皮丹',ic:'pill',c:'#c87a3a',v:10,d:'炼体时服用'},
zhuanggudan:{n:'壮骨丹',ic:'pill',c:'#e8d0a0',v:19,d:'炼体时服用'},
shougudan:{n:'兽骨丹',ic:'pill',c:'#d8c8b0',v:59,d:'炼体时服用'},
qiangjindan:{n:'强筋丹',ic:'pill',c:'#d86a5a',v:51,d:'炼体时服用'},
jiaolindan:{n:'蛟鳞丹',ic:'pill',c:'#3a8a7a',v:188,d:'炼体时服用'},
leisuidan:{n:'雷髓丹',ic:'pill',c:'#8a90ff',v:126,d:'炼体时服用'},
fenxuedan:{n:'焚血丹',ic:'pill',c:'#e8442a',v:332,d:'炼体时服用'},
yugudan:{n:'玉骨丹',ic:'pill',c:'#d0f0dc',v:290,d:'炼体时服用'},
xuesuidan:{n:'血髓丹',ic:'pill',c:'#a8283a',v:290,d:'炼体时服用'},
longxiangdan:{n:'龙象丹',ic:'pill',c:'#e0a050',v:839,d:'炼体时服用'},
sushendan:{n:'塑身丹',ic:'pill',c:'#a88a5a',v:755,d:'炼体时服用'},
jingyuandan:{n:'精元丹',ic:'pill',c:'#f0a0a8',v:738,d:'炼体时服用'},
hongmengdan:{n:'鸿蒙丹',ic:'pill',c:'#8a68c8',v:5779,d:'炼体时服用'},
fu_qingqi:{n:'清气符',ch:'清',ic:'fu',c:'#a8e0c8',v:10,d:'贴身理顺灵气'},
hundeng1:{n:'萤火魂灯',ic:'hundeng',c:'#b8e86a',v:45,d:'妖丹作芯，灯火如萤'},
hundeng2:{n:'青磷魂灯',ic:'hundeng',c:'#5ae0c0',v:150,d:'妖魂作芯，青焰照见杂念'},
hundeng3:{n:'赤魄魂灯',ic:'hundeng',c:'#ff7a4a',v:260,d:'妖魂作芯，赤焰定住心神'},
hundeng4:{n:'玄冥魂灯',ic:'hundeng',c:'#7aa8ff',v:700,d:'妖魂作芯，冷焰照彻识海'},
hundeng5:{n:'太虚魂灯',ic:'hundeng',c:'#d89aff',v:2400,d:'妖魂作芯，焰光照得见虚空'}});
/* v0.164 魂灯：神识的加成用品，每段一盏，妖魂作芯（炼气段没有妖魂，用一阶妖丹） */
ACT.forge.push({id:'fhd1',lv:1,t:2,xp:22,in:{yd1:1,tongding:1},out:{hundeng1:1}},
{id:'fhd2',lv:21,t:4.5,xp:75,in:{youlin:1,handing:1},out:{hundeng2:1}},
{id:'fhd3',lv:41,t:5.5,xp:168,in:{yaohun3:1,xhding:1},out:{hundeng3:1}},
{id:'fhd4',lv:61,t:6.5,xp:1097,in:{yaohun4:2,yxding:1},out:{hundeng4:1}},
{id:'fhd5',lv:81,t:7.5,xp:4729,in:{yaohun5:2,xrding:1},out:{hundeng5:1}});
/* 原来炼体吃的器具、炼法吃的符改成限时加成，放进加成格自动续用。[哪一格, 效果, 一件管几次]：xm 那门修行的经验 +几成（v0.182，单独相乘；之前是几率不耗丹，X = 几率 ÷（1 − 几率），每点经验耗的丹不变），只对本段及以下的练法有用；b 走 recalc 的加成；斩妖三格只加收获（修为神识、掉落、双倍），不碰战斗属性（C 2026-12-25「不要直接影响战斗」）
   一格同时只起一件。做一次扣一次，斩妖打完一只扣一次（v0.164）；改数值要真跑开与不开，看连备料整体快多少（/mnt/project-files/sim/aid164），回本倍数只查不亏（tests/aid.test.js） */
const AIDT={fu_qingqi:['fa',{xm:.18},100],
fu_yinqi:['fa',{xm:.22},100],
fu_juqi:['fa',{xm:.27},100],
fu_ningyuan:['fa',{xm:.32},100],
fu_wufa:['fa',{xm:.37},100],
tongshadai:['ti',{xm:.18},350],
hanjingzhuang:['ti',{xm:.22},350],
zhenshi:['ti',{xm:.27},350],
fuzhongzhuang:['ti',{xm:.32},350],
sushentai:['ti',{xm:.37},350],
fu_yinlei:['sp',{b:{kxp:.25}},300],
fu_fentian:['sp',{b:{kxp:.3}},300],
fu_xuanming:['sp',{b:{kxp:.35}},300],
fu_zhenmo:['sp',{b:{kxp:.4}},300],
fuzhongyi:['hp',{b:{drop:.12}},300],
zijinglun:['hp',{b:{drop:.15}},300],
cuimaihuan:['hp',{b:{drop:.18}},300],
mopan:['hp',{b:{drop:.21}},300],
jjmopan:['hp',{b:{drop:.24}},300],
shouguzhuang:['wu',{b:{dbl_kill:.15}},300],
xingchenzhongjia:['wu',{b:{dbl_kill:.18}},300],
zhanjia:['wu',{b:{dbl_kill:.22}},300],
baojia:['wu',{b:{dbl_kill:.26}},300],
hmbaojia:['wu',{b:{dbl_kill:.3}},300],
fu_ling:['xp',{b:{xp_cult:.25,xp_ti:.25}},100],
fu_dajl:['xp',{b:{xp_cult:.25,xp_ti:.25}},300],
fu_chuqiao:['xp',{b:{xp_cult:.25,xp_shen:.25}},300],
hundeng1:['shen',{xm:.18},200],
hundeng2:['shen',{xm:.22},200],
hundeng3:['shen',{xm:.27},200],
hundeng4:['shen',{xm:.32},200],
hundeng5:['shen',{xm:.37},200]};
const AIDK={fa:{n:'炼法符',sk:['fa'],w:'炼法时'},ti:{n:'炼体器具',sk:['ti'],w:'炼体时'},shen:{n:'魂灯',sk:['shen'],w:'练神识时'},xp:{n:'聚灵符',sk:['cult','ti','shen'],w:'修行时'},sp:{n:'感悟符',sk:['combat'],w:'斩妖时'},hp:{n:'寻材器具',sk:['combat'],w:'斩妖时'},wu:{n:'猎妖器具',sk:['combat'],w:'斩妖时'}};
{const D={fu_yinqi:'贴身引气入脉',
fu_juqi:'贴身聚拢灵气',
fu_ningyuan:'贴身固住真元',
fu_wufa:'贴身参悟法意',
fu_yinlei:'符中存着一缕天雷',
fu_fentian:'符中存着一缕地火',
fu_xuanming:'符中存着一缕玄冥寒气',
fu_zhenmo:'能镇住魔气的重符',
fu_ling:'聚来四方灵气',
fu_dajl:'聚来四方灵气，比聚灵符持久',
fu_chuqiao:'引元婴出窍吐纳',
tongshadai:'缚在四肢上负重的砂袋',
hanjingzhuang:'寒气透骨的晶桩',
zhenshi:'压在背上行功的石碑',
fuzhongzhuang:'扛着行走的陨铁桩',
sushentai:'躺在台上受息壤重压',
fuzhongyi:'剔骨取材的短刀，下刀干净，妖材不糟蹋',
zijinglun:'打磨妖骨妖角的砂轮，剥下的材料更完整',
cuimaihuan:'套在腕上引雷探脉，妖材藏在哪处一探便知',
mopan:'碾开妖骨，取尽其中材料',
jjmopan:'精金铸的磨，再硬的妖骨也碾得开',
shouguzhuang:'妖骨磨的哨子，吹响引妖兽自己撞上来，斩获常常成双',
xingchenzhongjia:'星辰砂织的网，网住了慢慢收拾，斩获常常成双',
zhanjia:'三股尖头的长叉，叉住要害不伤材料，斩获常常成双',
baojia:'蛟筋缀五色神石拧成的索，缚住再斩，斩获常常成双',
hmbaojia:'鸿蒙石铸的笼，困住再斩，斩获常常成双'};
for(const i in AIDT){const [k,o,uses]=AIDT[i],I=ITEMS[i];delete I.bf;delete I.uses;I.use='aid';if(D[i])I.d=D[i];
 I.aid={k,...o,uses,sk:k==='xp'?Object.keys(o.b).map(x=>x.slice(3)):AIDK[k].sk,t:0};for(const s in ACT)for(const x of ACT[s])if(x.out&&x.out[i])I.aid.t=Math.ceil(x.lv/20)-1}}
/* 不耗材料的练法全程一条，经验随所在境界涨 */
const XPS={cult:[1.95,6.97,25.8,98.7,343.6],ti:[0.79,2.11,5.6,18.2,91.5],fa:[0.79,1.92,5.2,19.3,97.1],shen:[0.6,2.65,6.8,13.6,108.4]};
[['cult','x1'],['ti','t1'],['fa','fa1'],['shen','n1']].forEach(([k,id])=>{const a=ACT[k].find(x=>x.id===id);a.role='free';a.xps=XPS[k];a.xp=a.xps[0]});ACT.yushou.find(a=>a.id==='y1').xp=3;
for(const k in ACT)ACT[k].forEach(a=>a.sk=k);
/* 升级快慢统筹（v0.135.1，C 2026-12-24 选的方案甲「炼气期，等级太容易满了」「要统筹全部」）：按等级段（1～20、21～40……）给单次经验乘同一个数，没写的段不动。
   炼丹、炼器 1～20 级连备料约 50 分钟，炼体、炼法约 41 分钟（再慢会拖累后面境界的备劫）；制符、布阵补 1～20 级约 32 分钟；傀儡术各段提到和炼丹、炼器相近。见 tests/pace.test.js */
const PACE={alch:[.75],forge:[.46],ti:[.71],fa:[.71],fu:[.36],shen:[.9],zhen:[.65],kui:[3.2,8.5,14,13,8]};
for(const k in PACE)ACT[k].forEach(a=>{if(a.role==='gate')return;const m=PACE[k][a.role==='free'?0:Math.ceil(a.lv/20)-1]||1;if(m===1)return;const x=a.xp*m;a.xp=x>=20?Math.round(x):x>=2?Math.round(x*2)/2:+x.toFixed(2);if(a.xps){a.xps=[...a.xps];a.xps[0]=a.xp}});
/* v0.184.2 修行丹去掉妖兽掉落后，旧丹折新丹的倍数（旧单颗经验 ÷ 新单颗经验），只给存档迁移用 */
const PILLFOLD={zhuanggudan:2.4,shougudan:2.563,qiangjindan:2.065,jiaolindan:1.679,leisuidan:1.896,fenxuedan:2.272,xuesuidan:1.769,longxiangdan:2.147,jingyuandan:1.66,hongmengdan:2.058,yinlingdan:1.781,yinleidan:1.625,fentiandan:1.561,xuanmingdan:1.489,zhenmodan:1.435,dingshendan:3.087,lianhundan:2.621,chihundan:2.387,jiuzhuandan:2.183,bulaodan:2.028};
const ALLACT={};
/* 法宝基础售价：炼制材料价值 ×1.2 */
const GEARV={};for(const a of ACT.forge)if(a.gear){let v=0;for(const x in a.in||{})v+=ITEMS[x].v*a.in[x];GEARV[a.gear]=Math.round(v*1.2)}
/* 妖宝：只能斩妖掉落，不能炼制、不能购买（九路专属妖宝除外，见 ZSN：用碎片合）。from 掉落的怪物，p 掉率（受掉落加成影响），yb 装备时的独门效果 */
const YB={
yb_gubang:{n:'山魈骨棒',slot:'weapon',atk:7,el:'土',tier:1,from:'shanxiao',p:.015,yb:{kw_stun:.08,hpp:.05}},
yb_huzhu:{n:'狐火珠',slot:'off',sp:.08,mp:15,tier:1,from:'fox',p:.037,yb:{'el_火':.1,kw_burn:.08}},
yb_langya:{n:'狼牙护腕',slot:'hand',atk:4,crit:.03,tier:1,from:'wolf',p:.036,yb:{kw_combo:.08}},
yb_huqiu:{n:'九尾狐裘',slot:'back',def:3,hp:40,tier:1,from:'huwang',p:.08,yb:{eva:4,xp_all:.03}},
yb_guzhu:{n:'白骨念珠',slot:'neck',mp:45,sp:.05,tier:2,from:'skel',p:.030,yb:{soul:.15}},
yb_manjia:{n:'蟒鳞软甲',slot:'armor',def:11,hp:80,tier:2,from:'snake',p:.015,yb:{kw_reflect:.08}},
yb_jiaoxue:{n:'蛟筋靴',slot:'feet',def:4,dodge:.05,tier:2,from:'jiao',p:.038,yb:{kw_freeze:.06,'el_水':.1}},
yb_gudao:{n:'魔将骨刀',slot:'weapon',atk:16,el:'土',tier:2,from:'gujiang',p:.08,yb:{bossDmg:.12,kw_pierce:.1}},
yb_huoxin:{n:'火灵心',slot:'off',sp:.2,mp:50,tier:3,from:'huoling',p:.015,yb:{'el_火':.2}},
yb_xiejia:{n:'石蜥甲',slot:'armor',def:20,hp:160,tier:3,from:'shixie',p:.030,yb:{red:.04}},
yb_yingguan:{n:'雷鹰羽冠',slot:'head',def:10,hp:100,tier:3,from:'leiying',p:.032,yb:{kw_thunder:.1,eva:3}},
yb_longjiao:{n:'炎龙角剑',slot:'weapon',atk:30,el:'火',tier:3,from:'yanlong',p:.08,yb:{dmg:.08,kw_burn:.15}},
yb_bingjie:{n:'冰魄戒',slot:'ring',atk:12,mp:80,tier:4,from:'bingpo',p:.021,yb:{kw_freeze:.1,spell:.08}},
yb_hunyu:{n:'阴魂玉',slot:'neck',mp:150,sp:.12,tier:4,from:'yinhun',p:.015,yb:{soul:.2,steal:.03}},
yb_guibei:{n:'玄龟背甲',slot:'back',def:12,hp:200,tier:4,from:'haishou',p:.038,yb:{red:.05,hpp:.08}},
yb_xuanwu:{n:'玄武真甲',slot:'armor',def:34,hp:320,tier:4,from:'xuanwu',p:.08,yb:{kw_reflect:.15,red:.05}},
yb_mozhi:{n:'天魔指环',slot:'ring',atk:20,mp:130,tier:5,from:'tianmo',p:.015,yb:{dmg:.06,steal:.04}},
yb_xingzhao:{n:'星兽爪',slot:'hand',atk:32,crit:.08,tier:5,from:'xingshou',p:.029,yb:{kw_combo:.12}},
yb_wuyu:{n:'金乌羽衣',slot:'back',def:22,hp:320,tier:5,from:'jinwu',p:.031,yb:{'el_火':.25,kw_burn:.15}},
yb_mozun:{n:'天魔尊冠',slot:'head',def:32,hp:360,tier:5,from:'tianmozun',p:.08,yb:{xp_all:.05,dmg:.1,bossDmg:.15}}};
/* 妖王（规格 09A）首破掉的器谱炼出的独有妖宝：每只一件，规格参照同阶最好的现有妖宝（首领妖宝） */
/* 九路专属妖宝（规格 38）：每境界九路各一件，法修五件在法器位（本系伤害）、武修四件在护手位（本门伤害）；同境界里基础数值一样，只差管哪一路。
   狐火珠、火灵心占炼气火、金丹火两格，其余 43 件由 ZSN 列名生成，编号 zs_<路><阶>；ZSG[境界][路] 查这一格是哪件。
   来路是妖宝碎片（规格 64）：每件对一只普通妖兽（ZSM），那只只掉自己的碎片 zsp_<妖兽>，炼器 ZSNEED 片加三块锭合一件；首领 3 片、妖王 10 片掉的是通用碎片 zsp1～zsp5，炼器里一片合成本境界任一种妖兽的碎片一片（hsp_<妖兽>）；妖兽碎片 ZSALT 片换一片通用（csp_<妖兽>）；锭用同阶白板法宝那种（筑基、金丹寒晶锭，元婴玄黄锭，化神陨星锭），换成更高一段的，照主线走的人要专门去练挖矿，合了反而慢 */
const ZSNEED=20,ZSALT=3,ZSF=[8,12,3,3,3],ZSP1=[.1,.1,.05,.05,.05],ZSK={火:'huo',水:'shui',木:'mu',土:'tu',金:'jin',拳:'quan',掌:'zhang',腿:'tui',剑:'jian'};
const ZSN={火:[0,'鸦火珠',0,'幽泉火珠','金乌炎珠'],水:['石龟寒珠','蛟涎珠','赤蚁露珠','冰魄水珠','虚空水珠'],木:['竹影青珠','碧鳞珠','蝎尾青珠','冰蝶青珠','噬星青珠'],土:['山魈石心','幽壤珠','熔岩土珠','阴魂土珠','星核土珠'],金:['狼瞳金珠','骨金珠','鹰瞳金珠','雪獒金珠','天魔金珠'],
拳:['铁背拳扣','灰鬃拳扣','炎魔拳扣','冰甲拳扣','影魔拳扣'],掌:['龟纹掌托','寒蟾掌托','石蜥掌托','玄龟掌托','魔将掌托'],腿:['豹筋缠带','雷豹缠带','赤雀缠带','寒蛟缠带','魇影缠带'],剑:['青翎剑穗','骨刃剑穗','雷翎剑穗','冰棱剑穗','星陨剑穗']};
/* 基础数值：法器照狐火珠、火灵心，中间几阶按同阶白板的比例补齐；护手的武技强度和法器的法术强度一样多 */
const ZSOFF=[{sp:.08,mp:15},{sp:.13,mp:28},{sp:.2,mp:50},{sp:.3,mp:88},{sp:.5,mp:150}],ZSHAND=[{atk:3,crit:.02,wsp:.08},{atk:7,crit:.03,wsp:.13},{atk:12,crit:.04,wsp:.2},{atk:20,crit:.06,wsp:.3},{atk:32,crit:.08,wsp:.5}];
const ZSG=[0,1,2,3,4].map(t=>Object.fromEntries(Object.keys(ZSN).map(p=>[p,ZSN[p][t]?'zs_'+ZSK[p]+(t+1):t?'yb_huoxin':'yb_huzhu']))),ZSB={};
ZSG.forEach((g,t)=>{for(const p in g){const fa='火水木土金'.includes(p),id=g[p];ZSB[id]=[p,t];if(ZSN[p][t])YB[id]={n:ZSN[p][t],slot:fa?'off':'hand',...(fa?ZSOFF:ZSHAND)[t],tier:t+1,yb:{}};else{delete YB[id].from;delete YB[id].p;Object.assign(YB[id],ZSOFF[t])}}});
/* 哪件对哪只妖兽（规格 64），一境界一行；石甲龟、白骨魔、雷鹰、冰魄、星兽各管两件 */
const ZSM=[
{土:'shanxiao',拳:'boar',火:'fox',木:'zhusnake',金:'wolf',水:'shigui',掌:'shigui',腿:'leopard',剑:'yaoqin'},
{木:'snake',拳:'shanzhu',金:'skel',剑:'skel',土:'youhun',水:'jiao',掌:'chan',腿:'leibao',火:'hunya'},
{火:'huoling',水:'chijiayi',掌:'shixie',木:'huoweixie',金:'leiying',剑:'leiying',土:'rongyankui',拳:'yanmo',腿:'chiyanque'},
{水:'bingpo',剑:'bingpo',金:'xueao',掌:'haishou',土:'yinhun',腿:'hanyuanjiao',木:'bingjingdie',拳:'bingjia',火:'youquanling'},
{金:'tianmo',木:'shixingchong',土:'xingshou',剑:'xingshou',拳:'yingmo',火:'jinwu',水:'xukongyao',掌:'mojiang',腿:'mengyan'}];
/* 反过来：妖兽 → {t 境界, g 能合的几件} */
const ZSBY={};ZSM.forEach((m,t)=>{for(const p in m)(ZSBY[m[p]]=ZSBY[m[p]]||{t,g:[]}).g.push(ZSG[t][p])});
['一','二','三','四','五'].forEach((n,t)=>{ITEMS['zsp'+(t+1)]={n:n+'阶通用妖宝碎片',ic:'zsp'+(t+1),c:['#c89a68','#5aa884','#d8502a','#7ab8f0','#9a5ae0'][t],v:[4,12,40,100,250][t],d:`首领掉 3 片，妖王掉 10 片。炼器里一片合成一片专用碎片，本境界哪只妖兽的都行`}});
/* 四十种妖兽碎片；名字、说明在妖兽表后面补 */
for(const m in ZSBY){const t=ZSBY[m].t;ITEMS['zsp_'+m]={n:'',ic:'zsp_'+m,c:ITEMS['zsp'+(t+1)].c,v:ITEMS['zsp'+(t+1)].v}}
/* 炼器配方：时间、经验照同等级的法器 */
[[5,3.5,27,'yinding'],[25,5.5,159,'handing'],[45,6.5,356,'handing'],[65,7.5,1780,'xhding'],[85,8,7831,'yxding']].forEach(([lv,t,xp,d],i)=>{for(const p in ZSG[i])ACT.forge.push({id:'fzs_'+ZSK[p]+(i+1),sk:'forge',lv,t,xp,in:{['zsp_'+ZSM[i][p]]:ZSNEED,[d]:3},gear:ZSG[i][p],zs:1});
 /* 通用合成专用、专用换通用（sp）：不看炼器等级，不给经验和熟练度，不吃双倍、收获量、省料 */
 const ms=Object.keys(ZSBY).filter(m=>ZSBY[m].t===i),g='zsp'+(i+1);
 for(const m of ms)ACT.forge.push({id:'hsp_'+m,sk:'forge',lv,t:1,xp:0,in:{[g]:1},out:{['zsp_'+m]:1},sp:1});
 for(const m of ms)ACT.forge.push({id:'csp_'+m,sk:'forge',lv,t:1,xp:0,in:{['zsp_'+m]:ZSALT},out:{[g]:1},sp:1})});
const YWYB=[
['yb_yw1',{n:'啸月狼牙坠',slot:'neck',mp:30,sp:.05,tier:1,yb:{hpp:.05,steal:.02}},{lv:15,t:5,xp:208,in:{jinding:3,weimao:2,langchi:5}}],
['yb_yw2',{n:'覆海蛟鳞冠',slot:'head',def:8,hp:70,tier:2,yb:{'el_水':.1,red:.04}},{lv:40,t:6,xp:563,in:{bingding:3,gusui:2,nilin:5}}],
['yb_yw3',{n:'九霄雷翎靴',slot:'feet',def:8,dodge:.06,tier:3,yb:{kw_thunder:.12,eva:4}},{lv:41,t:7,xp:900,in:{handing:3,longxin:2,leiling:5,xingding:2}}],
['yb_yw4',{n:'万魂骨戒',slot:'ring',atk:18,mp:120,tier:4,yb:{beast:.15,war:.15}},{lv:55,t:7,xp:1800,in:{xingding:3,wuxue:2,yinhunsi:5,lingjing:5}}],
['yb_yw5',{n:'金乌日轮',slot:'off',sp:.25,mp:160,tier:5,yb:{'el_火':.15,melee:.1}},{lv:70,t:8,xp:4000,in:{gengding:3,mogu:2,wuyu:5,leiwenshi:2}}]];
YWYB.forEach(([id,g,a],i)=>{YB[id]={...g,yw:i};const pu='pu_yw'+(i+1);ITEMS[pu]={n:g.n+'器谱',ic:'slip',c:'#ff9a3a',v:5000,pu:1,nt:1,d:`妖王器谱，留在储物袋里即可：炼器里可炼妖宝「${g.n}」。来源：妖王首破`};ACT.forge.push({id:'fyw'+(i+1),sk:'forge',...a,pu,gear:id})});
{const avg=t=>{const v=Object.keys(GEARV).filter(k=>GEAR[k]&&GEAR[k].tier===t&&!k.startsWith('zs_')).map(k=>GEARV[k]);return v.length?v.reduce((a,b)=>a+b,0)/v.length:200*4**t};
for(const id in YB){const y=YB[id];GEAR[id]={...y,c:'#ff9a3a'};GEARV[id]=Math.round(avg(y.tier)*3)}
ZSG.forEach(g=>{for(const p in g)GEARV[g[p]]=GEARV[g.水]})/* 专属妖宝同境界九件一个价 */}
/* 每门技艺的条目按解锁等级排列（同级保持原顺序） */
for(const k in ACT)ACT[k].sort((a,b)=>a.lv-b.lv);
for(const k in ACT)ACT[k].forEach(a=>ALLACT[a.id]=a);
/* ---- 法术：先习得再研读。三条来源：法术技艺等级(fa)、秘籍(book)、技艺悟出(skill) ---- */
const SPL=[
/* 伤害招的威力、灵力、战意在 bal.js 的表里，这里只写名字、出手用时（cd ÷ ORD.d 秒）、附带和来路 */
/* 五行基础法术：开局送，九层圆满进化 */
{id:'huoqiu',n:'火球术',k:'fa',el:'火',cd:6,kw:{burn:1},src:'start',evo:'lieyan'},
{id:'lieyan',n:'烈焰弹',k:'fa',el:'火',cd:6,kw:{burn:2},src:'evo',evo:'fentianhuo'},
{det:1,id:'fentianhuo',n:'焚天火',k:'fa',el:'火',cd:7,kw:{burn:3},src:'evo'},
{id:'bingzhui',n:'冰锥术',k:'fa',el:'水',cd:6,kw:{freeze:.25},src:'start',evo:'hanbing'},
{id:'hanbing',n:'寒冰棱',k:'fa',el:'水',cd:6,kw:{freeze:.35},src:'evo',evo:'bingpo'},
{id:'bingpo',n:'冰魄寒光',k:'fa',el:'水',cd:7,kw:{freeze:.5},src:'evo'},
{id:'tengfu',n:'藤缚术',k:'fa',el:'木',cd:7,kw:{poison:1},src:'start',evo:'chanling'},
{id:'chanling',n:'缠灵藤',k:'fa',el:'木',cd:7,kw:{poison:2},src:'evo',evo:'wanmu'},
{id:'wanmu',n:'万木牢',k:'fa',el:'木',cd:8,kw:{poison:4},src:'evo'},
{id:'luoshi',n:'落石术',k:'fa',el:'土',cd:8,kw:{},src:'start',evo:'feiyan'},
{id:'feiyan',n:'飞岩术',k:'fa',el:'土',cd:8,kw:{},src:'evo',evo:'shanbeng'},
{id:'shanbeng',n:'山崩术',k:'fa',el:'土',cd:9,kw:{},src:'evo'},
{id:'gengjin',n:'庚金剑气',k:'fa',el:'金',cd:6,kw:{combo:.2},src:'start',evo:'jinren'},
{id:'jinren',n:'金刃诀',k:'fa',el:'金',cd:6,kw:{combo:.5},src:'evo',evo:'qianren'},
{id:'qianren',n:'千刃诀',k:'fa',el:'金',cd:7,kw:{combo:.5},src:'evo'},
/* 五门基础武技：开局送，耗战意，九层圆满进化 */
{id:'bengquan',n:'崩拳',k:'wu',el:'',cd:4,kw:{},src:'start',evo:'lieshan'},
{id:'lieshan',n:'裂山拳',k:'wu',el:'',cd:4,kw:{},src:'evo',evo:'pojun'},
{id:'pojun',n:'破军拳',k:'wu',el:'',cd:4,kw:{},src:'evo'},
{id:'kaishan',n:'开山掌',k:'wu',el:'',cd:8,kw:{},src:'start',evo:'cuiyue'},
{id:'cuiyue',n:'摧岳掌',k:'wu',el:'',cd:8,kw:{},src:'evo',evo:'fantian'},
{id:'fantian',n:'翻天印',k:'wu',el:'',cd:9,kw:{},src:'evo'},
{id:'liuyun',n:'流云剑式',k:'wu',el:'',cd:5,kw:{},wq:1,src:'start',evo:'jinghong'},
{id:'jinghong',n:'惊鸿剑式',k:'wu',el:'',cd:5,kw:{},wq:1,src:'evo',evo:'tianhe'},
{id:'tianhe',n:'天河剑式',k:'wu',el:'',cd:5,kw:{},wq:1,src:'evo'},
{id:'saotang',n:'扫堂腿',k:'wu',el:'',cd:6,kw:{},src:'start',evo:'xuanfeng'},
{id:'xuanfeng',n:'旋风腿',k:'wu',el:'',cd:6,kw:{},src:'evo',evo:'tatian'},
{id:'tatian',n:'踏天腿',k:'wu',el:'',cd:6,kw:{},src:'evo'},
{id:'youshen',n:'游身步',k:'wu',el:'',dmg:0,zy:30,cd:10,dodge:4,src:'start',evo:'lingbo',d:'几秒内闪避大增，闪开即反击',gone:1},
{id:'lingbo',n:'凌波步',k:'wu',el:'',dmg:0,zy:30,cd:9,dodge:5,src:'evo',evo:'suodi',d:'几秒内闪避大增，闪开即反击',gone:1},
{id:'suodi',n:'缩地成寸',k:'wu',el:'',dmg:0,zy:30,cd:8,dodge:6,src:'evo',d:'几秒内闪避大增，闪开即反击',gone:1},
/* 秘籍：法术看炼法等级，武技看炼体等级 */
{id:'huhuo',n:'狐火术',k:'fa',el:'火',cd:5,kw:{burn:1},src:'book',need:10,from:'九尾狐王掉落',boss:'huwang',p:.2},
{id:'zhangxin',n:'连珠金针',k:'fa',el:'金',cd:7,kw:{combo:.4},src:'book',need:15,from:'坊市',price:3000},
{id:'jianqi',n:'剑气纵横',k:'fa',el:'金',cd:8,kw:{combo:.5},src:'book',need:30,from:'宗门藏经阁',gx:600},
{det:1,id:'sanmei',n:'三昧真火',k:'fa',el:'火',cd:8,kw:{burn:2},src:'book',need:45,from:'焚天秘境',dg:'fentian',p:.3},
{det:1,id:'longyan',n:'龙炎吐息',k:'fa',el:'火',cd:9,kw:{burn:2},src:'book',need:50,from:'炎龙掉落',boss:'yanlong',p:.15},
{id:'xuanbing',n:'玄冰天降',k:'fa',el:'水',cd:9,kw:{freeze:.5},src:'book',need:60,from:'寒渊秘境',dg:'hanyuan',p:.3},
{id:'zhenyue',n:'玄武镇岳',k:'fa',el:'土',cd:9,kw:{},src:'book',need:65,from:'玄武真灵掉落',boss:'xuanwu',p:.15},
{id:'jingang',n:'金刚拳',k:'wu',el:'',cd:5,kw:{},src:'book',need:15,from:'坊市',price:2500},
{id:'huying',n:'狐影步',k:'wu',el:'',dmg:0,zy:25,cd:8,dodge:5,src:'book',need:10,from:'九尾狐王掉落',boss:'huwang',p:.2,d:'几秒内闪避大增，闪开即反击',gone:1},
{id:'chuanyun',n:'穿云腿',k:'wu',el:'',cd:6,kw:{},src:'book',need:25,from:'坊市',price:6000},/* v0.113 腿补招（名字待定） */
{id:'lianhuan',n:'连环腿',k:'wu',el:'',cd:7,kw:{},src:'skill',sk:'ti',lv:60,d:'炼体 60 级悟出'},
{id:'tiangang',n:'天罡剑诀',k:'wu',el:'',cd:6,kw:{crit:.3,combo:.3},wq:1,src:'book',need:30,from:'宗门藏经阁',gx:600},
{id:'longzhua',n:'龙爪手',k:'wu',el:'',cd:7,kw:{},src:'book',need:50,from:'炎龙掉落',boss:'yanlong',p:.15},
/* 技艺悟出 */
{id:'qingteng',n:'青藤缠',k:'fa',el:'木',cd:7,kw:{poison:2},src:'skill',sk:'herb',lv:30},
{id:'luomu',n:'落木术',k:'fa',el:'木',cd:8,kw:{poison:2},src:'skill',sk:'wood',lv:30},
{id:'lieshi',n:'裂石诀',k:'wu',el:'',cd:7,kw:{},src:'skill',sk:'mine',lv:30},
{id:'kongshui',n:'控水术',k:'fa',el:'水',cd:7,kw:{freeze:.3},src:'skill',sk:'farm',lv:30,d:'习得后灵田产量 +10%'},
{id:'danhuo',n:'丹火',k:'fa',el:'火',cd:7,kw:{burn:2},src:'skill',sk:'alch',lv:30},
{id:'yujian',n:'御剑术',k:'fa',el:'金',cd:4,kw:{combo:.4},src:'skill',sk:'forge',lv:30},
{id:'fuhuo',n:'符火燎原',k:'fa',el:'火',cd:7,kw:{burn:3},src:'skill',sk:'fu',lv:30,cx:'fu'},
{id:'xiaokun',n:'小困阵',k:'fa',el:'土',cd:8,kw:{},src:'skill',sk:'zhen',lv:30},
{id:'qiansi',n:'牵丝术',k:'fa',el:'金',cd:7,kw:{combo:.3},src:'skill',sk:'kui',lv:30,cx:'kui'},
{id:'shouhou',n:'驭兽吼',k:'wu',el:'',cd:8,kw:{},src:'skill',sk:'yushou',lv:30,cx:'yushou'},
{id:'zhenshan',n:'震山掌',k:'wu',el:'',cd:7,kw:{},src:'skill',sk:'ti',lv:30},
{id:'shehun',n:'摄魂刺',k:'fa',el:'魂',cd:7,kw:{},soul:1,src:'skill',sk:'shen',lv:20},
{id:'hunbao',n:'神魂风暴',k:'fa',el:'魂',cd:9,kw:{},soul:1,src:'skill',sk:'shen',lv:50},
{id:'lingbao',n:'灵气爆',k:'fa',el:'',cd:8,kw:{},src:'skill',sk:'cult',lv:40,d:'灵力越满越痛：满时伤害 ×1.5，见底 ×0.5，中间按灵力剩几成算',tong:1}];
const FABODY=[{n:'凡识',lv:1},{n:'纳气',lv:10},{n:'凝液',lv:25},{n:'结晶',lv:40,d:'灵力回复翻倍'},{n:'法相',lv:60,d:'法术出手用时 -10%'},{n:'万法',lv:80,d:'法术附带本系关键词'}];
/* 五次突破都是劫（v0.90）：TRIB[次] 对应从 S.bt=次 出发的那次突破；b[档] = 该档每道雷 [威力, 类型]，档 0/1/2 = 第一/二/三档。
   z 护法阵盘基础耐久；small 小劫（无心魔）；yuan 圆满劫（不升境界，渡过才能轮回）。
   雷值在 v0.90 按当前代码重标（sim/v090/cal.js）：三路最弱一路雷势 +3% 仍能过、正中最低气血 8%～28%；心魔使道心剩约 21%/13%/3.5%。
   v0.143 去掉回灵丹后：金丹小劫第三档 ×0.86，元婴天劫三档 ×0.98/0.92/0.88，使法修不带回灵丹也过得去 */
const TRIB=[
{n:'筑基小劫',small:1,z:150,b:[[[107,'lei'],[156,'lei'],[220,'lei']],[[161,'lei'],[235,'lei'],[330,'lei']],[[262,'lei'],[381,'lei'],[536,'lei']]]},
{n:'金丹小劫',small:1,z:400,b:[[[183,'lei'],[255,'shi'],[366,'lei'],[488,'po']],[[310,'lei'],[430,'shi'],[619,'lei'],[825,'po']],[[571,'lei'],[792,'shi'],[1140,'lei'],[1520,'po']]]},
{n:'元婴天劫',z:900,b:[[[598,'lei'],[898,'shi'],[1346,'po']],[[895,'lei'],[1342,'shi'],[2013,'po']],[[1646,'lei'],[2468,'shi'],[3702,'po']]]},
{n:'化神天劫',z:1800,b:[[[822,'jin'],[1027,'mu'],[1232,'shui'],[1506,'huo'],[2054,'tu'],[655,'xin']],[[1297,'jin'],[1621,'mu'],[1946,'shui'],[2377,'huo'],[3242,'tu'],[669,'xin']],[[2612,'jin'],[3266,'mu'],[3918,'shui'],[4789,'huo'],[6530,'tu'],[466,'xin']]]},
{n:'圆满劫',yuan:1,z:3600,b:[[[1392,'jin'],[1623,'mu'],[1855,'shui'],[2203,'huo'],[2668,'tu'],[3248,'po'],[1154,'xin']],[[2135,'jin'],[2492,'mu'],[2848,'shui'],[3382,'huo'],[4093,'tu'],[4983,'po'],[1250,'xin']],[[5026,'jin'],[5865,'mu'],[6702,'shui'],[7958,'huo'],[9635,'tu'],[11728,'po'],[493,'xin']]]}];
/* 劫档奖励：品阶只看渡过的档。境界奖励只给数值；通用奖励 g[档] = [伤害, 全部经验]，各次相加（圆满劫的下一世生效）；第三档另给道心 dx3 与一部功法 */
const JIE=[
{n:'道基',names:['下品道基','上品道基','天道筑基'],b:t=>({hpp:[.05,.1,.15][t]}),d:t=>`气血 +${[5,10,15][t]}%`,g:[[0,0],[.005,.01],[.01,.02]],dx3:5,gf:'jie_daoji'},
{n:'金丹',names:['七品金丹','四品金丹','一品金丹'],b:t=>({mpp:[.05,.1,.15][t]}),d:t=>`灵力 +${[5,10,15][t]}%`,g:[[0,0],[.005,.02],[.01,.035]],dx3:10,gf:'jie_jindan'},
{n:'元婴',names:['灵婴','玄婴','圣婴'],b:t=>({red:[.03,.06,.1][t]}),eff:[.9,1,1.1],d:t=>`元婴分身效率 ${[90,100,110][t]}%，减伤 +${[3,6,10][t]}%`,g:[[0,0],[.01,.025],[.02,.05]],dx3:20,gf:'jie_yuanying'},
{n:'元神',names:['下品元神','中品元神','上品元神'],b:t=>({}),d:t=>'元神凝成',g:[[0,0],[.01,.03],[.02,.065]],dx3:40,gf:'jie_yuanshen'},
{n:'道果',names:['小成道果','大成道果','无上道果'],b:t=>({}),dxm:[0,.1,.2],d:t=>t?`这次轮回所得道心 +${[0,10,20][t]}%`:'这次轮回所得道心不加成',g:[[0,0],[.025,.04],[.05,.08]],dx3:80,gf:'jie_daoguo'}];
/* 修为系数：修为获取在各境界除以这个数（炼气、筑基、金丹、元婴、化神），只作用于修为。规格给的 1.3/2/2.9/4.8 是按 v0.81.1 标的；v0.85 起妖元丹整链变快，按当前代码重标，使同阶妖元丹整链填满各境界约 0.6/1.5/4/9/30 小时（炼气按规格不变） */
const CULTK=[1,1.95,3.05,4.1,5.6];
/* [名字, 颜色, 五行(灵根亲和), 说明, 标记] 标记：p 破甲 d 噬灵 s 封疗 b 灼烧 h 震魂 x 心魔 */
const BOLTN={lei:['天雷','#b9a8ff','雷','寻常雷伤',''],shi:['噬灵雷','#6fb8ff','雷','另削三成威力的灵力','d'],po:['破甲雷','#ffb36a','雷','法衣和阵法只挡一半','p'],
jin:['金雷·破甲','#f2d27a','金','法衣和阵法只挡一半','p'],mu:['木雷·封疗','#7fd08a','木','之后一段蓄势里丹药与回复失效','s'],shui:['水雷·噬灵','#6fb8ff','水','另削三成威力的灵力','d'],huo:['火雷·灼烧','#ff7a4a','火','之后 4 秒每秒灼烧 3% 气血','b'],tu:['土雷·震魂','#c8a070','土','另震伤两成五威力的道心','h'],xin:['心魔劫','#c070ff','','不伤气血，直攻道心；道心破碎即失败','x']};
/* v0.169 出招顺序：d 招式的出手用时 = cd ÷ d；bs 基础战法、普通攻击的出手用时 = iv × bs；zyg 普通攻击、基础战法命中攒的战意倍数 */
const ORD={hb:.1/* 合并招位：每多占一位直接伤害加多少（规格 49，原 .03） */,d:5,bs:.5,zyg:1};
const LVCAP=[20,40,60,80,99];
/* 元素链、专精、破绽（规格 32B）。每环、每多一门加多少在 bal.js（各 10%，相生一环算两份），不看境界、不看排了几系几门；
   fin 收尾一击 = 最重一招 × 它；deepN/deepC 专精每次多叠几层、上限高几层；pozT 每门打中后算几秒；shMax 厚土诀护盾上限 */
const LIAN={fin:1.2,deepN:1,deepC:2,pozT:12,shMax:.3};
/* 规格 09B 宗门传承：六宗各一招（胜长老得，本宗真传宝库换）。cc 所属宗；数值参照同阶同类中位数 */
SPL.push(
{cc:'dd',det:1,id:'danhuo2',n:'丹火焚天',k:'fa',el:'火',cd:8,kw:{burn:2},src:'book',need:40,from:'丹鼎谷传功长老',d:'引爆目标身上全部灼烧，每层伤害 +40%'},
{cc:'yl',id:'yuling',n:'御灵合击',k:'fa',el:'土',cd:9,kw:{},src:'book',need:40,from:'御灵山传功长老',d:'出战灵兽随之各出手一次（伤害 ×1.50）'},
{cc:'wf',id:'fuhai',n:'符海潮生',k:'fa',el:'水',cd:8,kw:{freeze:.3},src:'book',need:55,from:'万符门传功长老',d:'储物袋里每有一种斗法符（攻击或护身），伤害 +10%，最多 +50%'},
{cc:'tj',id:'wanjian',n:'万剑朝宗',k:'wu',el:'',cd:7,kw:{},wq:1,src:'book',need:55,from:'天剑阁传功长老',d:'耗尽全部剑痕，每层伤害 +25%'},
{cc:'ql',id:'qingmu2',n:'青木回春诀',k:'fa',el:'木',cd:8,kw:{poison:3,steal:.1},src:'book',need:65,from:'青岚宗传功长老',d:'命中叠中毒，并按伤害的一成回复自身气血'},
{cc:'xh',id:'xuehedj',n:'血河倒卷',k:'wu',el:'',cd:8,kw:{steal:.3},src:'book',need:65,from:'血河宗传功长老',d:'扣自身一成气血，扣掉的气血化作同等额外伤害，并吸血'});
/* 辅助招（v0.171，规格 32B）：五系各一招，自己不打伤害，不算系，不接环也不断链（v0.199）。aux 做什么，v 筑基到化神各境界的数，n2 管后面几招。过炼法「通脉」关悟出自己灵根那几系，过「筑脉」关补齐其余（stg = 第几关） */
SPL.push(
{id:'aux_shui',n:'回灵诀',k:'fa',el:'水',aux:'mp',v:[.02,.05,.13,.12],dmg:0,cost:0,cd:3,kw:{},src:'stg',lv:25},
{id:'aux_jin',n:'锐金诀',k:'fa',el:'金',aux:'cd',v:[.09,.1,.14,.12],n2:3,dmg:0,cost:0,cd:4,kw:{},src:'stg',lv:25},
{id:'aux_mu',n:'回春诀',k:'fa',el:'木',aux:'hp',v:[.06,.07,.07,.08],dmg:0,cost:0,cd:4,kw:{},src:'stg',lv:25},
{id:'aux_tu',n:'厚土诀',k:'fa',el:'土',aux:'sh',v:[.08,.09,.1,.11],dmg:0,cost:0,cd:4,kw:{},src:'stg',lv:25},
{id:'aux_huo',n:'助燃诀',k:'fa',el:'火',aux:'dm',v:[.15,.17,.16,.17],n2:2,dmg:0,cost:0,cd:4,kw:{},src:'stg',lv:25});
const AUXG=[3,4];/* 炼法第三关「通脉」、第四关「筑脉」 */
const SPLM={};SPL.forEach(x=>{SPLM[x.id]=x});
/* ---- 基础战法：不进出招顺序，单独选一种，灵力或战意不够时打它；不耗灵力，自己不带状态。ty: wu 物理（吃兵器、炼体）/ fa 法术（吃炼法、法器）；jy 每次积累剑意；line 对应五行基础法术 ---- */
const BASIC=[
{id:'pugong',n:'普通攻击',ty:'wu',iv:2.4,jy:1,d:'稳定积累战意',src:'初始拥有'},
{id:'jifeng',n:'疾风剑式',ty:'wu',iv:1.6,jy:.6,wq:1,d:'出手快',src:'持剑出手累计 300 次'},
{id:'pojunj',n:'破军剑式',ty:'wu',iv:3.6,jy:2.5,wq:1,heavy:1,d:'一击沉重',src:'持剑出手累计 1000 次，且炼体 25 级'},
{id:'cangfeng',n:'藏锋剑式',ty:'wu',iv:3,jy:4,wq:1,d:'专精积累剑意',src:'拜入天剑阁，或斩出剑意斩 50 次'},
{id:'b_yujian',n:'御剑式',ty:'wu',iv:2,jy:1.5,wq:1,shen:1,zym:.6,d:'受神识加成（每级 +0.50%）',src:'神识 30 级'},
{id:'hanshan',n:'撼山拳',ty:'wu',iv:2,jy:0,fist:1,zym:1.2,d:'受炼体加成（每级 +0.50%）；空手时威力 +30%',src:'炼体 20 级'},
{id:'lingdan',n:'灵力弹',ty:'fa',iv:2.2,el:'',d:'受炼法加成',src:'炼法 15 级'},
{id:'huodan',n:'火弹术',ty:'fa',iv:2.5,el:'火',d:'火系，克金',src:'火球术修到三层（或已进化）',line:'huoqiu'},
{id:'bingzhen',n:'冰针术',ty:'fa',iv:2.3,el:'水',d:'水系，克火',src:'冰锥术修到三层（或已进化）',line:'bingzhui'},
{id:'b_leiji',n:'金芒术',ty:'fa',iv:3,el:'金',d:'金系，克木',src:'庚金剑气修到三层（或已进化），或学会连珠金针',line:'gengjin'},
{id:'qingmu',n:'青木刺',ty:'fa',iv:2.4,el:'木',d:'木系，克土',src:'藤缚术修到三层（或已进化）',line:'tengfu'},
{id:'yanqiang',n:'岩枪术',ty:'fa',iv:3.2,el:'土',d:'土系，克水',src:'落石术修到三层（或已进化）',line:'luoshi'}];
/* 进阶战法：基础战法练到九层圆满后领悟，原战法保留 */
const BSADV=[
['pugong',{id:'guiyuan',n:'归元式',ty:'wu',iv:2.4,jy:1.5,zym:1.5,d:'返璞归真，战意积累 ×1.50'}],
['jifeng',{id:'liuguang',n:'流光剑式',ty:'wu',iv:1.3,jy:.8,wq:1,d:'更快'}],
['pojunj',{id:'zhanyue',n:'斩岳剑式',ty:'wu',iv:4,jy:3.5,wq:1,heavy:1,d:'一击极重'}],
['cangfeng',{id:'guizang',n:'归藏剑式',ty:'wu',iv:3,jy:6,wq:1,d:'剑意积累极快'}],
['b_yujian',{id:'fenguang',n:'分光御剑',ty:'wu',iv:2,hits:3,jy:2,wq:1,shen:1,zym:.6,d:'一次飞出三剑，受神识加成'}],
['hanshan',{id:'bengyue',n:'崩岳拳',ty:'wu',iv:2.2,jy:0,fist:1,zym:1.3,d:'受炼体加成；空手时威力 +30%'}],
['lingdan',{id:'lingbaozhu',n:'灵爆珠',ty:'fa',iv:2.6,el:'',d:'凝灵成珠，威力更大'}],
['huodan',{id:'yanbao',n:'炎爆术',ty:'fa',iv:2.8,el:'火',d:'火系，威力更大'}],
['bingzhen',{id:'hanpozhen',n:'寒魄针',ty:'fa',iv:2,hits:2,el:'水',d:'水系，一次两针'}],
['b_leiji',{id:'jiuxiao',n:'万芒诀',ty:'fa',iv:3.2,el:'金',d:'金系，威力更大'}],
['qingmu',{id:'wanmuci',n:'万木刺',ty:'fa',iv:2.6,hits:2,el:'木',d:'木系，一次两刺'}],
['yanqiang',{id:'shanyue',n:'山岳枪',ty:'fa',iv:3.6,el:'土',d:'土系，威力更大'}]];
BSADV.forEach(([f,a])=>{const b=BASIC.find(x=>x.id===f);b.evo=a.id;a.adv=f;a.src=`${b.n}九层圆满后进阶`;BASIC.push(a)});
/* 战法熟练度：每出手一次 +1。三层出手快 5%，六层剑意战意 +25%，每层伤害 +3%，九层圆满进阶 */
const BSXP=[0,40,120,300,600,1000,1600,2400,3400,5000];
const BSM={};BASIC.forEach(b=>{BSM[b.id]=b;b.k=b.ty;b.el=b.el||''});
/* 根骨五门：武技（含武系基础战法）各属一门。普通攻击/归元式随兵器：持兵器算剑，空手算拳 */
const MENS=['拳','掌','腿','剑'];/* v0.113 身法移到功法 */
const MENOF={wanjian:'剑',xuehedj:'掌',bengquan:'拳',lieshan:'拳',pojun:'拳',jingang:'拳',lieshi:'拳',hanshan:'拳',bengyue:'拳',
kaishan:'掌',cuiyue:'掌',fantian:'掌',zhenshan:'掌',longzhua:'掌',
saotang:'腿',xuanfeng:'腿',tatian:'腿',chuanyun:'腿',lianhuan:'腿',
liuyun:'剑',jinghong:'剑',tianhe:'剑',tiangang:'剑',jifeng:'剑',pojunj:'剑',cangfeng:'剑',b_yujian:'剑',liuguang:'剑',zhanyue:'剑',guizang:'剑',fenguang:'剑',
youshen:'身法',lingbo:'身法',suodi:'身法',huying:'身法',pugong:'auto',guiyuan:'auto'};
SPL.forEach(x=>{if(x.k==='wu')x.men=MENOF[x.id]||''});BASIC.forEach(b=>{if(b.ty==='wu')b.men=MENOF[b.id]||''});/* 驭兽吼无门 */
const GU_ODDS=[.5,.35,.15];/* 只给老存档补根骨用：通一门 50%、两门 35%、三门 15%，哪几门随机 */
const GUB=.15;/* 同门加成 */
/* 05B 武修五门状态（挂在妖兽身上，每种最多 5 层，换妖兽清零）与连携、战意 */
const WUST={拳:{k:'zhen',n:'震伤',d:'每层：受武技伤害增加；满 5 层崩解'},掌:{k:'pojia',n:'破甲',d:'每层：受武技伤害增加'},腿:{k:'shiheng',n:'失衡',d:'每层：出手变慢；满 5 层倒地'},剑:{k:'jianhen',n:'剑痕',d:'每层：剑意斩更痛，斩出时消耗'}};/* 说明文字由 ui.js sigText 按 WUK 生成 */
const MENSEQ=['腿','拳','掌','剑'];/* 连携：腿→拳→掌→剑→腿 */
const WUK={shiheng:.03,jianhen:.2,down:1.2,downImm:5,tuiN:5,jieshi:.1,lx:.1,lxCost:.2,yqT:15,yqCd:20,yqMul:2,zyFull:.3,
 /* 九路招牌的数按境界写在 bal.js 的 BAL.wk，这里是不分境界的那些。灼烧倍率、引爆每层、冰封秒数（v0.185 冰封、倒地都从 4 秒减到 1.2 秒）、冰封后抗控秒数 frzImm、中毒倍率、木法每层毒加伤、土盾每次与上限、反震倍率、连击几率倍率与每下比例、掌碎甲 */
 frz:1.2,chill:.04,chillN:2,chill0:2,comboRamp:3,beng0:4,pojia0:2,burn0:1,ccBoss:1,frzImm:5,thaw:.1,poisCap:6,shK:.04,shMax:.2,comboR:.6,zhangPc:.6,deepJin:.25};/* v0.112 删去：连携、一气呵成、战意八成加速、法武互给与十条联动 */
const RTB=.15;/* 灵根同系加成（v0.86 起 +30% 降为 +15%） */
/* 装备强化基础战法 */
GEAR.qingfeng.bsb={jifeng:.2};GEAR.xuanjian.bsb={pojunj:.2};GEAR.hanshuang.bsb={bingzhen:.2};GEAR.zxweapon.bsb={b_leiji:.2};
SPL.filter(x=>x.src==='book').forEach(x=>ITEMS['mj_'+x.id]={n:`《${x.n}》玉简`,ic:'slip',c:'#c890ff',v:Math.round((x.price||x.need*100)/4),d:`${x.k==='wu'?'武技':'法术'}秘籍，在储物袋里参悟即可学会${x.n}（需${x.k==='wu'?'炼体':'炼法'} ${x.need} 级）`});
/* 熟练度层数：研读、战斗施放、功法随斩妖、修炼、技艺自动涨 */
const LAYERXP=[0,50,150,400,900,1800,3200,5200,8000,12000];
const MOVEXP=[0,10,30,70,140,250,400,600,850,1200];/* 招式熟练度：斩妖时每过 3 秒记 1 点，按招位分（core.js mvTime） */
const LAYERN=['未入门','一层','二层','三层','四层','五层','六层','七层','八层','九层·圆满'];
const COMBATK=['melee','spell','red','eva','hpp','soul','beast','steal','cdr','bossDmg','dmg','war','fu'];

/* ---- 灵田作物：生长秒数 ---- */
/* 规格 31 退场的旧物：不再产出，手里有的能用能卖；图鉴里没得过就不列、不计收集 */
for(const k of ['s_anshen','s_lingzhi','zixiadan','huanhun','yaoyu','fu_xw','yangling','langya','df_lingshou',/* 31B */'fu_bingpo','fu_sanmei','kq_qu','kq_jie',/* 31C */'zhenwen',/* v0.143 */'huiling','xuanling','lingquanlu','taiqingye','qiongjiang',/* v0.200 */'yanshou'])ITEMS[k].old=1;
const CROPS={s_jingxinlan:{out:'jingxinlan',lv:1,t:120,xp:12},s_linggu:{out:'linggu',lv:5,t:180,xp:18},s_ningl:{out:'ningl',lv:10,t:210,xp:24},s_qingye:{out:'qingye',lv:15,t:240,xp:30},s_chiyan:{out:'chiyan',lv:20,t:300,xp:42},s_youtan:{out:'youtan',lv:21,t:330,xp:48},s_yulumi:{out:'yulumi',lv:25,t:420,xp:64},s_xuanbing:{out:'xuanbing',lv:30,t:480,xp:78},s_ziyun:{out:'ziyun',lv:35,t:600,xp:98},s_xuelian:{out:'xuelian',lv:40,t:720,xp:120},
s_ningxiang:{out:'ningxiang',lv:41,t:780,xp:230},s_chidao:{out:'chidao',lv:45,t:840,xp:270},s_longxian:{out:'longxian',lv:50,t:960,xp:350},s_xueputi:{out:'xueputi',lv:55,t:1080,xp:430},s_qicai:{out:'qicai',lv:60,t:1200,xp:530},s_chenhunlan:{out:'chenhunlan',lv:61,t:1260,xp:1380},s_yusuimi:{out:'yusuimi',lv:65,t:1380,xp:1670},s_tianxin:{out:'tianxin',lv:70,t:1500,xp:2010},s_wannian:{out:'wannian',lv:75,t:1620,xp:2400},s_youming:{out:'youming',lv:80,t:1800,xp:2960},
s_wangyoulan:{out:'wangyoulan',lv:81,t:1920,xp:7610},s_xianlingdao:{out:'xianlingdao',lv:85,t:2040,xp:8940},s_daocao:{out:'daocao',lv:90,t:2160,xp:10480},s_xianling:{out:'xianling',lv:95,t:2340,xp:12550},s_hundunlian:{out:'hundunlian',lv:99,t:2520,xp:14960}};

/* ---- 炼体境界 ---- */
const BODY=[{n:'凡体',lv:1},{n:'淬皮',lv:10},{n:'锻骨',lv:25},{n:'易筋',lv:40},{n:'洗髓',lv:55},{n:'换血',lv:70},{n:'金身',lv:85}];

/* ---- 境界 ---- */
const REALMS=[{n:'炼气',cap:20},{n:'筑基',cap:40},{n:'金丹',cap:60},{n:'元婴',cap:80},{n:'化神',cap:99}];

/* ---- 妖兽 ---- */
const MON=[
/* uq：独有掉落 [材料, 几率, 数量]，载入时并进 drops；nt：不能收服 */
{id:'shanxiao',n:'山魈',sp:'ape',col:['#6b4a32','#d9a07a','#c0303a'],el:'土',hp:100,atk:9,bh:45,ba:8,def:0,acc:36,eva:1,spd:2.8,cls:1,xp:8,gold:[2,8],uq:['xiaomao',.3,1],drops:[['yd1',0.5,1]]},
{id:'boar',n:'铁背野猪',sp:'boar',col:['#5a4a42','#b89a80','#d8d0c0'],el:'金',hp:125,atk:12,ba:14,def:2,acc:40,eva:1,spd:2.8,cls:1,xp:10,gold:[2,10],uq:['shoujin',.21,1],drops:[['yd1',.59,1]],kw:{reflect:.08},nt:1},
{id:'fox',n:'赤焰狐',sp:'fox',col:['#e2582a','#ffb03a','#1a1a1a'],el:'火',hp:880,atk:72,bh:110,ba:13,def:5,acc:82,eva:5,spd:2.6,cls:1,xp:45,gold:[14,51],uq:['huhao',.5,1],drops:[['yd1',0.89,1]],kw:{burn:1}},
{id:'zhusnake',n:'竹影蛇',sp:'snake',col:['#5a9a3a','#dff0a8','#e2483a'],el:'木',hp:1120,atk:90,bh:1180,def:8,acc:100,eva:6,spd:2.4,cls:1,xp:64,gold:[20,73],uq:['shedan',.5,1],drops:[['yd1',0.95,1]],kw:{poison:1},nt:1},
{id:'wolf',n:'黑风妖狼',sp:'wolf',col:['#3a3a48','#8a8796','#ff3a3a'],el:'金',hp:1200,atk:101,bh:220,ba:20,def:12,acc:111,eva:8,spd:2.4,cls:1,xp:54,gold:[13,57],uq:['langchi',.5,1],drops:[['yd1',0.88,1]],kw:{combo:.2}},
{id:'shigui',n:'石甲龟',sp:'turtle',col:['#7a7458','#a8a080','#ffd23a'],el:'水',hp:1400,atk:128,bh:190,ba:14,def:18,acc:136,eva:6,spd:3,cls:1,xp:82,gold:[20,88],uq:['shiguike',.5,1],drops:[['yd1',0.95,1]],kw:{reflect:.1}},
{id:'leopard',n:'赤瞳豹',sp:'leopard',col:['#c8783a','#f0c890','#ff3a3a'],el:'火',hp:1270,atk:125,ba:129,bh:1310,def:14,acc:139,eva:12,spd:2.2,cls:1,xp:65,gold:[12,59],uq:['baojin',.5,1],drops:[['yd1',0.92,1]],kw:{combo:.15},nt:1},
{id:'yaoqin',n:'青翼妖禽',sp:'bird',col:['#3a9a7a','#1f6a5a','#ffe07a'],el:'木',hp:1470,atk:146,bh:200,ba:19,def:16,acc:160,eva:15,spd:2.2,cls:1,xp:91,gold:[17,84],uq:['lingyu',.5,1],drops:[['yd1',0.95,1]],kw:{poison:1},fly:1},
{id:'huwang',n:'九尾狐王',sp:'fox',col:['#f4f4f4','#ffd23a','#e2483a'],boss:1,el:'火',hp:3450,bh:2730,atk:155,def:18,acc:165,eva:14,spd:2.2,cls:3,xp:519,gold:[156,259],drops:[['mu_jp',.05,1],['yd1',1,3]],kw:{burn:2}},
{id:'snake',n:'碧鳞蟒',sp:'snake',col:['#3f8a4a','#bfe8a0','#ffd23a'],el:'木',hp:950,atk:25,bh:420,ba:26,def:24,spd:2.4,cls:1,xp:54,gold:[18,41],uq:['mangpi',.18,1],drops:[['yd2',.29,1]],kw:{poison:1}},
{id:'shanzhu',n:'灰鬃山猪',sp:'boar',col:['#6a6a6e','#c8b8a8','#f2ead8'],el:'土',hp:960,atk:112,def:28,spd:2.6,cls:1,xp:98,gold:[36,81],uq:['yaorou',.18,1],drops:[['yd2',.51,1]],kw:{stun:.1},nt:1},
{id:'skel',n:'白骨魔',sp:'skull',col:['#ece6d8','#ccc','#7ff0d0'],el:'金',hp:7190,atk:352,bh:320,ba:22,def:28,spd:2.2,cls:1,xp:393,gold:[165,370],uq:['yingu',.5,1],drops:[['yd2',0.74,1]],kw:{reflect:.1}},
{id:'youhun',n:'游魂',sp:'wisp',col:['#8a9ab8','#d8e4f4','#7ff0d0'],el:'土',hp:8990,atk:440,def:30,spd:2.4,cls:1,xp:638,gold:[266,599],uq:['youlin',.5,1],drops:[['yd2',0.95,1]],kw:{stun:.1},nt:1},
{id:'jiao',n:'黑水蛟',sp:'jiao',col:['#1f4a5a','#d8e4ea','#ffe07a'],el:'水',hp:9170,atk:572,bh:600,ba:30,def:38,spd:2.6,cls:1,xp:651,gold:[276,606],uq:['nilin',.5,1],drops:[['yd2',0.92,1]],kw:{freeze:.2}},
{id:'chan',n:'寒潭蟾',sp:'toad',col:['#3a7a9a','#bfe8f0','#ffd23a'],el:'水',hp:9970,atk:715,bh:560,ba:27,def:44,spd:2.6,cls:1,xp:904,gold:[382,839],uq:['chanzhu',.5,1],drops:[['yd2',0.95,1]],kw:{freeze:.15}},
{id:'leibao',n:'雷纹豹',sp:'leopard',col:['#5a5a8a','#c0c0e8','#ffe07a'],el:'金',hp:14300,atk:606,def:40,spd:2.1,cls:1,xp:865,gold:[366,809],uq:['leiwengu',.5,1],drops:[['yd2',0.82,1]],kw:{thunder:1},nt:1},
{id:'hunya',n:'噬魂鸦',sp:'raven',col:['#2a2438','#4a3a6a','#c890ff'],el:'火',hp:17900,atk:751,bh:520,ba:29,def:42,spd:2.2,cls:1,xp:1520,gold:[644,1410],uq:['hunyu',.5,1],drops:[['yd2',0.95,1]],kw:{burn:1},fly:1},
{id:'gujiang',n:'白骨魔将',sp:'skull',col:['#d8c8a8','#aaa','#ff4a4a'],boss:1,el:'金',hp:23400,bh:18600,atk:830,def:52,spd:2,cls:3,xp:3250,gold:[1390,2320],drops:[['jin_jp',.15,1],['xilingguo',.03,1],['yd2',1,3],['lingjing',1,1]],kw:{reflect:.15}},
{id:'huoling',n:'火灵',sp:'wisp',col:['#ff7a3a','#ffd23a','#fff'],el:'火',hp:9300,atk:46,bh:1100,ba:55,def:60,spd:2.2,cls:1,xp:236,gold:[84,173],uq:['huojing',.26,1],drops:[['yd3',.43,1]],kw:{burn:1}},
{id:'chijiayi',n:'赤甲蚁',sp:'ant',col:['#c0402a','#7a1f1a','#ffd23a'],el:'水',hp:9400,atk:220,def:64,spd:2.4,cls:1,xp:475,gold:[176,358],uq:['yimi',.26,1],drops:[['yd3',.75,1]],kw:{poison:1},nt:1},
{id:'shixie',n:'石蜥',sp:'lizard',col:['#8a7a5a','#5c5040','#ffd23a'],el:'土',hp:44600,atk:680,bh:1500,ba:60,def:80,spd:2.5,cls:1,xp:1350,gold:[507,1010],uq:['xigu',.5,1],drops:[['yd3',0.82,1]],kw:{reflect:.15}},
{id:'huoweixie',n:'火尾蝎',sp:'scorpion',col:['#5a6a2a','#a8c04a','#ff7a2a'],el:'木',hp:55800,atk:850,bh:1400,ba:62,def:72,spd:2.3,cls:1,xp:1760,gold:[664,1320],uq:['xieweizhen',.5,1],drops:[['yd3',0.95,1]],kw:{poison:1}},
{id:'leiying',n:'雷鹰',sp:'bird',col:['#5a6af0','#2a3a8a','#ffe07a'],el:'金',hp:56900,atk:763,bh:1300,ba:70,def:70,spd:2,cls:1,xp:2130,gold:[802,1600],uq:['leiling',.5,1],drops:[['yd3',0.78,1]],kw:{thunder:1},fly:1},
{id:'rongyankui',n:'熔岩傀',sp:'golem',col:['#4a3a36','#6a544a','#ff7a2a'],el:'土',hp:61000,atk:1040,def:90,spd:2.8,cls:1,xp:3420,gold:[1290,2580],uq:['rongyanhe',.5,1],drops:[['yd3',0.95,1]],kw:{reflect:.12},nt:1},
{id:'yanmo',n:'炎魔',sp:'demon',col:['#7a1f1a','#c0402a','#ffd23a'],el:'火',hp:86400,atk:1060,def:76,spd:2.1,cls:1,xp:2970,gold:[1110,2240],uq:['yanmojiao',.5,1],drops:[['yd3',0.89,1]],kw:{burn:1},nt:1},
{id:'chiyanque',n:'赤焰雀',sp:'sparrow',col:['#e2482a','#ffb03a','#2a1410'],el:'火',hp:108000,atk:1190,bh:1200,ba:68,def:74,spd:1.9,cls:1,xp:3740,gold:[1400,2810],uq:['queling',.5,1],drops:[['yd3',0.95,1]],kw:{burn:1},fly:1},
{id:'yanlong',n:'炎龙',sp:'dragon',col:['#b0304a','#8a2238','#ffe07a'],boss:1,el:'火',hp:215000,bh:167000,atk:1290,def:110,spd:2.2,cls:3,xp:12600,gold:[6020,10000],drops:[['huo_jp',.15,1],['yansui',.04,1],['xilingguo',.05,1],['yd3',1,3],['lingjing',1,2]],kw:{burn:2}},
{id:'bingpo',n:'冰魄',sp:'wisp',col:['#bfe8ff','#ffffff','#3a6af0'],el:'水',hp:34000,atk:80,bh:3500,ba:120,def:140,spd:2.2,cls:1,xp:596,gold:[124,247],uq:['bingjing',.22,1],drops:[['yd4',.36,1]],kw:{freeze:.25}},
{id:'xueao',n:'雪獒',sp:'mastiff',col:['#eef4fa','#b8c8dc','#5ac8ff'],el:'金',hp:34500,atk:305,bh:4200,ba:132,def:150,spd:2.2,cls:1,xp:1280,gold:[279,558],uq:['xueaosui',.28,1],drops:[['yd4',.79,1]],kw:{combo:.2}},
{id:'haishou',n:'渊海玄龟',sp:'turtle',col:['#2a5a6a','#4a8a7a','#ffd23a'],el:'水',hp:132000,atk:1320,bh:5000,ba:140,def:180,spd:2.8,cls:1,xp:3750,gold:[816,1640],uq:['guike',.5,1],drops:[['yd4',0.95,1]],kw:{reflect:.2}},
{id:'yinhun',n:'阴魂',sp:'wisp',col:['#4a3a6a','#8a7aaa','#7ff0d0'],el:'土',hp:179000,atk:1650,bh:3000,ba:130,def:130,spd:2,cls:1,xp:4220,gold:[919,1840],uq:['yinhunsi',.5,1],drops:[['yd4',0.95,1]],kw:{stun:.15}},
{id:'hanyuanjiao',n:'寒渊蛟',sp:'jiao',col:['#3a5a9a','#e0ecff','#a8f0ff'],el:'水',hp:225000,atk:1710,def:160,spd:2.4,cls:1,xp:7000,gold:[1530,3080],uq:['jiaojin',.5,1],drops:[['yd4',0.95,1]],kw:{freeze:.15},nt:1},
{id:'bingjingdie',n:'冰晶蝶',sp:'moth',col:['#8fd4ff','#e0f6ff','#5a5af0'],el:'木',hp:312000,atk:2140,bh:3200,ba:126,def:140,spd:2,cls:1,xp:8450,gold:[1850,3710],uq:['diefen',.5,1],drops:[['yd4',0.95,1]],kw:{poison:1},fly:1},
{id:'bingjia',n:'冰甲巨人',sp:'golem',col:['#8ab4d0','#d8f0ff','#5af0ff'],el:'金',hp:318000,atk:2180,def:200,spd:2.8,cls:1,xp:8020,gold:[1740,3510],uq:['hansui',.5,1],drops:[['yd4',0.92,1]],kw:{reflect:.15},nt:1},
{id:'youquanling',n:'幽泉灵',sp:'spring',col:['#5a4ac0','#a08aff','#ff9ae0'],el:'火',hp:340000,atk:2300,def:150,spd:2.2,cls:1,xp:10300,gold:[2240,4480],uq:['youquanzhu',.5,1],drops:[['yd4',0.95,1]],kw:{burn:1},nt:1},
{id:'xuanwu',n:'玄武真灵',sp:'turtle',col:['#1f3a4a','#2f8f7a','#7ff0d0'],boss:1,el:'水',hp:451000,bh:217000,atk:2500,def:240,spd:2.4,cls:3,xp:17500,gold:[8770,13200],drops:[['shui_jp',.15,1],['bingsui',.05,1],['tu_jp',.1,1],['yd4',1,3],['lingjing',1,4]],kw:{freeze:.3},mech:'shield'},
{id:'tianmo',n:'天魔',sp:'demon',col:['#4a1a3a','#8a2a5a','#ff3a3a'],el:'金',hp:118000,atk:150,bh:9000,ba:260,def:300,spd:2,cls:1,xp:1950,gold:[315,550],uq:['mopi',.3,1],drops:[['yd5',.5,1]],kw:{steal:.1}},
{id:'shixingchong',n:'噬星虫',sp:'starworm',col:['#4a5a9a','#a8c0ff','#ffe07a'],el:'木',hp:119000,atk:670,bh:8600,ba:290,def:290,spd:2.3,cls:1,xp:4050,gold:[759,1330],uq:['xingmi',.3,1],drops:[['yd5',0.85,1]],kw:{poison:1}},
{id:'xingshou',n:'星兽',sp:'star',col:['#ffd76a','#fff','#3a3a8a'],el:'土',hp:400000,atk:2160,bh:12000,ba:280,def:340,spd:2.4,cls:1,xp:11000,gold:[2350,4080],uq:['xinggu',.5,1],drops:[['yd5',0.8,1]],kw:{reflect:.12}},
{id:'yingmo',n:'影魔',sp:'shade',col:['#1c2434','#4a5a7a','#ff5a5a'],el:'水',hp:500000,atk:2700,def:280,spd:2,cls:1,xp:14200,gold:[3020,5240],uq:['yingsi',.5,1],drops:[['yd5',0.95,1]],kw:{stun:.12},nt:1},
{id:'jinwu',n:'金乌',sp:'crow',col:['#1a1a1a','#3a2a1a','#ffd23a'],el:'火',hp:510000,atk:2750,bh:10000,ba:320,def:280,spd:2,cls:1,xp:13800,gold:[2940,5140],uq:['wuyu',.5,1],drops:[['yd5',0.81,1]],kw:{burn:2},fly:1},
{id:'xukongyao',n:'虚空鳐',sp:'ray',col:['#1a3a5a','#5ad0e0','#e0a0ff'],el:'水',hp:605000,atk:3400,bh:9400,ba:310,def:300,spd:2.1,cls:1,xp:20200,gold:[4280,7500],uq:['xukonglin',.5,1],drops:[['yd5',0.95,1]],kw:{freeze:.15},fly:1},
{id:'mojiang',n:'魔将',sp:'warlord',col:['#3a3a4a','#8a2a3a','#ffb03a'],el:'金',hp:617000,atk:3470,def:380,spd:2.4,cls:1,xp:14400,gold:[3040,5340],uq:['mojiangjiao',.5,1],drops:[['yd5',0.95,1]],kw:{combo:.2},nt:1},
{id:'mengyan',n:'魇魔',sp:'nightmare',col:['#3a1a5a','#a06ae0','#ffd0ff'],el:'木',hp:666000,atk:3800,def:290,spd:2.2,cls:1,xp:19900,gold:[4200,7400],uq:['yanjing',.5,1],drops:[['yd5',0.95,1]],kw:{stun:.15},nt:1},
{id:'tianmozun',n:'天魔尊',sp:'demon',col:['#2a0a2a','#8a1a1a','#ffd23a'],boss:1,el:'金',hp:2580000,bh:1070000,atk:4100,def:420,spd:2,cls:3,xp:45800,gold:[34400,57300],drops:[['leisui',.08,1],['ansui',.06,1],['xilingguo',.1,1],['yd5',1,5],['lingjing',1,8]],kw:{steal:.15}},
{id:'xuehe',n:'血河老祖',sp:'demon',col:['#6a0a0a','#b3261e','#ffd23a'],boss:1,el:'水',hp:9900,atk:90,def:100,spd:2.2,xp:3000,gold:[2000,3000],drops:[['yd3',1,4],['leijie',.5,1]],kw:{steal:.15}},
{id:'sect_rival',n:'宗门大比·首席',sp:'rival',col:['#2f6a8a','#fff','#bfe8ff'],boss:1,el:'金',hp:37500,atk:240,def:280,spd:2.2,xp:5000,gold:[0,0],drops:[]},
{id:'zongzhu',n:'老宗主',sp:'rival',col:['#e8f1f4','#fff','#f2b632'],boss:1,el:'土',hp:67500,atk:320,def:360,spd:2.2,xp:10000,gold:[0,0],drops:[]}];
/* v0.151 同境界都有战损：每下打出攻击的几成（b 秘境、妖王、宗门等对手）；防御减伤的基准（防御等于它时减一半） */
/* v0.156 HITR.h 野外妖兽和首领：平时打出攻击的两成半到六成，HITR.hp 的几率是重击打满；攻击数就是它的最大一击 */
const HITR={b:[.39,.65],h:[.25,.6],hp:.4},DEFK=[40,88,160,300,520];
/* 秘境里的妖兽：气血、攻击、经验、灵石（野外调数值时不动这里） */
const DGM={huwang:[570,15,200,[60,100]],gujiang:[6400,37,700,[300,500]],yanlong:[88400,66,2500,[1200,2000]],xuanwu:[280000,382,8000,[4000,6000]],tianmozun:[1650000,308,20000,[15000,25000]],bingpo:[26000,106,675,[119,238]],fox:[158,7,10,[3,9]],haishou:[23600,121,778,[138,275]],huoling:[6020,38,211,[49,101]],jiao:[1450,40,113,[26,56]],jinwu:[96400,250,2600,[400,700]],leiying:[9660,67,358,[85,170]],shanxiao:[119,5,7,[3,6]],shixie:[5990,32,259,[62,122]],skel:[1390,23,98,[22,49]],snake:[1100,25,76,[17,38]],tianmo:[62400,175,1700,[261,457]],wolf:[198,11,12,[3,12]],xingshou:[77200,200,2080,[320,560]],yinhun:[60700,226,2520,[445,890]]};
/* 奇缘里的专属对手：不在地图上，不进见闻录与研究 */
MON.push({id:'qy_guard',n:'守府傀儡',sp:'rival',col:['#8a7a5a','#d9c89a','#7ff0d0'],boss:1,qy:1,el:'金',hp:1800,atk:58,def:70,spd:2.4,xp:900,gold:[300,500],drops:[],kw:{reflect:.1}},
{id:'qy_xinmo',n:'前世心魔',sp:'demon',col:['#2a1a3a','#c890ff','#ff4a8a'],boss:1,qy:1,el:'火',hp:9900,atk:115,def:110,spd:2.2,xp:4000,gold:[1500,2500],drops:[],kw:{burn:1,stun:.1}},
{id:'qy_dongyao',n:'守洞妖物',sp:'turtle',col:['#3a4a3a','#6f8a5a','#d9e07a'],boss:1,qy:1,el:'土',hp:27400,atk:110,def:88,spd:2.2,xp:2000,gold:[800,1400],drops:[],kw:{reflect:.1}});
MON.forEach(m=>{if(m.uq)m.drops.splice(1,0,m.uq)});
const MONM={};MON.forEach(m=>MONM[m.id]=m);
for(const id in YB){const m=MONM[YB[id].from];if(m)m.gd=[id,YB[id].p]}
/* zs：一张地图分四处，每处两只；打赢上一处的第二只才开下一处，首领守在最后一处（规格 31）。
   八只从前到后一只比一只强：同处第一只的最大一击、气血是第二只的八成到九成半，且不低于上一处的第二只（v0.161.0；筑基起每张图第一处例外，按刚破境、穿上一阶装备的人定：第一只不吃丹能一直打，第二只每只掉血不过半） */
const MAPS=[
{n:'青岚山',d:'炼气修士的历练之地',req:0,mons:['shanxiao','boar','fox','zhusnake','wolf','shigui','leopard','yaoqin'],boss:'huwang',zs:[{n:'青岚山脚',mons:['shanxiao','boar']},{n:'翠竹林',mons:['fox','zhusnake']},{n:'黑风岭',mons:['wolf','shigui']},{n:'狐王谷',mons:['leopard','yaoqin']}]},
{n:'落霞谷',d:'筑基修士方可深入',req:1,mons:['snake','shanzhu','skel','youhun','jiao','chan','leibao','hunya'],boss:'gujiang',zs:[{n:'落霞谷口',mons:['snake','shanzhu']},{n:'乱葬岗',mons:['skel','youhun']},{n:'黑水潭',mons:['jiao','chan']},{n:'魔将陵',mons:['leibao','hunya']}]},
{n:'焚天原',d:'地火喷涌，金丹修士的试炼场',req:2,mons:['huoling','chijiayi','shixie','huoweixie','leiying','rongyankui','yanmo','chiyanque'],boss:'yanlong',zs:[{n:'焦土原',mons:['huoling','chijiayi']},{n:'乱石滩',mons:['shixie','huoweixie']},{n:'雷鸣崖',mons:['leiying','rongyankui']},{n:'炎龙巢',mons:['yanmo','chiyanque']}]},
{n:'寒渊',d:'元婴之下，入渊即冻',req:3,mons:['bingpo','xueao','haishou','yinhun','hanyuanjiao','bingjingdie','bingjia','youquanling'],boss:'xuanwu',zs:[{n:'冰原',mons:['bingpo','xueao']},{n:'幽魂渡',mons:['haishou','yinhun']},{n:'深渊',mons:['hanyuanjiao','bingjingdie']},{n:'玄武殿',mons:['bingjia','youquanling']}]},
{n:'天外魔域',d:'化神修士方能立足',req:4,mons:['tianmo','shixingchong','xingshou','yingmo','jinwu','xukongyao','mojiang','mengyan'],boss:'tianmozun',zs:[{n:'魔域边荒',mons:['tianmo','shixingchong']},{n:'星陨海',mons:['xingshou','yingmo']},{n:'金乌巢',mons:['jinwu','xukongyao']},{n:'魔尊殿',mons:['mojiang','mengyan']}]}];
/* 基础妖材（v0.138.0）：兽类按阶掉妖皮、妖血、妖骨，灵体、骷髅、傀、魔掉妖魂（YCHUN），不绑在某一只身上；每种妖兽的独有掉落仍是 uq。
   普通妖兽几率五成（每张图第一处好打，三成），首领必得各 3，妖王必得各 10（core.js ywWin）。YCAI[境界] 依次是皮、血、骨、魂；炼气没有掉妖魂的 */
const YCAI=[['yaopi','yaoxue','yaogu',null],['yaopi2','yaoxue2','yaogu2','yaohun'],['yaopi3','yaoxue3','yaogu3','yaohun3'],['yaopi4','yaoxue4','yaogu4','yaohun4'],['yaopi5','yaoxue5','yaogu5','yaohun5']];
const YCHUN=new Set(['skel','youhun','gujiang','huoling','rongyankui','yanmo','bingpo','yinhun','bingjia','youquanling','tianmo','yingmo','mojiang','mengyan','tianmozun','yw_hun']);
const ycOf=(id,s)=>YCHUN.has(id)?[YCAI[s][3]]:YCAI[s].slice(0,3);
MAPS.forEach((mp,s)=>[...mp.mons,mp.boss].forEach(id=>{const b=id===mp.boss;MONM[id].drops.push(...ycOf(id,s).map(i=>[i,b?1:mp.zs[0].mons.includes(id)?.3:.5,b?3:1]))}));
/* 妖丹：每张图第二处起七成几率、一次两颗，每只合 1.4 颗。这些地方一只约 10 秒，合 7 秒一颗，和拉平以前一样快（v0.161.0） */
MAPS.forEach(mp=>mp.zs.forEach((z,i)=>{if(i)z.mons.forEach(id=>{const d=MONM[id].drops.find(x=>/^yd\d$/.test(x[0]));d[1]=.7;d[2]=2})}));
/* 备料耗时的折算：一只算几秒（tests/reach.test.js、pace.test.js）：第一处 6 秒，第二处起 10 秒 */
const KTIME={};MAPS.forEach(mp=>mp.zs.forEach((z,i)=>z.mons.forEach(id=>KTIME[id]=i?10:6)));

/* ---- 秘境 ---- */
const AFX={huomai:{n:'火脉之地',d:'火系 +30%，水系 -20%'},luan:{n:'灵气紊乱',d:'法术出手用时 +50%'},hantan:{n:'寒潭',d:'冰封几率 +10%'},leiyu:{n:'雷域',d:'雷击伤害 ×1.50'}};
const DGS=[
{id:'luoxia',n:'落霞秘境',req:0,list:['shanxiao','fox','fox','wolf','huwang'],afx:['huomai'],first:{gf:'yufeng'},gold:[900,1200],loot:[['wudao',.3,1],['xisui',.03,1],['fu_ling',.3,1],['s_qingye',.1,2]],hidden:{shen:15,loot:[['lingjing',1,2],['xuehe_clue',.3,1]]},beast:'fox'},
{id:'wangu',n:'万骨冢',req:1,list:['skel','skel','snake','gujiang'],afx:[],first:{gf:'baigu'},gold:[13800,16700],loot:[['yd2',.6,25],['yaohun',.6,25],['lingjing',.4,12],['xisui',.08,1]],hidden:{shen:30,loot:[['lingmai',.3,1],['xuehe_clue',.5,1]]},beast:'gujiang'},
{id:'fentian',n:'焚天秘境',req:2,seal:1,list:['huoling','shixie','leiying','yanlong'],afx:['huomai','luan'],first:{gf:'sanmei'},gold:[82000,91000],loot:[['yd3',.6,25],['lingjing',.6,25],['lingmai',.15,1],['wudao',.5,1]],hidden:{shen:45,loot:[['leijie',.4,1],['lingmai',.3,1]]},beast:'yanlong'},
{id:'hanyuan',n:'寒渊秘境',req:3,seal:1,list:['bingpo','yinhun','haishou','xuanwu'],afx:['hantan','luan'],first:{gf:'xuanming'},gold:[175000,202000],loot:[['yd4',.6,25],['lingjing',.8,35],['lingmai',.2,1]],hidden:{shen:60,loot:[['leijie',.6,1]]},beast:'xuanwu'},
{id:'tianwai',n:'天外魔域',req:4,seal:1,list:['tianmo','xingshou','jinwu','tianmozun'],afx:['leiyu'],first:{gf:'taishang'},gold:[320000,480000],loot:[['yd4',1,50],['lingjing',1,60]],hidden:{shen:80,loot:[['leijie',1,2]]},beast:'jinwu'},
{id:'zudi',n:'青岚祖地',req:2,sect:2,list:['skel','huoling','shixie','yanlong'],afx:['leiyu'],first:{gf:'qinglan'},gold:[19000,29000],loot:[['yd3',.5,25],['wudao',.6,1],['lingjing',.5,25],['fengsui',.04,1]],d:'宗门秘境，真传弟子以上可入'},
{id:'yaowang',n:'药王遗府',req:2,theme:1,key:'k_yaowang',list:['snake','snake','huoling','shixie'],afx:['huomai'],first:{},gold:[20000,31000],loot:[['tianxin',.6,25],['xueputi',.6,35],['wannian',.3,12],['df_mingxin',.04,1],['df_wufa',.04,1]],hidden:{shen:50,loot:[['xianling',.5,1]]},d:'主题秘境：灵药与失传丹方。持药王令可入'},
{id:'qizong',n:'太古器宗遗址',req:2,theme:1,key:'k_qizong',list:['skel','shixie','shixie','gujiang'],afx:[],first:{},gold:[17000,25000],loot:[['gengding',.8,25],['lingjing',.8,35],['hunding',.12,1],['cb_duanshui',.08,1],['cb_baigu',.08,1]],hidden:{shen:50,loot:[['hunding',.5,1]]},d:'主题秘境：上古器谱与法宝残片。持器宗残图可入'},
{id:'leize',n:'雷泽',req:3,theme:1,key:'k_leize',seal:1,list:['leiying','leiying','bingpo','leiying'],afx:['leiyu','luan'],first:{},gold:[63000,95000],loot:[['leiwenshi',1,4],['leijie',.5,1],['fu_jiutian',.4,2],['qh_jin',.1,1]],hidden:{shen:65,loot:[['leijie',.8,2]]},d:'主题秘境：雷法材料，雷灵根修士的福地。持雷泽令可入'},
{id:'longzu',n:'龙族遗迹',req:3,theme:1,key:'k_longzu',seal:1,list:['jiao','haishou','haishou','xuanwu'],afx:['hantan'],first:{},gold:[59000,89000],loot:[['nilin',.6,1],['longxian',.8,25],['longxuedan',.3,1],['wuxue',.12,1]],hidden:{shen:70,loot:[['wuxue',.5,1]]},d:'主题秘境：龙血与炼体材料。持龙族遗骨可入'},
{id:'xuehe',n:'血河秘境',req:2,clue:1,list:['yinhun','tianmo','xuehe'],afx:[],first:{},gold:[24000,35000],loot:[['yaoxue',1,60],['leijie',.4,1]],d:'隐藏秘境，残碑所指之处'}];

/* ---- 功法 ---- slot: main/aux/move（槽位只作分类，不再装备）；p 永久加成（学会即生效，九层翻倍） */
const GF=[
{id:'changchun',n:'长春功',slot:'main',src:'vault',cost:50,req:0,p:{xp_cult:.025},d:'修炼经验'},
{id:'hunyuan',n:'混元金身诀',slot:'main',src:'vault',cost:200,req:0,p:{xp_ti:.03},d:'炼体近战'},
{id:'jingang',n:'金刚诀',slot:'aux',src:'vault',cost:150,req:1,p:{red:.009},d:'减伤'},
{id:'shenxing',n:'神行百变',slot:'move',src:'vault',cost:300,req:2,p:{dodge:.005},d:'闪避'},
{id:'wuxing',n:'五行法典',slot:'main',src:'vault',cost:450,req:2,p:{spell:.015},d:'法术伤害'},
{id:'duer',n:'渡厄真经',slot:'aux',src:'vault',cost:600,req:3,p:{bt:.025},d:'突破与渡劫'},
{id:'jianjue',n:'青锋剑诀',slot:'aux',src:'master',m:'jian',p:{melee:.005},d:'剑峰独门'},
{id:'danxin',n:'丹心诀',slot:'aux',src:'master',m:'dan',p:{xp_alch:.01},d:'丹峰独门'},
{id:'jiugong',n:'九宫阵诀',slot:'aux',src:'master',m:'zhen',p:{xp_zhen:.015,xp_fu:.01},d:'阵峰独门'},
{id:'yufeng',n:'御风步',slot:'move',src:'dungeon',dg:'luoxia',p:{dodge:.005},d:'闪避'},
{id:'baigu',n:'白骨观',slot:'aux',src:'dungeon',dg:'wangu',p:{xp_shen:.015,acc:5},d:'万骨冢首破'},
{id:'sanmei',n:'三昧火诀',slot:'main',src:'dungeon',dg:'fentian',p:{'el_火':.005},d:'焚天秘境首破'},
{id:'xuanming',n:'玄冥真经',slot:'main',src:'dungeon',dg:'hanyuan',p:{'el_水':.005},d:'寒渊秘境首破'},
{id:'taishang',n:'太上忘情',slot:'main',src:'dungeon',dg:'tianwai',p:{xp_all:.01875},d:'天外魔域首破'},
{id:'qinglan',n:'青岚心经',slot:'aux',src:'dungeon',dg:'zudi',p:{xp_all:.01125},d:'青岚祖地首破'},
{id:'caomu',n:'草木长生诀',slot:'aux',src:'insight',isk:'herb',need:800,p:{spd_herb:.025,low_herb:.025},d:'寻药感悟'},
{id:'danhuo',n:'丹火炼心诀',slot:'aux',src:'insight',isk:'alch',need:600,p:{xp_alch:.01},d:'炼丹感悟'},
{id:'tiangong',n:'天工开物',slot:'aux',src:'insight',isk:'forge',need:600,p:{cuts_forge:.05},d:'炼器感悟'},
{id:'xingdou',n:'周天星斗图',slot:'aux',src:'insight',isk:'zhen',need:400,p:{cuts_zhen:.05},d:'布阵感悟'},
{id:'wanshou',n:'万兽通灵篇',slot:'aux',src:'insight',isk:'yushou',need:500,p:{cuts_yushou:.05},d:'御兽感悟'},
{id:'jinggang2',n:'铁骨铮铮',slot:'main',src:'insight',isk:'ti',need:1000,p:{hpp:.015,acc_wu:5},d:'炼体感悟'}];
GF.push({id:'dingxin',n:'鼎心诀',slot:'aux',src:'master',m:'dd_dan',p:{xp_alch:.01},d:'丹鼎谷独门'},
{id:'tianjian',n:'天剑诀',slot:'aux',src:'master',m:'tj_jian',p:{melee:.0075},d:'天剑阁独门'},
{id:'wanfu',n:'万符真解',slot:'aux',src:'master',m:'wf_fu',p:{xp_fu:.01},d:'万符门独门'},
{id:'yuling',n:'御灵诀',slot:'aux',src:'master',m:'yl_shou',p:{xp_yushou:.01},d:'御灵山独门'});

/* v0.61 普通功法扩充：小幅属性为主 */
GF.push(
{id:'liuyun',n:'流云步',slot:'move',src:'vault',cost:120,req:1,p:{dodge:.005},d:'闪避'},
{id:'lingxi',n:'灵犀诀',slot:'aux',src:'vault',cost:250,req:1,p:{mpSave:.015},d:'省灵力'},
{id:'gengjinjd',n:'庚金剑典',slot:'main',src:'boss',boss:'gujiang',nth:1,p:{'el_金':.005},d:'白骨魔将首斩获'},
{id:'yimu',n:'乙木长青经',slot:'main',src:'boss',boss:'huwang',nth:1,p:{'el_木':.005},d:'九尾狐王首斩获'},
{id:'houtu',n:'厚土载物诀',slot:'main',src:'boss',boss:'xuanwu',nth:1,p:{'el_土':.005},d:'玄武真灵首斩获'},
{id:'suodi',n:'缩地成寸',slot:'move',src:'boss',boss:'yanlong',nth:1,p:{dodge:.025},d:'身法 · 闪避'},
{id:'sf_youshen',n:'游身步',slot:'move',src:'start',p:{dodge:.015},d:'身法 · 闪避'},
{id:'sf_lingbo',n:'凌波步',slot:'move',src:'gfevo',from:'sf_youshen',p:{dodge:.02},d:'身法 · 闪避'},
{id:'sf_huying',n:'狐影步',slot:'move',src:'book',mv:'huying',p:{dodge:.02},d:'身法 · 闪避'},
{id:'poxie',n:'破邪诀',slot:'aux',src:'boss',boss:'tianmozun',nth:1,p:{bossDrop:.015,bossGold:.015},d:'天魔尊首斩获'},
{id:'zhanyao',n:'斩妖诀',slot:'aux',src:'boss',boss:'huwang',nth:10,p:{mobDrop:.015,mobGold:.015},d:'九尾狐王第十次斩获'},
{id:'baozhan',n:'暴斩诀',slot:'aux',src:'boss',boss:'yanlong',nth:10,p:{critDmg:.018},d:'炎龙第十次斩获'},
{id:'baiguli',n:'白骨裂甲诀',slot:'main',src:'boss',boss:'gujiang',nth:10,p:{melee:.0075},d:'白骨魔将第十次斩获'},
{id:'xuanyue',n:'玄岳镇海经',slot:'aux',src:'boss',boss:'xuanwu',nth:10,p:{hpp:.015},d:'玄武真灵第十次斩获'},
{id:'tianmobu',n:'天魔不灭体',slot:'aux',src:'boss',boss:'tianmozun',nth:10,p:{red:.009},d:'天魔尊第十次斩获'},
{id:'leiyin',n:'雷音真诀',slot:'aux',src:'qy',qy:'yihai',p:{'el_金':.005},d:'金系伤害'},
{id:'jinghong',n:'惊鸿步',slot:'move',src:'vault',cost:400,req:3,p:{dodge:.005},d:'闪避'},
{id:'famu',n:'伐木口诀',slot:'aux',src:'insight',isk:'wood',need:800,p:{spd_wood:.025,low_wood:.025},d:'取灵木'},
{id:'kaishan',n:'开山诀',slot:'aux',src:'insight',isk:'mine',need:800,p:{spd_mine:.025,low_mine:.025},d:'掘灵矿'},
{id:'qianji',n:'千机傀儡经',slot:'aux',src:'insight',isk:'kui',need:500,p:{cuts_kui:.05},d:'傀儡术'},
{id:'fulu',n:'符箓真形',slot:'aux',src:'insight',isk:'fu',need:600,p:{xp_fu:.01},d:'制符'},
{id:'lianfa',n:'炼法心诀',slot:'aux',src:'insight',isk:'fa',need:800,p:{cuts_fa:.05,acc_fa:5},d:'炼法'},
{id:'guanxiang',n:'观想图',slot:'aux',src:'insight',isk:'shen',need:800,p:{cuts_shen:.05},d:'神识'},
{id:'tuna',n:'吐纳法',slot:'main',src:'insight',isk:'cult',need:1500,p:{xp_cult:.015},d:'修炼'});
/* v0.90 五次突破渡过第三档的劫各得一部（突破与经验类），记入见闻录 */
GF.push({id:'jie_daoji',n:'天道筑基篇',slot:'main',src:'jie',jt:0,p:{xp_cult:.01},d:'筑基小劫第三档'},
{id:'jie_jindan',n:'一品金丹诀',slot:'aux',src:'jie',jt:1,p:{xp_shen:.015},d:'金丹小劫第三档'},
{id:'jie_yuanying',n:'圣婴渡厄经',slot:'aux',src:'jie',jt:2,p:{bt:.01},d:'元婴天劫第三档'},
{id:'jie_yuanshen',n:'元神观想图',slot:'aux',src:'jie',jt:3,p:{xp_all:.0075},d:'化神天劫第三档'},
{id:'jie_daoguo',n:'无上道果录',slot:'main',src:'jie',jt:4,p:{bt:.015},d:'圆满劫第三档'});
/* v0.92 妖王首破各得一部（战斗类，名字数值待设计确认；数值按类别上限，与首领遗藏同档） */
GF.push({id:'yw_xiaoyue',n:'啸月吞血诀',slot:'aux',src:'yw',yw:0,p:{hpp:.015},d:'啸月狼王首破'},
{id:'yw_fuhai',n:'覆海潮音诀',slot:'aux',src:'yw',yw:1,p:{red:.009},d:'覆海蛟王首破'},
{id:'yw_jiuxiao',n:'九霄雷鹏诀',slot:'aux',src:'yw',yw:2,p:{critDmg:.018},d:'九霄雷鹏首破'},
{id:'yw_wanhun',n:'万魂归一经',slot:'aux',src:'yw',yw:3,p:{mobDrop:.015,mobGold:.015},d:'万魂之主首破'},
{id:'yw_dari',n:'大日金乌诀',slot:'main',src:'yw',yw:4,p:{melee:.005,spell:.005},d:'三足金乌首破'});
/* v0.89 功法只留永久加成：留 10 个数据位（妖王首破 5 部战斗类，待宗门与妖王规格发放；五次突破第三档的劫 5 部，v0.90 已发放，见上）。 */
const GFRES={yaowang:5,jie:5};
/* 类别上限：全部已学功法九层后合计，超出不生效。法术伤害与五行同池（法术 + 该系 ≤ GFCAPSPELL，一系自己最多 GFCAPEL）；未列的键（吸血、省灵力、血河经）不设上限 */
const GFCAP={melee:.05,hpp:.05,red:.03,critDmg:.03,xp_cult:.075,xp_all:.05,bt:.05,mvcd:.075,dodge:.15,steal:.02,mpSave:.03},GFCAPSPELL=.05,GFCAPEL=.01,GFCAPSK=.05;
const gfCapOf=k=>GFCAP[k]!=null?GFCAP[k]:(k.startsWith('xp_')||k.startsWith('spd_'))?GFCAPSK:null;
const GFM={};GF.forEach(g=>GFM[g.id]=g);
const GFMAST=[0,100,300,800,2000,5000];
const SLOTN={main:'主修',aux:'辅修',move:'身法'};

/* ---- 道果 ---- */
const DAO=[
{id:'wanyao',n:'万妖斩',d:'累计斩妖 3000 只',b:{dmg:.15},c:S=>S.st.kills>=3000,p:S=>S.st.kills/3000},
{id:'leijie',n:'雷劫余生',d:'渡劫时以不到一成气血扛过',b:{el_金:.3},c:S=>S.st.tribLow>0},
{id:'danchi',n:'丹痴',d:'炸炉 100 次',b:{burnRefund:.5},c:S=>S.st.burns>=100,p:S=>S.st.burns/100},
{id:'budong',n:'不动如山',d:'单场战斗承受 3000 伤害并获胜',b:{kw_reflect:.15},c:S=>S.st.bigFight>0},
{id:'wuxing',n:'五行圆融',d:'用金木水火土五系法术各斩妖 50 只',b:{elx:1},c:S=>ELS.every(e=>(S.st.elKills[e]||0)>=50),p:S=>ELS.reduce((a,e)=>a+Math.min(50,S.st.elKills[e]||0),0)/250},
{id:'bailian',n:'百炼成钢',d:'打造 200 件法宝',b:{xp_forge:.05,dbl_forge:.05},c:S=>S.st.forged>=200,p:S=>S.st.forged/200},
{id:'daoxin',n:'道心坚定',d:'渡化神天劫，心魔一段过后道心不低于三成',b:{bt:.05},c:S=>S.st.xmDx>0},
{id:'zhengmo',n:'两世同修',d:'两世都修到元婴',b:{dmg:.2,xp_all:.1},c:S=>S.meta.lives>=2&&S.bt>=3},
{id:'wanshou',n:'万兽之主',d:'收服 20 只灵兽',b:{beast:.25},c:S=>S.st.tamed>=20,p:S=>S.st.tamed/20},
{id:'qianji',n:'千机',d:'造出 20 具傀儡',b:{pupEff:.1,dbl_kui:.08},c:S=>S.st.pups>=20,p:S=>S.st.pups/20},
{id:'laonong',n:'灵田老农',d:'灵田收获 300 次',b:{farm:.3},c:S=>S.st.harvest>=300,p:S=>S.st.harvest/300},
{id:'fuzong',n:'符箓宗师',d:'激发符箓 1000 次',b:{fu:.3},c:S=>S.st.fuUsed>=1000,p:S=>S.st.fuUsed/1000},
{id:'zhendao',n:'阵道通玄',d:'布阵 50 次',b:{zch:.5},c:S=>S.st.zhenPlaced>=50,p:S=>S.st.zhenPlaced/50},
/* n4「神游」v0.130 撤下，由 nb4 接替；旧次数照算 */{id:'shenyou',n:'神游太虚',d:`${ACT.shen.find(a=>a.id==='nb4').n} 200 次`,b:{shenCap:10},c:S=>(S.st.acts.n4||0)+(S.st.acts.nb4||0)>=200,p:S=>((S.st.acts.n4||0)+(S.st.acts.nb4||0))/200},
{id:'leiti',n:'天雷淬体',d:'渡劫累计承受 3000 点雷伤',b:{hpp:.05},c:S=>(S.st.tribDmg||0)>=3000,p:S=>(S.st.tribDmg||0)/3000},
{id:'tongming',n:'道心通明',d:'过心魔劫后道心仍有一半以上',b:{xp_shen:.2},c:S=>S.st.xinOk>0},
{id:'zhanlei',n:'剑斩天劫',d:'飞剑累计斩去 2000 点雷力',b:{dmg:.08},c:S=>(S.st.zhan||0)>=2000,p:S=>(S.st.zhan||0)/2000},
{id:'wanfa',n:'万法归一',d:'一次渡劫中灵力护盾挡下三成以上雷力',b:{mpRegen:.2},c:S=>S.st.wanfa>0},
{id:'nitian',n:'逆天而行',d:'逆命开局，修到元婴',b:{dmg:.12},c:S=>S.st.nitian>0||!!S.ni&&S.bt>=3},
{id:'wushang',n:'毫发无伤',d:'渡劫全程不损气血',b:{trib:.1},c:S=>S.st.wushang>0},
{id:'shanyuan',n:'广结善缘',d:'一世内交付散修联盟收购单 30 张',b:{dbl_kill:.08,xp_all:.03},c:S=>(S.st.sxl||0)>=30,p:S=>(S.st.sxl||0)/30},
{id:'shafa',n:'杀伐果断',d:'一世内斩妖 5,000 只',b:{dmg:.06},c:S=>S.st.kills>=5000,p:S=>S.st.kills/5000},
{id:'lieshou',n:'首领猎手',d:'击败五张地图的全部首领',b:{bossDmg:.2},c:S=>MAPS.every(m=>S.kills[m.boss]),p:S=>MAPS.filter(m=>S.kills[m.boss]).length/5}];

/* ---- 洞府 ---- */
/* ---- 灵兽副产物（v0.94 规格 10 B）----
   每种灵兽养着就按小时被动产出一种副产物：满级满契约时每小时 = 标准配装亲自去打这种妖兽每小时所得的 1/4（只/时 × 掉率 × 数量 ÷ 4）；
   灵兽等级（1~50）与契约阶段（0~5）各占一半，线性长到满值，一级未结契是满值的一成；出战与否都产，离线也产，最多攒 24 小时 */
const BYP={shanxiao:['yaopi',45],fox:['yaoxue',45],wolf:['yaogu',45],shigui:['shiguike',30],yaoqin:['lingyu',30],skel:['yingu',28],snake:['mangpi',45],chan:['chanzhu',30],hunya:['hunyu',30],jiao:['jiaozhu',20.3],huoling:['huojing',45],shixie:['shisui',20.5],huoweixie:['xieweizhen',30],leiying:['leiling',45],chiyanque:['queling',30],bingpo:['bingjing',45],xueao:['xueaosui',30],yinhun:['hunjing',20.3],haishou:['xuanjia',20],bingjingdie:['diefen',30],tianmo:['mopi',45],shixingchong:['xingmi',30],xingshou:['xinghe',23.1],jinwu:['jinyan',21.3],xukongyao:['xukonglin',30]};
const BYPCAP=24;
/* ---- 妖兽对症（v0.94 规格 10 C；v0.161.0 起每只普通妖兽都有）----
   每只妖兽两样对症配件（分属不同系统），带着任一样受它的伤害降低，两样不叠加（取高的）。
   v0.98.1：本来就带着的配件（疗伤丹、防御符、战傀随行）-15%，要专门准备的（指定五行灵兽、迷踪/杀阵类战阵）-30%。
   配件类：fuD 装备了防御符；zhM 布着迷踪类战阵（迷踪、两仪微尘、混元一气）；zhS 布着杀阵类战阵（诛邪、万剑、都天、诛仙）；hp 配了疗伤丹；el:X 出战灵兽里有 X 系；kui 有战傀随行 */
const DZK={
shanxiao:[['zhM','迷踪阵让它扑空'],['hp','疗伤丹稳住气血']],
fox:[['el:水','水系灵兽压住狐火'],['hp','疗伤丹压住灼伤']],
wolf:[['el:火','火系灵兽克金'],['zhM','迷踪阵引它扑空']],
leopard:[['el:水','水系灵兽克火'],['zhM','迷踪阵引它扑空']],
snake:[['el:金','金系灵兽克木'],['hp','疗伤丹压住蛇毒']],
skel:[['el:火','火系灵兽克金'],['fuD','防御符的护盾吸掉反震']],
jiao:[['el:土','土系灵兽克水'],['kui','战傀不怕冰封']],
leibao:[['el:火','火系灵兽克金'],['fuD','防御符的护盾挡住雷纹']],
huoling:[['el:水','水系灵兽压住灵火'],['hp','疗伤丹压住灼伤']],
shixie:[['el:木','木系灵兽克土'],['fuD','防御符的护盾吸掉反震']],
leiying:[['el:火','火系灵兽克金'],['zhM','迷踪阵避开俯冲']],
yanmo:[['el:水','水系灵兽压住魔焰'],['fuD','防御符的护盾挡住魔焰']],
bingpo:[['el:土','土系灵兽克水'],['kui','战傀不怕冰封']],
haishou:[['el:土','土系灵兽克水'],['fuD','防御符的护盾吸掉反震']],
hanyuanjiao:[['el:土','土系灵兽克水'],['kui','战傀不怕冰封']],
bingjia:[['el:火','火系灵兽克金'],['fuD','防御符的护盾吸掉反震']],
tianmo:[['el:火','火系灵兽克金'],['fuD','防御符挡住吸血']],
xingshou:[['el:木','木系灵兽克土'],['fuD','防御符的护盾吸掉反震']],
mojiang:[['el:火','火系灵兽克金'],['zhM','迷踪阵引它劈空']],
boar:[['fuD','防御符的护盾吸掉反震'],['hp','疗伤丹稳住气血']],
zhusnake:[['el:金','金系灵兽克木'],['hp','疗伤丹压住蛇毒']],
shigui:[['el:土','土系灵兽克水'],['fuD','防御符的护盾吸掉反震']],
yaoqin:[['zhM','迷踪阵让它扑空'],['hp','疗伤丹压住羽毒']],
shanzhu:[['zhM','迷踪阵引它撞空'],['fuD','防御符的护盾扛住冲撞']],
youhun:[['fuD','防御符镇住心魂'],['kui','战傀无魂，不惧震魂']],
chan:[['el:火','火系灵兽化开寒气'],['kui','战傀不怕冰封']],
hunya:[['el:水','水系灵兽压住鸦火'],['zhM','迷踪阵避开俯冲']],
chijiayi:[['el:土','土系灵兽克水'],['hp','疗伤丹压住蚁毒']],
huoweixie:[['el:金','金系灵兽克木'],['hp','疗伤丹压住蝎毒']],
rongyankui:[['fuD','防御符的护盾吸掉反震'],['el:木','木系灵兽克土']],
chiyanque:[['el:水','水系灵兽压住雀火'],['zhM','迷踪阵避开俯冲']],
xueao:[['el:火','火系灵兽克金'],['zhM','迷踪阵引它扑空']],
yinhun:[['fuD','防御符镇住心魂'],['kui','战傀无魂，不惧震魂']],
bingjingdie:[['el:金','金系灵兽克木'],['hp','疗伤丹压住蝶毒']],
youquanling:[['el:水','水系灵兽压住幽火'],['fuD','防御符护住心神']],
shixingchong:[['el:金','金系灵兽克木'],['hp','疗伤丹压住虫毒']],
yingmo:[['fuD','防御符护住心神'],['kui','战傀无魂，不惧影袭']],
xukongyao:[['el:土','土系灵兽克水'],['fuD','防御符的护盾挡住虚空寒潮']],
mengyan:[['el:金','金系灵兽克木'],['fuD','防御符挡下梦魇']],
jinwu:[['el:水','水系灵兽压住金乌之火'],['zhM','迷踪阵避开火鸦']]};
/* v0.154 护身符的护盾每下替气血挡几成（渡劫时另算，仍全额挡） */
const FUDK=.5;
const DZW={hp:.15,fuD:.15,kui:.15},dzW=c=>DZW[c]??.3;
const DZN={fuD:'防御符',zhM:'迷踪类战阵',zhS:'杀阵类战阵',hp:'疗伤丹',kui:'战傀随行'};
/* 洞府加成类设施每级加成（规格 10 D：按品阶分档，使每品阶回本比落在 1.5～3，改前一律 5%/4%） */
const DONGP={jingshi:[.085,.05,.05,.05],leichi:[0,0,.08,.065],yanghun:[0,.08,.08,.08],danfang:[.1,.1,.1,.1],qishi:[.1,.1,.1,.1],fushi:[.1,.1,.1,.1]};
/* 丹房、器室、符室另加「不耗材料」几率（每级，按品阶；总几率封顶 50%） */
const DONGS={danfang:[.08,.05,.025,.005],qishi:[.08,.08,.08,.06],fushi:[.08,.08,.08,.06]};
const dongS=(id,l)=>{let t=0;for(let i=0;i<l;i++)t+=DONGS[id][Math.min(3,Math.floor(i/3))];return t};
const dongB=(id,l)=>{let t=0;for(let i=0;i<l;i++)t+=DONGP[id][Math.min(3,Math.floor(i/3))];return t};
const DONGG=['凡地','福地','洞天','小世界'];
const DONG=[
{id:'jingshi',n:'静室',ic:'lotus',d:l=>`修炼、神识经验 +${pct(dongB('jingshi',l))}`},
{id:'danfang',n:'丹房',ic:'pill',d:l=>`炼丹速度 +${pct(dongB('danfang',l))}，炼丹不耗材料 +${pct(dongS('danfang',l))}`},
{id:'qishi',n:'器室',ic:'anvil',d:l=>`炼器速度 +${pct(dongB('qishi',l))}，炼器不耗材料 +${pct(dongS('qishi',l))}，炼器双倍 +${pct(l*.005)}`},
{id:'fushi',n:'符室',ic:'fu',d:l=>`制符速度 +${pct(dongB('fushi',l))}，制符不耗材料 +${pct(dongS('fushi',l))}`},
{id:'zhentai',n:'阵台',ic:'pan',d:l=>`可同时维持 ${1+Math.floor(l/2)} 座生活阵`},
{id:'tian',n:'灵田地块',ic:'field',d:l=>`灵田 ${2+l} 块地`},
{id:'shouyuan',n:'灵兽园',ic:'paw',d:l=>`可养 ${3+l*2} 只灵兽`},
{id:'kuifang',n:'傀儡房',ic:'puppet',d:l=>`可驱使 ${l} 具劳作/工匠傀儡`},
{id:'lingquan',n:'灵泉',ic:'blood',d:l=>`气血上限 +${l*25}，灵兽伤愈加快`},
{id:'wudaotai',n:'悟道台',ic:'stone',g:1,x:'wudao',d:l=>`功法熟练度、招式与战法熟练度积累 +${l*5}%`},
{id:'yanghun',n:'养魂池',ic:'soul',g:1,x:'yaohun',d:l=>`神识经验 +${pct(dongB('yanghun',l))}，灵兽经验 +${l*5}%`},
{id:'leichi',n:'雷池',ic:'bolt',g:2,x:'leiwenshi',d:l=>`炼体经验 +${pct(dongB('leichi',l))}，天劫减伤 +${l}%`},
{id:'cangzhen',n:'藏珍阁',ic:'gem',g:2,x:'lingjing',d:l=>`见闻录法宝每种气血、伤害 +${(l*.01).toFixed(2)}%（现 ${Math.min(100,gearSeenN())} 种，最多 100）`}];
const DONGMAT=[['tongding','zhu'],['tieding','wutong'],['handing','leiji'],['xingding','jianmu']];

/* ---- 宗门 ---- */
const RANKS=[{n:'外门弟子',at:0,bt:0},{n:'内门弟子',at:200,bt:1},{n:'真传弟子',at:1000,bt:2},{n:'执事',at:3000,bt:3},{n:'长老',at:8000,bt:4},{n:'宗主'}];
/* 宗门身份全部经验加成（累计；规格 10 D：每阶 3%/1.5%/1%/1%，改前每阶 3%） */
const RANKXP=[0,.03,.045,.055,.065];
const MASTERS=[{id:'dan',sect:'ql',n:'丹峰峰主',d:'炼丹经验 +15%',b:{xp_alch:.15},gf:'danxin'},{id:'jian',sect:'ql',n:'剑峰峰主',b:{},gf:'jianjue'},{id:'zhen',sect:'ql',n:'阵峰峰主',d:'布阵、制符经验 +15%',b:{xp_zhen:.15,xp_fu:.15},gf:'jiugong'},
{id:'dd_dan',sect:'dd',n:'丹王',b:{xp_alch:.2},gf:'dingxin'},{id:'dd_yao',sect:'dd',n:'药圃长老',b:{farm:.2,xp_herb:.1}},{id:'dd_huo',sect:'dd',n:'控火长老',b:{burnRed:.4,spd_alch:.08}},
{id:'tj_jian',sect:'tj',n:'剑主',b:{},gf:'tianjian'},{id:'tj_zhu',sect:'tj',n:'铸剑长老',b:{xp_forge:.15,dbl_forge:.015}},{id:'tj_ti',sect:'tj',n:'炼体长老',b:{xp_ti:.15,hpp:.05}},
{id:'wf_fu',sect:'wf',n:'符祖',b:{xp_fu:.15,fu:.15},gf:'wanfu'},{id:'wf_zhen',sect:'wf',n:'阵堂首座',b:{xp_zhen:.15,zch:.3}},{id:'wf_shen',sect:'wf',n:'识海长老',b:{xp_shen:.15}},
{id:'yl_shou',sect:'yl',n:'兽王',b:{xp_yushou:.15,beast:.15},gf:'yuling'},{id:'yl_kui',sect:'yl',n:'傀儡宗师',b:{xp_kui:.15,pupEff:.15}},{id:'yl_tian',sect:'yl',n:'灵田长老',b:{farm:.15,xp_herb:.1}},
{id:'xh_xue',sect:'xh',n:'血使',b:{steal:.04}},{id:'xh_sha',sect:'xh',n:'镇河长老',b:{xp_cult:.1}},{id:'xh_shi',sect:'xh',n:'炼傀长老',b:{pupEff:.15,xp_kui:.1}}];
MASTERS.forEach(m=>{if(!m.d)m.d=''});
const VAULT=[['mj_jianqi',600],['mj_tiangang',600],['zhuji',60],['jinyuan',250],['ningying',700],['huashen',2000],['wudao',80],['xisui',300],['qingxin',30],['fu_pojin',120],['lingmai',1500]];
const VBASE=[['zhuji',60],['jinyuan',250],['ningying',700],['huashen',2000],['qingxin',30],['wudao',80]];
/* 宗门：bt 入门境界；req 入门考核；el 亲和灵根（+3% 全部经验）；b 门人加成；gf 藏经阁可学；v 宝库特产；qs 差事偏向技艺；kq 斩妖差事占比 */
/* 版本号：每次更新时改这里 */
/* 方子的叫法：按系统叫丹方、器谱、符谱、阵图、傀儡图，其余泛称方子（规格 24） */
const recN=k=>({alch:'丹方',forge:'器谱',fu:'符谱',zhen:'阵图',kui:'傀儡图'})[k]||'方子';
const VERSION='0.224.0',VDATE='2026-12-31';
const CHANGELOG=[
  ['0.224.0','2026-12-31',['手机：屏幕上随便哪里往右滑，拉出左边的系统菜单；往左滑，拉出队列、同时在做、消息和获得。菜单跟着手指走，反着滑收回去','手机：屏幕底下常驻一条，写着手上在做什么、做到哪、排了几件、有没有新获得，点一下就打开，不用翻到页面最底下','手机：返回先收起打开的窗口，再返回拉出菜单，菜单开着再返回才离开','手机：场景里妖兽的血量、招式和转世身份的效果不再截掉半句，长招式名不冲出画面，点输入框不再把页面放大','法宝囊的铭刻共鸣加满时数字不显示，改好了；秘境页的标题回到最上面']],
  ['0.223.0','2026-12-31',['炼气五件专属妖宝加强：狐火珠每口 17% → 25%，石龟寒珠每枚 29% → 75%，山魈石心砸盾 120% → 180%，狼瞳金珠攒 5 颗 → 3 颗狼牙咬一口，龟纹掌托撕甲 75% → 180%。别的妖宝、招式、妖兽都不动','伤害图和伤害统计里，妖宝并进招式的那份拆出来单列，比如青翎剑穗的剑影，以前一直显示 0；柱子上多一截同色的，是妖宝跟着这一下多打的。只算账，不改伤害','冰魄水珠、天魔金珠、灰鬃拳扣、星陨剑穗只让出手更快或更省，悬停写明不单独算伤害']],
  ['0.222.0','2026-12-31',['升品只融闲置的同件，不再用磨石，必定成功：一共 2 件是良品，4 件是上品，7 件是极品。融的那件是几品就抵几件，多融的留着算到下一品。点「升品」可以选一次升到哪一品、融哪几件','五种磨石和它们的方子取消，手里的按卖价折成灵石；原来省磨石的加成改成炼器双倍','能炼的珍藏不再限一件，再炼一件融进去就是极品；一世只给一件的，到手就是极品，已经到手的也提到极品。能炼的特殊装备卖价降到料价的 1.2 倍，和别的法宝一样','升阶时品质直接带过去，不用补磨石','祭炼第六层起每层只贵两成半（原来六成），五阶一件祭满从 324 万灵石降到 148 万，多花过的全退。点「祭炼」可以选祭到第几层，法宝囊里多了「全身祭炼」。低阶祭满便宜了，转祭炼到高一阶的那件会比以前少到一层','劫淬不再占祭炼的层，兵器祭满十层还能再加三次','法宝加的伤害改成固定的攻击点数：角色自带 100 到 510 点，凡品兵器一到六阶加 40、60、90、136、204、306 点，升品、祭炼、劫淬也加固定点数，看法宝自己的阶，不看你的境界。云靴的闪避改成身法点数。铭刻、共鸣和独特效果还是百分比','自动卖出和一键卖出会先留够升品要的同件']],
  ['0.221.0','2026-12-31',['各系统页的卡片换了先后：正练到的这一段等级排最前，再往下是更早的，等级还没到的垫底；同一段里从低到高。炼器、炼丹、制符、布阵、御兽和四门修行都这样，炼器的材质分类也跟着换','寻灵草、取灵木、掘灵矿、灵田按境界分成小组，当前的在最上面','过完的关隘、有了的工具和至宝，挪到本组最后；关隘的头一张就是下一关','卡片的等级前面多了境界小图标，一眼看出是哪一段的','招式页里没通灵根、根骨，用不了的招排到后面；储物袋、秘境、妖王、宗门宝库里，境界高的在前']],
  ['0.220.1','2026-12-31',['「磐石势」攒的势，土系的基础战法（岩枪术、山岳枪）打出去也会用掉，加成照吃。原来基础战法吃了加成却不用掉，排法里不放别的土法时，势会一直往上涨']],
  ['0.220.0','2026-12-31',['新手引导：要点的那张卡会亮一圈，点「前往」直接滚到它；打兵器九路任选一件；备丹改用「安排生产」一次排好；十五步合成十三步','各系统的上手引导只在自己那一页出现，不再跟着到处跑。新加三段短的：自动搭配、打首领那套出招顺序、大招；制符从最早能画的符教起','招式的招牌状态写回真数（原来不少写成 +0%）；入门完成的卡在电脑上能收起了；招式、法宝囊的问号补上两套顺序、自动搭配']],
  ['0.219.0','2026-12-31',['新的一世开局只有一页：取个道号，挑一系灵根，再挑一门根骨，就踏上仙途。不再测灵、验骨，也没有随机和重测；正在玩的这一世不受影响，下一世或新存档才用','五系四门凑成二十种命格，各有名字和一句打法；想要别的系、别的门，照旧在修炼途中引灵、通脉添上','道号只是名字，想叫什么都行，不会再影响灵根根骨','前世传承会标在那一系、那一门的卡片上，挑了才带上；没挑会先提醒一次','灵根的名字改成单灵根、双灵根、三灵根、四灵根、五行灵根','老的密令大多停用，天机录里记过的都留着']],
  ['0.217.0','2026-12-31',['「自动搭配」多了一页「满配」：把手上有的法宝都养满、学会的招都练满，看哪一套法宝和招式最强，是你现在的几倍。只看，不换','每件法宝、每一招都标着养满了还是要养，悬停写还差哪几样，知道该先养哪几件','边算边把眼下最好的摆出来，算好会记住；得了新法宝、新招，换了境界、灵根根骨或宗门再重算']],
  ['0.216.0','2026-12-31',['新按钮「安排生产」，在右边队列里：选一样东西和数量，扣掉手里有的，从采集、斩妖到加工一步步算好，看过每一步做几次、多久，再一起排进队列；原来排着的不动，接在后面','料不够时，设目标的弹窗多了「缺的一起排」，练到某级要用的料也能一次排齐；材料脉络图的标题栏也有入口','还没斩过的妖兽、灵田里种的、等级不够的，会列在「还缺」里，用到它们的步骤先不排；斩妖也可以关掉，只排采集和制作','自动卖出不再卖掉队列还要用的料；收购单、备药、排产认得 60 级以上的采集点了']],
  ['0.215.0','2026-12-31',['新按钮「自动搭配」，在出招顺序下面和法宝囊穿戴上方：从你现有的法宝和学会的招里，把九件法宝、出招顺序、每招占几位、基础战法一起挑，找最强的一套','先选照平时斩妖配，还是照打首领配；法宝只有一身，另一套顺序也会穿着新的这身重排。算好先给你看换哪几件、换哪些招、前后各是多少，点「换上」才换，换完能撤回','不花灵石，不改铭刻，不卖东西；得了新法宝也不会自己换']],
  ['0.214.0','2026-12-31',['搭配招式的限制去掉一批。各路的加成大招也吃：凝冰成刃、磐石势、专属妖宝、两仪戒都不再把大招排除在外，一次放完所有系、所有门的大招每一路都算；凝冰成刃和磐石势，基础战法也吃','专属妖宝戴几件起效几件，法器、护腕可以各戴一件，不用再挑「改用这件」','混着排不再吃亏：千刃连环只数金法，大手印只攒掌法、别的招照常打，磐石势攒的势留到下一招土法。灰鬃拳扣的层数、金乌炎珠的日头，放别的招也不掉','无影自己那一下也叠失衡；露珠大招也能用；加法术伤害的特殊装备，不入系的法术也加','特殊装备自己写的起效条件、铭刻共鸣取高的一种没动']],
  ['0.213.0','2026-12-31',['每件兵器、法器、护腕、玉佩、灵戒自己都有伤害了，不再有「伤害 +0%」：本境界的凡品，兵器 +40%，法器、护腕 +36%，玉佩、灵戒 +24%。升品、升阶、祭炼给的伤害翻倍','境界给的那一半伤害相应减掉，攻击符写着的威力和法宝反震也减半：三件穿齐的人打出来和以前一样，没穿的人打得少','低一阶的法宝不再倒扣，穿上总比空着强；低两阶的凡品太旧，不加伤害']],
  ['0.212.0','2026-12-31',['法宝的独特效果不再有「一身最多 30%」的限制：身上每一件，条件满足就都生效，不用再挑哪件排到最前。专属妖宝仍然全身只算一件','法宝囊里「独特效果」那条改成写现在实际加了多少，要打起来才看得出加多少的另外写件数；悬停能看到每一件给什么']],
  ['0.211.0','2026-12-31',['准头多了好些来路，原来等级和境界给的一点没少。发冠两种准头都加，法器加法术准头，护腕加武技准头：阶越高加得越多，每升一品再多 10%，祭炼每层再多 2.5%','九尾狐裘、雷鹰羽冠、洞天镜另加准头，原来的效果照旧','灵根提纯加法术准头，根骨淬骨加武技准头，每次 +5，圆满再 +15，几路里只算最高的一路','《炼法心诀》加法术准头，《铁骨铮铮》加武技准头，《白骨观》两种都加，各 +5，练满九层 +10','布着困兽阵时两种准头都加，境界越高加得越多','每一样加了多少，悬停角色页的准头就看得到；法宝那一行也写着']],
  ['0.210.0','2026-12-31',['招式重新定过：页面上写的威力就是打出来的底数，再乘本境界的底和看得见的加成，没有别的系数了。每练一层都是伤害 +5%、消耗 -3%，九路一样','招牌都拿全额。多系法术每接一环 +10%，顺着相生接的一环翻倍；妖兽身上每多带一门武技的伤，武技 +10%。五行相克的一环不再必定暴击；打妖兽的五行克制照旧','新招：每一路各有一门绝学。头一回打赢首领、妖王得残卷，本路一招练到五层，就能在招式页参悟','出招顺序存两套：平时斩妖一套，打首领和妖王一套，对手换了自动换；「自动排招」点一次两套都排。熟练按两套一起算，都用上的招不会少涨','首领重新定过：出手放慢，每只各有自己的本事，到点就放、闪不开，用护盾挡，冰封震魂只能往后推。战况里写着下一次还有几秒','斩一只野外普通妖兽不再回 8% 气血，挂机回血靠疗伤丹、招式和装备','绝学挂在身上时，战况里有带图标的小标，悬停看还剩多久、现在多打几成','伤害加成合成五类：装备本身、灵根根骨、铭刻共鸣、独特效果、功法和其他。同一类里相加，类和类相乘。法宝囊里五条写着现在多少、最多多少，悬停看每一份从哪来、还差什么','法宝都写成「伤害 +N%」。灵力上限和武技准头改由境界给','独特效果一身最多占 30%：专属妖宝全身只算一件，占 15%；别的特殊装备占 5% 到 15%。戴多了可以自己点哪件先算','四十五件专属妖宝的打法重新定过，十一件换了做法，看法宝说明','五只妖王重新定过，约一分钟一场，要带足疗伤丹。灵兽、战傀的攻击跟着境界涨，后期不再白带','斩妖诀、破邪诀、万魂归一经和妖兽研究改成多掉东西；引雷入体、燃灵御雷改成下一次渡劫天雷少伤几成']],
  ['0.208.3','2026-12-29',['修正：掘灵矿 50 级挖的矿和雷鹰掉的灵材「雷晶」原来混成了同一样东西。矿改叫「雷纹石」，「雷晶锭」改叫「雷纹锭」、「雷晶淬脉环」改叫「雷纹淬脉环」，雷鸣丹、五雷正法符、雷池、几件兵器和雷泽宝箱用的是雷纹石；灵材「雷晶」只从雷鹰身上来。手里已有的雷晶全部按灵材保留。']],
  ['0.208.2','2026-12-29',['见闻录的道果、成就两张卡上，多了几句线索。']],
  ['0.208.1','2026-12-29',['见闻录「后天体质」改为按现在能炼的三种计，炼齐即圆满；以前炼成的旧体质照样算着。','体质事迹做满的消息、五样首领本源的说明、道心「体质传承」的说明，改成和现在的玩法一致。']],
  ['0.208.0','2026-12-29',['九路专属妖宝各对一只妖兽：想合哪件，就去斩哪只。普通妖兽只掉自己那种碎片，比如赤焰狐碎片，攒够 20 片加三块锭合「狐火珠」。石甲龟、白骨魔、雷鹰、冰魄、星兽各能合两件，合哪件自己挑。','第一处两只妖兽掉碎片的几率提高：炼气、筑基从 1.5% 到 10%，金丹、元婴从 1.5%、化神从 2.7% 到 5%。第二到四处不变。头一回斩掉一种妖兽多给的片数不变，给它自己的碎片。','首领 3 片、妖王 10 片掉的是通用碎片，炼器里一片合成一片专用碎片，本境界哪只妖兽的都行。以前攒的碎片都算通用碎片，一片不少；合好的妖宝不变。','用不上的妖兽碎片，炼器里三片换一片通用碎片。','炼器里的专属妖宝，碎片和别的材料一样写在用料里，不再单画一条进度。','改了两个名字：金丹土修的「熔岩核」叫「熔岩土珠」，化神腿修的「魇蹄缠带」叫「魇影缠带」。万魂骨戒的料，玄龟甲壳 5 个换成阴魂丝 5 个。']],
  ['0.207.0','2026-12-29',['炼体、炼法、神识的关隘要刷怪才过得去：每道除了本门用品，还要本门的丹（或符）5 到 30 颗，加一样妖兽独有的材料 3 到 30 份。每境界第一道刷本境界第一处；最后一道，炼气、筑基刷第二处，金丹起刷第三处。神识的香每道要 3 炷','关隘的加成三门统一：每境界第一道只给底子，炼体气血 +5%，炼法灵力上限 +5%，神识暴击 +1%；最后一道给大头，三门同一境界给同一类。所以第三、五、七、九道比以前薄，最后一道厚。三十道全过，加起来只多不少','已过的关隘不用重过，加成按新的算','神识后六道关隘的香，灵田花换成同份数的采药，备料快了四成到六成多。炼丹经验跟着折低，每秒给的经验和以前一样：镇魂香 244→141，神游香 401→261，定念香 1378→635，化念香 2170→1160，分神香 7857→2924，太虚香 11974→5271。卖价没动']],
  ['0.206.0','2026-12-29',['等级还没到的动作也能点 ⏱ 先排进队列。轮到它时还不够就停下，写明还差几级；队列里也标着。']],
  ['0.205.0','2026-12-29',['十样百艺的场景动画都跟着主修流派和手里的兵器变：主修（出招顺序里排得最多的一路）定怎么干活，兵器定手里拿的、飞出去的是哪一件','寻灵草、布阵、御兽三样重新画过','炼丹动画放慢；修正炼丹时页面开得越久、扇子挥得越快。两三秒一颗的丹，几颗合演一炉','只改画面，时间和产量都没变']],
  ['0.204.0','2026-12-29',['测试模式：队列顶上多了「立刻结算」，把排着的事一口气做完，列出每项和一共要挂多久；另外累计总时长，按境界分开，在测试页「时间」里看。测试模式的挂机队列和斩妖队列都能排 50 项；只差等级的动作也能先排进去，轮到它还不够就停下。']],
  ['0.203.0','2026-12-29',['斩妖页分成「地点」「战况」「招式配置」三签，战况不用再翻过地点才看得到。点妖兽开打就切到战况，往下翻时签栏一直在。各处掉落一览跟着「地点」走。']],
  ['0.202.0','2026-12-28',['「自动排招」能选打谁了：木桩，或者当前首领（妖王开了也能选）。照首领排时真和它打，它的本事、五行克制、你带着的丹符和帮手都算；先看打不打得赢，胜率差不多再看谁赢得快。打不过首领的时候用它','排好后写明胜率和用时前后各是多少；一场都赢不了，写它还剩几成气血。默认仍打木桩，看每秒伤害','修正：在秘境里看过气血图后，野外同名妖兽的气血攻击会变成秘境里那只的，刷新才恢复']],
  ['0.201.0','2026-12-28',['新增「战斗日志」：斩妖页的战况、秘境、妖王页上逐招记下谁出的哪一招、打了多少、吃到了哪些加减（元素链、破绽、相克、合并招位、白骨甲……）、挨了多少、服了几颗丹、怎么赢怎么输','手停在某一行上（手机长按），看这一下从底子到打出的数是怎么一步步乘出来的；可以只看出手、帮手、挨打、持续伤害，也能点头像回看最近几场']],
  ['0.200.0','2026-12-28',['寿元去掉了：它从来不影响任何东西，修炼页、角色面板、肉身关隘、万年灵根和图鉴收集满的奖励里都不再写它','延寿丹停产：丹方撤下，手里的可以卖掉']],
  ['0.199.0','2026-12-28',['战斗以外原来看不见的数全部写到界面上：掉落几率和保底、首领和第二处起妖兽的修为倍数、副产物几率、各种上限、宗门收入和战力怎么算出来的、收购单品质、渡劫各样东西每道最多挡几成。一处一个小签或图标，停在上面看说明','妖兽卡和图鉴里的掉落几率改成算上掉落加成和妖兽研究后的实际几率（以前皮骨血魂写得偏低）。实际掉落没有变']],
  ['0.198.0','2026-12-27',['合专属妖宝要的矿换成早就炼得出的锭，不用再为它专门去练挖矿：金丹改成寒晶锭 3 块（原来火灵石 6 块），元婴改成玄黄锭 3 块（原来陨星锭），化神改成陨星锭 3 块（原来太阴玄砂 6 块）。碎片还是 20 片，合好的不受影响']],
  ['0.197.0','2026-12-27',['坊市换成一条夜市街：什么都不卖，六家势力各守一个摊位收你采的、做的东西。报酬按修为走，一单几分钟的活，备齐了摊位亮灯；没备齐，一个按钮把缺的连采带做排进队列，妖材排成去斩妖','六张收购单每两小时换一批，锁着的留下，交完的等下一批。品质越高给得越多：普通 ×0.8、良品 ×1、上品 ×1.3、极品 ×2','坊市声望能花了：换护法阵盘、灵晶、灵脉图、洗灵果和几本秘籍，不限量；花掉的不掉等级，等级越高收购单给得越多','商铺、限量货、珍宝、拍卖会和自动补货都取消。自动卖出留着，收在页面底下的抽屉里','疗伤丹一炉出多颗：回春丹 5、回元丹 12、生生造化丹 15、大还丹 8、太乙回春丹 5、九转回春丹 15；用料、用时、经验和一炉的卖价不变。手里的、保留颗数、差事要的都按同样倍数折算','斩妖页加「备药」：选挂几小时，按最近吃丹的快慢算要几颗，把采药和炼丹排进队列','合剑的料都拿得到了：五行剑改用星芒轮、星纹杖、星辰珠、星羽扇、星辰印，万妖剑里的雷羽剑、金乌剑换成雷鹰羽冠、金乌羽衣；手里的旧剑照样能投，得到过的旧剑也算数。天罡剑的五柄镇派兵器，金丹起能用坊市声望换，每柄 60。下架的旧法宝没得到过的，图鉴里不再列出']],
  ['0.196.0','2026-12-27',['百艺场景动画重做：伐木、掘矿、灵田、炼丹、炼器、制符、傀儡术七样，画面都跟着进度走，看得出正在做什么','伐木改成御剑斩树，断口一剑深过一剑，树从断口倒下；25 种灵木的样子重画，分竹、松、雷击木、阔叶和神木','炼丹有人投料、扇火、开炉出丹；炼器真的敲在料上，再淬火出器；铸锭夹着坩埚倒模','制符是凌空画符、盖印，做纸是抄纸，做墨是研墨；傀儡用丝线一件件牵起来拼好；掘矿祭印砸石；灵田有人挨块浇水']],
  ['0.195.0','2026-12-27',['离线挂机时妖兽出手和开着页面时一样快了（以前 2.2 秒一下的妖兽离线要 2.4 秒），页面切到后台时也一样。离线斩妖会快一点，硬打打不稳的妖兽时也会比以前早一点停手。过了一击线、丹带够的挂机照旧不会输。']],
  ['0.194.0','2026-12-27',['九路专属妖宝：火水木土金五系各一件法器，拳掌腿剑四门各一件护手，每个境界一套，共四十五件。戴上哪件，哪一路的招就更痛：炼气 15%，筑基 18%，金丹 22%，元婴 26%，化神 30%。同境界几件的其他数值一样','专属妖宝用妖宝碎片合：本境界的妖兽都掉，气血越厚的越容易掉；首领必得 3 片，妖王 10 片，秘境里不掉；每只普通妖兽头一回斩掉另给一把：炼气 8 片，筑基 12 片，金丹起 3 片。攒够 20 片，加几块本境界的锭或矿，在炼器里挑一路合一件，不看炼器等级','几门武技一起用时，「破绽」更痛：打出两门多 33%，三门 64%，四门翻倍（原来 18%、35%、55%）。正在打的这一门也算，第二招就能吃到；你被冰封、眩晕时不计时，打在首领护盾上也算。元婴、化神几门一起用的，打首领和斩妖都追回到 0.191 那时','狐火珠、火灵心也改成用碎片合，不再整件掉，已经有的照旧能用','几件法宝加同一路的伤害时，只算最高的那一件，不再相加；被压下的那一条变灰，悬停能看到原因。金乌羽衣加火灵心、蛟筋靴加覆海蛟鳞冠这样的搭法会变弱','五个境界的首领气血提高两成到三成多，戴上本境界专属妖宝后，打首领的快慢和以前差不多','多系法术、多门武技只能戴一路的，所以元素链少打一点折扣，两门、三门武技的底子也抬高一点']],
  ['0.193.0','2026-12-27',['合并招位加大：每多占一位伤害 +10%（原来 +3%），用时、灵力、战意照旧不变','招位能转化了：两个挨着的空武位，点中间的按钮变成一个法位，空法位变武位也一样，空着时能转回去。转化来的位能放招，也能并给一招；原来的「错位」就是现在的自动转化','合并改成直接点：每一招右边有合并和拆开两个按钮，点一次并一位或退一位。有空位能并时，招位条上会提醒，新开的招位也一样','各路底数跟着调低，合并好以后和上一版差不多强。只练一路的人要记得合并：有空位不合并，炼气弱一成多，筑基两成，金丹两成多，元婴、化神三成多。以前一招都没合并过的，升级时会替你并一次，只这一次','武修的破绽加大：挨过两种、三种、四种武技的妖兽，再挨武技分别多痛 18%、35%、55%（原来 8%、16%、25%）。化神两门、三门混着用的，打首领和斩妖比上一版约低一成，四门斩妖低近两成，下一版补回。五行元素链也少打了折扣','自动排招会连转化一起试。招位摆满、每招各占一位的老存档没有空位可并，升级时会拿现在的排法和自动排招比一次，弱 5% 以上就替你换上，变更说明里写前后伤害，点一下能换回去，只这一次']],
  ['0.192.0','2026-12-27',['野外斩妖输一次就停手：疗伤 20 秒回满后不再接着打同一只，「连败三次退回上一处」取消。队列里排着别的就接着做下一项，没有就静候','离线也一样：输的那一刻停手，之后不再斩妖。出关单子写明败给谁、在哪、离线第几分钟停的','以前打不稳也能挂着慢慢磨，现在输一次就停，挂机前挑一只稳的：胜率九成九的妖兽，挂久了也会输一次','法宝被夺照旧，回去斩了它才拿得回。首领、妖王、秘境的规则没变']],
  ['0.191.0','2026-12-27',['炼器不再随机出品质：炼出来都是凡品，在法宝囊里用磨石升，必定成功。一世只能炼一件的珍藏仍是上品，合铸仍是极品，妖兽掉的妖宝品质照旧。「炼器品质」加成改成升品时的磨石效力','升品要的磨石降到原来的四分之一；有闲置的同一件时，可以选融掉它，磨石再减半','磨石提前到每段中间就能炼：磨锋砂 10 级、星砂磨石 30 级、赤阳磨石 50 级、星髓磨石 70 级、混元磨石 90 级，材料换成那时采得到的；炼器 99 级另有「精炼混元磨石」，一炉两颗。磨石卖价跟着材料降了','升阶补差价：品质补几颗原来那阶的磨石（拿品质够的白板来升就免），铭刻过的补一份铭刻材料，祭炼照旧补灵石，有淬锋石能省两成，二阶升三阶还要补灵晶。按钮的悬停里一样样列着，缺哪样标红','祭炼提前到筑基开放，二阶及以下的法宝灵晶减半。换了新装备，旧件的祭炼可以一键转过去，灵石折八成、灵晶全数；也能只取回。卖掉、融掉、当白板吃掉的法宝，祭炼自动取回','新得法宝自动卖出：同一种总会留一件，免得刚炼好就卖掉']],
  ['0.190.0','2026-12-27',['炼气的八只妖兽和九尾狐王有了自己的准头和身法：和你同一段的妖兽打中你约八成，回头打低处的也不低于五成；狐、蛇、妖禽更难打中，龟、野猪更好打中','青岚山脚的山魈、铁背野猪打得准了，每下也轻了些，打它们掉的血和以前差不多；身法变了的几只气血、攻击跟着微调，斩妖快慢基本不变']],
  ['0.189.0','2026-12-27',['功法的加成和各类上限都减半，层数和熟练度不变','毕业后的伤害、经验和几门百艺的速度会比原来略低；妖兽没有改']],
  ['0.188.0','2026-12-27',['空着的招位能并给一招了：点开招式配置里的一招，在「占位」里选占几位，每多一位伤害 +3%，用时、灵力、战意都不变，灼烧、中毒这些持续伤害不加。招位多、招式少的人不用再硬凑招，自动排招也会替你合并，而且找得更准；穿满特殊装备时推算快了很多，不用再等半天','火修重调：金丹火修以前比其他路快出一截，现在斩妖慢约 7%，打首领弱约一成三；化神火修和以前差不多，别家追上来了；筑基火修以前最弱，抬高两成多','金丹火法是这样调的：三昧真火、龙炎吐息、丹火焚天面板上的伤害低了近三成，金丹给火法的加成抬高一成半。这样从筑基突破到金丹，手上还是旧招也不会反而变弱','其余各路、多系、多门、兼修都比以前快或持平，境界越高快得越多，化神快的有一成半到两成','五个境界的首领气血抬高 2% 到 11%，打一场的时间和以前差不多']],
  ['0.187.0','2026-12-27',['命中不再只给百分比：你和妖兽都亮出「准头」和「身法」，命中率就是准头 ÷（准头 + 对方身法）。斩妖战况、角色面板、妖兽说明、招式详情、法宝悬停里都有，悬停看由哪几项加起来','命中率一点没变，只是看得见了；法宝、阵盘上原来写「闪避 +25」的那种点数改叫「身法」，写成折好的数（25 写作 20），效果不变']],
  ['0.186.0','2026-12-27',['斩妖排队好找了：妖兽右上角的小钟表换成写着「排队」的按钮，战斗队列那一条多了「排妖兽」下拉，不用往下翻','战斗队列能随时「加到挂机队列」，正在斩的时候也行：斩完这一轮自动接着做挂机队列的下一项；右栏挂机队列末尾也有「＋ 斩妖」，点一下就加']],
  ['0.185.2','2026-12-27',['普通法宝穿在身上也用自己的颜色，换法衣不再全身变色。喜欢整身一个色调的，在玉简里打开「衣饰同色」']],
  ['0.185.1','2026-12-27',['单刷一只妖兽时，首领一现身也会自动去打它，打完回来接着斩原来那只，和战斗队列一样；离线也算','自动去打却打输了，养好伤回去接着斩原来那只，不停手，也不再反复去送；重新点那只妖兽会再试','斩妖页的「先打首领」开关现在一直摆着，排队和单刷都听它的，不想自动打就关掉']],
  ['0.185.0','2026-12-27',['控制改弱：冰封、倒地让妖兽停手的时间从 4 秒减到 1.2 秒；寒气每层让妖兽出手慢 8% 改成 4%，失衡每层 10% 改成 3%；冰封过后妖兽有 5 秒不会再被冻住（原来 2 秒），首领、妖王一样。水修、腿修会比以前更吃丹，打首领多备几颗','铭刻的保命部分跟着减：水、腿铭刻加的冰封、倒地时长各 0.05 秒，多叠寒气、缩倒地抗性的几率减半；土铭刻给护盾加的量减到很少，三件土共鸣的护盾效果 +25% 改成 +2%；水五件共鸣的解冻迟缓 40% 改成 10%。九件铭满的水修、腿修、土修都会更吃丹','伤害补回来：水法、腿法抬高，五件共鸣的本路伤害水 +21%、腿 +23%、土 +5%（原来 10%、4%、没有），筑基、化神的法武兼修也抬了一点；各路斩妖和打首领的快慢和以前差不多或更快','灵兽冰魄冻住妖兽的时间跟着变短，改成每下都叠一层寒气，护主的本事和别的防守灵兽持平']],
  ['0.184.4','2026-12-27',['妖宝和高级法宝穿在身上保持自己的颜色，不再跟着法衣变色；普通法宝照旧和法衣一个色调']],
  ['0.184.3','2026-12-27',['六件斩妖用的器具改了名字、说明和图标，不再像炼体的：剔骨刀加掉落，骨哨、捕网、猎叉、缚妖索、困妖笼加斩妖双倍。效果、方子、次数、售价都没变，手上和加成格里的存货照旧用','器具的图标角上多了用途小标：炼体、神识、斩妖一眼分清，指上去看说明；炼器页、储物袋的「器具」分类也写明了三种用途']],
  ['0.184.2','2026-12-27',['炼法、炼体、神识五个境界服的丹、点的香和关隘用品，材料里除了妖丹不再要妖兽掉落：引灵丹去掉豹筋，定神丹去掉灵羽，兽骨丹去掉妖骨，开窍丹、入定香去掉蛇胆，后面境界的同类一样去掉','少打的那份妖兽从单颗经验、制作经验和卖价里折掉，几种练法的快慢比例不变；手里的旧丹按经验折成更多颗，总经验不变','二阶到五阶妖血改用来炼灵兽丹、育灵丹、化形丹、万兽丹，幽磷改点青磷魂灯，蜥骨改画入渊令']],
  ['0.184.1','2026-12-27',['每秒伤害、伤害图和「自动排招」不再看眼前是哪只妖兽：一律打不分五行的木桩，防御和出手快慢取本境界妖兽的中间值，换了妖兽数字不变，也不用再排一次。蓝量图、战意图跟着用木桩，气血图照旧按你选的妖兽算']],
  ['0.184.0','2026-12-27',['基础战法移出出招顺序，单独选一种：灵力或战意不够放下一招时自动打它，一招没排就一直打它。老存档里排得最多的那一招留下，法术武技的先后不变','基础战法不再耗灵力，也不再上灼烧、寒气、中毒、护盾这些状态，不攒拳掌腿剑的招式状态；青木刺、万木刺和水、土、火、四门武修的伤害跟着重标，九路强弱大体和以前一样','招式配置里多了「自动排招」：对着眼前的对手把学会的招试打一遍，几秒后换上每秒伤害最高的一套，可以撤回']],
  ['0.183.0','2026-12-26',['伤害图、气血图、蓝量图、战意图从斩妖页的「招式配置」搬到「战况」，边打边能看；招式、秘境、妖王几页照旧','「战况」最下面的「伤害统计」修好了：打斗时「本场」一直写着「暂无数据」，现在会跟着战斗跳，各类伤害的占比条也回来了']],
  ['0.182.1','2026-12-26',['炼丹页「神识」「炼法」两组换了先后：同一境界里先排平时服的丹（清心丹、凝神丹等），过关隘才用的入定香、守一香、开窍丹、通窍丹排在后面，和神识页、炼法页一致']],
  ['0.182.0','2026-12-26',['炼法符、炼体器具、魂灯换了效果：不再是几率不耗丹，改成对应修行的经验 +18%～+37%，和其他经验加成相乘；每点经验用掉的丹和以前差不多，还省下了少做几次的时间','不耗材料的练法也用得上了，同样做一次扣一次；关隘用不上，练到本境界上限后也不再扣次数']],
  ['0.181.0','2026-12-26',['点出招顺序里的一招，弹出完整的招式详情：伤害、实战平均、占全部伤害、出手用时、耗灵力或战意、命中、克制，和前后招怎么相生相克，破绽或专精，招牌状态，熟练度几层给什么，伤害由哪些来源组成','左移、右移、再排一次、换招、拿掉都搬进了这个窗口；上面一排小图标点一下就换着看别的招。原来挡住旁边招式的悬停小窗去掉了','战斗里点那一排招式，看到的也是同一份详情']],  ['0.180.1','2026-12-26',['制符页把纸墨排到最前面：先做纸和墨，再画符']],
  ['0.180.0','2026-12-26',['新增「战斗上手」：伤害图、蓝量图或战意图、气血图怎么看，元素链、破绽、辅助法术、铭刻怎么用，第一次用得上时一段一段教，每段一到三步。老存档也有，不想看就点「不用教」','说明贴在要看的图和要点的格子旁边，要点的格子会亮；蓝量图那步会按你现在的顺序写明第几秒开始不够、卡在哪一招','在招式页改出招顺序，也会显示每秒伤害的升降和换之前的虚线']],
  ['0.179.0','2026-12-26',['招式配置里多了气血图：照现在的出招顺序打选中的妖兽一分钟，看气血怎么掉、怎么回，和伤害图、蓝量图、战意图上下对齐','图上标出吃丹线、每次服丹和倒下的时刻，旁边写明最低剩几成、会不会倒下、打赢用时、每秒掉血、吃几颗丹；换了顺序会留着旧曲线对比','招式页问号里补了一条四张图怎么看']],
  ['0.178.0','2026-12-26',['元婴首领玄武真灵、化神首领天魔尊更耐打：气血分别多四成半和六成，圆满时一场多打十秒上下。攻击、机制、掉落、经验、灵石都没变','练满本境界、带二十颗疗伤丹，九路都还稳赢；秘境里的首领、宗门对手、灵兽都不受影响']],
  ['0.177.0','2026-12-26',['武修变强：同样圆满，元婴的拳、掌、腿、剑打首领每秒伤害多五成到近一倍，刷怪多四成到八成；化神打首领多四成半到九成半，刷怪多四成到八成。打首领、刷怪都追平了五系法术','炼气的掌、腿多四成到五成多；筑基的拳、腿、剑多两成半到近五成，掌打首领多近三成、刷怪多两成多；金丹的拳、腿、剑多两成半到五成','水法每个境界都变强：炼气约三成，筑基四成，金丹五成，元婴两成半，化神一成半','土法筑基多近四成，元婴多两成半；木法金丹多三成上下；火法筑基多一成多到两成，炼气、元婴小涨。金法和各境界原来最强的一路不动，没有一路调低','最强的四门纯体和最强的五行纯法，现在只差一成上下（以前元婴、化神差三到四成）','体法兼修跟着重调：金丹比最强的纯修高一成左右，元婴高一成半多，化神高近两成。元婴金系混拳的长排法打首领略弱两三个点']],
  ['0.176.0','2026-12-26',['体法兼修变强：同境界练满，最好的兼修排法比最好的纯修排法，金丹高一成、元婴高一成多、化神高两成左右，刷怪和打首领都是；以前金丹持平，元婴、化神只高几个百分点','取消「炼体炼法相差十级以内才算兼修」：不再有练着练着突然变弱的一级，两门差几级都一样，另一路占的出手时间越多，兼修的底子越足','取消兼修时法术多耗近一倍灵力的规矩，兼修和纯法同价','筑基打首领的兼修原来高出两成多，收到一成多；纯法、纯体、单修的数值都没动','筑基时两门等级差得多的兼修角色，打首领可能比以前弱一成多：把落后的一门练上来，或把它的招从出招顺序里拿掉']],
  ['0.175.0','2026-12-26',['玉简「修行指南」补上出招、流派、铭刻与共鸣、战败四段，每条带图标，只写当前境界碰得到的','斩妖页「招式配置」旁多了问号，和招式页同一份说明；说明里补上招位、错位、战法、垫手、辅助法术','入门第 14 步改成亲手排一招进出招顺序，能排的空格会亮','问号里的说明有大改时，看过旧版的人会再亮一次；这次招式页和法宝囊的问号会亮']],
  ['0.174.0','2026-12-26',['基础战法不再限制数量：出招顺序里想排几招就排几招，不占法位和武位，炼气起就这样。以前标灰、没出手的战法会直接开始出手']],
  ['0.172.0','2026-12-26',['新增五十件特殊装备，每个大境界十件，每件一条固定效果，按流派分：单系、元素链、单门、破绽、兼修。出招顺序对上那个流派才起效，法宝囊里那件的流派小签会亮','来路都写在明处：炼器、击败首领（第一次必得一件，另一件最迟第五次）、首次击败妖王、首次通关秘境、宗门宝库、奇缘。灵石买不到；早就做到过的，读档时补给你','九个部位都能铭你会的任意一路，不再按部位分法武；每个部位加的那一样好处不变','共鸣分成法术、武技两边，各算各的，可以同时有：同一路三件、五件，或者铭三种以上不同的系（门）换成五行共鸣、四门共鸣，自动取强的','九路的三件、五件共鸣重新拉平：以前最强的掌和最弱的水差一倍，现在五件都在三成上下','炼气多了两段奇缘：「崖上采药人」「山中老猎户」','九件各铭一路、九路齐全时「法武齐鸣」，全部伤害 +15%','法术灵耗上调：炼法关隘全过的人以前几乎不缺灵力，纯法刷怪比武修快两三成，现在拉回一样快。过完关隘的纯法会觉得慢一些，化神慢约三成','卖珍藏会先问一句']],
  ['0.171.0','2026-12-26',['有哪系灵根、哪门根骨，才能用哪一路的招：没有的标「未通」、留着不出手，用通脉或引灵补上就通了；不入系不入门的通用招照常','元素链：排两系以上的法术，换一系出手就接一环，每环后面的法术更痛 4%，顺着相生（金水木火土）接的一环加倍；相克的两系相接，那一招必定暴击','五系顺着相生接满一圈，补一击「五行圆转」，然后从头再接','破绽：排两门以上的武技，妖兽 12 秒里挨过的门数越多，武技越痛：两门 +8%、三门 +16%、四门 +25%，和先后无关','只练一系或一门的有「专精」：招牌状态每次多叠一层，层数上限高两层','五招辅助法术，不耗灵力，照样接环，一轮只能各排一次：回灵诀回灵力、锐金诀让后几招更快更省、回春诀回气血、厚土诀凝护盾、助燃诀让后几招更痛。过炼法「通脉」关悟出自己灵根的那几招，过「筑脉」关补齐其余','战法可以在顺序里放好几招，每招可以不同：战法位两个起，到化神六个。法术类战法的威力调低一些，不再比正经法术还痛','新学的通用招、别系别门的招不会再自动插进你的顺序，要自己排','排招的地方多一张「伤害图」：每次出手一根柱，越高越痛，和蓝量图、战意图上下对齐','排招的地方多了五行环、破绽图标、每秒伤害推算和每招占比，换了顺序会写出比原来增减多少，两张图上留着原来的曲线；「按相生排」一键把法术排顺','补齐灵根根骨用的通脉、引灵材料，每份从 40 减到 16']],
  ['0.170.0','2026-12-26',['收服灵兽只能靠御兽符：采集、炼丹、炼器、制符、布阵、灵田时不再有灵兽自己跟来','秘境宝箱后偶尔窜出的幼崽要用一张对应境界的御兽符收下，身上没有符它就跑了','通灵兽蛋孵化时也要用一张对应境界的御兽符，选妖兽的窗口写明用哪张、还有几张','来世身份「万兽亲和」开局改为带一阶御兽符 ×3，不再直接带一只黑风妖狼','已有的灵兽都保留']],
  ['0.169.0','2026-12-26',['战斗改成按你排的顺序出招：招式没有冷却了，从左到右一招一招放，放完一招等它的「出手用时」走完，就轮到下一招，一轮放完从头再来','招位分三种：法位跟着炼法长，武位跟着炼体长，都是两个起，每过一个境界的等级段多一个，到化神各六个；另有一个基础战法位','基础战法也是顺序里的一招，自己决定放哪儿，不排就不打；同一招可以排好几次','错位：法位用完了，可以拿两个空的武位放一招法术，反过来也行；还排不下的招标灰，留着不出手','灵力或战意不够放这一招时，用普通攻击垫一下，顺序停在原处，攒够了再放','「招式配置」和「招式」页的招式换成一排带图标和用时的格子，拖动换先后（手机按住再拖），点一下可左右移、再排一次、换招、拿掉；下面写着一轮用时、每秒耗灵、放得出多少','招式配置下面有蓝量图和战意图：照现在的顺序开打，一分钟里灵力、战意怎么变，什么时候不够，哪几次要垫手，悬停看每一招','斩妖页下面那排招式，亮起的是下一招，填满就出手','原来缩短冷却的功法、铭刻，按同样的数值改成缩短出手用时；法术耗灵跟着炼法慢慢涨，五系伤害、兼修系数和武技战意消耗都按新打法重新量过','老存档：原来的招照原来的次序排好，基础战法排在最后，配装方案也一样']],
  ['0.168.0','2026-12-25',['设目标弹窗（卡片右上角的 ⏱）换成图标卡；「练到某级」用滑块任选等级，马上写出还要做几次、大约多久、材料够不够，也能选「大圆满」「本境圆满」','场景左下的效率框多了一行「到某级」，点加减换等级，次数跟着变；和弹窗选的是同一个等级','次数和时间算上了途中熟练度涨上去后变快，也扣掉了帮手分担的经验，比以前准；挂机队列里练等级的一项也写出还要几次']],
  ['0.167.0','2026-12-25',['制符、布阵、傀儡、御兽、法宝囊和四门修行的分类也理顺了：每格有图标和件数，可再按境界筛','法宝囊多了「珍藏」一格，选了兵器可再按九路筛；安神香归到「燃香」']],
  ['0.166.0','2026-12-25',['炼丹、炼器、储物袋、功法、招式五页分类理顺：两排筛选、每格有图标，件数随选择变化','炼丹、储物袋、炼器可再按境界或部位筛；功法归成五类，上限写成进度条；招式按五系四门筛']],
  ['0.165.0','2026-12-25',['炼法符、炼体器具、魂灯换了效果：不再缩短间隔，改成做一次有 15%～27% 几率不耗丹（神识是丹香）。练级大半时间花在备丹上，连备料算整体快约 11%～25%，原来只有 0.1%～1%','不耗材料的练法和关隘用不上这几样，也不会白扣次数','斩妖用的符和器具不再加伤害、气血，改成多得收获：引雷符等四种符，斩妖修为和神识 +25%～+40%；玄铁负重衣、砂轮、淬脉环、磨盘，掉落 +12%～+24%；兽骨桩和各种重甲宝甲，斩妖双倍 +15%～+30%','配方、次数、加成格都不变，手上的存货直接按新效果用']],
  ['0.164.0','2026-12-25',['神识有自己的加成用品了：魂灯，炼器制，每个境界一盏，用本境界的妖魂和锭。放进神识页的加成格，神识间隔 -5% ～ -9%，一盏管 200 次','神识从炼气就开放，不用等筑基；安神香、清心丹、定神丹、入定香、守一香和第一盏魂灯炼气就能做','安神香、入定香、守一香改用野外采得到的凝露草、青叶草、安神草；静心兰改给兽丹用，聚气丹的凝露草换成青叶草','限时的加成全部改成按次数：炼法符、聚灵符 100 次，炼体器具 350 次，斩妖用的符和器具 300 只；悟道茶、神行符、丰穰符、五系丹、聚宝香、炉心丹、赤河丹、通灵丹也一样','做一次扣一次，斩妖打完一只扣一次，闲着不扣；单次超过 10 秒的动作每 10 秒扣一次','还剩多少次，看各技艺页的加成格、斩妖的「加成」「药效」和右栏「同时在做」','直接服用的丹药和符，只在你本人做对应的事时起效','清心丹只留作神识练法的用料，不能再单独服用；神识间隔改由魂灯加','老存档里没用完的加成，按每 3 秒一次换成次数，只多不少']],
  ['0.163.0','2026-12-25',['战败有画面了：人物倒地，场景暗下来，盖一个「败」字，旁边是小战报：败给谁、它还剩多少气血、致命的一下、撑了多久','战败时，对手会夺走你身上随机一个部位的法宝；抽到空部位就没事，同时最多丢一件','斩了那只妖兽就能夺回，自动穿回去，祭炼、铭刻都在','斩妖、首领、妖王、秘境都算；渡劫、宗门战、论道、奇缘、夺传承不夺法宝','离线时照样算，出关窗口会写败了几次、被夺和夺回了什么']],
  ['0.162.0','2026-12-25',['九路刷怪快慢拉平：五系法术、四门武技同境界斩妖的速度，最快的一路原来比最慢的快五成到一倍半，现在快一成到四成','金丹的火、木、土、金四系法术原来偏快，收回来一些；筑基起的拳、掌、剑、腿原来大多偏慢，提上去；突破后伤害反而变低的几处也补平了。打同阶首领的快慢也跟着靠近，妖兽和首领的数值没有动','炼气的拳、金法略慢，腿、剑略快','分神香卖价 1635 改为 1500：不让炼它卖钱比同境界斩妖更赚']],
  ['0.161.0','2026-12-25',['妖兽不再分「轻松」「苦战」：一张图八只排成一条上坡，从前到后一只比一只强，同一处的两只差不多强。筑基起每张图最前面一处照顾刚破境的人，更好打；其余地方原来轻松的那只明显变难，难的那只和从前一样；首领、妖王、秘境不变','原来轻松的妖兽打得慢了，每只给得更多：灵石、经验、妖丹、妖宝都按用时补足，第二处起独有材料和皮血骨魂掉率三成改五成、每只修为和神识多八成','妖兽研究统一斩 80 只圆满，以前斩的都算数','每只普通妖兽都有对症的手段','疗伤丹用尽或连败三次，退回上一处；缺丹要等气血掉到吃丹线下或败过一场才退，打得动就一直打。退下来还是老败，就再退一处','斩妖页改用图标：首领是王冠，时钟是几秒一只，丹瓶是每小时耗丹，地点小景上亮几格就是适合第几个小阶段，说明都在悬停里']],
  ['0.160.0','2026-12-25',['炼法、炼体每个境界都服丹：炼法筑基到化神新增 12 种丹（凝元丹、蕴灵丹、引雷丹等），炼体炼气到化神新增 15 种丹（铜皮丹、壮骨丹、兽骨丹等），每个境界三样，丹方都在「炼丹」里，材料都在本境界','原来炼法吃的符、炼体吃的器具改成一段时间的加成：引气符一类让炼法间隔缩短，铜砂袋一类让炼体间隔缩短，引雷符一类加法术伤害，兽骨桩一类加武技伤害，玄铁负重衣一类加气血；手里的旧货直接能用','新增「加成格」：炼法、炼体、修炼、斩妖页各有几格，放上一样就自动用，做这件事时才计时，用完自动续，闭关也一样；同一格同时只起一件，渡劫时不算','制符从炼气就能学，新增一级的清气符；火弹符、金光符、神行符、火鸦符、护法符炼气就能画','丙火亲和丹、先天八卦阵盘、天地大阵盘各换了一样材料，让每种灵草都有去处']],
  ['0.158.0','2026-12-25',['十门生活系统（采集四门、百艺五门、御兽）都吃三类加成：动作间隔更短、双倍、收获量更多；间隔和收获量都有固定值（每次 -0.10 秒、+几件）和百分比两种，都没有上限','灵感四档改成：每次 -0.10 秒（灵田 -10 秒）、间隔 -3%、双倍 +5%、收获量 +5% 且低于当前境界的产物每次多一点；修炼、炼体、炼法、神识的第三档改成间隔 -3%','一批经验加成换成这三类：静心、小周天、百草、丹火、九转丹火阵盘，清心丹，六部感悟功法，炼体与神识的三道关隘，三条大道的后段，灵瞳、天生神力，乾坤阵盘、万兽图录','新增丰穰符（制符 30 级，10 分钟采集收获量 +20%）和聚宝香（炼丹 50 级，10 分钟斩妖双倍 +20%）；灵蛇珠、道果「广结善缘」改成斩妖双倍','原来不起作用的补上了：灵田吃速度和双倍，炼法宝、造傀儡能出双份，灵兽副产物吃双倍和收获量','页头徽章、动作卡、灵田都写出每次几件、几秒；悬停能看每一份从哪来，灵感条悬停能看四档各给什么','安神香卖价 24 改 23，凝婴丹卖价 1330 改 1100（坊市买价不变）']],
  ['0.157.0','2026-12-25',['技艺五项数值各有图标：动作时间、双倍、收获量、经验、熟练度；动作卡、悬停、效率表都用同一套','技艺页头多了一排徽章，写着动作时间、双倍、收获量、经验现在各加了多少，没有加成的灰着；悬停能看每一份从哪来','「熟稔」改回「熟练度」，数值不变']],
  ['0.156.1','2026-12-25',['法宝囊里每件法宝的按钮排成整齐的格子：升品、升阶、祭炼、铭刻、卖各占固定一格，装备/卸下在最下面单独一行，上下对齐，不再参差换行','铭刻下拉不再被截断，直接看得到铭的是哪一路；花费改用图标，说明和完整名字在悬停里。做不了的格子写「已满」或变暗']],
  ['0.156.0','2026-12-24',['斩妖的门槛改看「最大一击」：野外苦战妖兽和首领的最大一击低于你的吃丹线，带够疗伤丹就能一直打；高过吃丹线，随时可能被一下打死。属性越高，打得越快、越省丹','每只妖兽的按钮上多了一条「最大一击」：绿的稳，红的险；悬停看它的最大一击和你的吃丹线各是多少','提高气血、防御、减伤都能过线：炼体、修炼、法衣、妖兽研究都有用','疗伤丹改成一口气吃到回到吃丹线以上，不再一次只吃一颗；吃丹线最高可设气血的 40%','五个境界第二处以后的苦战妖兽和首领攻击重定：平时打得轻，十次里约有四次重击打满；首领蓄力大招必是最大一击','秘境、妖王里的妖兽攻击不变','四阶妖元丹卖价 1600 降到 1230、化神丹 2580 降到 2180：元婴妖兽难打了，卖丹不能反而比斩妖赚']],
  ['0.155.0','2026-12-24',['四处地点和境界内的小阶段对齐：第一处对刚破境，第二处对中期，第三处对后期，第四处和首领对圆满。刚破境穿旧装，基本打不过第二处以后的苦战妖兽；修到那一段、换上本境界的法宝，备着疗伤丹能打过','五张图的苦战妖兽气血、攻击大幅提高（多数是原来的两倍上下），轻松妖兽小幅提高','五个首领气血提到 2.3～4.4 倍，攻击提到 3～4.4 倍，圆满时打也要吃几颗疗伤丹','变难的妖兽和首领，经验和灵石按多花的时间一起提高；妖丹和材料掉落不变','秘境里的妖兽和首领不变，仍是原来的难度']],
  ['0.154.0','2026-12-24',['护身符的护盾改成每下替你挡一半伤害，另一半照样掉气血：以前全额挡、破了就补，带着同境界最好的护身符，打耗丹妖兽几乎不掉血','一张护身符因此能多撑一倍左右的挨打，用得更省；法术、灵兽和吸血凝成的护盾、渡劫时的护身符都不变','丹鼎谷「丹火淬体」每层再加全部伤害 +1%，满层气血 +10%、全部伤害 +5%','战斗状态里护身符单独成一格，悬停能看还能挡多少']],
  ['0.153.0','2026-12-24',['宗门专属玩法全部改成战斗加成；老存档的宗门进度都保留','丹鼎谷「丹方参悟」改为「丹火淬体」：全部丹方共用一份进度，每层气血 +2%，满层 +10%；不再减炸炉、省料、多出丹','青岚宗「三峰轮修」：丹峰每层丹药效果 +4%，阵峰每层减伤 +0.50%，三峰同修每层全部伤害 +0.50%，剑峰不变；不再加炼丹、布阵和全部经验','万符门「符文研究」：制符双倍和神识经验换成法术伤害，满层共 +10%','血河宗新增「血河掌势」：用掌法斩妖积累，每层掌法伤害 +2%，满层 +10%','天剑阁剑冢、御灵山灵兽契约不变','老存档的丹方心得合成一份，层数不低于原来练得最深的那张丹方']],
  ['0.152.0','2026-12-24',['神识不再减少炸炉，改成炼丹双倍收获：神识每级让炼丹双倍 +0.06%，99 级 +5.94%；炼丹等级很高、已经不炸炉时照样有用','神识关隘「凝神」的炸炉减免 10% 改成炼丹双倍 +2%，已破关的自动换过来','炸炉只由炼丹等级、熟稔和专门减炸炉的法宝、师承来减，熟稔的效果不变','修正：成就「丹痴」说炸炉返还一半材料，丹方里只用 1 份的材料却从来不返；现在按一半的几率返还']],
  ['0.151.0','2026-12-24',['同境界打怪都有战损：轻松的妖兽也会掉血，苦战的要备疗伤丹；高出一个境界再回头打才轻松','每张图四处地方越往后越难：第一处照刚破境定，最后一处照境界圆满定','野外的普通妖兽每下至少打出攻击的六成；首领、妖王和秘境里的对手稳定在四成到六成半','防御改成按比例减伤，越高减得越多，但减不到零；悬停防御能看到现在减多少','每斩一只野外普通妖兽，调息回 8% 气血','腿法踢倒之后，抗性从 3 秒改为 5 秒','变慢的妖兽，每只给的经验和灵石跟着加；第一处变快的妖兽，经验、灵石和掉落跟着减','秘境、首领、妖王的气血攻击不变']],
  ['0.150.0','2026-12-24',['炼气到元婴的耗丹妖兽攻击更高，金丹、元婴的气血也更高；到了境界中段，打它们真的要备疗伤丹','九尾狐王、白骨魔将、炎龙、玄武真灵更耐打、出手更重，境界中段一场约 28 秒；天魔尊和五只妖王不变','化神的耗丹妖兽小幅加强；山魈不变','变慢的妖兽，每只给的经验和灵石跟着增加']],
  ['0.149.0','2026-12-24',['人物的朝向由动作定：斩妖、出征、采集、炼器、打桩、对着灵兽时整个人侧过身去，露侧脸；打坐、举重物、待命、渡劫时是正脸，两只眼睛都看得见','全身装备跟着朝向换画法：十二顶头盔发冠各有正面和侧面，法衣、袖子、披风、靴子、项饰、法器、手套胫甲侧身时都转过去，披风搭在背后']],
  ['0.148.0','2026-12-24',['火弹符、金光符、神行符、火鸦符、雷火符、铁布符、五雷正法符、庚金剑符、九天雷符、不动明王符、金刚不坏符、斩仙符这 12 种符以前既不用纸也不用墨，现在每张加 1 张本境界的符纸，卖价跟着加上一张纸的钱','已经画好的符照旧能用，符的效果不变']],
  ['0.147.0','2026-12-24',['筑基期丹药卖价提到材料价的 1.5～1.7 倍，炼成丹比直接卖材料多：回元丹 46 升到 75，紫府丹 39 到 82，二阶妖元丹 180 到 240，其余同样上调；坊市买价跟着涨','部分丹药卖价下调，连采带炼卖丹每小时不再多过同阶斩妖：血菩丹 1800 降到 159，九窍丹 9000 降到 534，青岚养元丹 1.08 万降到 636，龙血淬体丹 1500 降到 540，化神丹 5000 降到 2580，另有安神香、筑基丹等 8 种','筑基丹、凝婴丹、化神丹在坊市的买价不变']],
  ['0.146.0','2026-12-24',['斩妖、秘境、妖王的战况里能看到双方命中率：你的法术、武技打中它的几率，克制它的那一系单列一条；它打中你的几率。悬停或长按看由哪些来源组成','修正：闪开与挨打原来各算一次，有时挨了打却拿闪避的战意；现在只算一次，闪开得 12 战意，挨打得 8。命中率本身没有变']],
  ['0.145.2','2026-12-24',['戴的头盔和发冠画对位置：玄铁冠罩住整个头顶、盔沿压在额上、护颊在两侧，不再顶在头发上面；其余十一顶发冠放宽，箍在发际，不遮眼睛','人物身上的衣冠、袖子、披风、靴子和手里的兵器都不再描黑边；法宝囊里的图标不变']],
  ['0.145.1','2026-12-24',['修复坐骑在秘境里反而拖慢赶路：换下一只妖兽的间隔原本 1.20 秒，骑灵兽阶坐骑现为 0.53 秒（之前 2.70 秒），骑神兽阶现为 0.40 秒（之前 3.60 秒）','灵兽的职责下拉写明各自管什么：出战是助战、挡伤、发动特技；坐骑是秘境赶路、带队办差更快，不参战。御兽页也写出坐骑位置数','坐骑到金丹才用得上，之前不再列出这个职责；外务堂按坐骑写出真实的办差时间，灵兽悬停能看到骑它快多少']],
  ['0.145.0','2026-12-24',['炼气期妖兽掉的灵石提到约三倍：山魈 3～6、铁背野猪 3～18、赤焰狐 3～9、竹影蛇 6～24、黑风妖狼 3～12、石甲龟 6～30、赤瞳豹 3～15、青翼妖禽 8～35；九尾狐王不变','炼气期丹药卖得更贵，约为材料价的 1.5～1.7 倍，算上炸炉也不亏：回春丹 8 升到 10，纳气散 13 到 20，聚气丹 12 到 24，兽丹 30 到 59，引灵丹 49 到 83，通窍丹 67 到 120，其余炼气丹同样上调；坊市买这些丹的价钱跟着涨','啸月狼王的引子随收入改为 1500 灵石，仍约合半小时斩妖所得']],
  ['0.144.2','2026-12-24',['妖王引子改用本境界的妖材，在它所在的地图就能凑齐：九霄雷鹏的一阶妖骨换成三阶妖骨，万魂之主的二阶妖魂换成四阶妖魂，三足金乌的一阶妖骨换成五阶妖骨，都还是 20 个']],
  ['0.144.1','2026-12-24',['妖王引子要的灵石降低：啸月狼王 5700 降到 500，覆海蛟王 3.60 万降到 1.20 万，九霄雷鹏 8.25 万降到 2.70 万，万魂之主 19.10 万降到 7.50 万，三足金乌 88.50 万降到 15.00 万，约合同阶斩妖半小时到手的灵石；妖兽材料和首领信物不变']],
  ['0.144.0','2026-12-24',["挂机队列里能排「斩妖」了：它自动连到斩妖页的战斗队列，轮到时把那条队列斩一轮，斩完接着炼丹、炼器，离线也算", "战斗队列标题旁点「连到挂机队列」，或点妖兽右上角 ⏱ 选「随挂机队列斩」，都会排上这一项", "挂机队列做完后「回到原来的事」不再误记成最后斩的那只妖兽", "页面在后台挂了一阵再切回来，不再因为补画攒下的飘字而卡住"]],
  ['0.143.0','2026-12-24',['去掉回灵丹系列：回灵散、玄灵丹、灵泉露、太清玉液、琼浆玉露不再炼制，斗法和渡劫都不用再备它们。手里的旧丹留着，可以卖掉；五个配方的熟稔转给同级的丹','战斗中每秒自己回灵力上限的 15%（原来 11%）。法修刷怪和从前带着丹时差不多快；灵力仍有限制，不配省灵的功法和铭刻时，筑基以后的法术大约放得出八成多','渡劫时每秒回灵从上限的 1% 提到 3%；金丹小劫最高档的雷减一成四，元婴天劫三档的雷减 2%、8%、12%','游魂、阴魂、幽泉灵、影魔、梦魇的对症配件由回灵丹换成防御符，同样减伤 15%','斩妖页自动使用、招式配置、渡劫准备、灵力收支里的回灵丹都去掉；第一次败给阴魂捡到的改为太乙护身符 ×5']],
  ['0.142.0','2026-12-24',['得到功法、招式、玉简、器谱丹方、妖宝珍藏、灵兽、精魄灵髓、首领材料、奇缘、成就这些要紧东西时，右下角弹出一张卡片：是什么、有什么用，点一下就去看；几秒后自己收起，不挡操作，鼠标停着就不收','一次得了好几样会并成一张；同一样东西十分钟内再得到不重复弹；普通材料不弹','右栏「消息」旁多了「获得」：最近 80 样要紧所得都在，写着从哪来、什么时候得的','离线回来的「出关」单子把要紧所得排在最前面；页面挂在后台时几段结算并成一份','妖宝、器谱、至宝图谱原来的弹窗改成卡片，不再打断操作；珍藏第一次到手仍是大图','不想看可以在「玉简」里关掉获得提示']],
  ['0.141.2','2026-12-24',["战斗队列多了「先打首领」开关（默认开）：正在斩的地方首领一现身就先去打它，打完回来接着数；队列里正好也排着这只首领就一并算上", "打输的首领这一轮先不再去，不会死磕；点「开始」会重新试"]],
  ['0.141.1','2026-12-24',['修正：游戏页放在后台时，出关窗口总写「闭关了 1 分钟」。现在回到页面时报这一趟的总时长和全部收获；收益本来就没少算','电脑睡眠的时间也算进闭关']],
  ['0.141.0','2026-12-24',["斩妖页顶上多了一条「战斗队列」：依次斩哪些妖兽、各斩多少，做满一项自动斩下一项，离线也算；最多 8 项，可调先后、暂停，斩完后可选接着斩、从头再来、停手或打坐", "每只妖兽右上角多了 ⏱：选斩几只、研究到哪一层、凑多少材料，或斩首领几次；首领没现身会先在本地斩妖引它出来", "打不过的（连败三次、疗伤丹用尽、首领战败）先标记跳过，接着斩下一只，不会卡住", "战斗队列和右栏的挂机队列各排各的：战斗队列在跑时，挂机队列等它斩完再接着做；去做别的事时战斗队列停下，进度留着；秘境和妖王战不会被打断"]],
  ['0.140.0','2026-12-24',['妖兽研究要的次数大减：好打的普通妖兽斩 120 只圆满（原 1500），难打的 80 只，首领 10 次（原 100）；每层对该妖兽的效果不变','普通妖兽每种圆满的全局斩妖伤害由 +1% 改为 +0.4%；以前斩的都算数，已经圆满的加成不会变少']],
  ['0.139.1','2026-12-24',['举重物的炼体动作重画手臂：举鼎、负铜砂袋、着玄铁负重衣、披星辰重甲时，两臂从肩头举起、肘部弯曲，双手稳稳托住重物，不再挡脸，也不再多出一对垂着的袖子']],
  ['0.139.0','2026-12-24',["全部界面按境界显示：现在用不上、做不了、得不到的东西一律不写，不再灰着摆出来，也不提前写「某某期开放」；突破后自然出现", "根骨灵根：炼气期没有这一页，体质、圆满、换门到金丹才出现，混沌灵根与先天道体到化神才出现", "招式配置、坊市、功法、宗门、洞府、见闻录、角色面板、物品说明和悬停一并照此处理，炼气期坊市不再卖用不上的玉简和灵种", "已经得到过的照常显示：手上的物品法宝、前世图鉴、成就和老存档里的培养都不受影响"]],
  ['0.138.0','2026-12-24',["妖皮、妖血、妖骨不再只有一种妖兽掉：每个境界的兽类都掉本阶的妖皮、妖血、妖骨，灵体、骷髅、傀和魔掉本阶妖魂，几率各三成","首领必得本阶妖材各 3 份，妖王每次必得各 10 份","防具改用本阶妖皮，佩、戒、护腕这类饰物改用本阶妖骨，炼体关隘的针和钉加本阶妖血，镇魂香、定念香、分神香改用本阶妖魂","每种妖兽仍有一样独有材料。山魈、赤焰狐、黑风妖狼、游魂换成新的：山魈毛（一阶御兽符）、狐尾毫（游山令）、狼牙（啸月狼牙坠）、幽磷（通脉符）","新增物品 19 样；一阶妖皮、妖血、妖骨来得容易了，售价降到每份 2 灵石"]],
  ['0.137.1','2026-12-24',["「根骨灵根」页重新排齐：同排卡片一样高，进度、材料、按钮都在同一条线上；材料来处与数量各占一行","淬骨（提纯）和圆满能同时做时，卡上只显示一步，标题右边可以切换"]],
  ['0.137.0','2026-12-24',["炼体、炼法最高档的器材加入本境界妖丹：兽骨桩、星辰重甲、庚金战甲、神石宝甲、鸿蒙宝甲每件加 2 颗，引灵丹、引雷符、焚天符、玄冥符、镇魔符每件加 1 颗", "这些器材的单次修行经验和制作经验同步提高（约 12%～19%），算上备料，练法快慢的比例不变", "每境界最后一道炼体、炼法关隘的器材各加 3 颗本境界妖丹（乌金锻骨锤、通窍丹等十样），每道关隘只用一次", "以上器材的售价随材料提高，但不高过材料本身的价钱；已做好的器材照常使用"]],
  ['0.136.0','2026-12-24',["左栏「修行」下新开「根骨灵根」页，分灵根、根骨、体质三签；原来在炼体页底部和灵根弹窗里的培养都搬到这里","每系灵根、每门根骨一张卡：四格进度，写明眼下这一步缺什么、去哪里得，精魄和灵髓不够可当场用灵材换","五行亲和移到各系灵根卡上，百艺体质单独一签；修炼、炼体、炼法页留了跳转","只改界面，花费、条件和加成都没变"]],
  ['0.135.2','2026-12-24',["斩了首领，会自动回去刷打首领之前正在刷的那只妖兽，再斩满 30 只又自动去打首领，如此循环（以前总是换成本地最靠后的轻松妖兽）", "打首领前没在本地刷妖兽（比如打坐时直接点首领），或那只已打不了，才换成本地最靠后的轻松妖兽", "队列里排了首领而首领还没现身时，也接着刷你正在刷的那只来引它"]],
  ['0.135.1','2026-12-24',["炼气期技艺不再一下子满级：炼丹、炼器、炼体、炼法 1～20 级的动作单次经验减少，从 1 练到 20 连备料要 40～55 分钟（以前 23～40 分钟）", "制符、布阵 1～20 级同样放慢，连备料约 32 分钟", "傀儡术各级单次经验大幅提高，练满一段的用时和炼丹、炼器相近", "已有的等级和经验不变，采集、修炼、神识、御兽和其他技艺 21 级以后不动", "修好鼠标停着看说明时，页面在最底下偶尔自己收起"]],
  ['0.135.0','2026-12-24',["熟稔改成独立的经验值，和技艺经验一样，不再按做过几次算：每个动作做一次加若干熟稔经验，越高级、越费时的给得越多，攒够就升级，上限从 30 级提到 99 级","技艺到了本境界的上限（20、40、60、80、99 级）以后，多出来的经验不再浪费，自动转成正在做的那个动作的熟稔经验；帮手和离线做的也算","前 30 级每级好处不变（用时少 0.50%，炼丹炸炉少 1.50%），30 级以后每级用时再少 0.07%，炸炉再少 0.15%；99 级一共用时少 19.83%，炸炉少 55.35%","老存档做过的次数都折成了熟稔经验，等级只升不降"]],
  ['0.134.1','2026-12-23',["一阶防具（青云袍、青玉冠、青竹披风、云纹布靴）改用赤铜锭 ×3、妖皮 ×2，炼器 1 级就能做，属性不变","每件的炼器经验随等级调整为 69，和同级兵器相称"]],
  ['0.134.0','2026-12-23',["炼器页改为按材质分类：赤铜、白银、玄铁、赤金、乌金……每种锭一组，从低到高排","同一材质里先是锭，再是兵器、护具、饰物、炼体器具、工具、磨石；用到两种锭的归用得多的那种","器室傀儡的差遣下拉也按材质分"]],
  ['0.133.0','2026-12-23',["动作卡的悬浮窗加上用途简介：做出来的是什么、用在哪、能涨多少，例如养气散会写明炼法时用、每颗涨多少炼法经验","材料、灵种、锭、阵盘、法宝、工具、傀儡和修行动作也都有这一句，关隘会写明过关后得什么","储物袋等处悬停物品时用同一段简介"]],
  ['0.132.1','2026-12-23',["修正入门引导：「炼化妖丹」1 级就能做，挪到「修炼到 5 级」前面；炼器不再要求先到 3 级，改成炼够打剑和做铜砂袋的赤铜锭","引导、装备栏提示、修行指南的联动说明里，等级、材料、名字改为从配方现取，以后配方改了会跟着变","修正回灵散的提示：炼丹 5 级可炼，用青叶草；傀儡术不再提已撤下的躯干和关节","修正道果「神游太虚」：原来要做的「神游」已撤下，改为服炼魂丹 200 次，以前的次数照算","修正九尾灵毛、魔将骨髓等几样物品的用途说明"]],
  ['0.132.0','2026-12-23',["化神段（81～99 级）的内容整个重排：每条动作、每张配方的材料都在本段拿得到，五段内容到此全部排完；伐木、掘矿 81 级起每 5 级一种新材料","天外魔域分成四处地方：魔域边荒、星陨海、金乌巢、魔尊殿，每处两种妖兽。新增噬星虫、影魔、虚空鳐、魔将、魇魔，其中噬星虫、虚空鳐可以收服，各有特技和五阶样子","炼体的金身、神识的神念分身各拆成两道，加成合起来不变；炼法新增分神、合道两道关隘","新增五阶傀儡五种、造化阵盘、太乙回春丹、琼浆玉露、五阶御兽符；六阶法宝升品改用混元磨石，不再用灵晶","万兽图录、河图洛书、天机笔、乾坤阵盘四件至宝换成化神段的材料；五件至宝工具的材料不变","修正：洞府升品、宗门「护山大阵」要的核心阵纹 81 级前做不出来，换成聚灵阵盘、周天星斗阵盘","奇缘「前世残梦」挪到修炼 85 级，已经开始的照旧能做完","老存档：撤下的动作熟稔转给接替它的动作，已破的关隘加成保留，天外魔域到过的话四处全开"]],
  ['0.131.0','2026-12-23',['金丹、元婴两段（41～80 级）的内容整个重排：每条动作、每张配方的材料都在本段拿得到；修炼、炼体、炼法、神识都有基础、进阶、最长链三样练法和关隘，采集物先做成丹、器具、符、香才能拿来修行','炼法新增四道关隘：凝丹、丹纹、养婴、婴变；炼体、神识后面的关隘拆细成更多道，加成合起来不变','焚天原、寒渊各分成四处地方，每处两种妖兽，斩过第二种开下一处。新增八种妖兽，各有独门掉落；火尾蝎、赤焰雀、雪獒、冰晶蝶可以收服，各有特技和五阶样子','新增口粮：低一境的草、木、矿可以投给弟子和干活的傀儡，有口粮时出活快 25%，最多攒 8 小时，离线照样吃。在右栏「同时在做」最后一行投','灵田 41～80 级每 5 级一种新作物；御兽符多了三阶、四阶；升品多了赤阳磨石、星髓磨石，四阶五阶法宝不再用灵晶升品','布阵多了三才聚灵阵、小周天阵、九转丹火阵三种生活阵','老存档：撤下的动作熟稔转给接替它的动作，关隘加成保留，到过的地界四处全开，旧材料还能卖或当口粮']],
  ['0.130.0','2026-12-23',['炼气、筑基两段（1～40 级）的内容整个重排：每条动作、每张配方的材料都在本段拿得到，不会再出现刚解锁却做不出的东西','修炼、炼体、炼法、神识每段都有不耗材料、基础、进阶、最长链四样练法和两道关隘，链条越长收益越高。采集来的草木矿不再直接炼化修行，先经炼丹、炼器、制符做成丹、器具、符、香','炼法新增关隘；炼体、神识各多一道关隘','青岚山、落霞谷各分成四处地方，每处两种妖兽，斩过第二种开下一处。新增十种妖兽，每种有独门掉落；石甲龟、青翼妖禽、寒潭蟾、噬魂鸦可以收服，各有特技和五阶样子','采集多了乌金矿、冰魄银、紫竹、阴沉木等，炼器多了炼体器具和磨石，灵田多了静心兰、幽昙花、玉露米','灵晶不再进配方，只当通货和祭炼、升品用','老存档：撤下的动作熟稔转给接替它的动作，关隘加成保留，到过的地界四处全开，旧材料还能卖']],
  ['0.129.11','2026-12-23',['熟稔改成和技艺经验一样的样子：每个动作有自己的熟稔等级和经验条，做一次得 1 点熟稔经验，攒满就升一级，满级 30。卡片上直接看到等级和本级进度，升级时在消息里说一声','熟稔的升级速度和好处都不变：每级用时少 0.50%，炼丹每级还让炸炉率按比例降 1.50%；以前做过的次数全部算数','界面上带小数的数字统一显示两位小数：每次经验、每小时收益、用时、成功率、百分比加成和倍率都不再四舍五入成整数。整数照常显示，件数、灵石、气血和伤害不加小数']],
  ['0.129.10','2026-12-23',['修正队列做一次就结束：正在做的事再设次数排进队列（或点「马上开始」），以前会被当成「再点一下停止」，做完手上这一次就停了；现在会做满次数。连着排两项同一动作、做完后回到原来的事，也不再停下','队列里一项中途缺材料、自动撤离或打不过时，会接着做下一项，不再停在原地；没设目标地斩着妖时排进别的事，斩完手上这只就开始','设目标的弹窗默认改为「做 N 次」，「不限」放到最后并写明后面排了别的就只做一次；要练到的等级已经够了会直接说明；帮手做的同一件事不再算进你的次数']],
  ['0.129.9','2026-12-23',['除人王外，所有法宝都能改铭：妖宝、珍藏、宗门镇派兵器、秘境古兵都行，在法宝囊那件的「铭刻」下拉里改。只换铭刻的那一路，外形、五行和独门效果都不变；自带的那一路不花钱，随时切回','兵器不再只能铭自己那一路，九路都能铭，花费和「铭过的路切回不花钱」照旧']],
  ['0.129.8','2026-12-23',['战斗里悬停或长按就能看身上的状态：指着场景里的你或妖兽、两边的血条和名字，列出那一边现在的全部状态；指着单个标签，写明层数、剩余时间、是哪一招打出来的、现在每秒掉多少血之类的实际效果，数字跟着战斗走','补上以前没显示的状态：身法闪避、噬元减攻、解冻迟缓、倒地抗性；汇总里还列出首领蓄力和打断进度、妖王下一次落雷或合击的倒数、丹药药效和秘境地气。流血、灼身这类压在你身上的，改放到你这一边','修正吃下回灵丹后，斩妖页的数字和血条会停住一分钟，这段时间也不自动存档']],
  ['0.129.7','2026-12-23',['身上的装备改成长袍：法衣一直垂到脚，和没穿时一样长；同一套装备一个色调，不成套混着穿时，其余部位也会换成法衣那一色']],
  ['0.129.6','2026-12-23',['头和身体的接法改回来：不再画脖子，头直接贴着衣领，打坐恢复原来的样子，站着、出招、药浴和弟子也照这样接上']],
  ['0.129.5','2026-12-23',['脖子收短：站着、出招时头和身体挨得和打坐一样近，弟子、对手和药浴也一样']],
  ['0.129.4','2026-12-23',['角色身上跟着装备变：发冠、法衣、披风、护腕、云靴、玉佩、灵戒、法器穿哪件就画哪件，斩妖、打坐、采集、渡劫和角色面板都一样','修正手臂：以前伸出来的手是一截没有袖子的光胳膊，也没接在肩上。现在两只手臂从肩上接出来，穿着法衣颜色的袖子','不再举手：手臂平时垂着，出招和采集靠手腕和身子发力，只有举鼎时才托起来。兵器握在手里，伐木的剑、采矿的印、寻草的灵盘、炼器的锤和钳也都拿在手上','人物有了脖子：头和领口之间露出一截颈部，主角、弟子、对手和药浴里都一样']],
  ['0.129.3','2026-12-23',['防具饰品重画：发冠、法衣、披风、护腕、云靴、玉佩、灵戒、法器六阶共 48 件，原来是同一个轮廓换颜色，现在每件单独画，按材质一看就分得出：布竹青铜、玄铁兽皮、寒冰蚕丝、星辰、紫霄雷云、混元太极','普通兵器 54 件也按同样的材质重画，角色手里拿的跟着变；坊市和拍卖里的法宝用同一套图']],
  ['0.129.2','2026-12-23',['手持兵器：扇、珠、杖、印、轮、拳套、掌套、胫甲各有自己的手持画面（以前一律画成剑），高级兵器用法宝图鉴里的那张图；珠、印、轮悬在手边，拳套掌套胫甲穿在身上','换图标：炼器与招式原来是同一把剑，炼器改成锤砧；妖王与斩妖原来也撞，妖王改成角魔头','卡片里的材料点一下就弹脉络：材料不足的卡片、还没得到过的材料、手机长按都接上了；灵田作物、坊市珍宝拍卖收购、铭刻材料、收获清单也能点']],
  ['0.129.1','2026-12-23',['修正：狼牙护腕、星兽爪等妖宝的效果露出英文代号，现在写「武技伤害」。其余没起中文名的属性一并补上']],
  ['0.129.0','2026-12-23',['取消聚气。斗法时人不再停手回灵：灵力不够放哪一招，就跳过它试下一招，都放不起就用基础战法，基础战法也付不起就用普通攻击','灵力重新标定：战斗中每秒自然回上限的 11%（原来 0.5%），法术按境界定价，一次约占灵力上限的两到六成。不备回灵手段时，各境界法术大多只放得出五到八成；武技不耗灵力，不受影响','回灵丹改为 60 秒内慢慢化开，一颗共回两倍半灵力上限，药力没化完不会再吃；境界高了再吃低阶丹，药力打折。渡劫时照旧立刻回一次','去掉「灵力不足」策略下拉和备用战法格','招式条上放不起的招标「灵力不足」，灵力条见底时变暗并闪一下','「灵力」一栏改为：全力放每秒要多少、每秒回多少、能放几成、带回灵丹能放几成；悬停回灵丹格也能看到','修正：元婴法武双修（水法配拳法）灵力会卡住，刷怪慢一半']],
  ['0.128.8','2026-12-23',['炼体的「负石扎马」并入「举鼎」：两个徒手动作几乎一样，只留举鼎，1 级就能做，3 秒 4 经验。两边的熟稔次数相加，正在练、排在队列里或差遣中的自动接上']],
  ['0.128.7','2026-12-23',['炼丹成功率和熟稔挂钩：同一张丹方每熟一级，炸炉率按比例降 1.5%，满 30 级降 45%。悬停成功率能看到这一项']],
  ['0.128.6','2026-12-22',['修炼页的等级进度条移到动作卡片上面，和其他技艺页一样，一进页面就能看到修为离下一级还差多少']],
  ['0.128.5','2026-12-22',['道果、成就、跨世挑战和功法页一样分成两段：已得（已达成）的整段在最上面，未得的在后面；成就两段里仍按类别分组']],
  ['0.128.4','2026-12-22',['功法页把已得的整段放到最上面，未得的放后面，两段里都按加成类别分组；藏经阁和感悟里也是已得的在前']],
  ['0.128.3','2026-12-22',['妖兽被控住（倒地、冰封、震魂）时，出手条停在原处并变灰，旁边写「被控住 · 停」，解控后接着走；结算上本来就停，数值不变。场景画上的小出手条也和实际快慢对齐']],
  ['0.128.2','2026-12-22',['和脉络重复的标签都去掉：法宝上的「合剑材料 · 红尘剑」，卡片上的「材料 · 用于 24 个方子」「修炼『服丹炼气』中服用」，缺材料时跟着的来源，悬停说明里的「来源」一行，储物袋详情里的「从哪来、用在哪」。这些都看脉络图','入门引导第 12 步改成「装备兵器」：打好青锋剑后，光点引到左栏「法宝囊」，人形上的「兵器」格和那把剑旁的「装备」亮一圈光，点哪个都能穿上']],
  ['0.128.1','2026-12-22',['脉络图里动作前的圆章去掉，换回技艺图标；物品和动作只靠外形区分：方框是物品，圆头是动作']],
  ['0.128.0','2026-12-22',['新增「角色」面板：点左栏顶部的头像（手机在顶条右侧）或右上的境界牌打开，分总览、属性、装备、招式功法、技艺、帮手、道途七个标签，悬停看每个数字的由来','脉络图一眼分清物品和动作：方框是物品，圆头条是动作，圆章写着采、炼、斩、闯、买等；金字虚框是效果。悬停小图和完整图都一样，并附图例','场景画上的文字都配了图标：左上角的「正在 / 待命」、状态框、伤害与闪避、招式名、获得的东西和各种提示','采集和御兽里，有些高一级的活单次经验反而更少，已改成逐级递增：青叶草、青松木、白银矿 2→4，檀香木 5→10，赤金矿 5→11，铁木、紫晶 12→19，紫云花 13→17，寒竹、灵晶 17→22，天山雪莲 19→21；灵兽对练 6→9，灵兽巡山 17→24，兽阵操演 102→140，万兽朝宗 435→570']],
  ['0.127.0','2026-12-22',['测试页重做，分八个标签：角色、物品、装备、斩妖、奇缘、灵兽、时间、存档','能按名字搜物品和装备、任意给数量，能一键成型、直接打任何妖兽或首领、逐步推进或重置奇缘、单独重置某个系统，也能撤销、存三个存档位','测试存档带标记，正式模式不收；正式存档只能复制一份过来测，不会被改']],
  ['0.126.0','2026-12-22',['弹窗式的奇遇整个去掉，修行时不再有右下角的小球来打断。遇过的奇遇每件补 3 道心，它们留下的本世小加成折成道心（每 1% 折 2 点），已拿到的功法、灵兽、法宝保留','三件题材改成奇缘，奇缘从四条变七条：「前辈遗骸」（斩妖，修炼 40 级起，首领伤害 +4% 和一部功法）、「幼兽求救」（御兽 30 级起，灵兽伤害 +15%、副产物 +15% 和一枚通灵兽蛋）、「炉中丹方」（炼丹 45 级起，丹药效果 +5%、炼丹双倍 +5% 和炉心丹丹方）','每个技艺页右上角多了一个卷轴：悬停看这门技艺有没有奇缘、几级开启，遇到后亮起，点开是三步进度。到了开启等级，几率逐次累加，最迟第 600 次动作必定遇到；遇到时只在消息栏出一条，不弹窗','通灵兽蛋：从斩过的妖兽里选一种孵化，破壳就是灵兽阶。炉心丹：10 分钟内全部经验 +5%','《雷音真诀》由「前辈遗骸」终点给，《惊鸿步》改在各宗藏经阁兑换（元婴，400 贡献）；如果只差惊鸿步，遗骸会补给你惊鸿步']],
  ['0.125.0','2026-12-22',['见闻录新增「物品图鉴」标签：全部 499 种物品和法宝按 16 类摆成图标格，每类有收集进度；没得到过的显示剪影，悬停给出大致来处','得到过的悬停看效果、来处、用途和首次获得的时间与境界，点开看完整脉络；可按已得、未得筛选，也能搜名字。以前得到的没有记时间，写作「早先得到」']],
  ['0.124.0','2026-12-22',['魔道整条取消：入魔、煞气、善缘恶业、魔道招式与战法、血炼、血池、万魂幡、黑市禁药、魔道功法、血魔体、魔种、魔尊转世都去掉了。只剩一条修行路：五系四门九路，加铭刻共鸣','原来煞气清零时才有的修为 +5%、灵力恢复 +10% 改为人人常驻；心魔劫只看道心','「清心化煞」取消，筑基起斩妖直接长修为和神识：每只约本境界修为的 0.0125%，首领十倍，比自己低一个境界的妖兽减半','血河宗成了普通的掌法宗门，人人可拜：门人掌法伤害 +8%、修为 +5%；宝库的血丹换成培元丹，秘方改出赤河丹（十分钟掌法伤害 +15%）；胜过血河老祖后，门人加成在你身上生效','强夺别宗传承保留，代价只剩记仇和山门、宝库对你关闭；开宗后的掠夺、灭门同理','道果换条件：广结善缘（一世交付散修联盟收购单 30 张）、杀伐果断（一世斩妖 5,000 只）、道心坚定（渡化神天劫，心魔一段过后道心不低于三成）、两世同修（原正魔双修，两世都修到元婴）、逆天而行（逆命开局修到元婴）','清心丹改为 10 分钟神识经验 +20%，静心阵盘改为神识经验 +15%；土系灵根圆满的事迹改为炼体 1,200 次','老存档自动改回正道：功法折道心，招式、丹药、阵盘折灵石，血炼折祭炼，血池退妖血，噬魂幡换成极品本路兵器；第一次进游戏会列出这份存档得到了什么。魔修原有的额外加成（煞气伤害、血池、万魂幡等）随魔道取消，打得会比以前慢一些']],
  ['0.123.1','2026-12-22',['悬停说明放回鼠标旁边，不再移到右下角；在目标四周挑挡住按钮最少的一边，不盖住你正指着的东西。停一下才弹、移开就收、手机长按让开手指，这些不变','斩妖「你」栏整理：去掉兵器、法衣那行；「带着」改成图标格，丹药两格（疗伤、回灵）、符两格（攻击、护身），只显示斩妖时真正会自动用的，悬停看什么时候用，点格子就能换']],
  ['0.123.0','2026-12-22',['悬停说明不再挡东西：电脑上内容多的说明固定停在右栏下方，不盖中间的卡片和按钮；一两句的短提示仍在旁边，自动挑挡得最少的一边','鼠标停一下才弹，划过不弹，移开就收；点了之后停在右栏的说明留着，能看着数字变','手机长按：说明停在手指对面那一头；长按同时打开加入队列的窗口时，说明让到窗口外面','场景右上角收起按钮的三角歪了，换成居中的箭头；队列的上移、下移和各处关闭按钮一起换掉']],
  ['0.122.4','2026-12-22',['修复守山外敌战力没有上限：以前每来一次强两成五，来得多了会滚到几十亿，怎么都守不住。现在按宗主境界和宗门品阶封顶（金丹 500～900、元婴 1,500～2,700、化神 3,000～5,400），悬停对比条能看到上限']],
  ['0.122.3','2026-12-22',['妖兽交替改了节奏：打死的先倒下消失，空一小会儿，下一只再原地浮现，不再一死就走出来。空档里你和伙伴的出手冷却照走，刷怪快慢基本不变']],
  ['0.122.2','2026-12-22',['去掉余劲：打死妖兽多出来的伤害不再带到下一只，每只妖兽都从满血打起']],
  ['0.122.1','2026-12-22',['妖兽没露全就被打死的问题修好了：新妖兽趁刷怪空档先走进来站好，才会挨打；被打死的那只等招式打到身上再倒下。伤害和刷怪快慢不变','溢出伤害带到下一只时，会飘出「余劲」数字']],
  ['0.122.0','2026-12-22',['每一招都有自己的图标：法术圆底、武技方底，底色看五系或门派，魔道暗红，进阶招描金边。招式卡、招式配置、战斗招式栏一致','每一招都有自己的出手动作、画面和命中效果：龙炎吐息有龙首喷火，玄冰天降落冰封地，万剑朝宗剑雨齐落，踏天腿巨足踩下，缩地成寸穿门而过。重招会震屏，暴击多一道爆闪。设置里关掉动效后全部静止']],
  ['0.121.1','2026-12-22',['窗口不够宽时，斩妖画面左边的伙伴不再被裁掉一截']],
  ['0.121.0','2026-12-22',['战斗伙伴有动画了：15 种灵兽各有自己的站姿、出手动作和招式画面，例如黑风妖狼扑咬、赤焰狐放出狐火（尾巴越多火越多）、雷鹰俯冲引雷、黑水蛟推浪、星兽坠星、天魔瞬移；特技触发时画面更大','战傀会冲上去砍一刀再回来，炼尸傀用爪','灵兽挨打会后退、闪避会跳开、重伤会倒下；妖兽打灵兽时也会扑过来。设置里关掉动效后全部静止']],
  ['0.120.1','2026-12-22',['灵兽特技拉平：进攻类都约合灵兽输出 +30%，防守类都约合你少受伤两成。雷鹰改为四成几率引雷，冰魄改为半数几率叠一层寒气、冻住 2 秒；赤焰狐、碧鳞蟒、阴魂、渊海玄龟、天魔加强']],
  ['0.120.0','2026-12-22',['每种灵兽都有自己独有的特技，不再几只共用一个：山魈裂石、赤焰狐狐火、黑风妖狼连咬、碧鳞蟒蟒毒、白骨魔骨刺、黑水蛟翻浪、火灵炉心、石蜥石肤、雷鹰雷击、冰魄冰封、阴魂震魂、渊海玄龟玄甲、天魔噬元、星兽坠星、金乌烈日。悬停特技看具体效果','修复灵兽的连击和反震一直没有生效','灵兽副产物不再重复：赤焰狐改产赤炎花，火灵改产火灵石，冰魄改产寒晶，每小时的价值不变']],
  ['0.119.1','2026-12-22',['场景里的灵兽和战傀放大：灵兽和你一般高，阶位高的更大；战傀改站在你身前。灵兽卡的头像也放大，手机上状态条压成贴底一条，不再挡住它们']],
  ['0.119.0','2026-12-22',['灵兽进化的样子每种单独画，按自己的特征长：赤焰狐从一尾到九尾，雷鹰背负雷鼓，黑水蛟化龙戴珠，渊海玄龟有灵蛇缠身，石蜥背出晶簇，金乌展翼入日轮；不再共用翅膀、光环和金冠']],
  ['0.118.0','2026-12-22',['灵兽进化不再选形态：满级后用兽丹直接升一阶，不再要雷击木、寒晶、赤炎花这些材料，名字前面也不加字','灵兽每升一阶都会变样子：灵兽额生青玉，妖兽披蓝焰，圣兽生紫翼带光环，神兽戴金冠展金翼；场景里个头也逐阶变大。悬停灵兽头像能看五阶全貌','以前选过形态的灵兽，那时得来的特技和攻击都保留','带着妖兽阶以上的灵兽渡过天劫：满级的不耗兽丹升一阶，没满级的长 5 级（原来是变成雷劫形态）','见闻录「灵兽形态」改为「灵兽阶位」，已收集的按数量折算']],
  ['0.117.0','2026-12-22',['悬停看来源：气血、灵力、战力、减伤、暴击、经验倍率、速度、每次用时、成功率、招式伤害、灵兽攻血、傀儡效率、每件法宝的属性，悬停（手机长按）就列出每一份加成来自哪里，写到具体的功法、法宝、洞府建筑和道果，带虚线下划线的数字都能看','斩妖「根底」并进「战况」，直接属性一直展开，每个属性配了图标；对手信息常驻，换下一只和还没开打时也看得到','做完一个动作不再整页重画：悬停说明、下拉、展开的内容不会闪、不会自己收起，只有变了的数字会跳','斩妖的地点改成卡片，直接看到每处有哪些妖兽、首领还差几只；秘境卡各行对齐，进入按钮统一贴底','妖兽的「耗资源」改叫「苦战」；落霞谷的碧鳞蟒（轻松）排到最前，各处都是先轻松、再苦战、最后首领','修正：身上闪避和全部速度的显示以前漏算了法宝和「全部速度」那一份，实际效果没变；手机长按脉络小图松手后不再误开脉络图','灵兽卡重排：攻、血、副产物、特技、职责、喂养、进化都配图标，喂养三格铺满一行，同排各卡行行对齐；副产物攒了多少看底边的条','修正：灵兽满级后点「进化」没有反应','灵田空地与种着的地一样高，选种子带图标；布阵页的阵盘改成等宽格子']],
  ['0.116.4','2026-12-22',['修为和经验不再越练越少：同一个动作每次、每小时的收获，不会随等级升高或突破境界往下掉。升级门槛跟着改，每一级要花的时间和以前一样；你的等级和这一级的进度都保留']],
  ['0.116.3','2026-12-22',['设目标弹窗只显示选中的那一种目标；首领按钮旁的斩妖数按本轮重新计；入门引导要亲手打出法宝才算过，不再被捡到的妖宝顶掉','炼器、傀儡术、御兽里打造法宝的卡片用上每件法宝自己的图标','铭刻下拉写明每一路的效果和手里的材料数，第一次铭某一路前先确认','修为圆满时渡劫按钮放到修炼页最前面；妖宝弹窗写成形后的名字；见闻录妖兽数不再算进妖王和论道对手','修正文字被遮住、切断或冲出卡片，手机菜单底部露出一行，已过的关隘写成未解锁，剑意显示超过上限，每次打开都记一条圆满消息；掘矿和洞府场景画调整']],
  ['0.116.2','2026-12-22',['卡片上的「脉」字换成来处去处的小图：点数和颜色照这样东西的真实脉络画，悬停（手机长按）看说明，点开看完整脉络']],
  ['0.116.1','2026-12-22',['说明用的问号图标改成图形，不再歪在圆圈一边']],
  ['0.116.0','2026-12-22',['高级法宝逐件重画图标：珍藏、妖宝、宗门兵器、秘境古兵、合兵都有自己的样子','随主修成形的兵器换了种类，仍保留这件的配色和标志；人王九种形态各有一图','见闻录里没得到的珍藏只显示剪影']],
  ['0.115.0','2026-12-22',['高级法宝自带固定铭刻，算进本路共鸣；高级兵器到手时随主修成形（剑修不变），如「寒渊古剑」火修拿到是「寒渊古扇」','兵器已换成本路的，基础战法可重新选','新增 21 件珍藏法宝：宗门宝库六件、秘境器谱五件、六门技艺 70 级自造六件、奇缘两件、洞府一件、化神圆满劫一件','法宝可升阶：吃一件高一阶同部位白板，最高六阶，铭刻与品质保留，祭炼补差价','珍藏在法宝囊里单独一组，名字有流光，第一次得到有展示，见闻录有条目；老十九件流派法宝不再能炼，名字旁标「旧」']],
  ['0.114.0','2026-12-22',['规格 25 第一批：「飞剑」部位改名「兵器」，每一路一种兵器：火羽扇、水宝珠、木灵杖、土法印、金飞轮、拳拳套、掌掌套、腿胫甲、剑。一到六阶各一件，在炼器里和同阶基础剑一起打造。法修五种给法术威力并带本系五行，武修四种给攻击；拳套、掌套、胫甲戴着仍算空手', '法修不再需要挂剑：「以剑御法」只在手持剑时生效。拳掌腿的境界系数随兵器攻击一起重标，换上本路兵器后的强度与上一版持平', '铭刻：基础法宝在法宝囊里可铭一路（会这一路任意一招即可），用同阶妖兽材料和灵石。兵器加本路伤害，法器护腕让招牌上得更快，玉佩灵戒让本路招更省，发冠让招牌上限更高，披风缩短本路冷却，法衣在招牌触发时回血，云靴让每只妖兽出场时自带招牌。铭过的路切回不花钱，首领战中不能改', '共鸣：穿着的九件里同一路满三件，本路招牌效果更强；满五件触发本路的五件效果（如火引爆后留一半层数、木和掌的层数带到下一只普通妖兽），并再加本路伤害。招式配置人形下方有每一路的格子条', '本命取消：属性 ×1.5、阶位 +0.5、占 10 神识都去掉。剑冢改为温养当前装备的兵器', '人王可在九种形态间随时切换（人王剑、人王扇、人王珠……），首领战中不能切；当前形态那一路的基础战法 +25%，算该路的一件铭刻', '九尾狐王首破送一件铭好主修那一路的玉佩或护腕（每个存档一次）']],
  ['0.113.6','2026-12-22',['效率表里经验几行也去掉图标']],
  ['0.113.5','2026-12-22',['效率表里熟稔几行去掉图标']],
  ['0.113.4','2026-12-22',['效率表里熟稔几行的图标从火焰换成毛笔']],
  ['0.113.3','2026-12-22',['「火候」改叫「熟稔」：动作、功法、招式、战法做得越多越熟，数值不变；丹方的第二档原名「熟稔」，改叫「上手」以免重名']],
  ['0.113.2','2026-12-22',['效率显示每一行前加了图标：次数和经验用所属技艺的图标，火候用火焰，产出、消耗、掉落用物品图标，灵石、剩余可做、到下一级各有小图标']],
  ['0.113.1','2026-12-22',['物品和动作悬停里的脉络小图也改成分道彩色连线：来处、当前、去处按列排，每条线走自己的线道，不再用箭头串成一行；手机上竖着排']],
  ['0.113.0','2026-12-22',['五系四门：每系每门只留一个招牌——火灼烧、水冰封、木中毒、土护盾（盾挡下攻击时反震）、金连击、拳崩解、掌破甲、腿倒地、剑剑意斩；旧的眩晕、雷击、暴击、穿透关键词并进威力','九条路重新拉平：同阶首领九路击杀时间相差一成以内（土、水、腿稍慢一点，换来少掉血）','掌心雷换成金系「连珠金针」，雷击术、九霄神雷改为「金芒术」「万芒诀」；五行灭绝、灵爆珠改为不入系的通用招','身法不再是武技一门，四招身法改为功法「身法 · 闪避」；武修只剩拳掌腿剑四门。腿法新增穿云腿（坊市）、连环腿（炼体 60 级）','异变灵根、特殊体质不再出现：培养线第三步改为「灵根圆满」「根骨圆满」，本路招牌效果 +40%（水、土、腿另加本路伤害）；老存档已有的保留原效果','灵根、根骨从筑基起可以添系添门，价格随已有数量递增；单灵根不再有渡劫雷威 -10%（混沌灵根保留）；混沌灵根改为五系提纯加三系圆满，先天道体改为四门淬骨加三门圆满','碎冰只由水系法术触发；冰封、倒地对首领不再减半，满层后等抗性过了再触发','起手：火每场第一次多叠一层灼烧，水每场第一次冰封只要两层寒气，拳每场第一次四层就崩解，掌第一掌多叠一层破甲，金连击开战三秒内逐渐打满；妖兽被冰封、倒地时照常攒战意','毒伤改为吃木系境界系数，毒最多 6 层（原 10 层）','双修：武技那一路按「副修系数」另算，元婴、化神双修比单修强两成上下','三足金乌气血 680 万 → 536 万，法武交加增伤 +85% → +35%，开战 120 秒狂暴']],
  ['0.112.3','2026-12-22',['招式配置：伙伴、战阵两页的灵兽、战傀、阵盘补上图标；去掉没用的「功法」标签；战斗场景里现在能看到全部出战灵兽和随行战傀（人多时分两排缩小）']],
  ['0.112.2','2026-12-22',['修正：养了身外化身的存档，打开游戏时偶尔会弹出「存档没能读出来」、进不去游戏。存档本身没有坏，刷新即可，现在不会再弹','圆满的场景画重新构图：身后一轮大法轮，轮上四颗珠对应前四次突破的品阶，轮顶是道果与三花，脚下莲台、两侧祥云；不再把法相、旧气场和天穹大圆叠在人身上，斩妖时也不压血条。其余境界的异象不变']],
  ['0.112.1','2026-12-22',['完整脉络图的连线不再挤成一束：每个来源走自己的一条线道、颜色各不相同，出入点按上下顺序错开；鼠标停在某个节点上只亮和它相连的线']],
  ['0.112.0','2026-12-22',['战斗精简：去掉只在战斗里自己转、玩家感觉不到的顺序规则，三条路的数值已重新拉平','删去：法武之间的十条联动（火拳、水腿、木剑、金掌、土掌互相放大）、五行相生 +10%、五行轮转、武技连携、一气呵成、战意八成加速、兵器五行算同系一位、武技命中回灵力与法术命中加战意','掌「破甲」只让武技更疼，不再加法术伤害','法术「同系共鸣」与武技「同门专精」合成一条「专精」：招式栏里同一系（门）每多一招，该系（门）伤害 +8%，最多 +25%','新增「体法合一」：炼体与炼法取低者，每十级全部伤害 +2%；只练一门的为零。斩妖页根底、招式配置里能看到','五行相克画出来：妖兽卡上的属性旁边有一个小箭头指向克它的那一系；招式配置里有一张相克环，带着的法术那一系点亮；对着当前妖兽，法术卡上标 ×1.3 或 ×0.8','招式卡的「联动」改叫「状态」，只写本路叠的状态；战况里不再出现相生、连携、一气呵成、五行轮转的字样','五行灵体的「五行轮转伤害 +50%」改为法术伤害再 +5%；见闻录「五行道胚」的「五行轮转 +20%」改为五系法术各再 +2%','三足金乌「法武交加」的增伤 +60% 改为 +85%（双修少了联动后，最高配装打它的时间拉回原样）']],
  ['0.111.1','2026-12-22',['用词改得更合修仙题材：熟练度改叫「火候」，精通池改叫「灵感」，技能改叫「技艺」，图鉴改叫「见闻录」，宗门任务改叫「差事」，称号改叫「名号」，首通改叫「首破」，配方按系统叫丹方、器谱、符谱、阵图、傀儡图（泛指叫方子），属性统计改叫「根底」，帮手的空闲、派工、代工改叫待命、差遣、代劳。只改叫法，数值和规则都没动']],
  ['0.111.0','2026-12-22',['动作和物品的悬停里多了「效率」：每小时次数、经验、火候、产出与消耗，剩余可做几次、材料可撑多久、到下一级和本境界上限要多久','动作卡片正面写每次经验和每小时经验，材料够时写「可做 N 次」','场景画状态框可展开看当前在做的事的效率','右栏帮手、技艺页头等级条、储物袋物品悬停也能看到效率','队列和离线的预计时间改用同一套算法','悬停里的脉络改成带图标的小图：来处在左，当前居中，去处在右','完整脉络图一层内按关系排序，同一系统的多个动作合成「炼丹：N 种丹方」，点开再展开','新丹方：延寿丹（炼丹 30 级，玄冰莲 ×4、二阶妖丹 ×2、灵晶 ×1）','坊市物品和炼体培养材料也能悬停看脉络']],
  ['0.110.0','2026-12-21',['物品和动作的悬停里多了「脉络」：来处往上两层、去处往下两层，带上数值（多少修为、回复多少气血等）；一样东西有直接用和加工后用两条路时都列出来','点物品（或动作卡片右上角的「脉」、储物袋详情里的按钮）打开完整脉络图：左边来处、右边去处各三层，点任何一个节点换到中间，可返回上一个；手机上改成上下排','没见过的东西在脉络里显示成「？？？」，得到过、做过或达到解锁条件后显形','第一世在一些时机会捡到几样成品（如一阶妖元丹、护法阵盘、入渊令），量很少，用完要自己做；第二世起不再有，旧存档已经过了的时机不补']],
  ['0.109.0','2026-12-21',['渡劫所得的品阶挂在身上：修炼页境界卡加一排五枚印记，对应筑基、金丹、元婴、化神、圆满五次突破，修炼页场景画右下角也放一份。未渡是虚线空圈，第一档灰白细环，第二档青色实心，第三档金色带光晕；悬停看这一世的品阶、加成和历世最高','顶条的境界名跟着当前境界那次突破的品阶变色：灰白、青、金；悬停看五枚印记','场景里的角色身后有灵光：第二档淡青光轮，第三档金色光轮加上浮的光尘。玉简可以关掉「境界异象」','场景画按境界加了专属异象，样子随品阶分三档：炼气灵气缠身，筑基脚下道台，金丹丹田结丹，元婴头顶元婴，化神身后法相，圆满头顶道果与三花；第二、三档天上另有异象','渡劫成功的结果页最上方放大显示这次得到的印记，应劫按钮在劫渡完后收起','手机长按看说明时，页面刚好重画会让浮层一闪就没，已修正']],
  ['0.108.2','2026-12-21',['奇遇改成右下角的小球：有奇遇时才出现，点一下展开，再点一下收起；没有奇遇时不显示。不再占用场景画下面的位置','奇遇的触发、选项和奖励都没变；旧存档里等着处理的奇遇会直接显示成小球']],
  ['0.108.1','2026-12-21',['修正：渡劫时服的疗伤丹、回灵丹，以及圆满劫和渡劫失败时耗掉的破境丹，没有记成「服过丹」，服了丹仍能拿到跨世挑战「不服丹轮回」（感谢试玩反馈）。已经拿到的不收回','制符上手引导：第一步改成画一张火弹符（制符 1 级就能画，只做符纸不算），说明里写明护身的金光符要制符 8 级和灵墨；第二步写明在「招式配置 → 丹符」放进攻击符栏，「前往」直接打开这一页，攻击符栏亮一圈光','入门第 12 步「穿上法宝」的「前往」直接打开「招式配置 → 装备」，人形上的飞剑格亮一圈光','入门第 14 步「看看招式」不再因为招式已有熟练度被直接跳过，要真的打开「招式」页','灵田上手引导第二步改为「等它成熟」：写明成熟自动收获、闭关也照收、有同种灵种会再耗 1 颗补种','入门完成的提示从「所有系统都已开放」改为「炼气期的系统都已开放」；第 7 步「斩妖本身不涨修为」改为「斩妖主要得妖丹和材料，修为靠修炼」','招式配置面板标题、物品用途里残留的「斗法配置」统一改成「招式配置」','修正：妖王名下的属性标签在「金属」后面显示一串乱码，现在写「金属妖王」','斩妖自动退怪（回复丹用尽、连败三次退回本图轻松的妖兽）后，右栏「同时在做」和斩妖页对手名下一直挂「缺丹退回 / 连败退回」标记，悬停看从哪只退回、为什么；闭关期间退回的回来也能看到；自己点开打就消失','顶栏修炼进度区分三种状态：「等级已满 · 距大圆满 N」「大圆满 · 可渡劫」，不再一到 20 级就写「已到当前境界上限」','手机上奇遇和引导同时出现时都收紧：奇遇选项并排，引导只留标题一行，点「展开」看说明','身外化身的炼制卡显示「持有 N / 上限 具」','帮手派工下拉没有可派的活时，写明「本体亲手采过 / 做成过的才派得动」','元婴渡劫成功的说明改为「在右栏『同时在做』里派工」','渡劫推演的预计剩余改为由低到高写，后面注「雷势浮动 ±3%」','「直接结算」渡劫时只播最后一道雷，飘字不再叠成一团，逐雷记录看下方','洞府建造缺的材料直接写出名字','静坐吐纳和各阶炼化妖丹的卡片加「每小时约 N 修为」（炼化按动作时间算，不含斩妖取丹的时间），悬停写「妖丹从斩妖来」','招式配置 → 丹符新增「疗伤丹用尽时」：退去打本图轻松的妖兽（默认，和以前一样）、停手静候、继续硬打。停手时回到静候并记一条消息；队列里的斩妖项遇到停手算结束，接着做下一项；闭关同样按此结算','前世记忆说明改为「除修炼外，每个技能的起始等级 +N」（效果不变）','入门第 3 步青竹改为 16 根；第 6 步改为「攒一阶妖丹」，按妖丹数算（3 颗，正好够之后炼化）','青岚宗的木灵根亲和从「全部经验 +3%」改为「寻灵草、灵田经验 +6%」（门人全部经验 +3% 不变），老存档直接按新规则','身外化身打耗资源妖兽会消耗疗伤丹，派工下拉里写明「耗疗伤丹，不影响不服丹」：不服丹挑战只看本体','测试模式往上跳境界时逐个补发突破奖励，可选按第一、二、三档劫发']],
  ['0.108.0','2026-12-21',['新系统第一次开放时给一段 1～3 步的上手引导，和入门引导共用同一张引导卡（场景画下面，金色边框，标「上手 · 系统名」）：神识、灵田、制符、御兽、宗门、洞府、秘境、布阵、大道、功法、灵根根骨培养、元婴分身、傀儡、身外化身、诸宗传承、聚灵阵、妖王、轮回，共 18 段', '触发：系统开放后第一次打开它的页面（功法、培养、妖王、轮回是条件一到就开始）；同时只显示一段，另一段没做完时收成卡片上的小标记，点一下回去；右上角「不用教」直接结束，每个存档每个系统只引导一次，跨世不重复；没教完的系统左栏光点保持亮着', '不锁别的系统；老存档里已经开放的系统一律记为已引导；玉简里可以关掉或重新打开上手引导，入门引导点「跳过入门」时一并关掉', '入门第 11 步说明补一句「掘矿得赤铜矿，炼成铜锭，每炼一次涨经验」；引导和提示里的「斗法配置」统一改成「招式配置」']],
  ['0.107.0','2026-12-21',['新档第一世恢复炼气期 15 步入门引导：引导卡在场景画下面，带进度条和「前往」按钮；入门期间未到的系统在左栏灰显带锁，悬停写明「完成入门第 N 步『某某』后开放」，点击时该行轻抖、引导卡闪一下', '引导不再往消息栏写每一步的日志，全部完成时才写一条；每步说明缩短到两句以内，寻草改为 8 株（炼 3 颗回春丹加余量）、青竹统一为 12 根，去掉五行克制整段（玉简修行指南里有）', '引导卡右上角和玉简里都有「跳过入门」，点后确认，所有系统开放且引导不再出现；手机上引导说明折成一行，可点「展开」', '第二世起、老存档、测试模式没有引导；光点、悬停、修行指南等 v0.100 以来的东西照旧']],
  ['0.106.1','2026-12-21',['右栏「同时在做」里同一种帮手排在一起：元婴分身、身外化身、劳作傀、工匠傀、战傀、宗门弟子，种类之间有分隔线','派工下拉带图标：每个活前面是产物的图标，等级等小字靠右；按技艺分成标签页（如炼丹、炼器、制符、布阵，化身是斩妖、秘境），标签页里再按小类分段（疗伤、破境、青岚山等）','傀儡术页下方的帮手名册去掉了，状态都看右栏；傀儡要修时，右栏下拉顶部多一项「修理」（耗 1 玄铁锭）']],
  ['0.106.0','2026-12-21',['帮手重新分工，一类事只归一种帮手：宗门弟子照旧做 40 级以下采集和令符；劳作傀只做采集；工匠傀只做炼丹、炼器、制符、布阵，配方等级上限从 30 放开到傀的阶位（木 20、铁 40、玄晶 60、金身 99），但只做你亲手做成过的配方，破境丹、工具、本命法宝、祭炼不做', '元婴分身只修炼体、炼法、神识，每门练到与本体修炼等级齐平就停；派工里多了「三门轮修」，自动练等级最低的一门，本体修炼升级后自动继续；缺料时改做该门不耗材的基础动作，不停工', '身外化身改为替你历练：斩妖（本体斩满 20 只、有最近实测的一二类妖兽）和重复打秘境（本体首通后又完整通关过一次的）。按本体最近实测半速折算，在线离线一样；只得灵石和掉落，不得经验、不计斩妖数和煞气；二类妖兽照实测耗回复丹，丹尽改打同图一类；秘境每趟耗一张令符，不含首通和隐藏宝藏', '全部化身合计每小时收益不超过本体斩妖的实测收入，超出的不发；化身收获每 10 分钟在消息栏汇总一条，出关结算里单列「化身历练所得」', '派工都移到右栏「同时在做」：每个帮手一行（空闲的灰字、带进度），行末下拉选活，化身分斩妖、秘境两组，顶部写化身所得已用本体上限的几成；傀儡术页名册只显示状态和维修；每种帮手悬停第一行写它的分工', '老存档里不合新分工的差事已清成空闲，读档时的变更说明会写明']],
  ['0.105.0','2026-12-21',['账簿改成图形：实测收益、正在做的事、斩妖收益都用带图标的数值卡，物品进出画成左红右青的条形图，标出够用多久；灵力页用收支条和数值卡','镇宗之宝改成图标卡：已立几件用格子显示，宗主加成写成标签，建造所需的信物、品阶、灵石、材料都用图标，缺的标红']],
  ['0.104.0','2026-12-21',['宗门页顶部总览改成图形：品阶条和晋升进度、七张带图标的数值卡（弟子、气运、声望、灵脉、传承、宗门战力、天时），库银用收支条和净值箭头，供养写成效果标签，守山用倒计时环和防守对比条；说明文字都挪进悬停（手机长按）','宗门道统、洞天灵根改成阶梯，悬停每层看效果；宗门建筑、洞府设施改成图标卡：等级格、升级花费用图标（缺的标红），下一级效果悬停看；灵石聚灵改成标签','诸宗传承顶部改成三张数值卡；夺来的专属玩法说明收进「？ 玩法」','秘境卡的天象、首通、宝箱、隐藏关、入场令符改成带图标的标签；妖王机制收成标签；招式卡的耗费、冷却、附带、联动改成标签，联动说明悬停看；转世身份、跨世挑战的效果拆成标签','带说明的小标题旁有「？」，悬停看说明']],
  ['0.103.0','2026-12-21',['傀儡术页整理傀儡名册（只改界面，不动规则和数值）：名册挪到炼制配方上面，按劳作傀儡、战傀、分身与弟子分三组，组头写在工数和神识占用','派工拆成「技艺 → 差事」两级下拉，不用再在三百多项里翻；差事列表按等级排，缺料的标「缺料」；换技艺时原差事不受影响','每具卡片写正在做什么（产物图标、进度条）和耐久条，战傀写每击约多少伤害、占几点神识；效率、能做几级的活、每次耗灵石、还能做几次等细节放在悬停里。劳作傀儡多了「全部收工」']],
  ['0.102.1','2026-12-21',['往下滚动时场景画不再突然缩小，页面不再跳一大段：电脑上场景不跟随滚动，不再缩成小条；手机上场景缩小时下方内容保持原位']],
  ['0.102.0','2026-12-21',['界面检查修复：手机宗门页不再横向溢出，供养选项文字缩短、效果写在下面；外敌来犯时改为下拉','妖王卡属性不再断行；信息页场景加高，洞府场景设施排到上方并缩写名称；妖王页场景角标改为「妖王 · 选一位妖王」','渡劫弹窗底部按钮固定，雷序、状态、准备折叠成一栏；败因和失败后不再列出「还能准备」清单','已装备/已得/已完成的卡片边框由红橙改为青绿；技艺圆满态写「已圆满」；满级只留一条精通池进度条','成就提示不再盖住战斗伤害数字；页内标签条与内容等宽；法宝囊自动卖出行加间距；消息栏成就不再整片黄色；侧栏底部加渐隐']],
  ['0.101.2','2026-12-21',['妖王卡、图鉴和斩妖信息里不再直接写「考丹药」「考符」等考核方向，只留妖王的机制说明']],
  ['0.101.1','2026-12-21',['验骨台弹窗底部删掉「目标：修炼至大圆满，一路突破到化神。」，与取消引导后的原则一致']],
  ['0.101.0','2026-12-21',['测灵碑道号新增 23 条天机密令（金风玉露等 8 条定双灵根，一拳开天等 8 条定根骨，离火剑心等 5 条灵根根骨成套，另有两条逆命开局），整句道号一致即生效，每世可用、不花任何东西；只决定灵根的系和根骨的门，不给异变灵根、特殊体质、混沌','逆命开局：渡过化神圆满劫时，每条各发一次道心和成就；「身无长物」开局灵石为 0，不带任何前世遗泽和前世传承','玉简修行指南末尾新增「天机录」，记下这个存档用过的密令','取消道心天赋「定向灵根」（此前已隐藏，早已退还道心）；测灵碑「字义如何影响灵根」里与先天异变、混沌有关的说明一并删除']],
  ['0.100.4','2026-12-21',['招式页卡片对齐：同一排卡片等高，熟练进度条、进化提示行和「装上 / 已装备」按钮统一贴在卡片底部，不再随描述长短错位；其他卡片网格里的按钮同样贴底，信息内容不变']],
  ['0.100.3','2026-12-21',['撤掉「部位空着自动穿上」：打出、掉落、买下的法宝都不再自动穿戴，和 v0.100.1 以前一致，到法宝囊里自己穿']],
  ['0.100.2','2026-12-21',['修复「部位空着就顺手穿上」没有触发：炼器打出、妖兽掉落、坊市买下的法宝，只要对应部位是空的就自动穿上并写一条消息；部位已有装备时不会替换，已有的法宝和存档不受影响']],
  ['0.100.1','2026-12-21',['炼丹卡片的「成功 N%」字号和同行其他字一样大，只在低于 100% 时用强调色','修炼页的动作卡片也只显示当前境界和下一个境界可做的，更高境界的（如炼化四、五阶妖丹）收进默认收起的「更高境界（N 项）」']],
  ['0.100.0','2026-12-21',['新手引导改造：删掉炼气 15 步引导卡、「入门完成」卡、四个境界的道途清单和「前往」按钮、引导写进消息栏的日志；炼气期系统开局全部开放，不再锁左栏','左栏新出现的系统带金色光点，悬停或点进去后消失并记住；悬停最上面一行写这个系统是做什么的（不超过 20 字）','做不了的动作卡片（等级不够、缺材料、缺工具）置灰但可悬停，浮层写明缺什么、从哪来；点击不执行，卡片抖一下。炼丹卡片显示成功率','突破成功弹窗里，新开放的系统每个一行：图标、名字、一句话说明','每页页头的「？」在第一次进入该页时金色描边亮起，点开后熄灭；队列面板标题旁加了「？」，写队列用法','煞气第一次到「杀意凌然」、第一次被五行克制或克制对手、第一次战败、第一次炸炉：对应数字或标签闪一次金色，悬停写说明；妖兽悬停加五行相克说明','玉简新增「修行指南」一栏（默认收起）：按左栏分组，每个系统一行写一句话、何时出现、和谁联动，未出现的系统写「到时自见」；后面是五行克制、煞气、队列、轮回会带走什么','道果页和转世身份里的「？？？」格悬停给一句模糊线索','老存档：已显示的系统记为已看过，不亮；引导中途的存档视为引导结束、系统全部放开，还没看过的系统带光点']],
  ['0.99.1','2026-12-21',['转世准备里「净化魔种」的说明补一句：道心花掉后选定不可更改']],
  ['0.99.0','2026-12-21',['聚灵阵新增第四、五档（「豪奢」全部经验 +15%、「倾阵」+18%）：每小时耗灵石按金丹/元婴/化神 13.0/23.0/64.8 万和 21.6/38.4/108.0 万；第四档要洞府静室升到 9 级，第五档另要元婴及以上，没到条件的档不显示；灵石不够一小时的量时自动降到付得起的最高档（以前是直接熄阵）','自建宗门后宗门页新增「供养」下拉（金丹起）：不供养/薄供/厚供/倾囊，每个结算周期先扣库银、不够用你的灵石补、再不够自动降档。弟子产出（灵草、矿、木、丹药、锭等，库银收入不乘）×1.2/1.4/1.7，守宗防守值 +10%/+20%/+35%（魔道入侵、他宗来犯和夺传承后的来犯都算），弟子代工效率 +5%/+10%/+15%；每小时耗灵石（金丹/元婴/化神）薄供 2.5/4.5/8 万、厚供 7/12/22 万、倾囊 16/28/48 万。不给一次性奖励，两项默认都是关','轮回：净化魔种的 20 道心改为在转世准备里选定净化时即刻入账（可立刻用来买天赋），确认转世那一步不再发任何道心；改回觉醒魔种时收回，已花掉则不能改回','人界圆满的「全部功法」不再含魔道功法，按 58 部算，血河经不计入；功法页和轮回确认框写「x / 58 部（魔道功法另计）」','坊市常驻货补齐破境丹用料：筑基丹的梧桐木（炼气期起）、金元丹的雷击木（筑基期起）、凝婴丹和化神丹的灵晶（金丹期起，原来只在限量货里）都能直接买到，价格 2.5 倍，配方不变']],
  ['0.98.2','2026-12-21',['玉简里的更新记录改为短版：只列最近 5 个版本，每个版本一行（版本号、日期、一句要点），点开才看全部条目，最新一版默认展开；更早的版本收在「展开早期版本」里','更新记录的内容没有删减，CHANGELOG.md 保留']],
  ['0.98.1','2026-12-21',['轮回改为三步：点「轮回转世」后先结算本世道心（本世所得、圆满劫品阶加成、跨世挑战、此刻达成的收集），页面列出每一项来源和合计；再进入「转世准备」，用结算后的道心买道心天赋（前世记忆、宿世积蓄、宿慧、遗物、灵根/根骨/体质传承、遗泽等），选遗物、来世身份、前世传承和遗泽，对这一次转世就生效；最后确认转世，确认框列出带走和清掉的东西。结算后刷新页面不会重复结算，也不能回到这一世接着修炼。价格不变','破境丹的炼丹等级降低，最速档在渡劫前就能自己炼：筑基丹 12→8、金元丹 30→20、凝婴丹 50→40、化神丹 70→60，经验和原料数量不变；筑基丹的赤炎花（寻灵草 10 级）换成青叶草，金元丹的玄冰莲（寻灵草 22 级）换成安神草','渡劫推演：煞气到「杀意凌然」及以上时，道心一行下面用红字提醒（冲霄时心魔 +50%），带「去静坐」按钮；推演过不了时写明败因是气血还是道心，道心不够时提示「神识每级 +12 道心」','二类妖兽对症：本来就带着的四样（疗伤丹、回灵丹、防御符、战傀随行）伤害 -30% 改为 -15%；要专门准备的五行灵兽、迷踪/杀阵类战阵仍是 -30%。对手按钮的对症标签写出每样各减多少','界面：修炼页动作卡片排在场景画下面第一块，境界卡和说明挪到卡片后面；秘境页秘境列表排在最前，斗法配置和说明挪到列表后面','测灵仪式没做完前，修炼页不显示灵根（新档和转世后）；功法页和轮回确认框的功法数用同一个口径（未入魔时写「x / 58 部（魔道功法另计）」）；化神大圆满后不再提示「金丹已成，可以选一条大道了」','秘境重复收益：只加宝箱灵石（掉落、首通宝藏、沿途妖兽、令符配方都不动）。落霞 620～930→900～1,200，万骨冢 5,800～8,700→13,800～16,700，焚天 1.8～2.7 万→8.2～9.1 万，寒渊 5.5～8.2 万→17.5～20.2 万，天外不变；境界末重复刷一趟（含制符整链）约是野外最好二类妖兽的 1.4～1.7 倍','秘境入口悬停（手机长按「进入」）显示上次结果：通关，或败在第几关哪只、它还剩几成气血，自己判断再不再进；战败撤离照旧不退令符']],
  ['0.98.0','2026-12-21',['存档保护（规格 14，不改数值和玩法）：存档里写入版本号，读档时按版本依次迁移（v0.81 → … → 当前），以前各版零散的兼容处理收拢到一处；同一个存档读几次结果都一样，一次性补偿（旧品阶道心、10 张令符、退还的道心天赋）只发一次','迁移前自动备份原存档（带时间和版本号，最多留最近 3 份，测试存档和正式存档各自分开）；导入、还原、彻底重来之前也先备份当前进度。玉简页新增「存档保护」：查看、还原、导出备份，再看变更说明，把存档下载为文件','老存档第一次读进新版本时弹一次「变更说明」，只列和这份存档有关的条目，每条一句话：上面是影响你这份存档的（身上的东西变了或被替换、给了补偿、正在进行的事改了规则），其余收进默认收起的「其他变更」（取代原来分开弹的劫档、令符、功法、轮回几个说明）；迁移只补不拿，已得的成就、称号、奖励一律保留','读档出错（存档被截断、字段损坏、升级途中出错、存档来自更新的版本）时不覆盖原存档，弹出说明，可复制或下载原存档、还原上一份备份；都不行时可以放弃这份存档从头开始（再确认一次，读不出的原档另存一格「放弃的原存档」，不占 3 份备份名额，以后还能还原）','自动存档写入前先校验，先写临时键再替换正式键，写到一半也能从临时键读回；导入时先校验结构和版本，更高版本的存档拒绝导入','修正：导入存档不再跳过老存档的迁移；寻灵草页场景里一株灵草的图形参数写错，控制台报错']],
  ['0.97.0','2026-12-21',['队列改版（规格 13）：最多五项（含正在做的），已满再加提示「队列已满」；右栏队列每项带所属系统图标、动作名、目标、上移下移和移出','设目标改用下拉：做 N 次、练到 N 级、凑够 N 个某物（斩妖是斩 N 只，首领是斩 N 次）；旧的「用到剩几个」保留；斩妖对手按钮右键或长按也能排队，妖王、渡劫、宗门夺取不能排','一键排产、收购单排产放不进五格的进「待排」，前面的做完自动补进来；老存档超出五项的自动转入待排','「做完后」改为 停下 / 回去打坐 / 回到排队之前在做的事，新档默认回到原来的事；缺材料或条件不够的项跳过并记一条消息']],
  ['0.96.0','2026-12-21',['界面页面模板（规格 12，不改数值和玩法）：技艺页、斩妖、秘境、妖王、宗门战斗都用统一模板','技艺页：动作卡片显示图标、名字、要求等级、每次几秒、经验、材料（带图标，缺的标红）、进度条；没到等级的卡片不再隐藏，置灰并写「还差几级」；点卡片开始做，右键或长按加入队列（弹出设目标的框）；特有面板（丹方参悟、剑冢、材料来源等）挪到卡片格下面','斩妖页：顶上地点下拉和对手按钮（带类别标签），下面三栏——我方、敌方、战利品，招式栏一排显示图标、层数、冷却，另有本地图掉落一览；斗法配置、属性统计改成页内标签','统一的悬停浮层：电脑悬停、手机长按、键盘聚焦都能出；左栏、动作卡片、物品、招式、对手按钮、置灰的卡片各有内容；重绘后鼠标还在目标上时自动重新出现','消息、战利品、掉落、卡片材料里的物品名都带物品图标']],
  ['0.95.0','2026-12-21',['轮回（规格 11）：人界的出路只有轮回，渡过圆满劫才能轮回；「飞升」相关的按钮、文案、跨世挑战名字都改为轮回','轮回确认框写清楚：带走什么、清掉什么、这一世各项「第一次」的完成情况、这次所得道心（含圆满劫品阶 +0/10/20%）','从这一版起功法随轮回保留（连同熟练层数），以前几世丢掉的不补；图鉴另记各次劫的最高档、宗门传承份数（各世相加）、混沌灵根','前世传承改为只影响下一世的培养进度，轮回时三选一：灵根传承（测出前世提纯过的那一系，开局带前世提纯次数）、根骨传承（通前世淬骨过的那一门，开局带淬骨次数）、体质传承（原「宿世体质」）','「灵根改良」「定向灵根」作废（它们改变测灵结果），已买的按原价退还道心；原来的「传承」栏位改名「前世遗泽」，不再有功法和体质两项（功法本来就全带走，体质改由「体质传承」带）；之前已经用遗泽带过来的体质这一世照旧生效，从下一次轮回起按新规','宿慧每级全部经验由 +5% 改为 +12%（第二世到同样进度的用时：完美档约六成、稳妥约 0.64、最速约 0.68）','图鉴新增「人界圆满」清单：五次突破皆渡第三档、五只妖王同阶首通、六宗传承各满三份、全部功法、全部灵根异变与特殊体质、混沌灵根、先天道体；全部完成得成就与称号「人界圆满」，不给数值。原来总收集 100% 的里程碑改名「万象归藏」']],
  ['0.94.1','2026-12-21',['丹房、器室、符室换了一根杠杆：每级另加对应那门加工「不耗材料」的几率，按品阶分档（丹房 8%/5%/2.5%/0.5%，器室、符室 8%/8%/8%/6%），与丹方、功法里的省料叠加后总几率封顶 50%；速度加成不变','战傀制造所需材料数量统一 ×5（已造好的不补收）；占伤害 10%~15% 的规则不变']],
  ['0.94.0','2026-12-21',['外围与生产联动（规格 10）：灵兽不再劳作，改为被动产副产物；采集可交给弟子傀儡代工；二类妖兽有对症配件；外围加成按回本比重标','采集代工：寻药、伐木、掘矿只有本体亲自做过一次的活才能派给弟子或傀儡（老存档按已做过的记）；速度与经验沿用原规则。灵兽不再代工，原来劳作的灵兽自动收回，灵兽园不再有劳作名额','灵兽副产物：每种灵兽养着就按小时产出一种副产物（山魈妖骨、赤焰狐妖血、黑风妖狼妖皮、碧鳞蟒妖血、火灵妖魂、冰魄妖魂、天魔妖魂，二类是各自的专属材料：阴骨、蛟珠、石髓、雷晶、魂晶、玄甲片、星核、金焰），出战与否都产、离线也产，每只最多攒 24 小时。满级满契约时每小时 = 亲自斩这种妖兽每小时所得的四分之一；灵兽等级（1~50）与契约阶段（0~5）各占一半，线性增长，一级未结契是满值的一成。御兽页每只灵兽显示每小时产量，顶部有「全部收取」','二类妖兽对症：十只二类妖兽各有两样对症配件（水系灵兽、火系灵兽、木系灵兽、防御符、迷踪类战阵、杀阵类战阵、疗伤丹、回灵丹、战傀随行，分属不同系统），带着任意一样受它的伤害 -30%，不叠加。斩过这只妖兽后，地点页妖兽卡上写明对症','灵兽与战傀重标：标准配装下同阶一只出战灵兽、一具战傀各占总伤害约 10%~15%（炼气到化神灵兽约 7%~16%，战傀元婴化神约 9%~14%），三路首领仍在 10~32 秒内','回本比调整（按设计稿口径：杠杆小时数按境界 4/15/39/87 等，低于 1.5 的加成调高到刚好 1.5 且最多到现值 2 倍，高于 3 的调到 3）：静室每级 +8.5%/5%/5%/5%（凡地起按品阶分档），雷池每级 +8%/6.5%（洞天、小世界），养魂池每级 +8%，丹房、器室、符室每级 +10%；宗门身份全部经验加成由每阶 3% 改为 3%/1.5%/1%/1%（累计 3%/4.5%/5.5%/6.5%）。祭炼、聚灵阵、灵泉、藏珍阁不调']],
  ['0.93.1','2026-12-21',['守宗：青岚宗、血河宗的来犯批次基数从 3,200 改为 3,000（夺四份时 4,200，低于标准宗门防守）','三足金乌狂暴后倍数改为每 5 秒加 1（首次 ×3、90 秒不变）；其他妖王和宗主仍是每 10 秒加 1']],
  ['0.93.0','2026-12-21',['宗门传承（规格 09B）：宗门页新增标签「诸宗传承」（金丹起）。六家各三份传承，按顺序打三场：胜真传弟子得镇派兵器、胜传功长老得一招一方、胜宗主得该宗专属玩法在你身上全额生效。金丹可夺丹鼎谷、御灵山，元婴可夺万符门、天剑阁，化神可夺青岚宗、血河宗；本宗跳过，一世最多夺五家，转世清空','两种走法用下拉选：论道要先献礼（丹鼎谷 生生造化丹 ×60、御灵山 灵兽丹 ×40、万符门 不动明王符 ×60、天剑阁 闲置的四阶以上法宝 ×6、青岚宗 九窍丹 ×10、血河宗 妖血 ×600），每场后冷却 2 小时；强夺不献礼、可连打、每场多拿一件该宗宝库藏品，但煞气 +20%、该宗记仇、山门与宝库对你关闭。魔修对正道五宗只能强夺；正道打血河宗算除魔，强夺也不涨煞气','六招：丹火焚天（火法，引爆全部灼烧）、御灵合击（土法，出战灵兽随之各出手一次）、符海潮生（水法，袋里每有一种斗法符伤害 +10%，最多 +50%）、万剑朝宗（剑门武技，耗尽剑痕，每层 +25%）、青木回春诀（木法，叠毒并按伤害一成回血）、血河倒卷（武技，扣自身一成气血化作同等额外伤害并吸血）','六方：九转回春丹（回复 525，同阶 1.5 倍）、通灵丹（一小时内灵兽契约增长翻倍）、玄水护身符（护盾 2400，同阶 1.5 倍）、淬锋石（祭炼时省两成灵石，每次耗一颗）、青岚养元丹（修为是九窍丹的 1.2 倍）、化血丹（耗三成煞气，十分钟内伤害 +15%）。本宗弟子在真传宝库兑换新招玉简和方笺','血河宗补齐：镇派兵器「饮血刀」（五阶刀，吸血 +4%、近战 +6%）；专属玩法「血池」（献祭妖血共 10 层，每层有煞气时伤害 +1%，各层所需 30 / 75 / 125 / 180 / 245 / 310 / 375 / 450 / 520 / 600 妖血）','六位宗主各带一个特色机制：丹火灼身、万兽合击、符海护体、万剑归一、青木回春、血河倒卷，150 秒后狂暴。悬停对手按钮可看','狂暴改为递增（五只妖王和六位宗主）：到狂暴时间攻击 ×3，此后每 10 秒倍数再 +1（×4、×5……），不再能靠拖过狂暴取胜','守宗：自建宗门且握有夺来的传承时，被夺之宗会来犯（平时 24 小时一次，记仇 12 小时）。来犯战力 = 该宗境界批次基数（丹鼎谷、御灵山 500，万符门、天剑阁 1,500，青岚宗、血河宗 3,000）×（1 + 0.1 × 你握有的传承份数），防守值沿用宗门原有算法，离线也结算。守不住就封存一份这家的传承（再胜它的宗主取回）并被劫两成库银，离线期间最多丢一份；失守后 30 个游戏日内来犯照常结算，但宗门元气未复、来敌不会得手（不再丢传承和库银）。在线时弹事件卡，可交给弟子或亲自迎战来犯宗的传功长老。自建宗门页写下次来犯时间和战力对比']],
  ['0.92.0','2026-12-21',['妖王（规格 09A）：第四类妖兽，每张地图一只——啸月狼王（青岚山，考丹药）、覆海蛟王（落霞谷，考符）、九霄雷鹏（焚天原，考阵）、万魂之主（寒渊，考灵兽与傀儡）、三足金乌（天外魔域，考体法双修）。左栏「历练」多了一行「妖王」','开启：本图首领本世斩满 10 次。每次挑战献上一份引子：本图两种耗丹妖兽的专属材料各 20、本图首领信物 1、一小时同阶收入的灵石；引子不能买卖。一次只打一场，胜负都停；闭关（离线）时不挑战','机制：狼王撕咬叠流血（每层每秒 0.5% 气血，最多 6 层，服回复丹清 3 层）；蛟王每 15 秒起一层水盾（自身气血 8%），有盾时攻击 +50%，攻击符打盾 ×3；雷鹏每 10 秒全场落雷（气血上限 25%），布了防御类战阵 -60%；魂主每 20 秒召 3 个分魂，有分魂时本体受伤 -40%，灵兽或战傀打中分魂一下它就散了；金乌身上同时有法术打上的状态（灼烧、中毒、感电、冰封、震魂）和武技状态（震伤、破甲、失衡、剑痕）时，受到的全部伤害 +60%，任何一法一武的双修都吃得到。开战 120 秒后狂暴（金乌 90 秒），攻击 ×3，不再受首领单次伤害 60% 的上限','奖励：首通得一部功法（啸月吞血诀、覆海潮音诀、九霄雷鹏诀、万魂归一经、大日金乌诀）和一张妖宝器谱（啸月狼牙坠、覆海蛟鳞冠、九霄雷翎靴、万魂骨戒、金乌日轮，在炼器里炼）；同阶首通（大境界不高于该图时打赢）另得道心 5 / 10 / 20 / 40 / 80 并记入图鉴。之后每次得本图首领本源 ×3，每第三次另得一枚本图对应的灵髓','妖王不计任何评分。图鉴新增「妖王」一栏']],
  ['0.91.0','2026-12-21',['经济调整（规格 08）：秘境入场令符、祭炼按境界收入重定价、洞府造价三倍、培养与妖王引子收灵石、灵石买不到「第一次」','秘境令符：进一趟秘境（打到宝箱为止）耗一张同阶令符，没有令符进不去，令符用完自动退出并回到进来之前做的事。五阶令符在制符页制作（游山令、探幽令、入渊令、镇海令、破界令），配方用到斩妖（二类妖兽的专属材料）、符纸（采药伐木）、阵盘（采矿、采药、伐木、布阵）和制符，整条链约 4、6、8、10、12 分钟；可交给傀儡或弟子代工，不能买卖。老存档读档时按当前境界送 10 张同阶令符','各秘境宝箱的灵石和普通掉落（妖丹、灵晶、灵草、锭材）重定：算上做令符的时间，刷秘境的收益约为同阶野外斩妖的 2.5 倍；残兵、器谱、首通功法等秘境独有的掉落不动','祭炼每层起价按法宝阶位重定（层间仍 ×1.6）：九件祭到十层，三阶约 8 小时、四阶约 14 小时、五阶约 33 小时的同阶斩妖收入（一阶 2、二阶 4）；已祭炼的不退不补','洞府建筑的灵石造价 ×3（已建好的不补收）','提纯、淬骨每次另收灵石，数额改为半小时的同阶收入：筑基 1.8 万、金丹 4.1 万、元婴 9.6 万','化神的聚灵阵耗费按收入等比上调（×1.8），金丹、元婴不变','坊市不再卖灵根精魄；培养材料、本源、精魄、灵髓、器谱、传承信物、令符都不进坊市、拍卖、收购单，也不能卖给商店']],
  ['0.90.0','2026-12-21',['突破与劫（规格 07）：五次突破都要渡劫。炼气→筑基为筑基小劫（三道雷），筑基→金丹为金丹小劫（四道雷，第二道噬灵、第四道破甲），元婴天劫三道，化神天劫五道加心魔；化神大圆满后还有圆满劫（六道加心魔），不升境界，渡过才能轮回。原来按成功率掷骰的突破取消，小劫与天劫同一套界面和推演，小劫没有心魔','三档：渡劫弹窗里下拉选第一、二、三档，每档的奖励写在弹窗里，推演按所选档给出「过 / 险 / 过不了」和预计剩余气血。失败可以重来、可以换档；渡过后不能重渡这一次突破，只记渡过的那一档','雷值按当前代码重标：三路（火法、拳修、剑修）里最弱的一路在雷势 +3% 时仍能过，正中最低气血 8%～28%；心魔使道心剩约两成、一成三、3.5%。雷势浮动从 ±10% 收到 ±3%','根基评分取消。品阶只看渡过的档：道基（下品 / 上品 / 天道）气血 +5 / 10 / 15%；金丹（七品 / 四品 / 一品）灵力 +5 / 10 / 15%；元婴（灵婴 / 玄婴 / 圣婴）元婴分身效率 90 / 100 / 110%、减伤 3 / 6 / 10%；元神（下品 / 中品 / 上品）所修大道加成 ×1 / 1.1 / 1.2；道果（小成 / 大成 / 无上）这次轮回所得道心 +0 / 10 / 20%','第二、三档另有伤害与全部经验加成（各次相加，第三档五次合计伤害 +15%、经验 +25%；圆满劫这一份下一世生效）；第三档再给道心 5 / 10 / 20 / 40 / 80 和一部新功法：天道筑基篇、一品金丹诀、圣婴渡厄经、元神观想图、无上道果录，记入图鉴','原来加突破成功率的改为降雷威：每 1% = 雷威 -1%，功法、顿悟、单灵根、护法符合计最多 -10%；破境丹（筑基丹、金元丹、凝婴丹、化神丹）雷伤 -15% 另算，化神丹也用于圆满劫','修为系数：修为获取在筑基、金丹、元婴、化神分别除以 1.95、3.05、4.1、5.6（炼气不变），每个境界的修为线比前一个长；按本境界比例给的修为（血炼、清心化煞、血煞丹）不受影响','轮回：没渡过圆满劫时轮回页的「飞升转世」置灰并写明原因','老存档：已突破的境界按第一档补记品阶；原来的品阶加成作废，按原品阶一次性补道心（本境界里从低到高每高一级 5 点），读档时说明一次；修为系数从读档起生效，已有修为不扣']],
  ['0.89.0','2026-12-21',['功法改造（规格 06）：功法只留永久加成，定位是奖励。运转槽和运转加成全部取消，学会即永久生效；存档里的槽位字段保留但不再读取','熟练自动增长：战斗类功法随斩妖、修炼类随打坐、技艺类随对应技艺的动作，所有同类已学功法一起涨；一部从学会到九层约 18 小时。每三层加成多三分之一，九层圆满翻倍。原来运转时的三层六层额外加成取消','类别上限（全部已学功法九层后合计，超出不生效）：法术伤害含五行 +20%，武技近战 +20%，气血 +10%，减伤 +6%，对首领、对妖兽、暴击伤害各 +6%，修为经验 +15%，全部经验 +10%，单门技艺经验、采集速度各 +10%，突破成功率 +10%，身法武技冷却 -15%。46 部功法的加成按类别重新标定','闪避不再从功法来，六部身法功法改为「身法武技冷却」','首领遗藏改为必得：每个首领首斩得一部、第十次斩得另一部，去掉原来的几率和保底；新增三部：白骨裂甲诀、玄岳镇海经、天魔不灭体','悟法丹改为指定一部功法，增加其圆满所需熟练的 10%（下拉选）；魔修的吞噬、吸血（4%）、煞气伤害（+10%）改为入魔后自带，不再依赖血河经；吸血、省灵力也设了功法上限','界面：功法页按类别分组，组头显示当前/上限，每部显示当前加成与九层加成，未得的显示来源；读档时说明功法不再需要运转']],
  ['0.88.0','2026-12-21',['灵根根骨培养线（规格 05C）：异变、特殊体质、混沌灵根、先天道体都改为后天培养，全部按「事迹 + 材料」，没有任何几率','新增 13 种培养材料（占位图标，只用于培养，不能出售）：灵材 蛟珠（黑水蛟）、雷晶（雷鹰）、魂晶（阴魂）、金焰（金乌），骨材 阴骨（白骨魔）、石髓（石蜥）、玄甲片（渊海玄龟）、星核（星兽），掉率两成；五个首领各掉一种「本源」，掉率三成','提纯：每系灵根三次，每次该系法术 +5%（原来 +10%，老存档已提纯的次数保留、按新数值生效），三次分别在筑基、金丹、元婴开放；用该境界灵材 20 / 30 / 40 + 该系精魄 1 + 灵石 1.5 万 / 4 万 / 10 万','淬骨：每门根骨三次，每次该门武技 +5%，开放境界同提纯；用该境界骨材 20 / 30 / 40 + 二 / 三 / 四阶妖丹 5 + 同样的灵石。同门与提纯淬骨合计最多 +30%','精魄保底：首领首斩必掉，之后每五次必掉；也可用 15 个同阶灵材炼一枚。灵髓保底：每十次首领必掉一枚（优先给你还没异变的那一系），也可用 60 个同阶灵材换','改命（金丹起）：引灵添一系 = 目标系精魄 3 + 雷晶 40；易筋换一门 = 石髓 40 + 洗髓丹 1；通脉添一门 = 石髓 60 + 炎龙本源 1。洗髓丹不再重测灵根','灵根异变（金丹起）：原来的觉醒几率去掉，改为事迹做满 + 该系灵髓 1 + 该系已提纯两次。事迹：雷 扛过一次天劫、冰 在寒渊斩妖 300 只、风 身法闪避 500 次、炎 炼丹 1200 次、暗 入魔','特殊体质（金丹起）：原后天体质的事迹 + 对应首领本源 3 + 相关一门已淬骨两次（丹心、灵瞳、玲珑符心任一门即可），事迹做满后到炼体页手动炼成','新觉醒的异变、新炼成的体质，纯数值部分不超过 +10%；焚炎、雷霆、九阴、青木、五行五种五行体质改为「武技带该五行 + 武技伤害 +10%」，不再加法术（焚炎、雷霆、青木五成几率挂灼烧、感电、中毒，九阴一成五冰封）；金刚体改为气血 +10%、减伤 +5%。老存档已有的异变和体质保留原效果','混沌灵根（化神）：五系都提纯满 + 觉醒过三种异变（前世的也算）+ 金焰 350 + 五种灵髓各 1。先天道体（化神）：五门都淬骨满 + 炼成过三种特殊体质（前世的也算）+ 星核 350 + 天魔本源 5，效果全部经验 +10%、突破 +5%、根骨五门皆通','图鉴：前世觉醒过的异变、炼成过的体质，下一世事迹减半','道心天赋「宿世体质」改为：飞升时选一种前世已炼成的特殊体质，来世开局即已炼成并运转','界面：灵根培养在灵根弹窗里，根骨培养和特殊体质在炼体页，每一项写清还缺什么、从哪来','修正：页面脚本的缓存版本号停在 0.85.2，更新后浏览器可能还用旧脚本']],
  ['0.87.0','2026-12-21',['武修机制与法武联动（规格 05B）','武技五门各叠一种状态，挂在妖兽身上，每种最多 5 层，换妖兽清零：拳「震伤」受武技伤害每层 +3%，满层崩解（立刻受最近一击 150% 的伤害）；掌「破甲」受全部伤害每层 +3%，法术也吃；腿「失衡」出手每层慢 4%，满层倒地 1.5 秒（首领减半），之后 8 秒不再叠；剑「剑痕」剑意斩每层 +20% 并消耗。身法「借势」记在自己身上：每次闪避 +1 层，下一次武技每层 +10% 并返还一半战意','连携：按 腿→拳→掌→剑→腿 的顺序接招，这一招 +10%、战意 -20%；一气呵成：15 秒内拳掌腿剑四门都出过，追加一击（武技强度 200%），20 秒一次','同门专精：招式栏里同一门每多一招，该门伤害 +8%，最多 +25%','战意八成以上，武系基础战法出手快 15%；战意全满时下一招 +30% 并多叠两层状态。斗法配置 · 战法新增下拉「战意：有就放 / 攒满再放」','法武联动（每系一去一回）：火 拳打中灼烧的目标立刻结算一层灼烧，震伤每层让灼烧每跳 +8%；水 目标倒地时水法必定冰封（碎冰照旧）；木 剑打中中毒的目标多叠一层剑痕，剑痕每层让中毒 +8%；金 武技暴击让感电 +1 层，破甲对金系法术加伤翻倍；土 自己有护盾时掌法追加护盾值 50% 的伤害，破甲每层让土法震魂 +3%','通用：武技命中回 1% 灵力上限；法术命中 +3 战意；兵器的五行算进法术同系共鸣的位数','招式卡「联动」行写出每门状态、连携和法武联动；战况里显示震伤、破甲、失衡、剑痕、倒地、借势','三路境界系数按首领战重定：同阶首领标准配装三路每秒伤害相差一成以内','已知偏差（设计确认接受）：双修分境界验收，炼气筑基不设下限（实测火拳双修比单修低 5%～6%），金丹不低于单修，元婴 ≥ +8%，化神 +15%～+25%；炼气剑修刷怪约 1020 只/时、筑基火法约 590、化神火法约 910 偏出一类 550～760；金丹首领战三路差 11%。无状态木桩验收作废，以首领战实测为准']],
  ['0.86.0','2026-12-21',['法武归属（规格 05A）：灵根只管法术，新的「根骨」只管武技','根骨五门：拳、掌、腿、剑、身法。每个武技和武系战法都属一门（招式卡上写着，例如「武技·拳·同门」）；普通攻击和归元式持兵器算剑、空手算拳；驭兽吼不属任何门','验骨台改为验根骨：通一门 50%、两门 35%、三门 15%，哪几门随机；写下心念时同一段文字结果不变。根骨里通的门，该门武技伤害 +15%；身法门加闪避反击 +15%','灵根同系法术加成 +30% 降为 +15%；武技不再吃灵根、法宝五行和五行克制','测灵不再随机出异变、混沌灵根和先天体质，这些以后改由后天培养获得（下一步做）。几个天机口令只定灵根，原先给先天体质的改为给根骨（原给先天道体的给三门）','修正来源对齐：护腕、戒指新增「武技强度」（与同阶法器、玉佩的法术威力等量）；法宝暴击对武技也生效；低阶武技也有境界补正','持兵器时拳掌腿武技的肉身加成减半','删除 v0.84 的三路拉平临时表，改为法术、空手武技、持兵器武技各自的境界系数；按刷怪实测重定，三路标准配装每小时斩一类妖兽都在 550～760 只','血魔体的吸血只对武技生效','老存档：已有的异变、混沌灵根、先天体质全部保留不动，并按存档自动补验根骨']],
  ['0.85.2','2026-12-21',['二类妖兽妖丹掉率由 25% 提到 85%（一类仍 50%），让耗丹的二类扣掉丹药后仍比一类赚']],
  ['0.85.1','2026-12-21',['妖兽数值微调：二类妖兽经验灵石一律按同图一类的 2.4 倍（黑风妖狼、赤焰狐下调）；白骨魔、雷鹰、阴魂、渊海玄龟、星兽气血微调，金乌攻击 308 改 330']],
  ['0.85.0','2026-12-21',['妖兽分类：十五只普通妖兽分成一类（轻松，每图第一只）、二类（耗丹，每图后两只）和首领，斩妖页卡片与图鉴妖兽录都标出类别','一类妖丹掉率统一 50%；二类妖丹掉率统一 25%，经验和灵石上下限不低于同图一类的 2.4 倍（取整）','普通妖兽专属材料掉率统一提到 20%（狼牙、泥鳞、雷灵、龟壳、乌羽），保底随之放宽到每 13 只，首领不变','打二类妖兽时设置了自动服的回复丹却用尽，自动退回本图的一类妖兽；丹补上不自动切回。连败三次改为退回本图的一类妖兽，已在打一类则停手。离线结算同样生效','斩妖页妖兽卡片显示最近 20 只的实测「约几秒一只，每小时耗丹几颗」（只在内存里，不进存档）']],
  ['0.84.0','2026-12-21',['战斗骨架重做：普通妖兽之间不再清零。基础战法的出手计时、招式冷却、战意、灵兽与战傀的出手计时、攻击符计时都接着上一只算，不用每只妖兽重新等第一轮冷却；妖兽身上的灼烧、中毒、冰冻、护盾等照旧每只清掉。换目标、战败、首领出场、进秘境、宗门战仍从零开始','余劲：打死普通妖兽时多出来的伤害全部带到下一只普通妖兽身上，出场即扣；首领不吃余劲，秘境里普通妖兽之间也吃','妖兽死后出场间隔 1.2 秒改 0.5 秒（宗门战、秘境隐藏关不变）','五图 15 只妖兽和 5 只首领的气血、攻击按新战斗重新标定（同阶标准配装：每图第一类妖兽约 5 秒一只，其余约 9 秒，首领约 20 秒）。经验、灵石、掉落不变。灵兽的气血攻击仍按妖兽原来的数值算，不受影响','空手的兵器阶位 = 炼体关数（原先打八五折，空手永远比同阶首领低一阶）','首领战开场带五成战意','吸血回复与妖兽反震伤害各自每秒合计不超过气血上限的 0.5%，超出部分作废','兵器比首领低一阶时，伤害折扣 ×0.55 改 ×0.7（普通妖兽 ×0.75 与法衣承伤惩罚不变）','回春丹回复 40 → 90，培元丹 150 → 250','三路拉平（临时表，规格 05 重标法武底数后删除）：玩家本体的基础战法、招式、剑意斩、闪避反击伤害按大境界乘一个系数，法术 / 空手武技 / 持兵器武技：炼气 1.28 / 1.95 / 0.59，筑基 1.18 / 1.16 / 0.78，金丹 1.04 / 0.91 / 1.06，元婴 0.97 / 0.83 / 1.31，化神 0.92 / 0.87 / 1.30。灵兽、战傀、符箓、持续伤害不乘','首领单次伤害（含蓄力大招）在护盾和减伤之后最多打掉气血上限的 60%；狂暴阶段不受此限']],
  ['0.83.0','2026-12-21',['界面重构第一步：只换外壳，页面里的内容和玩法、数值都没动','电脑宽屏改成三栏（左栏系统列表、中间主栏、右栏），最宽 1600；中等宽度时右栏排到主栏下面；手机照旧是抽屉菜单 + 顶条，右栏排到页面最下面','左栏重新分组：修行、历练（斩妖、秘境）、采集、百艺（御兽并进来）、宗门（宗门、洞府）、道途、行囊；原来的「历练」页改名「斩妖」；每项右侧写「等级 / 当前境界上限」，宗门写身份、洞府写档次、功法写部数；账簿、成就、图鉴、玉简收成左栏底部一排小图标','主栏顶部新增一条：当前系统的图标、名字、等级与离下一级的经验，右侧是道号与境界、灵石、第几世和正在做的事','场景画放到主栏最上面，是每页最大的一块（斩妖、秘境约 400 高，技艺页约 340，其余约 200），电脑上不再跟着滚动；你的气血条叠在画面左下（技艺页同时显示当前动作进度），对手气血条叠在右下','右栏三块：挂机队列（空时写「队列为空」）、同时在做（本体、弟子、傀儡、分身和化身各一行）、消息（最近 8 条，可展开全部；有进行中的奇缘时上面多一行可点开的提示）','撤掉每页顶部的常驻面板：追踪目标不再显示（相关按钮也隐藏，存档字段保留），奇缘挪进右栏；新手引导、奇遇、宗门战行军仍在场景画下面；各页页头的大段说明收成页名旁的「？」，点开才看']],
  ['0.82.0','2026-12-21',['战败不再空转：野外普通妖兽战败后，进入 20 秒「疗伤」（气血线性回满，不出怪），结束后继续打原来的目标；同一只妖兽连败三次，自动退回同一张图里前一只，已是第一只就停手并写明原因。首领、秘境、宗门战、剑冢不变，离线结算同样适用','修正：测灵碑、验骨台弹出后刷新或关页，仪式不再丢失——只要测灵或验骨还没做完，下次进游戏会重新弹出（老存档只在刚开局一小时内补）','修正：转世后自建了宗门，炼气期宗门页也能进了','清理洗练残留：坊市珍宝法宝不再写「词条随机」，灵晶说明去掉洗练，道果「百炼成钢」的洗练消耗减半换成炼器经验 +5%（仍带炼器品质 +1），删掉不再使用的洗练分支','修正：「练到 N 级」目标的预计时间多算了一级','《掌心雷》玉简只在常驻货架卖，不再出现在珍宝栏；珍宝栏的玉简也不再重复常驻货架上有的','修正：灵气爆招式卡「附带」后为空；新开宗时升仙大会显示「0 秒后换一批」；收购单的主题文案现在直接写所收的物品','队列：当前在做不限次数的事时，这一次做完就切到队列的下一项；队列里缺材料的项被跳过时，会在日志里写明缺什么；离线时队列和挂机目标也会推进','灵田：作物成熟后自动收获，种子够的话补种同一种，离线同样生效']],
  ['0.81.1','2026-12-20',['图鉴十五项的圆满一律改为集齐，不再有 80%、90% 的折扣', '核对了全部物品和法宝的来源：唯一得不到的是「青岚灵髓」（木灵根异变为风灵根），现在青岚祖地的宝箱里有 4% 几率出', '灵兽形态的总数改为实际能收服的形态：15 种可收服的妖兽，每种本相加六种进化形态，共 105 种（以前写的 75 是随手估的，首领和奇缘妖兽本来就收服不了）', '修正：基础战法的总数把进阶战法算了两遍（39），实际是 26 种', '物品和成就只算现有的条目，旧存档里已删掉的东西不再计入']],
  ['0.81.0','2026-12-20',['图鉴各项改为按历世累计：功法、道果、器谱、丹方、百艺至宝、基础战法、后天体质、奇缘、主题秘境首通，得到过一次就一直算，转世不清零；小字另写本世的数量（以前的世代没有记录，从这一版起开始累计）', '每项收集圆满时一次性得道心，并得一项永久加成，例如妖兽 → 斩妖伤害 +3%、功法 → 全部经验 +2%、器谱 → 炼器品质 +10%、丹方 → 炸炉减免 +10%、百艺至宝 → 全部速度 +2%。物品集满 80%、灵兽形态 90%、成就 90% 即算圆满', '图鉴新增「毕业目标」：人界总收集到 25%（初窥人界）、50%（博闻广识）、75%（阅尽沧桑）、100%（人界圆满）各得一次道心和永久加成，人界圆满是寿元 +10%、全部经验 +3%、伤害 +5%', '人王剑新增「人道之力」：装备人王剑时，按人界总收集加伤害，集满 +30%', '轮回页显示人界总收集和圆满项数', '修正：跨世挑战「人王之剑」和转世身份「人皇遗脉」认错了人王剑的图鉴记录，铸成人王剑后一直不算达成']],['0.80.0','2026-12-20',['P3 多周目第 4 项「跨世挑战」：轮回页新增十二项挑战，每项一次性给道心，并永久加成（跨世保留）','飞升类（飞升那一刻按这一世的经历结算）：凡体飞升、五灵根飞升、单灵根飞升、散修飞升（不入宗门也不开宗）、正道飞升（一世未入魔）、魔道飞升、不服丹飞升（含疗伤、回灵、破境丹）、纯体修飞升（不施放任何法术和法术战法）','收集类（随时达成）：人界兵谱（25 种飞剑）、诸宗传承（各宗镇派兵器）、人王之剑、万妖图志（全部妖兽研究圆满）','每项写明本世状态：已达成 / 本世仍可达成 / 本世已不满足。旧存档的这一世按已服丹、已施法、已入宗（如有）、已入魔（如有）计，下一世起正常记录']],['0.79.0','2026-12-20',['P3 多周目第 3 项「道心天赋扩展」：轮回页道心加成新增四项','定向灵根（120 道心）：飞升时指定一系，来世测灵根必有此系（替换掉一系，混沌灵根不受影响），重测也照样生效','宿世体质（150 道心）：飞升时指定一种前世有过的先天体质，来世生来即有，重测体质也不变','重修旧路（五级）：技艺低于历世最高等级时，经验每级 +10%，转世后补练低阶技艺更快','炼体易成（两级）：后天体质的炼成条件每级 -15%']],['0.78.0','2026-12-20',['P3 多周目第 2 项「前世传承」：飞升时按传承栏位挑几样带到来世，基础 1 格，轮回页道心「传承」最多加到 3 格（40、80 道心）','可传：圆满功法（来世已学会、熟练三层）、九层招式（来世已学会、三层）、后天体质（来世已觉醒并运转）、二阶以上灵兽的血脉（来世一阶幼兽，保留形态）、器谱与丹方','飞升页每格一个下拉菜单；这一世没有可传的东西时写明需要什么']],['0.77.0','2026-12-20',['P3 多周目第 1 项「转世身份」：前世达成条件即永久解锁，飞升时在「来世身份」下拉里挑一个，作为来世开局（只在那一世生效）','九种身份：丹师世家（炼丹 99）、铸剑世家（炼器 99）、宗门嫡传（自建宗门六品）、魔尊转世（以魔修之身飞升）、先天剑心（任一剑式战法圆满）、五行道胚（五行亲和全部圆满）、人皇遗脉（铸成人王剑）、天生神力（炼体六关）、万兽亲和（御兽 99）','每种身份给一小份本世加成和开局（技艺开局 20 级、带物品或灵兽、开局即魔修等），写在轮回页「转世身份」里；条件进度三成以上才显示名字和条件']],['0.76.1','2026-12-20',['修正：基础战法三层后出手间隔缩短 5%，但出手条和倒计时仍按原间隔走，进度条没走满就重新开始（感谢 C 指出）','修正：被冰封、震魂制住时，战斗逻辑会暂停基础战法和招式冷却，但出手条还在往前走；现在一起停住，标出「被制住」，招式格显示「制」','修正：妖兽出手条没算寒气减速和首领狂暴加速，首领蓄力时也不再往前走']],['0.76.0','2026-12-20',['数值平衡（化神、全技艺 88、五阶法宝，对四种妖兽各打 5 分钟取平均）：各流派每秒伤害从 0.9k～19k 拉到 1.5 万～2.6 万之间，元婴期 6k～12k','拳掌腿法（不吃兵器的武技）改为吃肉身：加上 炼体等级 × 炼体关数 × 境界系数 的两倍；空手再 ×1.25，且空手按炼体关数折算兵器阶位，不再被高阶妖兽的法宝威压压死','低阶法术金丹起有境界补正：境界越高、法术底数越低，补得越多（化神时火球术这类约 +70 底数），低阶法术后期仍可用','同系共鸣：法术栏里每多一门同系法术，该系法术 +5%（最多 +25%），纯系流派有了回报','五行灭绝 900 → 620，且威力看法术栏有几种五行（一种 52%，五种全力），不再是所有流派必带','五行相生 +15% → +10%，五行轮转追加 2 倍 → 1 倍；感电追加伤害 50% → 40%','火、木、冰、土法术底数上调：焚天火 320、烈焰弹 75、狐火 45、丹火 85、万木牢 320、落木 85、缠灵藤 70、青藤缠 65、冰魄寒光 340、玄冰天降 460、寒冰棱 85、冰锥 18、控水 70、山崩 330、飞岩 85、落石 20、小困阵 50','招式卡上拳掌腿法写明「吃肉身」','修正：护盾挡掉一部分伤害后，受伤飘字会出现很长的小数']],['0.75.0','2026-12-20',['后期灵石去处：金丹起法宝可以「祭炼」，耗灵石和灵晶，每层属性 +2.5%，最多十层；费用随法宝阶数和层数上涨（五阶法宝祭满约 270 万灵石）','洞府新增「灵石聚灵」（金丹起）：下拉选少量/充足/奢侈，每小时耗灵石换全部经验 +4%/8%/12%，耗费随境界提高；离线照常消耗，灵石耗尽自动熄阵','坊市声望达「名动一方」后，珍宝里会出现自己灵根对应的灵根精魄（还没提纯满时）','祭炼和聚灵的花费记进坊市账簿']],['0.74.0','2026-12-20',['渡劫差异化：扛过天劫后，按这次靠什么扛过来得到「劫后收获」，本世累计，金丹、元婴、化神三劫可叠加','九种收获：剑胚淬雷（飞剑斩雷，所用飞剑属性 +8%，每件最多三次）、引雷入体（灵根化雷）、雷劫淬体（炼体淬体）、道心通明（心魔劫）、燃灵御雷（灵力护盾）、阵悟天机（护法阵）、符悟雷文（护身符）、血劫重生（魔修血盾）、药力化劫（劫中服丹）','渡劫前的推演窗口列出每种收获的条件，按推演结果标出「预计可得」；渡劫成功窗口写明这次得到了什么','法宝卡显示「劫淬N次」']],
  ['0.73.0','2026-12-20',['魔道新增「血炼法宝」：入魔后，法宝囊里每件法宝都能血炼，最多五重。每重耗妖血、妖魂和两成煞气，属性 +6%、吸血 +1%。血炼只在入魔时生效，散功回正道后不再生效','魔道新增「万魂幡」：入魔后持噬魂幡斩妖即收魂，普通妖兽 1 魂、首领 25 魂。收魂 100 / 500 / 2,000 / 6,000 / 15,000 依次化为聚魂幡、百魂幡、千魂幡、万魂幡、万魂归一：伤害 +4%、吸血 +1%（两层）；千魂幡起每 4 秒放出魂影噬敌（神魂伤害、吸血）；万魂幡伤害再 +4%、魂影更强；万魂归一时每收过一种妖魂，伤害再 +0.2%','第一次收到某种妖兽的魂时，场景上飘「收魂 某某」；法宝囊里噬魂幡的卡片写出当前幡名、收魂数、收过几种妖魂和下一层效果','新成就：万魂归一（收魂满 15,000）、血炼五重（任一法宝血炼到第五重）']],
  ['0.72.0','2026-12-20',['新增「洞天灵根」：寻灵草 50 级后采药偶得「洞天灵种」（约 800 次内必得），在洞府种下后一直生长，离线也长，转世不会枯萎。静室、灵泉越高长得越快（每级 +10%）','灵根分五个阶段：幼苗（约 2 小时，修炼经验 +3%）、灵株（8 小时，气血 +5%）、灵树（1 天，此后每 6 小时结一枚悟道茶）、千年灵根（3 天，全部经验 +3%）、万年灵根（约 8 天，寿元 +5%、突破成功率 +2%，每 6 小时另结灵晶 ×3）。洞府页顶部显示阶段和还需多久','洞府新增四种设施：悟道台（福地起；功法熟练、招式与战法熟练积累每级 +5%，另需悟道茶）、养魂池（福地起；神识经验每级 +4%、灵兽经验每级 +5%，另需妖魂）、雷池（洞天起；炼体经验每级 +4%、天劫减伤每级 +1%，另需雷晶）、藏珍阁（洞天起；图鉴里得到过的每种法宝让气血、伤害各 +0.01%/级，最多算 100 种，另需灵晶）','洞府品阶不够的设施写明「洞府升到某某后可建」；建造材料不够的那一项标红']],
  ['0.71.0','2026-12-20',['新增「镇宗之宝」六件，是自建宗门的长期目标，显示在宗门页建筑下方：镇宗神剑（宗门战力 +30%；宗主近战 +5%、暴击 +2%）、万年灵树（灵田峰产出 ×1.5、每次结算另产九叶灵芝；宗主灵田 +15%）、护山大阵（外敌来犯时战力 ×1.5；宗主减伤 +3%）、天地灵泉（亲传弟子成长 +30%、气运每次结算 +1；宗主斗法回灵 +10%）、炼妖塔（每次结算产妖骨、妖血、妖魂；宗主斩妖 +5%）、悟道碑（藏经阁传承 ×1.5；宗主全部经验 +5%）','每件要先得到信物才会出现：剑魄（宗门战获胜，三胜内必得）、建木种子（寻灵草 60 级后）、阵枢（布阵 60 级后）、灵泉眼（掘灵矿 60 级后）、镇妖印（斩杀首领）、悟道石（修炼或神识 60 级后）。百艺类约 1500 次内必得，都只在已有自建宗门时掉落；信物不可出售','建造要宗门品阶（八品到六品）、灵石（先用库银）和高阶材料，信物在建造时用掉。建成的镇宗之宝属于宗门，转世后随宗门保留','宗门页还没现世的镇宗之宝不显示，只写出还有几件']],
  ['0.70.0','2026-12-20',['自建宗门「道统」：宗门理念不再只是一条固定加成，而是一条长期路线。每次结算按理念积累道统，分初立、小成、大成、鼎盛、圆满五层（300 / 1,200 / 3,500 / 8,000 / 16,000），宗门页「道统」一栏显示进度和每层效果','八种理念各有道统：清静（修炼、神识经验，圆满突破 +3%）、剑道（近战、暴击，大成演武场战力 ×1.5）、丹道（炼丹经验与双倍，大成丹堂另产培元丹）、百炼（炼器经验与品质，大成器堂另产灵晶）、御兽（灵兽伤害、御兽经验，大成灵兽峰产兽丹，圆满灵兽园 +2）、商道（出售价格，大成库银收入 +25%，圆满收购单报酬 +20%）、霸道（斩妖、首领伤害，大成外敌来犯战力 +30%）、万法（法术、炼法经验，大成藏经阁传承再 ×1.5）','新增三种理念：百炼成宗（器堂产出 +30%）、御兽立宗（守山灵兽战力 +50%）、商道立宗（库银收入 +20%）','亲传弟子：职责对口道统的弟子按等级为道统贡献积累；道统到「鼎盛」后，这些弟子成为道统长老，职责效果 ×1.5、成长 +20%','宗门页可以改易理念（花库银，品阶越高越贵），各路道统进度保留，只有当前理念那一路积累和生效；旧存档没有理念的宗门可免费定下','开宗立派的称谓、山门、理念改为下拉菜单，选中后写出效果','御灵山专属玩法改为「灵兽契约」，撤下上一版的灵兽繁育（已放进灵窟的兽丹退回，血脉星不再生效）：内门弟子起，每种灵兽单独积累契约，出战时每次出手 +1、御兽练习时出战灵兽各 +3、喂养 +5。五层：结契（攻击 +10%）、通灵（气血 +15%）、同心（出手间隔 3 秒 → 2.5 秒）、护主（攻击再 +15%、重伤休养减半）、人兽合一（你的该妖兽五行伤害 +5%、全部灵兽伤害 +3%）。契约离宗保留，加成只在御灵山身份下生效']],
  ['0.69.0','2026-12-20',['青岚宗专属玩法「三峰轮修」：内门弟子起，炼丹/寻灵草积累丹峰修行，斩妖/炼器积累剑峰，布阵/制符/神识积累阵峰；每峰五层，三峰同修再加全部经验','万符门专属玩法「符文研究」：内门弟子起，制符和战斗中用符积累研究，五层依次加符箓威力、制符双倍、符箓不耗几率、阵盘次数','御灵山专属玩法「灵兽繁育」：内门弟子起，两只 10 级以上的同种灵兽加 5 颗兽丹入灵窟，2 小时（真传弟子起 1 小时）孵出带血脉星级的幼兽，每星攻击、气血 +15%，最多五星','三项进度离开宗门后保留，加成只在该宗门人身份下生效']],['0.68.0','2026-12-20',['新增「奇缘」（连续奇遇）：某门技艺练到一定火候后偶然触发，分几步推进，每一步写在页面顶部的「奇缘」栏里，圆满后得永久加成。每世各能走一遍', '古修洞府（掘灵矿 30 级起）：解读残破玉简（神识 35）→ 以灵晶、阵纹破开禁制 → 挑战守府傀儡 → 炼器品质 +50%、炼器双倍 +5%，并得「器宗残图」', '隐藏药园（寻灵草 40 级起）：看破迷雾（神识 30）→ 喂饱守园灵蛇 → 守候一个时辰（离线也算）→ 寻灵草双倍 +5%、灵田产量 +10%，满园灵药和「药王令」', '器灵初醒（炼器 50 级起，炼法宝时）：以妖魂温养 → 带它斩妖 100 只 → 元婴后与器灵同心 → 伤害 +5%、暴击 +3%', '前世残梦（修炼 50 级起）：继续修炼 300 次 → 以神识追溯前世（神识 60）→ 斩前世心魔 → 全部经验 +3%、道心 +30', '四处主题秘境，各要一件信物才会出现在秘境列表：药王遗府（药王令；灵药、失传丹方）、太古器宗遗址（器宗残图；庚金锭、混沌锭、上古残剑）、雷泽（雷泽令，斩雷鹰偶得、有保底；雷晶、雷劫晶、九天雷符）、龙族遗迹（龙族遗骨，斩炎龙偶得、有保底；蛟龙逆鳞、龙涎草、龙血淬体丹、玄武精血）', '图鉴新增「奇缘」进度（遇到前显示 ？？？，记录历世圆满次数）和主题秘境首通；主题秘境不计入「踏遍秘境」成就', '修正：没有首通功法的秘境，卡片上不再显示空的「首通：」']],['0.67.1','2026-12-20',['测试模式「灵根与体质」新增自选：五系灵根各用下拉菜单选无、有或变异，可选混沌灵根，先天体质、后天体质也用下拉选，点「应用自选」生效；后天体质选中后直接炼成并运转']],['0.67.0','2026-12-20',['炼体六关：淬皮（炼体 10）→ 锻骨（25）→ 易筋（40）→ 洗髓（55）→ 换血（70）→ 金身（85，须渡过元婴劫）。等级到了还要在炼体页「关隘」里破关，消耗药草、妖骨妖血、灵药、洗髓丹、龙血淬体丹与玄武精血、五色神石天外玄铁雷晶', '炼体每过一关：气血 +30、战意上限 +20、寿元 +15（原来按等级自动得的「铜皮、铁骨……」改为按关数），另有本关加成：淬皮 气血 +5% 减伤 +2%，锻骨 气血 +5% 近战 +5%，易筋 近战 +5% 冷却 -3%，洗髓 气血 +10% 炼体经验 +10%，换血 气血 +10% 吸血 +3%，金身 减伤 +5% 伤害 +10% 天劫减伤 +10%', '神识六关：凝神（10）→ 入微（25）→ 通玄（40）→ 神游（55）→ 化念（70）→ 神念分身（85），消耗安神草、紫晶、妖魂、星纹木、不死木与九转还魂丹、建木神枝与混沌青莲', '神识每关加成：凝神 暴击 +1% 神识经验 +5%，入微 炸炉减免 +10% 炼器品质 +30%，通玄 法术 +5% 闪避 +2%，神游 神魂伤害 +20% 灵兽 +10% 傀儡效率 +10%，化念 斗法回灵 +10% 冷却 -3% 伤害 +5%，神念分身 全部经验 +3%、身外化身上限 2 → 3', '炼体、神识页顶部改成六关进度：已破的关、下一关的等级与材料（写出持有数量）、破关后得到什么、已得加成总和', '旧存档：按原来的炼体等级自动补上对应关数（10/25/40/60/80 级各一关），已有的气血、战意、寿元不会变少；神识从头开始']],['0.66.0','2026-12-20',['目标追踪：任一配方点右上角 ⏱，在弹窗里选「追踪这个配方」，最多同时追踪 3 个。每个页面顶部都会显示追踪目标和完成度，做成一次后自动结束', '点「展开缺料」列出每样材料的持有与需要数量、要消耗的飞剑、等级是否够；缺的材料写着从哪来（哪门技艺、哪只妖兽、哪个秘境），点一下直接跳过去', '「一键排产」：把缺的材料按能做的配方往下推三层（采集 → 加工 → 成品），连同目标本身一起排进挂机队列；做不了的（例如要打的妖兽材料、要找的飞剑）会在札记里列出来', '图鉴改版：顶部显示「人界总收集」完成度；新增器谱、丹方、百艺至宝、妖兽研究圆满、基础战法、后天体质、人王剑飞剑、成就几项进度', '图鉴新增「人王剑合成树」：五支合剑各列出 5 柄飞剑，得到过的打勾，没得到的写来源、点了跳过去；得到器谱后显示合剑名字，可直接追踪合铸；五剑齐聚后可追踪人王剑']],['0.65.0','2026-12-20',['新增「妖兽研究」：每种妖兽按跨世累计斩杀分五层（初识 10、识性 50、通晓 200、精研 500、圆满 1500 只；首领 1、5、15、40、100 次），转世不清零', '初识：看清它的战斗特性（技能、首领机制），对它伤害 +5%。没研究到时显示「战斗特性未明」；神识 40 级也能直接看破', '识性：看清完整掉率（之前显示 ?%），它的掉落 +15%', '通晓：对它伤害 +10%、受它伤害 -10%，专属材料几率 +30%', '精研：它身上的丹方、器谱、功法遗藏几率翻倍；收服几率 +20%', '圆满：对它伤害 +15%、受伤 -15%、掉落 +30%；每只圆满的普通妖兽让全局斩妖伤害 +1%，每只圆满的首领让首领伤害 +2%。高境界回低阶地图刷研究也有长期收益', '妖兽卡片底部显示研究层数和进度，鼠标停留看每层效果；图鉴 · 妖兽录里点妖兽看完整研究表', '新成就：知己知彼（任一妖兽研究圆满）、万妖图志（全部妖兽研究圆满）']],['0.64.0','2026-12-20',['新增「百艺至宝」九件，各是一门技艺的终极器物，留在储物袋里就一直生效（不可出售）：神农鼎（炼丹双倍 +10%、速度 +10%、经验 +10%、炸炉减免 +30%）、造化炉（炼器品质 +1、双倍、速度）、青帝锄（寻灵草双倍 +15%、速度 +10%、灵田产量 +25%）、开山神镐（掘灵矿双倍、速度 +15%、灵晶出现率 +50%）、建木神斧（取灵木双倍、速度 +15%）、天机笔（符箓威力 +20%、制符双倍与速度）、乾坤阵盘（阵盘次数 +50%、布阵经验与双倍）、河图洛书（修炼、神识、炼体、炼法经验，突破成功率 +5%）、万兽图录（灵兽伤害 +20%、御兽经验与速度）', '至宝要先得图谱：对应技艺到 75 级、并在这门技艺里累计做满 3000 次（神识、御兽 1500 次）后，每次活动都可能有所悟，有保底。图谱到手前配方不显示', '炼制要跨技艺：神农鼎、造化炉、青帝锄、开山神镐、建木神斧在炼器里炼，天机笔、万兽图录在制符里炼，乾坤阵盘、河图洛书在布阵里炼；材料是各技艺的顶级产出加混沌锭，炼器、制符、布阵列表里新分出「至宝」一类', '各技艺页的等级栏下多了一行至宝进度：60 级起显示「至宝 · ？？？」和还差的等级、次数；得到图谱后显示名字和去哪里炼；炼成后显示效果', '转世后至宝不随身，但炼成过的至宝图谱铭于道心，下一世自动带着图谱', '新成就：器成通神（炼成第一件至宝）、百艺宗师（集齐九件）']],['0.63.0','2026-12-20',['新增 15 种特殊丹药，让材料多出去处：悟法丹（功法熟练）、明心丹（招式与战法熟练）、兽血/龙血淬体丹（炼体）、灵兽丹（出战灵兽经验）、五种亲和丹（五行亲和 +150，可推进五行灵体）、五种战丹（10 分钟本系伤害 +20%）', '丹方要先得到才显示，留在储物袋里即可：炼丹 15 级后开炉偶有所悟（有保底）、丹鼎谷藏经阁有售（悟法丹、明心丹）、兽血淬体丹方从黑风妖狼身上得、龙血淬体丹方从黑水蛟身上得、灵兽丹方御兽时也可能得到。炼丹页会提示还有几张丹方没得到', '冷门材料有了用处：青松木、血枫木、白银矿、赤金矿、寒竹、玄黄石、火灵石、雷晶、紫檀灵木、铁木、朱砂、妖魂、妖兽肉、蛟龙逆鳞等都进了新丹方']],['0.62.1','2026-12-20',['场景里原来只飘「顿悟」两个字，现在直接写出得到了什么，例如「习得 《乙木长青经》」「进阶 「流光剑式」」「炼成 「焚炎体」」「成就 「元婴」」']],['0.62.0','2026-12-20',['首领战斗机制：五位地图首领各有专属打法，写在首领信息的「机制」里，战况面板实时显示', '九尾狐王：开战 3 秒后、之后每 8 秒蓄力狐火（2.5 倍伤害并灼身）。蓄力条显示在首领气血下方，冰封、震魂，或在蓄力期间打出它 6% 气血的伤害就能打断，打断后它被震住 1 秒', '白骨魔将：开场两层白骨甲，每 4 秒加一层（最多 5 层，每层减伤 10%）；破防招式命中会击碎一层。克制：破军/斩岳剑式、岩枪术、破甲装备', '炎龙：气血过半后狂暴，出手快 30%；每 10 秒蓄力龙息（3.5 倍伤害，护盾能挡，可打断）。克制：护身符、土法护体、控制', '玄武真灵：每 12 秒缩进玄甲 4 秒，受伤 -70%、每秒回 1% 气血；灼烧、中毒不受玄甲影响，中毒 5 层以上回血减半。克制：火法、木法', '天魔尊：六成气血以下召出魔影助战；三成以下天魔解体，每 6 秒蓄力天魔焰（4 倍伤害），可打断', '妖兽技能真正生效了（以前只写在信息里）：灼烧会让你灼身掉血、雷击附带额外伤害、冰封/震魂会让你的战法和招式暂停 1 秒、吸血会给妖兽回血、反震会把一部分伤害弹回给你。你身上的灼身、被控也有状态图标']],['0.61.5','2026-12-20',['撤回 v0.61.4 的自动装上：学会新功法时恢复为弹窗询问是否装上']],['0.61.4','2026-12-20',['学会新功法时，如果对应栏位空着，直接装上开始运转（离线时学会的也一样），不再弹窗询问。之前视频里功法学会了却没装上，就是因为那个询问被跳过了']],['0.61.3','2026-12-20',['所有选择框统一用下拉菜单，选项少的也不再平铺成一排按钮；功法栏位没有可用功法时，下拉里只有「空」，下方写明从哪里获得']],['0.61.2','2026-12-20',['功法页：某个栏位还没有可用功法时，直接写「还没有某某功法」，不再只显示一个「空」；并说明其余功法从哪里获得']],['0.61.1','2026-12-20',['修正：后天体质运转后，「灵根与体质」、修炼页灵根旁和属性统计里仍显示凡体或无，现在会显示运转中的后天体质']],['0.61.0','2026-12-20',['普通功法扩充 19 部，仍以小幅属性为主', '补齐五行主修：庚金剑典（金）、乙木长青经（木）、厚土载物诀（土），与原有的三昧火诀、玄冥真经凑齐五系', '首领遗藏：斩杀首领有几率得到功法，多次不出会保底（九尾狐王、白骨魔将、炎龙、玄武真灵、天魔尊各有所藏，含斩妖诀、破邪诀、暴斩诀、缩地成寸）。斩过该首领后，功法页会提示遗藏里还有功法', '宗门藏经阁新增流云步（入门身法）、灵犀诀（省灵力、加快斗法回灵）；魔道宗门是血影遁', '感悟新增：伐木口诀、开山诀、千机傀儡经、符箓真形、炼法心诀、观想图、吐纳法，取灵木、掘灵矿、傀儡、制符、炼法、神识、修炼都有了对应功法', '奇遇专属：雷音真诀、惊鸿步，只在「安葬前辈」一类奇遇里悟出', '未入魔时藏经阁不再显示魔道功法']],['0.60.0','2026-12-20',['后天体质：没有先天体质也能靠积累炼成，炼成后永久保留，同一时间运转一种（先天体质另算，一直生效）。在修炼页「灵根与体质」里查看进度和切换', '可炼成的体质：剑骨（持剑出手 2 万次或剑意斩 800 次）、金刚体（炼体 60 且撼山拳圆满）、天生神力（炼体 50）、五行灵体（五系各斩妖 300）、雷霆体（感电叠满 300 次）、焚炎体（引爆灼烧 300 次）、九阴绝脉（碎冰 300 次）、青木长生体（中毒叠满 300 次）、血魔体（魔道，血盾 1000 次）、丹心、灵瞳、玲珑符心（对应百艺累计次数）', '新体质：金刚体（气血 +15%、减伤 +5%、近战 +10%）、五行灵体（法术 +10%、五行轮转 +50%）、雷霆体（感电上限 +2、金系 +15%）、焚炎体（灼烧上限 +2、火系 +15%）、青木长生体（中毒上限 +5、木系 +15%）、血魔体（吸血 +5%、气血 +10%）', '五行亲和：用某系招式斩妖越多，该系伤害越高，100/300/1000/3000/10000 只各 +4%（最多 +20%）。没有这系灵根，也能靠它补上大部分差距', '先天灵根仍然最强（同系伤害 ×1.3、技艺经验加成），后天积累让任何灵根都能走任何流派']],['0.59.0','2026-12-20',['战法熟练：基础战法每出手一次涨一点熟练，分九层。每层伤害 +3%；三层起出手快 5%；六层起灵耗 -25%、剑意和战意积累 +25%。熟练层数显示在斗法配置 · 战法的选择框里，离线挂机也照样涨', '战法进阶：每种基础战法练到九层圆满，领悟对应的进阶战法，原战法保留，正在用的会自动换成进阶版。进阶战法从头练熟练，再练满还能再强 27%', '13 种进阶：普通攻击→归元式（战意 ×1.5）、疾风→流光剑式（1.3 秒、连击更多）、破军→斩岳剑式（195%、大幅破防）、藏锋→归藏剑式（每击剑意 6）、御剑→分光御剑（一次三剑）、撼山拳→崩岳拳（几率震魂）、灵力弹→灵爆珠、火弹→炎爆术（一次两层灼烧）、冰针→寒魄针（一次两针）、雷击→九霄雷（七成引雷）、青木刺→万木刺（一次两刺）、岩枪→山岳枪（大幅破甲）、噬血式→血魔式（吸血更多）', '兵器对基础战法的强化（青锋剑、玄铁重剑、寒霜剑、紫霄剑、人王剑）同样作用于对应的进阶战法']],['0.58.1','2026-12-20',['战况里敌人和你身上的状态改成带图标的小标签：灼烧、中毒、感电、寒气、冰封、震魂、抗控、护体、相生，以及你这边的剑意、护盾、战意满、调息；层数或剩余秒数写在图标旁，鼠标停留看说明']],['0.58.0','2026-12-20',['基础战法：普通攻击升级为独立的「基础战法」槽，不占六个招式栏，按自己的间隔一直出手；武技和法术照旧各自冷却。斗法配置 · 战法页第一格就是它，存方案时一起存', '共 13 种：普通攻击、疾风剑式（快、连击）、破军剑式（慢、破防、能碎冰）、藏锋剑式（专攒剑意）、御剑式（耗灵、吃神识）、撼山拳（吃炼体，空手 +30%）、灵力弹、火弹术（灼烧）、冰针术（寒气，满 5 层冰封）、雷击术（感电）、青木刺（中毒）、岩枪术（破甲）、噬血式（耗气血、吸血，魔道）。法术类战法走法术公式，吃炼法和法器', '领悟方式：初始有普通攻击；炼体 20 级撼山拳、炼法 15 级灵力弹、神识 30 级御剑式；五行基础法术修到三层得对应法术战法；持剑出手 300 / 1000 次得疾风、破军；拜入天剑阁或斩出 50 次剑意斩得藏锋；入魔得噬血式。没领悟的在选择框下方写着条件', '战意按出手间隔积累，慢招一次给得多；剑意每种剑式攒法不同（藏锋 4、破军 2.5、御剑 1.5、普攻 1、疾风 0.6，暴击翻倍）', '装备联动：青锋剑强化疾风剑式、玄铁重剑强化破军剑式、寒霜剑强化冰针术、紫霄剑强化雷击术，各 +20%；人王剑强化所有剑系战法 +25%', '灵力不足时怎么办（斗法配置 · 战法）：自动聚气（旧做法，默认）、持续作战（不停手，灵力低于三成时边打边调息）、自动切换（耗灵战法打不起时换成备用战法，回到设定比例再换回）、丹药优先（先吃回灵丹）', '战况面板：出手条按当前战法命名，显示剩余秒数；下面一排六个招式图标，转冷却遮罩和秒数，出手时发光，蓝框是灵力不够、橙框是战意不够，聚气时变灰；点图标看招式详情。剑意、护盾移到你这边显示，敌人那边加了寒气层数', '场景动画：疾风剑式快剑光、破军剑式蓄力重斩、御剑式飞剑飞出再飞回，法术战法用对应的火弹、冰针、雷电、灵刺、岩枪；伤害数字跟着命中出现，基础战法的数字放在稍低的位置，不和招式名叠在一起']],['0.57.0','2026-12-20',['武技与法术联动：同系招式互相配合，低阶招式到后期也有用。招式页每个招式下写着「联动」，战况里显示感电、相生、剑意层数','火：火球、烈焰叠灼烧；焚天火、三昧真火、龙炎吐息会引爆目标身上全部灼烧，每层伤害 +40%','冰：冰封的敌人被任一武技打中会碎冰，伤害 ×1.6，冰封随之解除','雷：雷击给目标叠感电（最多 5 层），每层让你所有攻击的暴击 +4%','木：木系法术对中毒的目标每层毒 +6% 伤害','土：土系法术命中凝护体罡气（每次气血上限 3%，最多 20%），挡伤害，护体在时反震 ×1.5','五行：法术按相生顺序（金→水→木→火→土→金）接着施放 +15%；15 秒内五行法术都放过一遍，追加一记五行轮转（20 秒一次）','剑：持剑普攻积剑意（暴击 2 点），吃兵器的剑式命中 +5；满 20 自动斩出剑意斩','体修：炼体 40 级起，武技附带气血上限 2% 的伤害','吸血：满血时吸来的血一半凝成血盾（最多气血上限 15%）']],['0.56.2','2026-12-20',['合剑与人王剑的配方，得到器谱之前不再显示']],['0.56.1','2026-12-20',['合剑和人王剑的配方需要先得到器谱（留在储物袋里即可，不消耗）：红尘剑谱（炼器 60 级后炼飞剑偶遇，有保底）、五行剑谱（玄武真灵，有保底）、万妖剑谱（天魔尊，有保底）、天罡剑谱（宗门宝库，真传以上；或自建宗门打赢宗门战）、太古剑谱（寒渊、天外魔域秘境宝箱，有保底）、人王剑谱（五柄合剑同在身边时自悟）','没有器谱时，这条配方不会出现在炼器列表里，得到器谱后才显示','人王剑改为普通炼器配方：撤掉单独的剑谱面板和剑匣。五柄合剑（红尘、五行、万妖、天罡、太古）各是一条炼器配方，材料就是对应的五把飞剑（法宝囊里闲置的，任意品质）加锭与灵晶；人王剑的配方用五柄合剑','人王剑的「万剑归宗」改为按你得到过的飞剑种类计数（图鉴里的飞剑，最多 25 种）','配方要用的飞剑，自动卖出和一键卖出都会留下最后一件；法宝囊和配方里会标出「合剑材料」']],['0.56.0','2026-12-20',['装备改为固定特效：新炼出、掉落、买到的法宝不再带随机词条，也不能洗练。每件法宝的属性和特效固定，品质只影响数值大小（每品 +10%）。旧存档里已有的词条保留，标为「旧词条」','新增「升品」：融一件同名法宝 + 灵晶，必定升一品；没有同名法宝时改耗四倍灵晶','新增 19 件同阶可选装备，按流派区分：速攻（狼牙刃）、毒修（青藤剑）、破甲（碧落刺）、吸血（血纹刀）、斩妖（斩妖刀）、烈火（焚天剑、金乌剑）、雷修（雷羽剑）、重击（镇岳重剑）、控制（寒魄剑）、破魔（破魔剑）、节能（灵枢剑）、渡劫（斩劫剑、御雷靴）、血魔（天魔骨剑），以及幻月披风、龙鳞甲、玄武盾、长生玉佩','新增 10 种妖兽专属材料（狼王牙、九尾灵毛、蛟龙逆鳞、魔将骨髓、雷鹰翎羽、炎龙心火、玄龟甲壳、玄武精血、金乌真羽、天魔骨），都有保底；妖兽卡片上会写掉率和还差几只保底。妖宝也加了保底','新增秘境残兵：五个秘境的宝箱会出残剑（25%，四次必出），在炼器里修复成古剑','新增宗门器谱：五大正道宗门宝库可兑换本门传承剑；拍卖会偶尔也会拍别家的','新增「人王剑谱」（炼器页顶部）：把飞剑放进剑匣，红尘、五行、万妖、天罡、太古五支各 5 柄。剑匣跨世保留。一支集满可合成一柄合剑（必定成功），五柄合剑再铸人王剑。人王剑随境界解封，带「万剑归宗」：每 2 秒剑匣里每柄剑化作剑影追击。铸成后以后每一世都能花灵晶召回','剑谱需要但还没入匣的飞剑，自动卖出和一键卖出都会跳过最后一件']],['0.55.0','2026-12-19',['后期平衡：法宝威压。后期妖兽与首领有护体罡气：兵器阶位不够伤害大减，法衣阶位不够受伤大增；首领要求比本地妖兽高一阶（天魔尊要五阶法宝），不穿法宝打不动最终首领','妖兽卡片会写出需要几阶法宝、你差几阶、伤害和受伤的倍数；法宝说明里标出阶位，本命法宝算高半阶','功法熟练的加成（伤害、减伤、经验、速度）只对运转中的功法生效，不再按学会的全部功法叠加；原先学满功法会白得九成伤害和九成减伤','首领不再一次解锁永久刷：每次现身都要先在本地斩妖 30 只。挑战首领后自动转斩本地妖兽，攒满了自动再战首领']],['0.54.0','2026-12-19',['丹鼎谷专属玩法「丹方参悟」：内门弟子起，每张丹方各自积累心得，炼成一炉得 1 点，炸炉也得 2 点，弟子与傀儡代炼得一半','每张丹方五层：熟稔（炸炉 -25%）、省料（15% 不耗材料）、火候（20% 多出一炉）、精炼（炸炉 -50%、30% 省料）、丹成（40% 多出一炉、经验 +20%）','省料、多出一炉时场景上会冒字；宗门页顶部画出丹炉与丹方，炼丹时炉火点燃','离开丹鼎谷后心得保留，但加成要回到丹鼎谷才生效']],['0.53.0','2026-12-19',['天剑阁专属玩法「剑冢」：内门弟子起，可把本命法宝送入剑冢温养，离线也在积累剑意','剑意越高，近战与武技攻击、暴击、飞剑御法、渡劫斩雷都越强，出剑后也一直有效；温养期间飞剑不在身边，飞剑御法和斩雷暂停','剑冢共九层，每层剑意满了要出剑挑战守灵（真打），胜了上限提高、温养更快，并得灵晶','剑品越高温养越快；宗门页顶部画出九层剑冢，当前层发光，温养时飞剑悬在冢上']],['0.52.2','2026-12-19',['宗门疆域图重画成纸本舆图：山峦、江河、湖泊、林木与祥云，各地按样子画出城池、灵脉、妖巢和敌宗山门','本宗疆土用青绿晕染，占领的地方插上本宗旗帜，附庸、盟友、吞并的敌宗盖上朱印，覆灭的山门画成残垣','可占领的地方有金圈、可征伐的敌宗有红圈，战力不足的地方褪成灰色；左下角有图例']],['0.52.1','2026-12-19',['出征卡上的「已战」秒数和双方兵力改为实时跳动，不再隔几秒才刷新一次']],['0.52.0','2026-12-19',['宗门战改为真打：两军各有兵力，每息互相杀伤，谁先耗尽谁输；出征时双方各有一次士气起落，弱的一方也有机会','宗主亲征时你亲自上阵，用平时的斗法配置（法术、丹药、符箓、灵兽）挨个迎战敌将：精英弟子 ×3、长老 ×2、敌宗宗主。敌将会真打你','斩一名精英弟子削敌兵力 8%，斩长老削 12%，斩宗主即刻得胜；你在阵中时弟子杀伤 +20%。你倒下或离阵，弟子兵力 -20% 并独自苦战','三个敌宗强弱分明：落云宗元婴初期可战，玄天剑派、万魔窟要更强的修为','战后按兵力损失折损弟子，输了折损更多；出征面板能看到敌宗出战名单和各人气血、攻防','战斗画面里的伤害数字来自真实战况，双方兵力条实时变化']],['0.51.2','2026-12-19',['宗门战加入战斗画面：两宗弟子在阵前交锋，刀光、扬尘、伤害数字，底部气势条随战况拉锯；宗主亲征时你也在阵中冲杀','打赢后全屏「大捷」：敌旗倒下、我旗升起、金光与彩屑，列出双方战力与胜率，再从五张令牌里选处置方式，最后显示得到的库银、灵晶和弟子','打输则是灰色的「兵败」画面，写明损失']],['0.51.1','2026-12-19',['宗门战改为出征一段时间才回报：派遣弟子约 20 分钟，期间你照常修行；宗主亲征约 10 分钟，期间你不能修炼、斗法、做技艺或渡劫，输了身受重伤','页面顶部显示出征进度，可以随时撤兵（军资不退）；打赢后从这里处置败宗','同一时间只能有一支队伍在外征战']],['0.51.0','2026-12-19',['宗门战不再是战力门槛：出征前看胜率，可选「派遣弟子」（花库银作军资）或「宗主亲征」（你的战力按两倍算，输了会受伤），还能消耗 5 张攻击符、带上战傀加成','输了气运 -15、声望 -5，宗门要歇半小时才能再战','战胜后选处置：吞并（收编弟子、灵脉 +1）、收为附庸（每次结算上缴库银）、掠夺（一次大量库银和灵晶，恶业 +2，对方戒备更严）、结盟（收入 +10%、外敌来犯时助战，善缘 +1）、覆灭（战利品最多，恶业 +5）','疆域图上的敌宗会标出已吞并、附庸、盟友或已覆灭']],['0.50.0','2026-12-19',['奇遇完全不弹窗：触发后在当前页面顶部出现一张卡片，直接在卡片上选，结果写进札记并在卡片上停留片刻','坊市行情：每 6 小时一件大事（丹道大会、妖兽围城、新矿脉现世、宗门大战、灵田受灾、正魔大战、突破之潮……），对应货类的买价、卖价和收购单报酬跟着涨跌，最多 ±50%','拍卖会（筑基起）：每 12 小时一场 5 件拍品——极品法宝、妖宝、突破丹、洗灵果、没学过的玉简、灵晶；委托出价、先冻结灵石，落槌时价高者得，只付对手出价的 1.05 倍，没拍到全额退还，离线照常结算','魔道黑市专属：血煞丹（煞气 +40%、立得修为）、改命丹（恶业 -3）、《血神子》玉简、上品噬魂幡；黑市高价收妖材，卖妖丹、妖骨、妖魂多得五成']],['0.49.0','2026-12-19',['核心弟子：自建宗门可收 3 名亲传弟子（宗门六品、三品时各多一名），各有名字、年龄、灵根、悟性和天赋','升仙大会每 6 小时一批 3 名候选，用库银收徒；奇遇里救下伤修，也可能有少年拜入门下','弟子随宗门结算修炼成长、自己突破，最高到你当前境界的上限；九种天赋：丹道奇才、器道天成、灵植妙手、经商奇才、天生剑骨、天命之子、过目不忘、厚积薄发、心性沉稳','职责：闭关修炼、丹堂、器堂、灵田峰、经商、守山，各提高对应产出、库银或宗门战力，有对口天赋效果 ×1.6','赐丹（折八成修为给弟子）、赐宝（闲置法宝变成弟子战力）、传功（成长 +20%）','立继承人：转世后弟子按一天的岁月继续修行，继承人执掌宗门；你回到山门时会有一段重逢，可以显露信物重归宗门','宗门四品起，晋升要求有金丹以上的核心弟子']],['0.48.0','2026-12-19',['开宗立派要筹备：3,000 灵石、100 青竹、20 赤铜锭','自己给宗门起名，选称谓（宗、门、阁、谷、山、教、殿）','选山门：青山福地、赤铜山脉、地火洞天、万兽山谷、雷鸣山脉、海外仙岛，魔宗还有幽冥深渊，各有长期加成','定宗门理念：清静无为、以剑证道、丹道济世、万法归一、弱肉强食','开宗时有立派仪式，记下开山祖师和第几世立宗','宗门品阶：九品「草创山门」到一品「人界仙门」，看灵脉、声望、弟子、宗主境界和建筑总等级自动晋升；每升一品收入 +8%、居所上限 +5、宗门战力 +10%','转世后宗门品阶降一品']],['0.47.0','2026-12-19',['坊市改版，分商铺、收购、委托三页','商铺：常驻货（基础材料与常用丹符，按境界开放，随时有货）、限量货（突破丹、护法阵盘、灵晶等，每 6 小时补货）、珍宝（每 4 小时换 4 件：好法宝、没学过的玉简、稀有材料）','收购单：六家势力同时挂 6 张，分普通、良品、上品、极品，品质越高报酬越多；可锁定，缺东西时「安排生产」一键排进挂机队列','委托：给任意物品设「保留多少，多出的自动卖」，给常驻货设「低于多少自动买到多少」，再设最少留多少灵石；每 30 秒执行，离线也照做','坊市声望：交付收购单积累，越高买价越低、收购报酬越高','账簿总览加上近一小时的坊市交易','更新后第一次进游戏，会弹出这期间的更新内容']],['0.46.1','2026-12-19',['煞气影响修炼：清明 修为 +5%；煞气凝身 -5%、杀意凌然 -10%、煞气冲霄 -15%。斩妖攒煞气、闭关前先化煞，成了一组取舍']],['0.46.0','2026-12-19',['煞气重做：上限随境界成长（炼气 100 → 化神 10,000，魔修多五成），效果按占上限的比例分五阶——清明、杀意初显、煞气凝身、杀意凌然、煞气冲霄，越高伤害暴击越强、灵力恢复越差（不影响修炼经验）','斩妖每只 +0.5%、首领 +5%，不再几十只就满','心魔劫强度改看恶业（每点 +6%），只有煞气冲霄时心魔再加强；煞气本身不再加强天雷','正道新增「清心化煞」（筑基起）：每次化去 5% 煞气，转为修为和神识；魔道血炼改为每次耗 5%，一满条折合本境界 4% 修为，随境界成长','煞气管理：修炼页点煞气打开面板，可设「斗法时自动处理」——煞气到设定比例就自动去血炼或化煞，降下来再回去斩妖，离线也照做','魔修渡劫血盾改为每层耗 20% 煞气']],['0.45.0','2026-12-19',['飞剑御法：飞剑的攻击也加法术威力（每点攻击 +0.4%），法修也用得上好剑；属性面板的法术威力会列出这一项','神识补两档不耗材料的修行：20 级「凝神听风」、30 级「内观识海」，从观想到夜观星象不再一下跳十几倍']],['0.44.0','2026-12-19',['法宝囊不设上限；法宝囊里新增「新得法宝自动卖出」（默认不卖）和一键卖出闲置凡品、良品，妖宝、穿着的和本命永远不卖','修复成就误触发：「入门」要真正拜入宗门，「巧夺天工」要亲手造出傀儡','血炼魔道显示真实修为收益','《血河经》的吞噬效果补上：斩妖时吞噬精血，回复 5% 气血','自建宗门有了库银：弟子干活上缴、城池赋税进库，俸禄从库里发，不再扣你身上的灵石；显示每小时净收益和可维持多久，库银不足时暂停招募、欠薪时提醒；可以拨款或提取','吞并宗门收编弟子不超过居所上限，多出的遣散换库银；派遣占领至少要 5 名弟子','散修自立门户不再写成叛出宗门','渡劫推演里不掉血的雷显示「完美抵御」','奇遇不再突然弹窗打断操作：触发后屏幕右下角出现「奇遇」按钮，方便时再点开','轮回页写清宗门继承：自建宗门保留但衰落，拜入他宗的身份要重新拜入','护法阵盘说明改成新版渡劫的阵法吸收']],['0.43.1','2026-12-19',['六条大道各有专属徽记：剑道立剑、法道五行法珠、体道金身拳印、丹道丹炉、器道锤与砧、阵符道阵盘符箓；参悟、详情和修炼页都换上了']],['0.43.0','2026-12-19',['新增「奇遇」：在线修行时每隔十几二十分钟，会按你正在做的事遇到一件抉择事件，每世每件只遇一次','十件奇遇：路遇伤修、古修洞府、幼兽求救、炉中丹方、同门争端、雷暴夜、心魔现形、斗笠怪人、前辈遗骸、天材地宝','选项有门槛（技艺等级、神识、战力、灵石、魔修），结果有灵石、材料、灵兽、功法、妖宝，或本世永久加成','善缘与恶业会累计，显示在修炼页；分别凑满 5 点可得道果「广结善缘」「杀伐果断」']],['0.42.0','2026-12-19',['大道提前：金丹即可参悟大道雏形（得第 1 层），元婴前可以随时改道、不损层数','元婴道心定向（第 2 层，修炼 70 级第 3 层），之后不能再改；化神掌握法则（第 4 层，修炼 90 级第 5 层）','每领悟一层都会在札记里提示；金丹道途加入「参悟一条大道雏形」']],['0.41.2','2026-12-19',['手机端：页面顶部加一条「最近去过」快捷栏，采集和制作之间来回切换不用再开菜单','手机端逐页回归（390 宽）：所有页面、斗法配置各栏、账簿、渡劫面板都没有横向溢出']],['0.41.1','2026-12-19',['账簿改版：顶栏新增「账簿」按钮，任何页面都能弹出查看，每 2 秒自动刷新','账簿分四栏：总览（实测收益与当前动作）、查动作（任选一门技艺，列出每个动作的每小时经验、产出、材料够多久，可直接挂上）、修为路线、灵力','突破成功弹窗里，新地图、法术栏位和新解锁的系统都带上图标']],['0.41.0','2026-12-19',['控制不能连锁：冰封或震魂结束后，妖兽有 2 秒抗控（首领 3 秒，且控制时间减半）；妖兽面板会显示抗控倒计时','吸血封顶：总吸血最多 25%，单次最多回 4% 气血，打首领减半，不会再永久满血','身外化身最多 2 具']],['0.40.1','2026-12-19',['斗法配置「丹符」里可以设丹药规则：疗伤丹和回灵丹各自的服用阈值、保留颗数，回灵丹还能设成只在首领战用','炼气、筑基突破前先看成功率：基础、道果、顿悟、灵根、突破丹、护法符各加多少','伤害统计的百分比合计正好 100%']],['0.40.0','2026-12-19',['新增「账簿」页（行囊里）：实测最近 15 分钟每小时的灵石、斩妖、各技艺经验与材料增减，以及库存还够用多久','账簿里算出当前动作的每小时收益：斗法看平均每场用时、每小时击杀、灵石、掉落与妖丹折合修为；采集制作看次数、经验、产出、炸炉与材料能撑多久','修为路线对比：每种修炼方式挂一小时能得多少修为、材料够多久','灵力运转：自然回灵、法术耗灵、净变化、多久后聚气、聚气占比、回灵丹能多撑多久；斗法配置的属性里也有一行']],['0.39.1','2026-12-19',['神识有了日常作用：每级暴击率 +0.1%、闪避 +0.1%、炼丹炸炉率 -0.4%（80 级时暴击 +8%、闪避 +8%、炸炉 -32%）']],['0.39.0','2026-12-19',['化神劫改为五行天雷加心魔劫：金雷破甲、木雷封疗、水雷噬灵、火雷灼烧、土雷震魂，最后一道心魔劫直攻道心','新增「道心」：神识越高道心越厚、心魔减免越多；道心破碎同样算渡劫失败','灵根亲和：天雷的五行与你的灵根相同，雷力 -15%','剑修斩雷：装着飞剑时，每道雷先斩去一部分雷力','体修淬体：每扛过一道雷按炼体等级回复气血','魔修血盾：耗 20 煞气凝一层血盾；魔修渡元婴劫另有心魔劫','六枚渡劫道果：天雷淬体、道心通明、剑斩天劫、万法归一、逆天而行、毫发无伤']],['0.38.1','2026-12-19',['渡劫加上场景动画：劫云随蓄势变亮，天雷劈下时闪屏、震动，护法阵在脚下转动，护盾化作金色光罩，伤害、阵法和护盾吸收的数字从人物身上飘出','渡劫成功后劫云散去，失败时人物黯淡']],['0.38.0','2026-12-19',['天劫重做：引动前先看准备页，列出每道雷的类型与威力、你的状态、各项准备和天机推演','天雷一道道落下，每道蓄势 8 秒；可以服丹、燃灵成盾、激发符箓，也可以交给「自动应劫」或直接结算','三种天雷：天雷、噬灵雷（另削灵力）、破甲雷（法衣和阵法只挡一半）','每道雷逐层结算：护法阵 → 减免 → 法衣 → 灵力护盾 → 护身符 → 气血，挡了多少都写出来','渡劫评价：毫发无伤 / 从容渡劫 / 有惊无险 / 险象环生；承受的雷伤转为炼体经验','失败不掉修为：给出失败分析和准备建议，并得一层劫后感悟（下次天雷 -5%，最多 4 层）','渡劫中途关掉网页，阵盘和破境丹会退回']],['0.37.0','2026-12-19',['修为圆满后，妖丹、妖元丹这类修炼动作自动停下，不再白白吃光（玉简里可改成继续炼化练熟练度）','天劫减伤改为相乘，雷伤最少保留一成五；护身符每道最多挡一半，不会再出现全是 -0','渡劫前先看生存预估：每道雷伤、总伤、稳/险/危，以及还能准备什么','入门引导之后，每个境界有一组「道途」推荐目标，替代一直显示的「你已筑基」','新习得功法时，如果对应槽位空着会问你要不要装上','回灵丹的说明改正为「灵力低于 30% 时自动服用」','化神突破弹窗不再重复写法术栏位 +1','换历练地图时默认回到妖兽标签','引导：青竹改为 12 根；挂机队列要排两项才算完成，「剩 N 个」一开始就满足的目标不能加入','测试面板的输入不会被刷新重置']],['0.36.6','2026-12-19',['取消自动装备：炼出或掉落的法宝放进法宝囊，自己穿；新手引导「穿上法宝」改为手动操作']],['0.36.5','2026-12-19',['手机上连续点按不再触发双击放大（双指缩放照常）']],['0.36.4','2026-12-19',['鼠标悬停在动作卡片或队列的经验数值上，显示修正明细：基础值、各来源加成、灵根亲和、新手加成、每次实得']],['0.36.3','2026-12-19',['挂机队列加图标：产物图标带技艺角标，目标类型用 ↻ 次数、▲ 等级、▼ 库存、∞ 不限标出','队列每项显示每次获得的经验、耗时、熟练度，以及这一项总共约得多少经验和熟练']],['0.36.2','2026-12-19',['手机端：挂机队列默认只显示当前一项，点「展开」看全部','手机端：历练页分成「战况、地点、斗法配置、属性统计」四个分页，不用一直往下滚','手机端：方案、分类等按钮改为换行排列，不再藏在屏幕外','突破过场结束后才弹出结果窗口，不再被大字挡住']],['0.36.1','2026-12-19',['灵力三种来源：自然回灵（斗法中每秒回 0.5%，不花代价）','自动聚气：灵力不够放法术、又没有回灵丹时，停手聚气，每秒回 8%，回到六成再出招，聚气期间不攻击','回灵丹：消耗材料，灵力低于三成自动服用，不用停手']],['0.36.0','2026-12-19',['新手引导：修正「历练涨修为」的误导；青竹改为备 8 根；炼回春丹只算炼成的；引导期间一阶妖丹保底，不会卡在炼化 3 次','引导最后一步改为「排个挂机队列」，入门后给出「冲击筑基」长期目标与提速说明，系统全部开放','自动完成的引导步骤会在札记里说明做了什么','修复：新角色直接获得「踏遍秘境」成就（已错误获得的会收回）','动作卡片和场景显示的经验改为实际获得值，并注明新手加成倍数','到达等级上限后显示「距大圆满还差多少、约多久」','历练页没在打怪时，场景显示正在做的事，不再误显示战斗','札记保留最近 30 条，刷新不再清空','第一次灵力耗尽时提示回灵散；斗法配置空槽给出获取途径与跳转']],['0.35.2','2026-12-18',['人物外形与捏脸回退到 v0.34 的样子，场景恢复原样']],['0.35.1','2026-12-18',['挂机队列每项显示进度条、当前进度和预计剩余时间，顶部显示整个队列约需多久','男修更像男的：宽肩、方下颌、整齐发际线、浓剑眉、细长眼']],['0.35.0','2026-12-18',['人物重画：交领长袍、宽袖、腰带玉佩，有眉眼表情','新增捏脸（玉简 → 形象）：体态、发式、发色、肤色、眼睛、眉形、常服、印记，可随机']],['0.34.1','2026-12-18',['动作卡片名字旁显示产物已有数量（法宝显示件数）','消耗材料写明每次用量和已有数量，并算出还能做几次']],['0.34.0','2026-12-18',['场景按动作变化：灵草分莲、芝、参、果、花、草；灵木分竹、雷击木、神木；矿分晶簇与矿脉','炼法各项归入观想、凝液、五行、灵泉、引雷五种画面并按材料着色','神识的神游类有元神出窍；修炼、神识的气场随炼化之物变色','御兽分驯兽、喂养（食盆里是喂的东西）、温养炼化、对练、巡山、兽阵操演','傀儡按品阶换颜色']],['0.33.0','2026-12-18',['只显示本境界能解锁的系统、技艺条目、历练地图和秘境，底部提示突破后还会开放多少','炼体每一项都有自己的画面：举鼎、负重、打木桩、磨皮、火灼、引雷、药浴、寒潭、服丹']],['0.32.0','2026-12-18',['还没到境界的技艺、秘境、宗门也能点开预览全部内容和收益（不能操作）','新手引导最后一步改为真正突破筑基后才算完成','根基分弹窗给出逐项明细：修行三门、百艺两门、灵根体质、突破准备']],['0.31.2','2026-12-18',['条件不足或未解锁的动作也显示耗时和每次获得的经验或修为']],['0.31.1','2026-12-18',['炼丹新增「回灵」分类，回灵丹不再混在杂丹里']],['0.31.0','2026-12-18',['连续斗法时灵力不再自己回复，停手后每秒回 5%','新增 5 种回灵丹（炼丹 3/18/36/56/78 级，一炉出两颗）','斗法配置「丹符」新增回灵丹格：灵力低于三成自动服用']],['0.30.1','2026-12-18',['灵力收紧：斗法中每秒只回上限的 0.4%，法术耗灵为面板 2.5 倍；连放法术约只能放出不限灵力时的一半多','不斗法时每秒回 5% 灵力','怪物蓄力条改为平滑走动，出手前改为身后泛红光，减少卡顿']],['0.30.0','2026-12-18',['场景：人物显示发冠、披风、宗门配色，穿妖宝有妖气','场景：元婴分身、宗门弟子、出战灵兽出现在画面里','斗法：怪物名与蓄力条、出手前发红、暴击大字与震屏、斩杀爆散、首领暗红氛围、妖宝爆光','场景顶部显示进度条、剩余时间，完成时飘出经验和物品','昼夜跟本机时间；寒渊下雪、焚天原火星、落霞谷薄雾、天外魔域紫光','炼丹火色随丹药品级变化；修炼时显示正在炼化的东西','场景可收起，滚动时自动缩小；玉简里可开「减少动画」','法术不再必中：看炼法、神识和对方防御，克制五行更准','新手引导和历练页说明五行克制','修复：斗法配置的分页（战法、装备等）点不动','修复：战斗中偶尔点按钮没反应']],['0.29.2','2026-12-18',['物品的「从哪来 / 用在哪」每条前面加上对应系统的图标']],['0.29.1','2026-12-18',['储物袋物品详情移到右侧，随滚动停留；手机上从底部弹出']],['0.29.0','2026-12-18',['储物袋分类：灵草、灵木、矿石、炼材、妖材、丹药、符箓、阵盘、秘籍、珍宝、灵田，可筛选，类内按价值排序，悬停显示名称和数量']],['0.28.0','2026-12-18',['首领移出寻常斩妖，改到「首领挑战」：在该地斩妖满 30 只后现身']],['0.27.1','2026-12-18',['采集技艺不再分类']],['0.27.0','2026-12-18',['灵力真正限制施法：斗法中回灵变慢、法术更耗灵力','炼器、炼丹、制符、布阵的配方直接显示产物效果，修复一串 undefined','各技艺条目分类，可按类别筛选','引导期间储物袋、法宝囊、坊市等随时可看；新炼的法宝自动穿上空部位','怪物卡片重排：属性网格 + 掉落带名称','斗法不再给炼体、炼法经验']],['0.26.2','2026-12-18',['炼器熔矿画面：火移到坩埚下方的炉架里']],['0.26.1','2026-12-18',['各技艺的条目按解锁等级排列，不再跳级']]];
const SECTS=[
{id:'ql',n:'青岚宗',tag:'正道 · 百艺兼修',c:'#2f8f7a',el:'木',aff:{xp_herb:.06,xp_farm:.06},d:'东域第一大宗，丹剑阵三峰并立，什么都教，什么都不偏。',b:{xp_all:.03},gf:['changchun','hunyuan','jingang','shenxing','wuxing','duer'],v:[['pu_tiangang',2000],['sw_ql',900],['mj_jianqi',600],['mj_tiangang',600],['xisui',300],['fu_pojin',120],['lingmai',1500]],kq:.4},
{id:'dd',n:'丹鼎谷',tag:'正道 · 丹药灵植',c:'#e2783a',el:'火',d:'谷中地火千年不熄，门人人手一炉。突破丹药在这里最便宜。',req:{sk:'alch',lv:15},b:{xp_alch:.1,xp_herb:.05,farm:.1},gf:['changchun','duer'],v:[['pu_tiangang',2000],['sw_dd',900],['zhuji',45],['jinyuan',190],['ningying',520],['huashen',1500],['xisui',220]],disc:1,qs:['herb','alch'],kq:.2},
{id:'tj',n:'天剑阁',tag:'正道 · 剑修炼器',c:'#9cc8ff',el:'金',d:'阁中只论剑，不问出身。门人斩妖最多，炼器也一流。',req:{k:'kills',n:100},b:{xp_forge:.08,xp_ti:.05},gf:['hunyuan','jingang','shenxing'],v:[['pu_tiangang',2000],['sw_tj',900],['mj_jianqi',450],['mj_tiangang',450],['lingjing',90],['xisui',300]],qs:['mine','forge'],kq:.65},
{id:'wf',n:'万符门',tag:'正道 · 符{2|阵}{<2|箓}神识',c:'#c9a6ff',el:'水',d:'以符入道，门中藏有上古阵图。神识修行之法冠绝一方。',req:{sk:'fa',lv:15},b:{xp_fu:.1,xp_zhen:.1,xp_shen:.05},gf:['wuxing','duer','changchun'],v:[['pu_tiangang',2000],['sw_wf',900],['fu_pojin',80],['lingmai',1100],['lingjing',110]],qs:['fu','mine'],kq:.3},
{id:'yl',n:'御灵山',tag:'正道 · 御兽{3|傀儡}',c:'#d9b07a',el:'土',d:'满山灵兽，弟子与兽同修。{3|傀儡术也是此山一绝。}',req:{sk:'cult',lv:25},b:{xp_yushou:.1,beast:.1,xp_kui:.08},gf:['changchun','shenxing','jingang'],v:[['pu_tiangang',2000],['sw_yl',900],['shoudan',40],['fu_yushou',50],['leijie',600]],qs:['herb','wood'],kq:.5},
{id:'xh',n:'血河宗',tag:'掌法 · 血河一脉',c:'#c0303a',el:'',d:'血河之畔的老宗门，门人以掌法立身，一掌既出如大河倒卷。',b:{xp_cult:.05},gf:['jingang','duer','hunyuan'],v:[['pu_tiangang',2000],['peiyuan',20],['lingjing',100],['xisui',260]],kq:.7}];
SECTS.forEach(x=>x.gf.push('liuyun','lingxi','jinghong'));
/* 灵根亲和：默认全部经验 +3%；青岚宗本就有全部经验 +3%，亲和改为寻灵草、灵田经验 +6%（v0.108.1 设计定） */
const sectAff=x=>x.aff||{xp_all:.03};
const SECTM={};SECTS.forEach(x=>SECTM[x.id]=x);SECTM.dd.v.push(['df_wufa',1500],['df_mingxin',2000]);
const TOWNB=[
{id:'juchu',n:'弟子居所',d:l=>`弟子上限 ${10+l*10}`},{id:'tianfeng',n:'灵田峰',d:l=>`每次结算产灵草 ${l*3}`,need:3},
{id:'kuangmai',n:'矿脉',d:l=>`每次结算产矿石 ${l*3}`,need:3},{id:'linchang',n:'林场',d:l=>`每次结算产灵木 ${l*3}`,need:3},
{id:'dantang',n:'丹堂',d:l=>`每次结算产回春丹 ${l}、聚气丹 ${Math.floor(l/2)}`,need:4},{id:'qitang',n:'器堂',d:l=>`每次结算产锭 ${l}`,need:4},
{id:'cangjing',n:'藏经阁',d:l=>`传承 +${l*5}`},{id:'yanwu',n:'演武场',d:l=>`宗门战力 +${l*30}`},
{id:'hushan',n:'护山大阵',d:l=>`防守 +${l*40}`},{id:'zushi',n:'祖师殿',d:l=>`气运每次结算 +${l}`},
{id:'shoufeng',n:'灵兽峰',d:l=>`可派 ${l} 只灵兽守山，每只战力 +50`},{id:'kuidian',n:'傀儡殿',d:l=>`傀儡补人手：相当于 ${l*3} 名弟子`}];
const REGIONS=[{id:'r1',n:'青石灵脉',t:'lingmai',pow:150},{id:'r2',n:'安平城',t:'city',pow:200},{id:'r3',n:'黑风巢穴',t:'nest',pow:300},{id:'r4',n:'赤霞灵脉',t:'lingmai',pow:600},{id:'r5',n:'云州府',t:'city',pow:800},{id:'r6',n:'焚天巢穴',t:'nest',pow:1200}];
const RIVALS=[{id:'v1',n:'落云宗',pow:500},{id:'v2',n:'玄天剑派',pow:1500},{id:'v3',n:'万魔窟',pow:4000}];
MONM.jz_guard={id:'jz_guard',n:'剑冢守灵',sp:'rival',col:['#c8d2dc','#fff','#bfe8ff'],el:'金',hp:1800,atk:35,def:45,spd:2.3,xp:360,gold:[0,0],drops:[],boss:1,jz:1};
/* 宗门战敌将 */
const WARMON={v1:{el:'木',col:['#3a7a4a','#fff','#bfe8c0'],st:[[1040,60,70],[2450,90,100],[8400,120,130]],zz:'落云宗主'},v2:{el:'金',col:['#2f4a8a','#fff','#bfd8ff'],st:[[3030,140,150],[9900,200,220],[38000,260,280]],zz:'玄天剑尊'},v3:{el:'火',col:['#4a1a2a','#d0303a','#ffd23a'],st:[[11400,300,320],[32400,380,380],[109000,450,450]],zz:'万魔窟主'}};
RIVALS.forEach(V=>{const W=WARMON[V.id];['d','z','b'].forEach((k,i)=>{const [hp,atk,def]=W.st[i];MONM[`w_${V.id}_${k}`]={id:`w_${V.id}_${k}`,n:k==='b'?W.zz:V.n+(k==='d'?'精英弟子':'长老'),sp:'rival',col:k==='b'?[W.col[1]==='#fff'?'#e8f1f4':W.col[1],'#fff',W.col[2]]:W.col,el:W.el,hp,atk,def,spd:k==='b'?2.2:2.5,xp:Math.round(hp/6),gold:[0,0],drops:[],boss:k==='b'?1:0,war:V.id}})});

/* ---- 轮回 ---- */
/* 宿慧每级全部经验：v0.95 按规格 11 D 第二世用时目标由 5% 调到 12%（sim/v095/time4.py） */
const WISP=.12;
const PERKS=[
{id:'root',n:'灵根改良',hide:1,max:3,cost:l=>20+l*30,d:l=>`测灵根时取 ${l+1} 次中最好的一次`},/* v0.95 起作废（影响测灵结果），已买的按原价退道心 */
{id:'memory',n:'前世记忆',max:5,cost:l=>15+l*25,d:l=>`除修炼外，每个技艺的起始等级 +${l*3}`},
{id:'gold',n:'宿世积蓄',max:5,cost:l=>10+l*10,d:l=>`起始灵石 ${l*500}`},
{id:'wisdom',n:'宿慧',max:10,cost:l=>25+l*20,d:l=>`全部经验 +${Math.round(l*WISP*100)}%`},
{id:'relic',n:'遗物',max:1,cost:()=>60,d:l=>'转世可携带一件法宝'},
/* v0.95 前世传承三选一（轮回时下拉选一项）：只影响下一世的培养进度 */
{id:'lgcc',n:'灵根传承',max:1,cost:()=>120,d:l=>'轮回时可选前世提纯过的一系：来世挑这一系，开局就带前世该系的提纯次数'},
{id:'ggcc',n:'根骨传承',max:1,cost:()=>120,d:l=>'轮回时可选前世淬骨过的一门：来世挑这一门，开局就带前世该门的淬骨次数'},
{id:'dingti',n:'体质传承',max:1,cost:()=>150,d:l=>'轮回时可选一门前世根骨圆满（或先天道体）：来世挑这一门即已圆满'},
{id:'chongxiu',n:'重修旧路',max:5,cost:l=>20+l*20,d:l=>`技艺低于历世最高等级时，经验 +${l*10}%`},
{id:'xingti',n:'炼体易成',max:2,cost:l=>40+l*40,d:l=>`后天体质的炼成条件 -${l*15}%`},
{id:'chuan',n:'遗泽',max:2,cost:l=>40+l*40,d:l=>`转世可带 ${l+1} 样前世遗泽（招式、灵兽血脉、器谱丹方）`}];

/* 疗伤丹一炉几颗（规格 52）：单颗卖价同比除，凡按「颗」给或要的地方都同比乘；老存档迁移时手里的也乘。培元丹没有丹方，只在血河宗宝库，照回元丹办 */
const PILLK={huichun:5,huiyuan:12,shengsheng:15,dahuan:8,taiyidan:5,jiuzhuanhc:15,peiyuan:12};
/* ---- 坊市（规格 52）：什么都不卖，只有声望换 ----
   id、一份几件、要几点声望、r 从哪个境界起能换（没到不显示）。不限量 */
const XCH=[{id:'z_hufa',n:1,p:10,r:0},{id:'mj_zhangxin',n:1,p:15,r:1},{id:'mj_jingang',n:1,p:15,r:1},{id:'mj_chuanyun',n:1,p:25,r:2},{id:'lingjing',n:3,p:1,r:1},{id:'lingmai',n:1,p:40,r:1},{id:'xilingguo',n:1,p:80,r:1}];
/* 天罡剑的五柄镇派兵器，没入那个宗也换得到；自己宗门的在宝库里换，这里不摆 */
const XCHG=['sw_ql','sw_dd','sw_tj','sw_wf','sw_yl'].map(id=>({id,g:1,n:1,p:60,r:2}));

/* 升级门槛（XPT[l] = 升到 l+1 级的累计经验）
   XPD 原始曲线：宗门弟子用；按「本境界比例」给的修为也按它折算
   XPT 技艺：前 20 级门槛低（v0.116.3 以前是门槛不变、经验另乘 1+(20-级)×0.15，看上去等级越高收获越少）
   XPC 修为：同上，另把各境界的修为系数 CULTK 乘进门槛（以前是除在收获上，突破后数字反而变小）
   每级要的时间和以前一样，只是同一个动作每次的收获不再随等级、境界变少 */
const XPD=[0],XPT=[0],XPC=[0];{let p=0,q=0,c=0;for(let l=1;l<99;l++){p+=Math.floor(l+300*2**(l/7));XPD[l]=Math.floor(p/4);
 const d=(XPD[l]-XPD[l-1])/(1+Math.max(0,20-l)*.15);q+=d;c+=d*CULTK[Math.ceil(l/20)-1];XPT[l]=Math.round(q);XPC[l]=Math.round(c)}}
const xpT=k=>k==='cult'?XPC:XPT;
const lvl=(xp,T=XPT)=>{let l=1,h=99;/* 二分找级数：离线结算一秒要查几万次 */while(l<h){const m=(l+h+1)>>1;if(xp>=T[m-1])l=m;else h=m-1}return l};

/* ---- 系统按境界解锁（数字 = 需要的境界序号：1 筑基、2 金丹、3 元婴、4 化神） ---- */
const GATE={shen:0,farm:1,fu:0,yushou:1,sect:1,dong:1,zhen:2,dg:2,dao:2,kui:3};
const gateOk=k=>!GATE[k]||S.bt>=GATE[k]||(k==='sect'&&!!(S.meta&&S.meta.town));

/* ---- 旧突破品阶（v0.89 及以前按根基分定）：v0.90 起加成作废，只用来给老存档算一次性道心补偿 ---- */
const GRADE_OLD={1:['下品道基','中品道基','上品道基','天道筑基'],2:['九品金丹','八品金丹','七品金丹','六品金丹','五品金丹','四品金丹','三品金丹','二品金丹','一品金丹'],3:['凡婴','灵婴','玄婴','圣婴']};
const LAWS=[
{id:'jian',n:'剑道',c:'#f2e2a0',d:'近战与武技',dao:1,nodes:[{d:'全部伤害 +4%',b:{}},{d:'全部伤害 +4%，炼体经验 +20%',b:{xp_ti:.2}},{d:'全部伤害 +4%',b:{}},{d:'全部伤害 +4%',b:{}},{d:'剑意：全部伤害 +4%',b:{}}]},
{id:'fa',n:'法道',c:'#7fb8f0',d:'法术与灵力',dao:1,nodes:[{d:'全部伤害 +4%',b:{}},{d:'全部伤害 +4%，炼法经验 +20%',b:{xp_fa:.2}},{d:'全部伤害 +4%',b:{}},{d:'全部伤害 +4%',b:{}},{d:'法则加身：全部伤害 +4%',b:{}}]},
{id:'ti',n:'体道',c:'#d9a07a',d:'肉身与生存',nodes:[{d:'气血 +10%',b:{hpp:.1}},{d:'炼体经验 +20%',b:{xp_ti:.2}},{d:'减伤 +5%',b:{red:.05}},{d:'吸血 +3%',b:{steal:.03}},{d:'不灭金身：气血再 +20%，天劫伤害 -20%',b:{hpp:.2,trib:.2}}]},
{id:'dan',n:'丹道',c:'#ff9a5a',d:'炼丹与寻药',nodes:[{d:'炼丹经验 +15%',b:{xp_alch:.15}},{d:'炼丹速度 +10%',b:{spd_alch:.1}},{d:'寻灵草、灵田收获量 +10%',b:{yld_herb:.1,yld_farm:.1}},{d:'炼丹双倍几率 +10%',b:{dbl_alch:.1}},{d:'丹成九转：炼丹双倍几率再 +5%',b:{dbl_alch:.05}}]},
{id:'qi',n:'器道',c:'#a9b4c4',d:'炼器与掘矿',nodes:[{d:'炼器经验 +15%',b:{xp_forge:.15}},{d:'炼器速度 +10%',b:{spd_forge:.1}},{d:'掘灵矿、取灵木收获量 +10%',b:{yld_mine:.1,yld_wood:.1}},{d:'炼器双倍 +1.5%',b:{dbl_forge:.015}},{d:'器灵通神：炼器间隔 -10%',b:{cut_forge:.1}}]},
{id:'zhen',n:'阵符道',c:'#c890ff',d:'制符与布阵',nodes:[{d:'制符、布阵经验 +15%',b:{xp_fu:.15,xp_zhen:.15}},{d:'符箓威力 +20%',b:{fu:.2}},{d:'制符、布阵速度 +10%',b:{spd_fu:.1,spd_zhen:.1}},{d:'神识经验 +20%',b:{xp_shen:.2}},{d:'阵符通玄：制符、布阵双倍几率 +8%',b:{dbl_fu:.08,dbl_zhen:.08}}]}];
const LAWM=Object.fromEntries(LAWS.map(l=>[l.id,l]));

/* ---- 天机（规格 68）：道号只当名字，密令在入道那一页的「天机」里写。只留两条逆命：一系一门由天定，引灵、通脉的材料加倍 ---- */
const SECRET={
'天弃之人':{ni:'天弃之人',msg:'天道不予，偏要逆天而行'},
'身无长物':{ni:'身无长物',msg:'赤手空拳，两袖清风，叩问仙门'}};
/* v0.219 停用的密令：不再生效，天机录照旧写当年给过什么 */
const TJOLD={
'混沌初开':{root:['金','木','水','火','土'],mut:{},gu:['拳','掌','腿'],msg:'鸿蒙未判，五行俱全'},
'问道长生':{root:['水'],mut:{},gu:['掌','剑','腿'],msg:'此子与本门有缘'},
'剑心通明':{root:['金'],mut:{},gu:['剑'],msg:'剑意冲霄'},
'丹道通神':{root:['火'],mut:{},msg:'炉火纯青，丹成九转'},
'九幽寒体':{root:['水'],mut:{},msg:'寒气彻骨，九幽为伴'},
'力拔山兮':{root:['土'],mut:{},gu:['拳','掌'],msg:'力拔山兮气盖世'},
'万物有灵':{root:['木'],mut:{},msg:'草木皆有灵，清风为你引路'},
'符箓通玄':{root:['火','木'],mut:{},msg:'笔走龙蛇，符成通玄'},
'废柴逆袭':{root:['金','木','水','火','土'],mut:{},gu:['拳','腿','剑'],msg:'五行灵根，根骨却通三门——莫欺少年穷'},
'唯我独尊':{root:['土','水'],mut:{},msg:'厚土载水，气势沉雄，天上地下唯我独尊'}};
Object.assign(TJOLD,{
'金风玉露':{root:['金','木'],mut:{},msg:'金风过林，草木含锋'},
'金生丽水':{root:['金','水'],mut:{},msg:'金寒水冷，相生不息'},
'真金烈火':{root:['金','火'],mut:{},msg:'真金不怕火炼'},
'点石成金':{root:['金','土'],mut:{},msg:'土中藏金，厚积薄发'},
'春风化雨':{root:['木','水'],mut:{},msg:'雨润青木，生机不绝'},
'厚德载物':{root:['木','土'],mut:{},msg:'根深土厚'},
'水火既济':{root:['水','火'],mut:{},msg:'水火相济，阴阳自调'},
'地火明夷':{root:['火','土'],mut:{},msg:'地火潜行，光藏于内'},
'一拳开天':{mut:{},gu:['拳'],msg:'拳意如山'},
'掌中乾坤':{mut:{},gu:['掌'],msg:'掌纹里自有天地'},
'踏破山河':{mut:{},gu:['腿'],msg:'双腿生风'},
'一剑霜寒':{mut:{},gu:['剑'],msg:'骨中藏剑鸣'},
'踏雪无痕':{mut:{},gu:['腿'],msg:'身轻如燕'},
'降龙伏虎':{mut:{},gu:['拳','掌'],msg:'筋骨雄健，拳掌皆通'},
'龙行虎步':{mut:{},gu:['腿','拳'],msg:'行如龙，步如虎'},
'剑走偏锋':{mut:{},gu:['剑','腿'],msg:'人随剑走'},
'离火剑心':{root:['火'],mut:{},gu:['剑'],msg:'剑上有火，心中有剑'},
'金刚不坏':{root:['金'],mut:{},gu:['拳','掌'],msg:'金气入骨，百炼成钢'},
'行云流水':{root:['水'],mut:{},gu:['剑'],msg:'身如流水，剑似行云'},
'青木长春':{root:['木'],mut:{},gu:['拳'],msg:'生生不息，拳出如春雷'},
'厚土崩山':{root:['土'],mut:{},gu:['拳','腿'],msg:'一步一山崩'}});


/* ---- 灵根扩充：变异灵根、特殊体质、天材地宝 ---- */
const MUT={金:{n:'雷',c:'#a88aff',d:'法术附带麻痹，渡天劫伤害 -30%',b:{kw_thunder:1,trib:.3},aw:'扛过一次天劫时，有四成几率觉醒'},
水:{n:'冰',c:'#bfe8ff',d:'攻击附带冰冻，水系伤害 +20%',b:{kw_freeze:1,'el_水':.2},aw:'在寒渊斩妖，偶有觉醒'},
木:{n:'风',c:'#8fe0b0',d:'闪避 +8%，寻灵草、取灵木速度 +10%',b:{dodge:.08,spd_herb:.1,spd_wood:.1},aw:'身法闪避妖兽攻击时，偶有觉醒'},
火:{n:'炎',c:'#ff7a3a',d:'攻击附带灼烧，炼丹炼器经验 +15%',b:{kw_burn:1,xp_alch:.15,xp_forge:.15},aw:'开炉炼丹时，偶有觉醒'},
土:{n:'暗',c:'#8a6ab0',d:'吸血 +5%，炼体经验 +15%',b:{steal:.05,xp_ti:.15},aw:'炼体时，偶有觉醒'}};
const TIZHI=[
{id:'jiangu',n:'剑骨',w:3,c:'#f2e2a0',d:'近战与武技伤害 +25%',b:{melee:.25}},
{id:'danxin',n:'丹心',w:3,c:'#ff9a5a',d:'炼丹经验 +30%，炼丹速度 +10%',b:{xp_alch:.3,spd_alch:.1}},
{id:'lingtong',n:'灵瞳',w:3,c:'#7fe0c0',d:'寻灵草、取灵木、掘灵矿经验 +25%',b:{xp_herb:.25,xp_wood:.25,xp_mine:.25}},
{id:'shenli',n:'天生神力',w:3,c:'#d9a07a',d:'炼体经验 +30%，气血 +15%',b:{xp_ti:.3,hpp:.15}},
{id:'fuxin',n:'玲珑符心',w:3,c:'#e8c56a',d:'制符、布阵经验 +25%',b:{xp_fu:.25,xp_zhen:.25}},
{id:'jiuyin',n:'九阴绝脉',wuEl:'水',w:2,c:'#9fdcff',d:'水系伤害 +50%、攻击附带冰冻；但修炼经验 -10%',b:{'el_水':.5,kw_freeze:1,xp_cult:-.1}},
{id:'daoti',n:'先天道体',w:1,c:'#ffe07a',d:'全部经验 +10%，渡劫雷威 -5%',b:{xp_all:.1,bt:.05}},
{id:'jingang',n:'金刚体',w:0,c:'#e8b06a',d:'气血 +15%，减伤 +5%，近战与武技伤害 +10%',b:{hpp:.15,red:.05,melee:.1}},
{id:'wuxingti',n:'五行灵体',wuEl:'五行',w:0,c:'#f2d36b',d:'法术伤害 +15%',b:{spell:.15}},
{id:'leiti',n:'雷霆体',wuEl:'金',w:0,c:'#a88aff',d:'感电上限 +2 层，金系伤害 +15%',b:{shockCap:2,'el_金':.15}},
{id:'fenyan',n:'焚炎体',wuEl:'火',w:0,c:'#ff7a3a',d:'灼烧上限 +2 层（灼爆更猛），火系伤害 +15%',b:{burnCap:2,'el_火':.15}},
{id:'qingmuti',n:'青木长生体',wuEl:'木',w:0,c:'#7fcf7a',d:'中毒上限 +5 层，木系伤害 +15%，气血 +5%',b:{poisonCap:5,'el_木':.15,hpp:.05}},];
/* 后天体质：先天没有也能靠积累炼成，同一时间运转一种（先天体质另算，一直生效） */
const HOUTZ={
jiangu:{d:'持剑出手 20000 次，或斩出 800 次剑意斩',p:S=>Math.max((S.st.swingW||0)/20000,(S.st.jyz||0)/800)},
jingang:{d:'炼体 60 级，且撼山拳练到九层圆满',p:S=>Math.min(L('ti')/60,((S.bsm||{}).hanshan||0)/5000)},
shenli:{d:'炼体 50 级',p:S=>L('ti')/50},
wuxingti:{d:'金木水火土五系各斩妖 300 只',p:S=>ELS.reduce((a,e)=>a+Math.min(300,S.st.elKills[e]||0),0)/1500},
leiti:{d:'把敌人的感电叠满 300 次',p:S=>(S.st.shock5||0)/300},
fenyan:{d:'用高阶火法引爆灼烧 300 次',p:S=>(S.st.det||0)/300},
jiuyin:{d:'冰封炸开 300 次',p:S=>((S.st.suibing||0)+(S.st.bingbao||0))/300},
qingmuti:{d:'把敌人的中毒叠满 10 层 300 次',p:S=>(S.st.pois10||0)/300},
danxin:{d:'炼丹 5000 次',p:S=>(S.st.acts.alch||0)/5000},
lingtong:{d:'寻灵草、取灵木、掘灵矿合计 15000 次',p:S=>((S.st.acts.herb||0)+(S.st.acts.wood||0)+(S.st.acts.mine||0))/15000},
fuxin:{d:'制符、布阵合计 5000 次',p:S=>((S.st.acts.fu||0)+(S.st.acts.zhen||0))/5000}};
/* 五行亲和：用某系招式斩妖越多，该系伤害越高（每档 +4%） */
/* 首领机制：只有白骨甲、玄甲这两样（共用计时 C.bm.t）；会打人的本事在 bal.js 的 BAL.boss 和 boss.js */
const BOSSM={
huwang:{},
gujiang:{armor:4,ar0:2,get tip(){return `开场披两层白骨甲，每 4 秒再加一层（最多 5 层，每层减伤 10%）；掌法打中多半碎一层，别的招和基础战法每打中 ${BAL.gj} 次碎一层`}},
yanlong:{},
xuanwu:{shell:12,shf:4,tip:'开战 4 秒后、之后每 12 秒缩进玄甲 4 秒：受到的伤害 -70%、每秒回 1% 气血；灼烧、中毒不受玄甲影响，中毒 5 层以上回血减半'},
tianmozun:{}};
const ELAFF=[100,300,1000,3000,10000];
const TIZHIM=Object.fromEntries(TIZHI.map(t=>[t.id,t]));
const RBC=.2;/* v0.113 灵根同系技艺加成与系数无关（原 天灵根 40%～五灵根 6%） */
const RB={1:.4,2:.25,3:.15,4:.1,5:.06},RN={1:'单灵根',2:'双灵根',3:'三灵根',4:'四灵根',5:'五行灵根'};
const ELEMSK={金:['forge'],木:['herb','wood','farm','zhen'],水:['cult','shen','fa'],火:['alch','fu'],土:['mine','ti','kui','yushou']};

/* ---- v0.88 培养线（规格 05C）：灵根提纯、根骨淬骨、改命、异变与特殊体质、混沌灵根与先天道体 ---- */
/* 培养材料只用于培养：不进器谱、不能出售（zzk），坊市也买不到 */
Object.assign(ITEMS,{
jiaozhu:{n:'蛟珠',ic:'gem',c:'#5aa0b0',v:300,zzk:1,grow:1,d:'灵材。黑水蛟掉落（两成）。筑基提纯灵根；15 个炼一枚精魄，60 个换一枚灵髓'},
leijing:{n:'雷晶',ic:'gem',c:'#7a8aff',v:800,zzk:1,grow:1,d:'灵材。雷鹰掉落（两成）。金丹提纯灵根、引灵；15 个炼一枚精魄，60 个换一枚灵髓'},
hunjing:{n:'魂晶',ic:'gem',c:'#8a7aaa',v:2000,zzk:1,grow:1,d:'灵材。阴魂掉落（两成）。元婴提纯灵根；15 个炼一枚精魄，60 个换一枚灵髓'},
jinyan:{n:'金焰',ic:'flame',c:'#ffd23a',v:5000,zzk:1,grow:1,d:'灵材。金乌掉落（两成）。炼混沌灵根；15 个炼一枚精魄，60 个换一枚灵髓'},
yingu:{n:'阴骨',ic:'bone',c:'#ece6d8',v:300,zzk:1,grow:1,d:'骨材。白骨魔掉落（两成）。筑基淬骨'},
shisui:{n:'石髓',ic:'bone',c:'#8a7a5a',v:800,zzk:1,grow:1,d:'骨材。石蜥掉落（两成）。金丹淬骨、易筋、通脉'},
xuanjia:{n:'玄甲片',ic:'bone',c:'#4a8a7a',v:2000,zzk:1,grow:1,d:'骨材。渊海玄龟掉落（两成）。元婴淬骨'},
xinghe:{n:'星核',ic:'gem',c:'#ffd76a',v:5000,zzk:1,grow:1,d:'骨材。星兽掉落（两成）。炼先天道体'},
by_huwang:{n:'狐王本源',ic:'flame',c:'#ffd23a',v:3000,zzk:1,grow:1,d:'九尾狐王掉落（三成）。{2|拳门根骨圆满、炼成灵瞳}'},
by_gujiang:{n:'魔将本源',ic:'bone',c:'#d8c8a8',v:5000,zzk:1,grow:1,d:'白骨魔将掉落（三成）。{1|筑基时通脉}{2|、剑门根骨圆满、炼成玲珑符心}'},
by_yanlong:{n:'炎龙本源',ic:'flame',c:'#ff6a2a',v:8000,zzk:1,grow:1,d:'炎龙掉落（三成）。{2|金丹时通脉、腿门根骨圆满、炼成丹心}'},
by_xuanwu:{n:'玄武本源',ic:'blood',c:'#2f8f7a',v:12000,zzk:1,grow:1,d:'玄武真灵掉落（三成）。{2|掌门根骨圆满}{3|、元婴时通脉}'},
by_tianmozun:{n:'天魔本源',ic:'blood',c:'#a02a3a',v:20000,zzk:1,grow:1,d:'天魔尊掉落（三成）。{4|化神时通脉、炼先天道体}'}});
[['jiao','jiaozhu'],['leiying','leijing'],['yinhun','hunjing'],['jinwu','jinyan'],['shixie','shisui'],['haishou','xuanjia'],['xingshou','xinghe'],
 ['huwang','by_huwang',.3],['gujiang','by_gujiang',.3],['yanlong','by_yanlong',.3],['xuanwu','by_xuanwu',.3],['tianmozun','by_tianmozun',.3]].forEach(([m,id,p])=>{const x=MON.find(y=>y.id===m);if(x)x.drops.push([id,p||.2,1])});
const GROW={
  lc:['jiaozhu','leijing','hunjing','jinyan'],gc:['yingu','shisui','xuanjia','xinghe'], /* 筑基、金丹、元婴、化神 */
  n:[20,30,40],gold:[18000,41000,96000],yd:['yd2','yd3','yd4'],per:.05,
  jpPity:5,suiPity:10,jpCraft:15,suiCraft:60,
  yinling:{jp:1,m:'leijing',n:16},yijin:{m:'shisui',n:40},tongmai:{m:'shisui',n:16,by:'by_yanlong'},tmBy:['by_gujiang','by_yanlong','by_xuanwu','by_tianmozun'],
  tzBy:3,tzCui:2,mutTi:2,
  hd:{m:'jinyan',n:350,mut:3},dt:{m:'xinghe',n:350,by:'by_tianmozun',byn:5,body:3}};
/* v0.91 灵石买不到「第一次」：培养材料、首领本源、精魄、灵髓、器谱、传承信物、百艺至宝不进声望换、收购单，也不能卖 */
const noTrade=id=>{const it=ITEMS[id];return !!it&&!!(it.zbao||it.zzk||it.pu||it.grow||it.nt||it.lf)};
const JPOF={金:'jin_jp',木:'mu_jp',水:'shui_jp',火:'huo_jp',土:'tu_jp'};
const SUIOF={金:'leisui',水:'bingsui',木:'fengsui',火:'yansui',土:'ansui'};
Object.values(JPOF).concat(Object.values(SUIOF)).forEach(id=>{if(ITEMS[id])ITEMS[id].nt=1});
const BOSSJP={huwang:'mu_jp',gujiang:'jin_jp',yanlong:'huo_jp',xuanwu:'shui_jp'};
/* 灵根异变：事迹做满（无几率）+ 该系灵髓 1 + 该系已提纯两次；前世觉醒过的，事迹减半 */
const MUTAW={金:{d:'扛过天劫',n:1,p:()=>(S.gw.awk||{})['金']||0},水:{d:'在寒渊斩妖',n:300,p:()=>(S.gw.awk||{})['水']||0},
  木:{d:'闪避妖兽攻击',n:500,p:()=>(S.gw.awk||{})['木']||0},火:{d:'开炉炼丹',n:1200,p:()=>(S.st.acts||{}).alch||0},土:{d:'炼体',n:1200,p:()=>(S.st.acts||{}).ti||0}};
/* 05C 起新觉醒的异变、新炼成的体质用这套效果（纯数值部分不超过 +10%）；老存档已有的保留原效果 */
const MUTB2={金:{d:'法术附带麻痹，渡天劫伤害 -10%',b:{kw_thunder:1,trib:.1}},水:{d:'攻击附带冰冻，水系伤害 +10%',b:{kw_freeze:1,'el_水':.1}},
  木:{d:'闪避 +8%，寻灵草、取灵木速度 +10%',b:{dodge:.08,spd_herb:.1,spd_wood:.1}},火:{d:'攻击附带灼烧，炼丹炼器经验 +10%',b:{kw_burn:1,xp_alch:.1,xp_forge:.1}},
  土:{d:'吸血 +5%，炼体经验 +10%',b:{steal:.05,xp_ti:.1}}};
const TZB2={jiangu:{d:'近战与武技伤害 +10%',b:{melee:.1}},danxin:{d:'炼丹经验 +10%，炼丹速度 +10%',b:{xp_alch:.1,spd_alch:.1}},
  lingtong:{d:'寻灵草、取灵木、掘灵矿收获量 +8%',b:{yld_herb:.08,yld_wood:.08,yld_mine:.08}},shenli:{d:'炼体间隔 -6%，气血 +10%',b:{cut_ti:.06,hpp:.1}},
  fuxin:{d:'制符、布阵经验 +10%',b:{xp_fu:.1,xp_zhen:.1}},jingang:{d:'气血 +10%，减伤 +5%',b:{hpp:.1,red:.05}},
  jiuyin:{d:'武技带水（一成五几率冰冻），武技伤害 +10%',b:{wkw_freeze:.15,wuElDmg:.1}},leiti:{d:'武技带金（五成几率感电），武技伤害 +10%',b:{wkw_thunder:.5,wuElDmg:.1}},
  fenyan:{d:'武技带火（五成几率灼烧），武技伤害 +10%',b:{wkw_burn:.5,wuElDmg:.1}},qingmuti:{d:'武技带木（五成几率中毒），武技伤害 +10%',b:{wkw_poison:.5,wuElDmg:.1}},
  wuxingti:{d:'武技带五行（各两成几率灼烧、感电，半成冰冻），武技伤害 +10%',b:{wkw_burn:.2,wkw_thunder:.2,wkw_freeze:.05,wuElDmg:.1}},
  daoti:{d:'全部经验 +10%，渡劫雷威 -5%，根骨四门皆通',b:{xp_all:.1,bt:.05}}};
/* 灵根圆满、根骨圆满：本系法术、本门武技伤害 + BAL.wl.rt.full，九路一样（v0.210） */
/* 根骨圆满沿用的体质事迹：每门取一种原战斗体质 */
const GYTZ={拳:'shenli',掌:'jingang',腿:'wuxingti',剑:'jiangu'};
/* 仍可炼成的百艺类体质 */
const TZBAIYI=['danxin','lingtong','fuxin'];
/* 特殊体质：事迹（HOUTZ）+ 对应首领本源 3 + 相关一门已淬骨两次（百艺类体质任一门即可） */
const TZREQ={jiangu:['剑','gujiang'],jingang:['掌','xuanwu'],shenli:['拳','huwang'],wuxingti:['腿','yanlong'],leiti:['拳','gujiang'],fenyan:['拳','yanlong'],
  jiuyin:['掌','xuanwu'],qingmuti:['腿','huwang'],danxin:['','yanlong'],lingtong:['','huwang'],fuxin:['','gujiang']};

/* ================= v0.91 经济（规格 08） ================= */
/* 每小时斩妖收入（炼气~化神）：标准配装一类妖兽三路平均，灵石加掉落价值的一半（妖丹大半要拿去炼丹淬骨，不会全卖），设计线程定的表 */
const INC=[5700,36000,82500,191000,885000];
/* 祭炼每层起价（按法宝阶位 1~6）：层间 ×1.6；九件十层 = 2/4/8/14/33 小时收入，六阶按原来对五阶的比例 */
const JXBASE=[0,7,88,404,1636,17870,25750];
/* 聚灵阵每小时耗费按境界的缩放：化神收入比设计稿高出五成以上，等比上调 */
const LSZM=[1,1,1,1,1.8];
/* 妖王引子另收的灵石（狼王~金乌）：约半小时斩妖到手的灵石（标准配装九路平均，不算卖掉落），不随 INC 走。INC 含掉落半价，拿来定引子会让炼气要刷五小时 */
const YWYIN=[1500,12000,27000,75000,150000];
/* ---- 妖王（规格 09A）：第四类妖兽，每张地图一只。名字、机制参数集中在这里，改名只动这里 ----
   开启：本图首领本世已斩 YWOPEN 次；每次挑战耗一份引子（本境界基础妖材（YCAI）与一种二类妖兽的专属材料各 20 + 本图首领信物 1，都要在本图能打到 + YWYIN 灵石）
   hp/atk 为标定后的数值（起点：本图首领气血 ×6.5、攻击 ×2.5）；rage 秒后攻击 ×3，狂暴前首领单次伤害 60% 上限照样有效 */
const YWOPEN=10,YWDX=[5,10,20,40,80];
const YW=[
{id:'yw_lang',map:0,n:'啸月狼王',kao:'丹药',sp:'wolf',col:['#2a2a38','#c8c8d8','#ff3a3a'],el:'金',hp:8000,atk:130,def:24,spd:2,rage:120,
 yin:[['yaoxue',20],['baojin',20],['weimao',1]],sui:'fengsui',gf:'yw_xiaoyue',pu:'pu_yw1',mech:{bleed:.005,bleedMax:6,pillClr:3},
 tip:'撕咬叠流血：每层每秒掉 0.50% 气血，最多 6 层，不会自己消；服任意回复丹清掉 3 层。不带够丹就会被流血拖死'},
{id:'yw_jiao',map:1,n:'覆海蛟王',kao:'符',sp:'jiao',col:['#123a4a','#bfe0ea','#ffe07a'],el:'水',hp:100000,atk:380,def:60,spd:2.2,rage:120,
 yin:[['yaohun',20],['nilin',20],['gusui',1]],sui:'leisui',gf:'yw_fuhai',pu:'pu_yw2',mech:{shield:.08,shEvery:15,shAtk:.5,fuK:3},
 tip:'每 15 秒起一层水盾（盾量 = 自身气血的 8%，可叠）；有盾时攻击 +50%。攻击符打盾伤害 ×3'},
{id:'yw_peng',map:2,n:'九霄雷鹏',kao:'阵',sp:'bird',col:['#3a4ad0','#1a2a6a','#ffe07a'],el:'金',hp:1700000,atk:500,def:130,spd:2,rage:120,
 yin:[['yaogu3',20],['leiling',20],['longxin',1]],sui:'yansui',gf:'yw_jiuxiao',pu:'pu_yw3',mech:{bolt:.25,boltEvery:10,zhenCut:.6},
 tip:'每 10 秒一次全场落雷，伤害 = 你气血上限的 25%；布了防御类战阵（迷踪、两仪微尘、混元一气）时落雷 -60%'},
{id:'yw_hun',map:3,n:'万魂之主',kao:'灵兽与傀儡',sp:'wisp',col:['#2a1a4a','#8a6ac8','#7ff0d0'],el:'土',hp:8000000,atk:2300,def:260,spd:2.4,rage:120,
 yin:[['yaohun4',20],['guike',20],['wuxue',1]],sui:'bingsui',gf:'yw_wanhun',pu:'pu_yw4',mech:{hunN:3,hunEvery:20,hunCut:.4},
 tip:'每 20 秒召 3 个分魂；有分魂在场时本体受到的伤害 -40%。灵兽或战傀打中分魂一下，那个分魂就散了'},
{id:'yw_wu',map:4,n:'三足金乌',kao:'体法双修',sp:'crow',col:['#2a1a0a','#ffb03a','#ffe07a'],el:'火',hp:34000000,atk:3400,def:440,spd:2,rage:120,
 yin:[['yaogu5',20],['wuyu',20],['mogu',1]],sui:'ansui',gf:'yw_dari',pu:'pu_yw5',mech:{dual:.35,rageStep:5},
 tip:'身上同时带着法术状态（灼烧、中毒、寒气冰封任一，或 3 秒内挨过法术）和武技状态（震伤、破甲、失衡、剑痕任一）时，受到的全部伤害 +35%。开战 120 秒狂暴'}];
YW.forEach((y,i)=>{y.i=i;MONM[y.id]={id:y.id,n:y.n,sp:y.sp,col:y.col,el:y.el,hp:y.hp,atk:y.atk,def:y.def,spd:y.spd,boss:1,yw:1,ywMap:y.map,cls:4,xp:MONM[MAPS[y.map].boss].xp*3,gold:[0,0],drops:[]}});
/* ---- 规格 09B 宗门传承：夺取、守宗（名字数值都集中在这里，方便以后改） ----
   t 开放境界（2 金丹 / 3 元婴 / 4 化神），也决定对手数值取哪张图的首领与妖王、来犯批次基数；gift 论道献礼 [物品, 数量]（gear:4 = 四阶以上法宝）
   zz 宗主特色机制（从该宗新招式派生），接在妖王的战斗状态上（ywTick/ywHit/ywAtkM） */
const CCOPEN=[2,3,4],CCMAX=5,CCCD=7200,CCBASE={2:500,3:1500,4:3000},CCK=.1,CCPROT=30*86400,CCINV=86400,CCHATE=43200,CCLOSE=.2,CCGIVE=300;
const CCS={
dd:{t:2,mv:'danhuo2',rec:'ccdd',gift:['shengsheng',900],zn:'丹鼎谷主',zo:{atk:400},zz:{n:'丹火灼身',burnP:.002,burnMax:5,detEvery:12,detK:.02},tip:'每次命中给你叠一层灼身（每层每秒掉 0.20% 气血，最多 5 层）；每 12 秒引爆，每层造成你气血上限 2% 的伤害后清空'},
yl:{t:2,mv:'yuling',rec:'ccyl',gift:['lingshoudan',40],zn:'御灵山主',zo:{atk:445},zz:{n:'万兽合击',pack:1.2,packEvery:8},tip:'每 8 秒驱使兽群合击一次，伤害是它攻击的 1.20 倍'},
wf:{t:3,mv:'fuhai',rec:'ccwf',gift:['fu_mingwang',60],zn:'万符门主',zo:{atk:1900},zz:{n:'符海护体',shield:.04,shEvery:15,shAtk:0,fuK:2},tip:'每 15 秒起一层符海护盾，盾量 = 自身气血的 4%；攻击符打盾的伤害 ×2'},
tj:{t:3,mv:'wanjian',rec:'cctj',gift:['gear:4',6],zn:'天剑阁主',zz:{n:'万剑归一',jsMax:5,jsMul:2.2},tip:'每次命中积一层剑势，满 5 层后的下一剑伤害 ×2.20'},
ql:{t:4,mv:'qingmu2',rec:'ccql',gift:['jiuqiaodan',10],zn:'青岚宗主',zo:{hp:27000000},zz:{n:'青木回春',heal:.02,healEvery:10,healPoison:5},tip:'每 10 秒回复自身气血的 2%；身上中毒 5 层以上时只回一半'},
xh:{t:4,mv:'xuehedj',rec:'ccxh',gift:['yaoxue',600],zn:'血河老祖',zz:{n:'血河倒卷',xhEvery:10,xhCost:.03,xhMul:2.5,xhSteal:.5},tip:'每 10 秒自扣 3% 气血，下一击伤害 ×2.50，并按造成伤害的一半回血'}};
/* 弟子、长老照的是首领原来的气血和攻击（上面 MON 里写的那份）；五只首领自己在野外的数在 bal.js 的 BAL.boss，改那边不动宗门。
   长老：首领气血 ×2.5，攻击按境界 ×2.5 / ×2.3 / ×1.8（规格写 ×1.5，按验收「标准配装不嗑丹打不过」标定）；宗主：同阶妖王数值，zo 为标定后的改动 */
const CCZK={2:2.5,3:2.3,4:1.8};
const CCSTG=[['d','真传弟子','兵器谱'],['z','传功长老','一招一方'],['b','宗主','专属玩法']];
const CCRAGE=150,CCASK=300;
/* 本宗：新招玉简与方笺放进真传弟子宝库（rank ≥ 2 才能兑换） */
for(const id in CCS){const c=CCS[id],x=SECTM[id],a=ALLACT[c.rec],o=Object.keys(a.out)[0];ITEMS['ccf_'+id]={n:`${ITEMS[o].n}方笺`,ic:'slip',c:x.c,v:0,nt:1,d:`${x.n}秘方，留在储物袋里即可做「${ITEMS[o].n}」`};ITEMS['mj_'+c.mv].nt=1;
 x.v.push(['mj_'+c.mv,1200],['ccf_'+id,1500]);
 const bi=c.t,boss=MONM[MAPS[bi].boss],y=YW[bi];
 const mk=(k,n,hp,atk,o)=>{MONM[`cc_${id}_${k}`]={id:`cc_${id}_${k}`,n:(k==='b'?c.zn:x.n+n),sp:'rival',col:[x.c,'#fff',x.c],el:x.el||'火',hp:Math.round(hp),atk:Math.round(atk),def:k==='b'?y.def:boss.def,spd:k==='b'?y.spd:boss.spd,boss:1,cc:id,ccK:k,ccT:bi,xp:boss.xp*(k==='b'?3:k==='z'?2:1),gold:[0,0],drops:[],...o}};
 mk('d','真传弟子',boss.hp,boss.atk);mk('z','传功长老',boss.hp*2.5,boss.atk*CCZK[bi]);mk('b','',(c.zo||{}).hp||y.hp,(c.zo||{}).atk||y.atk,{ccb:1});
 c.zb={id:`cc_${id}_b`,n:c.zn,mech:c.zz,rage:CCRAGE,tip:c.tip}}
/* 宝库：青岚宗、御灵山宝库加入通灵丹方等已在上面；强夺每场多拿一件宝库里的物品（不含器谱、兵器、方笺、玉简） */
const ccLoot=id=>SECTM[id].v.map(v=>v[0]).filter(k=>ITEMS[k]&&!ITEMS[k].pu&&!k.startsWith('ccf_')&&!k.startsWith('mj_')&&!GEAR[k]&&k!=='pu_tiangang');
/* ---- v0.114 规格 25A：九种兵器、铭刻、共鸣 ---- */
const P9=['火','水','木','土','金','拳','掌','腿','剑'],FA5=['火','水','木','土','金'],WU4=['拳','掌','腿','剑'];
const PCOL={火:'#ff7a3a',水:'#5ab8ff',木:'#5fcf6a',土:'#d9b07a',金:'#f2d36b',拳:'#e8a05a',掌:'#c890ff',腿:'#7fd0b8',剑:'#cfe8ff'};
const WT={火:{k:'fan',n:'羽扇',ns:['青羽扇','赤翎扇','寒翎扇','星羽扇','紫霄扇','混元扇']},水:{k:'zhu',n:'宝珠',ns:['青灵珠','玄水珠','寒冰珠','星辰珠','紫霄珠','混元宝珠']},木:{k:'zhang',n:'灵杖',ns:['青木杖','玄藤杖','寒木杖','星纹杖','紫霄杖','混元杖']},土:{k:'yin',n:'法印',ns:['青石印','玄铁印','寒玉印','星辰印','紫霄印','混元印']},金:{k:'lun',n:'飞轮',ns:['青钢轮','玄铁轮','寒铁轮','星芒轮','紫霄轮','混元轮']},拳:{k:'quan',n:'拳套',ns:['青铜拳套','玄铁拳套','寒晶拳套','星纹拳套','紫霄拳套','混元拳套']},掌:{k:'palm',n:'掌套',ns:['青铜掌套','玄铁掌套','寒晶掌套','星纹掌套','紫霄掌套','混元掌套']},腿:{k:'tui',n:'胫甲',ns:['青铜胫甲','玄铁胫甲','寒晶胫甲','星纹胫甲','紫霄胫甲','混元胫甲']},剑:{k:'sword',n:'剑'}};
const WSP=[.05,.1,.16,.24,.41,.67],SWB=['qingfeng','xuanjian','hanshuang','xingyun','zxweapon','hyweapon'],WCOL=['#c9a46a','#a9b4c4','#bfe8ff','#ffd76a','#c890ff','#ff7a3a'];
SWB.forEach(k=>GEAR[k].wt='剑');
for(const p of P9){if(p==='剑')continue;const w=WT[p];for(let t=1;t<=6;t++){const id='wp_'+w.k+t,sb=GEAR[SWB[t-1]];GEAR[id]={n:w.ns[t-1],slot:'weapon',tier:t,c:WCOL[t-1],wt:p,...(FA5.includes(p)?{sp:WSP[t-1],el:p}:{atk:sb.atk})};const r=ACT.forge.find(x=>x.gear===SWB[t-1]);if(r){const nr={...r,id:r.id+'_'+w.k,gear:id};ACT.forge.splice(ACT.forge.indexOf(r)+1,0,nr);ALLACT[nr.id]=nr;GEARV[id]=GEARV[SWB[t-1]]}}}
/* 人王九种形态：法修形态法强 .79（= 125 ÷ 106 × .67），仍乘突破成长 */
const RWN={剑:'人王剑',火:'人王扇',水:'人王珠',木:'人王杖',土:'人王印',金:'人王轮',拳:'人王拳套',掌:'人王掌套',腿:'人王胫甲'},RWSP=.79;
/* 铭刻：每格能铭哪些路、给哪一类好处 */
const MKSL={weapon:P9,off:P9,hand:P9,neck:P9,ring:P9,head:P9,back:P9,armor:P9,feet:P9};
/* 铭刻：每件都加伤害（数在 bal.js 的 wl.mk），法衣另带招牌触发时回血，云靴另带出场自带招牌 */const MKCAT={armor:'heal',feet:'pre'};

/* v0.129 灵力（规格 30）：rg 战斗中每秒回上限的比例；u 各境界一招法术的价、c0 该境界常用招的面板耗灵（折价基准）、cap 一招最多占上限几成；trib 渡劫时每秒回上限的比例 */
const MPB={rg:.15,u:[65,258,585,1357,1875],c0:[6,12,22,26,22],el:{火:{3:1.04},水:{2:1.1},木:{2:1.2,3:1.32,4:1.05},土:{0:1.2,1:1.2,2:1.2,3:1.62,4:1.36},金:{1:.94,2:1,3:1.02,4:1.05}},cap:[.6,.6,.6,.63,.6],trib:.03};
const MKV={heal:{火: [0.0075, 0.0041, 0.003, 0.0025, 0.0015], 水: [0.0101, 0.0076, 0.0121, 0.0087, 0.0089], 木: [0.0084, 0.0199, 0.0073, 0.0034, 0.0033], 土: [0.001, 0.0006, 0.0006, 0.0006, 0.0005], 金: [0.0044, 0.0034, 0.0022, 0.0023, 0.0011], 拳: [0.0072, 0.0047, 0.0048, 0.0052, 0.0039], 掌: [0.0147, 0.0047, 0.0048, 0.0037, 0.003], 腿: [0.0062, 0.0054, 0.0055, 0.0063, 0.0066], 剑: [0.0212, 0.0103, 0.0125, 0.0127, 0.0097]},
pre:{火:0,水:1,木:1,土:.01,金:1,拳:1,掌:2,腿:.05,剑:2}};
const MKMAT=[['shiguike','weimao'],['baojin','weimao'],['leiwengu','gusui'],['leiling','longxin'],['guike','wuxue'],['wuyu','mogu']];
/* ---- v0.115 规格 25B：高级法宝固定铭刻、成形、老 19 件 ---- */
/* 宗门镇派兵器：固定形制与路 */
const SECTW={sw_ql:['木','青岚杖'],sw_dd:['火','丹火扇'],sw_tj:['剑','天剑'],sw_wf:['水','符纹珠'],sw_yl:['土','御灵印'],sw_xh:['掌','饮血掌套']};
for(const k in SECTW){const [p,n]=SECTW[k],g=GEAR[k];g.wt=p;g.n=n;if(FA5.includes(p)){g.sp=+(WSP[g.tier-1]*g.atk/GEAR[SWB[g.tier-1]].atk).toFixed(3);g.el=p;delete g.atk}}
GEAR.sw_ql.fx={xp_all:.03,el_木:.05};GEAR.sw_xh.fx={steal:.04,men_掌:.06};
/* 兵器以外八格高级法宝：归路（固定铭刻），招牌类效果换通用 */
const ADVMK={huanyue:'腿',longlin:'土',yulei:'金',xuanwudun:'土',changsheng:'木',yb_huzhu:'火',yb_langya:'拳',yb_huqiu:'腿',yb_guzhu:'水',yb_manjia:'土',yb_jiaoxue:'水',yb_huoxin:'火',yb_xiejia:'土',yb_yingguan:'金',yb_bingjie:'水',yb_hunyu:'木',yb_guibei:'土',yb_xuanwu:'土',yb_mozhi:'掌',yb_xingzhao:'拳',yb_wuyu:'火',yb_mozun:'剑',yb_yw1:'腿',yb_yw2:'水',yb_yw3:'金',yb_yw4:'掌',yb_yw5:'火'};
for(const id in ZSB)ADVMK[id]=ZSB[id][0];
const FXSWAP={longlin:{red:.06},yulei:{dmg:.03,trib:.03},xuanwudun:{red:.08},yb_huzhu:{el_火:.15},yb_langya:{wuElDmg:.05},yb_manjia:{red:.04},yb_jiaoxue:{el_水:.14},yb_yingguan:{crit:.03,eva:3},yb_bingjie:{spell:.12},yb_xuanwu:{red:.09},yb_xingzhao:{wuElDmg:.06},yb_wuyu:{el_火:.3},yb_yw3:{crit:.04,eva:4},yb_gubang:{dmg:.04,hpp:.05},yb_gudao:{bossDmg:.2},yb_longjiao:{dmg:.13}};
/* 老 19 件流派装：炼器下架，换成通用效果，标旧 */
const OLD19=['qingteng','langyaren','huanyue','biluo','xuewen','zhanyao','longlin','fentian','leiyu','zhenyue','yulei','hanpo','pomo','lingshu','xuanwudun','changsheng','zhanjie','jinwujian','mogujian'];
Object.assign(FXSWAP,{qingteng:{dmg:.05},langyaren:{dmg:.05},biluo:{bossDmg:.08},fentian:{dmg:.05,el_火:.08},leiyu:{crit:.03,dmg:.03},hanpo:{red:.04},jinwujian:{dmg:.05,el_火:.12},gj_duanshui:{red:.03},gj_baigu:{soul:.1,bossDmg:.04},gj_fentian:{dmg:.08},gj_hanyuan:{red:.07},rw_taigu:{bossDmg:.08,crit:.05}});
for(const k in FXSWAP){const g=GEAR[k];if(!g)continue;if(g.yb)g.yb=FXSWAP[k];else g.fx=FXSWAP[k]}
OLD19.forEach(k=>{GEAR[k].old=1;const i=ACT.forge.findIndex(a=>a.gear===k);if(i>=0){delete ALLACT[ACT.forge[i].id];ACT.forge.splice(i,1)}});
/* 高级兵器成形后的名字：末字剑、刀、刺、刃换成兵器种类 */
const FMSUF={火:'扇',水:'珠',木:'杖',土:'印',金:'轮',拳:'拳套',掌:'掌套',腿:'胫甲',剑:''};
const fmName=(n,p)=>!FMSUF[p]?n:n.replace(/(剑|刀|刺|刃|棒)$/,'')+FMSUF[p];
/* 各部位各阶白板胚子（升阶、新增法宝取基础属性用）；兵器按种类 */
const BLKC={},blkOk=(k,sl,t)=>{const g=GEAR[k];return g.slot===sl&&g.tier===t&&!g.fx&&!g.yb&&!g.nr&&!g.arch&&!g.from&&g.yw==null&&!g.rw&&!g.old&&!g.wt&&!k.startsWith('wp_')};/* 找过的记住：升过阶的法宝每次算属性都要找，穿满时占掉推算八成时间 */
const BLKID=(sl,t,p)=>{if(sl==='weapon')return !p||p==='剑'?SWB[t-1]:'wp_'+WT[p].k+t;const c=BLKC[sl+t];if(c&&blkOk(c,sl,t))return c;return BLKC[sl+t]=Object.keys(GEAR).find(k=>blkOk(k,sl,t))};
/* v0.115 新增 21 件（宗门六件、秘境五件、技艺六件、奇缘两件、洞府一件、劫一件）：zc 珍藏；src 来源 */
const ZCNEW=[
['zc_sanfeng','三峰冠','head',3,'木','#2f8f7a',{sfeng:.25,xp_all:.02},'青岚宗宝库','sect:ql',900],
['zc_dihuo','地火护腕','hand',3,'火','#e2783a',{pillEff:.1},'丹鼎谷宝库','sect:dd',900],
['zc_jianxin','剑心戒','ring',3,'剑','#9cc8ff',{jzr:.3,bossDmg:.04},'天剑阁宝库','sect:tj',900],
['zc_fuwen','符纹佩','neck',3,'水','#c9a6ff',{fu:.12},'万符门宝库','sect:wf',900],
['zc_yuling','御灵靴','feet',3,'土','#d9b07a',{beast:.15},'御灵山宝库','sect:yl',900],
['zc_xuehe','血河戒','ring',5,'掌','#c0303a',{steal:.03,men_掌:.05},'血河宗宝库','sect:xh',2500],
['zc_luoxia','落霞护腕','hand',1,'拳','#f0a070',{mobDmg:.08},'落霞秘境宝箱器谱','dg:luoxia'],
['zc_guwen','骨纹冠','head',2,'腿','#d8c8a8',{red:.04},'万骨冢宝箱器谱','dg:wangu'],
['zc_fentian','焚天披风','back',3,'火','#ff7a3a',{bossDmg:.06},'焚天秘境宝箱器谱','dg:fentian'],
['zc_hanyuan','寒渊甲','armor',4,'水','#9cc8ff',{hpp:.1},'寒渊秘境宝箱器谱','dg:hanyuan'],
['zc_yunjie','天外陨戒','ring',5,'金','#c8b8ff',{dmg:.05},'天外魔域宝箱器谱','dg:tianwai'],
['zc_shennong','神农佩','neck',4,'木','#8fe0b0',{pillEff:.15},'炼丹 70 级自造','sk:alch'],
['zc_qihun','器魂护腕','hand',4,'剑','#ffb070',{jxK:.028},'炼器 70 级自造','sk:forge'],
['zc_fushen','符神冠','head',4,'剑','#c9a6ff',{fu:.15},'制符 70 级自造','sk:fu'],
['zc_zhenwen','阵纹法衣','armor',4,'拳','#a8c8e8',{zch:.2},'布阵 70 级自造','sk:zhen'],
['zc_qianji','千机护腕','hand',4,'金','#c8a878',{war:.2},'傀儡术 70 级自造','sk:kui'],
['zc_yushou','驭兽靴','feet',4,'腿','#d9b07a',{beast:.2},'御兽 70 级自造','sk:yushou'],
['zc_canmeng','残梦佩','neck',4,'掌','#b8a8e8',{xp_all:.04},'奇缘「前世残梦」终点','qy:qianshi'],
['zc_lingshe','灵蛇珠','off',3,'木','#7fcf7a',{dbl_kill:.1},'奇缘「隐藏药园」终点','qy:yaoyuan'],
['zc_dongtian','洞天镜','off',5,'水','#9fe0f0',{mpRegen:.25},'洞府升到洞天后温养十二个时辰','dong'],
['zc_jieyun','劫云靴','feet',5,'金','#a8e4ff',{dmg:.04,trib:.08},'化神圆满劫扛过最高一档','jie']];
const ZCSKMAT={alch:{jiuzhuandan:1,lingjing:12},forge:{xingding:4,lingjing:12},fu:{fuzhi:6,lingjing:12},zhen:{zhenwen:6,lingjing:12},kui:{xingding:4,lingjing:12},yushou:{shoudan:8,lingjing:12}};
ZCNEW.forEach(([id,n,sl,t,p,c,fx,src,how,cost])=>{const B0=GEAR[BLKID(sl,t)],g={n,slot:sl,tier:t,c,nr:1,zc:1,fx,src,how};['atk','def','hp','mp','sp','wsp','crit','dodge'].forEach(k=>{if(B0[k])g[k]=B0[k]});GEAR[id]=g;ADVMK[id]=p;
 const [kd,v]=how.split(':');if(kd==='sect'){const x=SECTM[v];x.v=x.v||[];x.v.splice(2,0,[id,cost])}
 else if(kd==='dg'){ITEMS['pu_'+id]={n:n+'器谱',ic:'slip',c,v:3000,pu:1,d:`器谱，留在储物袋里即可：炼器里可炼${n}。来源：${src}`};const a={id:'mk'+id.slice(2),lv:Math.min(80,10+15*t),t:6,xp:300*t,n:'炼'+n,pu:'pu_'+id,in:{lingjing:3*t},gear:id,sk:'forge'};ACT.forge.push(a);ALLACT[a.id]=a}
 else if(kd==='sk'){const a={id:'mk'+id.slice(2),lv:70,t:8,xp:2000,n:'炼'+n,in:ZCSKMAT[v],gear:id,sk:v,zc:1};ACT[v].push(a);ALLACT[a.id]=a}});
/* 规格 31A：两件低阶器谱换成本段材料 */
Object.assign(ALLACT.mk_luoxia,{lv:10,xp:102,in:{yinding:3,shiguike:2}});Object.assign(ALLACT.mk_guwen,{lv:40,xp:344,in:{bingding:3,chanzhu:2}});ACT.forge.sort((a,b)=>a.lv-b.lv);
/* 规格 31B：秘方、妖王器谱、自造法宝换成本段材料 */
Object.entries({ccdd:{lv:55,t:6.2,xp:270,in:{longxian:2,huolingguo:1,xueputi:2}},ccyl:{lv:55,t:6,xp:693,in:{yulingdan:1,huolingguo:1}},ccql:{lv:70,t:7,xp:1143,in:{tianxindan:1,youming:1}},mk_shennong:{lv:70,t:8,xp:3583,in:{tianxindan:4,youming:4}},mk_fentian:{lv:55,t:6,xp:784,in:{gengding:3,huojing:3}},fyw3:{lv:60,t:7,xp:1187,in:{cyding:3,longxin:2,leiling:5}},mk_hanyuan:{lv:70,t:6,xp:3316,in:{hunding:3,bingjing:3}},mk_qihun:{lv:70,t:8,xp:4107,in:{hunding:4,yxding:4}},cctj:{lv:70,t:6,xp:1236,in:{hunding:1,yxding:1}},fyw4:{lv:80,t:7.5,xp:5575,in:{xsding:3,wuxue:2,guike:5}},mk_fushen:{lv:70,t:8,xp:3244,in:{fuszhi:6,xingmo:6}},ccwf:{lv:75,t:6.6,xp:1680,in:{fuszhi:2,wuse:1,qinglong:1}},mk_zhenwen:{lv:70,t:8,xp:3278,in:{hunding:4,xingmo:6}},mk_qianji:{lv:70,t:8,xp:324,in:{hunding:4,jiaojin:3}},mk_yushou:{lv:70,t:8,xp:19646,in:{huaxingdan:4,xueaosui:4}},mk_yunjie:{lv:81},fyw5:{lv:85}}).forEach(([i,o])=>Object.assign(ALLACT[i],o));/* 规格 31C */Object.entries({ccxh:{lv:85,t:7,xp:4471,in:{daocao:3,xianling:2},out:{chihedan:3}},mk_yunjie:{lv:90,t:7,xp:14334,in:{jjding:3,xukonglin:3}},fyw5:{lv:99,t:8.5,xp:29701,in:{hyding:3,mogu:2,wuyu:5}}}).forEach(([i,o])=>Object.assign(ALLACT[i],o));for(const k in ACT)ACT[k].sort((a,b)=>a.lv-b.lv);
const ZCDG={};ZCNEW.forEach(z=>{if(z[8].startsWith('dg:'))ZCDG[z[8].slice(3)]=z[0]});const ZCQY={};ZCNEW.forEach(z=>{if(z[8].startsWith('qy:'))ZCQY[z[8].slice(3)]=z[0]});
/* ---- v0.172.0 规格 32C：特殊装备五十件（js/tsgear.js）。[键,名,部位,阶,流派,主色,来路]
   来路：f 炼器 b1 首领首杀必给 b2 首领第五次前必给 y 妖王首通 v 宗门宝库 q:奇缘 d 秘境首通；每十件一个境界，按次序 0～4 */
const TSL=[
['shouyi','守一佩','neck',1,'dan','#9fd8e8','f'],
['ninghua','凝华珠','off',1,'dan','#bfe0ff','b1'],
['liangyi','两仪戒','ring',1,'lian','#d8dde4','f'],
['shengsheng','生生佩','neck',1,'lian','#7fcf7a','y'],
['kaishan','开山护腕','hand',1,'men','#c89a6a','f'],
['liefeng','猎风披风','back',1,'men','#8fc0a8','b2'],
['guanxi','观隙冠','head',1,'poz','#c8b070','f'],
['youshen','游身靴','feet',1,'poz','#7fc8b8','q:caiyao'],
['wenwu','文武袍','armor',2,'all','#a08ac8','f'],
['xianshou','先手靴','feet',1,'all','#e0a050','q:liehu'],
['yiqi','一气冠','head',3,'dan','#8fd0e8','f'],
['guiyuan','归元衣','armor',3,'dan','#a8c8b0','b1'],
['sancai','三才环','ring',3,'lian','#d8b070','f'],
['nike','逆克珠','off',3,'all','#e26a5a','y'],
['liuhen','留痕披风','back',3,'lian','#9aa0d8','v'],
['chenjin','沉劲护腕','hand',3,'men','#8a7a6a','f'],
['qianchui','千锤戒','ring',3,'men','#b8a898','b2'],
['xunxia','寻瑕冠','head',3,'poz','#c0c8a0','f'],
['lianhuan','连环靴','feet',3,'poz','#e08a6a','q:dongfu'],
['bingdi','并蒂佩','neck',3,'duo','#e8a0c0','f'],
['chunyang','纯阳珠','off',4,'dan','#ffc060','f'],
['buer','不二冠','head',4,'dan','#e8d088','b1'],
['sixiang','四象戒','ring',4,'lian','#88b8d8','f'],
['xuduan','续断披风','back',4,'lian','#c890a8','d'],
['zhouliu','周流佩','neck',4,'lian','#7fd0c8','y'],
['zhenyue','震岳护腕','hand',4,'men','#b08a58','f'],
['cangfeng','藏锋衣','armor',4,'men','#8898a8','b2'],
['bailie','百裂冠','head',4,'poz','#d88868','f'],
['luanpi','乱披风靴','feet',4,'poz','#90a8e0','d'],
['liangyip','两仪袍','armor',4,'all','#d0d0d8','f'],
['taiyi','太一冠','head',5,'dan','#ffe08a','f'],
['shouzhong','守中佩','neck',5,'dan','#88c8f0','b1'],
['huihuan','回环戒','ring',5,'lian','#a8e0b0','f'],
['shengke','生克盘','off',5,'lian','#d89868','d'],
['wuqi','五气披风','back',5,'lian','#c8a8e8','y'],
['bengshan','崩山护腕','hand',5,'men','#a87048','f'],
['wuhui','无回戒','ring',5,'men','#d05848','b2'],
['wanxia','万瑕冠','head',5,'poz','#b8c0e0','f'],
['chansi','缠丝靴','feet',5,'poz','#e8e0c8','d'],
['yinyang','阴阳护腕','hand',5,'duo','#989898','f'],
['guiyi','归一珠','off',6,'dan','#f0e8ff','f'],
['dayan','大衍冠','head',6,'dan','#c0a8ff','b1'],
['wuxinglun','五行轮','off',6,'lian','#ffd76a','f'],
['hunyuan','太虚佩','neck',6,'lian','#a0b8c8','d'],
['zhoutian','周天披风','back',6,'lian','#6a88d0','y'],
['pojun','破军护腕','hand',6,'men','#c04838','f'],
['budong','不动衣','armor',6,'men','#c8a860','b2'],
['qianchuang','千疮戒','ring',6,'poz','#b85868','f'],
['wuding','无定靴','feet',6,'poz','#78c8d8','d'],
['taiji','太极袍','armor',6,'duo','#e8e8e8','f']];
/* 数值：一件一条（规格 58 第四节）。写「伤害 +N%」的都进独特效果那一类，互相加。cd 间隔几秒最多一次，n 攒几招（几环、几下）一次，hot 招牌触发后多久算热着，hh 回环戒管几招 */
const TSV={cd:{nh:6,ty:6,lf:8,zy:12,lh:8,pj:6},n:{ly:6,bu:5,dy:8,lp:2},hot:6,hh:5,
ts_shouyi:.05,ts_ninghua:.25,ts_liangyi:1.45,ts_shengsheng:.08,ts_kaishan:.3,ts_liefeng:22,ts_guanxi:.27,ts_youshen:.03,ts_wenwu:.06,ts_xianshou:.5,
ts_yiqi:.06,ts_guiyuan:.01,ts_sancai:.13,ts_nike:.1,ts_liuhen:.05,ts_chenjin:.09,ts_qianchui:.05,ts_xunxia:.03,ts_lianhuan:1,ts_bingdi:.1,
ts_chunyang:.05,ts_buer:.25,ts_sixiang:.2,ts_xuduan:.12,ts_zhouliu:.13,ts_zhenyue:1,ts_cangfeng:.22,ts_bailie:.15,ts_luanpi:.05,ts_liangyip:.2,
ts_taiyi:.15,ts_shouzhong:.055,ts_huihuan:.36,ts_shengke:.05,ts_wuqi:.01,ts_bengshan:.05,ts_wuhui:.15,ts_wanxia:.2,ts_chansi:.05,ts_yinyang:.05,
ts_guiyi:.05,ts_dayan:.4,ts_wuxinglun:.62,ts_hunyuan:.06,ts_zhoutian:.05,ts_pojun:.35,ts_budong:.12,ts_qianchuang:.03,ts_wuding:.31,ts_taiji:.05};
/* 特殊装备里让你打得更多的那些（加伤害、加快、省耗），法宝囊「独特效果」那条列它们 */
const TSW={};for(const k of 'liangyi sancai sixiang huihuan wuxinglun guanxi lianhuan bailie wanxia wuding'.split(' '))TSW['ts_'+k]=1;
for(const k of 'shouyi ninghua yiqi taiyi buer dayan chunyang guiyi kaishan chenjin pojun liefeng qianchui wuhui zhenyue bengshan shengsheng zhouliu zhoutian liuhen nike shengke luanpi chansi yinyang taiji'.split(' '))TSW['ts_'+k]=1;
const TSM={};TSL.forEach(([k,n,sl,t,sc,c,src],i)=>{const id='ts_'+k,B0=GEAR[BLKID(sl,t)],g={n,slot:sl,tier:t,c,nr:1,zc:1,ts:1,fx:{[id]:1}};['atk','def','hp','mp','sp','wsp','crit','dodge'].forEach(x=>{if(B0[x])g[x]=B0[x]});GEAR[id]=g;TSM[id]={id,n,sl,t,sc,src,bt:Math.floor(i/10)}});
/* 特殊装备的来路（TSL 末列）：f 炼器（本段锭 ×4 加本段妖兽独有材料 ×3），b1 首领首次击败必得，b2 首领另一件（第二次起两成五，最迟第五次），
   y 妖王首次击败，v 宗门宝库，d 秘境首次通关，q: 奇缘终点。每件每世得一次，转世后重新拿 */
const TSF={shouyi:[10,'tieding','shedan'],liangyi:[15,'jinding','huhao'],kaishan:[10,'tieding','shoujin'],guanxi:[15,'jinding','baojin'],wenwu:[20,'wuding','lingyu'],
yiqi:[30,'ziding','mangpi'],sancai:[25,'handing','leiwengu'],chenjin:[35,'xingding','yingu'],xunxia:[30,'ziding','hunyu'],bingdi:[40,'bingding','chanzhu'],
chunyang:[55,'gengding','huojing'],sixiang:[50,'ljding','leiling'],zhenyue:[45,'xhding','rongyanhe'],bailie:[60,'cyding','xieweizhen'],liangyip:[60,'cyding','queling'],
taiyi:[70,'hunding','youquanzhu'],huihuan:[65,'yxding','jiaojin'],bengshan:[75,'wsding','hansui'],wanxia:[75,'wsding','diefen'],yinyang:[80,'xsding','yinhunsi'],
guiyi:[90,'jjding','xinggu'],wuxinglun:[95,'hmding','xukonglin'],pojun:[90,'jjding','mojiangjiao'],qianchuang:[85,'xrding','yingsi'],taiji:[95,'hmding','yanjing']};
const TSDG={shengke:'hanyuan',chansi:'hanyuan',xuduan:'fentian',luanpi:'fentian',hunyuan:'tianwai',wuding:'tianwai'},TSVC=900,TSB2=[.25,5];
/* 来路 → 件：首领 TSBO[首领]=[首次,另一件]，妖王 TSYW[妖王]，秘境 TSDGS[秘境]=[…] */
const TSBO={},TSYW={},TSDGS={};
TSL.forEach(([k,n,sl,t,sc,c,src],i)=>{const id='ts_'+k,G=GEAR[id],bt=Math.floor(i/10),mp=MAPS[bt],bn=MONM[mp.boss].n;
 if(src==='f'){const [lv,a,b]=TSF[k],nb=ACT.forge.filter(x=>x.gear&&!x.ts&&!x.pu&&!GEAR[x.gear].zc&&x.lv<=lv).pop(),f={id:'fts_'+k,lv,t:nb.t,xp:nb.xp,n:'炼'+n,in:{[a]:4,[b]:3},gear:id,sk:'forge',ts:1};G.src='炼器';ACT.forge.push(f);ALLACT[f.id]=f;GEARV[id]=Math.round((ITEMS[a].v*4+ITEMS[b].v*3)*1.2/1.6)/* 出炉就是上品（卖价 ×1.6），底价除掉它，卖出来和别的法宝一样是料价的 1.2 倍：炼器不再限一件，免得专炼来卖（v0.220） */}
 else if(src==='b1'||src==='b2'){(TSBO[mp.boss]=TSBO[mp.boss]||[])[src==='b1'?0:1]=id;G.src=src==='b1'?`首次击败${bn}`:`再次击败${bn}（最迟第五次）`}
 else if(src==='y'){const y=YW.find(y=>y.map===bt);TSYW[y.id]=id;G.src=`首次击败${y.n}`}
 else if(src==='d'){const d=TSDG[k];(TSDGS[d]=TSDGS[d]||[]).push(id);G.src=`首次通关${DGS.find(x=>x.id===d).n}`}
 else if(src==='v'){SECTS.forEach(x=>{x.v=x.v||[];x.v.push([id,TSVC])});G.src='宗门宝库'}
 else{const q=src.slice(2);ZCQY[q]=id;G.src=`奇缘「${QYCM[q].n}」`}});
ACT.forge.sort((a,b)=>a.lv-b.lv);
/* 法宝的独特效果（规格 58 第四节第 2 小节）：加伤害的一律 5%，只对首领、只对普通妖兽的 7.5%，加暴击的 6%，不随品质放大。别的条目照旧 */
{const D={dmg:.05},H={bossDmg:.075},M={mobDmg:.075},F={melee:.05},P={spell:.05},put=(o,x)=>{for(const id in o){const g=GEAR[id];g[g.yb?'yb':'fx']={...x,...(o[id]||{})}}};
put({yb_gubang:{hpp:.05},yb_longjiao:0,gj_fentian:0,gj_tianwai:0,qingteng:0,langyaren:0,fentian:0,jinwujian:0,leiyu:0,zhenyue:0,yulei:{trib:.03},yb_mozun:{xp_all:.05},zc_yunjie:0,yb_mozhi:{steal:.04},zc_jieyun:{trib:.08},zc_qihun:0},D);
put({yb_gudao:0,zc_fentian:0,rw_tiangang:{red:.04},rw_taigu:0,gj_baigu:0,zc_jianxin:{jzr:.3},biluo:0,pomo:0,mogujian:{steal:.05}},H);
put({zc_luoxia:0,rw_wanyao:{steal:.03},zhanyao:0},M);
put({rw_hongchen:{xp_all:.05},yb_langya:0,yb_xingzhao:0,sw_tj:0},F);
put({rw_wuxing:0,yb_guzhu:0,yb_hunyu:{steal:.03},yb_bingjie:0,sw_wf:{fu:.15},huanyue:{eva:5}},P);
put({yb_yw5:0},{spell:.05,melee:.05});
put({yb_yingguan:{eva:3,acc:15},yb_yw3:{eva:4}},{crit:.06});GEAR.yb_huqiu.yb.acc=5;GEAR.zc_dongtian.fx.acc=30;
put({yb_jiaoxue:0,yb_yw2:{red:.04}},{el_水:.05});put({yb_wuyu:0,sw_dd:{burnRed:.1}},{el_火:.05});put({sw_ql:{xp_all:.03}},{el_木:.05});put({zc_xuehe:{steal:.03},sw_xh:{steal:.04}},{men_掌:.05});
GEAR.rw_renwang.fx={xp_all:.05};
/* 专属妖宝：底子和同阶白板一样，打法在 zhuanshu.js（数在 ZXV） */
for(const id in ZSB){const g=GEAR[id],b=GEAR[BLKID(g.slot,g.tier)];['atk','def','hp','mp','sp','wsp','crit','dodge'].forEach(k=>{if(b[k])g[k]=b[k];else delete g[k]});g.yb={}}}
/* 珍藏：来源独一份的法宝；老 19 件和普通妖兽妖宝不算 */
const isZC=b=>{const G=GEAR[b];return !!G&&!G.old&&(G.zc||G.rw||G.sect||b.startsWith('gj_')||G.yw!=null||(G.from&&G.p>=.05))};
/* 妖宝碎片的掉率：普通妖兽只掉自己那种，第一处照 ZSP1，第二到四处按这只的气血比第四处第二只；首领必得通用碎片 3 片，妖王 10 片在 core.js ywWin。秘境里不掉（core.js win） */
const zspOf=t=>'zsp'+(t+1),isZsp=id=>/^zsp(\d$|_)/.test(id),isZspM=id=>id.startsWith('zsp_'),zspGen=id=>zspOf(ZSBY[id.slice(4)].t);
MAPS.forEach((mp,s)=>{if(s>4)return;const h=MONM[mp.zs[3].mons[1]].hp;mp.mons.forEach(id=>{const m=MONM[id],I=ITEMS['zsp_'+id];m.drops.push(['zsp_'+id,mp.zs[0].mons.includes(id)?ZSP1[s]:+(.15*m.hp/h).toFixed(4),1]);I.n=m.n+'碎片';I.d=`只有${m.n}掉，头一回斩掉多给 ${ZSF[s]} 片。攒够 ${ZSNEED} 片，炼器里合${ZSBY[id].g.map(b=>`「${GEAR[b].n}」`).join('或')}。差几片可以在炼器里用${ITEMS[zspOf(s)].n}合成，一片合一片；用不上的 ${ZSALT} 片换一片通用`;ALLACT['csp_'+id].n=m.n+'碎片换通用'});MONM[mp.boss].drops.push([zspOf(s),1,3])});
