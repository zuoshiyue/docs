# 常见问题

## 页面打不开 / 404

1. 看 Actions 里对应工作流跑没跑（`gh run list --repo zuoshiyue/docs`）；
2. 工作流过了但还是 404 → 多半是路径写成了绝对路径，见 [踩过的坑](guide/pitfalls.md)；
3. 刚推完 → 等 1 分钟，Pages 发布有延迟。

## 改了样式但线上没变

- 硬刷新（Ctrl/Cmd + Shift + R），CSS 会被缓存；
- 确认改的是 `assets/style.css`，而不是别处的副本；
- 确认 CI 已经跑完——发布的是仓库状态，不是你本地的文件。

## 主题切换没反应

- 看浏览器控制台有没有报错；
- 本文档站的主题键是 `docs.theme`，星图的是 `hub.theme`，别混；
- 主题是每站点独立记的，跨站不会同步，这是有意的。

## 新建的仓库没出现在星图导航里

- 仓库必须是**公开**且**开了 Pages**；
- 星图每小时扫一次（`keepalive` 每 15 分钟触发），最多等一小时；
- 想立刻看到：去星图仓库跑 `npm run discover`，或手动触发 `pages.yml`。

## 想加一个新的外部站点到导航

编辑星图仓库的 `config/sites.config.json`，在 `extra` 里加一条：

```json
{
  "name": "example",
  "url": "https://example.com/",
  "displayName": "示例站点",
  "description": "一句话说明。",
  "category": "fun",
  "order": 9,
  "tags": ["示例"],
  "skipCheck": false
}
```

`skipCheck: true` 用于会拦自动探活的站点，避免误报「异常」。

## 某个服务数据不更新了

分三种情况：

| 现象 | 多半是 |
| --- | --- |
| 页面本身是旧的 | 数据抓取任务失败，看工作流日志 |
| 页面新的但数据旧的 | 定时调度被延迟，等或手动触发 |
| 数据字段空 | 上游格式变了，需要改解析脚本 |

## 想在别的地方引用这套文档

仓库是公开的，地址：`https://github.com/zuoshiyue/docs`。链接直接指到具体页面即可，例如 `https://zuoshiyue.github.io/docs/#/services/atlas.md`。
