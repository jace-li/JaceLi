# Jace.li

## Current product

Jace Li's personal site at `jace.li`. The user intentionally removed local project-detail pages. The homepage lists Vorgrid and links directly to `https://vorgrid.com`; do not recreate `/projects/*` routes unless asked. Writing still has an archive and individual Markdown article pages. Preserve the user's current copy and simplified layout when iterating.

## Stack and commands

Astro 7 static output, TypeScript, Tailwind CSS 4 through `@tailwindcss/vite`, React 19 islands, Bun, and Cloudflare Workers Static Assets. This is a website, not a Tauri app. It has no server-side adapter, database, or Worker entry point.

Use Bun and keep `bun.lock` authoritative:

- `bun install --frozen-lockfile`
- `bun run dev` for the local site at `http://127.0.0.1:4321`
- `bun run og:generate` to regenerate both share images
- `bun test src/components/SiteMascot.test.tsx` for mascot regressions
- `bun run check:all` for tests, formatting, Astro diagnostics, and a fresh static build
- `bun run preview:cloudflare` to exercise static headers and the real 404 response locally
- `bun run deploy` publishes; run it only when the user explicitly requests deployment

Read the active `package.json` and config before relying on command behavior. There is currently no Git metadata in this folder, so inspect files directly rather than assuming Git status/diffs are available. Do not modify sibling Vorgrid or Ashwit repositories as part of this site's work.

## Where changes belong

- `src/data/site.ts`: identity, tagline, intro, Ashwit team, project links/logos, and contact links.
- `src/pages/index.astro`: homepage composition and about text. It has no project detail view.
- `src/content/notes/*.md`: writing. Frontmatter requires `title`, `description`, `date`, and `category`; `draft: true` excludes an article from pages, archive, and RSS.
- `src/content.config.ts` and `src/lib/notes.ts`: validation, draft filtering, sorting, and UTC date formatting. All article consumers use `getNotes()`.
- `src/pages/notes/`: archive and article routes; `src/pages/rss.xml.ts`: RSS.
- `src/layouts/Base.astro`: document shell, canonical/SEO/OG metadata, favicon, fonts, and pre-paint theme setup.
- `src/styles/global.css`: Tailwind, design tokens, responsive layout, and light/dark themes. Keep local fixes here; avoid overriding vendor styles globally without checking the affected control.
- `src/components/Header.astro`, `Footer.astro`, `Icon.astro`: shared static UI.
- `src/components/ThemeToggle.tsx`, `CopyLink.tsx`, `SiteMascot.tsx`: client interactions.
- `src/components/ui/arc/`: official free Arc UI source. Preserve MIT license and `THIRD_PARTY_NOTICES.md`; make site-specific changes in wrappers/styles where possible.
- `assets/brand/`: user-supplied originals. `public/brand/`: optimized logos. `public/mascots/`: the two existing 3×3 sprite atlases.
- `scripts/generate-og.ts`: self-contained SVG plus 1200×630 PNG, using current data and the original Jace image. Output is `public/og.svg` and `public/og.png`; the page shares the PNG.
- `wrangler.jsonc`: Cloudflare config. `public/_headers`: static response headers. `dist/`, `.astro/`, `.wrangler/`, and `node_modules/` are generated/local output.
- Cloudflare Web Analytics uses the public `PUBLIC_CF_WEB_ANALYTICS_TOKEN` build variable. Inject the official beacon only into production HTML when set; keep the value in ignored `.env` locally or in the deployment build environment, never use a Cloudflare API token as its value. It is baked into static HTML, so Wrangler runtime vars do not configure it. Use manual snippet installation in Cloudflare, not simultaneous automatic injection.

## Design and approved content

The visual references are Emil Kowalski, Micka, and Jib: a narrow text-first column, small headings, warm neutrals, serif identity/display type, and limited decoration. Keep a visible text home link on small screens; the user removed the header avatar image. Keep focus indicators, usable touch targets, readable contrast, and reduced-motion support. Do not add scroll entrances, large hero graphics, or project marketing cards without a request.

The homepage mascot is the expressive element. Keep `<SiteMascot client:load />`; plain Astro SSR produces a still sprite with no pointer/click listeners. Reuse `page-mascot` rather than writing another tracking engine. It tracks fine pointers outside a 70px dead zone and reacts to clicks/Enter/taps; touch stays centered. Preserve the six tests covering hydration, tracking, reactions, touch, reduced motion, and cleanup.

Approved details:

- Name: Jace Li; email: `jace@ashwit.com`
- X: `https://x.com/joyfunc`
- GitHub: `https://github.com/jace-li`
- Team: Ashwit, an independent software studio, `https://ashwit.com`
- Project: Vorgrid, `https://vorgrid.com`

Do not invent social accounts, personal history, awards, testimonials, or product claims. Remaining starter writing is editable example copy, not a confirmed personal biography. Use the supplied Jace art for favicon/personal identity and the supplied Vorgrid art for its logo.

## Verification and known details

After changes, run the relevant focused checks and `bun run check:all`. After building, check internal links, image assets, RSS, and sitemap against actual files in `dist/`; rebuilding removes stale pages left from deleted routes. Do not hand-edit `dist/`. Inspect generated OG PNG visually whenever changing its source/layout, and keep both output formats in sync with `bun run og:generate`.

Favicon uses a versioned PNG as primary and classic bitmap ICO as fallback. When regenerating favicon art, update both formats and their URL version together. Keep the apple-touch icon.

The Arc clipboard hook retains an upstream `document.execCommand('copy')` fallback after the modern Clipboard API. Astro may report one deprecation hint; it is not a build failure. Do not suppress diagnostics globally or remove compatibility behavior merely to hide that hint.

No credentials belong in source. Do not deploy, bind domains, or change DNS unless explicitly requested. Read current Cloudflare config before claiming anything about a live deployment.
