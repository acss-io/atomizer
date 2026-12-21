import Atomizer from 'atomizer';
import { createUnplugin } from 'unplugin';
import type { Options } from './types';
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

    // Writes are chained so they land in order, and so callers can wait for
    // the file to be on disk: a later write never starts before an earlier
    // one finishes.
    let lastWrite: Promise<void> = Promise.resolve();

    // Write the css for the classes found so far. Resolves once the file
    // holds that css. Unless `force` is set, a write is skipped when the css
    // is unchanged, and the promise waits for the write that produced it.
    function write(force = false): Promise<void> {
        const classes = Array.from(lookup.values()).flat();
        const config = atomizer.getConfig(classes, options.config);
        const css = atomizer.getCss(config, options.cssOptions);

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

            // only execute in dev mode to avoid writing to disk for production builds
            // writeBundle will handle production builds
            if (isDev) {
                writeToFile();
            }

            return null;
        },

        /* Vite only hook to parse entry point files */
        transformIndexHtml(html) {
            lookup.set('html-entry-point', atomizer.findClassNames(html));
            writeToFile();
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
    };
});

export const esbuild = unplugin.esbuild;
export const rollup = unplugin.rollup;
export const vite = unplugin.vite;
export const webpack = unplugin.webpack;

export type { Options } from './types';
