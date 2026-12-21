import webpack from 'webpack';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { webpack as atomizer } from 'atomizer-plugins';

// Regression test for #609: binary assets must be emitted byte-for-byte when
// the Atomizer plugin is enabled, instead of being decoded as text.
describe('webpack binary assets', () => {
    let workDir: string;

    beforeEach(() => {
        workDir = mkdtempSync(join(tmpdir(), 'atomizer-binary-'));
    });

    afterEach(() => {
        rmSync(workDir, { recursive: true, force: true });
    });

    it('should not corrupt binary files', async () => {
        // Every byte value, so any text decoding/encoding would change the output.
        const image = Buffer.from(Array.from({ length: 1024 }, (_, i) => i % 256));
        writeFileSync(join(workDir, 'image.png'), image);
        writeFileSync(
            join(workDir, 'index.js'),
            `import src from './image.png';\ndocument.body.innerHTML = '<img class="D(b)" src="' + src + '">';\n`
        );

        const outDir = join(workDir, 'dist');
        const compiler = webpack({
            mode: 'production',
            context: workDir,
            entry: join(workDir, 'index.js'),
            output: { path: outDir, assetModuleFilename: '[name][ext]' },
            module: { rules: [{ test: /\.png$/, type: 'asset/resource' }] },
            plugins: [atomizer({ config: {}, outfile: join(outDir, 'atomizer.css') })],
        });

        await new Promise<void>((resolve, reject) => {
            compiler.run((err, stats) => {
                compiler.close(() => {
                    if (err) return reject(err);
                    if (stats?.hasErrors()) return reject(new Error(stats.toString('errors-only')));
                    resolve();
                });
            });
        });

        expect(readFileSync(join(outDir, 'image.png')).equals(image)).toBe(true);
    });
});
