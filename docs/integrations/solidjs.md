---
description: A simple guide to setup Atomizer with SolidJS.
layout: docs
section: docs
title: SolidJS
---

## Create a new project

If you do not have a project setup already, you can create a new one using the SolidJS [Quick start](https://docs.solidjs.com/getting-started/quick-start/) guide.

```shell
npm create solid@latest my-app
cd my-app
npm install
```

## Install the PostCSS plugin

SolidJS builds with Vite, which runs [PostCSS](https://vite.dev/guide/features#postcss) on your CSS files, so install the [`postcss-atomizer`](https://github.com/acss-io/atomizer/tree/main/packages/postcss-atomizer) plugin.

```shell
npm i postcss-atomizer -D
```

## Create your Atomizer config

Create an `./atomizer.config.cjs` config file so that Atomizer can parse your project files.

```js
module.exports = {
    content: [
        './src/**/*.{js,jsx,ts,tsx}',
    ],
}
```

<p class="noteBox info">New SolidJS projects set <code>"type": "module"</code> in their <code>package.json</code>, so the Atomizer config uses the <code>.cjs</code> extension to stay a CommonJS file.</p>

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

Then import it in your `./src/index.jsx` file.

```js
import './atomizer.css';
// ...
```

## Start your build process

Run your build setup as configured in your project's `./package.json`.

```shell
npm run dev
```

## Begin using Atomizer

Start adding Atomizer classes to your code base; `./src/App.jsx` for example.

```js
export default function App() {
    return (
        <h1 class="Fw(b) Fz(2rem)">Welcome!</h1>
    );
}
```
