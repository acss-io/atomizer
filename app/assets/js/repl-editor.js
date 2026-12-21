import { EditorState } from '@codemirror/state';
import { EditorView, drawSelection, highlightSpecialChars, keymap, lineNumbers } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { HighlightStyle, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

/*
  Material Darker theme, ported from the CodeMirror 5 theme the REPL used.
  Name:       material
  Author:     Mattia Astorino (http://github.com/equinusocio)
  Website:    https://material-theme.site/
*/
const materialDarker = EditorView.theme(
    {
        '&': {
            backgroundColor: '#212121',
            color: '#eeffff',
            height: '100%',
            fontSize: '14px',
        },
        '.cm-scroller': {
            fontFamily: "'mono', Consolas, monospace",
            lineHeight: '1.5',
            overflow: 'auto',
        },
        '.cm-content': { caretColor: '#ffcc00' },
        '.cm-cursor, .cm-dropCursor': { borderLeftColor: '#ffcc00' },
        '&.cm-focused': { outline: 'none' },
        '.cm-selectionBackground, &.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground': {
            backgroundColor: 'rgba(128, 203, 196, 0.2)',
        },
        '.cm-gutters': {
            backgroundColor: '#212121',
            color: '#545454',
            border: 'none',
        },
    },
    { dark: true }
);

const materialDarkerHighlight = HighlightStyle.define([
    { tag: t.keyword, color: '#c792ea' },
    { tag: t.operator, color: '#89ddff' },
    { tag: [t.string, t.special(t.string)], color: '#c3e88d' },
    { tag: t.comment, color: '#545454' },
    { tag: t.number, color: '#ff5370' },
    { tag: [t.atom, t.bool, t.null], color: '#f78c6c' },
    { tag: t.tagName, color: '#ff5370' },
    { tag: [t.attributeName, t.propertyName], color: '#c792ea' },
    { tag: [t.className, t.typeName], color: '#decb6b' },
    { tag: t.variableName, color: '#f07178' },
    { tag: t.definition(t.variableName), color: '#82aaff' },
    { tag: [t.meta, t.standard(t.variableName)], color: '#ffcb6b' },
    { tag: t.invalid, color: '#ffffff', backgroundColor: '#ff5370' },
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
        materialDarker,
        syntaxHighlighting(materialDarkerHighlight),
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
