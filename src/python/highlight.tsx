import { pythonLanguage } from '@codemirror/lang-python';
import { HighlightStyle } from '@codemirror/language';
import { highlightCode, tagHighlighter, tags as t } from '@lezer/highlight';
import type { ReactNode } from 'react';

const COLOURS = [
  { tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword, t.definitionKeyword, t.bool, t.null], color: '#ff8fc0' },
  { tag: [t.string, t.special(t.string)], color: '#a5e887' },
  { tag: t.number, color: '#ffc26b' },
  { tag: t.comment, color: '#9aaacb' },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.definition(t.function(t.variableName))], color: '#7fd0ff' },
];

export const pythonColours = HighlightStyle.define(COLOURS);
const staticColours = tagHighlighter(COLOURS.map(({ tag, color }) => ({ tag, class: color })));

/** Code to read, not to edit. */
export function PythonCode({ code }: { code: string }) {
  const parts: ReactNode[] = [];
  highlightCode(
    code,
    pythonLanguage.parser.parse(code),
    staticColours,
    (text, colour) => parts.push(<span key={parts.length} style={{ color: colour || undefined }}>{text}</span>),
    () => parts.push('\n'),
  );
  return (
    <pre tabIndex={0} className="overflow-x-auto rounded-[18px] bg-editor px-5 py-4.5 font-mono text-lg/relaxed font-medium text-[#e8eefc]">{parts}</pre>
  );
}
