import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Filter, Maximize2, X } from 'lucide-react';
import { labs, type Lab } from '../data/labs';

interface PhotoGalleryProps {
  onSelectLab: (lab: Lab) => void;
}

interface GalleryItem {
  url: string;
  caption: string;
  type: string;
  lab: Lab;
}

const PhotoGallery = ({ onSelectLab }: PhotoGalleryProps) => {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [filter, setFilter] = useState('All');

  const galleryItems = useMemo(
    () =>
      labs.flatMap((lab) =>
        lab.photos.map((photo) => ({
          url: photo.url,
          caption: photo.caption,
          type: photo.type,
          lab,
        })),
      ),
    [],
  );

  const filters = ['All', ...Array.from(new Set(galleryItems.map((item) => item.type)))];
  const visibleItems = filter === 'All' ? galleryItems : galleryItems.filter((item) => item.type === filter);

  return (
    <section id="gallery" className="mx-auto w-[92%] max-w-7xl scroll-mt-28 pb-28">
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-bio-coral">
            <Camera size={16} />
            Photo Gallery
          </div>
          <h2 className="text-3xl font-black text-bio-ink dark:text-white md:text-4xl">Organized visual archive</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Filter size={16} className="text-slate-500 dark:text-slate-400" />
          {filters.map((itemFilter) => (
            <button
              key={itemFilter}
              onClick={() => setFilter(itemFilter)}
              className={`px-3 py-2 text-xs font-black uppercase tracking-[0.18em] transition-colors ${
                filter === itemFilter
                  ? 'bg-bio-ink text-white dark:bg-white dark:text-bio-ink'
                  : 'border border-slate-900/10 bg-white text-slate-600 hover:border-bio-blue hover:text-bio-blue dark:border-white/10 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {itemFilter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleItems.map((item, index) => (
          <motion.article
            key={`${item.lab.id}-${item.url}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04 }}
            className={`group relative overflow-hidden border border-slate-900/10 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900 ${
              index % 5 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
            }`}
          >
            <img src={item.url} alt={item.caption} className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bio-ink/90 to-transparent p-4 pt-16">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-bio-green">{item.lab.shortTitle}</p>
              <p className="mt-1 text-sm font-semibold leading-5 text-white">{item.caption}</p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => setActiveItem(item)}
                  className="inline-flex items-center gap-2 bg-white px-3 py-2 text-xs font-bold text-bio-ink transition-colors hover:bg-bio-green"
                >
                  <Maximize2 size={14} />
                  View
                </button>
                <button
                  onClick={() => onSelectLab(item.lab)}
                  className="bg-bio-blue px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-bio-coral"
                >
                  Project
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {activeItem && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-bio-ink/80 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="max-h-[92vh] w-[min(96vw,1060px)] overflow-hidden bg-white shadow-2xl dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-900/10 px-4 py-3 dark:border-white/10">
              <div className="min-w-0">
                <p className="truncate text-sm font-black text-bio-ink dark:text-white">{activeItem.lab.title}</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{activeItem.caption}</p>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="flex h-10 w-10 items-center justify-center text-slate-600 hover:text-bio-coral dark:text-slate-300"
                aria-label="Close gallery preview"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex max-h-[78vh] items-center justify-center bg-slate-100 p-3 dark:bg-slate-950">
              <img src={activeItem.url} alt={activeItem.caption} className="max-h-[74vh] max-w-full object-contain" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;
