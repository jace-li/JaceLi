# Third-party notices

## Arc UI

The free `Button`, `ThemeSwitch`, `CopyButton`, foundation stylesheet, motion tokens, and clipboard feedback hook are sourced from the official Arc UI registry at https://uiarc.dev/r/. Retrieved 2026-11-02.

Upstream repository: https://github.com/kuratlielia/arc-library

Copyright (c) 2026 Elia Kuratli. Licensed under the MIT License. The full upstream notice is included in `src/components/ui/arc/LICENSE`.

Local changes: formatting only. Site-specific theme, sizing, and focus overrides live in `src/styles/global.css`; state and persistence wrappers live outside the vendored components.

## Fonts

Inter Variable and Newsreader Variable are self-hosted from their Fontsource packages. Both use SIL Open Font License 1.1. Full license notices are retained in `public/licenses/` and in the installed packages.

## Other dependencies

Astro, React, Tailwind CSS, Lucide, Motion, and Wrangler retain their respective upstream license notices in their packages. No third-party Pro components are included.

## page-mascot

The cursor-following mascot component is provided by [page-mascot](https://github.com/nilbuild/page-mascot), copyright Kamran Ahmed, MIT License. Its full license is included in `node_modules/page-mascot/LICENSE` by the package manager. The two Jace Li sprite atlases are local assets in `public/mascots/`.
