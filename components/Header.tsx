'use client'; 

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Moon, Sun, Sparkles } from 'lucide-react';
import { useTheme } from '../app/providers'; 

const navLinks = [
  { name: 'About', path: '#about' },
  { name: 'Skills & Tech', path: '#skills' },
  { name: 'Projects', path: '#projects' },
  { name: 'Contact', path: '#contact' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(`#${section}`);
            break;
          }
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-background/80 backdrop-blur-md shadow-lg border-b border-foreground/10' 
        : 'bg-background/60 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <Link href="#hero" className="flex items-center gap-2 text-2xl font-black text-blue-600 hover:text-blue-500 transition duration-300 group">
            <span className="p-1.5 rounded-lg bg-blue-600/10 text-blue-600 group-hover:scale-110 transition-transform">
              <Sparkles size={20} />
            </span>
            <span>Dasun<span className="text-foreground">.dev</span></span>
          </Link>

          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.path;
              return (
                <a 
                  key={link.name} 
                  href={link.path} 
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive 
                      ? 'text-blue-600 bg-blue-500/10' 
                      : 'text-foreground/80 hover:text-blue-600 hover:bg-foreground/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            
            <div className="ml-4 pl-4 border-l border-foreground/10">
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl text-foreground/80 hover:text-blue-600 hover:bg-foreground/5 transition-all duration-300 active:scale-95"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            </div>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-foreground/80 hover:bg-foreground/5 transition duration-300"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              className="p-2 text-foreground rounded-lg hover:bg-foreground/5 transition duration-300"
              onClick={toggleMenu}
              aria-label="Toggle navigation"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        isOpen ? 'max-h-64 border-b border-foreground/10 bg-background/95 backdrop-blur-md' : 'max-h-0'
      }`}>
        <div className="px-4 pt-2 pb-4 space-y-1">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.path} 
              className={`block px-3 py-2.5 rounded-lg text-base font-medium transition duration-200 ${
                activeSection === link.path 
                  ? 'text-blue-600 bg-blue-500/10' 
                  : 'text-foreground/80 hover:bg-foreground/5 hover:text-blue-600'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;

