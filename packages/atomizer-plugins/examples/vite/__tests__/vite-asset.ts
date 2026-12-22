import { build, createLogger, createServer } from 'vite';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { vite } from 'atomizer-plugins';
import atomizerConfig from '../../atomizer.config.mjs';
import { getDirname } from '../../../../../tests/utils.mjs';

const __dirname = getDirname(import.meta.url);
const root = join(__dirname, '..');

// the link the plugin adds (Vite leaves a space where it strips vite-ignore)
const linkTag = /<link rel="stylesheet" href="\/atomizer\.css"\s*>/;

function atomizerPlugin() {
    return vite({ config: atomizerConfig, asset: 'atomizer.css' });
}

describe('vite with the asset option', () => {
    let outDir: string;

    beforeEach(() => {
        outDir = mkdtempSync(join(tmpdir(), 'atomizer-vite-'));
    });

    afterEach(() => {
        rmSync(outDir, { recursive: true, force: true });
    });

    it('emits the css with the bundle and links it from index.html', async () => {
        const warnings: string[] = [];
        const logger = createLogger('silent');
        logger.warnOnce = (msg) => warnings.push(msg);
        logger.warn = (msg) => warnings.push(msg);

        await build({
            root,
            configFile: false,
            customLogger: logger,
            plugins: [atomizerPlugin()],
            build: { outDir, emptyOutDir: true },
        });

        const css = readFileSync(join(outDir, 'atomizer.css'), 'utf8');
        // classes from the bundled js and from index.html
        expect(css).toContain('.Fz\\(2rem\\)');
        expect(css).toContain('.Bgc\\(backgroundColor\\)');

        const html = readFileSync(join(outDir, 'index.html'), 'utf8');
        expect(html).toMatch(linkTag);
        expect(html).not.toContain('vite-ignore');

        // vite leaves the link alone instead of warning that the file is missing
        expect(warnings.filter((msg) => /(^|\s)\/atomizer\.css doesn't exist/.test(msg))).toEqual([]);
        // and nothing is written to `outfile`
        expect(existsSync(join(process.cwd(), 'atomizer.css'))).toBe(false);
    });

    it('serves the css in dev and tells the client when it changes', async () => {
        const server = await createServer({
            root,
            configFile: false,
            logLevel: 'silent',
            plugins: [atomizerPlugin()],
            server: { port: 0, ws: false },
        });
        const sent = [];
        server.ws.send = ((payload) => sent.push(payload)) as typeof server.ws.send;

        try {
            const html = await server.transformIndexHtml('/index.html', readFileSync(join(root, 'index.html'), 'utf8'));
            expect(html).toMatch(linkTag);

            // transforming the entry finds its classes, and the client is told to reload the css
            await server.transformRequest('/index.js');
            await new Promise((resolve) => setTimeout(resolve, 200));
            expect(sent).toContainEqual(
                expect.objectContaining({
                    type: 'update',
                    updates: [expect.objectContaining({ type: 'css-update', path: '/atomizer.css' })],
                })
            );

            // the middleware serves the css for the classes found so far
            await server.listen();
            const { port } = server.httpServer.address() as { port: number };
            const response = await fetch(`http://localhost:${port}/atomizer.css`);
            expect(response.headers.get('content-type')).toBe('text/css');
            expect(await response.text()).toContain('.Fz\\(2rem\\)');
        } finally {
            await server.close();
        }
    });
});
