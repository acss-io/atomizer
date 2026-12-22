const postcss = require('postcss');
const atomizerPlugin = require('postcss-atomizer');
const { join } = require('path');

describe('postcss', () => {
    it('should create post css', async () => {
        const input = '/* dummy test */@atomizer';
        const output = '';
        const atomizer = atomizerPlugin({
            config: join(__dirname, '..', 'atomizer.config.js'),
        });
        const result = await postcss([atomizer]).process(input, { from: undefined });

        expect(result.css).toMatchSnapshot(output);
        expect(result.warnings()).toHaveLength(0);
    });

    it('gives the generated nodes the source file', async () => {
        const from = join(__dirname, '..', 'main.css');
        const atomizer = atomizerPlugin({
            config: join(__dirname, '..', 'atomizer.config.js'),
        });
        const result = await postcss([atomizer]).process('@atomizer;', { from });

        expect(result.root.nodes.length).toBeGreaterThan(0);
        result.root.walk((node) => {
            expect(node.source.input.file).toBe(from);
        });
    });
});
