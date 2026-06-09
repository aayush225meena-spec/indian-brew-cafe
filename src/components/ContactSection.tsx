/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CONTACT_INFO } from '../data';
import { MapPin, Phone, Mail, Clock, Calendar, Users, Send, CheckCircle2, Coffee } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [note, setNote] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !date || !time) return;

    setIsLoading(true);
    // Simulate luxury API booking response
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setGuests('2');
    setDate('');
    setTime('');
    setNote('');
    setIsSuccess(false);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-gradient-to-b from-cafe-dark to-cafe-bean overflow-hidden border-t border-cafe-gold/10">
      {/* Decorative Overlays */}
      <div className="absolute top-[30%] left-[-15%] w-[450px] h-[450px] rounded-full bg-cafe-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[400px] h-[400px] rounded-full bg-cafe-beige/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Editorial Contact Cards & Opening Hours */}
          <div className="col-span-1 lg:col-span-5 space-y-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-12 h-[1px] bg-cafe-gold" />
                <span className="font-mono text-xs tracking-[0.3em] text-cafe-gold uppercase">
                  Visit Us
                </span>
              </div>
              
              <h2 className="font-serif text-3xl sm:text-5xl text-cafe-crema font-bold tracking-tight mb-6">
                Let Us Raise <br /> Your Coffee Standards
              </h2>
              
              <p className="font-sans text-xs sm:text-sm text-cafe-beige leading-relaxed tracking-wide font-light">
                Drop by to witness the exquisite roasting sequence firsthand, discover seasonal cake listings, or simply sink into deep cozy conversations.
              </p>
            </div>

            {/* Direct Details Grid */}
            <div className="space-y-6">
              <div className="flex gap-4 items-start p-5 bg-cafe-dark/30 border border-cafe-gold/10 hover:border-cafe-gold/30 transition-colors">
                <div className="flex-shrink-0 w-10 h-10 rounded-sm border border-cafe-gold/20 flex items-center justify-center bg-cafe-bean">
                  <MapPin className="w-4 h-4 text-cafe-gold" />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] tracking-widest text-cafe-gold uppercase mb-1">Our Location Address</h4>
                  <p className="font-sans text-xs text-cafe-crema leading-relaxed tracking-wide font-medium">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex gap-4 items-start p-5 bg-cafe-dark/30 border border-cafe-gold/10 hover:border-cafe-gold/30 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-sm border border-cafe-gold/20 flex items-center justify-center bg-cafe-bean">
                    <Phone className="w-4 h-4 text-cafe-gold" />
                  </div>
                  <div>
                    <h4 className="font-mono text-[10px] tracking-widest text-cafe-gold uppercase mb-1">Direct Line</h4>
                    <p className="font-sans text-xs text-cafe-crema font-bold tracking-wide">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-5 bg-cafe-dark/30 border border-cafe-gold/10 hover:border-cafe-gold/30 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-sm border border-cafe-gold/20 flex items-center justify-center bg-cafe-bean">
                    <Mail className="w-4 h-4 text-cafe-gold" />
                  </div>
                  <div>
                    <h4 className="font-mono text-[10px] tracking-widest text-cafe-gold uppercase mb-1">Email Concerns</h4>
                    <p className="font-sans text-xs text-cafe-crema font-bold tracking-wide break-all">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours list */}
            <div className="p-8 bg-cafe-dark/40 border border-cafe-gold/10">
              <div className="flex items-center gap-2 mb-6 border-b border-cafe-gold/10 pb-4">
                <Clock className="w-4 h-4 text-cafe-gold" />
                <h3 className="font-serif font-bold text-lg text-cafe-crema uppercase tracking-widest">
                  Opening Hours
                </h3>
              </div>
              
              <div className="space-y-4">
                {CONTACT_INFO.hours.map((hour, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs pb-3 border-b border-cafe-gold/5 last:border-b-0 last:pb-0">
                    <span className="font-sans font-medium text-cafe-warmbeige tracking-wide">{hour.days}</span>
                    <span className="font-mono font-bold text-cafe-gold tracking-wider">{hour.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Tabular Reservation / Inquiry Form */}
          <div className="col-span-1 lg:col-span-7 bg-cafe-dark/30 border border-cafe-gold/15 p-8 md:p-12 shadow-2xl relative">
            <div className="absolute top-4 right-4 z-0 text-cafe-gold/5 pointer-events-none">
              <Coffee className="w-32 h-32" />
            </div>

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative z-10 space-y-6"
                >
                  <div className="border-b border-cafe-gold/10 pb-4 mb-6">
                    <h3 className="font-serif font-bold text-2xl text-cafe-crema uppercase tracking-wide">
                      Reserve A Cozy Table
                    </h3>
                    <p className="font-sans text-xs text-cafe-beige tracking-wide mt-1 leading-relaxed">
                      Secure premium window seating, quiet library rooms, or active roasting bar seats instantly. No costs required.
                    </p>
                  </div>

                  {/* Name field */}
                  <div>
                    <label className="block font-mono text-[10px] text-cafe-gold uppercase tracking-widest mb-2" htmlFor="name">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Kabir Mukherjee"
                      className="w-full px-4 py-3 bg-cafe-dark/50 border border-cafe-gold/20 text-cafe-crema text-xs placeholder-cafe-beige/40 focus:border-cafe-gold focus:outline-none focus:ring-1 focus:ring-cafe-gold transition-all rounded-none"
                    />
                  </div>

                  {/* Email & Phone grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-[10px] text-cafe-gold uppercase tracking-widest mb-2" htmlFor="email">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. kabir@mail.com"
                        className="w-full px-4 py-3 bg-cafe-dark/50 border border-cafe-gold/20 text-cafe-crema text-xs placeholder-cafe-beige/40 focus:border-cafe-gold focus:outline-none focus:ring-1 focus:ring-cafe-gold transition-all rounded-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] text-cafe-gold uppercase tracking-widest mb-2" htmlFor="guests">
                        Party Size
                      </label>
                      <select
                        id="guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full px-4 py-3 bg-cafe-dark text-cafe-crema border border-cafe-gold/20 text-xs focus:border-cafe-gold focus:outline-none focus:ring-1 focus:ring-cafe-gold transition-all rounded-none"
                      >
                        <option value="1">1 Person (Quiet Spot)</option>
                        <option value="2">2 Persons (Bistro Table)</option>
                        <option value="4">4 Persons (Luxury Cozy Lounge)</option>
                        <option value="6">6+ Persons (The Roasting Room)</option>
                      </select>
                    </div>
                  </div>

                  {/* Date & Time grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-[10px] text-cafe-gold uppercase tracking-widest mb-2" htmlFor="date">
                        Reservation Date
                      </label>
                      <div className="relative">
                        <input
                          id="date"
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full px-4 py-3 bg-cafe-dark/50 border border-cafe-gold/20 text-cafe-crema text-xs focus:border-cafe-gold focus:outline-none focus:ring-1 focus:ring-cafe-gold transition-all rounded-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] text-cafe-gold uppercase tracking-widest mb-2" htmlFor="time">
                        Preferred Hour
                      </label>
                      <input
                        id="time"
                        type="time"
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full px-4 py-3 bg-cafe-dark/50 border border-cafe-gold/20 text-cafe-crema text-xs focus:border-cafe-gold focus:outline-none focus:ring-1 focus:ring-cafe-gold transition-all rounded-none"
                      />
                    </div>
                  </div>

                  {/* Note area */}
                  <div>
                    <label className="block font-mono text-[10px] text-cafe-gold uppercase tracking-widest mb-2" htmlFor="note">
                      Special requests or Dietary Sensitivities
                    </label>
                    <textarea
                      id="note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Let us know of any specific allergy tags or requested celebratory notes..."
                      className="w-full px-4 py-3 bg-cafe-dark/50 border border-cafe-gold/20 text-cafe-crema text-xs placeholder-cafe-beige/40 focus:border-cafe-gold focus:outline-none focus:ring-1 focus:ring-cafe-gold transition-all rounded-none resize-none"
                    />
                  </div>

                  {/* Action Submit */}
                  <div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 bg-cafe-gold hover:bg-cafe-brightgold disabled:bg-cafe-gold/50 text-cafe-dark font-sans text-xs font-bold tracking-[0.2em] uppercase rounded-none transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-cafe-dark border-t-transparent rounded-full animate-spin" />
                          <span>Verifying Host Slots...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Confirm Handcrafted Booking</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-cafe-gold/50 bg-cafe-bean flex items-center justify-center text-cafe-gold shadow-lg shadow-cafe-gold/10">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-2xl sm:text-3xl text-cafe-crema uppercase">
                      Reservation Successful!
                    </h3>
                    <p className="font-sans text-xs text-cafe-beige tracking-widest uppercase mt-1">
                      We've held slot for {guests} guests
                    </p>
                  </div>
                  <div className="p-4 bg-cafe-dark border border-cafe-gold/10 max-w-sm">
                    <p className="font-sans text-xs text-cafe-warmbeige font-light leading-relaxed">
                      Dear <span className="text-cafe-crema font-bold">{name}</span>, a warm spot at Linking Road, Bandra West is blocked for you on <span className="text-cafe-gold font-bold">{date}</span> at <span className="text-cafe-gold font-bold">{time}</span>. A greeting notification is sent to <span className="text-cafe-crema">{email}</span>.
                    </p>
                  </div>
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 border border-cafe-gold text-cafe-gold font-sans text-xs font-bold tracking-widest uppercase hover:bg-cafe-gold hover:text-cafe-dark transition-all duration-300 rounded-none cursor-pointer"
                  >
                    Hold Another Spot
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
