import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { VoxelGrassLogo } from './VoxelGrassLogo';
import { sounds } from '../utils/audio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'journal', label: 'Journal' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleItemClick = (id: string) => {
    sounds.playPop();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-6 pointer-events-none">
      <nav
        aria-label="Main Navigation"
        className={`w-full max-w-5xl rounded-full transition-all duration-300 pointer-events-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-4 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border border-[#E5DFD3] shadow-md shadow-[#173420]/5'
            : 'bg-white/75 backdrop-blur-sm border border-[#E5DFD3]/80 shadow-sm'
        }`}
      >
        {/* Left Side: Grass block logo + Rashed */}
        <button
          onClick={() => handleItemClick('hero')}
          className="flex items-center gap-2.5 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8C36] rounded-full p-1 -ml-1"
        >
          <VoxelGrassLogo size={28} />
          <span className="font-heading font-bold text-lg tracking-tight text-[#173420] group-hover:text-[#447028] transition-colors whitespace-nowrap">
            Rashed
          </span>
        </button>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`relative px-3.5 py-1.5 text-xs lg:text-sm font-medium rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-[#173420] font-semibold bg-[#EAF3EA]'
                    : 'text-[#44654D] hover:text-[#173420] hover:bg-black/5'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#5B8C36]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Side: Let's Talk Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleItemClick('contact')}
            className="group px-4 sm:px-5 py-2 sm:py-2.5 bg-[#173420] hover:bg-[#24472F] text-white text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow flex items-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-95"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-[#173420] hover:bg-black/5 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 left-4 right-4 bg-white/95 backdrop-blur-lg border border-[#E5DFD3] rounded-2xl p-4 shadow-xl z-50 pointer-events-auto flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? 'bg-[#EAF3EA] text-[#173420] font-semibold' : 'text-[#44654D] hover:bg-black/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
