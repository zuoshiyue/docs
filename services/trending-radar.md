# 热榜雷达

> 访问：[zuoshiyue.github.io/trending-radar](https://zuoshiyue.github.io/trending-radar/) · 仓库：[trending-radar](https://github.com/zuoshiyue/trending-radar)

把 GitHub Trending 变成能刷的中文情报速报。

## 它做什么

- 每 2 小时抓一次官方 Trending 榜（多语言 / 多时间窗）。
- 把标题与简介翻成中文，按「趋势榜 / 新星速览 / 话题归类 / README 速读」四种视角组织。
- 结果写进仓库，前端直接读静态 JSON，页面打开即有内容，不等接口。

## 翻译管线

中文解析说明由 ``scripts/translate-trending.mjs` 生成：

1. 免费翻译源按 **Google gtx → MyMemory → LibreTranslate** 依次回退；
2. 结果按「原文哈希 + `TRANSLATE_VERSION`」缓存到 ``data/translations.json`；
3. 换引擎或改规则时 bump 版本号，自动重译——不然会一直吃旧缓存。

## 目录结构

```
.
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/app.js              # 渲染
│   ├── js/topics.js           # 话题归类规则
│   └── vendor/marked.min.js
├── data/
│   ├── trending.json          # 抓取结果
│   └── translations.json      # 翻译缓存
├── scripts/
│   ├── fetch-trending.mjs     # 抓 Trending
│   ├── translate-trending.mjs # 翻译
│   └── build.mjs              # 构建
└── .github/workflows/
    ├── pages.yml
    └── keepalive.yml
```

## 发布

```bash
npm run fetch      # 抓取
npm run translate  # 翻译（带缓存）
npm run build      # 产出 _site/
```

工作流里会先把结果提交回仓库（`data/` 目录），再发布 _site_，所以仓库里始终留有一份可回溯的快照。

## 常见问题

**译文没更新？** 翻译缓存按哈希命中，改了引擎记得 bump `TRANSLATE_VERSION`。

**某个源被墙？** 回退链会自动往下走一个；三个都挂时这一轮翻译会留空，但页面仍能出中文骨架。
