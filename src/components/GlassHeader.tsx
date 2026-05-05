import type { ReactNode } from 'react';
import { Activity, Beaker, Dna, Images, Moon, Sun, TerminalSquare } from 'lucide-react';

interface GlassHeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenConsole: () => void;
}

const GlassHeader = ({ theme, onToggleTheme, onNavigate, onOpenConsole }: GlassHeaderProps) => {
  return (
    <header className="fixed left-1/2 top-4 z-50 w-[94%] max-w-6xl -translate-x-1/2">
      <nav className="flex items-center justify-between gap-3 border border-white/70 bg-white/85 px-4 py-3 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/85 dark:shadow-black/20">
        <button
          onClick={() => onNavigate('top')}
          className="flex min-w-0 items-center gap-2 text-left"
          aria-label="Go to top"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-bio-ink text-white dark:bg-white dark:text-bio-ink">
            <Dna size={22} />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate font-mono text-sm font-black tracking-tight text-bio-ink dark:text-white">
              THORSLAND.BIO
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Biology Archive
            </span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          <NavButton icon={<Beaker size={16} />} label="Projects" onClick={() => onNavigate('projects')} />
          <NavButton icon={<Images size={16} />} label="Gallery" onClick={() => onNavigate('gallery')} />
          <NavButton icon={<Activity size={16} />} label="Dashboard" onClick={() => onNavigate('dashboard')} />
        </div>

        <div className="flex items-center gap-2">
          <IconButton label="Open lab console" onClick={onOpenConsole}>
            <TerminalSquare size={18} />
          </IconButton>
          <IconButton label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={onToggleTheme}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </IconButton>
        </div>
      </nav>
    </header>
  );
};

const NavButton = ({ icon, label, onClick }: { icon: ReactNode; label: string; onClick: () => void }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:text-bio-blue dark:text-slate-300 dark:hover:text-white"
  >
    {icon}
    <span>{label}</span>
  </button>
);

const IconButton = ({ children, label, onClick }: { children: ReactNode; label: string; onClick: () => void }) => (
  <button
    onClick={onClick}
    className="flex h-10 w-10 items-center justify-center border border-slate-900/10 bg-white text-slate-700 transition-colors hover:border-bio-blue hover:text-bio-blue dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-white"
    aria-label={label}
    title={label}
  >
    {children}
  </button>
);

export default GlassHeader;
