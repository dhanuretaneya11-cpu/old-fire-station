import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HelpCircle, Utensils, Award, CornerDownRight } from 'lucide-react';

export default function SourdoughCalc() {
  const [hydration, setHydration] = useState<number>(75);
  const [fermentation, setFermentation] = useState<number>(24);
  const [levain, setLevain] = useState<number>(20);
  const [isSliced, setIsSliced] = useState<boolean>(false);

  // Generate synthetic Audio representation for crisp bread slice!
  const playSliceSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      // Synthesize a short textured "crust crunch" sound using filtered white noise
      const bufferSize = ctx.sampleRate * 0.25; // 0.25 seconds
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.25);
      filter.Q.setValueAtTime(4, ctx.currentTime);
      
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      
      noiseNode.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      
      noiseNode.start();
    } catch (_) {
      // Audio context might be blocked or unsupported by iframe permissions, fails gracefully
    }
  };

  const handleSlice = () => {
    setIsSliced(true);
    playSliceSound();
  };

  const resetSlice = () => {
    setIsSliced(false);
  };

  // Calculations based on inputs
  const getCrumbStructure = () => {
    if (hydration < 70) return { title: 'Dense & Even', desc: 'Fine, tight, and perfect for sandwiches or toast with spreads.', style: 'gap-0.5 justify-around' };
    if (hydration < 78) return { title: 'Custardy & Open', desc: 'Beautiful glossy webbing with medium-sized wild pockets.', style: 'gap-2 justify-center' };
    return { title: 'Wild & Airy', desc: 'Highly irregular large bubble structure, translucent crumb walls, pro baker territory!', style: 'gap-4 justify-between' };
  };

  const getFlavorProfile = () => {
    if (fermentation < 16) return { title: 'Mild, Sweeter & Milky', desc: 'Dominated by lactic acid. Soft flavor with subtle cereal note.' };
    if (fermentation < 30) return { title: 'Classic Sourdough Tang', desc: 'Balanced lactic and acetic acid. Deep wheat flour aroma with a crisp sour finish.' };
    return { title: 'Deeply Sour & Complex', desc: 'Dominated by acetic acid. Robust vinegary punch, complex grain depth, and excellent keeping quality.' };
  };

  const getDifficulty = () => {
    const score = (hydration - 65) * 2 + (30 - levain) * 0.5;
    if (score < 15) return { text: 'Beginner Friendly', color: 'text-brand-dark border-2 border-brand-dark bg-[#ECE4D8] font-black' };
    if (score < 28) return { text: 'Intermediate Baker', color: 'text-[#F9F7F2] border-2 border-[#F9F7F2] bg-brand-red font-black' };
    return { text: 'Artisan Specialist', color: 'text-white border-2 border-white bg-brand-dark font-black' };
  };

  const crumb = getCrumbStructure();
  const flavor = getFlavorProfile();
  const difficulty = getDifficulty();

  // Generate an array representing bubble sizing for the simulated crumb visualizer
  const bubbleCount = hydration < 70 ? 120 : hydration < 78 ? 55 : 25;
  const maxBubbleSize = hydration < 70 ? 'w-1 h-1' : hydration < 78 ? 'w-3 h-2.5 sm:w-4 sm:h-3.5' : 'w-7 h-5 sm:w-10 sm:h-8';

  return (
    <div id="sourdough-crumb-calculator" className="bg-[#F9F7F2] border-2 border-brand-dark rounded-none p-6 shadow-[6px_6px_0px_0px_#1A1A1A] flex flex-col lg:flex-row gap-8 items-stretch">
      
      {/* Configuration Sliders */}
      <div className="flex-1 space-y-6">
        <div>
          <h3 className="font-display font-black text-xl text-brand-dark flex items-center gap-2 uppercase tracking-tight">
            <Sparkles className="w-5 h-5 text-brand-red stroke-[2.5]" />
            Artisan Sourdough Lab
          </h3>
          <p className="font-mono text-xxs text-brand-dark uppercase tracking-widest mt-1 opacity-70">Configure your dream loaf baked daily in Salford</p>
        </div>

        {/* Hydration Slider */}
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-brand-dark font-bold flex items-center gap-1 uppercase tracking-tight">
              Water Hydration Ratio
              <span className="text-brand-red cursor-help" title="Percentage of water relative to total flour weight">
                <HelpCircle className="w-3.5 h-3.5" />
              </span>
            </span>
            <span className="text-brand-red font-black text-sm">{hydration}%</span>
          </div>
          <input 
            type="range" 
            min="65" 
            max="85" 
            value={hydration} 
            onChange={(e) => { setHydration(Number(e.target.value)); resetSlice(); }}
            className="w-full h-2 bg-brand-dark rounded-none appearance-none cursor-pointer accent-brand-red"
          />
          <div className="flex justify-between font-mono text-[10px] text-brand-dark/70 uppercase font-bold">
            <span>65% (Stiff)</span>
            <span>75% (Standard)</span>
            <span>85% (Wet sourdough)</span>
          </div>
        </div>

        {/* Fermentation Time Slider */}
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-brand-dark font-bold flex items-center gap-1 uppercase tracking-tight">
              Cold Fermentation Retard
              <span className="text-brand-red cursor-help" title="Time dough rests in the fridge to accumulate flavor acids">
                <HelpCircle className="w-3.5 h-3.5" />
              </span>
            </span>
            <span className="text-brand-red font-black text-sm">{fermentation} Hours</span>
          </div>
          <input 
            type="range" 
            min="12" 
            max="48" 
            value={fermentation} 
            onChange={(e) => { setFermentation(Number(e.target.value)); resetSlice(); }}
            className="w-full h-2 bg-brand-dark rounded-none appearance-none cursor-pointer accent-brand-red"
          />
          <div className="flex justify-between font-mono text-[10px] text-brand-dark/70 uppercase font-bold">
            <span>12h (Mild)</span>
            <span>24h (Balanced)</span>
            <span>48h (Highly Tangy)</span>
          </div>
        </div>

        {/* Levain Starter Percentage */}
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-brand-dark font-bold flex items-center gap-1 uppercase tracking-tight">
              Wild Yeast Levain
              <span className="text-brand-red cursor-help" title="Amount of wild starter used to raise the flour dough">
                <HelpCircle className="w-3.5 h-3.5" />
              </span>
            </span>
            <span className="text-brand-red font-black text-sm">{levain}%</span>
          </div>
          <input 
            type="range" 
            min="10" 
            max="30" 
            value={levain} 
            onChange={(e) => { setLevain(Number(e.target.value)); resetSlice(); }}
            className="w-full h-2 bg-brand-dark rounded-none appearance-none cursor-pointer accent-brand-red"
          />
          <div className="flex justify-between font-mono text-[10px] text-brand-dark/70 uppercase font-bold">
            <span>10% (Slow Rise)</span>
            <span>20% (Optimal)</span>
            <span>30% (Speedy Rise)</span>
          </div>
        </div>

        {/* Baker's Specs Summary */}
        <div className="bg-brand-dark text-[#F9F7F2] border-2 border-brand-dark rounded-none p-4 space-y-3 font-sans text-sm">
          <h4 className="font-mono text-xs text-white uppercase tracking-wider font-black flex items-center gap-1.5">
            <Award className="w-4 h-4 text-brand-red" /> Key Attributes
          </h4>

          <div className="space-y-3">
            <div>
              <p className="text-xs text-white/80 flex items-center gap-1 uppercase font-bold">
                <CornerDownRight className="w-3.5 h-3.5 text-brand-red" />
                Difficulty Level:
                <span className={`ml-2 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider ${difficulty.color}`}>
                  {difficulty.text}
                </span>
              </p>
            </div>
            <div>
              <p className="text-white font-black uppercase text-xs tracking-wider">Flavor profile:</p>
              <p className="text-xs text-white/80 mt-0.5">{flavor.title} — <span className="text-white/60">{flavor.desc}</span></p>
            </div>
            <div>
              <p className="text-white font-black uppercase text-xs tracking-wider">Expected Crumb Structure:</p>
              <p className="text-xs text-white/80 mt-0.5">{crumb.title} — <span className="text-white/60">{crumb.desc}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Visualizer Loaf Card */}
      <div className="w-full lg:w-80 flex flex-col justify-between bg-brand-dark border-2 border-brand-dark rounded-none p-6 relative overflow-hidden min-h-[300px]">
        <div className="relative text-center mb-4 z-10">
          <span className="font-mono text-[9px] uppercase tracking-widest border-2 border-[#F9F7F2] bg-brand-dark text-white px-2 py-0.5 font-black">
            Dynamic Loaf Structure
          </span>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center relative my-4">
          <AnimatePresence mode="wait">
            {!isSliced ? (
              // Loaf Exterior
              <motion.div 
                key="loaf-exterior"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-56 h-36 bg-amber-800 rounded-t-[100px] rounded-b-[40px] shadow-2xl relative flex flex-col items-center justify-center cursor-pointer overflow-hidden border-t-4 border-amber-900"
                onClick={handleSlice}
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {/* Score lines */}
                <div className="absolute top-1/2 left-2 right-2 h-1.5 bg-amber-950/60 -skew-y-12 blur-[1px]"></div>
                <div className="absolute top-1/3 left-10 right-10 h-1 bg-amber-900/60 skew-y-12 blur-[0.5px]"></div>
                
                {/* Dusted Flour patterns */}
                <div className="absolute inset-0 bg-white/10 opacity-60 pointer-events-none mix-blend-overlay"></div>
                <div className="absolute top-1/10 left-1/4 w-12 h-6 bg-amber-100/30 rounded-full blur-md"></div>
                <div className="absolute top-4 right-1/4 w-16 h-8 bg-amber-100/20 rounded-full blur-lg"></div>

                <div className="absolute bottom-4 inset-x-0 text-center pointer-events-none bg-brand-dark/80 backdrop-blur-sm py-1 border-y border-brand-red">
                  <span className="font-mono text-xxs text-white uppercase tracking-widest animate-pulse leading-none font-bold">
                    Click to slice
                  </span>
                </div>
              </motion.div>
            ) : (
              // Sliced interior crumb
              <motion.div 
                key="loaf-interior"
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-56 h-36 bg-[#ECE4D8] rounded-t-[100px] rounded-b-[40px] shadow-xl relative border-[6px] border-brand-dark overflow-hidden flex flex-wrap items-center justify-center p-3 content-center"
              >
                {/* Animated gluten webbing & air holes */}
                {Array.from({ length: bubbleCount }).map((_, idx) => {
                  const size = Math.random();
                  // Sizing matches the standard hydration settings
                  let heightClass = 'h-1.5';
                  let widthClass = 'w-1.5';
                  if (hydration >= 70 && hydration < 78) {
                    if (size > 0.8) { heightClass = 'h-3'; widthClass = 'w-4'; }
                    else if (size > 0.5) { heightClass = 'h-2 w-2.5'; }
                  } else if (hydration >= 78) {
                    if (size > 0.85) { heightClass = 'h-6'; widthClass = 'w-8'; }
                    else if (size > 0.6) { heightClass = 'h-4 w-5'; }
                    else if (size > 0.3) { heightClass = 'h-2.5 w-3'; }
                  }

                  const op = size * 0.4 + 0.15;
                  
                  return (
                    <div 
                      key={idx} 
                      className={`${widthClass} ${heightClass} rounded-full bg-brand-dark/25 border border-brand-dark/20 m-0.5`}
                      style={{ opacity: op }}
                    ></div>
                  );
                })}

                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
                
                <button 
                  onClick={resetSlice}
                  className="absolute bottom-2 px-2.5 py-1 bg-[#1A1A1A] text-white border-2 border-brand-red font-mono text-[9px] uppercase font-bold tracking-wider hover:bg-brand-red transition"
                >
                  Close Loaf
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pt-2">
          {!isSliced ? (
            <button 
              onClick={handleSlice}
              className="w-full bg-[#B91C1C] hover:bg-brand-red text-white border-2 border-brand-dark font-display font-black text-xs py-2.5 px-3 uppercase tracking-wider transition duration-200 flex items-center justify-center gap-2 shadow-[2px_2px_0px_0px_#ECE4D8]"
            >
              <Utensils className="w-3.5 h-3.5" />
              Slice Sourdough
            </button>
          ) : (
            <div className="text-center">
              <p className="font-sans text-xs text-white font-bold uppercase tracking-tight">
                Nice open cell architecture!
              </p>
              <p className="font-mono text-[9px] text-white/60 mt-1 uppercase tracking-wider">
                Baked fresh daily in salon ovens
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
