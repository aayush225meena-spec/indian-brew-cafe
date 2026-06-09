/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_CATEGORIES } from '../data';
import { Sparkles, Trophy, Coffee, ChefHat, Layers } from 'lucide-react';

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const tabs = [
    { id: 'all', label: 'All Rituals', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'coffee', label: 'Coffee Brews', icon: <Coffee className="w-3.5 h-3.5" /> },
    { id: 'tea', label: 'Darjeeling Tea', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'snacks', label: 'Savory Snacks', icon: <Trophy className="w-3.5 h-3.5" /> },
    { id: 'desserts', label: 'Desserts', icon: <ChefHat className="w-3.5 h-3.5" /> },
  ];

  const filteredCategories = activeTab === 'all' 
    ? MENU_CATEGORIES 
    : MENU_CATEGORIES.filter(cat => cat.id === activeTab);

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-cafe-bean overflow-hidden">
      {/* Decorative Overlays */}
      <div className="absolute top-[30%] left-[-15%] w-[450px] h-[450px] rounded-full bg-cafe-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[-15%] w-[400px] h-[400px] rounded-full bg-cafe-beige/5 blur-[100px] pointer-events-none" />

      {/* Golden Frame Border accents representing luxury bistro menu style */}
      <div className="absolute top-12 left-12 right-12 bottom-12 border border-cafe-gold/5 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm border border-cafe-gold/20 bg-cafe-dark mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cafe-gold" />
            <span className="font-mono text-xs tracking-[0.25em] text-cafe-gold uppercase">Culinary Script</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-serif text-3xl sm:text-5xl text-cafe-crema font-bold tracking-tight mb-4"
          >
            The Grand <span className="text-cafe-gold italic">Specialty Menu</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-sans text-xs sm:text-sm text-cafe-beige tracking-wide leading-relaxed"
          >
            A pure catalog of sensory excellence. Each beverage and bite has been curated for perfect aroma and delicate texture. No prices, purely premium taste.
          </motion.p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-3.5 mb-16">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 border text-xs font-mono tracking-widest uppercase transition-all duration-300 rounded-none cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-cafe-gold border-cafe-gold text-cafe-dark font-semibold'
                  : 'bg-cafe-dark/40 border-cafe-gold/20 text-cafe-warmbeige hover:text-cafe-gold hover:border-cafe-gold'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Menu Listings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8 }}
                className="p-8 bg-cafe-dark/40 backdrop-blur-md border border-cafe-gold/10 hover:border-cafe-gold/25 transition-all duration-300 shadow-xl"
              >
                {/* Category Header */}
                <div className="mb-8 border-b border-cafe-gold/20 pb-4">
                  <h3 className="font-serif font-bold text-2xl text-cafe-gold uppercase tracking-wide">
                    {category.title}
                  </h3>
                  <p className="font-sans text-xs text-cafe-beige leading-relaxed tracking-wide mt-2">
                    {category.subtitle}
                  </p>
                </div>

                {/* Items in Category */}
                <div className="space-y-6">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex flex-col justify-between p-3 rounded-none hover:bg-cafe-bean/30 transition-colors duration-300"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-lg text-cafe-crema group-hover:text-cafe-gold transition-colors duration-200 uppercase tracking-wide">
                            {item.name}
                          </h4>
                          {item.isPopular && (
                            <span className="px-1.5 py-0.5 bg-cafe-gold/10 border border-cafe-gold/30 text-[8px] font-mono font-semibold tracking-wider text-cafe-gold uppercase">
                              Signature
                            </span>
                          )}
                          {item.isNew && (
                            <span className="px-1.5 py-0.5 bg-cafe-beige/10 border border-cafe-beige/30 text-[8px] font-mono font-semibold tracking-wider text-cafe-beige uppercase">
                              New Draft
                            </span>
                          )}
                        </div>
                        {/* Elegant luxury dotted connector line instead of prices */}
                        <div className="flex-grow border-b border-dotted border-cafe-gold/20 mx-4 h-1 group-hover:border-cafe-gold/40 transition-colors" />
                        <div className="font-mono text-xs text-cafe-gold/80 italic group-hover:text-cafe-gold uppercase tracking-widest">
                          ★ Premium
                        </div>
                      </div>
                      
                      {/* Short aesthetic ingredient description */}
                      <p className="font-sans text-xs text-cafe-beige leading-relaxed tracking-wide mt-1.5 font-light">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Note at bottom */}
        <div className="text-center mt-12 bg-cafe-dark/20 p-6 max-w-xl mx-auto border border-cafe-gold/10">
          <p className="font-serif italic text-xs text-cafe-beige tracking-wide">
            "We grind our coffee beans custom for each cup and cook our sauces fresh using organic molasses. Please notify our concierge team of any specific dietary sensitivities prior to placing your orders."
          </p>
        </div>

      </div>
    </section>
  );
}
