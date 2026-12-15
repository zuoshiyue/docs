# 站点总览

## 自建服务

这些都开在 GitHub Pages 上，由星图导航统一巡检（绿点在线 / 红点异常 / 灰点未检测）。

| 站点 | 地址 | 数据来源 | 更新频率 |
| --- | --- | --- | --- |
| [星图 · Atlas](services/atlas.md) | [/](https://zuoshiyue.github.io/) | GitHub API 扫仓库 + Pages 状态 | 每小时扫描一次 |
| [热榜雷达](services/trending-radar.md) | [/trending-radar](https://zuoshiyue.github.io/trending-radar/) | GitHub Trending 官方榜 | 每 2 小时 |
| [油价看板](services/oil-price-viewer.md) | [/oil-price-viewer](https://zuoshiyue.github.io/oil-price-viewer/) | 发改委挂牌价 + Brent 原油 | 每日 |
| [金价看板](services/gold-price-viewer.md) | [/gold-price-viewer](https://github.com/zuoshiyue/gold-price-viewer) | 伦敦金现 / COMEX / 上金所 / 金店零售 | 每日 |
| [晨杯](services/aqua-cup.md) | [/aqua-cup](https://zuoshiyue.github.io/aqua-cup/) | 纯本地，记录存在浏览器里 | 每天凌晨自动重置 |
| [星轨画廊](services/image-gallery.md) | [/image-gallery](https://zuoshiyue.github.io/image-gallery/) | 仓库内 photos/ 目录 | 推送照片时构建 |

## 导航里收录的外部站点

星图还按分类收录了一批外部入口（娱乐、机场、明日方舟、魔兽世界），它们不在本页展开，需要时直接去 [星图](https://zuoshiyue.github.io/) 挑。

## 健康状态从哪看

每个站首页卡片右下角的状态点由星图并发探测首页得出，记录 HTTP 状态码与耗时，结果写进仓库里的 ``data/sites.json`：

```json
{
  "key": "zuoshiyue/oil-price-viewer",
  "status": "ok",
  "statusCode": 200,
  "latencyMs": 99,
  "checkedAt": "2026-12-15T11:04:06.948Z"
}
```
