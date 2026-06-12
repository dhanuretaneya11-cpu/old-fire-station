import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, Beer, Utensils, Coffee, Leaf, Bone, Heart, 
  MapPin, GraduationCap, Info, Phone, Mail, Instagram,
  ChevronRight, Sparkles, AlertCircle, Eye, ArrowDown, Award, Globe, ShieldCheck
} from 'lucide-react';

// Custom components
import HoursStatus from './components/HoursStatus';
import SourdoughCalc from './components/SourdoughCalc';
import BeerFlight from './components/BeerFlight';
import DogWall from './components/DogWall';
import ContactEnquiry from './components/ContactEnquiry';

// Types
import { MenuItem } from './types';

export default function App() {
  const [activeMenuTab, setActiveMenuTab] = useState<'bakery' | 'breakfast' | 'lunch' | 'evening-preview'>('bakery');
  const [activeStoryTab, setActiveStoryTab] = useState<'heritage' | 'salford' | 'green'>('heritage');

  // Menu Items Database
  const menuItems: MenuItem[] = [
    // Bakery
    {
      id: 'b-seeded',
      name: 'Salford Seeded Wild Sourdough',
      price: '£4.20',
      description: 'Our signature loaf, baked fresh daily. Made with 24-hour slow cold fermentation and a rich blend of organic toasted sunflower, flax, and sesame seeds.',
      tags: ['Daily Baked', 'Sourdough', 'Vegan'],
      category: 'bakery',
      isVegan: true
    },
    {
      id: 'b-country',
      name: 'Classic Country Sourdough Loaf',
      price: '£3.85',
      description: 'Robust caramelized crust with an ultra-custardy, glossy open crumb structure. Perfect for dynamic toast webbing.',
      tags: ['Best Seller', 'Daily Baked'],
      category: 'bakery',
      isVegetarian: true
    },
    {
      id: 'b-stout',
      name: 'Lark Hill Stout Sourdough',
      price: '£4.50',
      description: 'A dark, aromatic specialty loaf infused with deep malt sugars and spent grain from our own Lark Hill Brewery oatmeal stout.',
      tags: ['Brewer Style', 'Stout Infused', 'Vegan'],
      category: 'bakery',
      isVegan: true
    },
    {
      id: 'b-cardamom',
      name: 'House Cardamom Bun',
      price: '£2.80',
      description: 'Hand-braided Swedish-style morning yeast bun seasoned with bruised organic cardamom pods, topped with custom crisp pearl sugar.',
      tags: ['Staff Favorite', 'Pastry'],
      category: 'bakery',
      isVegetarian: true
    },
    {
      id: 'b-croissant',
      name: 'Artisan Laminate Croissant',
      price: '£2.60',
      description: 'Ultra-flaky pastry layered with cultured grass-fed British butter. Baked daily at 6:30 AM to hit shelves crispy at 8:00 AM.',
      tags: ['French Classic', 'Pastry'],
      category: 'bakery',
      isVegetarian: true
    },

    // Breakfast
    {
      id: 'br-avotoast',
      name: 'Firehouse Avocado Smash',
      price: '£8.50',
      description: 'Chunky seasoned avocado served on toasted Classic Country sourdough, topped with roasted local cherry vine tomatoes, pickled red onions, and cold-pressed chili oil.',
      tags: ['Breakfast', 'Sourdough Toast'],
      category: 'breakfast',
      isVegan: true
    },
    {
      id: 'br-eggs',
      name: 'Crescent Wood-Fired Baked Eggs',
      price: '£9.20',
      description: 'Two free-range eggs simmered in a rich roasted bell pepper & san marzano tomato shakshuka, layered with feta and served with warm sliced sourdough.',
      tags: ['Hearty', 'Skillet Style'],
      category: 'breakfast',
      isVegetarian: true
    },
    {
      id: 'br-roll',
      name: 'Morning Sourdough Sausage bap',
      price: '£6.80',
      description: 'Cumberland sausage patties sourced from Cheshire farms inside a freshly baked brioche-sourdough milk bun with house brown sugar ketchup.',
      tags: ['Local Meat', 'Morning Bun'],
      category: 'breakfast'
    },
    {
      id: 'br-granola',
      name: 'Station House Organic Granola',
      price: '£5.50',
      description: 'Cardamom honey-toasted oats tossed with toasted pumpkin seeds, pecans, and organic coconut flakes, loaded on creamy Greek style yogurt and seasonal berry compote.',
      tags: ['Light & Fresh'],
      category: 'breakfast',
      isVegetarian: true
    },

    // Lunch
    {
      id: 'lu-reuben',
      name: 'Converted Station Reuben',
      price: '£10.50',
      description: 'Signature hot-smoked pastrami layered with home-made sauerkraut, Swiss cheese, and fire-sauce Russian dressing on thick-cut toasted Lark Hill stout sourdough.',
      tags: ['Lunch Special', 'Best Seller'],
      category: 'lunch'
    },
    {
      id: 'lu-hummus',
      name: 'Harissa Hummus & Halloumi Flatbread',
      price: '£9.50',
      description: 'Grilled halloumi cheese on wood-fired sourdough flatbread, loaded with organic harissa hummus, rocket, cucumber spears, and pomegranate molasses.',
      tags: ['Flavorsome'],
      category: 'lunch',
      isVegetarian: true
    },
    {
      id: 'lu-soup',
      name: 'Seasonal Salford Estate Soup',
      price: '£6.00',
      description: 'Roasted butternut squash and coconut soup, swirled with pumpkin seed pesto. Served alongside double-sliced toasted sourdough bread with salted butter.',
      tags: ['Warm bowl', 'Vegan Option'],
      category: 'lunch',
      isVegetarian: true
    },
    {
      id: 'lu-salad',
      name: 'Salford Green Organic Grain Bowl',
      price: '£8.80',
      description: 'Fluffy quinoa, edamame, shredded kale, sliced organic cucumber, and roasted seeds tossed in lemon-tahini dressing, topped with artisan pickled carrots.',
      tags: ['Nutritious', 'Vegan', 'Gluten Free'],
      category: 'lunch',
      isVegan: true,
      isGlutenFree: true
    },

    // Evening Preview
    {
      id: 'ev-pizza',
      name: 'Sourdough Wood Burner Pizza',
      price: '£11.50',
      description: '48-hour fermented sourdough base, sweet San Marzano tomato sauce, fresh creamy fior di latte, extra virgin olive oil, and freshly picked organic basil.',
      tags: ['Evening Preview', 'Station Special'],
      category: 'evening-preview',
      isVegetarian: true
    },
    {
      id: 'ev-rarebit',
      name: 'Lark Hill Beer Rarebit',
      price: '£8.00',
      description: 'Thick sourdough toast loaded with a rich velvety blend of mature cheddar cheese, Lark Hill Pale Ale, mustard grains, and Worcestershire glaze grill-browned.',
      tags: ['Pub Cult Classic', 'Brewer Snacks'],
      category: 'evening-preview',
      isVegetarian: true
    },
    {
      id: 'ev-tacos',
      name: 'Spent Grain Brewer Yeast Fries',
      price: '£4.50',
      description: 'Crisp hand-cut potato fries tossed in a custom savory dust made from toasted inactive brewer yeast, garlic flakes, and sea salt.',
      tags: ['Addictive Side', 'Vegan'],
      category: 'evening-preview',
      isVegan: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-brand-dark font-sans selection:bg-brand-red selection:text-white">
      
      {/* Floating Header */}
      <header className="sticky top-0 z-50 bg-[#F9F7F2] border-b-4 border-brand-dark px-4 py-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo / Title */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-[#B91C1C] border-2 border-brand-dark rounded-none flex items-center justify-center text-white font-black shadow-[2px_2px_0px_0px_#1A1A1A]">
              <Flame className="w-5 h-5 fill-current text-white stroke-[2.5]" />
            </div>
            <div>
              <h1 className="font-display font-black text-base sm:text-lg text-[#1A1A1A] tracking-tight leading-none uppercase">
                The Old Fire Station
              </h1>
              <p className="font-mono text-[9px] text-[#B91C1C] uppercase tracking-widest mt-0.5 font-black">
                Salford, UK
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden xl:flex items-center gap-6 text-xs font-mono tracking-widest font-black text-brand-dark uppercase">
            <a href="#about-heritage" className="hover:text-[#B91C1C] transition">HERITAGE</a>
            <a href="#artisan-menus" className="hover:text-[#B91C1C] transition">OUR MENU</a>
            <a href="#sourdough-lab" className="hover:text-[#B91C1C] transition">SOURDOUGH LAB</a>
            <a href="#brewery-board" className="hover:text-[#B91C1C] transition">LARK HILL BREWERY</a>
            <a href="#pups-wall" className="hover:text-[#B91C1C] transition">DOG FRIENDLY</a>
            <a href="#enquiry-desk" className="hover:text-[#B91C1C] transition">BOOKING</a>
          </nav>

          {/* Action / Salford Badge */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#ECE4D8] border-2 border-brand-dark rounded-none text-[10px] font-mono text-[#1A1A1A] uppercase font-black tracking-widest leading-none">
              <GraduationCap className="w-3.5 h-3.5 text-[#B91C1C] stroke-[2.5]" />
              Salford Partner
            </span>
            <a 
              href="#enquiry-desk" 
              className="bg-[#B91C1C] hover:bg-brand-red text-white border-2 border-brand-dark font-display font-black text-xs py-1.5 px-4 rounded-none uppercase tracking-widest transition shadow-[2px_2px_0px_0px_#1A1A1A]"
            >
              Enquire
            </a>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center justify-center overflow-hidden py-16 px-4">
        {/* Background Image with elegant overlay gradient */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/old_fire_station_hero_1781270770605.jpg" 
            alt="The Old Fire Station Salford Interior"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-[0.35] contrast-105"
          />
          <div className="absolute inset-0 bg-[#1A1A1A]/40 mix-blend-multiply"></div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8 mt-4">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="font-mono text-xs text-white bg-[#B91C1C] border-2 border-brand-dark px-4 py-1.5 rounded-none uppercase tracking-widest inline-flex items-center gap-1.5 font-bold shadow-[2px_2px_0px_0px_#1A1A1A]">
              <Sparkles className="w-3.5 h-3.5" /> EST. HISTORIC FIREHOUSE
            </span>

            <h2 className="font-display font-black text-4xl sm:text-7xl text-white tracking-tighter uppercase leading-[0.95] drop-shadow-lg">
              Artisan Bakery, Cozy Café <br />
              <span className="text-brand-red bg-[#F9F7F2] border-2 border-brand-dark px-3 inline-block transform -rotate-1 shadow-[4px_4px_0px_0px_#1A1A1A] mt-2">&</span> On-Site Micro-Brewery
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#F9F7F2] max-w-2xl mx-auto leading-relaxed font-bold uppercase tracking-tight bg-[#1A1A1A]/85 border-2 border-brand-dark p-4 rounded-none">
              Operating out of a meticulously converted historic Salford fire station. 
              Fresh bread pulled daily from our ovens, specialty coffees, and micro-brews raised directly 
              from our cellar barrels.
            </p>
          </motion.div>

          {/* Quick CTA panel */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2"
          >
            <a 
              href="#artisan-menus"
              className="w-full sm:w-auto bg-[#B91C1C] hover:bg-brand-red text-white font-display font-black py-3 px-6 rounded-none transition shadow-[4px_4px_0px_0px_#1A1A1A] border-2 border-[#1A1A1A] flex items-center justify-center gap-2 uppercase tracking-tight"
            >
              Browse Daily Pastries & Craft Drinks
              <ChevronRight className="w-4 h-4 stroke-[3]" />
            </a>
            
            <a 
              href="#about-heritage"
              className="w-full sm:w-auto bg-[#F9F7F2] hover:bg-[#1A1A1A] hover:text-[#F9F7F2] text-[#1A1A1A] border-2 border-brand-dark py-3 px-6 rounded-none transition shadow-[4px_4px_0px_0px_#B91C1C] flex items-center justify-center gap-2 font-display font-black uppercase tracking-tight"
            >
              Learn Our Ethos
              <ArrowDown className="w-4 h-4 text-brand-red animate-bounce stroke-[3]" />
            </a>
          </motion.div>

          {/* Dynamic Opening Hours floating row of pills */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="pt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl mx-auto font-mono text-[11px]"
          >
            <div className="bg-[#F9F7F2] border-2 border-brand-dark p-3.5 shadow-[4px_4px_0px_0px_#1A1A1A] rounded-none flex items-center gap-2 justify-center font-black uppercase tracking-widest text-[#1A1A1A]">
              <Utensils className="w-4 h-4 text-brand-red" />
              <span>Artisan Bread Daily</span>
            </div>
            <div className="bg-[#F9F7F2] border-2 border-brand-dark p-3.5 shadow-[4px_4px_0px_0px_#1A1A1A] rounded-none flex items-center gap-2 justify-center font-black uppercase tracking-widest text-[#1A1A1A]">
              <Beer className="w-4 h-4 text-brand-red" />
              <span>Lark Hill Micro-Brews</span>
            </div>
            <div className="bg-[#F9F7F2] border-2 border-brand-dark p-3.5 shadow-[4px_4px_0px_0px_#1A1A1A] rounded-none flex items-center gap-2 justify-center font-black uppercase tracking-widest text-[#1A1A1A]">
              <Leaf className="w-4 h-4 text-brand-red" />
              <span>Ethical & Direct-Trade</span>
            </div>
            <div className="bg-[#F9F7F2] border-2 border-brand-dark p-3.5 shadow-[4px_4px_0px_0px_#1A1A1A] rounded-none flex items-center gap-2 justify-center font-black uppercase tracking-widest text-[#1A1A1A]">
              <Bone className="w-4 h-4 text-brand-red" />
              <span>Friendly to Pups</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Split About Heritage & Live Time Segment */}
      <section id="about-heritage" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t-4 border-brand-dark">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Detailed About */}
          <div className="lg:col-span-7 space-y-8 text-[#1A1A1A]">
            <div className="space-y-2">
              <span className="font-mono text-xs text-[#B91C1C] uppercase tracking-widest font-black block">A Salford Institution</span>
              <h3 className="font-display font-black text-3xl sm:text-5xl text-[#1A1A1A] tracking-tighter leading-none uppercase">
                Where Heritage Meets Craft Confectionery & Brewery
              </h3>
            </div>

            {/* Micro Tabs for Heritage / University / Sustainability */}
            <div className="flex border-b-4 border-brand-dark pb-px gap-6 font-mono text-xs font-black">
              <button 
                onClick={() => setActiveStoryTab('heritage')}
                className={`pb-3 border-b-4 transition uppercase tracking-widest ${activeStoryTab === 'heritage' ? 'border-brand-red text-brand-dark font-black' : 'border-transparent text-brand-dark/50 hover:text-brand-dark'}`}
              >
                The Firehouse
              </button>
              <button 
                onClick={() => setActiveStoryTab('salford')}
                className={`pb-3 border-b-4 transition uppercase tracking-widest ${activeStoryTab === 'salford' ? 'border-brand-red text-brand-dark font-black' : 'border-transparent text-brand-dark/50 hover:text-brand-dark'}`}
              >
                The University
              </button>
              <button 
                onClick={() => setActiveStoryTab('green')}
                className={`pb-3 border-b-4 transition uppercase tracking-widest ${activeStoryTab === 'green' ? 'border-brand-red text-brand-dark font-black' : 'border-transparent text-brand-dark/50 hover:text-brand-dark'}`}
              >
                Our Green Ethos
              </button>
            </div>

            {/* Tab content */}
            <div className="min-h-[160px] text-[#1A1A1A] font-sans text-sm sm:text-base leading-relaxed font-semibold uppercase tracking-tight">
              <AnimatePresence mode="wait">
                {activeStoryTab === 'heritage' && (
                  <motion.div 
                    key="heritage-tab" 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <p>
                      Built during the golden age of Edwardian architecture, this converted municipal guardhouse previously housed the courageous city firesquad of Salford. Today, the majestic open bays that once dispatched roaring red steam engines are home to towering baker shelves dusted in rye flour and a bubbling micro-baking prep zone.
                    </p>
                    <p>
                      We have carefully preserved the rustic brick walls, heavy metal structural girders, and historical essence of the fire station to create a high-contrast, atmospheric setting perfect for morning espresso lovers or evening pint purists.
                    </p>
                  </motion.div>
                )}

                {activeStoryTab === 'salford' && (
                  <motion.div 
                    key="salford-tab" 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <p>
                      We are proud to be an integral part of the <b className="text-brand-red font-black">University of Salford</b> community. As a collaborative space, we act as a lively venue for student projects, public academic talks, community initiatives, and hands-on skill training.
                    </p>
                    <p>
                      Our partnership fosters local employment, integrates creative initiatives from the engineering and design departments, and provides a welcoming, safe neighborhood campus link right on The Crescent.
                    </p>
                  </motion.div>
                )}

                {activeStoryTab === 'green' && (
                  <motion.div 
                    key="green-tab" 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <p>
                      Sustainability operates at our core, not as a buzzword but as daily practice. We prioritize ethically grown whole flours sourced from northern mills, and purchase specialty coffee beans directly from carbon-neutral local roasters.
                    </p>
                    <p>
                      We utilize spent wort and toasted grain waste from our <b className="text-brand-red font-black">Lark Hill brewery</b> cycles inside our dark specialty sourdough loaves, operate a zero single-use plastic program, and compost local kitchen organic matter directly into community networks.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Decorative trust highlights */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t-2 border-brand-dark/20 text-center font-sans">
              <div className="bg-[#ECE4D8] border-2 border-brand-dark p-4 shadow-[4px_4px_0px_0px_#1A1A1A] rounded-none">
                <span className="block text-2xl font-black font-display text-brand-red">100%</span>
                <span className="font-mono text-[9px] font-black uppercase tracking-wider text-brand-dark mt-1 block">Sourdough Fermented</span>
              </div>
              <div className="bg-[#ECE4D8] border-2 border-brand-dark p-4 shadow-[4px_4px_0px_0px_#1A1A1A] rounded-none">
                <span className="block text-2xl font-black font-display text-brand-red">Zero</span>
                <span className="font-mono text-[9px] font-black uppercase tracking-wider text-brand-dark mt-1 block">Single Use Cups</span>
              </div>
              <div className="bg-[#ECE4D8] border-2 border-brand-dark p-4 shadow-[4px_4px_0px_0px_#1A1A1A] rounded-none flex flex-col justify-center items-center">
                <ShieldCheck className="w-6 h-6 text-brand-red mb-1 stroke-[2.5]" />
                <span className="text-brand-dark font-mono text-[9px] uppercase font-black tracking-widest text-center">Dog Sanctuary</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Opening tracker */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center">
            <HoursStatus />
          </div>

        </div>
      </section>

      {/* Featured Menu Segment */}
      <section id="artisan-menus" className="bg-[#ECE4D8] text-brand-dark py-20 border-t-4 border-b-4 border-brand-dark px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center space-y-3 mb-12">
            <span className="font-mono text-xs text-[#F9F7F2] bg-[#B91C1C] border-2 border-brand-dark px-3 py-1 uppercase tracking-widest font-black inline-block shadow-[2px_2px_0px_0px_#1A1A1A]">Handmade Fresh</span>
            <h3 className="font-display font-black text-3xl sm:text-5xl text-brand-dark tracking-tighter uppercase">
              The Daily Firehouse Baking Sheets
            </h3>
            <p className="font-sans text-xs sm:text-sm text-brand-dark/80 max-w-xl mx-auto font-bold uppercase tracking-tight leading-normal">
              We focus on local grains, slow fermentation, and robust traditional flavors. Refresh your morning with our sweet buns or tuck into a hearty pub sandwich.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-2xl mx-auto">
            <button
              onClick={() => setActiveMenuTab('bakery')}
              className={`px-4 py-2.5 rounded-none border-2 text-xs font-mono font-black uppercase tracking-widest transition cursor-pointer ${
                activeMenuTab === 'bakery'
                  ? 'bg-brand-dark border-brand-dark text-[#F9F7F2] shadow-[3px_3px_0px_0px_#B91C1C]'
                  : 'bg-[#F9F7F2] border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white'
              }`}
            >
              Bakery & Sourdough
            </button>
            <button
              onClick={() => setActiveMenuTab('breakfast')}
              className={`px-4 py-2.5 rounded-none border-2 text-xs font-mono font-black uppercase tracking-widest transition cursor-pointer ${
                activeMenuTab === 'breakfast'
                  ? 'bg-brand-dark border-brand-dark text-[#F9F7F2] shadow-[3px_3px_0px_0px_#B91C1C]'
                  : 'bg-[#F9F7F2] border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white'
              }`}
            >
              Breakfast (8am - 12pm)
            </button>
            <button
              onClick={() => setActiveMenuTab('lunch')}
              className={`px-4 py-2.5 rounded-none border-2 text-xs font-mono font-black uppercase tracking-widest transition cursor-pointer ${
                activeMenuTab === 'lunch'
                  ? 'bg-brand-dark border-brand-dark text-[#F9F7F2] shadow-[3px_3px_0px_0px_#B91C1C]'
                  : 'bg-[#F9F7F2] border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white'
              }`}
            >
              Lunch Board (12pm - 4pm)
            </button>
            <button
              onClick={() => setActiveMenuTab('evening-preview')}
              className={`px-4 py-2.5 rounded-none border-2 text-xs font-mono font-black uppercase tracking-widest transition cursor-pointer ${
                activeMenuTab === 'evening-preview'
                  ? 'bg-brand-dark border-brand-dark text-[#F9F7F2] shadow-[3px_3px_0px_0px_#B91C1C]'
                  : 'bg-[#F9F7F2] border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white'
              }`}
            >
              Evening Kitchen (Preview)
            </button>
          </div>

          {/* Menu contents */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            <AnimatePresence mode="wait">
              {menuItems
                .filter(item => item.category === activeMenuTab)
                .map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="bg-[#F9F7F2] border-2 border-brand-dark rounded-none p-5 flex flex-col justify-between shadow-[4px_4px_0px_0px_#1A1A1A] relative group overflow-hidden"
                  >
                    <div>
                      {/* Name / Price */}
                      <div className="flex justify-between items-start gap-3 pb-2.5 border-b-2 border-dashed border-brand-dark/20">
                        <h4 className="font-display font-black text-[#1A1A1A] text-sm uppercase leading-tight group-hover:text-brand-red transition">
                          {item.name}
                        </h4>
                        <span className="font-mono font-black text-[#B91C1C] text-sm flex-shrink-0 bg-white border-2 border-brand-dark px-2.5 py-0.5 rounded-none shadow-[2px_2px_0px_0px_#1A1A1A]">
                          {item.price}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="font-sans text-xs text-brand-dark/85 mt-3.5 leading-relaxed font-semibold uppercase tracking-tight">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t-2 border-brand-dark/30 flex flex-wrap gap-1.5 items-center justify-between">
                      {/* Dietary Indicators */}
                      <div className="flex gap-1">
                        {item.isVegan && (
                          <span className="px-1.5 py-0.5 rounded-none bg-[#B91C1C] text-white text-[9px] font-mono font-black border border-brand-dark leading-none">
                            VEGAN
                          </span>
                        )}
                        {item.isVegetarian && !item.isVegan && (
                          <span className="px-1.5 py-0.5 rounded-none bg-brand-dark text-white text-[9px] font-mono border border-brand-dark leading-none font-black animate-pulse">
                            VEGGIE
                          </span>
                        )}
                        {item.isGlutenFree && (
                          <span className="px-1.5 py-0.5 rounded-none bg-brand-dark/50 text-white text-[9px] font-mono border border-brand-dark leading-none font-black">
                            GLUT FREE
                          </span>
                        )}
                      </div>

                      {/* Micro label tags */}
                      <span className="font-mono text-[9px] text-[#B91C1C] uppercase tracking-wider font-extrabold">
                        {item.tags[0]}
                      </span>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>

          {/* Under development notice for Evening tab */}
          {activeMenuTab === 'evening-preview' && (
            <div className="mt-8 p-4 bg-[#F9F7F2] border-2 border-[#B91C1C] rounded-none max-w-2xl mx-auto flex gap-3.5 items-start shadow-[3px_3px_0px_0px_#1A1A1A]">
              <AlertCircle className="w-5 h-5 text-brand-red mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-mono text-[10px] font-black text-[#B91C1C] tracking-widest uppercase block mb-1">UNDER ACTIVE DEVELOPMENT</span>
                <p className="font-sans text-xs text-brand-dark/95 leading-relaxed font-semibold uppercase tracking-tight">
                  Our kitchen is designing a full evening small plates and sourdough pizza menu scheduled for launch inside Salford this spring! Currently, we serve a restricted selection of beer cheese pretzels, brewer potato fries, and cheese toasties alongside <b>Lark Hill brewery</b> pints on Thursday-Friday evenings.
                </p>
              </div>
            </div>
          )}

          {/* Highlight section containing high resolution bakery sourdough image */}
          {activeMenuTab === 'bakery' && (
            <div className="mt-16 bg-[#F9F7F2] border-2 border-brand-dark rounded-none p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center shadow-[6px_6px_0px_0px_#1A1A1A]">
              <div className="w-full md:w-1/3 border-2 border-brand-dark rounded-none overflow-hidden shadow-[4px_4px_0px_0px_#1A1A1A]">
                <img 
                  src="/src/assets/images/artisan_sourdough_1781270787280.jpg" 
                  alt="Our Freshly Sourdough Crust Crack"
                  referrerPolicy="no-referrer"
                  className="w-full object-cover max-h-60"
                />
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-1.5">
                  <Award className="w-5 h-5 text-brand-red stroke-[2.5]" />
                  <span className="font-mono text-xs uppercase tracking-widest text-brand-red font-black">Salford Baker Specialty</span>
                </div>
                <h4 className="font-display font-black text-2xl text-brand-dark uppercase tracking-tight">
                  The Hydration and Crumb Philosophy
                </h4>
                <p className="font-sans text-xs sm:text-sm text-brand-dark/90 leading-relaxed font-semibold uppercase tracking-tight">
                  We formulate our doughs using ancient heritage landrace wheats, organic wholemeal flours, and pure filter water. We balance crumb shine with crust caramelisation, ensuring our loaves make the best foundations for toasties or standalone slices dipped in cold press rapeseed oil.
                </p>
                
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-none bg-brand-red animate-ping"></span>
                  <span className="font-mono text-[10px] text-brand-red uppercase tracking-widest font-black">Natural stoneground flour • Zero industrial enzymes or yeast powders</span>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Sourdough Lab Interactive Section */}
      <section id="sourdough-lab" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-2 mb-12">
          <span className="font-mono text-xs text-[#B91C1C] uppercase tracking-widest font-black block">Interactive Sandbox</span>
          <h3 className="font-display font-black text-3xl sm:text-5xl text-brand-dark tracking-tighter uppercase leading-none">
            The Digital Sourdough Baker Ovens
          </h3>
          <p className="font-sans text-xs sm:text-sm text-brand-dark/70 max-w-lg mx-auto font-black uppercase tracking-widest leading-normal">
            Adjust flour hydration ratios and retard timing. Slice the virtual loaf to predict bubble structure and texture before we bake it live in Salford!
          </p>
        </div>

        <SourdoughCalc />
      </section>

      {/* Lark Hill Brewery & Bar Interactive board */}
      <section id="brewery-board" className="bg-[#ECE4D8] text-brand-dark py-20 border-t-4 border-b-4 border-brand-dark px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-4">
              <span className="font-mono text-xs text-[#B91C1C] uppercase tracking-widest font-black block">Lark Hill Cellar Ovens</span>
              <h3 className="font-display font-black text-3xl sm:text-5xl text-[#1A1A1A] tracking-tighter leading-none uppercase">
                On-Site <br/>
                Lark Hill Brewery
              </h3>
              <p className="font-sans text-xs sm:text-sm text-brand-dark font-semibold uppercase tracking-tight leading-relaxed">
                We ferment and pack small craft batches of crisp lagers, juicy hazies, and heavy milk stouts right behind our brick kitchen wall in Salford.
              </p>
              <p className="font-sans text-xxs text-brand-dark/70 font-bold uppercase tracking-wide leading-relaxed">
                By integrating bakery components (such as our spent flour grains) into our brews and our beers into our sourdough loaves, we create a closed-loop culinary cycle.
              </p>

              <div className="pt-3 flex gap-4 text-xs font-mono font-black uppercase tracking-wider">
                <div className="border-l-4 border-brand-red pl-3">
                  <span className="block text-brand-dark font-black text-base">100m</span>
                  <span className="text-brand-dark/60 text-[9px]">Food Miles (Zero)</span>
                </div>
                <div className="border-l-4 border-brand-red pl-3">
                  <span className="block text-brand-dark font-black text-base">Lark Hill</span>
                  <span className="text-brand-dark/60 text-[9px]">Salford Heritage</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 border-2 border-brand-dark rounded-none overflow-hidden shadow-[6px_6px_0px_0px_#1A1A1A]">
              <img 
                src="/src/assets/images/lark_hill_brewery_1781270803595.jpg" 
                alt="Lark Hill craft beer flight"
                referrerPolicy="no-referrer"
                className="w-full h-[320px] object-cover"
              />
            </div>
          </div>

          <div className="pt-6">
            <BeerFlight />
          </div>

        </div>
      </section>

      {/* Dog Friendly segment */}
      <section id="pups-wall" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-2 mb-12">
          <span className="font-mono text-xs text-[#B91C1C] uppercase tracking-widest font-black block">Wagging Tails Welcome</span>
          <h3 className="font-display font-black text-3xl sm:text-5xl text-brand-dark tracking-tighter uppercase leading-none">
            Dog Friendly Firehouse Atmosphere
          </h3>
          <p className="font-sans text-xs sm:text-sm text-brand-dark/70 max-w-xs sm:max-w-md mx-auto font-black uppercase tracking-widest leading-normal">
            Bringing your dog along? We are completely dog-friendly and keep jars of natural baked oat treats and pure water ready in our engine bays.
          </p>
        </div>

        <DogWall />
      </section>

      {/* Booking and enquiry widgets */}
      <section id="enquiry-desk" className="bg-[#ECE4D8] text-brand-dark py-20 border-t-4 border-b-4 border-brand-dark px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4 space-y-5">
            <span className="font-mono text-xs text-[#B91C1C] uppercase tracking-widest font-black block animate-bounce">Connect with Us</span>
            <h3 className="font-display font-black text-3xl sm:text-5xl text-[#1A1A1A] tracking-tighter leading-none uppercase">
              Pre-Orders & Table Reserves
            </h3>
            <p className="font-sans text-xs sm:text-sm text-brand-dark font-semibold uppercase tracking-tight leading-relaxed">
              Planning a group event, university graduation gathering, or wanting to reserve your specialty country sourdough loaf before it sells out at noon? 
            </p>
            <p className="font-sans text-xxs text-brand-dark/70 font-bold uppercase tracking-wide leading-relaxed">
              Use our live desk widget on the right. Our team checks and logs requests in real-time, matching you with the perfect space in the firehouse.
            </p>

            <div className="space-y-3 pt-4 border-t-2 border-brand-dark/20 font-mono text-[10px] text-brand-dark font-black uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-red" />
                <span>The Crescent, Salford, Greater Manchester, M5 4NL</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-red" />
                <span>+44 161 295 0200</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-red" />
                <span>firehouse@salford.ac.uk</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactEnquiry />
          </div>

        </div>
      </section>

      {/* Styled Location segment with beautiful coordinates panel */}
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Stylized Local Map details design */}
          <div className="lg:col-span-8 bg-[#F9F7F2] border-2 border-brand-dark rounded-none p-6 md:p-10 flex flex-col justify-between relative overflow-hidden min-h-[350px] shadow-[6px_6px_0px_0px_#1A1A1A]">
            {/* Background geometric mesh lines to indicate maps look */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#B91C1C_1.5px,transparent_1.5px)] [background-size:20px_20px]"></div>
            
            <div className="relative z-10 space-y-4">
              <span className="font-mono text-xxs text-[#B91C1C] uppercase tracking-widest flex items-center gap-1.5 font-black">
                <Globe className="w-3.5 h-3.5 text-brand-red" /> Map Location Coordinates
              </span>
              <h4 className="font-display font-black text-2xl text-[#1A1A1A] uppercase tracking-tight">
                Finding The Converted Station Houses
              </h4>
              <p className="font-sans text-xs sm:text-sm text-brand-dark font-semibold uppercase tracking-tight leading-relaxed max-w-lg">
                We sit on <b className="text-brand-red font-black">The Crescent</b>, directly opposite the historical Peel Park and the main University of Salford red brick campus corridor. Commuters can reach us easily from Salford Crescent station in under 4 minutes.
              </p>
            </div>

            {/* Simulated navigation instructions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10 mt-8 text-xs font-semibold uppercase tracking-tight text-brand-dark font-sans">
              <div className="bg-[#ECE4D8] p-4 rounded-none border-2 border-brand-dark shadow-[2px_2px_0px_0px_#1A1A1A]">
                <b className="text-[#B91C1C] block font-mono text-[9px] uppercase tracking-widest font-black mb-1.5">By train</b>
                <p className="text-brand-dark/95">Salford Crescent Station is 0.2 miles away. Walk south along The Crescent.</p>
              </div>
              <div className="bg-[#ECE4D8] p-4 rounded-none border-2 border-brand-dark shadow-[2px_2px_0px_0px_#1A1A1A]">
                <b className="text-[#B91C1C] block font-mono text-[9px] uppercase tracking-widest font-black mb-1.5">By cycling</b>
                <p className="text-brand-dark/95">Secure cycling docks are installed in front of our main engine gate yards.</p>
              </div>
              <div className="bg-[#ECE4D8] p-4 rounded-none border-2 border-brand-dark shadow-[2px_2px_0px_0px_#1A1A1A]">
                <b className="text-[#B91C1C] block font-mono text-[9px] uppercase tracking-widest font-black mb-1.5">By bus</b>
                <p className="text-brand-dark/95">Alight at the University of Salford bus stop inside the Crescent route.</p>
              </div>
            </div>

            <div className="pt-6 border-t-2 border-brand-dark/30 mt-6 flex flex-wrap justify-between items-center text-brand-dark font-mono text-[10px] font-black uppercase tracking-widest">
              <span>LAT: 53.4844° N • LON: 2.2719° W</span>
              <span className="text-[#B91C1C]">Opposite Salford Museum & Art Gallery</span>
            </div>
          </div>

          {/* Opening summary panel */}
          <div className="lg:col-span-4 bg-[#F9F7F2] border-2 border-brand-dark rounded-none p-6 flex flex-col justify-between shadow-[6px_6px_0px_0px_#1A1A1A] text-brand-dark">
            <div className="space-y-4">
              <div className="h-10 w-10 border-2 border-brand-dark bg-brand-dark flex items-center justify-center text-[#F9F7F2] rounded-none">
                <Info className="w-5 h-5" />
              </div>
              
              <h4 className="font-display font-black text-brand-dark text-base uppercase tracking-tight">Weekly Schedule At-a-glance</h4>
              <p className="font-sans text-xs text-brand-dark font-bold uppercase tracking-tight leading-relaxed">
                We pull shutters on Sundays & Mondays to refresh our flour starters and maintain local sanitations.
              </p>
            </div>

            <div className="space-y-2.5 mt-6 font-mono font-black uppercase tracking-wider text-[11px] text-brand-dark">
              <div className="flex justify-between py-1.5 border-b-2 border-brand-dark/10">
                <span className="opacity-70">Tue - Wed</span>
                <span className="text-[#1A1A1A]">8:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between py-1.5 border-b-2 border-brand-dark/10">
                <span className="opacity-70">Thursday</span>
                <span className="text-[#1A1A1A]">8:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between py-1.5 border-b-2 border-brand-dark/10 text-brand-red">
                <span>Friday</span>
                <span className="font-extrabold text-[#B91C1C]">8:00 AM - 9:00 PM</span>
              </div>
              <div className="flex justify-between py-1.5 border-b-2 border-brand-dark/10">
                <span className="opacity-70">Saturday</span>
                <span className="text-[#1A1A1A]">9:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between py-1.5 text-brand-dark/40">
                <span>Sun - Mon</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-white py-12 px-4 text-xs font-mono font-black uppercase tracking-widest border-t-4 border-brand-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h5 className="font-display font-black text-white text-lg">The Old Fire Station</h5>
            <p className="text-white/50 text-[10px] font-black tracking-widest">A University of Salford Partnership Space • All Rights Reserved 2026</p>
          </div>

          <div className="flex gap-4">
            <a href="https://instagram.com" referrerPolicy="no-referrer" target="_blank" className="p-2 border-2 border-white bg-brand-red text-white hover:bg-[#F9F7F2] hover:text-brand-dark rounded-none transition">
              <Instagram className="w-4 h-4" />
            </a>
          </div>

          <div className="text-center md:text-right text-[10px] text-white/50">
            <span>Actively Reducing Environmental Footprint • 100% Sustainable Grain</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
