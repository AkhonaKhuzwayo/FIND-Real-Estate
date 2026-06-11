import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import FeaturesSection from './components/FeaturesSection';
import InteractiveSearch from './components/InteractiveSearch';
import ServicesSection from './components/ServicesSection';
import BeyondBuyingSection from './components/BeyondBuyingSection';
import TestimonialsSection from './components/TestimonialsSection';
import AgentDirectory from './components/AgentDirectory';
import ResourcesSection from './components/ResourcesSection';
import Footer from './components/Footer';
import AIConcierge from './components/AIConcierge';

export default function App() {
  // Favorites storage
  const [favorites, setFavorites] = useState<string[]>([]);

  // Smooth scroll helper
  const scrollToAnchor = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Sync favorites on startup
  useEffect(() => {
    const saved = localStorage.getItem('find-favorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (err) {
        console.warn("Could not load saved favorites", err);
      }
    }
  }, []);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem('find-favorites', JSON.stringify(updated));
      return updated;
    });
  };

  // Search filter options state passing
  const [searchCity, setSearchCity] = useState('');
  const [searchMinPrice, setSearchMinPrice] = useState(0);
  const [searchCategory, setSearchCategory] = useState('');

  const handleHeroSearchAction = (filters: { city: string; minPrice: number; category: string }) => {
    setSearchCity(filters.city);
    setSearchMinPrice(filters.minPrice);
    setSearchCategory(filters.category);
    // Smooth scroll down to registry scroller anchor
    setTimeout(() => scrollToAnchor('search-portal'), 100);
  };

  // AI Concierge linkage state
  const [aiPromptInput, setAiPromptInput] = useState<string | null>(null);

  const handleIntroduceAgent = (agentName: string, specialty: string) => {
    setAiPromptInput(`Introduce me to ${agentName} to discuss our spatial interest in ${specialty}!`);
  };

  const clearAiPrompt = () => {
    setAiPromptInput(null);
  };

  return (
    <div className="bg-art-bg text-art-ink min-h-screen font-sans selection:bg-art-accent/20">
      
      {/* Header element */}
      <Header
        onSearchClick={() => scrollToAnchor('search-portal')}
        onAgentsClick={() => scrollToAnchor('agents')}
        onFavoritesClick={() => {
          // If clicked, we can clear filters and focus the search view
          setSearchCategory('');
          setSearchCity('');
          setSearchMinPrice(0);
          scrollToAnchor('search-portal');
        }}
        onAboutClick={() => scrollToAnchor('about')}
        favCount={favorites.length}
      />

      {/* Main core pages */}
      <main>
        {/* Animated Hero banner */}
        <Hero onSearch={handleHeroSearchAction} />

        {/* Clouds philosophy intro */}
        <AboutSection />

        {/* Arrow marquee layout */}
        <FeaturesSection />

        {/* Immersive searchable listings portal */}
        <InteractiveSearch
          initialCity={searchCity}
          initialMinPrice={searchMinPrice}
          initialCategory={searchCategory}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />

        {/* Expanded Services tabs: Buy, Sell, Rent widgets */}
        <ServicesSection />

        {/* High-end Testimonials slider */}
        <TestimonialsSection />

        {/* Broker agents profile listings */}
        <AgentDirectory onIntroduceAgent={handleIntroduceAgent} />

        {/* Secondary programs information cards */}
        <BeyondBuyingSection />

        {/* Intelligence publications blogs cards */}
        <ResourcesSection />
      </main>

      {/* Footer credits and layout mapping */}
      <Footer />

      {/* Floating conversational intelligence concierge */}
      <AIConcierge
        externalPrompt={aiPromptInput}
        onClearExternalPrompt={clearAiPrompt}
      />

    </div>
  );
}
