'use strict';

const childProcess = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { getWatchOptions } = require('../src/watch');

const atomizer = path.resolve(__dirname, '..', 'bin', 'atomizer');
const isFile = { isFile: () => true };
const isDirectory = { isFile: () => false };

describe('getWatchOptions', () => {
    it('should watch files and directories as they are', () => {
        const { paths, ignored } = getWatchOptions(['index.html', 'src']);
        expect(paths).toEqual(['index.html', 'src']);
        expect(ignored('index.html', isFile)).toBe(false);
        expect(ignored('src/a/b.js', isFile)).toBe(false);
    });

    it.each([
        ['*.html', '.', ['a.html'], ['a.js', 'src/a.html'], [], ['node_modules']],
        ['./src/*.html', './src', ['src/a.html', 'src/.a.html'], ['src/a.js', 'src/b/a.html'], ['src'], ['src/b']],
        ['src/**/*.{js,jsx}', 'src', ['src/a.js', 'src/b/c/a.jsx'], ['src/a.html'], ['src/b/c'], ['lib']],
        ['{src,lib/js}/*.js', '.', ['src/a.js', 'lib/js/a.js'], ['lib/a.js'], ['src', 'lib', 'lib/js'], ['dist']],
        ['../site/*.html', '../site', ['../site/a.html'], ['../site/a.js'], ['../site'], ['../site/b']],
        ['/site/*.html', '/site', ['/site/a.html'], ['/site/a.js'], ['/site', '/'], ['/site/b']],
    ])('should support the glob %s', (glob, base, files, ignoredFiles, directories, ignoredDirectories) => {
        const { paths, ignored } = getWatchOptions([glob]);
        expect(paths).toEqual([base]);
        expect(files.filter((file) => ignored(file, isFile))).toEqual([]);
        expect(ignoredFiles.filter((file) => !ignored(file, isFile))).toEqual([]);
        expect(directories.filter((dir) => ignored(dir, isDirectory))).toEqual([]);
        expect(ignoredDirectories.filter((dir) => !ignored(dir, isDirectory))).toEqual([]);
    });

    it('should ignore targets that start with !', () => {
        const { paths, ignored } = getWatchOptions(['src', '!src/vendor', '!src/**/*.min.js']);
        expect(paths).toEqual(['src']);
        expect(ignored('src/a.js', isFile)).toBe(false);
        expect(ignored('src/vendor', isDirectory)).toBe(true);
        expect(ignored('src/vendor/a.js', isFile)).toBe(true);
        expect(ignored('src/b/a.min.js', isFile)).toBe(true);
    });
});

describe('atomizer --watch', () => {
    let child;
    let cwd;

    const write = (file, className) => fs.writeFileSync(path.join(cwd, file), `<p class="${className}"></p>`);
    const waitForCss = async (test) => {
        const deadline = Date.now() + 10000;
        let css = '';
        while (Date.now() < deadline) {
            css = fs.existsSync(path.join(cwd, 'out.css')) ? fs.readFileSync(path.join(cwd, 'out.css'), 'utf8') : '';
            if (test(css)) {
                break;
            }
            await new Promise((resolve) => setTimeout(resolve, 50));
        }
        return css;
    };

    beforeEach(() => {
        cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'atomizer-watch-'));
        fs.mkdirSync(path.join(cwd, 'src'));
    });

    afterEach(async () => {
        if (child.exitCode === null) {
            const closed = new Promise((resolve) => child.once('close', resolve));
            child.kill();
            await closed;
        }
        fs.rmSync(cwd, { recursive: true, force: true });
    });

    it.each([
        ['a directory', 'src'],
        ['a glob', 'src/*.html'],
        ['a glob with a leading ./', './src/**/*.html'],
        ['a file whose name looks like a glob', 'src/[a].html'],
    ])(
        'should rebuild when watching %s',
        async (name, target) => {
            const isOneFile = target.endsWith('[a].html');
            write('src/[a].html', 'D(b)');
            write('src/skip.txt', 'Fl(end)');

            // polling, because native file events are not available everywhere tests run
            const env = { ...process.env, CHOKIDAR_USEPOLLING: 'true', CHOKIDAR_INTERVAL: '50' };
            delete env.TEST;
            child = childProcess.spawn('node', [atomizer, '-o', 'out.css', '--watch', target], { cwd, env });
            let css = await waitForCss((css) => css.includes('D\\(b\\)'));
            expect(css).toContain('D\\(b\\)');
            expect(css.includes('Fl\\(end\\)')).toBe(target === 'src');

            // changed file
            write('src/[a].html', 'D(b) C(red)');
            expect(await waitForCss((css) => css.includes('C\\(red\\)'))).toContain('C\\(red\\)');

            if (!isOneFile) {
                // new file
                write('src/b.html', 'Ta(c)');
                expect(await waitForCss((css) => css.includes('Ta\\(c\\)'))).toContain('Ta\\(c\\)');

                // deleted file
                fs.unlinkSync(path.join(cwd, 'src', 'b.html'));
                css = await waitForCss((css) => css && !css.includes('Ta\\(c\\)'));
                expect(css).toContain('C\\(red\\)');
                expect(css).not.toContain('Ta\\(c\\)');
            }
        },
        30000
    );
});
