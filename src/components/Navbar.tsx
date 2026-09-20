import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Cpu } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'CONTACT', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Simple active section detection
      const sections = ['home', 'about', 'work', 'experience', 'skills', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#030407]/80 backdrop-blur-xl border-b border-white/[0.06] py-3.5 shadow-2xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="group flex items-center gap-2.5 font-display font-bold text-base sm:text-lg tracking-wider text-white hover:text-cyan-400 transition-colors"
          >
            <div className="w-7 h-7 rounded border border-cyan-500/40 bg-cyan-950/20 flex items-center justify-center group-hover:border-cyan-400 transition-colors">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <span>BARATH R L</span>
            <span className="hidden md:inline-block font-mono text-xs font-normal text-slate-500 ml-1">
              // AI ENGINEER
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`relative px-3.5 py-1.5 rounded text-xs font-mono tracking-widest transition-all duration-200 ${
                    isActive
                      ? 'text-cyan-300 font-semibold bg-cyan-950/30 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-cyan-400"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 bg-black/40 backdrop-blur-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500"
            aria-label="Open mobile navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#030407]/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 md:hidden"
            role="dialog"
            aria-modal="true"
          >
            {/* Header with Close */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 tracking-wider">
                <Terminal className="w-4 h-4" />
                <span>NAVIGATION // INTERFACE</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-full border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-500"
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation List */}
            <nav className="flex flex-col gap-5 my-auto">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    initial={{ opacity: 0, x: -25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06, duration: 0.3 }}
                    className="flex items-center justify-between group py-2 border-b border-white/[0.04]"
                  >
                    <span className="font-mono text-xs text-cyan-500/70">
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-2xl sm:text-3xl font-display font-semibold tracking-wider transition-colors ${
                        isActive ? 'text-cyan-400' : 'text-slate-200 group-hover:text-cyan-300'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-slate-600 group-hover:text-cyan-400 transition-colors">
                      →
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            {/* Footer status inside mobile menu */}
            <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-slate-500">
              <span>LOCATION: TRICHY, TN</span>
              <span className="text-cyan-400">STATUS: ONLINE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
