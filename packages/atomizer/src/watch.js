const fs = require('fs');
const { hasMagic } = require('glob');
const { minimatch } = require('minimatch');
const path = require('path');

const isInside = (relative) => relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);

/**
 * Splits a watch target into the path to watch and the glob, if any, that files under it have to match
 * @param {string} target File, directory or glob
 * @returns {{base: string, glob: string}}
 */
function parseTarget(target) {
    // a path that exists is never a glob, even if its name looks like one, e.g. "pages/[slug].html"
    if (fs.existsSync(target)) {
        return { base: target, glob: '' };
    }
    const segments = target.split('/');
    // braces and extglobs can contain slashes, e.g. "{src,lib/js}/*.js", so the segment that opens one starts the glob
    const index = segments.findIndex((segment) => /[{(]/.test(segment) || hasMagic(segment));
    if (index === -1) {
        return { base: target, glob: '' };
    }
    return {
        base: segments.slice(0, index).join('/') || (target.startsWith('/') ? '/' : '.'),
        glob: segments.slice(index).join('/'),
    };
}

/**
 * chokidar only watches files and directories. This turns a list of files, directories and globs into the paths
 * to watch, and a function that tells chokidar what to ignore under them.
 * @param {string[]} targets Files, directories or globs. A target that starts with `!` is ignored.
 * @returns {{paths: string[], ignored: (file: string, stats?: import('fs').Stats) => boolean}}
 */
module.exports.getWatchOptions = function (targets) {
    const included = targets.filter((target) => !target.startsWith('!')).map(parseTarget);
    const excluded = targets.filter((target) => target.startsWith('!')).map((target) => parseTarget(target.slice(1)));

    const matches = (relative, glob, options) =>
        minimatch(relative.split(path.sep).join('/'), glob, { dot: true, ...options });

    const isExcluded = (file) =>
        excluded.some(({ base, glob }) => {
            const relative = path.relative(base, file);
            return isInside(relative) && (!glob || matches(relative, glob));
        });

    const isIncluded = (file, stats) =>
        included.some(({ base, glob }) => {
            const relative = path.relative(base, file);
            if (!isInside(relative)) {
                // chokidar watches the parent directory of a path that does not exist yet
                return isInside(path.relative(file, base));
            }
            if (!glob || !relative || matches(relative, glob)) {
                return true;
            }
            // only walk the directories that can contain a match
            return !stats?.isFile() && matches(relative, glob, { partial: true });
        });

    return {
        paths: [...new Set(included.map(({ base }) => base))],
        ignored: (file, stats) => isExcluded(file) || !isIncluded(file, stats),
    };
};
