---
'postcss-atomizer': patch
---

fix(postcss-atomizer): give the generated CSS its source file, and require atomizer 3.31

- The generated rules are parsed with the stylesheet's `from`, so their source maps point at it and Vite no longer warns "A PostCSS plugin did not pass the `from` option to `postcss.parse`".
- The `atomizer` dependency now starts at `^3.31.0`, which brings build options in the config file and faster CSS generation.
