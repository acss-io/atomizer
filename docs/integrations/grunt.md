---
description: A simple guide to setup Atomizer with Grunt.
layout: docs
section: docs
title: Grunt
---

## Install the package

Install [Grunt](https://gruntjs.com/), [grunt-atomizer](https://github.com/acss-io/atomizer/tree/main/packages/grunt-atomizer) to configure and execute Atomizer, and [grunt-contrib-watch](https://github.com/gruntjs/grunt-contrib-watch) to rebuild when your files change.

```shell
npm i grunt grunt-atomizer grunt-contrib-watch -D
```

## Update the config

Then configure your `./Gruntfile.js` with the following tasks.

```js
module.exports = function (grunt) {
    grunt.initConfig({
        // use grunt-contrib-watch to watch for changes and run tasks
        watch: {
            dev: {
                options: {
                    livereload: true,
                },
                files: ['./src/**/*.html'],
                tasks: ['atomizer'],
            },
        },
        atomizer: {
            // atomizer is a multi-task, so its settings go in a named target
            dist: {
                options: {
                    // augment classNames found in your files
                    config: {
                        classNames: ['D(b)'],
                    },
                    // the final config used by the tool will be written
                    // in the following file:
                    configOutput: 'tmp/config.json',
                },
                files: [
                    {
                        // parse your project's html files to automatically add
                        // found ACSS classes to your config
                        src: ['./src/**/*.html'],
                        // generate the css in the file below
                        dest: './dist/atomizer.css',
                    },
                ],
            },
        },
    });

    // load the tasks
    grunt.loadNpmTasks('grunt-atomizer');
    grunt.loadNpmTasks('grunt-contrib-watch');

    // build once, then rebuild on changes
    grunt.registerTask('dev', ['atomizer', 'watch:dev']);
};
```

More options, such as `configFile` to pass a base config file and `namespace` to increase specificity, are described in the [grunt-atomizer](https://github.com/acss-io/atomizer/tree/main/packages/grunt-atomizer) README.

## Start your build process

Add a `dev` script to your `./package.json`.

```json
"scripts": {
    "dev": "grunt dev"
}
```

Then run it.

```shell
npm run dev
```

## Begin using Atomizer

Add the generated Atomizer CSS to your template, then start adding Atomizer classes to your markup.

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href="/dist/atomizer.css" />
    </head>
    <body>
        <h1 class="Fw(b) Fz(2rem)">Welcome!</h1>
    </body>
</html>
```
