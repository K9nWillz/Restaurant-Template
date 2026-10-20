import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Flame, Clock, ShoppingBag } from 'lucide-react';
import { useStore } from '../store';

export function Hero() {
  const { toggleCart, addToCart, menuItems } = useStore();
  const [heroSettings, setHeroSettings] = useState({
    bestsellerName: 'Special Jollof with Succulent Beef',
    bestsellerImage: '/assets/aistudio/IMG_b3f3f562-8b48-490b-ab31-6d0dd0ea2d4e_aa64b6b3.jpg',
    bestsellerIcon: '🥘'
  });

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => {
        if (data.hero) setHeroSettings(data.hero);
      })
      .catch(console.error);
  }, []);

  const handleQuickAddBestseller = () => {
    const jollofItem = menuItems.find(item => item.id === '1' || item.name.toLowerCase().includes('jollof'));
    if (jollofItem) {
      addToCart(jollofItem, 1);
    } else {
      toggleCart();
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-primary-100/40 dark:bg-primary-900/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-amber-100/40 dark:bg-amber-950/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-900 dark:text-white leading-[1.12] mb-6 tracking-tight">
            Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-amber-600 to-primary-700 dark:from-primary-400 dark:via-amber-400 dark:to-primary-300">passion</span> meets the plate.
          </h1>
          
          <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 mb-8 leading-relaxed max-w-xl">
            Experience the rich aroma of authentic firewood-smoked Nigerian Jollof, gourmet grills, and fresh artisanal bakery treats. Handcrafted daily in Abakaliki with love and local heritage.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <button 
              onClick={toggleCart}
              className="px-8 py-4 bg-stone-900 dark:bg-white text-white dark:text-stone-900 rounded-full font-medium flex items-center gap-2.5 hover:bg-stone-800 dark:hover:bg-stone-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 duration-200"
            >
              <ShoppingBag size={18} />
              <span>Order Online</span>
              <ArrowRight size={18} className="text-primary-400 dark:text-primary-600" />
            </button>
            <a 
              href="#menu"
              className="px-8 py-4 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm text-stone-900 dark:text-white border border-stone-200 dark:border-stone-800 rounded-full font-medium hover:bg-stone-50 dark:hover:bg-stone-800 hover:border-stone-300 dark:hover:border-stone-700 transition-all shadow-sm"
            >
              Explore Menu
            </a>
          </div>

          {/* Quick Perks / Micro-badges */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-stone-600 dark:text-stone-400 mb-8 font-medium">
            <span className="flex items-center gap-1.5">
              <Clock size={15} className="text-primary-600 dark:text-primary-400" />
              Freshly prepared in 20-30 mins
            </span>
            <span className="hidden sm:inline text-stone-300 dark:text-stone-700">•</span>
            <span className="flex items-center gap-1.5">
              <Flame size={15} className="text-amber-600 dark:text-amber-400" />
              100% Firewood-Smoked Flavor
            </span>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-4 sm:gap-6 pt-4 border-t border-stone-200/80 dark:border-stone-800/80">
            <div className="flex -space-x-2.5">
              {[
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
              ].map((imgUrl, i) => (
                <img 
                  key={i}
                  src={imgUrl} 
                  alt="Customer avatar" 
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-white dark:border-stone-900 object-cover shadow-sm"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-500 mb-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
                <span className="ml-1 text-xs font-bold text-stone-900 dark:text-white">4.9 / 5</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                Loved by 850+ foodies in Abakaliki
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hero Visual Platter */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative lg:ml-auto w-full max-w-[480px] mx-auto"
        >
          {/* Subtle Ambient Back-Glow */}
          <div className="absolute -inset-3 bg-gradient-to-tr from-amber-500/20 via-primary-500/15 to-transparent rounded-[3rem] blur-2xl -z-10"></div>

          {/* Main Dish Container */}
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-stone-900/15 dark:shadow-black/60 aspect-[4/5] sm:aspect-square w-full border-4 sm:border-8 border-white dark:border-stone-850 ring-1 ring-black/5 dark:ring-white/10 bg-stone-950">
            <img 
              src={heroSettings.bestsellerImage} 
              alt={heroSettings.bestsellerName} 
              className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/10 to-transparent pointer-events-none"></div>

            {/* Top Corner Floating Tag */}
            <div className="absolute top-4 left-4 z-20 bg-stone-900/80 backdrop-blur-md text-white text-xs font-semibold px-3.5 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5 shadow-md">
              <Flame size={13} className="text-amber-400 fill-amber-400" />
              <span>Chef's Signature Recipe</span>
            </div>
          </div>
          
          {/* Bottom Floating Bestseller Card */}
          <motion.div 
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            className="absolute -bottom-5 sm:-bottom-6 left-4 sm:-left-6 z-20 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl shadow-xl shadow-stone-900/10 dark:shadow-black/40 border border-stone-200/80 dark:border-stone-800 flex items-center gap-3.5 sm:gap-4 max-w-[90%] sm:max-w-xs cursor-pointer hover:border-primary-500/50 transition-colors"
            onClick={handleQuickAddBestseller}
            title="Click to order"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-primary-600 flex items-center justify-center text-2xl shadow-md text-white shrink-0">
              {heroSettings.bestsellerIcon}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">#1 Bestseller</span>
                <span className="text-[10px] bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-semibold px-1.5 py-0.2 rounded">★ 4.9</span>
              </div>
              <p className="text-sm font-bold text-stone-900 dark:text-white truncate">
                {heroSettings.bestsellerName}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                ₦3,000 · Tap to add to cart
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
