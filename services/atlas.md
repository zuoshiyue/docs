# 星图 · Atlas

> 访问：[zuoshiyue.github.io](https://zuoshiyue.github.io/) · 仓库：[zuoshiyue.github.io](https://github.com/zuoshiyue/zuoshiyue.github.io)

所有站点的总入口，也是一块实验田：自动发现、健康巡检、天气与时钟，能塞的都塞进来了。

## 它做什么

- **自动发现**：常驻调度每 15 分钟触发一次扫描，遍历 `zuoshiyue` 名下的公开仓库，找出哪些开了 Pages（或填了外部主页），自动推导出访问地址并生成卡片。新部署一个仓库，它自己就出现在导航里。
- **星台仪表舱**：首页顶部的玻璃面板。左边是问候、公历日期与农历干支／生肖／节气倒计时，中间是星盘式模拟表盘（24 小时日弧标出日出日落），右边是天气——图标、温度、体感、湿度、风速、白昼时长与一日温度曲线。
- **定时巡检**：每次刷新时并发请求每个服务首页，记下 HTTP 状态码与耗时，卡片右下角显示绿点（在线）/ 红点（异常）/ 灰点（未检测）。
- **分类导航**：按「我的服务 / 娱乐 / 机场 / 游戏 · 明日方舟 / 游戏 · 魔兽世界」分组展示。
- **手写补充**：`config/sites.config.json` 里可以改显示名、写备注、加标签、调整分类，或挂上不在 Pages 上的外部服务。

## 目录结构

```
.
├── index.html                  # 单页站点
├── assets/
│   ├── css/style.css           # 深/浅双主题样式
│   └── js/app.js               # 清单渲染、分类分组、主题切换
│       js/hud.js               # 星台仪表舱：时钟、农历节气、天气
├── config/sites.config.json    # 手写补充配置
├── data/sites.json             # 自动生成的清单（含健康状态）
├── scripts/
│   ├── discover.mjs            # 扫描 + 巡检 + 合并配置 → data/sites.json
│   └── build.mjs               # 汇总 _site/
└── .github/workflows/
    ├── pages.yml               # 定时/推送触发的刷新与发布
    └── keepalive.yml           # 常驻调度，每 15 分钟触发一次 pages.yml
```

## 配置说明（config/sites.config.json）

| 字段 | 作用 |
| --- | --- |
| ``categories` | 分类定义：`id` / `name`（分组标题）/ `desc`（副标题）。数组顺序就是首页分组顺序。 |
| ``displayName` | 按 `owner/repo` 覆盖显示名 |
| ``notes` | 按 `owner/repo` 写卡片备注 |
| ``tags` | 按 `owner/repo` 加卡片标签 |
| ``category` | 按 `owner/repo` 指定所属分类的 `id` |
| ``hidden` | 需要从导航里剔除的 `owner/repo` |
| ``extra` | 手工登记的外部服务 |
| ``weather.city` | 仪表舱的固定城市，填「上海」就固定显示上海；留空则按访客 IP 自动定位 |

`extra` 里每一项支持：

```json
{
  "name": "bilibili",
  "url": "https://www.bilibili.com/",
  "displayName": "哔哩哔哩",
  "description": "弹幕视频社区，番剧新 ACG 内容与 UP 主创意。",
  "category": "fun",
  "order": 1,
  "tags": ["视频", "二次元", "社区"],
  "skipCheck": false
}
```

- `category` 对应 `categories` 里的 `id`；没写就落到最后的「other」分组。
- `order` 控制同一分类内的先后，默认 0。
- `skipCheck: true` 表示该站会拦自动探活（论坛、英文攻略站、微博等），跳过检测后显示为中性灰点，不会误报「异常」。

## 城市与天气的优先级

访客手动选过的城市（localStorage `hub.city` 且带 manual 标记）> 配置文件里的 `weather.city` > 访客 IP 自动定位。配置城市由 `app.js` 广播的 `atlas:data` 事件交给 `hud.js`，异步定位链回来后不能覆盖它。

数据全部前端直连，无需 key：Open-Meteo（天气与地理编码）、ipwho.is / geojs（IP 粗定位）、BigDataCloud（中文地名反查）。

## 本地开发

```bash
npm run dev        # 本地静态服务器（4321 端口）
npm run discover   # 手动刷新清单与健康状态
npm run build      # 产出 _site/
```

刷新清单需要 GitHub API 配额，建议带上 token：

```bash
GITHUB_TOKEN=ghp_xxx npm run discover
```

> 主题键是 `hub.theme`（故意不做成别的名字），避免老用户的主题被重置。
