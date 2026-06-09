/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, Compass, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Compass className="w-5 h-5 text-cafe-gold" />,
      title: 'Our Roots',
      description: 'Grown on multi-generational estates in Karnataka under towering shade trees, harvested with meticulous local care.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-cafe-gold" />,
      title: 'Our Craft',
      description: 'Slow-roasted over hickory embers, hand-pulled on high-pressure manual machines, and poured with pure artistic devotion.',
    },
    {
      icon: <Heart className="w-5 h-5 text-cafe-gold" />,
      title: 'Our Heart',
      description: 'Creating a beautiful third space where sweet conversations, rich cakes, and aromatic brews blend into permanent memories.',
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 bg-cafe-dark overflow-hidden border-t border-cafe-gold/10">
      {/* Absolute Decorative Glow Backdrop */}
      <div className="absolute top-[40%] right-[-10%] w-[450px] h-[450px] rounded-full bg-cafe-beige/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-15%] w-[400px] h-[400px] rounded-full bg-cafe-gold/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual Overlapping Imagery Cards */}
          <div className="col-span-1 lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="relative z-10 aspect-square w-full sm:w-[85%] rounded-md overflow-hidden border border-cafe-gold/25 group shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop"
                alt="Warming coffee brewing extraction"
                className="w-full h-full object-cover group-hover:scale-105 duration-700 ease-out brightness-[0.85]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cafe-dark/95 via-transparent to-transparent opacity-80" />
              
              {/* Overlay Label card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 glass-panel border border-cafe-gold/30 rounded-none">
                <p className="font-serif italic text-cafe-gold text-sm mb-1">Roasted In House</p>
                <h4 className="font-sans font-semibold text-lg text-cafe-crema tracking-wide uppercase">Western Ghats Arabica</h4>
              </div>
            </motion.div>

            {/* Small Decorator Overlapping Second Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
              className="absolute -right-4 -bottom-8 md:right-4 md:-bottom-12 z-20 hidden sm:block w-[55%] aspect-[4/5] overflow-hidden rounded-none border-2 border-cafe-dark shadow-2xl"
            >
              <div className="absolute inset-0 border border-cafe-gold/40 z-10 pointer-events-none" />
              <img
                src="https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1287&auto=format&fit=crop"
                alt="Chilled premium latte pour"
                className="w-full h-full object-cover brightness-[0.85]"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Geometric luxury shape underlay */}
            <div className="absolute -left-6 -top-6 w-32 h-32 border-l-2 border-t-2 border-cafe-gold/20 pointer-events-none" />
          </div>

          {/* Right Column: Narrative Storytelling & Counters */}
          <div className="col-span-1 lg:col-span-6 flex flex-col justify-center">
            
            {/* Tiny Label */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="w-12 h-[1px] bg-cafe-gold" />
              <span className="font-mono text-xs tracking-[0.3em] text-cafe-gold uppercase">
                Our Story
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-serif text-3xl sm:text-5xl text-cafe-crema font-bold tracking-tight mb-8"
            >
              Bridging Tradition <br />
              With Modern Boutique{' '}
              <span className="text-cafe-gold italic">Luxury</span>
            </motion.h2>

            {/* Body */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-sans text-cafe-warmbeige text-base font-light leading-relaxed tracking-wide space-y-6"
            >
              <p>
                The Indian Brew Cafe is born of a beautiful obsession: to redefine the narrative of Indian coffee culture. Deep in the misty cloud-forests of Chikmagalur, under tall teak trees, we handpick native single-origin beans, roasting them slowly to capture deep cocoa notes and rich spice undertones.
              </p>
              <p>
                But a perfect coffee demands a perfect companion. Every morning in our open glass bakery, master pastry chefs gather to craft delicate sponge layers, whisking organic butter, fresh orchard fruits, and dark Belgian cacao into artisanal cakes that dissolve on your palate like velvet.
              </p>
            </motion.div>

            {/* Value Highlights */}
            <div className="mt-12 space-y-6">
              {values.map((val, index) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className="flex gap-4 items-start"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-sm border border-cafe-gold/30 flex items-center justify-center bg-cafe-bean">
                    {val.icon}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-cafe-crema text-md tracking-wide mb-1 uppercase">
                      {val.title}
                    </h3>
                    <p className="font-sans text-xs text-cafe-beige leading-relaxed tracking-wide">
                      {val.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
