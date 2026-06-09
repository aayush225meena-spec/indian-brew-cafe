/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDown, Flame, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onVisitUs: () => void;
}

export default function Hero({ onExploreMenu, onVisitUs }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cafe-dark"
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop"
          alt="The Indian Brew Cafe Premium Interior"
          className="w-full h-full object-cover scale-[1.05] filter brightness-[0.35] contrast-[1.05]"
          style={{ transformOrigin: 'center center' }}
          referrerPolicy="no-referrer"
        />
        {/* Deep coffee color overlays & radial glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-cafe-dark via-cafe-dark/40 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#0f0a06_90%)] opacity-80" />
      </div>

      {/* Elegant Golden Particle Flare Accent */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-cafe-gold/10 blur-[80px] pointer-events-none mix-blend-color-dodge" />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center mt-20">
        
        {/* Small Premium Hook */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cafe-gold/30 bg-cafe-bean/80 backdrop-blur-md mb-8 shadow-inner shadow-cafe-gold/10"
        >
          <Flame className="w-3.5 h-3.5 text-cafe-gold animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-cafe-crema uppercase">
            ESTD 2026 • Premium Indian Roast
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-6xl md:text-8xl text-cafe-crema font-bold leading-[1.1] tracking-tight text-center max-w-4xl"
        >
          Where Every Sip{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cafe-gold via-cafe-brightgold to-cafe-beige italic block mt-1 sm:inline sm:mt-0">
            Feels Like Home
          </span>
        </motion.h1>

        {/* Divider lines */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: '80px', opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
          className="h-[1.5px] bg-cafe-gold my-8"
        />

        {/* Hero Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
          className="font-sans text-base sm:text-xl text-cafe-warmbeige max-w-2xl font-light leading-relaxed tracking-wide"
        >
          Premium Coffee, Fresh Cakes, and Warm Conversations.
          <br className="hidden sm:inline" /> Handcrafted artisan beans slowly curated for an exquisite Indian sensory experience.
        </motion.p>

        {/* Interactive Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-4 mt-12 w-full sm:w-auto"
        >
          {/* CTA: Explore Menu */}
          <button
            onClick={onExploreMenu}
            className="group relative px-8 py-4 bg-cafe-gold text-cafe-dark hover:bg-cafe-brightgold font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-none transition-all duration-300 shadow-xl shadow-cafe-gold/10 overflow-hidden cursor-pointer flex items-center justify-center gap-1"
          >
            <span className="relative z-10">Explore Menu</span>
            <ArrowUpRight className="w-4 h-4 text-cafe-dark group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            <span className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
          </button>

          {/* CTA: Visit Us */}
          <button
            onClick={onVisitUs}
            className="group px-8 py-4 border border-cafe-gold/40 hover:border-cafe-gold bg-cafe-bean/50 hover:bg-cafe-roast text-cafe-gold hover:text-cafe-crema font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-none transition-all duration-300 cursor-pointer flex items-center justify-center gap-1"
          >
            <span>Visit Us</span>
          </button>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => {
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="font-mono text-[9px] tracking-[0.3em] text-cafe-beige uppercase">
          Reveal Ritual
        </span>
        <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-cafe-gold/20 bg-cafe-dark/60">
          <ArrowDown className="w-3.5 h-3.5 text-cafe-gold animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
