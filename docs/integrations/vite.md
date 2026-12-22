---
description: A simple guide to setup Atomizer with Vite.
layout: docs
section: docs
title: Vite
---

## Create a new project

If you do not have a project setup already, you can create a new one using Vite's [Getting Started](https://vite.dev/guide/#scaffolding-your-first-vite-project) page.

```shell
npm create vite@latest my-app
cd my-app
npm install
```

## Install the plugin

A [Vite](https://vite.dev/) plugin is available as part of the [`atomizer-plugins`](https://github.com/acss-io/atomizer/tree/main/packages/atomizer-plugins) package (version 2.1 or later).

```shell
npm i atomizer-plugins -D
```

## Create your Atomizer config

Create an `./atomizer.config.js` config file for your customizations, such as [breakpoints and custom values]({% link configuration.md %}).

```js
export default {
    custom: {
        brand: '#646cff',
    },
};
```

<p class="noteBox info">The plugin finds classes in the files Vite processes: <code>index.html</code> and every module your app imports. You don't need a <code>content</code> list.</p>

## Create the Vite config

Create the `./vite.config.js` file to add the Atomizer plugin. The `asset` option tells the plugin to emit the CSS as part of Vite's build, as `atomizer.css` in the output directory.

```js
import { defineConfig } from 'vite';
import { vite as atomizer } from 'atomizer-plugins';
import atomizerConfig from './atomizer.config.js';

export default defineConfig({
    plugins: [
        atomizer({
            config: atomizerConfig,
            asset: 'atomizer.css',
        }),
    ],
});
```

Vite adds `<link rel="stylesheet" href="/atomizer.css">` to your `index.html` for you, in development and in production builds, so you don't need to link the file yourself.

## Start your build process

Run your build setup as configured in your project's `./package.json`.

```shell
npm run dev
```

In development, the stylesheet updates in place as you add classes. `npm run build` writes `dist/atomizer.css` with every class found in the build.

## Begin using Atomizer

Start adding Atomizer classes to your code base, an example `./index.html` file.

```html
<h1 class="Fw(b) Fz(2rem) C(brand)">Welcome!</h1>
```

<p class="noteBox info">Prefer PostCSS? The <a href="{% link integrations/postcss.md %}">PostCSS plugin</a> works with Vite too: Vite runs it on your CSS files.</p>
