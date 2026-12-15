# 部署链路

## 总体规则

**push 到 main 即发布。** 所有仓库都用 GitHub Actions 发布到 GitHub Pages，本地不需要 build 也不需要 scp。

```
本地编辑 → git push main → Actions（pages.yml / deploy.yml）→ GitHub Pages → 线上
```

一般 1 分钟内生效，Pages 有 CDN 缓存，偶尔会多等一会儿。

## 本文档站（repo: docs）

仓库：`zuoshiyue/docs` · 地址：`https://zuoshiyue.github.io/docs/`

工作流 `.github/workflows/pages.yml`：

```yaml
name: Deploy Docsify to Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
        with:
          enablement: true
      - uses: actions/upload-pages-artifact@v3
        with:
          path: '.'
      - id: deployment
        uses: actions/deploy-pages@v4
```

`configure-pages` 的 `enablement: true` 会自动把 Pages 的 Source 设成 **GitHub Actions**，不需要再去仓库设置里手动切。

### 一个路径上的细节

站点挂在 `/docs/` 子路径下，所以所有资源引用都必须是**相对路径**：

- HTML 里写 `assets/style.css`，不能写 `/assets/style.css`；
- Markdown 里互链写 `services/atlas.md`，不能写 `/docs/services/atlas.md`；
- docsify 配置里 `relativePath: false`（默认值），链接按站点根解析。

写绝对路径会在本地预览看着正常，一上线就 404——这是最常见的低级错误。

### 依赖全部本地化

docsify 与插件放在 `assets/vendor/` 里，不走 CDN。原因很实际：国内访问 jsDelivr / unpkg 时快时慢，甚至直接握手失败，文档站在线打不开比样式不漂亮严重得多。

```
assets/vendor/
├── docsify.min.js     # 核心
├── vue.css            # 主题
├── search.min.js      # 搜索插件
├── zoom-image.min.js  # 图片放大
└── prism-*.min.js     # bash / json / yaml 高亮
```

升级依赖时直接换文件即可，无需改代码。

## 其他仓库的发布方式

| 仓库 | 工作流 | 产物 |
| --- | --- | --- |
| zuoshiyue.github.io | `pages.yml` + `keepalive.yml` | `_site/` |
| trending-radar | `pages.yml` + `keepalive.yml` | `_site/` |
| oil-price-viewer | `ci.yml` + `deploy.yml` + `keepalive.yml` | 仓库根目录 |
| gold-price-viewer | `ci.yml` + `deploy.yml` + `keepalive.yml` | 仓库根目录 |
| image-gallery | `deploy.yml` | 仓库根目录 |
| aqua-cup | 无（纯静态，Pages 直接发布分支） | 仓库根目录 |

两种产物形态并存是有原因的：**需要构建的**（星图、热榜雷达）产出 `_site/` 再发布；**不需要构建的**直接把仓库根目录当站点发布，少一层构建就少一处出错。

## 常驻调度（keepalive）

GitHub 的定时调度（`schedule`）常常被延迟甚至丢弃，所以几个关键仓库都配了 `keepalive.yml`，用一个更密的定时任务去触发主工作流。星图因此从「每天一次」变成「每 15 分钟一次」，实际巡检密度明显上来了。

## 验证上线

改完之后这样确认，不用猜：

```bash
# 看工作流跑没跑
gh run list --repo zuoshiyue/docs --limit 5

# 直接看线上内容
curl -s https://zuoshiyue.github.io/docs/_sidebar.md | head -20
```

拉不到就说明还没部署完，再等一分钟；拉到了但内容是旧的，多半是缓存，再等一会儿。
