/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, MouseEvent } from 'react';
import { Coffee, Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Cold Brews', href: '#cold-coffees' },
    { label: 'Cakes', href: '#cakes' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Visit', href: '#contact' },
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        id="app-navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-cafe-dark/90 backdrop-blur-xl border-b border-cafe-gold/20 shadow-xl'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-2.5 group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-cafe-gold/30 bg-cafe-bean/80 group-hover:border-cafe-gold transition-colors duration-300">
              <Coffee className="w-5 h-5 text-cafe-gold group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute inset-0 rounded-full bg-cafe-gold/10 blur-md group-hover:opacity-100 opacity-0 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-semibold tracking-wider text-cafe-crema group-hover:text-cafe-gold transition-colors duration-300 text-lg sm:text-xl uppercase leading-none">
                The Indian Brew
              </span>
              <span className="font-mono text-[9px] text-cafe-beige tracking-[0.2em] uppercase mt-1">
                Premium Cafe
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="font-sans font-medium text-xs tracking-widest uppercase text-cafe-warmbeige hover:text-cafe-gold transition-colors duration-200 relative py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-cafe-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Reservation CTA Button (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onContactClick}
              className="px-5 py-2.5 rounded-sm border border-cafe-gold/50 hover:border-cafe-gold bg-cafe-bean/40 hover:bg-cafe-gold hover:text-cafe-dark font-sans text-xs font-semibold tracking-widest uppercase text-cafe-gold transition-all duration-300 shadow-lg shadow-cafe-gold/5"
            >
              Book Table
            </button>
          </div>

          {/* Mobile Menu Icon Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md border border-cafe-gold/20 text-cafe-crema hover:text-cafe-gold transition-colors duration-200 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-cafe-dark/95 backdrop-blur-2xl transition-all duration-500 lg:hidden flex flex-col justify-center items-center ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-6 text-center max-w-sm px-6">
          <div className="flex flex-col items-center mb-6">
            <div className="w-12 h-12 rounded-full border border-cafe-gold/30 flex items-center justify-center bg-transparent mb-3">
              <Coffee className="w-6 h-6 text-cafe-gold" />
            </div>
            <h2 className="font-serif text-2xl tracking-wider text-cafe-crema uppercase">
              The Indian Brew
            </h2>
            <p className="text-xs text-cafe-beige font-mono uppercase tracking-widest mt-1">
              Exquisite Sensory Ritual
            </p>
          </div>

          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="font-sans text-sm font-semibold tracking-widest uppercase text-cafe-crema hover:text-cafe-gold transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}

          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onContactClick();
            }}
            className="mt-4 px-6 py-3 rounded-none border border-cafe-gold/50 bg-cafe-bean text-cafe-gold font-sans text-xs font-semibold tracking-widest uppercase hover:bg-cafe-gold hover:text-cafe-dark transition-all duration-300 shadow-md"
          >
            Book Table
          </button>
        </div>
      </div>
    </>
  );
}
