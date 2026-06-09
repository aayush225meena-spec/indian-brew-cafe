/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Coffee, Facebook, Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: <Facebook className="w-4 h-4" />, href: '#', label: 'Facebook' },
    { icon: <Instagram className="w-4 h-4" />, href: '#', label: 'Instagram' },
    { icon: <Twitter className="w-4 h-4" />, href: '#', label: 'Twitter' },
    { icon: <Youtube className="w-4 h-4" />, href: '#', label: 'Youtube' },
  ];

  const quickLinks = [
    { label: 'Ritual Home', href: '#hero' },
    { label: 'Our Story', href: '#about' },
    { label: 'Cold Coffees', href: '#cold-coffees' },
    { label: 'Artisanal Cakes', href: '#cakes' },
    { label: 'Grand Menu', href: '#menu' },
    { label: 'Visual Gallery', href: '#gallery' },
    { label: 'Contact Us', href: '#contact' },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-cafe-dark border-t border-cafe-gold/20 pt-16 pb-8 overflow-hidden">
      
      {/* Absolute Decorative Glow */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-cafe-gold/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full border border-cafe-gold/30 flex items-center justify-center bg-cafe-bean">
                <Coffee className="w-4.5 h-4.5 text-cafe-gold" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold tracking-wider text-cafe-crema text-md uppercase leading-none">
                  The Indian Brew
                </span>
                <span className="font-mono text-[80%] text-cafe-beige tracking-widest uppercase mt-0.5">
                  Premium Cafe
                </span>
              </div>
            </div>
            
            <p className="font-sans text-xs text-cafe-beige leading-relaxed tracking-wide font-light">
              Crafting cohesive sensory moments between premium handpicked Karnataka coffee beans and delicate morning bakes. Join us on Linking Road, Bandra West.
            </p>

            {/* Social Grid */}
            <div className="flex items-center gap-3">
              {socialLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  aria-label={link.label}
                  className="w-8 h-8 rounded-full border border-cafe-gold/20 hover:border-cafe-gold flex items-center justify-center text-cafe-warmbeige hover:text-cafe-dark hover:bg-cafe-gold transition-all duration-300"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Col */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-widest text-cafe-crema uppercase mb-6 border-b border-cafe-gold/10 pb-2">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {quickLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="font-sans text-xs text-cafe-beige hover:text-cafe-gold transition-colors duration-200 uppercase tracking-wider relative group py-0.5 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact details Col */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-widest text-cafe-crema uppercase mb-6 border-b border-cafe-gold/10 pb-2">
              Direct Contact
            </h4>
            <div className="space-y-4 font-sans text-xs text-cafe-beige tracking-wide leading-relaxed font-light">
              <p>
                Sensation Heights, Ground Floor, Linking Road, Bandra West, Mumbai, Maharashtra 400050, India.
              </p>
              <p className="font-mono font-bold text-cafe-gold text-xs">
                Line: +91 22 4589 1234
              </p>
              <p>
                Support Enquiries: concierge@theindianbrew.cafe
              </p>
            </div>
          </div>

          {/* Special Brand Badge note */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-widest text-cafe-crema uppercase mb-6 border-b border-cafe-gold/10 pb-2">
              Our Vision
            </h4>
            <div className="p-5 border border-cafe-gold/15 bg-cafe-dark/40 text-center relative group">
              <p className="font-serif italic text-xs text-cafe-gold leading-relaxed">
                "We cultivate happiness in every extraction. Sourced ethically, handpicked lovingly, brewed scientifically."
              </p>
              <p className="font-mono text-[9px] text-cafe-beige uppercase tracking-widest mt-3">
                Chikmagalur Plantation Co.
              </p>
            </div>
          </div>

        </div>

        {/* Divider line */}
        <div className="border-t border-cafe-gold/15 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] text-cafe-beige tracking-widest uppercase text-center sm:text-left font-light">
            © 2026 The Indian Brew Cafe. Hand-drawn with care. All Rights Reserved.
          </p>

          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 border border-cafe-gold/20 hover:border-cafe-gold font-mono text-[9px] text-cafe-gold uppercase tracking-widest hover:bg-cafe-gold hover:text-cafe-dark transition-all duration-300 cursor-pointer"
          >
            <span>Back to Summit</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
