/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ColdCoffeeCollection from './components/ColdCoffeeCollection';
import CakesCollection from './components/CakesCollection';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import WhyChooseUs from './components/WhyChooseUs';
import CustomerReviews from './components/CustomerReviews';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  // Global luxury greeting log inside console
  useEffect(() => {
    console.log(
      '%c The Indian Brew Cafe %c Luxury Coffee & Patisserie Ritual ',
      'color: #0f0a06; background: #d4af37; padding:5px 10px; font-family:serif; font-weight: bold; font-size: 14px;',
      'color: #ede4dc; background: #1a100a; padding:5px 10px; font-family:sans-serif; font-size: 12px;'
    );
  }, []);

  const handleScrollToContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToMenu = () => {
    const menuElement = document.getElementById('menu');
    if (menuElement) {
      menuElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="cafe-app-root" className="min-h-screen bg-cafe-dark text-cafe-crema overflow-x-hidden font-sans selection:bg-cafe-gold selection:text-cafe-dark">
      {/* Top Ambient glow effect on screens */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-cafe-gold/5 to-transparent pointer-events-none z-10" />

      {/* Luxury Navbar */}
      <Navbar onContactClick={handleScrollToContact} />

      {/* Main Sections */}
      <main>
        {/* Section 1: Hero */}
        <Hero onExploreMenu={handleScrollToMenu} onVisitUs={handleScrollToContact} />

        {/* Section 2: About Cafe */}
        <About />

        {/* Section 3: Signature Cold Coffee Collection */}
        <ColdCoffeeCollection />

        {/* Section 4: Cake & Dessert Collection */}
        <CakesCollection />

        {/* Section 5: Menu Section */}
        <MenuSection />

        {/* Section 6: Gallery Section */}
        <GallerySection />

        {/* Section 7: Why Choose Us */}
        <WhyChooseUs />

        {/* Section 8: Customer Reviews */}
        <CustomerReviews />

        {/* Section 9: Contact Section */}
        <ContactSection />
      </main>

      {/* Section 10: Footer */}
      <Footer />
    </div>
  );
}
