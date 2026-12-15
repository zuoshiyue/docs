# 视觉家规

这套站点共用一套视觉规范，目标是「一眼认出是我的」。改样式前先读这一页。

## 核心参数

| 项 | 值 |
| --- | --- |
| 主色 | `#7c8cff`（蓝紫） |
| 副色 | `#b388ff`（紫） |
| 第三色 | `#37d3c0`（青绿） |
| 渐变 | `linear-gradient(135deg, #7c8cff, #b388ff 55%, #37d3c0)` |
| 圆角 | `18px`（卡片 / 大块） |
| 玻璃底 | `rgba(255,255,255,.045)` + `backdrop-filter: blur(18px)` |
| 数字 | 等宽字体 + `font-variant-numeric: tabular-nums` |
| 主题 | `html[data-theme="dark"|"light"]` 两态切换 |

## 深浅两态

深色底 `#07090f`，浅色底 `#f4f6fb`。所有颜色走 CSS 变量，切换主题只改一个属性：

```css
:root{ --bg:#07090f; --text:#e9edf7; --accent:#7c8cff; }
html[data-theme="light"]{
  --bg:#f4f6fb; --text:#101828; --accent:#5b6cff;
}
```

主题状态存在 localStorage：

| 站点 | 键 |
| --- | --- |
| 星图导航 | `hub.theme` |
| 本文档站 | `docs.theme` |

> 星图那个键名 `hub.theme` 是历史遗留（站点原名「服务总台」），**故意不改**——改了老用户的主题会被重置。

## 背景光斑

每页固定一层柔和光斑做背景，让深色底不至于死板：

```html
<div class="bg-fx" aria-hidden="true">
  <span class="orb orb-a"></span>
  <span class="orb orb-b"></span>
  <span class="orb orb-c"></span>
  <span class="grain"></span>
</div>
```

三颗光斑分别用主色、第三色、副色，`filter: blur(90px)`，`animation: float 26s` 缓慢漂移。浅色主题下把不透明度降到 0.22。

## 排版

- 正文：`"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC"`
- 代码与数字：`"SF Mono", ui-monospace, "JetBrains Mono"`
- 正文 14.5px / 行高 1.78；标题渐变文字，H2 左侧带渐变竖条

## 例外

> **晨杯（aqua-cup）不在统一范围内。** 它有自己的浅色系样式，不要动。

其余站点（星图、热榜雷达、油价、金价、画廊、本文档站）都按家规来。

## 加新站时怎么落地

1. 引入同一份 `style.css`（或复制变量表）；
2. 背景加 `bg-fx` 那段；
3. 用 `data-theme` 控制深浅，不要写死颜色；
4. 圆角统一 `18px`，强调色统一三色渐变。
