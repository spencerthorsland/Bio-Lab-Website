import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-32 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-4 rounded-full border border-bio-green/20 bg-bio-green/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-bio-green"
      >
        Bio-Intelligence Archive v4.0
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="max-w-4xl text-5xl font-bold leading-tight tracking-tight text-bio-dark md:text-7xl"
      >
        Mapping the <span className="text-transparent bg-clip-text bg-gradient-to-r from-bio-green to-blue-400">Biological Frontier</span>
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="mt-6 max-w-xl text-lg text-bio-dark/60"
      >
        A futuristic repository of experimental inquiry, cellular mapping, and ecological documentation by Spencer Thorsland.
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-12 flex gap-4"
      >
        <div className="h-1.5 w-1.5 rounded-full bg-bio-green animate-ping" />
        <span className="text-xs font-mono font-medium text-bio-dark/40">SYNCING_LOCAL_NODE_PRIMARY...</span>
      </motion.div>
    </section>
  );
};

export default Hero;
