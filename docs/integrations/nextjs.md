---
description: A simple guide to setup Atomizer with Next.js.
layout: docs
section: docs
title: Next.js
---

## Create a new project

If you do not have a project setup already, you can create a new one using the [create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app) CLI.

```shell
npx create-next-app@latest my-app
cd my-app
```

## Install the plugin

For a [Next.js](https://nextjs.org/) project, the [`postcss-atomizer`](https://github.com/acss-io/atomizer/tree/main/packages/postcss-atomizer) library makes it easy to setup Atomizer. Install the dependency first.

```shell
npm i postcss-atomizer -D
```

## Create your Atomizer config

Create an `./atomizer.config.js` config file so that Atomizer can parse your JS and JSX files.

```js
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',

        // Or if using `src` directory:
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
}
```

## Add the PostCSS plugin

Next.js runs [PostCSS](https://nextjs.org/docs/app/getting-started/css) on your CSS files. New projects that build with Turbopack, the default, have no PostCSS config, so create a `./postcss.config.mjs` file at your project root.

```js
const config = {
    plugins: {
        'postcss-atomizer': {},
    },
};

export default config;
```

If your project already has a `postcss.config.mjs` file, for example one with `@tailwindcss/postcss` when you build with webpack or Rspack, add `'postcss-atomizer': {}` to its `plugins` instead.

<p class="noteBox info">A custom PostCSS config replaces the default PostCSS setup of Next.js, as described in its <a href="https://nextjs.org/docs/pages/guides/post-css#customizing-plugins">Customizing Plugins</a> guide. Plugin options are available in the <a href="https://github.com/acss-io/atomizer/tree/main/packages/postcss-atomizer">postcss-atomizer</a> README.</p>

## Create the Atomizer CSS file

Create an `atomizer.css` file next to your root layout, in `./src/app/` (or `./app/` without a `src` directory). The plugin replaces the `@atomizer` rule with the generated CSS.

```css
@atomizer;
```

## Reference the atomizer.css from your Layout

Update the root layout, `./src/app/layout.tsx`, to import the Atomizer CSS.

```js
import './globals.css';
import './atomizer.css';
// ...
```

## Begin using Atomizer

Update the `./src/app/page.tsx` file to start adding Atomizer classes to your code base.

```js
export default function Home() {
    return (
        <h1 className="Fw(b) Fz(2rem)">Welcome!</h1>
    );
}
```

## Start your build process

Run your build setup as configured in your project's `./package.json`.

```shell
npm run dev
```
