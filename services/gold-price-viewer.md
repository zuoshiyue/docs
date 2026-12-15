# 金价看板

> 访问：[zuoshiyue.github.io/gold-price-viewer](https://zuoshiyue.github.io/gold-price-viewer/) · 仓库：[gold-price-viewer](https://github.com/zuoshiyue/gold-price-viewer)

国际金价（伦敦金现、COMEX 黄金）、上金所 Au99.99 与 34 家金店足金／饰品金价，含较交易所基准的溢价对比。

## 它做什么

- 国际盘：伦敦金现与 COMEX 黄金期货，实时感知国际金价方向。
- 国内盘：上金所 `Au99.99` 基准价。
- 零售盘：34 家金店的足金与饰品金价。
- **溢价对比**：金店零售价减去交易所基准，算出溢价率——这是判断「今天金价贵不贵」最直接的指标。

## 目录结构

```
.
├── index.html
├── assets/
│   ├── app.js / app.test.js
│   ├── chart.js
│   ├── logic.js
│   ├── styles.css
│   ├── theme.test.mjs         # 主题相关单测
│   └── view-state.js / view-state.test.js
├── data/gold-prices.json
├── scripts/
│   ├── fetch-gold-prices.mjs
│   ├── fetch-gold-prices.test.mjs
│   └── lib/
│       ├── series.mjs         # 时间序列规整
│       ├── series.test.mjs
│       └── transform.mjs
├── docs/superpowers/          # 设计与实施计划
└── .github/workflows/
    ├── ci.yml
    ├── deploy.yml
    └── keepalive.yml
```

## 本地开发

```bash
npm test
npm run fetch
npm run dev
```

`scripts/lib/series.mjs` 负责把不同来源、不同采样频率的序列对齐到同一条时间轴；`transform.mjs` 负责把原始报价折算成统一口径的金价与溢价。改口径时优先动这两个文件，别在渲染层算。

## 常见问题

**溢价是负的？** 基准价取的是上金所 Au99.99，而部分金店的「足金价」含工费与品牌溢价，出现负值通常意味着基准取错了油号或日期没对齐。
