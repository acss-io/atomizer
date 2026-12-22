const { buildAtomicCss, getConfig, findFiles } = require('atomizer/src/build.js');
const { resolve } = require('path');

/**
 * @type {import('postcss').PluginCreator}
 */
module.exports = (options = {}) => {
    const finalOptions = {
        quiet: true,
        ...options,
    };
    return {
        postcssPlugin: 'postcss-atomizer',
        Root(root, { result, postcss }) {
            root.walkAtRules('atomizer', (atRule) => {
                const config = getConfig(finalOptions.config);
                const files = findFiles(config.content);

                // register dependency so atomizer is re-run when the file changes
                // @see https://postcss.org/docs/writing-a-postcss-plugin#step-change-nodes
                for (const file of files) {
                    result.messages.push({
                        file: resolve(file),
                        parent: result.opts.from,
                        plugin: 'atomizer',
                        type: 'dependency',
                    });
                }

                // parse with `from` so the new nodes point at the source file;
                // Vite warns about nodes without it
                const css = buildAtomicCss(files, config, finalOptions);
                atRule.replaceWith(postcss.parse(css, { from: result.opts.from }));
            });
        },
    };
};

module.exports.postcss = true;
