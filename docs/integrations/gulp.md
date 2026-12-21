---
description: A simple guide to setup Atomizer with Gulp.
layout: docs
section: docs
title: Gulp
---

## Install the package

[gulp-atomizer](https://github.com/acss-io/gulp-atomizer) is a [Gulp](https://gulpjs.com/) plugin for Atomizer. Install it in your project, together with Gulp:

```shell
npm i gulp gulp-atomizer -D
```

<p class="noteBox info">gulp-atomizer has not been updated since 2017, and <code>npm audit</code> reports advisories in its dependencies. For a new project, consider the <a href="{% link integrations/postcss.md %}">PostCSS</a> integration.</p>

## Update the config

Add the Atomizer tasks to your `./gulpfile.mjs` file. gulp-atomizer writes the CSS to an `atomic.css` file.

```js
import gulp from 'gulp';
import acss from 'gulp-atomizer';

export function atomizer() {
    return gulp.src('./*.html')
        .pipe(acss())
        .pipe(gulp.dest('dist'));
}

// build once, then rebuild on changes
export const dev = gulp.series(atomizer, function watch() {
    gulp.watch('./*.html', atomizer);
});
```

## Start your build process

Add a `dev` script to your `./package.json`.

```json
"scripts": {
    "dev": "gulp dev"
}
```

Then run it.

```shell
npm run dev
```

## Begin using Atomizer

Add the generated Atomizer CSS to your template, then start adding Atomizer classes to your markup:

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href="/dist/atomic.css" />
    </head>
    <body>
        <h1 class="Fw(b) Fz(2rem)">Welcome!</h1>
    </body>
</html>
```
