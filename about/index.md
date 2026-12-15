# 关于本站

## 这是什么

zuoshiyue 的个人文档站，收录自己那批 GitHub Pages 站点的使用说明与开发笔记。技术栈极简：

- **docsify** —— 纯前端文档框架，Markdown 直接变文档站，没有构建步骤；
- **GitHub Pages** —— 托管与发布；
- **GitHub Actions** —— push 即发布。

## 怎么加内容

在仓库里新建 `.md` 文件，加进 `_sidebar.md`，push。详见 [快速开始](guide/index.md)。

## 设计

视觉沿用 [家规](guide/style.md)：深色玻璃底、三色渐变强调、18px 圆角、等宽数字、深浅双主题。右上角那颗按钮（或键盘 `T`）可以切主题。

依赖全部本地化在 `assets/vendor/`，不引外链 CDN——理由见 [踩过的坑](guide/pitfalls.md)。

## 版权

文档内容与代码随仓库走，MIT。
