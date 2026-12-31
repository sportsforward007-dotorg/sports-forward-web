import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [currentPath]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'PROJECTS', path: '/projects' },
    { name: 'FUNDRAISERS', path: '/fundraisers' },
    { name: 'ABOUT US', path: '/about-us' },
    { name: 'OUR TEAM', path: '/our-team' },
    { name: 'OUR STORY', path: '/our-story' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/images/Fundraisers/sports-forward-logo-wordmark.webp"
              alt="Sports Forward home"
              className="h-10 sm:h-[46px] w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-semibold transition-all duration-300 pb-1 ${
                  currentPath === link.path
                    ? 'text-brand-green border-b-2 border-brand-yellow'
                    : 'text-brand-navy hover:text-brand-green'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/donations" className="btn-donate px-6 py-2">
              <Heart className="w-4 h-4" />
              DONATE
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-brand-navy p-2 hover:bg-brand-bg rounded-lg transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden bg-white transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 pb-6' : 'max-h-0'
        }`}>
          <div className="space-y-3 mt-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-3 px-4 rounded-lg transition-all ${
                  currentPath === link.path
                    ? 'text-brand-green bg-brand-bg border-l-4 border-brand-yellow'
                    : 'text-brand-navy hover:bg-brand-bg'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/donations"
              className="btn-donate w-full mt-4"
              onClick={() => setIsOpen(false)}
            >
              <Heart className="w-4 h-4" />
              DONATE
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
