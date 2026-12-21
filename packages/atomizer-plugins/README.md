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
