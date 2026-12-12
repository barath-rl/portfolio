import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'ABOUT', href: '#identity' },
  { label: 'SYSTEMS', href: '#systems' },
  { label: 'WORK', href: '#work' },
  { label: 'PLAYGROUND', href: '#playground' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'TECH', href: '#tech' },
  { label: 'CONTACT', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#040507]/80 backdrop-blur-md border-b border-white/[0.06] py-3.5 shadow-2xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="group flex items-baseline gap-2 text-white hover:text-cyan-400 transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tighter">
              BARATH.
            </span>
            <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest hidden sm:inline">
              // AI ENGINEER
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="font-mono text-[11px] text-slate-400 hover:text-white tracking-widest uppercase transition-colors relative py-1 cursor-pointer group"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-px bg-cyan-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            <a
              href={personalInfo.links.email}
              className="ml-4 px-3.5 py-1.5 rounded-full border border-white/10 hover:border-cyan-400/50 bg-white/[0.02] hover:bg-cyan-950/20 text-slate-300 hover:text-cyan-300 font-mono text-[10px] tracking-widest uppercase transition-all flex items-center gap-1.5"
            >
              <span>TRANSMIT</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded text-slate-300 hover:text-white focus:outline-none cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#040507]/95 backdrop-blur-xl md:hidden flex flex-col justify-between p-8 pt-28"
          >
            <div className="flex flex-col space-y-6">
              <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">
                // SCENE DIRECTORY
              </span>
              <nav className="flex flex-col space-y-5">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="font-display text-3xl font-bold text-slate-200 hover:text-cyan-300 tracking-tight flex items-baseline justify-between py-1 border-b border-white/[0.05]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-slate-600 font-normal">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="pt-8 border-t border-white/[0.08] flex items-center justify-between font-mono text-xs text-slate-400">
              <span>TRICHY, TAMIL NADU</span>
              <a
                href={personalInfo.links.email}
                className="text-cyan-400 hover:underline flex items-center gap-1"
              >
                <span>EMAIL DIRECT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
