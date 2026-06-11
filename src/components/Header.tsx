import { useState, useEffect } from 'react';
import { Menu, X, Landmark, Heart, Sparkles, User } from 'lucide-react';

interface HeaderProps {
  onSearchClick: () => void;
  onAgentsClick: () => void;
  onFavoritesClick: () => void;
  onAboutClick: () => void;
  favCount: number;
}

export default function Header({
  onSearchClick,
  onAgentsClick,
  onFavoritesClick,
  onAboutClick,
  favCount
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-nav-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-art-bg/90 backdrop-blur-md shadow-sm border-b border-art-line py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          id="logo-anchor"
          href="#"
          className="flex items-center space-x-2 text-art-ink group"
        >
          <Landmark className="w-5 h-5 text-art-accent group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-serif font-black italic text-2xl tracking-[0.05em] text-art-ink group-hover:text-art-accent transition-colors">
            FIND
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-wider font-semibold">
          <button
            id="nav-search-btn"
            onClick={onSearchClick}
            className="text-art-ink/75 hover:text-art-accent text-xs font-semibold tracking-widest transition-colors cursor-pointer"
          >
            Search
          </button>
          <button
            id="nav-agents-btn"
            onClick={onAgentsClick}
            className="text-art-ink/75 hover:text-art-accent text-xs font-semibold tracking-widest transition-colors cursor-pointer"
          >
            Agents
          </button>
          <a
            id="nav-services-anchor"
            href="#services"
            className="text-art-ink/75 hover:text-art-accent text-xs font-semibold tracking-widest transition-colors"
          >
            Inside FIND
          </a>
          <a
            id="nav-testimonials-anchor"
            href="#testimonials"
            className="text-art-ink/75 hover:text-art-accent text-xs font-semibold tracking-widest transition-colors"
          >
            Testimonials
          </a>
          <button
            id="nav-about-btn"
            onClick={onAboutClick}
            className="text-art-ink/75 hover:text-art-accent text-xs font-semibold tracking-widest transition-colors cursor-pointer"
          >
            About
          </button>
        </nav>

        {/* Action Controls */}
        <div id="author-controls" className="hidden md:flex items-center space-x-4">
          <button
            id="header-favs-btn"
            onClick={onFavoritesClick}
            className="relative p-2 text-art-ink/70 hover:text-red-500 transition-colors"
            title="Favorites"
          >
            <Heart className={`w-5 h-5 ${favCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
            {favCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-art-accent text-[9px] text-white font-bold flex items-center justify-center">
                {favCount}
              </span>
            )}
          </button>
          <button
            id="header-signin-btn"
            className="flex items-center space-x-1 px-4 py-1.5 rounded-none border border-art-ink text-art-ink hover:bg-art-ink hover:text-art-bg text-xs font-mono tracking-wider transition-all"
          >
            <User className="w-3.5 h-3.5" />
            <span>SIGN IN</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-drawer-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-art-ink hover:text-art-accent focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-art-bg border-t border-art-line py-6 px-6 space-y-4 absolute top-full left-0 w-full flex flex-col shadow-lg transition-all duration-300"
        >
          <button
            id="mob-nav-search-btn"
            onClick={() => {
              onSearchClick();
              setMobileMenuOpen(false);
            }}
            className="text-left py-2 text-art-ink hover:text-art-accent font-serif italic text-lg tracking-wide border-b border-art-line"
          >
            Search Registry
          </button>
          <button
            id="mob-nav-agents-btn"
            onClick={() => {
              onAgentsClick();
              setMobileMenuOpen(false);
            }}
            className="text-left py-2 text-art-ink hover:text-art-accent font-serif italic text-lg tracking-wide border-b border-art-line"
          >
            Meet the Agents
          </button>
          <a
            id="mob-nav-services"
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-art-ink hover:text-art-accent font-serif italic text-lg tracking-wide border-b border-art-line"
          >
            Inside FIND
          </a>
          <a
            id="mob-nav-testimonials"
            href="#testimonials"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-art-ink hover:text-art-accent font-serif italic text-lg tracking-wide border-b border-art-line"
          >
            Testimonials
          </a>
          <button
            id="mob-nav-about-btn"
            onClick={() => {
              onAboutClick();
              setMobileMenuOpen(false);
            }}
            className="text-left py-2 text-art-ink hover:text-art-accent font-serif italic text-lg tracking-wide border-b border-art-line"
          >
            About
          </button>

          <div id="mob-controls" className="flex items-center justify-between pt-4">
            <button
              id="mob-favs-btn"
              onClick={() => {
                onFavoritesClick();
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 text-art-ink hover:text-red-500"
            >
              <Heart className={`w-5 h-5 ${favCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              <span className="text-sm font-medium">Favorites ({favCount})</span>
            </button>
            <button
              id="mob-signin"
              className="px-5 py-2 rounded-none border border-art-ink text-art-ink text-xs font-mono tracking-wider"
            >
              SIGN IN
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
