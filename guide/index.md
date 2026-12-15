# 快速开始

这套站点全部托管在 GitHub Pages 上，共用一套发布方式和一套视觉规范。这份手册记录每个站点「是干什么的、数据从哪来、改了怎么发」。

## 目录结构

本站（仓库 ``docs`）本身也是一个 docsify 站点：

```
docs/
├── index.html              # docsify 入口与配置
├── README.md               # 首页（就是你现在看到的这页）
├── _sidebar.md             # 左侧导航
├── _navbar.md              # 顶栏导航
├── _coverpage.md           # 封面
├── guide/                  # 开发与运维手册
├── services/               # 各服务手册
├── about/                  # 关于本站
├── assets/
│   ├── style.css           # 星图家规样式
│   ├── theme.js            # 深浅主题切换
│   └── vendor/             # docsify 与插件（本地化，不走 CDN）
└── .github/workflows/
    └── pages.yml           # push main → 发布到 Pages
```

## 加一篇文档

1. 在对应目录下新建 ``.md` 文件，比如 ``services/new-site.md`；
2. 在 ``_sidebar.md` 里加一行入口；
3. 提交到 main，CI 自动发布。

Markdown 里写链接用相对路径（相对于站点根），例如：

```markdown
[油价看板](services/oil-price-viewer.md)
```

## 三条约定

<div class="grid-cards">
  <a class="card" href="#/guide/style.md"><span class="k">CONVENTION 01</span><b>样式走家规</b><span>新页面不要自己发明配色与圆角，按视觉家规来。</span></a>
  <a class="card" href="#/guide/deploy.md"><span class="k">CONVENTION 02</span><b>push 即发布</b><span>不要手工 scp 或本地 build，CI 会替你发。</span></a>
  <a class="card" href="#/guide/pitfalls.md"><span class="k">CONVENTION 03</span><b>改动前先 fetch</b><span>同一仓库可能有并行会话在提交，先 rebase 再推。</span></a>
</div>

## 下一步

- 想了解某个站怎么用 → [站点总览](services/index.md)
- 想改内容或加功能 → [部署链路](guide/deploy.md)
- 刚踩了个坑 → [踩过的坑](guide/pitfalls.md)
