import Atomizer from 'atomizer';
import { createUnplugin } from 'unplugin';
import type { Options } from './types';
import type { EmittedAsset } from 'rollup';
import type { ViteDevServer } from 'vite';
import { outputFile } from 'fs-extra';
import { debounce } from 'lodash-es';

// Files that never contain Atomizer classes and must not pass through the
// transform pipeline. Binary assets are the important case: with webpack,
// unplugin's transform runs as a text loader, so a binary file would be
// decoded as text and emitted corrupted (#609). SVG is text and may contain
// classes, so it is not listed.
const SKIPPED_EXTENSIONS = new Set(
    [
        'png jpg jpeg gif webp avif ico bmp tiff tif', // images
        'woff woff2 ttf otf eot', // fonts
        'mp3 mp4 wav ogg webm avi mov', // audio and video
        'pdf zip tar gz rar 7z', // documents and archives
        'exe dll so dylib wasm', // binaries
        'map lock', // source maps and lockfiles
    ].flatMap((group) => group.split(' ').map((ext) => `.${ext}`))
);

// Returns true for files the plugin should not process, ignoring any query
// string a bundler appends to the module id (e.g. "logo.png?url").
function isSkippedFile(id: string): boolean {
    const path = id.split('?')[0];
    const dot = path.lastIndexOf('.');
    return dot !== -1 && SKIPPED_EXTENSIONS.has(path.slice(dot).toLowerCase());
}

export const unplugin = createUnplugin<Options>((options) => {
    const atomizer = new Atomizer({
        verbose: options.verbose,
    });
    const lookup = new Map<string, Array<string>>();
    let lastComputedCss = null;
    const isDev = process.env.NODE_ENV === 'development';

    // With the `asset` option, Vite and Rollup emit the css with the bundle
    // instead of writing `outfile`, and Vite's dev server serves it.
    const asset = options.asset ? options.asset.replace(/^\/+/, '') : '';
    let emitsAsset = false;
    let devServer: ViteDevServer | null = null;
    let base = '/';
    let servedCss: string | null = null;

    // The css for the classes found so far
    function getCss(): string {
        const classes = Array.from(lookup.values()).flat();
        const config = atomizer.getConfig(classes, options.config);
        return atomizer.getCss(config, options.cssOptions);
    }

    // Writes are chained so they land in order, and so callers can wait for
    // the file to be on disk: a later write never starts before an earlier
    // one finishes.
    let lastWrite: Promise<void> = Promise.resolve();

    // Write the css for the classes found so far. Resolves once the file
    // holds that css. Unless `force` is set, a write is skipped when the css
    // is unchanged, and the promise waits for the write that produced it.
    function write(force = false): Promise<void> {
        const css = getCss();

        if (force || lastComputedCss !== css) {
            lastComputedCss = css;
            const fileName = options.outfile || 'atomizer.css';
            lastWrite = lastWrite.catch(() => {}).then(() => outputFile(fileName, css));
        }
        return lastWrite;
    }

    // Throttled writes for dev and watch mode, where nothing waits on them.
    const writeToFile = debounce(
        () => {
            write().catch(() => {});
        },
        1000,
        { leading: true }
    );

    // Tells the Vite client to reload the served css, if it changed. The
    // client swaps the <link> for the new css, without reloading the page.
    const updateDevServer = debounce(() => {
        const css = getCss();
        if (!devServer || css === servedCss) {
            return;
        }
        servedCss = css;
        const path = `/${asset}`;
        devServer.ws.send({
            type: 'update',
            updates: [{ type: 'css-update', path, acceptedPath: path, timestamp: Date.now() }],
        });
    }, 50);

    // Called when the classes found change. `always` writes the file even
    // outside development, as entry html has always done.
    function classesChanged(always = false) {
        if (devServer) {
            updateDevServer();
        } else if (!emitsAsset && (always || isDev)) {
            writeToFile();
        }
    }

    // Emits the css as an asset of the bundle, once every module has been
    // transformed (Vite and Rollup with `asset`)
    function generateBundle(this: { emitFile: (file: EmittedAsset) => string }) {
        this.emitFile({ type: 'asset', fileName: asset, source: getCss() });
    }

    return {
        name: 'unplugin-atomizer',

        /* Keep binary assets out of the transform pipeline entirely (#609).
           Returning early from transform is too late for webpack: the file
           has already been read as text by then. */
        transformInclude(id) {
            return !isSkippedFile(id);
        },

        /* Extract atomic css classes from each file that has changed */
        transform(code, id) {
            // Skip css files as atomizer classes do not exist there
            if (id.includes('.css') || id.includes('.scss')) {
                return null;
            }

            // Find atomic classes and add them to our cache
            lookup.set(id, atomizer.findClassNames(code));

            // only write in dev mode to avoid writing to disk for production builds
            // writeBundle (or generateBundle, with `asset`) handles production builds
            classesChanged();

            return null;
        },

        /* Vite only hook to parse entry point files */
        transformIndexHtml(html) {
            lookup.set('html-entry-point', atomizer.findClassNames(html));
            classesChanged(true);
            return html;
        },

        /* Runs after the bundler has written its output: rollup and vite
           after writing files, webpack after emit, esbuild at build end.
           Writing here, rather than in buildEnd, means a bundler that empties
           its output directory (vite does) can't delete the css afterwards.
           Write right away instead of through the debounce, always (an
           earlier write may have been deleted), and return the write so the
           bundler waits until the css file is on disk. */
        writeBundle() {
            writeToFile.cancel();
            return write(true);
        },

        rollup: asset
            ? {
                  buildStart() {
                      emitsAsset = true;
                  },
                  generateBundle,
                  // the css is part of the bundle, so there is no file to write
                  writeBundle() {},
              }
            : undefined,

        vite: asset
            ? {
                  configResolved(config) {
                      emitsAsset = true;
                      base = config.base;
                  },
                  configureServer(server) {
                      devServer = server;
                      server.middlewares.use((req, res, next) => {
                          if (req.url?.split('?')[0] !== `${base}${asset}`) {
                              return next();
                          }
                          servedCss = getCss();
                          res.setHeader('Content-Type', 'text/css');
                          res.setHeader('Cache-Control', 'no-cache');
                          res.end(servedCss);
                      });
                  },
                  transformIndexHtml: {
                      // Runs before Vite processes the html, so the classes are
                      // known before generateBundle. vite-ignore keeps Vite from
                      // resolving the link: the css is emitted later.
                      order: 'pre',
                      handler(html) {
                          lookup.set('html-entry-point', atomizer.findClassNames(html));
                          classesChanged(true);
                          return {
                              html,
                              tags: [
                                  {
                                      tag: 'link',
                                      attrs: { rel: 'stylesheet', href: `${base}${asset}`, 'vite-ignore': true },
                                      injectTo: 'head',
                                  },
                              ],
                          };
                      },
                  },
                  generateBundle,
                  writeBundle() {},
              }
            : undefined,
    };
});

export const esbuild = unplugin.esbuild;
export const rollup = unplugin.rollup;
export const vite = unplugin.vite;
export const webpack = unplugin.webpack;

export type { Options } from './types';
