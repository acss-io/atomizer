# postcss-atomizer

## 2.0.1

### Patch Changes

- db61036: fix(postcss-atomizer): give the generated CSS its source file, and require atomizer 3.31

    - The generated rules are parsed with the stylesheet's `from`, so their source maps point at it and Vite no longer warns "A PostCSS plugin did not pass the `from` option to `postcss.parse`".
    - The `atomizer` dependency now starts at `^3.31.0`, which brings build options in the config file and faster CSS generation.

- Updated dependencies [b245e05]
    - atomizer@3.31.1

## 2.0.0

### Major Changes

- 286f094: fix: postcss atomizer to avoid duplicate CSS

## 1.0.2

### Patch Changes

- c2e6ebc: fix(postcss-atomizer): register file dependency to re-run atomizer on changes

## 1.0.1

### Patch Changes

- 2fba7c5: fix(postcss-atomizer): quiet atomizer output

## 1.0.0

### Major Changes

- init files
