import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { baseUrl } from '../lib/base-url';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: `${baseUrl}/` },
    { label: 'About Us', href: `${baseUrl}/about` },
    { label: 'Achievements', href: `${baseUrl}/achievements` },
    { label: 'Events', href: `${baseUrl}/events` },
    { label: 'Services', href: `${baseUrl}/services` },
    { label: 'Location', href: `${baseUrl}/location` },
    { label: 'Contact', href: `${baseUrl}/contact` },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-lg' : 'bg-background/80 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <a href={`${baseUrl}/`} className="flex items-center space-x-3 group">
            {/* Logo Image - Place your logo in public/logo.png */}
            <div className="relative w-12 h-12 flex-shrink-0">
              <img
                src="/logo.png"
                alt="Groove The Moves Logo"
                className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                onError={(e) => {
                  // Fallback if logo doesn't exist - show initials
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              {/* Fallback logo */}
              <div className="hidden absolute inset-0 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
                GTM
              </div>
            </div>
            
            <div className="text-2xl font-bold font-heading bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent group-hover:scale-105 transition-transform">
              Groove The Moves
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 rounded-md text-foreground/80 hover:text-foreground hover:bg-accent/50 transition-all font-medium"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`${baseUrl}/join`}
              className="ml-4 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 rounded-lg font-button font-semibold transition-all hover:scale-105"
            >
              Join
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-accent"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-5 duration-300">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-3 rounded-md text-foreground/80 hover:text-foreground hover:bg-accent/50 transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={`${baseUrl}/join`}
              className="block text-center bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-3 rounded-lg font-button font-semibold transition-all"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Join
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
