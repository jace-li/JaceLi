# jace.li

Jace Li 的个人网站。以项目与随笔为主，使用 Astro 预生成，部署目标是 Cloudflare Workers Static Assets。

## 开发

技术栈是 Astro 7、TypeScript、Tailwind CSS 4、React 19 和 Bun。React islands 仅用于明暗主题、复制链接及 page-mascot。Arc UI 提供主题切换和复制按钮。

```sh
bun install --frozen-lockfile
bun run dev
```

默认本地地址为 `http://127.0.0.1:4321`。修改后运行：

```sh
bun run check:all
```

完整检查包含 mascot 测试、Prettier、Astro 诊断及静态构建。当前目录还没有 Git 仓库元数据，不能通过 Git diff 回溯修改。

## 内容与结构

- `src/data/site.ts`：姓名、tagline、介绍、联系方式、Ashwit 团队与项目资料。
- `src/pages/index.astro`：首页排版与关于文字。
- `src/content/notes/*.md`：随笔；frontmatter 为 `title`、`description`、`date`、`category`。`draft: true` 从页面、列表和 RSS 中排除文章。
- `src/pages/notes/`：文章列表与正文页。`src/lib/notes.ts` 统一过滤与排序。
- `src/layouts/Base.astro`：共享 shell、主题初始化、favicon、canonical 和分享元数据。
- `src/styles/global.css`：主题 token、排版、响应式和交互样式。
- `src/components/ui/arc/`：Arc UI 源码、CSS 和 MIT 许可证。

项目详情页已经删除，首页的 Vorgrid 入口直接链接官网。目前保留一篇起始随笔，属于可编辑的示例文案。团队、产品及联系链接使用用户提供的信息。

## 品牌与分享图

`assets/brand/` 保存用户提供的原图；`public/brand/` 是网站使用的优化标识；`public/mascots/` 是方向与表情图集。首页 mascot 必须通过 `client:load` 加载，缺少客户端 hydration 时只会显示静态图片。其回归测试覆盖鼠标方向、点击/Enter、触屏、减少动态效果和卸载清理。

修改 OG 构图或相关文案后运行：

```sh
bun run og:generate
```

`scripts/generate-og.ts` 从站点数据和 Jace 原图生成自包含的 `public/og.svg` 与 1200×630 `public/og.png`。页面实际使用 PNG 作为社交分享预览。修改后检查 PNG，避免文本或头像裁切。

favicon 使用版本化 PNG、兼容 ICO 和手机桌面图标。重新生成 favicon 时要同步格式及 URL 版本。

## Cloudflare

`wrangler.jsonc` 将 `dist/` 作为静态资源目录；`public/_headers` 提供响应头。当前全部路由在构建时生成，不需要服务端 adapter、数据库或 Worker 入口。

```sh
bun run preview:cloudflare
```

这个命令先构建，再启动 Wrangler 本地预览，可检查响应头与真实 404。`bun run deploy` 才会发布，只有明确要求上线时才运行。它需要有权访问相应 Cloudflare 账户；不要把密钥写入配置。

新对话可先阅读根目录的 `AGENTS.md`，其中记录了当前页面边界、文件位置、已确认链接和需要保留的交互约定。
