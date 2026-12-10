import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../store';

export function Hero() {
  const { toggleCart } = useStore();

  return (
    <section className="relative w-full bg-[#F6F4EF] dark:bg-stone-950 pt-16 sm:pt-[72px] overflow-hidden">
      {/* Desktop & Tablet Full-Width Background Image */}
      <div className="hidden md:block absolute inset-0 top-16 sm:top-[72px] pointer-events-none select-none">
        <img
          src="/assets/hero-jollof-bg.jpg"
          alt="Special Jollof rice with succulent beef in skillet"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-right lg:object-[75%_center]"
        />
        {/* Seamless warm stone gradient fade on the left for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F6F4EF] via-[#F6F4EF]/85 via-42% to-transparent dark:from-stone-950 dark:via-stone-950/90 dark:via-45% dark:to-stone-950/35" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 md:min-h-[540px] lg:min-h-[640px] xl:min-h-[700px] flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="w-full max-w-xl pt-10 pb-6 md:py-20"
        >
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase text-stone-600 dark:text-stone-400 mb-4 sm:mb-5">
            Welcome to Tastia Restaurant
          </p>

          <h1 className="font-serif italic font-normal text-[2.75rem] sm:text-6xl lg:text-[4.25rem] leading-[1.08] tracking-[-0.01em] mb-8 sm:mb-10 text-balance">
            <span className="block text-[#1C1A17] dark:text-stone-100">where</span>
            <span className="block text-[#C24B1D] dark:text-primary-400">every bite is a</span>
            <span className="block text-[#C24B1D] dark:text-primary-400">delight.</span>
          </h1>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <button
              onClick={toggleCart}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1C1A17] hover:bg-stone-800 dark:bg-white dark:text-stone-900 dark:hover:bg-stone-100 text-white text-sm font-medium transition-all shadow-sm hover:shadow-md active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Order Online</span>
              <ArrowRight size={16} />
            </button>

            <a
              href="#menu"
              className="inline-flex items-center py-3 text-sm font-medium text-[#1C1A17] dark:text-stone-200 hover:text-[#C24B1D] dark:hover:text-primary-400 transition-colors whitespace-nowrap shrink-0"
            >
              Explore Menu
            </a>
          </div>
        </motion.div>
      </div>

      {/* Mobile Full-Width Seamless Dish Backdrop */}
      <div className="md:hidden relative w-full pointer-events-none select-none">
        <img
          src="/assets/hero-jollof-skillet.jpg"
          alt="Special Jollof rice with succulent beef in skillet"
          referrerPolicy="no-referrer"
          className="w-full h-auto aspect-[780/620] object-cover object-center block dark:opacity-85"
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F6F4EF] to-transparent dark:from-stone-950 dark:to-transparent" />
      </div>
    </section>
  );
}
