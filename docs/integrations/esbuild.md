---
description: A simple guide to setup Atomizer with esbuild.
layout: docs
section: docs
title: esbuild
---

## Install the plugin

An [esbuild](https://esbuild.github.io/) plugin is available as part of the [`atomizer-plugins`](https://github.com/acss-io/atomizer/tree/main/packages/atomizer-plugins) package. Install the package in your project first.

```shell
npm i esbuild atomizer-plugins -D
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

<p class="noteBox info">The plugin finds Atomizer classes in the files that esbuild bundles, so the config needs no <code>content</code> list.</p>

## Create the build script

Then create an `./esbuild.config.mjs` script that runs esbuild with the plugin. It builds once, or with `--watch` it rebuilds when your files change.

```js
import { build, context } from 'esbuild';
import { esbuild } from 'atomizer-plugins';
import atomizerConfig from './atomizer.config.mjs';

const atomizer = esbuild({
    /* options */
    config: atomizerConfig,
    outfile: 'dist/atomizer.css',
});

const options = {
    entryPoints: ['src/index.js'],
    bundle: true,
    outfile: 'dist/main.js',
    plugins: [atomizer],
};

if (process.argv.includes('--watch')) {
    const ctx = await context(options);
    await ctx.watch();
} else {
    await build(options);
}
```

Configuration information and examples are available in the [`atomizer-plugins` repository](https://github.com/acss-io/atomizer/tree/main/packages/atomizer-plugins).

## Start your build process

Add `build` and `dev` scripts to your `./package.json`.

```json
"scripts": {
    "build": "node esbuild.config.mjs",
    "dev": "node esbuild.config.mjs --watch"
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

Then start adding Atomizer classes to the code that esbuild bundles, such as `./src/index.js`.

```js
document.body.insertAdjacentHTML('afterbegin', '<h1 class="Fw(b) Fz(2rem) C(brandColor)">Welcome!</h1>');
```
