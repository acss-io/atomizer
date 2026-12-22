import type { AtomizerConfig, AtomizerOptions, CSSOptions } from 'atomizer';

export interface Options extends AtomizerOptions {
    /* Options passed into Atomizer.getCSS method */
    cssOptions?: CSSOptions;
    /* Atomizer config options */
    config: AtomizerConfig;
    /* Output file name, relative to cwd. Defaults to atomizer.css */
    outfile?: string;
    /** Vite and Rollup only: emit the CSS as a build asset with this file
       name, relative to the build's output directory (e.g. 'atomizer.css'),
       instead of writing `outfile`. Vite also adds a stylesheet link for it
       to index.html, and its dev server serves the CSS and updates it in
       place. Ignored by esbuild and webpack, which write `outfile`. */
    asset?: string;
}
