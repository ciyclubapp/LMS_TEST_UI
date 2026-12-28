import type { SceneName } from './blocks';

const SCENES: Record<SceneName, { sky: string; ground: string; dark?: boolean }> = {
  meadow: { sky: '#9fe0ff', ground: '#6cc24a' },
  night: { sky: '#1d2a5e', ground: '#31407f', dark: true },
  stage: { sky: '#ffb3c7', ground: '#c43d64' },
  space: { sky: '#120d2e', ground: '#3b2a78', dark: true },
  beach: { sky: '#8fe3f5', ground: '#ffdf94' },
};

export function StageScene({ scene }: { scene: SceneName }) {
  const { sky, ground, dark } = SCENES[scene];
  return (
    <svg viewBox="0 0 480 360" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
      <rect width="480" height="360" fill={sky} />
      {dark ? (
        <>
          {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 83) % 480} cy={(i * 47) % 210} r={1 + (i % 3)} fill="#fff" opacity=".8" />)}
          <circle cx="390" cy="70" r="30" fill="#ffe9a8" />
        </>
      ) : (
        <>
          <circle cx="400" cy="66" r="32" fill="#ffe14d" />
          <path d="M60 88q4-26 34-22 18-24 40-2 30-2 28 24z" fill="#fff" opacity=".85" />
        </>
      )}
      <path d="M0 262Q120 226 240 258T480 240V360H0z" fill={ground} />
      <path d="M0 306Q160 276 300 308T480 296V360H0z" opacity=".1" />
    </svg>
  );
}
