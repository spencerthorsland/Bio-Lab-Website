import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileText, ImageIcon } from 'lucide-react';
import type { Lab } from '../data/labs';

interface LabCardProps {
  lab: Lab;
  index: number;
  onClick: () => void;
}

const LabCard: React.FC<LabCardProps> = ({ lab, index, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/40 bg-white/30 p-8 backdrop-blur-xl transition-all hover:border-bio-green/40 hover:shadow-[0_20px_50px_rgba(129,199,132,0.15)]"
    >
      <div className="flex flex-col h-full">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-full bg-bio-teal/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-bio-dark/70">
            {lab.category}
          </span>
          <span className="text-[10px] font-mono text-bio-dark/40">{lab.date}</span>
        </div>
        
        <h3 className="mb-3 text-xl font-bold text-bio-dark transition-colors group-hover:text-bio-green">
          {lab.title}
        </h3>
        
        <p className="mb-8 flex-grow text-sm leading-relaxed text-bio-dark/60">
          {lab.summary}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bio-mint text-bio-dark/50">
            {lab.type === 'pdf' ? <FileText size={20} /> : <ImageIcon size={20} />}
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="flex items-center gap-2 rounded-full bg-bio-dark px-4 py-2 text-xs font-bold text-white transition-all hover:bg-bio-green active:scale-95"
          >
            Access Data <ExternalLink size={14} />
          </button>
        </div>
      </div>
      
      {/* Bio-Organic Glow Effect */}
      <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-bio-green/5 blur-3xl transition-all group-hover:bg-bio-green/20" />
    </motion.div>
  );
};

export default LabCard;
