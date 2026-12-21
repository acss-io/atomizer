---
'atomizer-plugins': major
---

Upgrade to unplugin 3, and write the css file reliably at the end of a build.

**Breaking:** requires Node `^20.19.0 || >=22.12.0` (was `>=16`), because unplugin 3 is ESM-only and drops Node 18. CommonJS `require('atomizer-plugins')` still works on those Node versions. Webpack 4 is no longer supported (dropped in unplugin 2).

**Fixed:** the css file is now written after the bundler writes its output (rollup and vite after writing files, webpack after emit, esbuild at build end), and the build waits for it. Before, the write wasn't awaited, so tools that read the file right after a build could find it missing or empty.
