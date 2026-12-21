---
description: A simple guide to setup Atomizer with webpack.
layout: docs
section: docs
title: webpack
---

## Install the package

We offer two options for integrating with webpack, a [loader](#loader) and a [plugin](#plugin).

### Loader

[`webpack-atomizer-loader`](https://github.com/acss-io/atomizer/tree/main/packages/webpack-atomizer-loader) is a [webpack loader](https://webpack.js.org/concepts/loaders/) that can parse your source code for Atomizer classes and generate a CSS file.

First install the loader in your project, along with any [PostCSS](https://postcss.org/) plugins you want to run on the generated CSS, such as `autoprefixer`.

```shell
npm i webpack webpack-cli webpack-atomizer-loader autoprefixer -D
```

Then create the loader's `./atomCssConfig.cjs` config file. `cssDest` is where the CSS is written, and `configs` holds your Atomizer [configuration]({% link configuration.md %}).

```js
module.exports = {
    cssDest: './dist/atomizer.css',
    configs: {
        custom: {
            brandColor: '#0280ae',
        },
    },
};
```

Then configure your `./webpack.config.mjs` file like so. The `asset/source` type lets webpack import the HTML files that the loader parses.

```js
import { resolve } from 'path';
import autoprefixer from 'autoprefixer';

export default {
    entry: './src/index.js',
    module: {
        rules: [
            {
                test: /\.html$/,
                type: 'asset/source',
                use: [
                    {
                        loader: 'webpack-atomizer-loader',
                        options: {
                            configPath: resolve('./atomCssConfig.cjs'),
                            minimize: true,
                            postcssPlugins: [autoprefixer],
                        },
                    },
                ],
            },
        ],
    },
};
```

The loader only parses the files that its rule matches and that your code imports, such as `import './page.html';` in `./src/index.js`.

<p class="noteBox info">Recent versions of <code>npm init</code> add <code>"type": "commonjs"</code> to <code>package.json</code>, which makes webpack reject <code>import</code> in your <code>.js</code> files. Set <code>"type": "module"</code> instead, or remove the field.</p>

More detailed configuration information is available in the [project repository](https://github.com/acss-io/atomizer/tree/main/packages/webpack-atomizer-loader).

### Plugin

Leverage our [`atomizer-plugins`](https://github.com/acss-io/atomizer/tree/main/packages/atomizer-plugins) package to integrate our [webpack plugin](https://webpack.js.org/concepts/plugins/) in your project.

First install the dependency in your project.

```shell
npm i webpack webpack-cli atomizer-plugins -D
```

Create an `./atomizer.config.mjs` file for your Atomizer [configuration]({% link configuration.md %}), such as custom values and breakpoints.

```js
export default {
    custom: {
        brandColor: '#0280ae',
    },
};
```

<p class="noteBox info">The plugin finds Atomizer classes in the files that webpack bundles, so the config needs no <code>content</code> list.</p>

Then configure your `./webpack.config.mjs` file like so.

```js
import { webpack } from 'atomizer-plugins';
import atomizerConfig from './atomizer.config.mjs';

const atomizer = webpack({
    /* options */
    config: atomizerConfig,
    outfile: 'dist/atomizer.css',
});

export default {
    entry: './src/index.js',
    plugins: [atomizer],
};
```

Configuration information and examples are available in the [`atomizer-plugins` repository](https://github.com/acss-io/atomizer/tree/main/packages/atomizer-plugins).

## Start your build process

Add `build` and `dev` scripts to your `./package.json`; `dev` rebuilds when your files change.

```json
"scripts": {
    "build": "webpack --mode production",
    "dev": "webpack watch --mode development"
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

Then start adding Atomizer classes to the code that webpack processes, such as `./src/index.js`, or an HTML file it imports when you use the loader.

```js
document.body.insertAdjacentHTML('afterbegin', '<h1 class="Fw(b) Fz(2rem) C(brandColor)">Welcome!</h1>');
```
