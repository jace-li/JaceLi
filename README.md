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

完整检查包含 mascot 测试、Prettier、Astro 诊断及静态构建。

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

## 上线部署

项目部署到 **Cloudflare Workers Static Assets**。`wrangler.jsonc` 中的 Worker 名称为 `jace-li`，静态目录为 `dist/`；`public/_headers` 提供响应头。页面在 Astro 构建时生成，不需要服务端 adapter、数据库或 Worker 入口。

### 1. 准备环境和账户

在项目根目录执行，使用 Node.js 22.12+ 和 Bun：

```sh
bun install --frozen-lockfile
bunx wrangler whoami
```

若尚未登录或授权已过期，执行 `bunx wrangler login`，在浏览器完成 Cloudflare 授权，再检查 `whoami` 返回的账户。首次部署和绑定域名应使用同一 Cloudflare 账户。

### 2. 配置 Web Analytics

在 Cloudflare 控制台的 **Web Analytics** 中添加或打开 `jace.li`，选择 **Enable with JS Snippet installation**（手动安装），复制 snippet 中 `data-cf-beacon` 的 `token`。

在项目根目录的 `.env` 中设置：

```dotenv
PUBLIC_CF_WEB_ANALYTICS_TOKEN=你的站点token
```

`.env.example` 提供配置示例；`.env` 不提交到 Git。保留已经配置的 token，无需每次发布都重新设置。这是公开的 Analytics 站点标识，会出现在 HTML 中，不能填入 Cloudflare API 密钥。

变量必须在 **Astro 构建时**提供。由 CI 构建时，在 CI 构建环境中设置同名变量；单独配置 Wrangler 运行时变量不会改变静态 HTML。开发服务器和未配置 token 的构建不会加载统计，带 token 的生产构建会包含官方 beacon。请勿同时启用自动注入与手动脚本，以免重复统计。

### 3. 检查并首次发布

如果调整过分享图构图或相关文案，先执行 `bun run og:generate`。然后运行：

```sh
bun run check:all
bun run deploy
```

`deploy` 会重新构建网站并发布到 `jace-li` Worker。部署成功后，打开终端返回的 `workers.dev` 地址，确认页面、图片、文章和主题切换正常。

如需先在本地检查 Cloudflare 的响应头和真实 404，可运行 `bun run preview:cloudflare`；它只启动本地预览。确认完毕后按 `Ctrl+C` 停止，再执行发布命令。

### 4. 绑定 jace.li

确保 `jace.li` 已在部署所用 Cloudflare 账户中完成域名接入并处于启用状态，然后打开：

**Workers & Pages → jace-li → Settings → Domains & Routes → Add → Custom Domain**

输入 `jace.li`，按提示完成绑定。Cloudflare 会配置所需 DNS 记录和 HTTPS 证书；若提示主机名冲突，先核对现有同名记录是否仍用于其他服务。

若也要使用 `www.jace.li`，需另外添加该主机名，并将其重定向到 `https://jace.li`，统一正式访问地址。

### 5. 上线检查

- 打开 `https://jace.li`，检查 favicon、mascot 鼠标跟随与点击反应、明暗主题和社交链接。
- 打开 `/notes/`、文章页、`/rss.xml`、`/sitemap-index.xml` 和 `/og.png`，确认内容与分享图可访问。
- 打开一个不存在的路径，确认展示 404 页面并返回 404 状态。
- 访问正式域名后，在 Cloudflare Web Analytics 中查看数据。数据可能需要几分钟才出现；若没有数据，核对手动安装模式、构建变量，以及浏览器是否拦截了统计脚本。

### 后续更新

修改内容后，必要时重新生成分享图，再运行：

```sh
bun run check:all
bun run deploy
```

命令会更新同一个 Worker，无需重复绑定域名。当前仓库未配置自动部署，推送 Git 提交不会自动发布；更换构建机器时需要重新配置 Analytics 环境变量并检查 Cloudflare 登录状态。

官方资料：[静态资源部署](https://developers.cloudflare.com/workers/static-assets/get-started/)、[自定义域名](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)、[Web Analytics 安装](https://developers.cloudflare.com/web-analytics/get-started/)。

## 继续迭代

新对话可先阅读根目录的 `AGENTS.md`，其中记录了当前页面边界、文件位置、已确认链接和需要保留的交互约定。
