---
'gulp-atomizer': major
---

gulp-atomizer now lives in the atomizer monorepo, with its dependencies brought up to date

- Requires Node.js 20 or later, like atomizer itself (it used to declare Node 6.7). Works with gulp 4 and 5.
- Depends on `atomizer` `^3.31.0` only: `lodash`, `event-stream`, `vinyl-fs`, `through2` and `array-uniq` are gone, which clears the `npm audit` advisories they brought in, one of them critical.
- The options (`outfile`, `acssConfig`, `cssOptions`, `addRules`) and the string shorthand for `outfile` are unchanged.
- A streaming file now fails with a "Streams not supported!" error instead of a `ReferenceError`.
- Generated rules are sorted the way current atomizer sorts them.
