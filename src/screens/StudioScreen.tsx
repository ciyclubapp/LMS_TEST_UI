import { lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { crumb } from '../components/buttons';
import { Icon } from '../components/Icon';
import { EXAMPLES } from '../data/examples';
import type { Lab, OpenLabId } from '../data/types';
import { paths } from '../paths';
import { PythonWorkbench } from '../python/PythonWorkbench';

const ScratchWorkbench = lazy(() => import('../scratch/ScratchWorkbench').then((m) => ({ default: m.ScratchWorkbench })));

/** A free place to make things, with no steps to finish. */
export default function StudioScreen({ lab }: { lab: Lab & { id: OpenLabId } }) {
  const [example, setExample] = useState('Flower');
  const python = lab.id === 'python';
  return (
    <div className="flex flex-1 flex-col px-3 pt-2 pb-4 sm:px-4">
      <Link to={paths.lab(lab.id)} className={`${crumb} self-start`}>
        <Icon name="back" /> {lab.name}
      </Link>
      <div className="mb-4 flex flex-wrap items-center gap-x-8 gap-y-3">
        <h1 className="text-4xl font-black text-strong">{python ? 'Code studio' : 'Block studio'}</h1>
        {python ? (
          <div role="group" aria-label="Start from" className="flex flex-wrap gap-2.5">
            {Object.keys(EXAMPLES).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === example}
                onClick={() => setExample(name)}
                className={`min-h-11 cursor-pointer rounded-full px-4.5 pt-0.5 font-display text-[15px] font-extrabold ${name === example ? 'bg-lab text-on' : 'bg-card text-strong hover:bg-card-2'}`}
              >
                {name}
              </button>
            ))}
          </div>
        ) : (
          <p>Make anything you like. Press Go to see it move.</p>
        )}
      </div>
      <div className={`grid min-h-[600px] flex-1 gap-3.5 ${python ? 'md:grid-cols-2' : 'lg:grid-cols-[minmax(0,1.6fr)_minmax(320px,1fr)]'}`}>
        {python ? (
          <PythonWorkbench key={example} code={EXAMPLES[example]} draftKey={`studio-${example}`} stage />
        ) : (
          <ScratchWorkbench start="show" draftKey="studio-blocks" />
        )}
      </div>
    </div>
  );
}
