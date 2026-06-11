import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, DollarSign, Home as HomeIcon, ChevronRight } from 'lucide-react';

interface HeroProps {
  onSearch: (filters: { city: string; minPrice: number; category: string }) => void;
}

export default function Hero({ onSearch }: HeroProps) {
  const [city, setCity] = useState('');
  const [minPrice, setMinPrice] = useState(0);
  const [category, setCategory] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ city, minPrice, category });
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-art-bg pt-28 pb-16 px-6"
    >
      {/* Background elegant architectural line overlay decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1.5px)] [background-size:24px_24px] opacity-[0.07] pointer-events-none" />
      <div className="absolute left-[80px] top-0 bottom-0 w-px bg-art-line pointer-events-none hidden lg:block" />

      {/* Main Hero Container */}
      <div className="w-full max-w-5xl text-center z-10 flex flex-col items-center">
        {/* Animated tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-2 px-3 py-1 rounded-none border border-art-line bg-white/70 text-[10px] font-mono uppercase tracking-widest text-art-ink mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-art-accent animate-pulse" />
          <span>FIND Curated Real Estate Portfolio</span>
        </motion.div>

        {/* Grand Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif font-light text-5xl md:text-8xl tracking-tight text-art-ink leading-[0.85] mb-6 uppercase"
        >
          Find What <br />
          <span className="font-serif font-bold italic text-art-accent mt-2 block">Moves You</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-art-muted font-sans font-light text-sm md:text-lg max-w-xl leading-relaxed mb-12"
        >
          Expert agents. Real guidance. A smarter path to homeownership.
        </motion.p>

        {/* Signature Architecture Image Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.3 }}
          className="w-full relative rounded-none overflow-hidden border border-art-line shadow-[20px_20px_0px_var(--color-art-accent)] mb-14 aspect-[21/9] max-h-[480px] group cursor-pointer bg-white"
          onClick={() => onSearch({ city: '', minPrice: 0, category: '' })}
        >
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent z-10 transition-opacity group-hover:opacity-60" />
          <img
            id="hero-main-img"
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600"
            alt="Minimalist design terrace penthouse"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transform scale-100 transition-transform duration-[4s] group-hover:scale-105"
          />
          {/* Subtle details on the image */}
          <div className="absolute bottom-6 left-6 z-20 text-left">
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#FFF]/70 mb-1">Featured Residence</p>
            <h3 className="font-serif font-bold italic text-white text-lg md:text-2xl">The Terraces at Rittenhouse</h3>
            <p className="text-[#FFF]/80 text-xs font-light">Suite 402 • Philadelphia, PA</p>
          </div>
          <div className="absolute bottom-6 right-6 z-20 flex items-center space-x-1 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-none text-xs text-white border border-white/20 transition-colors group-hover:bg-white/20">
            <span className="font-mono text-[10px] uppercase tracking-widest">Explore Details</span>
            <ChevronRight className="w-3.5 h-3.5 text-art-accent" />
          </div>
        </motion.div>

        {/* Quick Search Selector Form Widget */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          onSubmit={handleSubmit}
          className="w-full max-w-4xl bg-white border border-art-line rounded-none p-4 md:p-6 shadow-[12px_12px_0px_var(--color-art-ink)] grid grid-cols-1 md:grid-cols-4 gap-4 items-center"
        >
          {/* Location selector */}
          <div className="flex flex-col text-left px-2 border-b md:border-b-0 md:border-r border-art-line pb-3 md:pb-0">
            <label className="flex items-center space-x-1.5 text-art-muted font-mono text-[9px] uppercase tracking-wider mb-1.5">
              <MapPin className="w-3.5 h-3.5 text-art-accent" />
              <span>Location</span>
            </label>
            <select
              id="hero-location-select"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="bg-transparent text-art-ink font-serif font-bold italic text-sm focus:outline-none w-full cursor-pointer"
            >
              <option value="" className="bg-[#fff] text-zinc-600">All Executive Regions</option>
              <option value="Philadelphia" className="bg-[#fff] text-art-ink">Philadelphia, PA</option>
              <option value="Miami" className="bg-[#fff] text-art-ink">Miami Beach, FL</option>
              <option value="New York" className="bg-[#fff] text-art-ink">New York, NY</option>
            </select>
          </div>

          {/* Budget selector */}
          <div className="flex flex-col text-left px-2 border-b md:border-b-0 md:border-r border-art-line pb-3 md:pb-0">
            <label className="flex items-center space-x-1.5 text-art-muted font-mono text-[9px] uppercase tracking-wider mb-1.5">
              <DollarSign className="w-3.5 h-3.5 text-art-accent" />
              <span>Minimum Budget</span>
            </label>
            <select
              id="hero-budget-select"
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
              className="bg-transparent text-art-ink font-serif font-bold italic text-sm focus:outline-none w-full cursor-pointer"
            >
              <option value={0} className="bg-[#fff] text-zinc-600">No Minimum Limit</option>
              <option value={900000} className="bg-[#fff] text-art-ink">$900k+</option>
              <option value={1500000} className="bg-[#fff] text-art-ink">$1.5M+</option>
              <option value={3000000} className="bg-[#fff] text-art-ink">$3.0M+</option>
              <option value={5000000} className="bg-[#fff] text-art-ink">$5.0M+</option>
            </select>
          </div>

          {/* Property Category Type */}
          <div className="flex flex-col text-left px-2 border-b md:border-b-0 pb-3 md:pb-0 mr-4">
            <label className="flex items-center space-x-1.5 text-art-muted font-mono text-[9px] uppercase tracking-wider mb-1.5">
              <HomeIcon className="w-3.5 h-3.5 text-art-accent" />
              <span>Aesthetic Concept</span>
            </label>
            <select
              id="hero-concept-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent text-art-ink font-serif font-bold italic text-sm focus:outline-none w-full cursor-pointer"
            >
              <option value="" className="bg-[#fff] text-zinc-600">All Concepts</option>
              <option value="Penthouse" className="bg-[#fff] text-art-ink">Penthouse Gardens</option>
              <option value="Villas" className="bg-[#fff] text-art-ink">Minimalist Villas</option>
              <option value="Mid-Century" className="bg-[#fff] text-art-ink">Mid-Century Brutalism</option>
              <option value="Lofts" className="bg-[#fff] text-art-ink">Converted Lofts</option>
            </select>
          </div>

          {/* Action trigger Search Button */}
          <button
            id="hero-submit-search"
            type="submit"
            className="w-full bg-art-ink hover:bg-art-accent text-art-bg font-serif font-bold italic text-xs tracking-widest py-3 px-6 rounded-none flex items-center justify-center space-x-2 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>FIND NOW</span>
          </button>
        </motion.form>
      </div>
    </section>
  );
}
