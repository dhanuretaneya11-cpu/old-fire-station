import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Heart, Sparkles, MapPin, Bone, Check } from 'lucide-react';

interface DogVisitor {
  id: string;
  name: string;
  breed: string;
  favoriteSpot: string;
  likes: number;
  loved?: boolean;
}

export default function DogWall() {
  const [dogs, setDogs] = useState<DogVisitor[]>([
    {
      id: '1',
      name: 'Winston',
      breed: 'Golden Retriever',
      favoriteSpot: 'The Engine Bay sunbeams',
      likes: 42,
      loved: false
    },
    {
      id: '2',
      name: 'Bella',
      breed: 'Cocker Spaniel',
      favoriteSpot: 'By the warm wood burner',
      likes: 29,
      loved: false
    },
    {
      id: '3',
      name: 'Barnaby',
      breed: 'dachshund',
      favoriteSpot: 'Under the heavy oak benches',
      likes: 35,
      loved: false
    }
  ]);

  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [favoriteSpot, setFavoriteSpot] = useState('By the warm wood burner');
  const [submitted, setSubmitted] = useState(false);

  const spots = [
    'By the warm wood burner',
    'The Engine Bay sunbeams',
    'Under the heavy oak benches',
    'Directly in front of the bakery trays',
    'The cozy velvet lounge corner',
    'Our outdoor cobbled courtyard'
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !breed) return;

    const newDog: DogVisitor = {
      id: Date.now().toString(),
      name,
      breed,
      favoriteSpot,
      likes: 1,
      loved: true
    };

    setDogs([newDog, ...dogs]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setBreed('');
    }, 3000);
  };

  const handleLove = (id: string) => {
    setDogs(dogs.map(dog => {
      if (dog.id === id) {
        return {
          ...dog,
          likes: dog.loved ? dog.likes - 1 : dog.likes + 1,
          loved: !dog.loved
        };
      }
      return dog;
    }));
  };

  return (
    <div id="dog-wall-widget" className="bg-[#F9F7F2] border-2 border-brand-dark rounded-none p-6 shadow-[6px_6px_0px_0px_#1A1A1A]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-display font-black text-xl text-brand-dark flex items-center gap-2 uppercase tracking-tight">
            <Bone className="w-5 h-5 text-brand-red stroke-[2.5]" />
            Salford Pups of the Week
          </h3>
          <p className="font-mono text-xxs text-brand-dark uppercase tracking-widest mt-1 opacity-70">We are 100% dog-friendly inside & outside, bring your pals!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Gallery */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {dogs.map((dog) => (
            <motion.div 
              key={dog.id}
              layout
              className="bg-transparent border-2 border-brand-dark rounded-none overflow-hidden flex flex-col justify-between"
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-display font-black uppercase text-sm text-brand-dark leading-tight">{dog.name}</h4>
                    <p className="font-mono text-[10px] uppercase font-bold text-brand-red">{dog.breed}</p>
                  </div>
                  <button 
                    onClick={() => handleLove(dog.id)}
                    className={`p-1.5 rounded-none border-2 transition-all flex items-center justify-center ${
                      dog.loved 
                        ? 'bg-brand-red border-brand-dark text-white font-bold scale-105' 
                        : 'border-brand-dark text-brand-dark hover:text-brand-red hover:bg-brand-dark/5'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5 fill-current" />
                  </button>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-brand-dark/20">
                  <span className="font-mono text-[9px] text-brand-dark uppercase tracking-wider font-extrabold flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-brand-red" /> Favorite Hangout
                  </span>
                  <p className="font-sans text-xs text-brand-dark/80 italic font-medium leading-relaxed">
                    "{dog.favoriteSpot}"
                  </p>
                </div>
              </div>

              <div className="bg-brand-dark/5 px-4 py-2 border-t-2 border-brand-dark flex justify-between items-center text-brand-dark">
                <span className="font-mono text-[10px] flex items-center gap-1 font-bold uppercase">
                  <Heart className="w-3 h-3 text-brand-red fill-current" /> {dog.likes} love
                </span>
                
                <span className="font-mono text-[8px] text-[#F9F7F2] bg-[#B91C1C] border border-brand-dark px-1.5 py-0.5 rounded-none uppercase font-black">
                  PUP APPROVED
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Form to submit dog */}
        <div className="lg:col-span-5 bg-brand-dark text-[#F9F7F2] border-2 border-brand-dark rounded-none p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Camera className="w-4 h-4 text-brand-red" />
              <h4 className="font-display font-black text-sm uppercase tracking-wider text-white">Guest Pup Submit</h4>
            </div>
            
            <p className="font-sans text-xs text-white/80 leading-relaxed mb-4 font-medium">
              Sitting with us right now? Input your furry friend's name to see them on our virtual resident board!
            </p>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <form onSubmit={handleRegister} className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-white/70 uppercase tracking-widest font-black block">Dog's Name</label>
                    <input 
                      type="text" 
                      required 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rufus"
                      className="w-full bg-[#F9F7F2] border-2 border-brand-dark text-brand-dark font-medium placeholder-brand-dark/40 px-3 py-1.5 text-xs focus:outline-none focus:border-brand-red rounded-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-white/70 uppercase tracking-widest font-black block">Dog Breed</label>
                    <input 
                      type="text" 
                      required 
                      value={breed}
                      onChange={(e) => setBreed(e.target.value)}
                      placeholder="e.g. French Bulldog"
                      className="w-full bg-[#F9F7F2] border-2 border-brand-dark text-brand-dark font-medium placeholder-brand-dark/40 px-3 py-1.5 text-xs focus:outline-none focus:border-brand-red rounded-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[10px] text-white/70 uppercase tracking-widest font-black block">Favorite spot</label>
                    <select 
                      value={favoriteSpot} 
                      onChange={(e) => setFavoriteSpot(e.target.value)}
                      className="w-full bg-[#F9F7F2] border-2 border-brand-dark text-brand-dark font-black px-2.5 py-1.5 text-xs focus:outline-none focus:border-brand-red rounded-none"
                    >
                      {spots.map((spot, i) => (
                        <option key={i} value={spot}>{spot}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#B91C1C] hover:bg-brand-red text-white border-2 border-brand-dark font-display font-black text-xs py-2.5 uppercase tracking-wider transition shadow-[2px_2px_0px_0px_#ECE4D8] rounded-none cursor-pointer"
                  >
                    Add pup profile
                  </button>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#2D2D2D] border-2 border-brand-red rounded-none p-5 text-center flex flex-col items-center justify-center min-h-[180px]"
                >
                  <div className="h-10 w-10 border-2 border-brand-red bg-brand-red text-white flex items-center justify-center mb-3 rounded-none">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                  <h4 className="font-display font-black text-[#F9F7F2] text-sm uppercase tracking-tight">Pup Registered!</h4>
                  <p className="font-sans text-xs text-[#F9F7F2]/80 mt-1 leading-relaxed font-bold uppercase">
                    Your pup is live on our local guest board!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="text-[10px] font-mono text-white/60 border-t-2 border-brand-red mt-4 pt-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-brand-red" />
            <span>*We keep dog biscuits and fresh bowls of water in the engine bay!</span>
          </div>
        </div>
      </div>
    </div>
  );
}
