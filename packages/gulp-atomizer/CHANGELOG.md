# Changelog

## 4.0.0

### Major Changes

- 57f35ba: gulp-atomizer now lives in the atomizer monorepo, with its dependencies brought up to date

    - Requires Node.js 20 or later, like atomizer itself (it used to declare Node 6.7). Works with gulp 4 and 5.
    - Depends on `atomizer` `^3.31.0` only: `lodash`, `event-stream`, `vinyl-fs`, `through2` and `array-uniq` are gone, which clears the `npm audit` advisories they brought in, one of them critical.
    - The options (`outfile`, `acssConfig`, `cssOptions`, `addRules`) and the string shorthand for `outfile` are unchanged.
    - A streaming file now fails with a "Streams not supported!" error instead of a `ReferenceError`.
    - Generated rules are sorted the way current atomizer sorts them.

### Patch Changes

- Updated dependencies [38403ad]
    - atomizer@3.31.2

## v3.0.0

- Start writing things in a changelog
- Use ES6 features available in nodejs LTS
- Requires at least nodejs v6.9.1 (latest LTS at time of release)
- Drop dependency on lodash in favor of `array-uniq` module
- Use yarn instead of NPM for development.
