/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RECOMMENDATIONS } from '../data';
import { Quote, ChevronLeft, ChevronRight, Star, MessagesSquare } from 'lucide-react';

export default function CustomerReviews() {
  const [currIndex, setCurrIndex] = useState(0);
  const [isAutoplayActive, setIsAutoplayActive] = useState(true);

  useEffect(() => {
    if (!isAutoplayActive) return;
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currIndex, isAutoplayActive]);

  const handleNext = () => {
    setCurrIndex((prev) => (prev === RECOMMENDATIONS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrIndex((prev) => (prev === 0 ? RECOMMENDATIONS.length - 1 : prev - 1));
  };

  const activeReview = RECOMMENDATIONS[currIndex];

  return (
    <section id="reviews" className="relative py-24 md:py-32 bg-cafe-dark overflow-hidden">
      {/* Decorative Overlays */}
      <div className="absolute top-[30%] left-[-15%] w-[450px] h-[450px] rounded-full bg-cafe-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[-15%] w-[400px] h-[400px] rounded-full bg-cafe-beige/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm border border-cafe-gold/20 bg-cafe-bean mb-4"
          >
            <MessagesSquare className="w-3.5 h-3.5 text-cafe-gold" />
            <span className="font-mono text-xs tracking-[0.25em] text-cafe-gold uppercase">Gourmet Critiques</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-serif text-3xl sm:text-5xl text-cafe-crema font-bold tracking-tight mb-4"
          >
            What Our <span className="text-cafe-gold italic">Patrons Say</span>
          </motion.h2>
        </div>

        {/* Testimonial Active Slider Box */}
        <div
          className="relative min-h-[360px] md:min-h-[320px] bg-cafe-bean/40 backdrop-blur-md border border-cafe-gold/15 p-8 md:p-14 flex flex-col justify-between shadow-2xl overflow-hidden"
          onMouseEnter={() => setIsAutoplayActive(false)}
          onMouseLeave={() => setIsAutoplayActive(true)}
        >
          {/* Big Quote background watermark */}
          <div className="absolute top-6 right-6 text-cafe-gold/5 transform translate-x-4 -translate-y-4">
            <Quote className="w-44 h-44 fill-current rotate-180" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative z-10 flex flex-col gap-6"
            >
              {/* Star Rating list */}
              <div className="flex gap-1.5 text-cafe-gold">
                {Array.from({ length: activeReview.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-cafe-gold text-cafe-gold" />
                ))}
              </div>

              {/* Review Text block */}
              <blockquote className="font-sans text-base sm:text-lg md:text-xl text-cafe-crema leading-relaxed tracking-wide font-light italic">
                "{activeReview.review}"
              </blockquote>

              {/* Author Row */}
              <div className="flex items-center gap-4 pt-6 border-t border-cafe-gold/10">
                {/* Avatar with luxury golden ring */}
                <div className="relative w-12 h-12 rounded-full border border-cafe-gold/35 overflow-hidden flex-shrink-0">
                  <img
                    src={activeReview.avatar}
                    alt={activeReview.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-cafe-crema uppercase tracking-wide">
                    {activeReview.name}
                  </h4>
                  <p className="font-sans text-xs text-cafe-beige font-light uppercase tracking-widest leading-none mt-1">
                    {activeReview.role} • <span className="text-cafe-gold/80 font-mono text-[10px]">{activeReview.date}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Arrows (Large Screen Absolute aligned) */}
          <div className="absolute bottom-10 right-10 flex items-center gap-2 z-20">
            <button
              onClick={handlePrev}
              className="p-2 border border-cafe-gold/25 hover:border-cafe-gold bg-cafe-dark/40 text-cafe-warmbeige hover:text-cafe-gold transition-colors duration-200 cursor-pointer"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 border border-cafe-gold/25 hover:border-cafe-gold bg-cafe-dark/40 text-cafe-warmbeige hover:text-cafe-gold transition-colors duration-200 cursor-pointer"
              aria-label="Next Review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slide Indicator mini dots */}
        <div className="flex justify-center gap-2 mt-8">
          {RECOMMENDATIONS.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrIndex(index)}
              className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                currIndex === index ? 'w-8 bg-cafe-gold' : 'w-2 bg-cafe-gold/20'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
