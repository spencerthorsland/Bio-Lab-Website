import React, { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import BackgroundBlobs from './components/BackgroundBlobs'
import GlassHeader from './components/GlassHeader'
import Hero from './components/Hero'
import BentoGrid from './components/BentoGrid'
import LabDetail from './components/LabDetail'
import PhotoGallery from './components/PhotoGallery'
import type { Lab } from './data/labs'

function App() {
  const [selectedLab, setSelectedLab] = useState<Lab | null>(null);

  return (
    <div className="relative min-h-screen selection:bg-bio-green/30 selection:text-bio-dark overflow-x-hidden">
      <BackgroundBlobs />
      <GlassHeader />
      
      <main>
        <AnimatePresence mode="wait">
          {!selectedLab ? (
            <div key="archive">
              <Hero />
              <BentoGrid onSelectLab={setSelectedLab} />
              <PhotoGallery />
            </div>
          ) : (
            <LabDetail 
              key="detail" 
              lab={selectedLab} 
              onBack={() => setSelectedLab(null)} 
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 text-center border-t border-bio-dark/5 bg-white/20 backdrop-blur-sm">
        <p className="text-[10px] font-mono tracking-widest text-bio-dark/40 uppercase">
          Local Node: Active | Year: 2030 | Thorsland Intelligence Network
        </p>
      </footer>
    </div>
  )
}

export default App
