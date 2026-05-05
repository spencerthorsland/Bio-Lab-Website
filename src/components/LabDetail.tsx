import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight, Table as TableIcon, Info, Download } from 'lucide-react';
import type { Lab } from '../data/labs';

interface LabDetailProps {
  lab: Lab;
  onBack: () => void;
}

const LabDetail: React.FC<LabDetailProps> = ({ lab, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen pt-32 pb-20 px-6 max-w-5xl mx-auto"
    >
      <button
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-sm font-medium text-bio-dark/50 transition-colors hover:text-bio-green"
      >
        <ArrowLeft size={16} />
        Back to Archive
      </button>

      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <span className="rounded-full bg-bio-teal/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-bio-green">
            {lab.category}
          </span>
          <span className="text-sm font-mono text-bio-dark/40">{lab.date}</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-bio-dark mb-6 tracking-tight">
          {lab.title}
        </h1>
        <p className="text-xl text-bio-dark/60 leading-relaxed max-w-3xl">
          {lab.summary}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-16">
          {lab.nativeContent?.map((section, idx) => (
            <motion.section
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-8 rounded-lg bg-bio-mint flex items-center justify-center text-bio-green">
                  {section.type === 'table' ? <TableIcon size={18} /> : <Info size={18} />}
                </div>
                <h2 className="text-2xl font-bold text-bio-dark">{section.title}</h2>
              </div>

              {section.type === 'table' ? (
                <div className="overflow-hidden rounded-2xl border border-bio-dark/5 bg-white/50 backdrop-blur-sm shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-bio-mint/30">
                        {section.data.headers.map((h: string, i: number) => (
                          <th key={i} className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-bio-dark/40">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.data.rows.map((row: string[], i: number) => (
                        <tr key={i} className="border-t border-bio-dark/5 hover:bg-white/80 transition-colors">
                          {row.map((cell: string, j: number) => (
                            <td key={j} className="px-6 py-4 text-sm font-medium text-bio-dark/70">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-lg leading-relaxed text-bio-dark/60">
                  {section.content}
                </p>
              )}
            </motion.section>
          ))}
        </div>

        <div className="space-y-8">
          <div className="rounded-2xl border border-white/40 bg-white/30 p-6 backdrop-blur-xl">
            <h3 className="text-sm font-bold uppercase tracking-widest text-bio-dark/40 mb-6">Resources</h3>
            <a
              href={lab.filePath}
              download
              className="flex items-center justify-between group rounded-xl bg-bio-dark p-4 text-white transition-all hover:bg-bio-green active:scale-95"
            >
              <div className="flex items-center gap-3">
                <Download size={18} />
                <span className="text-sm font-bold">Original PDF Report</span>
              </div>
              <ChevronRight size={16} className="opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

          {lab.photos && (
            <div className="rounded-2xl border border-white/40 bg-white/30 p-6 backdrop-blur-xl">
              <h3 className="text-sm font-bold uppercase tracking-widest text-bio-dark/40 mb-6">Lab Visuals</h3>
              <div className="space-y-4">
                {lab.photos.map((photo, i) => (
                  <div key={i} className="group relative overflow-hidden rounded-xl border border-bio-dark/5 bg-white">
                    <img src={photo.url} alt={photo.caption} className="w-full transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex items-end">
                      <p className="text-[10px] text-white font-medium">{photo.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default LabDetail;
