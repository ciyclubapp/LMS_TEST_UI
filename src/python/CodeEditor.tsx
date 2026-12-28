import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { autocompletion, closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { defaultKeymap, history, historyKeymap, indentWithTab, redo, undo } from '@codemirror/commands';
import { python } from '@codemirror/lang-python';
import { indentUnit, syntaxHighlighting } from '@codemirror/language';
import { EditorState, Prec, StateEffect, StateField } from '@codemirror/state';
import { Decoration, drawSelection, EditorView, GutterMarker, gutterLineClass, highlightActiveLine, keymap, lineNumbers } from '@codemirror/view';
import { RangeSet } from '@codemirror/state';
import { pythonColours } from './highlight';

export interface CodeEditorHandle {
  value: () => string;
  undo: () => void;
  redo: () => void;
  replace: (code: string) => void;
  /** Adds a line of code under the line the student is on. */
  addLine: (code: string) => void;
  markLine: (line: number) => void;
}

interface Props {
  ref: Ref<CodeEditorHandle>;
  initial: string;
  onChange: (code: string) => void;
  onRun: () => void;
}

/** Colours the line that has the error, until the student edits the code. */
const setBadLine = StateEffect.define<number>();
const badLine = StateField.define<number>({
  create: () => 0,
  update(line, tr) {
    for (const effect of tr.effects) if (effect.is(setBadLine)) return effect.value;
    return tr.docChanged ? 0 : line;
  },
});
class BadLineMarker extends GutterMarker {
  elementClass = 'cm-badLineNumber';
}
const badLineStart = (state: EditorState) => {
  const line = state.field(badLine);
  return line > 0 && line <= state.doc.lines ? state.doc.line(line).from : null;
};
const badLineLook = [
  badLine,
  EditorView.decorations.compute([badLine], (state) => {
    const from = badLineStart(state);
    return from === null ? Decoration.none : Decoration.set(Decoration.line({ class: 'cm-badLine' }).range(from));
  }),
  gutterLineClass.compute([badLine], (state) => {
    const from = badLineStart(state);
    return from === null ? RangeSet.empty : RangeSet.of(new BadLineMarker().range(from));
  }),
];

const look = EditorView.theme(
  {
    '&': { height: '100%', backgroundColor: '#10182b', color: '#e8eefc', fontSize: '17px' },
    '&.cm-focused': { outline: 'none', boxShadow: 'inset 0 0 0 3px var(--accent)' },
    '.cm-scroller': { fontFamily: "'Fira Code Variable', ui-monospace, monospace", lineHeight: '28px', fontVariantLigatures: 'none', fontWeight: '500' },
    '.cm-content': { padding: '14px 0', caretColor: '#ffd43b' },
    '.cm-line': { padding: '0 14px 0 10px' },
    '.cm-cursor': { borderLeft: '3px solid #ffd43b' },
    '.cm-gutters': { backgroundColor: '#10182b', color: '#7f8fb3', border: 'none', paddingLeft: '8px' },
    '.cm-activeLine': { backgroundColor: '#ffffff0a' },
    '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: '#4c8dff66' },
    '.cm-badLine': { backgroundColor: '#ff5c5c33' },
    '.cm-badLineNumber': { backgroundColor: '#e5484d', color: '#fff', borderRadius: '6px' },
    '.cm-tooltip': { backgroundColor: '#1a2440', border: '2px solid #3b4d80', borderRadius: '12px', overflow: 'hidden' },
    '.cm-tooltip-autocomplete ul li': { padding: '6px 12px' },
    '.cm-tooltip-autocomplete ul li[aria-selected]': { backgroundColor: '#2f6fed', color: '#fff' },
  },
  { dark: true },
);

/** A Python editor. Escape, then Tab, leaves it by keyboard. */
export function CodeEditor({ ref, initial, onChange, onRun }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView>(null);
  const latest = useRef({ onChange, onRun });
  useEffect(() => {
    latest.current = { onChange, onRun };
  });

  useEffect(() => {
    const editor = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: initial,
        extensions: [
          Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => (latest.current.onRun(), true) }])),
          lineNumbers(),
          history(),
          drawSelection(),
          highlightActiveLine(),
          indentUnit.of('    '),
          python(),
          syntaxHighlighting(pythonColours),
          closeBrackets(),
          autocompletion({ icons: false }),
          keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
          badLineLook,
          look,
          EditorView.contentAttributes.of({ 'aria-label': 'Python code editor', autocapitalize: 'off', spellcheck: 'false' }),
          EditorView.updateListener.of((u) => u.docChanged && latest.current.onChange(u.state.doc.toString())),
        ],
      }),
    });
    view.current = editor;
    return () => editor.destroy();
    // The editor keeps its own text. A new lesson mounts a new editor.
  }, []);

  useImperativeHandle(ref, () => {
    const editor = () => view.current!;
    return {
      value: () => editor().state.doc.toString(),
      undo: () => { undo(editor()); editor().focus(); },
      redo: () => { redo(editor()); editor().focus(); },
      replace: (code) => {
        editor().dispatch({ changes: { from: 0, to: editor().state.doc.length, insert: code }, selection: { anchor: 0 }, scrollIntoView: true });
      },
      addLine: (code) => {
        const { state } = editor();
        const line = state.doc.lineAt(state.selection.main.head);
        const indent = line.text.match(/^ */)![0] + (/:\s*$/.test(line.text) ? '    ' : '');
        const insert = line.text.trim() ? `\n${indent}${code}` : code;
        editor().dispatch({ changes: { from: line.to, insert }, selection: { anchor: line.to + insert.length }, scrollIntoView: true });
        editor().focus();
      },
      markLine: (line) => editor().dispatch({ effects: setBadLine.of(line) }),
    };
  }, []);

  return <div ref={host} className="absolute inset-0" />;
}
