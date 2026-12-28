import { useEffect, useRef, useState } from 'react';
import { iconButton, primaryButton } from '../components/buttons';
import { Icon } from '../components/Icon';
import { Pane } from '../components/Pane';
import type { PythonRun } from '../data/types';
import { readDraft, saveDraft } from '../state/drafts';
import { CodeEditor, type CodeEditorHandle } from './CodeEditor';
import { explainError, runPython, type PythonEvent } from './runPython';
import { TurtleStage } from './turtleStage';

interface Props {
  code: string;
  /** Unfinished code is kept in this browser under this name. */
  draftKey: string;
  /** Shows the turtle's paper above the words. */
  stage: boolean;
  onRun?: (run: PythonRun) => void;
}

type Entry =
  | { type: 'text'; text: string }
  | { type: 'note'; text: string }
  | { type: 'answer'; prompt: string; text: string }
  | { type: 'error'; error: NonNullable<PythonRun['error']> };

interface Question {
  prompt: string;
  answer: (text: string) => void;
}

const WORD_CHIPS = ['print("")', 'name = ""', 'input("")', 'for i in range(4):', 'if x > 3:'];
const TURTLE_CHIPS = ['for i in range(4):', 't.forward(100)', 't.right(90)', 't.color("red")', 't.circle(50)', 'print("")'];

export function PythonWorkbench({ code, draftKey, stage, onRun }: Props) {
  const editor = useRef<CodeEditorHandle>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const turtle = useRef<TurtleStage>(null);
  const job = useRef<AbortController>(null);
  const output = useRef<HTMLDivElement>(null);
  const [initial] = useState(() => readDraft<string>(draftKey) ?? code);
  const [running, setRunning] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [question, setQuestion] = useState<Question | null>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const drawing = new TurtleStage(canvas.current);
    turtle.current = drawing;
    return () => drawing.destroy();
  }, []);
  useEffect(() => () => job.current?.abort(), []);
  useEffect(() => {
    output.current?.scrollTo(0, output.current.scrollHeight);
  }, [entries, question]);

  const say = (...added: Entry[]) => setEntries((all) => [...all, ...added]);

  /** Words and moves appear in the order the program made them. */
  const play = async (events: PythonEvent[], signal: AbortSignal) => {
    let moves: string[][] = [];
    let words: Entry[] = [];
    const draw = async () => {
      if (moves.length) await turtle.current?.play(moves, signal);
      moves = [];
    };
    const print = () => {
      if (words.length) say(...words);
      words = [];
    };
    for (const event of events) {
      if (signal.aborted) return;
      if (event.type === 'turtle') {
        print();
        moves.push(event.move);
      } else {
        await draw();
        words.push({ type: 'text', text: event.text });
      }
    }
    print();
    await draw();
  };

  const stop = () => {
    job.current?.abort();
    job.current = null;
    question?.answer('');
    setQuestion(null);
    setRunning(false);
    say({ type: 'note', text: 'Stopped.' });
  };

  const start = async () => {
    const controller = new AbortController();
    const { signal } = controller;
    job.current = controller;
    setRunning(true);
    setEntries([]);
    editor.current?.markLine(0);
    turtle.current?.clear();
    try {
      const run = await runPython(editor.current!.value(), {
        signal,
        play: (events) => play(events, signal),
        ask: (prompt) =>
          new Promise((resolve) => {
            setQuestion({
              prompt,
              answer: (text) => {
                setQuestion(null);
                if (!signal.aborted) say({ type: 'answer', prompt, text });
                resolve(text);
              },
            });
          }),
      });
      if (!run || signal.aborted) return;
      if (run.error) {
        editor.current?.markLine(run.error.line);
        say({ type: 'error', error: run.error });
      } else if (!run.output && !run.lines.length) {
        say({ type: 'note', text: 'Your code ran, but it did not draw or print anything yet.' });
      }
      onRun?.(run);
    } catch (e) {
      if (!signal.aborted) say({ type: 'note', text: e instanceof Error ? e.message : 'Python could not start.' });
    } finally {
      if (job.current === controller) {
        job.current = null;
        setRunning(false);
      }
    }
  };
  const toggle = () => (job.current ? stop() : start());

  return (
    <>
      <Pane
        title="Your code"
        tools={
          <>
            <button type="button" className={iconButton} aria-label="Undo" title="Undo" onClick={() => editor.current?.undo()}><Icon name="undo" /></button>
            <button type="button" className={iconButton} aria-label="Redo" title="Redo" onClick={() => editor.current?.redo()}><Icon name="redo" /></button>
            <button type="button" className={iconButton} aria-label="Start again" title="Start again" onClick={() => editor.current?.replace(code)}><Icon name="reset" /></button>
          </>
        }
      >
        <div className="relative min-h-72 flex-1 bg-editor">
          <CodeEditor ref={editor} initial={initial} onChange={(text) => saveDraft(draftKey, text)} onRun={toggle} />
        </div>
        <div role="group" aria-label="Quick code" className="flex gap-2 overflow-x-auto bg-[#1a2440] px-3 py-2.5 [scrollbar-width:thin]">
          {(stage ? TURTLE_CHIPS : WORD_CHIPS).map((chip) => (
            <button key={chip} type="button" onClick={() => editor.current?.addLine(chip)} className="h-11 flex-none cursor-pointer rounded-xl bg-[#2b3960] px-3.5 font-mono text-sm font-medium text-[#e8eefc] hover:bg-[#3b4d80]">
              {chip}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 px-4 pt-3 pb-4.5">
          <button type="button" onClick={toggle} className={`${primaryButton} min-w-32 ${running ? '!bg-[#ff6b57] !shadow-[0_5px_0_#a83425]' : ''}`}>
            <Icon name={running ? 'stop' : 'play'} /> {running ? 'Stop' : 'Run'}
          </button>
          <span className="text-sm text-mute max-md:hidden">or press Ctrl + Enter</span>
        </div>
      </Pane>

      <Pane title={stage ? 'Turtle stage' : 'Output'}>
        {stage && (
          <div className="relative mx-3 min-h-64 flex-[1.7] overflow-hidden rounded-[18px] border-3 border-line bg-white">
            <canvas ref={canvas} role="img" aria-label="Turtle drawing" className="absolute inset-0 size-full" />
          </div>
        )}
        <div ref={output} tabIndex={0} role="log" aria-label="Program output" className="min-h-30 flex-1 basis-0 overflow-auto px-5 pt-3 pb-4 font-mono text-base/relaxed font-medium [overflow-wrap:anywhere] focus-visible:-outline-offset-4">
          {!entries.length && !question && <p className="font-sans font-bold text-mute">{running ? 'Running…' : 'Words from print appear here.'}</p>}
          {entries.map((entry, i) => <OutputLine key={i} entry={entry} />)}
          {question && <AnswerBox {...question} />}
        </div>
      </Pane>
    </>
  );
}

function OutputLine({ entry }: { entry: Entry }) {
  if (entry.type === 'note') return <p className="font-sans font-bold text-mute">{entry.text}</p>;
  if (entry.type === 'text') return <p className="min-h-[1.6em] whitespace-pre-wrap">{entry.text}</p>;
  if (entry.type === 'answer') return <p className="whitespace-pre-wrap">{entry.prompt}<b className="text-strong">{entry.text}</b></p>;
  const { type, line, message } = entry.error;
  return (
    <div className="mt-1 grid gap-1 rounded-2xl bg-[light-dark(#ffe8e5,#4a1c1c)] px-4 py-3 font-sans font-bold">
      <strong className="font-display text-lg font-extrabold">{line ? `Look at line ${line}` : 'Something went wrong'}</strong>
      <span>{explainError(type)}</span>
      <small className="font-mono text-[13px] font-medium text-mute">{type}: {message}</small>
    </div>
  );
}

function AnswerBox({ prompt, answer }: Question) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => input.current?.focus({ preventScroll: true }), []);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        answer(input.current!.value);
      }}
      className="flex flex-wrap items-center gap-2"
    >
      <label htmlFor="program-answer" className="whitespace-pre-wrap">{prompt || 'Your answer'}</label>
      <input ref={input} id="program-answer" autoComplete="off" className="h-11 w-44 rounded-lg border-b-3 border-lab bg-card-2 px-2.5" />
      <button className="h-11 cursor-pointer rounded-xl bg-lab px-4 font-display font-extrabold text-on">Enter</button>
    </form>
  );
}
