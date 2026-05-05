import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, ImageIcon } from 'lucide-react';
import type { Lab } from '../data/labs';

interface LabCardProps {
  lab: Lab;
  index: number;
  onClick: () => void;
}

const accentClasses: Record<Lab['accent'], string> = {
  green: 'bg-bio-green text-bio-ink',
  blue: 'bg-bio-blue text-white',
  coral: 'bg-bio-coral text-white',
  amber: 'bg-bio-amber text-bio-ink',
  teal: 'bg-bio-teal text-bio-ink',
};

const LabCard = ({ lab, index, onClick }: LabCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group overflow-hidden border border-slate-900/10 bg-white shadow-sm transition-shadow hover:shadow-2xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900 dark:hover:shadow-black/30"
    >
      <button onClick={onClick} className="flex h-full w-full flex-col text-left">
        <div className="relative aspect-[1.55] w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
          <img
            src={lab.previewImage}
            alt={`${lab.title} preview`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <span className={`absolute left-4 top-4 px-3 py-1 text-[11px] font-black uppercase tracking-[0.18em] ${accentClasses[lab.accent]}`}>
            {lab.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{lab.date}</span>
            {lab.type === 'pdf' ? <FileText className="text-slate-400" size={18} /> : <ImageIcon className="text-slate-400" size={18} />}
          </div>

          <h3 className="text-xl font-black text-bio-ink transition-colors group-hover:text-bio-blue dark:text-white dark:group-hover:text-bio-green">
            {lab.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{lab.summary}</p>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {lab.stats.map((stat) => (
              <div key={stat.label} className="border border-slate-900/10 bg-slate-50 p-3 dark:border-white/10 dark:bg-slate-950/60">
                <p className="truncate text-sm font-black text-bio-ink dark:text-white">{stat.value}</p>
                <p className="mt-1 truncate text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-900/10 pt-4 dark:border-white/10">
            <span className="text-sm font-bold text-bio-blue dark:text-bio-green">Open in-site</span>
            <ArrowUpRight size={18} className="text-bio-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-bio-green" />
          </div>
        </div>
      </button>
    </motion.article>
  );
};

export default LabCard;
