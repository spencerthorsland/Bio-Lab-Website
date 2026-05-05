import React from 'react';
import { Beaker, Microscope, TreePine, Dna } from 'lucide-react';

const GlassHeader: React.FC = () => {
  return (
    <header className="fixed top-6 left-1/2 z-50 w-[90%] max-w-4xl -translate-x-1/2">
      <nav className="flex items-center justify-between rounded-full border border-white/20 bg-white/40 px-8 py-4 backdrop-blur-xl shadow-lg">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bio-green/20 text-bio-green">
            <Dna size={24} />
          </div>
          <span className="font-mono text-lg font-bold tracking-tighter text-bio-dark">THORSLAND.BIO[2030]</span>
        </div>
        
        <div className="hidden items-center gap-6 md:flex">
          <NavLink icon={<Beaker size={18} />} label="Labs" />
          <NavLink icon={<Microscope size={18} />} label="Visuals" />
          <NavLink icon={<TreePine size={18} />} label="Field" />
        </div>

        <button className="rounded-full bg-bio-dark px-5 py-2 text-sm font-medium text-white transition-all hover:bg-bio-green hover:shadow-lg active:scale-95">
          Terminal
        </button>
      </nav>
    </header>
  );
};

const NavLink = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <a href="#" className="flex items-center gap-2 text-sm font-medium text-bio-dark/70 transition-colors hover:text-bio-green">
    {icon}
    <span>{label}</span>
  </a>
);

export default GlassHeader;
