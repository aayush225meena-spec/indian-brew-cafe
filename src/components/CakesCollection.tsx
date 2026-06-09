/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SIGNATURE_CAKES } from '../data';
import { CakeCard } from '../types';
import { Sparkles, Star, ArrowUpRight, Check, X, Compass, Clock } from 'lucide-react';
import { CardImageSlideshow } from './CardImageSlideshow';

export default function CakesCollection() {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [detailsModal, setDetailsModal] = useState<CakeCard | null>(null);
  const [activeModalImage, setActiveModalImage] = useState<string | null>(null);

  return (
    <section id="cakes" className="relative py-24 md:py-32 bg-cafe-dark overflow-hidden border-t border-b border-cafe-gold/10">
      {/* Absolute Decorative Ambient Lights */}
      <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] rounded-full bg-cafe-beige/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[450px] h-[450px] rounded-full bg-cafe-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm border border-cafe-gold/20 bg-cafe-bean/80 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cafe-gold" />
            <span className="font-mono text-xs tracking-[0.25em] text-cafe-gold uppercase">Gourmet Patisserie</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-serif text-3xl sm:text-5xl text-cafe-crema font-bold tracking-tight mb-4"
          >
            Artisanal <span className="text-cafe-gold italic">Cake & Dessert</span> Collection
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-cafe-beige tracking-wide leading-relaxed"
          >
            Indulge in sweet luxury. Handcrafted baked structures, fresh whipped dairy layers, and golden syrup coatings, created freshly at first light.
          </motion.p>
        </div>

        {/* Cakes Grid (6 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SIGNATURE_CAKES.map((cake, index) => {
            const isHovered = activeCard === cake.id;

            return (
              <motion.div
                key={cake.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 1, delay: index * 0.1 }}
                onMouseEnter={() => setActiveCard(cake.id)}
                onMouseLeave={() => setActiveCard(null)}
                onClick={() => {
                  setDetailsModal(cake);
                  setActiveModalImage(cake.image);
                }}
                className="group relative cursor-pointer"
              >
                {/* Border glowing wrapper */}
                <div className="absolute inset-0 bg-gradient-to-r from-cafe-gold/20 via-transparent to-cafe-beige/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-none -m-[1px]" />

                {/* Card Main Block */}
                <div className="relative h-full bg-cafe-bean/40 hover:bg-cafe-bean/70 backdrop-blur-sm border border-cafe-gold/15 group-hover:border-cafe-gold transition-all duration-500 overflow-hidden p-0 flex flex-col justify-between shadow-lg">
                  
                  {/* Image container with custom heights */}
                  <div className="relative w-full aspect-square overflow-hidden mb-6">
                    <CardImageSlideshow
                      primaryImage={cake.image}
                      secondaryImage={cake.secondaryImage}
                      alt={cake.name}
                      brightnessClass="brightness-[0.85]"
                    />
                    
                    {/* Hover gold layer */}
                    <div className="absolute inset-0 bg-cafe-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-cafe-gold border border-cafe-gold flex items-center justify-center scale-90 group-hover:scale-100 transition-all duration-500 shadow-xl shadow-cafe-gold/25">
                        <ArrowUpRight className="w-5 h-5 text-cafe-dark" />
                      </div>
                    </div>

                    {/* Highly curated highlight badge */}
                    {cake.highlight && (
                      <span className="absolute bottom-4 left-4 px-2.5 py-1 bg-cafe-dark/85 text-cafe-gold border border-cafe-gold/20 font-mono text-[9px] font-semibold tracking-widest uppercase rounded-none shadow-md">
                        {cake.highlight}
                      </span>
                    )}

                    {/* Star rating tag */}
                    <div className="absolute top-4 right-4 px-2 py-1 bg-cafe-dark/60 backdrop-blur-md rounded-none flex items-center gap-1">
                      <Star className="w-3 fill-cafe-gold text-cafe-gold" />
                      <span className="font-mono text-[10px] text-cafe-crema font-semibold">{cake.rating}</span>
                    </div>
                  </div>

                  {/* Info details */}
                  <div className="px-6 pb-6 flex-grow flex flex-col">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {cake.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 border border-cafe-gold/10 text-[9px] tracking-widest text-cafe-beige bg-cafe-dark/20 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 className="font-serif font-bold text-xl sm:text-2xl text-cafe-crema group-hover:text-cafe-gold transition-colors duration-300 uppercase leading-snug mb-2">
                      {cake.name}
                    </h3>

                    {/* Text description */}
                    <p className="font-sans text-xs text-cafe-beige tracking-wide leading-relaxed flex-grow line-clamp-3 mb-6">
                      {cake.description}
                    </p>

                    {/* CTA link visual alignment */}
                    <div className="pt-4 border-t border-cafe-gold/10 flex items-center justify-between text-xs font-mono tracking-widest text-cafe-gold uppercase group-hover:text-cafe-crema transition-colors">
                      <span>Bake Recipe Notes</span>
                      <span className="text-[10px] opacity-60 group-hover:opacity-100 transition-opacity">View Details →</span>
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bakery Details Modal (Overlay popup when a cake is clicked) */}
      <AnimatePresence>
        {detailsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailsModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-cafe-bean border-2 border-cafe-gold/30 rounded-none overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              {/* Media area */}
              <div className="relative w-full md:w-1/2 overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[400px] flex flex-col justify-end">
                <img
                  src={activeModalImage || detailsModal.image}
                  alt={detailsModal.name}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-cafe-bean via-transparent to-transparent opacity-90" />
                
                {detailsModal.highlight && (
                  <span className="absolute top-4 left-4 px-2.5 py-1 bg-cafe-gold/90 text-cafe-dark font-mono text-[9px] font-semibold tracking-widest uppercase rounded-sm shadow-md z-10">
                    {detailsModal.highlight}
                  </span>
                )}

                {/* Multiple Images Selector thumbnails in Modal overlay */}
                {detailsModal.secondaryImage && (
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex gap-2 justify-center md:justify-start">
                    <button
                      onClick={() => setActiveModalImage(detailsModal.image)}
                      className={`w-10 h-10 border-2 overflow-hidden transition-all duration-300 ${
                        (activeModalImage || detailsModal.image) === detailsModal.image
                          ? 'border-cafe-gold scale-105'
                          : 'border-white/10 hover:border-white/40 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={detailsModal.image}
                        alt="Primary view"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                    <button
                      onClick={() => setActiveModalImage(detailsModal.secondaryImage!)}
                      className={`w-10 h-10 border-2 overflow-hidden transition-all duration-300 ${
                        activeModalImage === detailsModal.secondaryImage
                          ? 'border-cafe-gold scale-105'
                          : 'border-white/10 hover:border-white/40 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={detailsModal.secondaryImage}
                        alt="Secondary view"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  </div>
                )}
              </div>

              {/* Text area */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Close trigger */}
                  <button
                    onClick={() => setDetailsModal(null)}
                    className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-cafe-crema transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-[2px] text-cafe-gold">
                      <Star className="w-3.5 h-3.5 fill-cafe-gold text-cafe-gold" />
                      <span className="font-mono text-xs">{detailsModal.rating} (Pastry Award Standard)</span>
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-2xl sm:text-3xl text-cafe-crema uppercase mb-3">
                    {detailsModal.name}
                  </h3>

                  <p className="font-sans text-xs text-cafe-gold tracking-widest uppercase font-semibold mb-4">
                    Daily Patisserie Ritual
                  </p>

                  <p className="font-sans text-sm text-cafe-beige leading-relaxed tracking-wide italic mb-6">
                    "{detailsModal.description}"
                  </p>

                  {/* Craft baking variables details */}
                  <div className="space-y-3.5 pt-4 border-t border-cafe-gold/10">
                    <div className="flex gap-3.5 items-start">
                      <Compass className="w-4 h-4 text-cafe-gold flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-mono text-[10px] text-cafe-crema uppercase tracking-widest mb-0.5">Finest Flour Sourcing</h4>
                        <p className="text-[11px] text-cafe-beige leading-relaxed font-light">
                          Our flours are stone-ground organically and refined perfectly to lock in continuous cellular moisture.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3.5 items-start">
                      <Clock className="w-4 h-4 text-cafe-gold flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-mono text-[10px] text-cafe-crema uppercase tracking-widest mb-0.5">Bake Temperature</h4>
                        <p className="text-[11px] text-cafe-beige leading-relaxed font-light">
                          Baked inside dual-zoned ovens with micro-steam injectors at 165°C to form that flawless glossy crust.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => setDetailsModal(null)}
                    className="w-full py-3 bg-cafe-gold hover:bg-cafe-brightgold text-cafe-dark font-sans text-xs font-bold tracking-widest uppercase transition-colors"
                  >
                    Done Reading
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
