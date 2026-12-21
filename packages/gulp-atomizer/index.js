const path = require('node:path');
const { Transform } = require('node:stream');
const Atomizer = require('atomizer');

const PLUGIN_NAME = 'gulp-atomizer';

/**
 * Gulp plugin that collects Atomizer classes from every file in the stream
 * and emits a single CSS file with the generated rules.
 *
 * @param {string|object} [options] output file name, or an options object
 * @param {string} [options.outfile='atomic.css'] name of the generated CSS file
 * @param {object} [options.acssConfig={}] Atomizer config (custom values, breakPoints, etc.)
 * @param {object} [options.cssOptions] options passed to `atomizer.getCss()`
 * @param {object[]} [options.addRules] custom rules passed to `atomizer.addRules()`
 * @returns {Transform} an object-mode stream
 */
module.exports = function gulpAtomizer(options = {}) {
    if (typeof options === 'string') {
        options = { outfile: options };
    }

    const { outfile = 'atomic.css', acssConfig = {}, cssOptions, addRules } = options || {};

    const foundClasses = new Set();
    let latestFile;
    let latestMod;
    let acss;

    return new Transform({
        objectMode: true,
        transform(file, encoding, cb) {
            if (file.isNull()) {
                // nothing to do
                return cb(null, file);
            }
            if (file.isStream()) {
                return cb(new Error(`${PLUGIN_NAME}: Streams not supported!`));
            }

            // lazy init the atomizer instance
            if (!acss) {
                acss = new Atomizer();
                if (addRules) {
                    acss.addRules(addRules);
                }
            }

            // collect the class names found in this file
            for (const className of acss.findClassNames(String(file.contents))) {
                foundClasses.add(className);
            }

            // keep the newest file; the output file takes its metadata
            const mtime = file.stat && file.stat.mtime;
            if (!latestMod || mtime > latestMod) {
                latestFile = file;
                latestMod = mtime;
            }

            return cb();
        },
        flush(cb) {
            // nothing in, nothing out
            if (!latestFile || !acss) {
                return cb();
            }

            const finalConfig = acss.getConfig([...foundClasses], acssConfig);
            const css = acss.getCss(finalConfig, cssOptions);

            const atomicFile = latestFile.clone({ contents: false });
            atomicFile.path = path.join(latestFile.base, outfile);
            atomicFile.contents = Buffer.from(css);

            return cb(null, atomicFile);
        },
    });
};
