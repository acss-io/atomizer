---
description: A simple guide to setup Atomizer with React Router.
layout: docs
section: docs
title: React Router
---

This guide uses React Router's [framework mode](https://reactrouter.com/start/modes), which builds with Vite. Framework mode is the successor to Remix v2.

## Create a new project

If you do not have a project setup already, you can create a new one using React Router's [Installation](https://reactrouter.com/start/framework/installation) guide.

```shell
npx create-react-router@latest my-app
cd my-app
```

## Install the PostCSS plugin

Vite runs [PostCSS](https://vite.dev/guide/features#postcss) on your CSS files, so install the [`postcss-atomizer`](https://github.com/acss-io/atomizer/tree/main/packages/postcss-atomizer) plugin.

```shell
npm install postcss-atomizer -D
```

## Create your Atomizer config

Create an `./atomizer.config.cjs` config file so that Atomizer can parse your React Router files.

```js
module.exports = {
    content: [
        './app/**/*.{js,jsx,ts,tsx}',
    ],
}
```

<p class="noteBox info">New React Router projects set <code>"type": "module"</code> in their <code>package.json</code>, so the Atomizer config uses the <code>.cjs</code> extension to stay a CommonJS file.</p>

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

Create an `./app/atomizer.css` file. The plugin replaces the `@atomizer` rule with the generated CSS.

```css
@atomizer;
```

Then import it in `./app/root.tsx`, next to the existing `app.css` import.

```js
import './app.css';
import './atomizer.css';
```

## Start your build process

Run your build setup as configured in your project's `./package.json`.

```shell
npm run dev
```

## Begin using Atomizer

Start adding Atomizer classes to your code base, an example `./app/routes/home.tsx` file.

```js
export default function Home() {
    return (
        <h1 className="Fw(b) Fz(2rem)">Welcome to React Router</h1>
    );
}
```
