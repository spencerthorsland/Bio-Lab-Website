import { motion } from 'framer-motion';
import { ArrowDown, FileText, Images, Microscope } from 'lucide-react';
import { labStats } from '../data/labs';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const Hero = ({ onNavigate }: HeroProps) => {
  return (
    <section id="top" className="mx-auto grid min-h-[88vh] w-[92%] max-w-7xl items-end gap-10 px-0 pb-14 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:pt-36">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="pb-4"
      >
        <div className="mb-5 inline-flex items-center gap-2 border border-bio-green/30 bg-white/80 px-3 py-2 text-xs font-bold uppercase tracking-[0.24em] text-bio-green shadow-sm dark:border-bio-green/30 dark:bg-slate-900/80">
          <Microscope size={15} />
          Bio Lab Portfolio
        </div>
        <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-normal text-bio-ink dark:text-white md:text-7xl">
          Biology reports, visuals, and field evidence in one place.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          A cleaner archive for Spencer Thorsland&apos;s biology projects with embedded reports, organized visuals, and quick navigation that keeps everything on the same site.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 bg-bio-ink px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-bio-blue dark:bg-white dark:text-bio-ink dark:hover:bg-bio-green"
          >
            View projects
            <ArrowDown size={16} />
          </button>
          <button
            onClick={() => onNavigate('gallery')}
            className="inline-flex items-center gap-2 border border-slate-900/10 bg-white px-5 py-3 text-sm font-bold text-bio-ink transition-colors hover:border-bio-blue hover:text-bio-blue dark:border-white/10 dark:bg-slate-900 dark:text-white"
          >
            Open gallery
            <Images size={16} />
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
        className="border border-slate-900/10 bg-white/88 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur dark:border-white/10 dark:bg-slate-900/85 dark:shadow-black/30"
      >
        <div className="mb-4 flex items-center justify-between border-b border-slate-900/10 pb-4 dark:border-white/10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Archive Dashboard</p>
            <h2 id="dashboard" className="mt-1 text-2xl font-black text-bio-ink dark:text-white">Indexed and ready</h2>
          </div>
          <FileText className="text-bio-blue" size={28} />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Metric label="Projects" value={String(labStats.projects)} />
          <Metric label="Reports" value={String(labStats.reports)} />
          <Metric label="Visuals" value={String(labStats.visuals)} />
        </div>

        <div className="mt-5 space-y-3">
          <StatusLine color="bg-bio-green" label="In-site viewer" value="Active" />
          <StatusLine color="bg-bio-blue" label="Gallery assets" value="Connected" />
          <StatusLine color="bg-bio-amber" label="Theme switch" value="Enabled" />
        </div>
      </motion.div>
    </section>
  );
};

const Metric = ({ label, value }: { label: string; value: string }) => (
  <div className="border border-slate-900/10 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-950/70">
    <p className="text-3xl font-black text-bio-ink dark:text-white">{value}</p>
    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{label}</p>
  </div>
);

const StatusLine = ({ color, label, value }: { color: string; label: string; value: string }) => (
  <div className="flex items-center justify-between gap-4 border border-slate-900/10 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-950/60">
    <span className="flex items-center gap-3 font-semibold text-slate-700 dark:text-slate-200">
      <span className={`h-2.5 w-2.5 ${color}`} />
      {label}
    </span>
    <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{value}</span>
  </div>
);

export default Hero;
