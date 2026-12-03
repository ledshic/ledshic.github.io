# ledshic · 个人主页

<https://ledshic.github.io/> 是个人分站的入口，使用 Astro 静态生成，支持简体中文和英文。

- `src/spaces.ts` 管理分站目录。增加分站时，填写两种语言的标题、简介和入口链接。
- 主站首页在 `src/components/Home.astro`，公共界面文案在 `src/i18n.ts`。
- 笔记现在维护在独立的 [notebook 仓库](https://github.com/ledshic/notebook)。旧文章 URL 保留为转跳页，不再在主站保存正文。

使用 Node.js 24，运行 `npm ci` 和 `npm run dev`。用 `npm run build` 生成静态文件；提交到 `main` 后由 GitHub Actions 发布。
