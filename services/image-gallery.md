# 星轨画廊

> 访问：[zuoshiyue.github.io/image-gallery](https://zuoshiyue.github.io/image-gallery/) · 仓库：[image-gallery](https://github.com/zuoshiyue/image-gallery)

个人图片集：瀑布流排布、灯箱放大、分类筛选与键盘导航。

## 它做什么

- 照片放进 ``photos/<分类>/` 即自动收录——分类即目录名，不需要登记。
- 瀑布流按原图比例排布，点击进灯箱。
- 灯箱支持键盘导航（左右方向键、Esc 关闭）。
- 分类筛选，点击分类标签只显示该组。

## 目录结构

```
.
├── index.html
├── assets/
│   ├── app.js
│   └── styles.css
├── data/gallery.json          # 自动生成：图片清单
├── photos/
│   ├── 风景/*.jpg
│   └── 示例/*.jpg
├── scripts/build-manifest.mjs # 扫描 photos/ → data/gallery.json
└── .github/workflows/deploy.yml
```

## 加照片

1. 把图片丢进 ``photos/<分类>/`，分类名就是文件夹名；
2. push 到 main；
3. `build-manifest.mjs` 扫描目录生成 `data/gallery.json`，CI 发布。

不需要改任何代码或配置。

## 常见问题

**新照片没出现？** 看 CI 里 `build-manifest` 的输出，确认 `data/gallery.json` 有没有被提交更新。

**图片太大？** 仓库体积会涨，建议上传前先压缩到 1600px 宽左右。
