/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, Download } from 'lucide-react';

export default function GallerySection() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Simple next / prev handlers for lightbox experience
  const handleIndexShift = (offset: number) => {
    if (!activeItem) return;
    const currentIndex = GALLERY_ITEMS.findIndex(item => item.id === activeItem.id);
    let nextIndex = currentIndex + offset;
    if (nextIndex < 0) nextIndex = GALLERY_ITEMS.length - 1;
    if (nextIndex >= GALLERY_ITEMS.length) nextIndex = 0;
    setActiveItem(GALLERY_ITEMS[nextIndex]);
  };

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-cafe-dark overflow-hidden border-t border-b border-cafe-gold/10">
      {/* Background Ornaments */}
      <div className="absolute top-[30%] right-[-10%] w-[450px] h-[450px] rounded-full bg-cafe-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[400px] h-[400px] rounded-full bg-cafe-beige/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm border border-cafe-gold/20 bg-cafe-bean mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cafe-gold" />
            <span className="font-mono text-xs tracking-[0.25em] text-cafe-gold uppercase">Visual Portfolio</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-serif text-3xl sm:text-5xl text-cafe-crema font-bold tracking-tight mb-4"
          >
            Sensory <span className="text-cafe-gold italic">Gallery Space</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-cafe-beige tracking-wide leading-relaxed"
          >
            Gaze upon the detailed elements of our daily cafe ritual. The roasting fires, the rising doughs, the warm laughter, and the perfect milk swirls.
          </motion.p>
        </div>

        {/* Masonry Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          {GALLERY_ITEMS.map((item, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setActiveItem(item)}
                className={`relative overflow-hidden group border border-cafe-gold/15 hover:border-cafe-gold/60 cursor-pointer shadow-xl transition-all duration-500 rounded-none ${
                  item.colspan || ''
                } ${item.rowspan || ''}`}
              >
                {/* Image item */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 brightness-[0.8]"
                  referrerPolicy="no-referrer"
                />

                {/* Ambient dark bottom block */}
                <div className="absolute inset-0 bg-gradient-to-t from-cafe-dark/95 via-cafe-dark/20 to-transparent transition-opacity duration-300 pointer-events-none" />

                {/* Overlaid Context on Hover */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <span className="font-mono text-[9px] text-cafe-gold uppercase tracking-[0.25em] mb-1.5 font-bold">
                    {item.category}
                  </span>
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif font-semibold text-lg sm:text-xl text-cafe-crema uppercase leading-none">
                      {item.title}
                    </h4>
                    <span className="w-8 h-8 rounded-full border border-cafe-gold/30 flex items-center justify-center bg-cafe-dark/80 backdrop-blur-sm shadow-md">
                      <Maximize2 className="w-3.5 h-3.5 text-cafe-gold" />
                    </span>
                  </div>
                </div>

                {/* Subtle grid corner lines */}
                <div className="absolute top-4 left-4 w-4 h-[1px] bg-cafe-gold/30 transition-transform group-hover:scale-x-125" />
                <div className="absolute top-4 left-4 w-[1px] h-4 bg-cafe-gold/30 transition-transform group-hover:scale-y-125" />
                <div className="absolute bottom-4 right-4 w-4 h-[1px] bg-cafe-gold/30 transition-transform group-hover:scale-x-125" />
                <div className="absolute bottom-4 right-4 w-[1px] h-4 bg-cafe-gold/30 transition-transform group-hover:scale-y-125" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox full-screen overlay */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center px-4"
          >
            {/* Navigation Actions header */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10 px-4">
              <span className="font-mono text-xs tracking-widest text-cafe-gold uppercase">
                {activeItem.category} • The Indian Brew Cafe
              </span>
              <button
                onClick={() => setActiveItem(null)}
                className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-cafe-gold text-white hover:text-cafe-gold transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Interactive Carousel container */}
            <div className="relative w-full max-w-5xl flex items-center justify-center py-12">
              
              {/* Prev Button */}
              <button
                onClick={() => handleIndexShift(-1)}
                className="absolute left-4 p-3 bg-white/5 border border-white/10 hover:border-cafe-gold rounded-full text-white hover:text-cafe-gold transition-all duration-300 z-10 hidden sm:block"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Big Image box */}
              <div className="relative max-h-[70vh] max-w-full overflow-hidden flex flex-col justify-center items-center">
                <motion.img
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  src={activeItem.url}
                  alt={activeItem.title}
                  className="max-h-[70vh] max-w-full object-contain border border-cafe-gold/20"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={() => handleIndexShift(1)}
                className="absolute right-4 p-3 bg-white/5 border border-white/10 hover:border-cafe-gold rounded-full text-white hover:text-cafe-gold transition-all duration-300 z-10 hidden sm:block"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div className="text-center max-w-lg mt-4">
              <h3 className="font-serif text-2xl sm:text-3xl text-cafe-crema uppercase tracking-wide">
                {activeItem.title}
              </h3>
              <p className="font-sans text-xs text-cafe-beige underline decoration-cafe-gold/30 mt-2 tracking-widest uppercase">
                Signature Aesthetic Section
              </p>
            </div>

            {/* Mobile Swipe / Tap Indicators */}
            <div className="flex gap-4 mt-8 sm:hidden">
              <button
                onClick={() => handleIndexShift(-1)}
                className="px-4 py-2 border border-white/10 text-xs font-mono tracking-widest uppercase text-cafe-crema hover:text-cafe-gold hover:border-cafe-gold"
              >
                ← Prev
              </button>
              <button
                onClick={() => handleIndexShift(1)}
                className="px-4 py-2 border border-white/10 text-xs font-mono tracking-widest uppercase text-cafe-crema hover:text-cafe-gold hover:border-cafe-gold"
              >
                Next →
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
