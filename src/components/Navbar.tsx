import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Search, Menu, X, Moon, Sun, MapPin, Phone } from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { cartCount, toggleCart, isDarkMode, toggleDarkMode } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchClick = () => {
    const menuSection = document.getElementById('menu');
    const searchInput = document.getElementById('menu-search-input');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        searchInput?.focus();
      }, 450);
    }
  };

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Specials', href: '#specials' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled
            ? "bg-white/95 dark:bg-stone-950/95 backdrop-blur-md border-stone-200/80 dark:border-stone-800/80 shadow-xs py-3.5"
            : "bg-white/95 dark:bg-stone-950/95 backdrop-blur-sm border-stone-200/70 dark:border-stone-800/70 py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="font-serif text-2xl font-bold tracking-tight text-[#1C1A17] dark:text-white whitespace-nowrap shrink-0"
          >
            Tastia.
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-stone-700 hover:text-[#C24B1D] dark:text-stone-300 dark:hover:text-primary-400 transition-colors whitespace-nowrap shrink-0"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={handleSearchClick}
              className="p-2 rounded-full text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
              aria-label="Search menu"
            >
              <Search size={19} />
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button
              onClick={toggleCart}
              className="relative p-2 rounded-full text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
              aria-label="Open cart"
            >
              <ShoppingCart size={19} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center w-4.5 h-4.5 text-[10px] font-bold text-white bg-[#C24B1D] border-2 border-white dark:border-stone-950 rounded-full tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={toggleCart}
              className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-[#C24B1D] hover:bg-[#A93F17] rounded-lg transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer ml-1"
            >
              Order Online
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-stone-700 dark:text-stone-300 cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white dark:bg-stone-950 pt-24 px-6 md:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-6 text-xl font-serif">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-stone-800 dark:text-stone-100 border-b border-stone-100 dark:border-stone-800 pb-4"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-auto pb-12 flex flex-col gap-4">
              <a href="tel:+2347039985714" className="flex items-center gap-3 text-stone-600 dark:text-stone-400">
                <Phone size={20} />
                <span>0703 998 5714</span>
              </a>
              <div className="flex items-center gap-3 text-stone-600 dark:text-stone-400">
                <MapPin size={20} className="shrink-0" />
                <span>1 Brackenbury St, Abakaliki 480251, Ebonyi</span>
              </div>
              <button
                onClick={() => { setIsMobileMenuOpen(false); toggleCart(); }}
                className="mt-6 w-full py-4 text-center font-medium text-white bg-[#C24B1D] hover:bg-[#A93F17] rounded-xl cursor-pointer"
              >
                Order Online
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
