import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Info, ClipboardList, Beer, Award, CheckCircle } from 'lucide-react';

interface BreweryBeer {
  id: string;
  name: string;
  style: string;
  abv: number;
  color: string; // Tailwind bg color class
  fluidColor: string; // CSS color string
  headColor: string; // CSS color string for foam
  hoppiness: number; // 1-5
  maltiness: number; // 1-5
  description: string;
  flavorNotes: string[];
  pairing: string;
}

export default function BeerFlight() {
  const beers: BreweryBeer[] = [
    {
      id: 'lark-gold',
      name: 'Lark Hill Gold',
      style: 'Pilsner / Golden Lager',
      abv: 4.4,
      color: 'bg-amber-400',
      fluidColor: '#fbbf24',
      headColor: '#fef3c7',
      hoppiness: 2,
      maltiness: 1,
      description: 'Crisp, clean, and refreshing pilsner brewed with premium local British malts and noble hops. Clean, dry finish.',
      flavorNotes: ['Citrus zest', 'Bready malt', 'Crisp herbal bitterness'],
      pairing: 'Fresh baked sourdough pretzel with Lark Hill beer cheese'
    },
    {
      id: 'firehouse-ipa',
      name: 'Firehouse IPA',
      style: 'New England Hazy IPA',
      abv: 5.8,
      color: 'bg-amber-500',
      fluidColor: '#f59e0b',
      headColor: '#fffbeb',
      hoppiness: 5,
      maltiness: 2,
      description: 'Bursting with tropical fruit aromas from heavy double dry-hopping with Citra and Mosaic hops. Thick, velvety, and hazy.',
      flavorNotes: ['Passionfruit', 'Juicy mango', 'Pine resin undertones'],
      pairing: 'Converted Firehouse Ruben Toastie on dark rye sourdough'
    },
    {
      id: 'salford-stout',
      name: 'Salford Stout',
      style: 'Oatmeal Milk Stout',
      abv: 5.2,
      color: 'bg-stone-900',
      fluidColor: '#1c1917',
      headColor: '#d6c2a5',
      hoppiness: 1,
      maltiness: 5,
      description: 'Rich, smooth, and full-bodied stout infused with chocolate malts and roasted oats, offering an incredibly creamy mouthfeel.',
      flavorNotes: ['Dark roasted espresso', 'Cacao nibs', 'Toasted oatmeal sweetness'],
      pairing: 'Artisan sourdough triple-chocolate brownie'
    },
    {
      id: 'chimney-smoke',
      name: 'Chimney Smoke',
      style: 'Traditional Red Amber Ale',
      abv: 4.8,
      color: 'bg-red-700',
      fluidColor: '#991b1b',
      headColor: '#fee2e2',
      hoppiness: 3,
      maltiness: 4,
      description: 'Deep mahogany red ale featuring rich caramel sweetness balanced by earthy, woody traditional English Fuggles hops.',
      flavorNotes: ['Caramelised sugar', 'Toasted chestnut', 'Earthy spice'],
      pairing: 'Slow-roasted ham & cheddar rustic sourdough baguette'
    }
  ];

  const [flight, setFlight] = useState<BreweryBeer[]>([]);

  const toggleBeer = (beer: BreweryBeer) => {
    if (flight.some(b => b.id === beer.id)) {
      setFlight(flight.filter(b => b.id !== beer.id));
    } else {
      if (flight.length >= 3) {
        // Replace first element to maintain max 3
        setFlight([...flight.slice(1), beer]);
      } else {
        setFlight([...flight, beer]);
      }
    }
  };

  // Compute aggregate stats for the configured flight
  const avgHop = flight.length > 0 ? (flight.reduce((acc, b) => acc + b.hoppiness, 0) / flight.length).toFixed(1) : '0';
  const avgMalt = flight.length > 0 ? (flight.reduce((acc, b) => acc + b.maltiness, 0) / flight.length).toFixed(1) : '0';
  const avgAbv = flight.length > 0 ? (flight.reduce((acc, b) => acc + b.abv, 0) / flight.length).toFixed(1) : '0';

  return (
    <div id="brewery-flight-builder" className="bg-[#F9F7F2] border-2 border-brand-dark rounded-none p-6 shadow-[6px_6px_0px_0px_#1A1A1A]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-display font-black text-xl text-brand-dark flex items-center gap-2 uppercase tracking-tight">
            <Beer className="w-5 h-5 text-brand-red stroke-[2.5]" />
            Lark Hill Brewery Board
          </h3>
          <p className="font-mono text-xxs text-brand-dark uppercase tracking-widest mt-1 opacity-70">Our on-site Salford micro-brewery flight configurator</p>
        </div>

        <div className="px-2.5 py-1 bg-brand-dark text-white border-2 border-brand-dark rounded-none text-xs font-mono uppercase tracking-wider flex items-center gap-2">
          <span>Flight Slots:</span>
          <span className="text-brand-red font-black">{flight.length} / 3 selected</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Beer Selector Menu */}
        <div className="lg:col-span-7 space-y-3">
          {beers.map((beer) => {
            const isSelected = flight.some(b => b.id === beer.id);
            return (
              <div 
                key={beer.id}
                onClick={() => toggleBeer(beer)}
                className={`flex gap-4 p-4 rounded-none border-2 transition-all cursor-pointer items-start ${
                  isSelected 
                    ? 'bg-brand-dark text-[#F9F7F2] border-brand-dark shadow-[4px_4px_0px_0px_#B91C1C]' 
                    : 'bg-transparent text-brand-dark border-brand-dark/80 hover:border-brand-dark hover:bg-brand-dark/5'
                }`}
              >
                {/* Visual Glass Pill */}
                <div className={`w-11 h-11 rounded-none ${beer.color} border-2 border-brand-dark flex items-center justify-center text-brand-dark font-black font-mono text-xs shadow-[2px_2px_0px_0px_#1a1a1a]`}>
                  {beer.abv}%
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className={`font-display font-black text-sm leading-tight uppercase tracking-tight ${isSelected ? 'text-white' : 'text-brand-dark'}`}>{beer.name}</h4>
                      <p className={`font-mono text-[10px] uppercase font-bold mt-0.5 ${isSelected ? 'text-brand-red' : 'text-brand-red/90'}`}>{beer.style}</p>
                    </div>
                    
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleBeer(beer); }}
                      className={`h-7 w-7 rounded-none border-2 flex items-center justify-center transition-all ${
                        isSelected 
                          ? 'border-brand-red bg-brand-red text-white hover:bg-white hover:text-brand-dark' 
                          : 'border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white'
                      }`}
                    >
                      {isSelected ? <Minus className="w-4 h-4 text-white font-black stroke-[3]" /> : <Plus className="w-4 h-4 font-black stroke-[3]" />}
                    </button>
                  </div>

                  <p className={`font-sans text-xs mt-2 leading-relaxed ${isSelected ? 'text-[#F9F7F2]/85 font-medium' : 'text-brand-dark/80 font-medium'}`}>{beer.description}</p>
                  
                  {/* Flavor badges */}
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {beer.flavorNotes.map((note, i) => (
                      <span 
                        key={i} 
                        className={`font-mono text-[9px] uppercase font-bold border px-2 py-0.5 rounded-none ${
                          isSelected 
                            ? 'bg-brand-dark border-[#F9F7F2]/20 text-[#F9F7F2]/80' 
                            : 'bg-[#F9F7F2] border-brand-dark text-brand-dark'
                        }`}
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Flight Layout Board */}
        <div className="lg:col-span-5 space-y-5">
          {/* Flight Tray */}
          <div className="bg-brand-dark text-[#F9F7F2] rounded-none p-6 border-2 border-brand-dark shadow-[4px_4px_0px_0px_#B91C1C] flex flex-col items-center justify-between min-h-[340px] relative overflow-hidden">
            {/* Wooden Texture Accent Background */}
            <div className="absolute inset-x-0 bottom-0 h-4 bg-brand-red/30 pointer-events-none border-t-2 border-brand-red"></div>

            <div className="text-center font-mono text-[10px] text-white/60 z-10 uppercase tracking-widest font-black mb-2">
              Lark Hill Tasting Board
            </div>

            {/* Simulated Glass Rack */}
            <div className="flex items-end justify-center gap-6 my-6 w-full z-10">
              {[0, 1, 2].map((slotIndex) => {
                const beerInSlot = flight[slotIndex];
                return (
                  <div key={slotIndex} className="flex flex-col items-center gap-3 flex-1 max-w-[80px]">
                    <div className="w-16 h-28 relative rounded-b-none border-2 border-white/20 bg-black/40 flex items-end justify-center overflow-hidden shadow-inner">
                      
                      {/* Fluid Animation */}
                      <AnimatePresence>
                        {beerInSlot && (
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: '78%' }}
                            exit={{ height: 0 }}
                            transition={{ duration: 0.6, type: 'spring', stiffness: 80 }}
                            className="absolute bottom-0 w-full rounded-b-none flex flex-col justify-start relative overflow-hidden"
                            style={{ backgroundColor: beerInSlot.fluidColor }}
                          >
                            {/* Foam / Head */}
                            <div 
                              className="h-3.5 w-full absolute top-0 blur-[0.5px]"
                              style={{ backgroundColor: beerInSlot.headColor }}
                            ></div>
                            
                            {/* Simple dynamic bubbles inside fluid */}
                            <div className="absolute inset-0 flex flex-col justify-end p-1 pointer-events-none opacity-40">
                              <span className="h-1 w-1 rounded-full bg-white/40 block ml-2 animate-bounce"></span>
                              <span className="h-1.5 w-1.5 rounded-full bg-white/25 block ml-6 animate-pulse"></span>
                              <span className="h-1 w-1 rounded-full bg-white/30 block ml-4 animate-bounce"></span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Engraved Circle Marker for Empty Slot */}
                      {!beerInSlot && (
                        <div className="absolute inset-0 flex items-center justify-center p-2 text-center pointer-events-none">
                          <span className="font-mono text-[9px] text-white/30 leading-tight uppercase font-black">
                            Slot {slotIndex + 1}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Glass Label */}
                    <div className="h-10 text-center w-full">
                      {beerInSlot ? (
                        <div>
                          <p className="font-display font-black text-[10px] text-white uppercase truncate leading-none">
                            {beerInSlot.name.split(' ').pop()}
                          </p>
                          <span className="font-mono text-[9px] text-brand-red font-black block mt-1">
                            {beerInSlot.abv}%
                          </span>
                        </div>
                      ) : (
                        <span className="font-mono text-[10px] text-white/40 uppercase font-bold">Empty</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dynamic Tasting Metrics */}
            <div className="w-full bg-[#1A1A1A] border-2 border-white/15 rounded-none p-3 z-10 space-y-2">
              <h5 className="font-mono text-[9px] text-white/60 uppercase tracking-widest font-black flex items-center gap-1.5">
                <ClipboardList className="w-3.5 h-3.5 text-brand-red" /> Integrated Profile
              </h5>

              {flight.length > 0 ? (
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div className="bg-brand-dark p-1.5 rounded-none border border-white/10">
                    <span className="block font-mono text-[8px] uppercase font-bold text-white/60">ABV Ø</span>
                    <span className="font-mono font-black text-white text-xs">{avgAbv}%</span>
                  </div>
                  <div className="bg-brand-dark p-1.5 rounded-none border border-white/10">
                    <span className="block font-mono text-[8.5px] uppercase font-bold text-white/60">Hoppy</span>
                    <span className="font-mono font-black text-brand-red text-xs">{avgHop}</span>
                  </div>
                  <div className="bg-brand-dark p-1.5 rounded-none border border-white/10">
                    <span className="block font-mono text-[8.5px] uppercase font-bold text-white/60">Malty</span>
                    <span className="font-mono font-black text-brand-red text-xs">{avgMalt}</span>
                  </div>
                </div>
              ) : (
                <div className="py-2 text-center">
                  <p className="font-mono text-[9px] text-white/40 uppercase tracking-wider">Pick 3 beers to compile flight metrics</p>
                </div>
              )}
            </div>
          </div>

          {/* Integrated Bakery Pairings */}
          {flight.length > 0 && (
            <div className="bg-brand-red text-white border-2 border-brand-dark rounded-none p-4 shadow-[4px_4px_0px_0px_#1A1A1A]">
              <h5 className="font-display font-black text-xs uppercase tracking-wider flex items-center gap-1.5 mb-2 border-b border-white/20 pb-1">
                <Award className="w-4 h-4 text-white" /> Recommended Firehouse Pairings
              </h5>
              <div className="space-y-2">
                {flight.map((beer, idx) => (
                  <div key={idx} className="flex gap-2 items-start text-xs pb-1.5 last:pb-0">
                    <CheckCircle className="w-3.5 h-3.5 text-white mt-0.5 flex-shrink-0" />
                    <p className="font-sans text-white/95 leading-snug">
                      Combine <b className="font-black text-white">{beer.name}</b> with our Fresh <b className="font-black text-white">{beer.pairing}</b>.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
