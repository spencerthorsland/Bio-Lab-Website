import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import BackgroundBlobs from './components/BackgroundBlobs';
import BentoGrid from './components/BentoGrid';
import GlassHeader from './components/GlassHeader';
import Hero from './components/Hero';
import LabDetail from './components/LabDetail';
import PhotoGallery from './components/PhotoGallery';
import type { Lab } from './data/labs';

type Theme = 'light' | 'dark';

function App() {
  const [selectedLab, setSelectedLab] = useState<Lab | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = window.localStorage.getItem('bio-lab-theme');
    return savedTheme === 'dark' ? 'dark' : 'light';
  });
  const [consoleOpen, setConsoleOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('bio-lab-theme', theme);
  }, [theme]);

  const navigateTo = (sectionId: string) => {
    if (selectedLab) {
      setSelectedLab(null);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 180);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bio-paper text-bio-ink selection:bg-bio-green/30 selection:text-bio-ink dark:bg-slate-950 dark:text-white">
      <BackgroundBlobs />
      <GlassHeader
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        onNavigate={navigateTo}
        onOpenConsole={() => setConsoleOpen((current) => !current)}
      />

      <main>
        <AnimatePresence mode="wait">
          {!selectedLab ? (
            <div key="archive">
              <Hero onNavigate={navigateTo} />
              <BentoGrid onSelectLab={setSelectedLab} />
              <PhotoGallery onSelectLab={setSelectedLab} />
            </div>
          ) : (
            <LabDetail key="detail" lab={selectedLab} onBack={() => setSelectedLab(null)} />
          )}
        </AnimatePresence>
      </main>

      {consoleOpen && (
        <aside className="fixed bottom-5 left-1/2 z-50 w-[min(92vw,720px)] -translate-x-1/2 border border-slate-900/10 bg-white/95 p-4 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-slate-900/95">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              Lab Console
            </p>
            <button
              onClick={() => setConsoleOpen(false)}
              className="text-xs font-bold uppercase tracking-widest text-bio-blue hover:text-bio-coral"
            >
              Close
            </button>
          </div>
          <div className="grid gap-2 text-sm text-slate-700 dark:text-slate-200 sm:grid-cols-3">
            <p>
              <span className="font-mono text-bio-green">STATUS</span>
              <br />
              Six projects indexed
            </p>
            <p>
              <span className="font-mono text-bio-blue">VIEWER</span>
              <br />
              Reports open in-site
            </p>
            <p>
              <span className="font-mono text-bio-amber">GALLERY</span>
              <br />
              Local assets connected
            </p>
          </div>
        </aside>
      )}

      <footer className="border-t border-slate-900/10 bg-white/70 px-6 py-10 text-center backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
          Spencer Thorsland Biology Archive | Local Reports | 2025
        </p>
      </footer>
    </div>
  );
}

export default App;
