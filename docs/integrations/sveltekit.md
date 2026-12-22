---
description: A simple guide to setup Atomizer with SvelteKit.
layout: docs
section: docs
title: SvelteKit
---

## Create a new project

If you do not have a project setup already, you can create a new one using SvelteKit's [Creating a project](https://svelte.dev/docs/kit/creating-a-project) guide.

```shell
npx sv create my-app
cd my-app
```

## Install the PostCSS plugin

SvelteKit builds with Vite, which runs [PostCSS](https://vite.dev/guide/features#postcss) on your CSS files, so the [`postcss-atomizer`](https://github.com/acss-io/atomizer/tree/main/packages/postcss-atomizer) plugin is all you need to setup Atomizer in a [SvelteKit](https://svelte.dev/docs/kit/introduction) project.

```shell
npm install postcss-atomizer -D
```

## Create your Atomizer config

Create an `./atomizer.config.cjs` config file so that Atomizer can parse your SvelteKit files.

```js
module.exports = {
    content: [
        './src/**/*.{html,js,svelte,ts}',
    ],
}
```

<p class="noteBox info">New SvelteKit projects set <code>"type": "module"</code> in their <code>package.json</code>, so the Atomizer config uses the <code>.cjs</code> extension to stay a CommonJS file.</p>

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

Create a `./src/app.css` file. The plugin replaces the `@atomizer` rule with the generated CSS.

```css
@atomizer;
```

## Import the CSS

Import the CSS file in the `<script>` block of the existing `./src/routes/+layout.svelte` file, so that every page gets it.

```html
<script lang="ts">
    import '../app.css';
    // ...
</script>
```

## Start your build process

Run your build setup as configured in your project's `./package.json`.

```shell
npm run dev
```

## Begin using Atomizer

Start adding Atomizer classes to the `./src/routes/+page.svelte` file.

```html
<h1 class="Fw(b) Fz(2rem)">Welcome!</h1>
```
