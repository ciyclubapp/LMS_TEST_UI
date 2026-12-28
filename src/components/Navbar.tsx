import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { LABS } from '../data/labs';
import type { LabId } from '../data/types';
import { paths } from '../paths';
import { usePortal } from '../state/progress';
import { primaryButton } from './buttons';
import { Panda } from './Panda';

/** The same bar on every screen: the logo, the student's labs and their account. */
export function Navbar({ current }: { current?: LabId }) {
  const { student, onSignOut } = usePortal();
  const [open, setOpen] = useState(false);
  const account = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !account.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const links = [
    { to: paths.labs, label: 'All labs', here: !current, colour: 'var(--color-brand)' },
    ...LABS.filter((lab) => lab.open).map((lab) => ({ to: paths.lab(lab.id), label: lab.name, here: current === lab.id, colour: lab.theme.lab })),
  ];

  return (
    <header className="sticky top-0 z-20 border-b-4 border-brand bg-white text-night">
      <div className="wrap flex h-16 items-stretch gap-6 sm:h-18">
        <Link to={paths.labs} className="flex flex-none items-center">
          <img src={logo} alt="CIY Club, all labs" width={155} height={40} className="h-8 w-auto sm:h-10" />
        </Link>
        <nav aria-label="Main" className="ml-2 flex gap-1 max-md:hidden">
          {links.map(({ to, label, here, colour }) => (
            <Link key={to} to={to} aria-current={here ? 'page' : undefined} className="relative flex items-center gap-2 px-4 font-display text-lg font-semibold hover:bg-[#e9f7fd]">
              <span aria-hidden="true" className="size-3.5 rounded-full border-4" style={{ borderColor: colour }} />
              {label}
              {here && <span aria-hidden="true" className="absolute inset-x-3 -bottom-1 h-2 rounded-full" style={{ background: colour }} />}
            </Link>
          ))}
        </nav>
        <div ref={account} className="relative ml-auto flex items-center">
          <button type="button" aria-expanded={open} aria-label="Your account" onClick={() => setOpen(!open)} className="flex h-12 cursor-pointer items-center gap-2.5 rounded-full font-display text-lg font-semibold">
            <span className="max-sm:hidden">{student.name}</span>
            <span className="size-11 flex-none overflow-hidden rounded-full bg-brand">
              <Panda face="calm" className="mt-0.5 -ml-0.5 w-12" />
            </span>
          </button>
          {open && (
            <div className="absolute top-full right-0 mt-2 w-64 rounded-3xl bg-white p-5 shadow-2xl">
              <p className="font-display text-xl font-semibold">{student.name}</p>
              <p className="mt-1 mb-4 text-sm text-mute">
                CIY ID {student.ciyId}
                <br />
                {student.centre}
              </p>
              <button type="button" className={`${primaryButton} w-full`} onClick={onSignOut}>
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
