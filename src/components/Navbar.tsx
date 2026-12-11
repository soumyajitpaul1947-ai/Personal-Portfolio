import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenAI: () => void;
}

export default function Navbar({ onOpenAI }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050505]/95 backdrop-blur-xl border-b border-[#00ff41]/15 shadow-[0_12px_36px_rgba(0,0,0,0.85)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`w-full max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 transition-all duration-300 ${
          isScrolled ? 'py-3.5 md:py-4' : 'py-6 md:py-8'
        }`}
      >
        {/* Brand Logo */}
        <a href="#home" className="group flex items-center gap-3.5 focus:outline-none">
          <div className="text-[#00ff41] bg-[#00ff41]/10 p-2.5 md:p-3 rounded-md border border-[#00ff41]/30 group-hover:bg-[#00ff41]/20 transition-colors duration-200 shadow-[0_0_20px_rgba(0,255,65,0.15)]">
            <Terminal size={26} strokeWidth={2.5} color="#00ff41" className="md:w-7 md:h-7" />
          </div>
          <span className="text-xl md:text-3xl font-mono font-bold text-white tracking-widest">
            {profile.brand}
            <span className="text-[#00ff41] animate-pulse">_</span>
          </span>
        </a>

        {/* Desktop Pill Links */}
        <div className="hidden lg:flex items-center gap-9 px-9 py-3 rounded-full glass-pill shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link font-medium">
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenAI}
            className="hidden sm:inline-flex items-center gap-2 glass-pill px-6 py-3 rounded-full text-sm md:text-base font-medium font-mono text-[#00ff41] hover:text-[#4dff79] hover:bg-white/10 transition-all border-[#00ff41]/30 cursor-pointer shadow-[0_0_20px_rgba(0,255,65,0.12)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
            Ask AI
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden glass-pill p-3 rounded-full text-[#00ff41] border-[#00ff41]/30 hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden mx-6 mb-4 rounded-2xl glass-pill border-[#00ff41]/30 bg-[#050505]/95 p-6 flex flex-col gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-lg text-gray-300 hover:text-[#00ff41] transition-colors py-1 border-b border-white/5 last:border-none"
              >
                &gt; {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAI();
              }}
              className="mt-2 glass-pill px-6 py-3 rounded-full text-base font-mono text-[#00ff41] border-[#00ff41]/40 hover:bg-[#00ff41]/10 transition-all cursor-pointer"
            >
              &gt; Initialize AI Assistant
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
