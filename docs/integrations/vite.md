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

## Install the PostCSS plugin

[Vite](https://vite.dev/) runs [PostCSS](https://vite.dev/guide/features#postcss) on your CSS files, so install the [`postcss-atomizer`](https://github.com/acss-io/atomizer/tree/main/packages/postcss-atomizer) plugin.

```shell
npm i postcss-atomizer -D
```

<p class="noteBox info">The <a href="https://github.com/acss-io/atomizer/tree/main/packages/atomizer-plugins"><code>atomizer-plugins</code></a> package also has a Vite plugin, but it writes its CSS file outside of Vite's build, so a production build can't bundle or reference it reliably. The PostCSS plugin hands the CSS to Vite, which works the same in development and production.</p>

## Create your Atomizer config

Create an `./atomizer.config.cjs` config file so that Atomizer can find your source files.

```js
module.exports = {
    content: [
        './index.html',
        './src/**/*.{vue,js,ts,jsx,tsx}',
    ],
}
```

<p class="noteBox info">New Vite projects set <code>"type": "module"</code> in their <code>package.json</code>, so the Atomizer config uses the <code>.cjs</code> extension to stay a CommonJS file.</p>

## Create the PostCSS config

Create the `./postcss.config.js` file to add the Atomizer plugin.

```js
import atomizer from 'postcss-atomizer';

export default {
    plugins: [
        atomizer({
            config: './atomizer.config.cjs',
        }),
    ],
};
```

## Create the Atomizer CSS file

Create an `./src/atomizer.css` file. The plugin replaces the `@atomizer` rule with the generated CSS.

```css
@atomizer;
```

Then import it in your entry file, `./src/main.js` in a new project.

```js
import './atomizer.css';
```

## Start your build process

Run your build setup as configured in your project's `./package.json`.

```shell
npm run dev
```

## Begin using Atomizer

Start adding Atomizer classes to your code base, an example `./index.html` file.

```html
<h1 class="Fw(b) Fz(2rem) C(red)">Welcome!</h1>
```
