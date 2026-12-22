# atomizer-plugins

## 2.1.0

### Minor Changes

- 3bf68df: feat(atomizer-plugins): emit the CSS as a build asset in Vite and Rollup

    A new `asset` option, such as `asset: 'atomizer.css'`, makes the Vite and Rollup plugins emit the CSS with the bundle, in the build's output directory, instead of writing `outfile`. Before, the file was written outside the build, so a Vite production build could not reference it: `/dist/atomizer.css` was not in the output, and a file in `public/` or imported from `src/` held the previous build's classes.

    With `asset`, Vite also adds a stylesheet link to `index.html`, and its dev server serves the CSS and updates it in place as classes are found. esbuild and webpack ignore the option. Without it, nothing changes.

### Patch Changes

- Updated dependencies [b245e05]
    - atomizer@3.31.1

## 2.0.0

### Major Changes

- 332c006: Upgrade to unplugin 3, and write the css file reliably at the end of a build.

    **Breaking:** requires Node `^20.19.0 || >=22.12.0` (was `>=16`), because unplugin 3 is ESM-only and drops Node 18. CommonJS `require('atomizer-plugins')` still works on those Node versions. Webpack 4 is no longer supported (dropped in unplugin 2).

    **Fixed:** the css file is now written after the bundler writes its output (rollup and vite after writing files, webpack after emit, esbuild at build end), and the build waits for it. Before, the write wasn't awaited, so tools that read the file right after a build could find it missing or empty.

### Patch Changes

- fccf214: fix: keep binary assets out of the transform pipeline with transformInclude, so webpack no longer corrupts images (#609)
- 33f932a: fix: publish TypeScript types (#1054). The package now ships `.d.ts` files for CommonJS and `.d.mts` files for ESM, the `exports` map points TypeScript at them, and the `Options` type is exported.
- Updated dependencies [17a9d12]
- Updated dependencies [33f932a]
- Updated dependencies [33f932a]
- Updated dependencies [ea3b338]
- Updated dependencies [948ae5c]
- Updated dependencies [33f932a]
    - atomizer@3.31.0

## 1.2.1

### Patch Changes

- 4799c0a: fix(atomizer-plugins): run atomizer on file updates

## 1.2.0

### Minor Changes

- 825e7af: chore: upgrade to unplugin@1.0.0

## 1.1.0

### Minor Changes

- 12c9753: support dual module publish (cjs and mjs)

## 1.0.0

### Major Changes

- 9296d19: add new package
