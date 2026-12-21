# gulp-atomizer

Gulp plugin for [Atomizer](https://acss.io/).

[![npm version](https://badge.fury.io/js/gulp-atomizer.svg)](https://badge.fury.io/js/gulp-atomizer)

It reads the files in the stream, finds the Atomizer classes they use and emits one CSS file with the matching rules. The source files themselves are not passed on.

Requires Node.js 20 or later. Works with gulp 4 and 5.

## Installation

```bash
npm install --save-dev gulp-atomizer
```

## Example

```js
import gulp from 'gulp';
import acss from 'gulp-atomizer';

export function css() {
    return gulp.src('./src/*.html').pipe(acss()).pipe(gulp.dest('dist'));
}

export function watch() {
    gulp.watch('./src/*.html', css);
}
```

CommonJS works too: `const acss = require('gulp-atomizer');`.

## Full API Example

```js
import gulp from 'gulp';
import acss from 'gulp-atomizer';
import acssConfig from './atomizer.config.js';
import rules from './rules.js';

export function css() {
    return gulp
        .src('./src/*.html')
        .pipe(
            acss({
                // The filename of the output file. Default is `atomic.css`.
                // You can also pass it as the only argument: `acss('atoms.css')`.
                outfile: 'atoms.css',
                // Atomizer configuration: custom values, breakpoints, etc.
                acssConfig,
                // Options passed to Atomizer's `getCss()`.
                cssOptions: {
                    namespace: '#atomic',
                },
                // Custom Atomizer rules, passed to `acss.addRules()`.
                // See `test/rules.js` for an example.
                addRules: rules,
            })
        )
        .pipe(gulp.dest('dist'));
}
```

## Testing

Run from the root of the [atomizer monorepo](https://github.com/acss-io/atomizer):

```bash
npm test -w gulp-atomizer
```
