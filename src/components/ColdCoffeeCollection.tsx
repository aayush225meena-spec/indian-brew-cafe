/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SIGNATURE_COFFEES } from '../data';
import { CoffeeCard } from '../types';
import { Sparkles, Star, Plus, Check, Clock, X, Heart, ShieldAlert } from 'lucide-react';
import { CardImageSlideshow } from './CardImageSlideshow';

export default function ColdCoffeeCollection() {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [detailsModal, setDetailsModal] = useState<CoffeeCard | null>(null);
  const [activeModalImage, setActiveModalImage] = useState<string | null>(null);
  const [likedBrews, setLikedBrews] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    setLikedBrews((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="cold-coffees" className="relative py-24 md:py-32 bg-gradient-to-b from-cafe-dark to-cafe-bean overflow-hidden">
      {/* Heavy liquid-brown and gold spotlights to simulate coffee atmosphere */}
      <div className="absolute top-[20%] left-[5%] w-[500px] h-[500px] rounded-full bg-cafe-beige/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[500px] h-[500px] rounded-full bg-cafe-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm border border-cafe-gold/20 bg-cafe-bean/60 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cafe-gold" />
            <span className="font-mono text-xs tracking-[0.25em] text-cafe-gold uppercase">Liquid Velvet</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-serif text-3xl sm:text-5xl text-cafe-crema font-bold tracking-tight mb-4"
          >
            Signature <span className="text-cafe-gold italic">Cold Coffees</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-cafe-beige tracking-wide leading-relaxed"
          >
            Six distinct cold masterpieces curated with triple-strained chilled Arabica espresso, heavy dairy emulsion, and sweet crystalline molasses.
          </motion.p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SIGNATURE_COFFEES.map((coffee, index) => {
            const isHovered = activeCard === coffee.id;
            const isLiked = !!likedBrews[coffee.id];

            return (
              <motion.div
                key={coffee.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 1, delay: index * 0.1 }}
                // Interactive Float Effect with custom delays per card:
                animate={{
                  y: isHovered ? -12 : [0, -8, 0],
                }}
                transition-duration="5s"
                style={{
                  animation: !isHovered ? `float ${5 + (index % 3) * 1.5}s ease-in-out infinite` : 'none',
                }}
                onMouseEnter={() => setActiveCard(coffee.id)}
                onMouseLeave={() => setActiveCard(null)}
                onClick={() => {
                  setDetailsModal(coffee);
                  setActiveModalImage(coffee.image);
                }}
                className="group relative cursor-pointer"
              >
                {/* Coffee Splash Backdrop Visual Effect */}
                <span
                  className="absolute inset-[15%] rounded-full blur-[45px] transition-all duration-700 opacity-0 group-hover:opacity-60 scale-75 group-hover:scale-125 z-0"
                  style={{
                    backgroundColor: coffee.splashColor,
                  }}
                />

                {/* Main Card Container */}
                <div className="relative z-10 h-full p-5 flex flex-col bg-cafe-bean/55 backdrop-blur-md border border-cafe-gold/15 group-hover:border-cafe-gold/50 rounded-none shadow-xl transition-all duration-500 overflow-hidden">
                  
                  {/* Card Header Media area */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden rounded-none mb-6">
                    <CardImageSlideshow
                      primaryImage={coffee.image}
                      secondaryImage={coffee.secondaryImage}
                      alt={coffee.name}
                      brightnessClass="brightness-[0.9]"
                    />
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-cafe-bean/90 via-transparent to-transparent opacity-80" />

                    {/* Premium badge indicator */}
                    {coffee.badge && (
                      <span className="absolute top-4 left-4 px-2.5 py-1 bg-cafe-gold/90 text-cafe-dark font-mono text-[9px] font-semibold tracking-widest uppercase rounded-sm shadow-md">
                        {coffee.badge}
                      </span>
                    )}

                    {/* Like heart toggle button */}
                    <button
                      onClick={(e) => toggleLike(coffee.id, e)}
                      className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center bg-cafe-dark/70 border border-white/10 hover:border-cafe-gold text-cafe-crema hover:text-cafe-gold transition-all duration-300"
                    >
                      <Heart className={`w-4 h-4 transition-colors ${isLiked ? 'fill-cafe-gold text-cafe-gold' : 'text-cafe-crema'}`} />
                    </button>
                  </div>

                  {/* Rating & Tag rows */}
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex gap-1">
                      {coffee.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 border border-cafe-gold/10 text-[9px] font-medium tracking-widest text-cafe-beige uppercase bg-cafe-dark/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-cafe-gold">
                      <Star className="w-3.5 h-3.5 fill-cafe-gold text-cafe-gold" />
                      <span className="font-mono text-xs font-semibold">{coffee.rating}</span>
                    </div>
                  </div>

                  {/* Coffee Header */}
                  <h3 className="font-serif font-bold text-xl sm:text-2xl text-cafe-crema group-hover:text-cafe-gold transition-colors duration-300 uppercase leading-none mb-3">
                    {coffee.name}
                  </h3>

                  {/* Short Description */}
                  <p className="font-sans text-xs text-cafe-beige leading-relaxed tracking-wide mb-6 flex-grow line-clamp-2 italic">
                    "{coffee.description}"
                  </p>

                  {/* Elegant bottom actions */}
                  <div className="pt-4 border-t border-cafe-gold/10 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-widest text-cafe-gold group-hover:text-cafe-crema uppercase transition-colors duration-300">
                      Signature Brew
                    </span>
                    <div className="w-8 h-8 rounded-full border border-cafe-gold/30 flex items-center justify-center group-hover:bg-cafe-gold group-hover:border-cafe-gold transition-all duration-500">
                      <Plus className="w-4 h-4 text-cafe-gold group-hover:text-cafe-dark transition-colors duration-300" />
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Craft Details Modal (Overlay popup when a coffee is clicked) */}
      <AnimatePresence>
        {detailsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailsModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-cafe-bean border-2 border-cafe-gold/30 rounded-none overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              {/* Image side */}
              <div className="relative w-full md:w-1/2 overflow-hidden aspect-[4/3] md:aspect-auto md:min-h-[400px] flex flex-col justify-end">
                <img
                  src={activeModalImage || detailsModal.image}
                  alt={detailsModal.name}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-cafe-bean via-transparent to-transparent opacity-90" />
                
                {detailsModal.badge && (
                  <span className="absolute top-4 left-4 px-2.5 py-1 bg-cafe-gold/90 text-cafe-dark font-mono text-[9px] font-semibold tracking-widest uppercase rounded-sm shadow-md z-10">
                    {detailsModal.badge}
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

              {/* Text Context side */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Close button */}
                  <button
                    onClick={() => setDetailsModal(null)}
                    className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-cafe-crema transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-[2px] text-cafe-gold">
                      <Star className="w-3.5 h-3.5 fill-cafe-gold text-cafe-gold" />
                      <span className="font-mono text-xs">{detailsModal.rating} (Food Critic Choice)</span>
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-2xl sm:text-3xl text-cafe-crema uppercase mb-3">
                    {detailsModal.name}
                  </h3>

                  <p className="font-sans text-xs text-cafe-gold tracking-widest uppercase font-semibold mb-4">
                    Signature Cold Draft series
                  </p>

                  <p className="font-sans text-sm text-cafe-beige leading-relaxed tracking-wide italic mb-6">
                    "{detailsModal.description}"
                  </p>

                  {/* Craft Process Description List */}
                  <div className="space-y-3.5 pt-4 border-t border-cafe-gold/10">
                    <div className="flex gap-3.5 items-start">
                      <Clock className="w-4 h-4 text-cafe-gold flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-mono text-[10px] text-cafe-crema uppercase tracking-widest mb-0.5">Infusion Period</h4>
                        <p className="text-[11px] text-cafe-beige leading-relaxed font-light">
                          Slow cold-strain extraction lasting 14 solid structural hours at extreme low temperatures.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3.5 items-start">
                      <Sparkles className="w-4 h-4 text-cafe-gold flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-mono text-[10px] text-cafe-crema uppercase tracking-widest mb-0.5">Pour Method</h4>
                        <p className="text-[11px] text-cafe-beige leading-relaxed font-light">
                          Aerated under pressurized noble gases to create high-density micro bubbles of milk cream.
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
                    Done Exploring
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
