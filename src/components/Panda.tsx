import type { ReactNode } from 'react';

export type PandaFace = 'happy' | 'calm' | 'push';
export type PandaPose = 'stand' | 'cheer' | 'fist' | 'climb';

const FUR = '#1d2333';

const EYES: Record<PandaFace, ReactNode> = {
  happy: <path d="M64 86q8-10 16 0M120 86q8-10 16 0" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />,
  calm: (
    <g className="panda-blink">
      <circle cx="73" cy="84" r="9" fill="#fff" />
      <circle cx="127" cy="84" r="9" fill="#fff" />
      <circle cx="75" cy="85" r="5" fill={FUR} />
      <circle cx="125" cy="85" r="5" fill={FUR} />
      <circle cx="77" cy="82" r="2" fill="#fff" />
      <circle cx="127" cy="82" r="2" fill="#fff" />
    </g>
  ),
  push: (
    <>
      <g className="panda-blink">
        <circle cx="73" cy="86" r="10" fill="#fff" />
        <circle cx="127" cy="86" r="10" fill="#fff" />
        <circle cx="75" cy="83" r="5.5" fill={FUR} />
        <circle cx="125" cy="83" r="5.5" fill={FUR} />
        <circle cx="77" cy="80" r="2.2" fill="#fff" />
        <circle cx="127" cy="80" r="2.2" fill="#fff" />
      </g>
      <path d="M60 60l18-6M140 60l-18-6" stroke={FUR} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
};

const MOUTHS: Record<PandaFace, ReactNode> = {
  happy: (
    <>
      <path d="M84 109q16 6 32 0q-3 20-16 20t-16-20z" fill="#7c1f36" />
      <path d="M91 122q9-7 18 0q-3 7-9 7t-9-7z" fill="#ff7d8f" />
    </>
  ),
  calm: <path d="M86 110q7 9 14 0q7 9 14 0" fill="none" stroke={FUR} strokeWidth="4" strokeLinecap="round" />,
  push: <path d="M88 113q12 10 24 0" fill="none" stroke={FUR} strokeWidth="4.5" strokeLinecap="round" />,
};

const Limb = ({ d }: { d: string }) => <path d={d} fill="none" stroke={FUR} strokeWidth="27" strokeLinecap="round" />;

const ARMS: Record<PandaPose, ReactNode> = {
  stand: (
    <>
      <Limb d="M56 152Q34 168 38 188" />
      <g className="panda-wave">
        <Limb d="M146 150Q176 138 174 108" />
        <circle cx="174" cy="106" r="6" fill="#4a5168" />
      </g>
    </>
  ),
  cheer: (
    <>
      <g className="panda-cheer-left"><Limb d="M56 150Q26 138 26 106" /></g>
      <g className="panda-cheer-right"><Limb d="M144 150Q174 138 174 106" /></g>
    </>
  ),
  fist: (
    <>
      <Limb d="M56 152Q34 168 38 188" />
      <g className="panda-fist"><Limb d="M146 154Q172 156 166 122" /></g>
    </>
  ),
  climb: (
    <>
      <Limb d="M58 152Q30 146 12 128" />
      <Limb d="M60 172Q34 178 12 172" />
    </>
  ),
};

/** Pixel the panda. The scarf takes the lab's accent colour, or --scarf when it is set. */
export function Panda({ face = 'happy', pose = 'stand', className = '' }: { face?: PandaFace; pose?: PandaPose; className?: string }) {
  const scarf = 'var(--scarf, var(--accent))';
  return (
    <svg className={`block overflow-visible ${className}`} viewBox="0 0 200 240" aria-hidden="true">
      {pose !== 'climb' && <ellipse cx="100" cy="233" rx="66" ry="6" opacity=".16" />}
      <ellipse cx="100" cy="172" rx="55" ry="54" fill="#fff" />
      <path d="M126 125a55 54 0 0 1-26 101a62 70 0 0 0 26-101z" fill="#d6deec" />
      {pose === 'climb' ? (
        <>
          <Limb d="M74 206Q42 214 14 210" />
          <ellipse cx="126" cy="214" rx="24" ry="18" fill={FUR} />
          <ellipse cx="128" cy="217" rx="10" ry="8" fill="#5a6280" />
        </>
      ) : (
        <>
          <ellipse cx="68" cy="216" rx="25" ry="19" fill={FUR} />
          <ellipse cx="132" cy="216" rx="25" ry="19" fill={FUR} />
          <ellipse cx="66" cy="219" rx="11" ry="9" fill="#5a6280" />
          <ellipse cx="134" cy="219" rx="11" ry="9" fill="#5a6280" />
        </>
      )}
      {ARMS[pose]}
      <path d="M55 137q45 24 90 0l3 15q-48 26-96 0z" fill={scarf} />
      <path d="M118 152l14 34 14-8-12-32z" fill={scarf} />
      <path d="M118 152l14-5 3 7-14 7z" opacity=".16" />
      <g className="panda-head">
        <circle cx="47" cy="38" r="22" fill={FUR} />
        <circle cx="153" cy="38" r="22" fill={FUR} />
        <circle cx="48" cy="40" r="10" fill="#4a5168" />
        <circle cx="152" cy="40" r="10" fill="#4a5168" />
        <ellipse cx="100" cy="84" rx="68" ry="58" fill="#fff" />
        <path d="M136 35a68 58 0 0 1-30 107a82 76 0 0 0 30-107z" fill="#e1e8f3" />
        <ellipse cx="71" cy="86" rx="18" ry="23" transform="rotate(24 71 86)" fill={FUR} />
        <ellipse cx="129" cy="86" rx="18" ry="23" transform="rotate(-24 129 86)" fill={FUR} />
        {EYES[face]}
        <ellipse cx="50" cy="108" rx="10" ry="6" fill="#ffb3bf" />
        <ellipse cx="150" cy="108" rx="10" ry="6" fill="#ffb3bf" />
        <path d="M91 98q9-6 18 0q-2 9-9 10q-7-1-9-10z" fill={FUR} />
        {MOUTHS[face]}
      </g>
    </svg>
  );
}
