# 问道长生 · 修仙放置

一款仿《梅尔沃放置》（Melvor Idle）的修仙题材网页挂机游戏。

**在线游玩：** https://cccccbt.github.io/wendao-idle/

- 境界：炼气 → 筑基 → 金丹 → 元婴 → 化神，修为圆满即可突破，金丹之后需渡天劫
- 技能：修炼、炼体、炼法、神识、采药、伐木、采矿、灵田、炼丹、炼器、制符、布阵、傀儡术、御兽
- 历练、秘境、宗门、洞府、灵兽、功法、招式、九格法宝、轮回

存档保存在浏览器本地（localStorage），可在「玉简」页导出 / 导入；版本升级、导入、还原前会自动备份，最多留 3 份，在「玉简 · 存档保护」里还原。

改存档结构时：在 `js/save.js` 的 `MIGS` 末尾按版本号加一步迁移（带自己的标记，跑两次结果不变），在 `MIGNOTE` 加一句只对相关存档显示的变更说明；每次读档都要做的补字段放 `normalize`。

纯静态页面，无需构建：直接打开 `index.html` 即可运行。

## 文档

- [CHANGELOG.md](CHANGELOG.md)：每个版本的更新内容
- [DESIGN.md](DESIGN.md)：各系统的设计意图
- [BALANCE.md](BALANCE.md)：数值目标与关键公式
- [KNOWN_ISSUES.md](KNOWN_ISSUES.md)：已知问题与未完成的功能
- [TESTING.md](TESTING.md)：测试方式与重点测试项目
