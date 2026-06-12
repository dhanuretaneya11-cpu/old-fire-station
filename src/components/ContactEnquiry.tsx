import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Coffee, Gift, ArrowRight, HeartHandshake, CheckCircle2, ShoppingBag } from 'lucide-react';

export default function ContactEnquiry() {
  const [step, setStep] = useState<number>(1);
  const [type, setType] = useState<'booking' | 'event' | 'sourdough'>('booking');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '2026-06-12',
    time: '12:00',
    guests: '2',
    notes: '',
    product: 'Seeded Wild Sourdough Loaf'
  });

  const handleNext = () => {
    if (step === 1) setStep(2);
  };

  const handlePrev = () => {
    if (step === 2) setStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '2026-06-12',
      time: '12:00',
      guests: '2',
      notes: '',
      product: 'Seeded Wild Sourdough Loaf'
    });
    setStep(1);
  };

  return (
    <div id="enquiry-contact-widget" className="bg-[#F9F7F2] border-2 border-brand-dark rounded-none p-6 shadow-[6px_6px_0px_0px_#1A1A1A] max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <h3 className="font-display font-black text-xl text-brand-dark flex items-center justify-center gap-2 uppercase tracking-tight">
          <HeartHandshake className="w-5 h-5 text-brand-red stroke-[2.5]" />
          Enquiry & Booking Desk
        </h3>
        <p className="font-mono text-xxs text-brand-dark uppercase tracking-widest mt-1 opacity-70">Select table bookings, event spaces, or sourdough collection</p>
      </div>

      {/* Step Indicator */}
      {step < 3 && (
        <div className="flex justify-center items-center gap-1.5 mb-8">
          <div className={`h-2.5 transition-all duration-300 rounded-none border-2 border-brand-dark ${step === 1 ? 'w-10 bg-brand-red' : 'w-3.5 bg-brand-dark/20'}`}></div>
          <div className={`h-2.5 transition-all duration-300 rounded-none border-2 border-brand-dark ${step === 2 ? 'w-10 bg-brand-red' : 'w-3.5 bg-brand-dark/20'}`}></div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-6"
          >
            {/* Type selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setType('booking')}
                className={`p-4 rounded-none border-2 text-left transition-all ${
                  type === 'booking'
                    ? 'bg-brand-dark text-[#F9F7F2] border-brand-dark shadow-[4px_4px_0px_0px_#B91C1C]'
                    : 'bg-[#F9F7F2] border-brand-dark/60 text-brand-dark hover:border-brand-dark hover:bg-brand-dark/5'
                }`}
              >
                <Coffee className={`w-5 h-5 mb-2.5 ${type === 'booking' ? 'text-brand-red' : 'text-brand-dark/60'}`} />
                <h4 className="font-display font-black uppercase text-xs tracking-wider">Table Booking</h4>
                <p className={`font-sans text-[11px] mt-1 ${type === 'booking' ? 'text-white/80' : 'text-brand-dark/70'}`}>Breakfast & Lunch slots in our converted station</p>
              </button>

              <button
                type="button"
                onClick={() => setType('event')}
                className={`p-4 rounded-none border-2 text-left transition-all ${
                  type === 'event'
                    ? 'bg-brand-dark text-[#F9F7F2] border-brand-dark shadow-[4px_4px_0px_0px_#B91C1C]'
                    : 'bg-[#F9F7F2] border-brand-dark/60 text-brand-dark hover:border-brand-dark hover:bg-brand-dark/5'
                }`}
              >
                <Gift className={`w-5 h-5 mb-2.5 ${type === 'event' ? 'text-brand-red' : 'text-brand-dark/60'}`} />
                <h4 className="font-display font-black uppercase text-xs tracking-wider">Event Gathering</h4>
                <p className={`font-sans text-[11px] mt-1 ${type === 'event' ? 'text-white/80' : 'text-brand-dark/70'}`}>Micro-brewery rentals or University of Salford talks</p>
              </button>

              <button
                type="button"
                onClick={() => setType('sourdough')}
                className={`p-4 rounded-none border-2 text-left transition-all ${
                  type === 'sourdough'
                    ? 'bg-brand-dark text-[#F9F7F2] border-brand-dark shadow-[4px_4px_0px_0px_#B91C1C]'
                    : 'bg-[#F9F7F2] border-brand-dark/60 text-brand-dark hover:border-brand-dark hover:bg-brand-dark/5'
                }`}
              >
                <ShoppingBag className={`w-5 h-5 mb-2.5 ${type === 'sourdough' ? 'text-brand-red' : 'text-brand-dark/60'}`} />
                <h4 className="font-display font-black uppercase text-xs tracking-wider">Bakery Pre-order</h4>
                <p className={`font-sans text-[11px] mt-1 ${type === 'sourdough' ? 'text-white/80' : 'text-brand-dark/70'}`}>Reserve fresh sourdough breads and morning pastries</p>
              </button>
            </div>

            {/* Dynamic fields based on type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {type === 'sourdough' ? (
                <div className="space-y-1 md:col-span-2">
                  <label className="font-mono text-[10px] text-brand-dark uppercase tracking-widest font-black block">Artisan Loaf Selector</label>
                  <select
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    className="w-full bg-[#F9F7F2] border-2 border-brand-dark px-3 py-2 text-xs text-brand-dark font-black rounded-none focus:outline-none focus:border-brand-red"
                  >
                    <option value="Seeded Wild Sourdough Loaf">Seeded Wild Sourdough Loaf (£4.20) - Baked Fresh Today</option>
                    <option value="Classic Salford Country Sourdough">Classic Salford Country Sourdough (£3.85) - Dynamic open crumb</option>
                    <option value="Dark Beer Malt Sourdough">Dark Beer Malt Sourdough (£4.50) - Infused with Lark Hill stout malt</option>
                    <option value="House Cardamom Bun (Box of 4)">House Cardamom Bun (Box of 4) (£9.00)</option>
                  </select>
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-brand-dark uppercase tracking-widest font-black block">
                    {type === 'event' ? 'Approximate Attendance' : 'Party Size'}
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-2.5 w-4 h-4 text-brand-dark/70" />
                    <input
                      type="number"
                      min="1"
                      max={type === 'event' ? '120' : '15'}
                      required
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full bg-[#F9F7F2] border-2 border-brand-dark pl-9 pr-3 py-2 text-xs text-brand-dark font-black rounded-none focus:outline-none focus:border-brand-red"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="font-mono text-[10px] text-brand-dark uppercase tracking-widest font-black block">
                  {type === 'sourdough' ? 'Collection Date' : 'Preferred Date'}
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-brand-dark/70" />
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-[#F9F7F2] border-2 border-brand-dark pl-9 pr-3 py-2 text-xs text-brand-dark font-black rounded-none focus:outline-none focus:border-brand-red font-mono"
                  />
                </div>
              </div>

              {type !== 'sourdough' && (
                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-brand-dark uppercase tracking-widest font-black block">Time Slot</label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-[#F9F7F2] border-2 border-brand-dark px-3 py-2 text-xs text-brand-dark font-black rounded-none focus:outline-none focus:border-brand-red font-mono"
                  />
                  <span className="font-mono text-[9px] uppercase font-bold text-brand-dark/60 block mt-1">Tue-Wed 8:00 - 16:00, Thu-Fri until 21:00, Sat until 16:00</span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="w-full bg-[#B91C1C] hover:bg-brand-red text-white border-2 border-brand-dark font-display font-black text-xs py-2.5 uppercase tracking-wider transition shadow-[2px_2px_0px_0px_#1A1A1A] rounded-none cursor-pointer flex items-center justify-center gap-1.5"
            >
              Continue to Details <ArrowRight className="w-4 h-4 stroke-[3]" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-5"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-brand-dark uppercase tracking-widest font-black block">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rachel Adams"
                    className="w-full bg-[#F9F7F2] border-2 border-brand-dark text-brand-dark font-black placeholder-brand-dark/40 px-3 py-2 text-xs focus:outline-none focus:border-brand-red rounded-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-brand-dark uppercase tracking-widest font-black block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="rachel@salford.ac.uk"
                    className="w-full bg-[#F9F7F2] border-2 border-brand-dark text-brand-dark font-black placeholder-brand-dark/40 px-3 py-2 text-xs focus:outline-none focus:border-brand-red rounded-none font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-brand-dark uppercase tracking-widest font-black block">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 07123 456789"
                    className="w-full bg-[#F9F7F2] border-2 border-brand-dark text-brand-dark font-black placeholder-brand-dark/40 px-3 py-2 text-xs focus:outline-none focus:border-brand-red rounded-none font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-brand-dark tracking-widest uppercase font-black block">Dietary & Custom Notes</label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Dog space required, celebrating a graduation!"
                    className="w-full bg-[#F9F7F2] border-2 border-brand-dark text-brand-dark font-black placeholder-brand-dark/40 px-3 py-2 text-xs focus:outline-none focus:border-brand-red rounded-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex-1 bg-transparent border-2 border-brand-dark text-brand-dark font-display font-black text-xs py-2 px-4 rounded-none hover:bg-brand-dark/5 transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-2 bg-[#B91C1C] hover:bg-brand-red text-white border-2 border-brand-dark font-display font-black text-xs py-2 px-4 rounded-none transition shadow-[2px_2px_0px_0px_#1A1A1A] cursor-pointer"
                >
                  Send Enquiry
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6 space-y-4"
          >
            <div className="h-12 w-12 border-2 border-brand-red bg-brand-red text-white flex items-center justify-center mx-auto rounded-none">
              <CheckCircle2 className="w-6 h-6 stroke-[3]" />
            </div>

            <div>
              <h4 className="font-display font-black text-brand-dark text-lg uppercase tracking-tight">Enquiry Logged!</h4>
              <p className="font-mono text-[10px] text-[#F9F7F2] bg-[#B91C1C] px-3 py-1 border-2 border-brand-dark inline-block mt-2 font-black uppercase">
                REFERENCE: OFS-{Math.floor(Math.random() * 90000 + 10000)}
              </p>
            </div>

            <p className="font-sans text-xs text-brand-dark/80 max-w-md mx-auto leading-relaxed font-bold uppercase tracking-tight">
              Hey {formData.name}, your request for a {type === 'sourdough' ? 'sourdough collection' : type === 'event' ? 'gathering event space' : 'table booking'} on {formData.date} {type !== 'sourdough' && `at ${formData.time}`} has been received. Our team will review and confirm via {formData.email} within 1 business hour.
            </p>

            <button
              onClick={resetForm}
              className="bg-brand-dark text-[#F9F7F2] border-2 border-brand-dark font-mono text-[10px] font-black uppercase tracking-wider py-1.5 px-4 rounded-none hover:bg-brand-red transition"
            >
              Start New Enquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
