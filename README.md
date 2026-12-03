# ledshic · 开发笔记

中文个人站：<https://ledshic.github.io/>

站点用 Astro 静态生成，不依赖 React 或服务端运行时。

## 本地开发

使用 Node.js 24：

```sh
npm ci
npm run dev
```

`npm run build` 将静态站输出到 `dist/`；`npm run preview` 预览构建产物。

## 新增一篇笔记

在 `src/content/notes/` 新增一个 Markdown 文件，建议用英文短横线命名，如 `my-note.md`。文件名会成为地址 `/notes/my-note/` 的一部分，已发布的文件名不要随意改。

```md
---
title: "我的笔记"
topic: "前端工程"
description: "用于网页摘要的一句话。"
order: 100
---

从这里开始写正文。
```

首页自动列出笔记，先按 `order` 排序，再按文件名排序。标题、摘要和正文只需要在 Markdown 文件里改一处。主页在 `src/pages/index.astro`，共享页头页尾在 `src/layouts/Base.astro`，全局样式在 `public/styles.css`。

## 发布

GitHub Pages 由 GitHub Actions 部署。向 `main` 提交后自动构建和发布；也可在 Actions 中手动运行。站点地址和原首页锚点保持不变。
