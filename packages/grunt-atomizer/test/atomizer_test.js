const assert = require('assert');
const fs = require('fs');
const path = require('path');

const read = (...file) => fs.readFileSync(path.join(__dirname, '..', ...file), 'utf8');

// compares the files that `grunt atomizer` wrote to `tmp` with the ones in `test/expected`
describe('grunt-atomizer', () => {
    [
        ['noConfigWithParsing.css', 'should generate the expected css by passing only the source'],
        ['configFileOnly.css', 'should generate the expected css by passing a configFile only'],
        ['configGruntOnly.css', 'should generate the expected css by passing a config directly to grunt only'],
        ['configBoth.css', 'should generate the expected css by passing a configFile and a config directly to grunt'],
        [
            'configBothWithParsing.css',
            'should generate the expected css by passing a configFile and a config directly to grunt + parsing',
        ],
        [
            'configOutput.json',
            'should generate the expected config JSON output by passing a configFile and a config directly to grunt + parsing',
        ],
        ['customRuleset.css', 'should generate the expected css when using a custom ruleset'],
    ].forEach(([file, title]) => {
        it(title, () => {
            assert.strictEqual(read('tmp', file), read('test', 'expected', file));
        });
    });
});
