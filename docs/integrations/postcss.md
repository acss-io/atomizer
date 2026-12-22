---
description: A simple guide to setup Atomizer with PostCSS.
layout: docs
section: docs
title: PostCSS
---

## Install the plugin

A [PostCSS](https://postcss.org/) plugin is available as part of the [`postcss-atomizer`](https://github.com/acss-io/atomizer/tree/main/packages/postcss-atomizer) package. Install it in your project, together with PostCSS and the [PostCSS CLI](https://github.com/postcss/postcss-cli) to run it.

```shell
npm i postcss-atomizer postcss postcss-cli -D
```

## Create your Atomizer config

Create an `./atomizer.config.js` config file so that Atomizer can find the files that use Atomizer classes.

```js
module.exports = {
    content: [
        './*.html',
        './src/**/*.{html,js}',
    ],
}
```

<p class="noteBox info">If your <code>package.json</code> sets <code>"type": "module"</code>, name the file <code>atomizer.config.cjs</code> instead, and pass <code>config: './atomizer.config.cjs'</code> to the plugin. The plugin loads the config with <code>require()</code>.</p>

## Update the config

Add the Atomizer plugin to your `./postcss.config.js` file.

```js
const atomizer = require('postcss-atomizer');

module.exports = {
    plugins: [
        atomizer({ /* options */ }),
    ]
};
```

<p class="noteBox info">Option information and an example is available in the <a href="https://github.com/acss-io/atomizer/tree/main/packages/postcss-atomizer">postcss-atomizer</a> repository.</p>

## Add Atomizer to your main.css file

The plugin replaces the `@atomizer` rule with the generated CSS.

```css
/* main.css */
@atomizer;
```

## Start your dev setup

Add a `dev` script to your `./package.json` that builds `main.css` and rebuilds it when your files change.

```json
"scripts": {
    "dev": "postcss main.css -o dist/main.css --watch"
}
```

Then run it.

```shell
npm run dev
```

## Begin using Atomizer

Add the generated CSS to your template, then start adding Atomizer classes to your markup.

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href="/dist/main.css" />
    </head>
    <body>
        <h1 class="Fw(b) Fz(2rem)">Welcome!</h1>
    </body>
</html>
```
