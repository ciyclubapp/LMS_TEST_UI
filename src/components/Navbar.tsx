import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { paths } from '../paths';
import { usePortal } from '../state/progress';
import { primaryButton } from './buttons';
import { Icon, type IconName } from './Icon';
import { Panda } from './Panda';

function Tab({ to, icon, label, current }: { to: string; icon: IconName; label: string; current: boolean }) {
  return (
    <Link
      to={to}
      aria-label={label}
      aria-current={current ? 'page' : undefined}
      className={`flex h-11 items-center gap-2 rounded-full px-3 font-display text-lg font-extrabold sm:h-12 sm:px-4.5 ${
        current ? 'bg-white text-deep' : 'hover:bg-on/15'
      }`}
    >
      <Icon name={icon} />
      <span className="hidden pt-1 sm:inline">{label}</span>
    </Link>
  );
}

export function Navbar({ onProgressPage }: { onProgressPage: boolean }) {
  const { student, stars, onSignOut } = usePortal();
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

  return (
    <header className="sticky top-0 z-20 bg-lab text-on">
      <div className="wrap flex h-16 items-center gap-1.5 sm:h-18 sm:gap-2.5">
        <Link to={paths.labs} className="flex-none rounded-xl bg-white px-2 py-1.5 sm:px-3">
          <img src={logo} alt="CIY Club, all labs" width={125} height={34} className="h-6.5 w-auto sm:h-8.5" />
        </Link>
        <nav aria-label="Main" className="flex gap-0.5 sm:ml-3 sm:gap-1.5">
          <Tab to={paths.labs} icon="labs" label="Labs" current={!onProgressPage} />
          <Tab to={paths.progress} icon="medal" label="My progress" current={onProgressPage} />
        </nav>
        <div className="flex-1" />
        <div role="img" aria-label={`${stars} stars`} className="flex h-11 items-center gap-1.5 rounded-full bg-deep pr-3.5 pl-2.5 font-display text-lg font-extrabold text-white">
          <Icon name="star" className="text-accent" />
          <span className="pt-1">{stars}</span>
        </div>
        <div ref={account} className="relative">
          <button
            type="button"
            aria-expanded={open}
            aria-label="Your account"
            onClick={() => setOpen(!open)}
            className="flex h-12 cursor-pointer items-center gap-2 rounded-full font-display text-lg font-extrabold"
          >
            <span className="size-11 flex-none overflow-hidden rounded-full border-3 border-white bg-accent">
              <Panda face="calm" className="-mt-px -ml-1.5 w-12.5" />
            </span>
            <span className="hidden pt-1 md:inline">{student.name}</span>
          </button>
          {open && (
            <div className="absolute top-14 right-0 w-64 rounded-3xl bg-card p-5 text-ink shadow-2xl">
              <p className="font-display text-xl font-extrabold">{student.name}</p>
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
