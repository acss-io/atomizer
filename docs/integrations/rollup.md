---
description: A simple guide to setup Atomizer with Rollup.
layout: docs
section: docs
title: Rollup
---

## Install the plugin

A [Rollup](https://rollupjs.org/) plugin is available as part of the [`atomizer-plugins`](https://github.com/acss-io/atomizer/tree/main/packages/atomizer-plugins) package. Install the package in your project first.

```shell
npm i rollup atomizer-plugins -D
```

## Create your Atomizer config

Create an `./atomizer.config.mjs` file for your Atomizer [configuration]({% link configuration.md %}), such as custom values and breakpoints.

```js
export default {
    custom: {
        brandColor: '#0280ae',
    },
};
```

<p class="noteBox info">The plugin finds Atomizer classes in the files that Rollup bundles, so the config needs no <code>content</code> list.</p>

## Update the config

Then configure your `./rollup.config.mjs` to include the plugin.

```js
import { rollup } from 'atomizer-plugins';
import atomizerConfig from './atomizer.config.mjs';

const atomizer = rollup({
    /* options */
    config: atomizerConfig,
    outfile: 'dist/atomizer.css',
});

export default {
    input: 'src/index.js',
    output: {
        file: 'dist/main.js',
    },
    plugins: [atomizer],
};
```

Configuration information and examples are available in the [`atomizer-plugins` repository](https://github.com/acss-io/atomizer/tree/main/packages/atomizer-plugins).

## Start your build process

Add `build` and `dev` scripts to your `./package.json`; `dev` rebuilds when your files change.

```json
"scripts": {
    "build": "rollup -c",
    "dev": "rollup -c -w"
}
```

Then run it.

```shell
npm run dev
```

## Begin using Atomizer

Add the generated Atomizer CSS and your bundle to your page.

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href="/dist/atomizer.css" />
    </head>
    <body>
        <script src="/dist/main.js"></script>
    </body>
</html>
```

Then start adding Atomizer classes to the code that Rollup bundles, such as `./src/index.js`.

```js
document.body.insertAdjacentHTML('afterbegin', '<h1 class="Fw(b) Fz(2rem) C(brandColor)">Welcome!</h1>');
```
