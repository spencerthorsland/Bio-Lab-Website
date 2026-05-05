import { labs, type Lab } from '../data/labs';
import LabCard from './LabCard';

interface BentoGridProps {
  onSelectLab: (lab: Lab) => void;
}

const BentoGrid = ({ onSelectLab }: BentoGridProps) => {
  return (
    <section id="projects" className="mx-auto w-[92%] max-w-7xl scroll-mt-28 pb-24">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-bio-blue">Project Index</p>
          <h2 className="mt-2 text-3xl font-black text-bio-ink dark:text-white md:text-4xl">All six biology projects</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          Click any project to open its full report or image without leaving this site.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {labs.map((lab, index) => (
          <LabCard key={lab.id} lab={lab} index={index} onClick={() => onSelectLab(lab)} />
        ))}
      </div>
    </section>
  );
};

export default BentoGrid;
