# 晨杯

> 访问：[zuoshiyue.github.io/aqua-cup](https://zuoshiyue.github.io/aqua-cup/) · 仓库：[aqua-cup](https://github.com/zuoshiyue/aqua-cup)

每日饮水提醒与记录，按含水量折算净水，每天凌晨自动开启新的一天。

## 它做什么

- 记录当天喝了多少水，按饮品的**含水量**折算成净水量（一杯奶茶不是一杯水）。
- 到点提醒，桌面与手机都可安装（`manifest.json`）。
- 凌晨自动翻篇，新的一天从零开始，不用手动重置。

## 目录结构

```
.
├── index.html        # 主界面
├── settings.html     # 设置
├── stats.html        # 统计
├── app.js            # 交互
├── core.js           # 核心逻辑（折算、跨天）
├── tabs.js           # 多标签页通信
├── settings.js
├── stats.js
├── styles.css
├── extra.css
├── manifest.json     # PWA
├── icon.svg
└── .nojekyll
```

数据只存在浏览器本地（localStorage），不上传任何服务器——这也是它不需要后端的原因。

## 样式说明

> **晨杯明确排除在统一视觉范围之外。** 它有自己的浅色系样式（`styles.css` / `extra.css`），不要按家规去改它的配色与圆角，改之前先想清楚。

## 常见问题

**记录不见了？** 换浏览器或清了站点数据就没了，数据只在本地。

**跨天没重置？** 页面需要在跨天后还开着才会触发；刷新一次即会重算。
