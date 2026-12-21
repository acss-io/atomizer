const fs = require('fs');
const { expect } = require('chai');
const path = require('path');
const stealthyRequire = require('stealthy-require');

// Runs assertions inside a loader callback, so a failure is reported to mocha
// instead of surfacing as a timeout.
const verify = (done, assertions) => () => {
    try {
        assertions();
        done();
    } catch (err) {
        done(err);
    }
};

describe('atomic loader', () => {
    it('can generate correct css', (done) => {
        const atomicLoader = stealthyRequire(require.cache, () => require('../dist/atomicLoader'));
        this.getOptions = () => {};
        this.async = () =>
            verify(done, () => {
                const cssReg = new RegExp(/\.Bgc\\\(yellow\\\)/);
                const cssFile = fs.readFileSync('./build/css/atomic.css');
                expect(cssReg.test(cssFile)).to.equal(true);
            });
        atomicLoader.call(this, '<div class="Bgc(yellow)"></div>');
    });
    it('keeps already-generated css', (done) => {
        const atomicLoader = stealthyRequire(require.cache, () => require('../dist/atomicLoader'));
        let iteration = 0;
        this.getOptions = () => {};
        this.async = () => () => {
            if (iteration >= 1) {
                verify(done, () => {
                    const cssReg = new RegExp(/\.Bgc\\\(yellow\\\)/);
                    const cssFile = fs.readFileSync('./build/css/atomic.css');
                    expect(cssReg.test(cssFile)).to.equal(true);
                })();
            }
            iteration += 1;
        };
        atomicLoader.call(this, '<div class="Bgc(yellow)"></div>');
        atomicLoader.call(this, '');
    });
    it('rules path', (done) => {
        const atomicLoader = stealthyRequire(require.cache, () => require('../dist/atomicLoader'));
        this.async = () =>
            verify(done, () => {
                const cssReg = new RegExp(/\.Foo/);
                const cssFile = fs.readFileSync('./build/css/atomic.css', 'utf8');
                expect(cssReg.test(cssFile)).to.equal(true);
            });
        const query = {
            configPath: path.resolve(__dirname, 'fixtures', 'rules-path.config.js'),
        };
        this.query = query;
        this.getOptions = () => query;
        atomicLoader.call(this, '<div class="Foo"></div>');
    });
    it('rules object', (done) => {
        const atomicLoader = stealthyRequire(require.cache, () => require('../dist/atomicLoader'));
        this.async = () =>
            verify(done, () => {
                const cssReg = new RegExp(/\.Foo/);
                const cssFile = fs.readFileSync('./build/css/atomic.css', 'utf8');
                expect(cssReg.test(cssFile)).to.equal(true);
            });
        const query = {
            configPath: path.resolve(__dirname, 'fixtures', 'rules-object.config.js'),
        };
        this.query = query;
        this.getOptions = () => query;
        atomicLoader.call(this, '<div class="Foo"></div>');
    });
    it('config path', (done) => {
        const atomicLoader = stealthyRequire(require.cache, () => require('../dist/atomicLoader'));
        this.async = () =>
            verify(done, () => {
                const cssReg = new RegExp(/\.Bgc\\\(foo\\\)/);
                const cssFile = fs.readFileSync('./build/css/atomic.css', 'utf8');
                console.log(cssFile);
                expect(cssReg.test(cssFile)).to.equal(true);
            });
        const query = {
            configPath: path.resolve(__dirname, 'fixtures', 'simple.config.js'),
        };
        this.query = query;
        this.getOptions = () => query;
        atomicLoader.call(this, '<div class="Bgc(foo)"></div>');
    });

    it('multiple config paths', (done) => {
        const atomicLoader = stealthyRequire(require.cache, () => require('../dist/atomicLoader'));
        this.async = () =>
            verify(done, () => {
                const cssFile = fs.readFileSync('./build/css/atomic.css', 'utf8');
                expect(/\.Bgc\\\(foo\\\)/.test(cssFile)).to.equal(false);
                expect(/\.C\\\(bar\\\)/.test(cssFile)).to.equal(true);
            });
        const query = {
            configPath: [
                path.resolve(__dirname, 'fixtures', 'simple.config.js'),
                path.resolve(__dirname, 'fixtures', 'simple2.config.js'),
            ],
        };
        this.query = query;
        this.getOptions = () => query;
        atomicLoader.call(this, '<div class="Bgc(foo) C(bar)"></div>');
    });

    it('config', (done) => {
        const atomicLoader = stealthyRequire(require.cache, () => require('../dist/atomicLoader'));
        this.async = () =>
            verify(done, () => {
                const cssFile = fs.readFileSync('./build/css/atomic.css', 'utf8');
                expect(/\.Bgc\\\(foo\\\)/.test(cssFile)).to.equal(true);
            });
        const query = {
            config: {
                configs: {
                    classNames: [],
                    custom: {
                        foo: 'red',
                    },
                },
            },
        };
        this.query = query;
        this.getOptions = () => query;
        atomicLoader.call(this, '<div class="Bgc(foo)"></div>');
    });
});
