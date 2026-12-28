import type { ReactNode } from 'react';

/** One panel of an editor screen. */
export function Pane({ title, tools, children }: { title: string; tools?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex min-h-[420px] min-w-0 flex-col overflow-hidden rounded-[26px] bg-card">
      <header className="flex min-h-14.5 items-center justify-between gap-2 pt-2 pr-2.5 pb-1 pl-5">
        <h2 className="text-xl font-extrabold">{title}</h2>
        {tools && <div className="flex items-center gap-0.5">{tools}</div>}
      </header>
      {children}
    </section>
  );
}
