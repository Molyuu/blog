# Molyuu's Blog

[blog.molyuu.com](https://blog.molyuu.com), built with [Astro](https://astro.build) and deployed on Netlify.

| Command           | Action                                   |
| :---------------- | :--------------------------------------- |
| `npm install`     | Install dependencies                     |
| `npm run dev`     | Start the dev server at `localhost:4321` |
| `npm run build`   | Build the site into `./dist/`            |
| `npm run preview` | Preview the build locally                |

## 写文章

在 `src/content/blog/<slug>/` 下新建 `index.md`，写入 frontmatter 和正文：

```markdown
---
title: "标题"
pubDate: "2026-11-25T20:00:00+08:00"
---

正文
```

- 网址是文件夹名转成小写，如 `Hello-World` → `/blog/hello-world/`；`<slug>` 仅使用字母、数字、`-` 和 `_`。
- 图片放在同一文件夹里，用 `./xxx.png` 引用。
- `title`、`pubDate` 均为必填（见 `src/content.config.ts`）；没有分类和标签，文章按发布时间倒序排列。

## 发布

本地预览用 `npx astro dev --background`（`npx astro dev stop` 停止），确认后推送到 `astro` 分支，Netlify 会自动部署。
