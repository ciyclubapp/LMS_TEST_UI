import { useEffect, useRef } from 'react';

const COLOURS = ['var(--lab)', 'var(--accent)', '#ff6b57', '#3ddc97', '#8c5cf5'];

export function Confetti() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 46; i++) {
      const piece = document.createElement('i');
      piece.className = 'fixed left-1/2 top-[38%] h-[18px] w-[13px] rounded-[3px]';
      piece.style.background = COLOURS[i % COLOURS.length];
      host.append(piece);
      const angle = Math.random() * Math.PI * 2;
      const reach = 120 + Math.random() * 260;
      const x = Math.cos(angle) * reach;
      const y = Math.sin(angle) * reach - 90;
      piece.animate(
        [
          { transform: 'none' },
          { transform: `translate(${x}px, ${y}px) rotate(${angle * 200}deg)`, offset: 0.45, easing: 'ease-in' },
          { transform: `translate(${x * 1.2}px, 520px) rotate(${angle * 500}deg)`, opacity: 0.3 },
        ],
        { duration: 1500 + Math.random() * 900, easing: 'ease-out', fill: 'forwards' },
      ).onfinish = () => piece.remove();
    }
    return () => host.replaceChildren();
  }, []);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none" />;
}
