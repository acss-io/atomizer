# atomizer-plugins

Atomizer plugins for esbuild, Rollup, Vite and Webpack. This library leverages the [unplugin](https://github.com/unjs/unplugin) unified plugin system.

## Installation

```shell
npm i atomizer-plugins
```

Follow the usage section below depending on the library your project uses.

## Usage

See the [`Options`](src/types.ts) definition for the available options that each plugin accepts. `config` is an Atomizer config object, such as the default export of an `atomizer.config.mjs` file. The plugins find Atomizer classes in the files the bundler processes, so the config needs no `content` list.

You can find a running example of each plugin in the `examples/` directory.

### esbuild

```js
// esbuild.config.mjs
import { build } from 'esbuild';
import { esbuild } from 'atomizer-plugins';
import atomizerConfig from './atomizer.config.mjs';

const atomizer = esbuild({
    /* options */
    config: atomizerConfig,
});

build({
    // ... esbuild config
    plugins: [atomizer],
});
```

### rollup

```js
// rollup.config.mjs
import { rollup } from 'atomizer-plugins';
import atomizerConfig from './atomizer.config.mjs';

const atomizer = rollup({
    /* options */
    config: atomizerConfig,
});

export default {
    // ... rollup config
    plugins: [atomizer],
};
```

### vite

```js
// vite.config.ts
import { defineConfig } from 'vite';
import { vite } from 'atomizer-plugins';
import atomizerConfig from './atomizer.config.mjs';

const atomizerPlugin = vite({
    config: atomizerConfig,
});

export default defineConfig(() => {
    return {
        plugins: [atomizerPlugin],
    };
});
```

### webpack

```js
// webpack.config.mjs
import { webpack } from 'atomizer-plugins';
import atomizerConfig from './atomizer.config.mjs';

const atomizer = webpack({
    /* options */
    config: atomizerConfig,
});

export default {
    // ... webpack config
    plugins: [atomizer],
};
```

## Emitting the CSS as a build asset (Vite and Rollup)

By default, the plugins write the CSS to `outfile`, relative to the current directory. Vite and Rollup can instead emit it with the rest of the build: set `asset` to a file name relative to the build's output directory.

```js
// vite.config.mjs
import { defineConfig } from 'vite';
import { vite } from 'atomizer-plugins';
import atomizerConfig from './atomizer.config.mjs';

export default defineConfig({
    plugins: [vite({ config: atomizerConfig, asset: 'atomizer.css' })],
});
```

- The CSS is emitted once every module has been transformed, so it holds every class the build found, and `outfile` is not written.
- Vite adds `<link rel="stylesheet" href="/atomizer.css">` (under your `base`) to `index.html`, so don't add one yourself. Apps without an `index.html`, such as server-rendered ones, link the file themselves.
- In development, Vite's dev server serves the CSS at the same path and updates the stylesheet in place when new classes appear.
- With Rollup, link the file from your HTML; it lands next to your bundle in `output.dir`.

esbuild and webpack ignore `asset` and write `outfile`.
