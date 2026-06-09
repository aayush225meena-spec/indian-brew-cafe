/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data';
import { Coffee, Cake, Sparkles, Zap, LucideIcon, HelpCircle } from 'lucide-react';

const iconLookup: Record<string, LucideIcon> = {
  Coffee: Coffee,
  Cake: Cake,
  Sparkles: Sparkles,
  Zap: Zap,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 md:py-32 bg-cafe-bean overflow-hidden border-b border-cafe-gold/10">
      {/* Decorative Ornaments */}
      <div className="absolute top-[40%] left-[-15%] w-[450px] h-[450px] rounded-full bg-cafe-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[400px] h-[400px] rounded-full bg-cafe-beige/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm border border-cafe-gold/20 bg-cafe-dark mb-4"
          >
            <HelpCircle className="w-3.5 h-3.5 text-cafe-gold" />
            <span className="font-mono text-xs tracking-[0.25em] text-cafe-gold uppercase">Distinction</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-serif text-3xl sm:text-5xl text-cafe-crema font-bold tracking-tight mb-4"
          >
            Why Choose <span className="text-cafe-gold italic">The Indian Brew</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-cafe-beige tracking-wide leading-relaxed"
          >
            Our core values shape your premium cafe experience. We prioritize artisanal ingredients, warm local hospitality, and architectural design precision.
          </motion.p>
        </div>

        {/* Dynamic Card Grid (4 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const IconComponent = iconLookup[item.iconName] || HelpCircle;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="group relative h-full bg-cafe-dark/30 hover:bg-cafe-dark/60 border border-cafe-gold/10 hover:border-cafe-gold transition-all duration-500 p-8 flex flex-col justify-between shadow-lg"
              >
                {/* Visual Accent Glow on Hover */}
                <div className="absolute top-[10%] left-[10%] w-16 h-16 rounded-full bg-cafe-gold/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  {/* Icon Area */}
                  <div className="w-12 h-12 rounded-sm border border-cafe-gold/30 flex items-center justify-center bg-cafe-bean mb-6 group-hover:bg-cafe-gold transition-all duration-500 shadow-md">
                    <IconComponent className="w-5 h-5 text-cafe-gold group-hover:text-cafe-dark group-hover:scale-110 transition-all duration-300" />
                  </div>

                  {/* Header */}
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-cafe-crema uppercase tracking-wide mb-3 group-hover:text-cafe-gold transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs text-cafe-beige leading-relaxed tracking-wide font-light">
                    {item.description}
                  </p>
                </div>

                {/* Corner highlight ticks */}
                <div className="absolute top-4 right-4 w-1.5 h-1.5 border-t border-r border-cafe-gold/40 group-hover:border-cafe-gold transition-all" />
                <div className="absolute bottom-4 left-4 w-1.5 h-1.5 border-b border-l border-cafe-gold/40 group-hover:border-cafe-gold transition-all" />
              </motion.div>
            );
          })}
        </div>

        {/* Decorative Grid of counters or metrics underneath */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-b border-cafe-gold/10 text-center bg-cafe-dark/10">
          <div>
            <span className="font-serif font-bold text-3xl sm:text-4xl text-cafe-gold">100%</span>
            <p className="font-mono text-[9px] tracking-widest text-cafe-beige uppercase mt-2">Organic Arabica</p>
          </div>
          <div>
            <span className="font-serif font-bold text-3xl sm:text-4xl text-cafe-gold">24+</span>
            <p className="font-mono text-[9px] tracking-widest text-cafe-beige uppercase mt-2">Specialty Brews</p>
          </div>
          <div>
            <span className="font-serif font-bold text-3xl sm:text-4xl text-cafe-gold">15+</span>
            <p className="font-mono text-[9px] tracking-widest text-cafe-beige uppercase mt-2">Awards Won</p>
          </div>
          <div>
            <span className="font-serif font-bold text-3xl sm:text-4xl text-cafe-gold">10K+</span>
            <p className="font-mono text-[9px] tracking-widest text-cafe-beige uppercase mt-2">Happy Customers</p>
          </div>
        </div>

      </div>
    </section>
  );
}
