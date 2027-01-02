import { EditorState } from '@codemirror/state';
import { EditorView, drawSelection, highlightSpecialChars, keymap, lineNumbers } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { HighlightStyle, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

// Uses the same custom properties as the site's code blocks, see app/assets/css/colors.css
const siteTheme = EditorView.theme(
    {
        '&': {
            backgroundColor: 'var(--pre-bg)',
            color: 'var(--pre-text)',
            height: '100%',
            fontSize: '14px',
        },
        '.cm-scroller': {
            fontFamily: 'var(--font-mono)',
            fontVariantLigatures: 'none',
            lineHeight: '1.5',
            overflow: 'auto',
        },
        '.cm-content': { caretColor: 'var(--color-accent)' },
        '.cm-cursor, .cm-dropCursor': { borderLeftColor: 'var(--color-accent)' },
        '&.cm-focused': { outline: 'none' },
        '.cm-selectionBackground, &.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground': {
            backgroundColor: 'rgba(103, 205, 236, 0.25)',
        },
        '.cm-gutters': {
            backgroundColor: 'var(--pre-bg)',
            color: 'var(--syntax-comment)',
            border: 'none',
        },
    },
    { dark: true }
);

const siteHighlight = HighlightStyle.define([
    { tag: [t.keyword, t.operator], color: 'var(--syntax-primary)' },
    { tag: [t.string, t.special(t.string)], color: 'var(--syntax-string)' },
    { tag: t.comment, color: 'var(--syntax-comment)' },
    { tag: [t.number, t.atom, t.bool, t.null], color: 'var(--syntax-number)' },
    { tag: [t.tagName, t.className, t.typeName], color: 'var(--syntax-tag)' },
    { tag: [t.attributeName, t.propertyName, t.variableName], color: 'var(--syntax-variable)' },
    { tag: t.meta, color: 'var(--syntax-secondary)' },
    { tag: t.invalid, color: 'var(--syntax-error)' },
]);

/**
 * Replace a textarea with a CodeMirror editor that starts with its contents.
 *
 * @param {HTMLTextAreaElement} textarea
 * @param {object} options
 * @param {import('@codemirror/state').Extension} options.language
 * @param {boolean} [options.lineNumbers]
 * @param {boolean} [options.readOnly]
 * @param {() => void} [options.onChange] called after the user or code changes the text
 * @returns {{ getValue(): string, setValue(value: string): void }}
 */
export function createEditor(textarea, options) {
    const extensions = [
        highlightSpecialChars(),
        history(),
        drawSelection(),
        keymap.of([...defaultKeymap, ...historyKeymap, indentWithTab]),
        indentUnit.of('    '),
        EditorState.tabSize.of(4),
        EditorView.lineWrapping,
        siteTheme,
        syntaxHighlighting(siteHighlight),
        options.language,
    ];
    if (options.lineNumbers) {
        extensions.push(lineNumbers());
    }
    if (options.readOnly) {
        extensions.push(EditorState.readOnly.of(true));
    }
    if (options.onChange) {
        const { onChange } = options;
        extensions.push(
            EditorView.updateListener.of((update) => {
                if (update.docChanged) {
                    onChange();
                }
            })
        );
    }

    const view = new EditorView({
        state: EditorState.create({ doc: textarea.value, extensions }),
    });
    textarea.parentNode.insertBefore(view.dom, textarea);
    // an inline style, since the site's css sets textareas to display:
    // inline-block, which overrides the hidden attribute
    textarea.style.display = 'none';

    return {
        getValue() {
            return view.state.doc.toString();
        },
        setValue(value) {
            view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } });
        },
    };
}
