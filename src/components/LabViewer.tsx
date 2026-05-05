import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download } from 'lucide-react';
import type { Lab } from '../data/labs';

interface LabViewerProps {
  lab: Lab | null;
  onClose: () => void;
}

const LabViewer: React.FC<LabViewerProps> = ({ lab, onClose }) => {
  if (!lab) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-bio-dark/40 p-4 backdrop-blur-md md:p-12"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative h-full w-full max-w-6xl overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl"
        >
          {/* Viewer Header */}
          <div className="flex items-center justify-between border-b border-bio-dark/5 bg-bio-mint/50 px-6 py-4 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <span className="rounded-full bg-bio-green/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-bio-green">
                {lab.category}
              </span>
              <h2 className="text-lg font-bold text-bio-dark">{lab.title}</h2>
            </div>
            
            <div className="flex items-center gap-3">
              <a
                href={lab.filePath}
                download
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/50 text-bio-dark/60 transition-colors hover:bg-bio-green hover:text-white"
                title="Download Lab Report"
              >
                <Download size={20} />
              </a>
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-bio-dark text-white transition-all hover:bg-red-500 active:scale-95"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* PDF/Image Content */}
          <div className="h-[calc(100%-74px)] w-full bg-slate-100">
            {lab.type === 'pdf' ? (
              <iframe
                src={`${lab.filePath}#toolbar=0&navpanes=0`}
                className="h-full w-full border-none"
                title={lab.title}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center overflow-auto p-8">
                <img
                  src={lab.filePath}
                  alt={lab.title}
                  className="max-h-full max-w-full rounded-lg shadow-lg"
                />
              </div>
            )}
          </div>
          
          {/* Bottom HUD Glow */}
          <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-bio-green to-transparent opacity-50" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LabViewer;
