import React from 'react';
import { labs, type Lab } from '../data/labs';
import LabCard from './LabCard';

interface BentoGridProps {
  onSelectLab: (lab: Lab) => void;
}

const BentoGrid: React.FC<BentoGridProps> = ({ onSelectLab }) => {
  return (
    <section className="mx-auto w-[90%] max-w-7xl pb-32">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {labs.map((lab, index) => (
          <LabCard key={lab.id} lab={lab} index={index} onClick={() => onSelectLab(lab)} />
        ))}
        
        {/* Futuristic Data Placeholder */}
        <div className="hidden flex-col items-center justify-center rounded-2xl border border-dashed border-bio-dark/10 bg-white/10 p-8 backdrop-blur-sm lg:flex">
          <div className="mb-4 h-12 w-12 rounded-full bg-bio-mint flex items-center justify-center">
             <div className="h-4 w-4 bg-bio-green rounded-full animate-pulse" />
          </div>
          <p className="text-center font-mono text-[10px] uppercase tracking-widest text-bio-dark/30">
            Awaiting_Next_Sequence
          </p>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
