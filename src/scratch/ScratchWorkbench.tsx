import * as Blockly from 'blockly';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { iconButton } from '../components/buttons';
import { Icon } from '../components/Icon';
import { Panda } from '../components/Panda';
import { Pane } from '../components/Pane';
import type { BlocksReport } from '../data/types';
import { readDraft, saveDraft } from '../state/drafts';
import { BLOCKS, blockTheme, STARTS, TOOLBOX } from './blocks';
import { BlockRunner, NEW_SPRITE, reportOn, SCARF_COLOURS } from './runBlocks';
import { StageScene } from './StageScene';

interface Props {
  start: keyof typeof STARTS;
  /** Unfinished blocks are kept in this browser under this name. */
  draftKey: string;
  /** "ended" is true when the student's program ran to its end. */
  onReport?: (report: BlocksReport, ended: boolean) => void;
}

const KEYS = [
  ['ArrowLeft', 'Left'],
  ['ArrowUp', 'Up'],
  ['ArrowDown', 'Down'],
  ['ArrowRight', 'Right'],
  [' ', 'Space'],
];

if (!Blockly.Blocks.m_move) Blockly.common.defineBlocksWithJsonArray(BLOCKS);

export function ScratchWorkbench({ start, draftKey, onReport }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const workspace = useRef<Blockly.WorkspaceSvg>(null);
  const runner = useRef<BlockRunner>(null);
  /** The flag was pressed since the last change to the blocks. */
  const ran = useRef(false);
  const report = useRef(onReport);
  const [sprite, setSprite] = useState(NEW_SPRITE);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    report.current = onReport;
  });
  const tell = (ended: boolean) => {
    if (workspace.current) report.current?.(reportOn(workspace.current, ran.current), ended);
  };

  const loadStart = (ws: Blockly.WorkspaceSvg) => {
    const x = innerWidth < 700 ? 20 : 40;
    Blockly.serialization.workspaces.load({ blocks: { blocks: [{ ...STARTS[start], x, y: 40 }] } }, ws);
  };

  useEffect(() => {
    const small = innerWidth < 700;
    const { theme } = document.documentElement.dataset;
    const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const ws = Blockly.inject(host.current!, {
      toolbox: TOOLBOX,
      theme: blockTheme(Blockly, dark),
      renderer: 'zelos',
      media: `${import.meta.env.BASE_URL}blockly-media/`,
      sounds: false,
      trashcan: true,
      move: { scrollbars: true, drag: true, wheel: true },
      zoom: { controls: true, wheel: false, startScale: small ? 0.62 : 0.8, minScale: 0.4, maxScale: 1.4 },
      grid: { spacing: 28, length: 3, colour: dark ? '#44352a' : '#e9d6c0', snap: false },
    });
    workspace.current = ws;
    runner.current = new BlockRunner(ws, setSprite);

    const draft = readDraft<object>(draftKey);
    try {
      if (draft) Blockly.serialization.workspaces.load(draft, ws);
      else loadStart(ws);
    } catch {
      loadStart(ws);
    }
    ws.clearUndo();

    // Loading sends its own change events a moment later. They are not the student's edits.
    let ready = false;
    const readyTimer = setTimeout(() => (ready = true), 100);
    ws.addChangeListener((event) => {
      if (event.isUiEvent || !ready) return;
      ran.current = false;
      saveDraft(draftKey, Blockly.serialization.workspaces.save(ws));
      tell(false);
    });
    const watch = new ResizeObserver(() => Blockly.svgResize(ws));
    watch.observe(host.current!);

    return () => {
      clearTimeout(readyTimer);
      watch.disconnect();
      runner.current?.destroy();
      ws.dispose();
      workspace.current = null;
    };
    // A new lesson mounts a new workbench.
  }, []);

  const go = async () => {
    if (!runner.current) return;
    ran.current = true;
    setRunning(true);
    // A program with "forever" never ends, so it is also checked while it runs.
    const early = setTimeout(() => tell(false), 900);
    const ended = await runner.current.pressFlag();
    if (!ended) return clearTimeout(early);
    setRunning(false);
    clearTimeout(early);
    tell(true);
  };
  const stop = () => {
    runner.current?.stop();
    setRunning(false);
  };
  const startAgain = () => {
    runner.current?.reset();
    setRunning(false);
    if (workspace.current) loadStart(workspace.current);
  };

  const left = 50 + sprite.x / 4.8;
  const top = 50 - sprite.y / 3.6;
  const readings = [
    ['x', Math.round(sprite.x)],
    ['y', Math.round(sprite.y)],
    ['turn', Math.round(((sprite.direction % 360) + 360) % 360)],
    ['size', `${Math.round(sprite.size)}%`],
  ];

  return (
    <>
      <Pane
        title="Your blocks"
        tools={
          <>
            <button type="button" className={iconButton} aria-label="Undo" title="Undo" onClick={() => workspace.current?.undo(false)}><Icon name="undo" /></button>
            <button type="button" className={iconButton} aria-label="Redo" title="Redo" onClick={() => workspace.current?.undo(true)}><Icon name="redo" /></button>
            <button type="button" className={iconButton} aria-label="Start again" title="Start again" onClick={startAgain}><Icon name="reset" /></button>
          </>
        }
      >
        <div className="relative mx-2.5 mb-2.5 min-h-[440px] flex-1 overflow-hidden rounded-[18px] border-3 border-line">
          <div ref={host} className="block-area absolute inset-0" />
        </div>
      </Pane>

      <Pane
        title="Stage"
        tools={
          <>
            <button
              type="button"
              onClick={go}
              className={`flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 font-display text-lg font-extrabold text-[#0f4a27] ${running ? 'bg-[#3ddc97]' : 'bg-[#d3f3dd] hover:bg-[#b7ebc7]'}`}
            >
              <Icon name="flag" /> <span className="pt-1">Go</span>
            </button>
            <button type="button" aria-label="Stop" title="Stop" onClick={stop} className={`${iconButton} !text-[light-dark(#d0342a,#ff8378)]`}><Icon name="stop" /></button>
          </>
        }
      >
        <div
          tabIndex={0}
          role="group"
          aria-label="Stage. Use the arrow keys here when your blocks need them."
          onKeyDown={(e) => {
            const onPanda = e.target !== e.currentTarget;
            if (!/^(Arrow| $)/.test(e.key) || (onPanda && e.key === ' ')) return;
            e.preventDefault();
            runner.current?.pressKey(e.key);
          }}
          className="relative mx-3 aspect-4/3 flex-none overflow-hidden rounded-[18px] border-3 border-line focus-visible:-outline-offset-4"
        >
          <StageScene scene={sprite.scene} />
          {sprite.score !== null && (
            <output className="absolute top-2.5 left-2.5 rounded-xl bg-white px-3 pt-1.5 pb-1 font-display font-extrabold text-night">Score {sprite.score}</output>
          )}
          <button
            type="button"
            aria-label="Panda on the stage"
            onClick={() => runner.current?.clickPanda()}
            className="panda-still absolute w-[22%] cursor-pointer transition-[left,top] duration-100 ease-linear"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              transform: `translate(-50%, -50%) rotate(${sprite.direction - 90}deg) scale(${sprite.size / 100})`,
              visibility: sprite.visible ? 'visible' : 'hidden',
              '--scarf': SCARF_COLOURS[sprite.scarf],
            } as CSSProperties}
          >
            <Panda face={sprite.face} />
          </button>
          {sprite.saying && (
            <p
              className="absolute max-w-[46%] -translate-x-1/2 -translate-y-full rounded-2xl border-3 border-night bg-white px-3 py-1.5 text-center font-display text-[15px]/tight font-extrabold text-night"
              style={{ left: `${Math.max(24, Math.min(76, left))}%`, top: `${Math.max(16, top - (105 * sprite.size) / 360)}%` }}
            >
              {sprite.saying}
            </p>
          )}
        </div>
        <div role="group" aria-label="Keys for the stage" className="flex flex-wrap justify-center gap-2 p-3">
          {KEYS.map(([key, label]) => (
            <button key={key} type="button" onClick={() => runner.current?.pressKey(key)} className="min-h-11 min-w-14.5 cursor-pointer rounded-[14px] bg-card-2 px-3 pt-0.5 font-display text-sm font-extrabold text-strong active:bg-accent active:text-night">
              {label}
            </button>
          ))}
        </div>
        <dl className="mx-3 mt-auto mb-3.5 grid grid-cols-4 gap-2">
          {readings.map(([name, value]) => (
            <div key={name} className="flex flex-col-reverse rounded-[14px] bg-card-2 px-1.5 pt-2 pb-1.5 text-center">
              <dt className="text-sm text-mute">{name}</dt>
              <dd className="font-display text-xl font-extrabold text-strong">{value}</dd>
            </div>
          ))}
        </dl>
      </Pane>
    </>
  );
}
