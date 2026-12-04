// Punto de entrada del paquete de terceros (se compila con esbuild en app/vendor/terceros.js)
export { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection, placeholder } from '@codemirror/view';
export { EditorState, Compartment } from '@codemirror/state';
export { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
export { closeBrackets, closeBracketsKeymap, autocompletion, completionKeymap } from '@codemirror/autocomplete';
export { syntaxHighlighting, HighlightStyle, bracketMatching, indentOnInput, indentUnit } from '@codemirror/language';
export { tags } from '@lezer/highlight';
export { javascript } from '@codemirror/lang-javascript';
export { python } from '@codemirror/lang-python';
export { sql, SQLite } from '@codemirror/lang-sql';
export { html } from '@codemirror/lang-html';
export { css } from '@codemirror/lang-css';
export { Chess } from 'chess.js';
