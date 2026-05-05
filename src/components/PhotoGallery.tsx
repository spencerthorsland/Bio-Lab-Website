import React from 'react';
import { motion } from 'framer-motion';
import { ImageIcon, Camera } from 'lucide-react';
import { labs } from '../data/labs';

const PhotoGallery: React.FC = () => {
  const allPhotos = labs.flatMap(lab => 
    (lab.photos || []).map(photo => ({ ...photo, labTitle: lab.title }))
  );

  return (
    <section id="gallery" className="mx-auto w-[90%] max-w-7xl pb-32">
      <div className="flex items-center gap-3 mb-12">
        <div className="h-10 w-10 rounded-full bg-bio-green/20 flex items-center justify-center text-bio-green">
          <Camera size={20} />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-bio-dark">Experiment Gallery</h2>
          <p className="text-sm text-bio-dark/40 font-mono uppercase tracking-widest">Visual_Documentation_Archive</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {allPhotos.map((photo, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-white/40 bg-white shadow-sm"
          >
            <img 
              src={photo.url} 
              alt={photo.caption} 
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bio-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
              <span className="text-[8px] font-bold uppercase tracking-tighter text-bio-green mb-1">{photo.labTitle}</span>
              <p className="text-[10px] text-white/80 leading-tight">{photo.caption}</p>
            </div>
          </motion.div>
        ))}
        
        {/* Placeholder for future uploads */}
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-bio-dark/5 bg-bio-mint/10 aspect-square">
          <ImageIcon className="text-bio-dark/10 mb-2" size={32} />
          <span className="text-[8px] font-mono text-bio-dark/20 uppercase tracking-widest">Awaiting_Input</span>
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;
