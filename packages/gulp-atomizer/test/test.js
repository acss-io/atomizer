const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { Readable } = require('node:stream');
const vfs = require('vinyl-fs');
const Vinyl = require('vinyl');
const atomizer = require('../');

// collect every file the plugin emits
const run = (stream, input) =>
    new Promise((resolve, reject) => {
        const out = [];
        stream.on('data', (file) => out.push(file));
        stream.on('error', reject);
        stream.on('end', () => resolve(out));
        input.pipe(stream);
    });

const testAcss = async ({ options, inputFiles, outputName = 'atomic.css', outputTpl }) => {
    const files = await run(atomizer(options), vfs.src(inputFiles, { cwd: __dirname }));
    assert.equal(files.length, 1, 'expected a single output file');
    const [file] = files;
    assert(file.isBuffer());
    assert.equal(file.path, path.join(__dirname, outputName), 'acss didnt output correct path');
    const template = fs.readFileSync(path.join(__dirname, outputTpl), 'utf8');
    assert.equal(file.contents.toString('utf8'), template, 'acss output isnt correct');
};

describe('gulp-atomizer', () => {
    describe('in buffer mode', () => {
        it('should find acss classnames in html files with no arguments', () =>
            testAcss({
                inputFiles: ['basic1.html', 'basic2.html'],
                outputTpl: 'basic.css',
            }));

        it('should allow a custom output file name', () =>
            testAcss({
                options: { outfile: 'test.css' },
                inputFiles: ['basic1.html', 'basic2.html'],
                outputName: 'test.css',
                outputTpl: 'basic.css',
            }));

        it('should accept the output file name as a string', () =>
            testAcss({
                options: 'test.css',
                inputFiles: ['basic1.html', 'basic2.html'],
                outputName: 'test.css',
                outputTpl: 'basic.css',
            }));

        it('should pass configuration along to atomizer', () =>
            testAcss({
                options: {
                    acssConfig: {
                        custom: {
                            primary: '#f3f3f3',
                        },
                    },
                },
                inputFiles: ['variable.html'],
                outputTpl: 'variable.css',
            }));

        it('should allow the addition of new custom rules', () =>
            testAcss({
                options: {
                    addRules: require('./rules'),
                },
                inputFiles: ['customRules.html'],
                outputTpl: 'customRules.css',
            }));

        it('should pass css options along to atomizer', async () => {
            const files = await run(
                atomizer({ cssOptions: { namespace: '#atomic' } }),
                vfs.src(['basic1.html'], { cwd: __dirname })
            );
            assert.match(files[0].contents.toString('utf8'), /^#atomic \.D\\\(ib\\\)/m);
        });
    });

    it('should pass null files through and emit nothing else', async () => {
        const file = new Vinyl({ path: path.join(__dirname, 'empty.html'), contents: null });
        const files = await run(atomizer(), Readable.from([file]));
        assert.deepEqual(files, [file]);
    });

    it('should emit nothing for an empty stream', async () => {
        const files = await run(atomizer(), Readable.from([]));
        assert.deepEqual(files, []);
    });

    it('should emit an error for streaming files', async () => {
        const file = new Vinyl({ path: path.join(__dirname, 'a.html'), contents: Readable.from(['x']) });
        await assert.rejects(run(atomizer(), Readable.from([file])), /Streams not supported/);
    });
});
