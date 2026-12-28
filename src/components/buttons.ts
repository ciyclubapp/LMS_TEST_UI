const base =
  'inline-flex min-h-13 cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 pt-[3px] font-display text-lg font-extrabold transition-[translate,box-shadow] duration-100 hover:-translate-y-0.5 active:translate-y-[5px] active:shadow-none';

export const primaryButton = `${base} bg-accent text-night shadow-[0_5px_0_color-mix(in_oklab,var(--accent)_66%,#000)]`;
export const quietButton = `${base} bg-card-2 text-strong shadow-[0_5px_0_var(--line)]`;
export const iconButton = 'grid size-11 cursor-pointer place-items-center rounded-xl text-strong hover:bg-card-2';
export const crumb = 'inline-flex min-h-11 items-center gap-1 text-[15px] font-extrabold text-strong hover:underline';
