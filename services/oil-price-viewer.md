# 油价看板

> 访问：[zuoshiyue.github.io/oil-price-viewer](https://zuoshiyue.github.io/oil-price-viewer/) · 仓库：[oil-price-viewer](https://github.com/zuoshiyue/oil-price-viewer)

发改委 92／95／98／0 号挂牌价，含 31 省对比、阶梯走势与 Brent 原油叠加对照。

## 它做什么

- 抓取各省发改委公布的汽柴油最高零售价，整理成 92／95／98／0 四个油号。
- 31 省横向对比，一眼看出哪便宜。
- 叠加 Brent 原油走势，把「涨了」和「为什么涨」分开看。

## 目录结构

```
.
├── index.html
├── assets/
│   ├── app.js                 # 应用装配
│   ├── app.test.js
│   ├── chart.js               # 图表
│   ├── chart.test.js
│   ├── logic.js               # 纯逻辑（换算、排序、对比）
│   ├── logic.test.js
│   ├── view-state.js          # 视图状态
│   ├── view-state.test.js
│   └── styles.css
├── data/oil-prices.json       # 抓取结果
├── scripts/
│   ├── fetch-oil-prices.mjs
│   └── lib/
│       ├── cli.test.mjs
│       ├── transform.mjs      # 原始数据 → 看板结构
│       ├── transform.test.mjs
│       ├── upstream.mjs       # 上游抓取
│       └── upstream.test.mjs
└── .github/workflows/
    ├── ci.yml                 # 跑测试
    ├── deploy.yml             # 发布
    └── keepalive.yml
```

## 本地开发

```bash
npm test          # node:test 跑 *.test.js
npm run fetch     # 刷新 data/oil-prices.json
npm run dev       # 本地静态服务
```

逻辑与视图是分开的：`logic.js` 负责换算与对比，`view-state.js` 负责筛选、排序这类界面状态，两边都有单测覆盖，改动前先跑 `npm test`。

## 常见问题

**某省价格没更新？** 上游公告格式变了会让解析落空，`scripts/lib/transform.mjs` 的单测会先报出来。

**Brent 断了？** 原油序列允许缺失，页面会跳过而不是画成 0。
