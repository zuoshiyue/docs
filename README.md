# 文档站 · Docs

> zuoshiyue 自建 GitHub Pages 站点的使用与开发手册：每个站点做什么、数据从哪来、怎么改、怎么发布，以及踩过的坑。

🔗 在线站点：<https://zuoshiyue.github.io/docs/> · 源码：<https://github.com/zuoshiyue/docs>

这里是 **zuoshiyue** 各站点的总手册。本页由 docsify 渲染，卡片即导航入口。

## 🛰 自建服务

<div class="grid-cards">
  <a class="card" href="#/services/atlas.md"><span class="k">NAVIGATION</span><b>星图 · Atlas</b><span>总入口。自动发现仓库、巡检服务健康、顶栏带时钟与天气的导航站。</span></a>
  <a class="card" href="#/services/trending-radar.md"><span class="k">RADAR</span><b>热榜雷达</b><span>GitHub Trending 每 2 小时抓一次，翻成中文速报再推给你。</span></a>
  <a class="card" href="#/services/oil-price-viewer.md"><span class="k">OIL</span><b>油价看板</b><span>发改委 92／95／98／0 号挂牌价，31 省对比叠加 Brent 原油走势。</span></a>
  <a class="card" href="#/services/gold-price-viewer.md"><span class="k">GOLD</span><b>金价看板</b><span>国际金价、上金所 Au99.99 与 34 家金店足金／饰品金价及溢价对比。</span></a>
  <a class="card" href="#/services/aqua-cup.md"><span class="k">HYDRATION</span><b>晨杯</b><span>每日饮水提醒与记录，按含水量折算净水，凌晨自动开新的一天。</span></a>
  <a class="card" href="#/services/image-gallery.md"><span class="k">GALLERY</span><b>星轨画廊</b><span>个人图片集：瀑布流排布、灯箱放大、分类筛选与键盘导航。</span></a>
</div>

## 🧭 常见操作

<div class="grid-cards">
  <a class="card" href="#/guide/deploy.md"><span class="k">DEPLOY</span><b>改了内容怎么上线</b><span>push 到 main → CI 自动发布，通常 1 分钟内生效。</span></a>
  <a class="card" href="#/guide/style.md"><span class="k">STYLE</span><b>视觉家规</b><span>深色玻璃底、三色渐变、18px 圆角、双主题切换的成套规范。</span></a>
  <a class="card" href="#/guide/pitfalls.md"><span class="k">PITFALLS</span><b>踩过的坑</b><span>推送被拒、workflow 改不了、TLS 握手失败——都写在这儿了。</span></a>
</div>

## 🔗 站点地址

| 站点 | 地址 | 仓库 |
| --- | --- | --- |
| 星图 · Atlas | [zuoshiyue.github.io](https://zuoshiyue.github.io/) | [zuoshiyue.github.io](https://github.com/zuoshiyue/zuoshiyue.github.io) |
| 本文档站 | [zuoshiyue.github.io/docs](https://zuoshiyue.github.io/docs/) | [zuoshiyue/docs](https://github.com/zuoshiyue/docs) |
| 热榜雷达 | [/trending-radar](https://zuoshiyue.github.io/trending-radar/) | [trending-radar](https://github.com/zuoshiyue/trending-radar) |
| 油价看板 | [/oil-price-viewer](https://zuoshiyue.github.io/oil-price-viewer/) | [oil-price-viewer](https://github.com/zuoshiyue/oil-price-viewer) |
| 金价看板 | [/gold-price-viewer](https://zuoshiyue.github.io/gold-price-viewer/) | [gold-price-viewer](https://github.com/zuoshiyue/gold-price-viewer) |
| 晨杯 | [/aqua-cup](https://zuoshiyue.github.io/aqua-cup/) | [aqua-cup](https://github.com/zuoshiyue/aqua-cup) |
| 星轨画廊 | [/image-gallery](https://zuoshiyue.github.io/image-gallery/) | [image-gallery](https://github.com/zuoshiyue/image-gallery) |

> 新建一个开了 Pages 的公开仓库，星图会在下一次扫描时自动把它收进导航，不需要手动登记。机制见 [星图 · Atlas](services/atlas.md)。
