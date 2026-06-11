import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { listings } from '../data/listings';
import { Listing } from '../types';
import { Heart, Home, Bed, Bath, Trees, HeartOff, SlidersHorizontal, CalendarDays, X, CheckSquare, Sparkles } from 'lucide-react';

interface InteractiveSearchProps {
  initialCity?: string;
  initialMinPrice?: number;
  initialCategory?: string;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export default function InteractiveSearch({
  initialCity = '',
  initialMinPrice = 0,
  initialCategory = '',
  favorites,
  onToggleFavorite
}: InteractiveSearchProps) {
  // Filters State
  const [cityFilter, setCityFilter] = useState(initialCity);
  const [categoryFilter, setCategoryFilter] = useState(initialCategory);
  const [typeFilter, setTypeFilter] = useState<'all' | 'buy' | 'rent'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(6000000);
  const [minPrice, setMinPrice] = useState<number>(initialMinPrice);

  // Active tour booking state
  const [selectedTourListing, setSelectedTourListing] = useState<Listing | null>(null);
  const [tourName, setTourName] = useState('');
  const [tourEmail, setTourEmail] = useState('');
  const [tourDate, setTourDate] = useState('');
  const [tourSuccess, setTourSuccess] = useState(false);

  // Memoized listings filter
  const filteredListings = useMemo(() => {
    return listings.filter(item => {
      if (cityFilter && item.city !== cityFilter) return false;
      if (categoryFilter && item.category !== categoryFilter) return false;
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (item.price < minPrice || item.price > maxPrice) return false;
      return true;
    });
  }, [cityFilter, categoryFilter, typeFilter, minPrice, maxPrice]);

  const categories = ['All Concept Styles', 'Penthouse', 'Villas', 'Mid-Century', 'Lofts', 'High-Rise', 'Historic'];

  const handleBookTour = (e: React.FormEvent) => {
    e.preventDefault();
    if (tourName && tourEmail && tourDate) {
      setTourSuccess(true);
      setTimeout(() => {
        setTourSuccess(false);
        setSelectedTourListing(null);
        setTourName('');
        setTourEmail('');
        setTourDate('');
      }, 4000);
    }
  };

  return (
    <section
      id="search-portal"
      className="bg-art-bg py-20 px-6 min-h-screen relative text-art-ink border-b border-art-line"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Title / Intro */}
        <div className="text-left mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-art-accent font-semibold mb-2">Exquisite Asset Registry</p>
          <h2 className="font-serif font-light text-3xl md:text-5xl text-art-ink">
            Explore <span className="text-art-accent font-bold font-serif italic">Active</span> Portfolios
          </h2>
          <p className="text-art-muted text-sm font-light max-w-xl mt-3">
            Interact with our active registry. Toggle architectural styles, budgets, and leasehold filters to discover ideal matches.
          </p>
        </div>

        {/* Filters Panel Box */}
        <div className="bg-white border border-art-line rounded-none p-6 mb-12 shadow-[12px_12px_0px_rgba(26,26,26,0.06)] grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          
          {/* Concept selection */}
          <div className="flex flex-col text-left space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-art-muted flex items-center space-x-1 font-semibold">
              <SlidersHorizontal className="w-3 h-3 text-art-accent" />
              <span>Aesthetic Concept</span>
            </span>
            <select
              id="search-concept-filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-art-bg border border-art-line py-2.5 px-4 rounded-none text-xs text-art-ink focus:outline-none focus:border-art-accent w-full cursor-pointer"
            >
              {categories.map((cat, i) => (
                <option key={i} value={cat === 'All Concept Styles' ? '' : cat} className="bg-white text-art-ink">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Region Location Filter */}
          <div className="flex flex-col text-left space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-art-muted flex items-center space-x-1 font-semibold">
              <Home className="w-3 h-3 text-art-accent" />
              <span>Executive Region</span>
            </span>
            <select
              id="search-city-filter"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="bg-art-bg border border-art-line py-2.5 px-4 rounded-none text-xs text-art-ink focus:outline-none focus:border-art-accent w-full cursor-pointer"
            >
              <option value="" className="bg-white text-art-ink">All Regions</option>
              <option value="Philadelphia" className="bg-white text-art-ink">Philadelphia, PA</option>
              <option value="Miami" className="bg-white text-art-ink">Miami Beach, FL</option>
              <option value="New York" className="bg-white text-art-ink">New York, NY</option>
            </select>
          </div>

          {/* Acquisition Type Filter */}
          <div className="flex flex-col text-left space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-art-muted font-semibold">Transaction Type</span>
            <div className="grid grid-cols-3 gap-1 bg-art-bg border border-art-line p-1 rounded-none">
              {(['all', 'buy', 'rent'] as const).map((mode) => (
                <button
                  id={`type-btn-${mode}`}
                  key={mode}
                  onClick={() => {
                    setTypeFilter(mode);
                    if (mode === 'rent') {
                      setMaxPrice(30000);
                      setMinPrice(0);
                    } else if (mode === 'buy') {
                      setMaxPrice(10000000);
                      setMinPrice(0);
                    } else {
                      setMaxPrice(10000000);
                    }
                  }}
                  className={`py-1.5 px-2 rounded-none text-[10px] font-mono uppercase tracking-wider text-center transition-all cursor-pointer ${
                    typeFilter === mode
                      ? 'bg-art-ink text-art-bg font-semibold shadow'
                      : 'text-art-muted hover:text-art-ink'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Price Cap Threshold Slider */}
          <div className="flex flex-col text-left space-y-1.5">
            <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-art-muted font-semibold">
              <span>Max Price Target</span>
              <span className="text-art-ink font-bold">
                {typeFilter === 'rent'
                  ? `$${(maxPrice / 1000).toFixed(0)}k/mo`
                  : `$${(maxPrice / 1000000).toFixed(1)}M`}
              </span>
            </div>
            <input
              id="search-price-slider"
              type="range"
              min={typeFilter === 'rent' ? 5000 : 500000}
              max={typeFilter === 'rent' ? 30000 : 10000000}
              step={typeFilter === 'rent' ? 1000 : 250000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1 bg-art-ink rounded-none appearance-none cursor-pointer accent-art-accent border border-art-line"
            />
          </div>

        </div>

        {/* Main listings output */}
        {filteredListings.length === 0 ? (
          <div className="p-16 border border-art-line bg-white rounded-none shadow-sm text-center flex flex-col items-center">
            <HeartOff className="w-12 h-12 text-art-accent mb-4 stroke-[1]" />
            <h4 className="font-serif font-black italic text-lg text-art-ink mb-2">No Properties Found</h4>
            <p className="text-art-muted text-sm max-w-sm">No listings fit your specific aesthetic caps. Try adapting the filters or clearing constraints.</p>
            <button
              id="reset-filters"
              onClick={() => {
                setCityFilter('');
                setCategoryFilter('');
                setTypeFilter('all');
                setMaxPrice(6000000);
                setMinPrice(0);
              }}
              className="mt-6 px-5 py-2.5 rounded-none bg-art-ink text-art-bg text-xs font-mono uppercase tracking-widest hover:bg-art-accent transition-colors cursor-pointer"
            >
              Reset Constraints
            </button>
          </div>
        ) : (
          <motion.div
            id="listings-cards-container"
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredListings.map((item) => {
                const isFav = favorites.includes(item.id);
                return (
                  <motion.div
                    id={`property-card-${item.id}`}
                    key={item.id}
                    layoutOnMount
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="group bg-white border border-art-line hover:border-art-accent rounded-none overflow-hidden shadow-[12px_12px_0px_rgba(197,160,89,0.12)] hover:shadow-[16px_16px_0px_rgba(197,160,89,0.25)] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Image container layout */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transform scale-100 transition-transform duration-[4s] group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4 z-10 flex space-x-2">
                          <span className="bg-white/95 border border-art-line text-[9px] font-mono font-medium uppercase text-art-ink px-2 py-0.5 rounded-none">
                            {item.category}
                          </span>
                          <span className={`border text-[9px] font-mono uppercase px-2 py-0.5 rounded-none ${
                            item.type === 'buy'
                              ? 'bg-art-accent text-white border-art-accent animate-pulse'
                              : 'bg-white/90 text-art-ink border-art-line'
                          }`}>
                            {item.type === 'buy' ? 'Ownership' : 'Lease'}
                          </span>
                        </div>

                        {/* Favorite Heart Toggler */}
                        <button
                          id={`fav-toggle-${item.id}`}
                          onClick={() => onToggleFavorite(item.id)}
                          className="absolute top-4 right-4 z-10 p-2 rounded-none bg-white/95 border border-art-line text-art-muted hover:text-red-500 hover:border-red-400 transition-all cursor-pointer"
                          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                        >
                          <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>

                        <div className="absolute bottom-4 left-4 z-10">
                          <span className="bg-white/95 border border-art-line text-xs font-mono font-bold text-art-ink px-3 py-1.5 rounded-none shadow-sm">
                            ${item.price.toLocaleString()}{item.type === 'rent' ? '/mo' : ''}
                          </span>
                        </div>
                      </div>

                      {/* Content summary */}
                      <div className="p-6 text-left">
                        <h4 className="font-serif font-black italic text-lg text-art-ink group-hover:text-art-accent transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-art-muted text-xs font-mono mt-1.5 truncate uppercase tracking-wider">
                          {item.location}
                        </p>
                        <p className="font-sans font-light text-art-ink/80 text-xs mt-3 line-clamp-2 leading-relaxed h-[36px]">
                          {item.description}
                        </p>

                        {/* Property size indicators */}
                        <div className="grid grid-cols-3 gap-2 border-t border-art-line pt-4 mt-5 text-[10px] font-mono uppercase text-art-muted">
                          <span className="flex items-center space-x-1">
                            <Bed className="w-3.5 h-3.5 text-art-accent" />
                            <span>{item.beds} Bed</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Bath className="w-3.5 h-3.5 text-art-accent" />
                            <span>{item.baths} Bath</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Trees className="w-3.5 h-3.5 text-art-accent" />
                            <span>{item.sqft.toLocaleString()} SqFt</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Book Tour Trigger Controls button */}
                    <div className="p-6 pt-0 border-t border-art-line/50 mt-2">
                      <button
                        id={`schedule-tour-${item.id}`}
                        onClick={() => setSelectedTourListing(item)}
                        className="w-full bg-art-bg hover:bg-art-ink text-art-ink hover:text-art-bg border border-art-line hover:border-art-ink py-2 rounded-none text-xs font-serif font-bold italic tracking-wider transition-colors cursor-pointer"
                      >
                        Request Private Tour
                      </button>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Tour Booking Slide-in Modal Drawer */}
      <AnimatePresence>
        {selectedTourListing && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            {/* Backdrop cover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTourListing(null)}
              className="absolute inset-0 bg-art-ink/40 backdrop-blur-xs"
            />

            {/* Shift drawer cabinet */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
              className="bg-white border-l border-art-line w-full max-w-md h-full relative z-10 py-10 px-8 flex flex-col justify-between text-left shadow-2xl text-art-ink"
            >
              <div>
                <button
                  id="close-tour-drawer"
                  onClick={() => setSelectedTourListing(null)}
                  className="absolute top-6 right-6 text-art-muted hover:text-art-ink transition-colors cursor-pointer"
                  title="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-2 text-art-accent font-mono text-[10px] uppercase tracking-wider mb-2 font-bold">
                  <CalendarDays className="w-4 h-4 text-art-accent" />
                  <span>Interactive booking schedule</span>
                </div>
                
                <h4 className="font-serif font-black italic text-xl text-art-ink">Arrange Private Tour</h4>
                <p className="text-art-muted text-xs font-light mt-1 mb-8">Scheduling high-fidelity physical showings on customized luxury vehicles.</p>
                
                {/* Embedded miniature summary of listing */}
                <div className="bg-art-bg border border-art-line p-4 rounded-none flex items-center space-x-4 mb-8">
                  <img
                    src={selectedTourListing.image}
                    alt={selectedTourListing.title}
                    className="w-16 h-16 rounded-none object-cover border border-art-line"
                  />
                  <div>
                    <h5 className="font-serif font-bold italic text-sm text-art-ink">{selectedTourListing.title}</h5>
                    <p className="text-art-muted text-xs truncate max-w-[200px]">{selectedTourListing.location}</p>
                    <p className="text-art-accent font-mono text-xs mt-1 font-bold">${selectedTourListing.price.toLocaleString()}</p>
                  </div>
                </div>

                {tourSuccess ? (
                  <div className="bg-art-bg border border-art-line p-6 rounded-none text-center space-y-3 flex flex-col items-center py-12">
                    <CheckSquare className="w-10 h-10 text-art-accent" />
                    <h5 className="font-serif font-bold italic text-art-accent text-lg">Showing Requested Successfully</h5>
                    <p className="text-art-muted text-xs max-w-xs leading-relaxed">
                      We will verify spatial availability on requested date and notify you with luxury transit arrangements.
                    </p>
                  </div>
                ) : (
                  <form id="book-tour-form" onSubmit={handleBookTour} className="space-y-4">
                    <div className="flex flex-col space-y-1">
                      <label className="text-xs text-art-muted font-mono font-semibold">Your Name</label>
                      <input
                        id="tour-username"
                        type="text"
                        placeholder="Dr. Sterling Kincaid"
                        value={tourName}
                        onChange={(e) => setTourName(e.target.value)}
                        required
                        className="bg-art-bg border border-art-line rounded-none px-4 py-2.5 text-xs text-art-ink focus:outline-none focus:border-art-accent w-full"
                      />
                    </div>

                    <div className="flex flex-col space-y-1">
                      <label className="text-xs text-art-muted font-mono font-semibold">Contact Email</label>
                      <input
                        id="tour-useremail"
                        type="email"
                        placeholder="name@executivelease.dev"
                        value={tourEmail}
                        onChange={(e) => setTourEmail(e.target.value)}
                        required
                        className="bg-art-bg border border-art-line rounded-none px-4 py-2.5 text-xs text-art-ink focus:outline-none focus:border-art-accent w-full"
                      />
                    </div>

                    <div className="flex flex-col space-y-1">
                      <label className="text-xs text-art-muted font-mono font-semibold">Desired Date</label>
                      <input
                        id="tour-userdate"
                        type="date"
                        value={tourDate}
                        onChange={(e) => setTourDate(e.target.value)}
                        required
                        className="bg-art-bg border border-art-line rounded-none px-4 py-2.5 text-xs text-art-ink focus:outline-none focus:border-art-accent w-full cursor-pointer"
                      />
                    </div>

                    <button
                      id="tour-form-submit"
                      type="submit"
                      className="w-full bg-art-ink hover:bg-art-accent text-art-bg hover:text-white font-serif font-bold italic text-xs tracking-widest py-3 rounded-none mt-6 uppercase cursor-pointer transition-colors"
                    >
                      Book Tour
                    </button>
                  </form>
                )}
              </div>

              <div className="text-[10px] font-mono text-art-muted border-t border-art-line pt-4 flex justify-between">
                <span>Subject to vetting rules</span>
                <span>© FIND Curation</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
