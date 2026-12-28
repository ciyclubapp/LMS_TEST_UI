import type { ReactNode } from 'react';
import type { LabId } from '../data/types';

/** One picture for each lab. The moving parts are animated in styles/scenes.css. */
const SCENES: Record<LabId, ReactNode> = {
  python: (
    <>
      <rect width="320" height="190" fill="#1f6feb"/>
      <circle cx="262" cy="40" r="90" fill="#3b86ff"/>
      <g>
      <rect x="28" y="26" width="150" height="112" rx="12" fill="#0d347f"/>
      <path d="M28 48h150v-10a12 12 0 0 0-12-12H40a12 12 0 0 0-12 12z" fill="#0a2760"/>
      <circle cx="42" cy="37" r="4" fill="#ff6b57"/>
      <circle cx="55" cy="37" r="4" fill="#ffd43b"/>
      <circle cx="68" cy="37" r="4" fill="#3ddc97"/>
      <g className="lines" strokeWidth="7" strokeLinecap="round">
      <path d="M44 66h34" stroke="#ff8fb8"/>
      <path d="M88 66h52" stroke="#9cc4ff"/>
      <path d="M58 84h48" stroke="#ffd43b"/>
      <path d="M58 102h70" stroke="#7ff0c0"/>
      <path d="M44 120h26" stroke="#9cc4ff"/>
      </g>
      <rect className="cursor" x="80" y="113" width="8" height="14" fill="#fff"/>
      </g>
    <g className="snake">
      <path d="M150 178Q150 128 196 134T244 104T214 66" fill="none" stroke="#c99a00" strokeWidth="30" strokeLinecap="round"/>
      <path d="M147 176Q147 124 194 130T240 102T212 64" fill="none" stroke="#ffd43b" strokeWidth="25" strokeLinecap="round"/>
      <path d="M168 134l12 10M196 122l10 14M226 112l14 8M232 88l14-5" stroke="#e8b400" strokeWidth="6" strokeLinecap="round"/>
      <g className="shead">
      <path className="tongue" d="M180 58l-16 2-7-5m7 5l-6 6" stroke="#ff4d6d" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <ellipse cx="206" cy="56" rx="30" ry="23" fill="#ffd43b"/>
      <circle cx="198" cy="48" r="8" fill="#fff"/>
      <circle cx="219" cy="47" r="8" fill="#fff"/>
      <circle cx="196" cy="49" r="4" fill="#1d2333"/>
      <circle cx="217" cy="48" r="4" fill="#1d2333"/>
      <path d="M190 64q14 9 28 0" stroke="#8a6500" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      </g>
      </g>
    </>
  ),
  scratch: (
    <>
      <rect width="320" height="190" fill="#ff9a2e"/>
      <path d="M0 130Q80 90 160 126T320 108V190H0z" fill="#ffb45f"/>
    <g className="b3">
      <path d="M66 116h16l6 7h14l6-7h128q6 0 6 6v22q0 6-6 6h-128l-6 7h-14l-6-7h-16q-6 0-6-6v-22q0-6 6-6z" fill="#3b7bf6" stroke="#1d53bd" strokeWidth="2"/>
      <text x="86" y="140">move 10 steps</text>
      </g>
      <g className="b2">
      <path d="M66 80h16l6 7h14l6-7h88q6 0 6 6v22q0 6-6 6h-88l-6 7h-14l-6-7h-16q-6 0-6-6v-22q0-6 6-6z" fill="#8c5cf5" stroke="#6336c7" strokeWidth="2"/>
      <text x="86" y="104">say hello</text>
      </g>
    <g className="b1">
      <path d="M60 50q26-22 62 0h90q6 0 6 6v18q0 6-6 6H108l-6 7H88l-6-7H66q-6 0-6-6z" fill="#ffd23f" stroke="#c99200" strokeWidth="2"/>
      <text x="76" y="70" fill="#4b3500">when</text>
      <path d="M124 56v20M124 57q9-5 16 0t13 0v11q-7 4-14 0t-15 0z" fill="#22a35a" stroke="#0f6b37" strokeWidth="2.5"/>
      </g>
    <g className="hand">
      <path d="M240 142l0-34q0-7 7-7t7 7v22l24 5q8 2 7 10l-4 26h-28l-17-20q-4-6 1-9z" fill="#fff" stroke="#7a3300" strokeWidth="3" strokeLinejoin="round"/>
      </g>
    </>
  ),
  web: (
    <>
      <rect width="320" height="190" fill="#d92b72"/>
      <circle cx="40" cy="170" r="80" fill="#ea4d8c"/>
      <rect x="60" y="28" width="200" height="138" rx="12" fill="#fff"/>
      <path d="M60 52h200V40a12 12 0 0 0-12-12H72a12 12 0 0 0-12 12z" fill="#76103f"/>
      <rect x="104" y="35" width="128" height="10" rx="5" fill="#a63a6b"/>
      <circle cx="74" cy="40" r="4" fill="#ffc24b"/>
      <circle cx="88" cy="40" r="4" fill="#fff"/>
      <g className="w1">
      <rect x="72" y="62" width="176" height="40" rx="6" fill="#ffc24b"/>
      <path d="M72 102l40-26 26 16 30-22 80 32z" fill="#f39b2d"/>
      </g>
      <g className="w2">
      <rect x="72" y="110" width="52" height="44" rx="6" fill="#ffd9e7"/>
      </g>
      <g className="w3">
      <rect x="134" y="110" width="52" height="44" rx="6" fill="#bfe9ff"/>
      </g>
      <g className="w4">
      <rect x="196" y="110" width="52" height="44" rx="6" fill="#c8f3d8"/>
      </g>
      <path className="ptr" d="M226 128l26 24-11 1 6 12-7 3-6-12-8 7z" fill="#1d2333" stroke="#fff" strokeWidth="3" strokeLinejoin="round"/>
    </>
  ),
  robot: (
    <>
      <rect width="320" height="190" fill="#0b8078"/>
      <path d="M0 150h320v40H0z" fill="#066059"/>
      <g className="bot">
      <path d="M160 40v-16" stroke="#054642" strokeWidth="6"/>
      <circle className="lamp" cx="160" cy="20" r="8" fill="#ffb02e"/>
      <rect x="108" y="38" width="104" height="70" rx="22" fill="#e9fbf9"/>
      <path d="M190 38h0a22 22 0 0 1 22 22v26a22 22 0 0 1-22 22h-8q18-32 8-70z" fill="#b9e4df"/>
      <rect x="120" y="52" width="80" height="38" rx="16" fill="#054642"/>
      <g className="look">
      <circle cx="142" cy="71" r="9" fill="#5ff0e0"/>
      <circle cx="178" cy="71" r="9" fill="#5ff0e0"/>
      </g>
      <rect x="122" y="114" width="76" height="50" rx="12" fill="#ffb02e"/>
      <circle cx="146" cy="136" r="7" fill="#fff"/>
      <rect x="160" y="130" width="26" height="12" rx="4" fill="#054642"/>
      </g>
      <g className="arm">
      <path d="M202 128l38-22" stroke="#b9e4df" strokeWidth="13" strokeLinecap="round"/>
      <path d="M240 106l4-28M232 80l12-4 12 4" stroke="#e9fbf9" strokeWidth="10" strokeLinecap="round" fill="none"/>
      </g>
      <path d="M118 128l-36 24" stroke="#b9e4df" strokeWidth="13" strokeLinecap="round"/>
      <circle cx="80" cy="154" r="9" fill="#e9fbf9"/>
    </>
  ),
  game: (
    <>
      <rect width="320" height="190" fill="#d9342a"/>
      <g fill="#f0554b">
      <rect x="24" y="24" width="16" height="16"/>
      <rect x="40" y="40" width="16" height="16"/>
      <rect x="270" y="30" width="16" height="16"/>
      <rect x="286" y="46" width="16" height="16"/>
      </g>
      <g className="hero">
      <path d="M146 26h28v8h8v24h-8v14h-10v-8h-8v8h-10V58h-8V34h8z" fill="#ffe14d"/>
      <rect x="150" y="38" width="6" height="9" fill="#1d2333"/>
      <rect x="165" y="38" width="6" height="9" fill="#1d2333"/>
      </g>
      <path d="M104 88h112q36 0 44 40l5 28q3 20-13 20-10 0-19-13l-13-19H100l-13 19q-9 13-19 13-16 0-13-20l5-28q8-40 44-40z" fill="#fff"/>
      <path d="M216 88q36 0 44 40l5 28q3 20-13 20-6 0-12-6 10-46-24-82z" fill="#f3c9c5"/>
      <path d="M106 104h14v12h12v14h-12v12h-14v-12H94v-14h12z" fill="#74120d"/>
      <circle className="k1" cx="206" cy="112" r="9" fill="#ffe14d"/>
      <circle className="k2" cx="226" cy="126" r="9" fill="#22b8c7"/>
      <circle cx="160" cy="112" r="6" fill="#74120d"/>
    </>
  ),
  ai: (
    <>
      <rect width="320" height="190" fill="#7446e8"/>
      <circle cx="160" cy="95" r="86" fill="#8659f5"/>
      <g className="net" stroke="#5ff0c8" strokeWidth="3.5" fill="none" strokeDasharray="7 7">
      <path d="M64 52L160 38M64 52L160 95M64 95L160 38M64 95L160 95M64 95L160 152M64 138L160 95M64 138L160 152M160 38L256 74M160 95L256 74M160 95L256 118M160 152L256 118"/>
      </g>
      <g fill="#fff" stroke="#371a86" strokeWidth="5">
      <circle cx="64" cy="52" r="13"/>
      <circle cx="64" cy="95" r="13"/>
      <circle cx="64" cy="138" r="13"/>
      <circle className="n1" cx="160" cy="38" r="15"/>
      <circle className="n3" cx="160" cy="152" r="15"/>
      </g>
      <g className="n2">
      <circle cx="160" cy="95" r="29" fill="#371a86"/>
      <circle cx="150" cy="91" r="6" fill="#5ff0c8"/>
      <circle cx="170" cy="91" r="6" fill="#5ff0c8"/>
      <path d="M149 105q11 8 22 0" stroke="#5ff0c8" strokeWidth="4" fill="none" strokeLinecap="round"/>
      </g>
      <circle cx="256" cy="74" r="15" fill="#ffd43b" stroke="#371a86" strokeWidth="5"/>
      <circle cx="256" cy="118" r="15" fill="#ff7d8f" stroke="#371a86" strokeWidth="5"/>
    </>
  ),
  circuit: (
    <>
      <rect width="320" height="190" fill="#317d18"/>
      <g stroke="#3f9423" strokeWidth="5" fill="none">
      <path d="M0 40h50l20 20v130M320 30h-40l-24 24"/>
      </g>
      <path className="wire" d="M92 146H52V70q0-14 14-14h60M194 146h72V92q0-14-14-14h-46" fill="none" stroke="#ffe04a" strokeWidth="7" strokeDasharray="12 8"/>
      <rect x="92" y="124" width="102" height="44" rx="8" fill="#1b480c"/>
      <path d="M92 132a8 8 0 0 1 8-8h32v44h-32a8 8 0 0 1-8-8z" fill="#ff8a3c"/>
      <rect x="194" y="137" width="9" height="18" rx="3" fill="#d6deec"/>
      <path d="M106 146h14M113 139v14M164 146h16" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
      <circle className="glow" cx="166" cy="50" r="44" fill="#ffe04a" opacity=".35"/>
      <path d="M166 14a32 32 0 0 1 18 58v12h-36V72a32 32 0 0 1 18-58z" fill="#fff6bf"/>
      <path d="M156 58l6-16 8 12 6-14" stroke="#e29400" strokeWidth="4" fill="none" strokeLinejoin="round"/>
      <rect x="148" y="84" width="36" height="18" rx="4" fill="#d6deec"/>
      <path d="M148 93h36" stroke="#93a0b8" strokeWidth="3"/>
    </>
  ),
  maker: (
    <>
      <rect width="320" height="190" fill="#f7c325"/>
      <circle cx="160" cy="100" r="92" fill="#ffd650"/>
      <path d="M80 24h160v140H80z" fill="none" stroke="#5a4000" strokeWidth="10" strokeLinejoin="round"/>
      <rect x="66" y="158" width="188" height="16" rx="5" fill="#5a4000"/>
      <path d="M86 50h148" stroke="#8a6a1a" strokeWidth="6"/>
      <g className="noz">
      <rect x="142" y="38" width="36" height="26" rx="5" fill="#e2466f"/>
      <path d="M151 64h18l-6 12h-6z" fill="#2e2100"/>
      </g>
      <g className="cube">
      <path d="M160 92l40 18v34l-40 14-40-14v-34z" fill="#e2466f"/>
      <path d="M160 92l40 18-40 16-40-16z" fill="#ff86a5"/>
      <path d="M160 126l40-16v34l-40 14z" fill="#b52a50"/>
      <path d="M120 122l40 16 40-16M120 133l40 16 40-16" stroke="#fff" strokeOpacity=".45" strokeWidth="2" fill="none"/>
      </g>
    </>
  ),
};

export function LabScene({ lab, className = '' }: { lab: LabId; className?: string }) {
  return (
    <svg className={`scene block w-full ${className}`} viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {SCENES[lab]}
    </svg>
  );
}
