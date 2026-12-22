'use strict';

const path = require('path');
const { formatBanner, getConfig, resolveOptions } = require('../src/build');

describe('build', () => {
    describe('formatBanner()', () => {
        it('wraps plain text in a comment', () => {
            expect(formatBanner('  hello ')).toBe('/* hello */\n');
        });
        it('keeps a whole comment as it is', () => {
            expect(formatBanner('/*! license */')).toBe('/*! license */\n');
        });
        it('cannot end the comment early', () => {
            expect(formatBanner('a */ b')).toBe('/* a * / b */\n');
        });
        it('returns nothing for an empty banner', () => {
            expect(formatBanner('')).toBe('');
        });
    });

    describe('getConfig()', () => {
        const configDir = path.resolve(__dirname, 'fixtures', 'config');

        it('loads a CommonJS config', () => {
            expect(getConfig(path.join(configDir, 'atomizer.config.js')).custom).toEqual({ uh: '79px' });
        });
        it('uses the default export of a transpiled ES module', () => {
            expect(getConfig(path.join(configDir, 'transpiled.config.js'))).toEqual({
                custom: { uh: '79px' },
                classNames: ['H(uh)'],
            });
        });
    });

    describe('resolveOptions()', () => {
        it('fills options from the config file', () => {
            const config = { namespace: '#a', rtl: true, rules: 'rules.js', bumpMQ: true, classNames: ['D(b)'] };
            expect(resolveOptions(config, {})).toEqual({
                namespace: '#a',
                rtl: true,
                rules: ['rules.js'],
                bumpMq: true,
            });
        });
        it('lets given options win', () => {
            const config = { namespace: '#a', rules: ['a.js'], verbose: true };
            expect(resolveOptions(config, { namespace: '#b', rules: ['b.js'], verbose: false })).toEqual({
                namespace: '#b',
                rules: ['b.js'],
                verbose: false,
            });
        });
        it('treats an empty list from the command line as not given', () => {
            expect(resolveOptions({ rules: ['a.js'] }, { rules: [] }).rules).toEqual(['a.js']);
        });
        it('does not read exclude from the config, where it lists class names', () => {
            expect(resolveOptions({ exclude: ['D(b)'] }, {}).exclude).toBeUndefined();
        });
        it('does not change the options it was given', () => {
            const options = {};
            resolveOptions({ namespace: '#a' }, options);
            expect(options).toEqual({});
        });
    });
});
