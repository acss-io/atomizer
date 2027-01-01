---
'atomizer': patch
---

fix(atomizer): update `chokidar` to v6 and keep `--watch` working with globs

`chokidar` no longer supports globs, so `atomizer` now resolves them itself. `--watch "src/**/*.html"` still picks up changed, new and deleted files. A file whose name looks like a glob, such as `[slug].html`, can now be watched too.
