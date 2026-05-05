import { motion } from 'framer-motion';
import { ArrowLeft, Download, ExternalLink, FileText, ImageIcon, Info, ListChecks, Table as TableIcon } from 'lucide-react';
import type { Lab, LabSection } from '../data/labs';

interface LabDetailProps {
  lab: Lab;
  onBack: () => void;
}

const LabDetail = ({ lab, onBack }: LabDetailProps) => {
  const viewerSrc = lab.type === 'pdf' ? `${encodeURI(lab.filePath)}#toolbar=1&navpanes=0&view=FitH` : lab.filePath;

  return (
    <motion.div
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18 }}
      className="mx-auto min-h-screen w-[92%] max-w-7xl px-0 pb-20 pt-28"
    >
      <button
        onClick={onBack}
        className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-bio-blue dark:text-slate-300 dark:hover:text-bio-green"
      >
        <ArrowLeft size={17} />
        Back to all projects
      </button>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <section className="lg:sticky lg:top-28">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="bg-bio-ink px-3 py-1 text-[11px] font-black uppercase tracking-[0.18em] text-white dark:bg-white dark:text-bio-ink">
              {lab.category}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{lab.date}</span>
          </div>
          <h1 className="text-4xl font-black leading-tight text-bio-ink dark:text-white md:text-6xl">{lab.title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">{lab.summary}</p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {lab.stats.map((stat) => (
              <div key={stat.label} className="border border-slate-900/10 bg-white/80 p-4 dark:border-white/10 dark:bg-slate-900/80">
                <p className="text-xl font-black text-bio-ink dark:text-white">{stat.value}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={lab.filePath}
              download
              className="inline-flex items-center gap-2 bg-bio-ink px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-bio-blue dark:bg-white dark:text-bio-ink dark:hover:bg-bio-green"
            >
              <Download size={17} />
              Download file
            </a>
            <a
              href="#viewer"
              className="inline-flex items-center gap-2 border border-slate-900/10 bg-white px-4 py-3 text-sm font-bold text-bio-ink transition-colors hover:border-bio-blue hover:text-bio-blue dark:border-white/10 dark:bg-slate-900 dark:text-white"
            >
              <ExternalLink size={17} />
              Jump to viewer
            </a>
          </div>
        </section>

        <section id="viewer" className="scroll-mt-28 overflow-hidden border border-slate-900/10 bg-white shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900 dark:shadow-black/30">
          <div className="flex items-center justify-between gap-3 border-b border-slate-900/10 px-4 py-3 dark:border-white/10">
            <div className="flex min-w-0 items-center gap-2">
              {lab.type === 'pdf' ? <FileText className="shrink-0 text-bio-blue dark:text-bio-green" size={18} /> : <ImageIcon className="shrink-0 text-bio-blue dark:text-bio-green" size={18} />}
              <p className="truncate text-sm font-bold text-bio-ink dark:text-white">{lab.shortTitle} viewer</p>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Same site</span>
          </div>

          {lab.type === 'pdf' ? (
            <iframe src={viewerSrc} className="h-[72vh] min-h-[560px] w-full border-0 bg-slate-100 dark:bg-slate-950" title={lab.title} />
          ) : (
            <div className="flex h-[72vh] min-h-[560px] items-center justify-center bg-slate-100 p-4 dark:bg-slate-950">
              <img src={viewerSrc} alt={lab.title} className="max-h-full max-w-full object-contain shadow-xl" />
            </div>
          )}
        </section>
      </div>

      <section className="mt-16 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {lab.nativeContent.map((section) => (
            <ContentSection key={section.title} section={section} />
          ))}
        </div>

        <aside className="border border-slate-900/10 bg-white/80 p-5 dark:border-white/10 dark:bg-slate-900/80">
          <h2 className="mb-4 text-sm font-black uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Project Visuals</h2>
          <div className="space-y-4">
            {lab.photos.map((photo) => (
              <a key={photo.url} href={photo.url} className="group block overflow-hidden border border-slate-900/10 bg-white dark:border-white/10 dark:bg-slate-950">
                <img src={photo.url} alt={photo.caption} className="aspect-[1.35] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                <p className="p-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{photo.caption}</p>
              </a>
            ))}
          </div>
        </aside>
      </section>
    </motion.div>
  );
};

const ContentSection = ({ section }: { section: LabSection }) => (
  <section className="border border-slate-900/10 bg-white/85 p-5 dark:border-white/10 dark:bg-slate-900/80">
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center bg-bio-mint text-bio-ink dark:bg-slate-800 dark:text-bio-green">
        {section.type === 'table' ? <TableIcon size={18} /> : section.type === 'list' ? <ListChecks size={18} /> : <Info size={18} />}
      </span>
      <h2 className="text-2xl font-black text-bio-ink dark:text-white">{section.title}</h2>
    </div>

    {section.type === 'table' && section.data ? (
      <div className="overflow-x-auto border border-slate-900/10 dark:border-white/10">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead className="bg-slate-100 dark:bg-slate-950">
            <tr>
              {section.data.headers.map((header) => (
                <th key={header} className="px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.data.rows.map((row, rowIndex) => (
              <tr key={`${section.title}-${rowIndex}`} className="border-t border-slate-900/10 dark:border-white/10">
                {row.map((cell, cellIndex) => (
                  <td key={`${section.title}-${rowIndex}-${cellIndex}`} className="px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ) : Array.isArray(section.content) ? (
      <ul className="space-y-3 text-base leading-7 text-slate-600 dark:text-slate-300">
        {section.content.map((item) => (
          <li key={item} className="border-l-4 border-bio-green bg-slate-50 py-2 pl-4 dark:bg-slate-950/60">
            {item}
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-base leading-7 text-slate-600 dark:text-slate-300">{section.content}</p>
    )}

    {section.type === 'table' && typeof section.content === 'string' && (
      <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">{section.content}</p>
    )}
  </section>
);

export default LabDetail;
