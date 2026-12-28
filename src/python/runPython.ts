import skulptUrl from 'skulpt/dist/skulpt.min.js?url';
import skulptLibraryUrl from 'skulpt/dist/skulpt-stdlib.js?url';
import type { PythonRun } from '../data/types';
import turtleModule from './turtle.py?raw';

/** What a program did, in order: words it printed, or one turtle move. */
export type PythonEvent = { type: 'text'; text: string } | { type: 'turtle'; move: string[] };

interface Options {
  signal: AbortSignal;
  /** Shows everything that has happened so far. Called before a question and at the end. */
  play: (events: PythonEvent[]) => Promise<void>;
  /** Answers input(). */
  ask: (prompt: string) => Promise<string>;
}

const TIME_LIMIT = 5000;
const OUTPUT_LIMIT = 40000;

const scripts = new Map<string, Promise<void>>();
function loadScript(src: string) {
  let loading = scripts.get(src);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve();
      script.onerror = () => {
        scripts.delete(src);
        reject(new Error('Python did not load. Check the internet connection and try again.'));
      };
      document.head.append(script);
    });
    scripts.set(src, loading);
  }
  return loading;
}

export async function loadPython() {
  await loadScript(skulptUrl);
  await loadScript(skulptLibraryUrl);
}

/** Runs real Python in the browser with Skulpt. Returns null when the student pressed Stop. */
export async function runPython(source: string, { signal, play, ask }: Options): Promise<PythonRun | null> {
  await loadPython();
  if (signal.aborted) return null;
  // Skulpt has no types. It adds itself to the page as Sk.
  const Sk = (window as unknown as { Sk: any }).Sk;

  const run: PythonRun = { source, output: '', lines: [], error: null };
  const events: PythonEvent[] = [];
  const flush = () => play(events.splice(0));
  let buffer = '';
  let writes = 0;

  const readLine = (line: string) => {
    if (line[0] !== '\x01') {
      run.output += `${line}\n`;
      events.push({ type: 'text', text: line });
      return;
    }
    const move = line.slice(1).split('|');
    events.push({ type: 'turtle', move });
    if (move[0] === 'L') run.lines.push([+move[2], +move[3], +move[4], +move[5], move[6], +move[7]]);
  };

  Sk.configure({
    __future__: Sk.python3,
    execLimit: TIME_LIMIT,
    yieldLimit: 60,
    killableWhile: true,
    killableFor: true,
    inputfunTakesPrompt: true,
    read(file: string) {
      if (/(^|\/)turtle(\.py|\/__init__\.py|\/__init__\.js|\.js)$/.test(file)) {
        if (file === 'src/lib/turtle.py') return turtleModule;
        throw `File not found: '${file}'`;
      }
      const found = Sk.builtinFiles?.files[file];
      if (found === undefined) throw `File not found: '${file}'`;
      return found;
    },
    output(text: string) {
      if (signal.aborted) throw new Error('Stopped');
      if (++writes > OUTPUT_LIMIT) throw new Error('Too much output');
      buffer += text;
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
      lines.forEach(readLine);
    },
    async inputfun(prompt: string) {
      if (buffer) {
        readLine(buffer);
        buffer = '';
      }
      await flush();
      if (signal.aborted) return '';
      const answer = await ask(prompt || '');
      Sk.execStart = new Date(); // Thinking time does not count towards the time limit.
      return answer;
    },
  });

  try {
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, `${source}\n`, true));
  } catch (e: any) {
    const type: string = e?.tp$name ?? e?.constructor?.name ?? 'Error';
    const trace = e?.traceback?.find((t: any) => /stdin/.test(t.filename)) ?? e?.traceback?.[0];
    const message = String(e?.args?.v?.[0]?.v ?? e?.message ?? e);
    const line: number = trace?.lineno ?? e?.args?.v?.[1]?.v?.[1]?.v ?? 0;
    run.error = { type: friendlyType(type, message, source, line), message, line: Math.min(line, source.split('\n').length) };
  }
  if (signal.aborted) return null;
  if (buffer) readLine(buffer);
  await flush();
  return signal.aborted ? null : run;
}

/** Skulpt reports some errors under a broad name. This finds the one that helps a child most. */
function friendlyType(type: string, message: string, source: string, line: number) {
  if (/time/i.test(type + message) && /limit/i.test(type + message)) return 'TimeLimitError';
  const lines = source.split('\n');
  const missingIndent = /:\s*$/.test(lines[line - 2] ?? '') && /^\S/.test(lines[line - 1] ?? '');
  return type === 'SyntaxError' && missingIndent ? 'IndentationError' : type;
}

const HELP: Record<string, string> = {
  NameError: 'Python does not know this word. Check the spelling, or put quotes around text.',
  SyntaxError: 'Something is missing here. Look for a lost bracket, quote or colon.',
  IndentationError: 'The spaces at the start of the line are not right. Lines inside a loop need 4 spaces.',
  TypeError: 'These two things do not go together. You may be mixing words and numbers.',
  ValueError: 'That is not a number Python can use.',
  ZeroDivisionError: 'Python cannot divide by zero.',
  AttributeError: 'The turtle does not know that command. Check the spelling after the dot.',
  IndexError: 'That place in the list does not exist.',
  ImportError: 'Python cannot find that module here.',
  TimeLimitError: 'Your code was still running after 5 seconds, so I stopped it. Does the loop have an end?',
};

export const explainError = (type: string) => HELP[type] ?? 'Read the line again slowly. You are close.';
