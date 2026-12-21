declare module 'atomizer' {
    /** Options that can be set in the config file too. A value given on the command line wins. */
    export interface ConfigFileOptions {
        /** Text, or a whole CSS comment, to put at the top of the generated CSS */
        banner?: string;
        /** Increases specificity of media queries a small amount */
        bumpMQ?: boolean;
        /** Increases specificity of media queries a small amount (same as `bumpMQ`, as the `--bump-mq` flag spells it) */
        bumpMq?: boolean;
        /** Adds the given namespace to all helper selectors */
        helpersNamespace?: string;
        /** Adds the given namespace to all generated Atomic CSS selectors */
        namespace?: string;
        /** Swaps `start` and `end` keyword replacements with `right` and `left` */
        rtl?: boolean;
        /** Paths to custom rules files */
        rules?: string | string[];
        /** Show additional log info (warnings) */
        verbose?: boolean;
    }

    export interface Options extends ConfigFileOptions {
        /** Source config file, defaults to "atomizer.config.js" */
        config?: string;
        /** Also write the final config, with every class name found, to this file (JSON, or a module for .js) */
        configOutfile?: string;
        /** Excluded file pattern */
        exclude?: string | string[];
        /** Destination of CSS output file */
        outfile?: string;
        /** Hide processing info */
        quiet?: boolean;
        /** Process all files recursively in the path */
        recursive?: boolean;
        /** Bail if missing declarations such as break points */
        strict?: boolean;
    }

    export interface AtomizerConfig extends ConfigFileOptions {
        /** Custom media queries */
        breakPoints?: Record<string, string>;
        /** List of allow listed Atomizer class names */
        classNames?: string[];
        /** List of glob patterns paths to find parseable content */
        content?: string[];
        /** Custom CSS variables */
        custom?: Record<string, string | Record<string, string>>;
    }

    export interface AtomizerOptions {
        /** Show additional log info (warnings) */
        verbose?: boolean;
    }

    export interface AtomizerRule {
        [key: string]: any;
    }

    export type CSSOptions = Partial<Pick<Options, 'bumpMQ' | 'helpersNamespace' | 'namespace' | 'rtl'>> & {
        /** Adds a comment to the top of the generated Atomizer style sheet */
        banner?: string;
    };

    export default class {
        public static escapeSelector: (str: string) => string;
        public static replaceConstants: (str: string, rtl: boolean) => string;

        constructor(options?: AtomizerOptions, rules?: AtomizerRule[]);

        public addRules(rules: AtomizerRule[]): void;
        public findClassNames(src: string): string[];
        public getConfig: (classNames: string[], config: AtomizerConfig) => AtomizerConfig;
        public getCss(config: AtomizerConfig, options?: CSSOptions): string;
        public getSyntax(isSimple?: boolean): RegExp;
        public parseConfig(config: AtomizerConfig, options?: CSSOptions): any;
        public sortCSS(classNames: string[]): string[];
    }
}
