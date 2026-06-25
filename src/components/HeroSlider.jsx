import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const slides = [
  {
    id: 1,
    title: "Pure Tradition, Unmatched Taste",
    subtitle: "Authentic South Indian Veg Meals served with warmth and absolute care.",
    image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=1200&auto=format&fit=crop",
    cta: "Explore Veg Menu",
    link: "/menu?filter=veg"
  },
  {
    id: 2,
    title: "Sizzling & Spicy Delicacies",
    subtitle: "Legendary Mutton Chops, Country Chicken, and rich, aromatic Biryani recipes.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1200&auto=format&fit=crop",
    cta: "Explore Non-Veg Special",
    link: "/menu?filter=non-veg"
  }
];

const featuredFoods = [
  { id: 101, name: "Special Chicken Biryani", price: 220, offerPrice: 180, type: "non-veg", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop", badge: "Deal of Day" },
  { id: 102, name: "Traditional Veg Platter", price: 150, offerPrice: 120, type: "veg", image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=800&auto=format&fit=crop", badge: "20% OFF" },
  { id: 103, name: "Mutton Chukka", price: 240, type: "non-veg", image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop", badge: "BESTSELLER" },
  { id: 104, name: "Paneer Butter Masala", price: 140, type: "veg", image: "https://images.unsplash.com/photo-1585611540592-0a8c9e2a0dd5?q=80&w=800&auto=format&fit=crop", badge: "POPULAR" },
  { id: 105, name: "Chicken 65", price: 120, type: "non-veg", image: "https://images.unsplash.com/photo-1600080872519-b3df02774c4f?q=80&w=800&auto=format&fit=crop", badge: "HOT FAVORITE" },
  { id: 106, name: "Veg Biryani", price: 130, type: "veg", image: "https://images.unsplash.com/photo-1568124517979-b8a5bac23f59?q=80&w=800&auto=format&fit=crop", badge: "PREMIUM" }
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [showFoodSlider, setShowFoodSlider] = useState(false);
  const [foodIndex, setFoodIndex] = useState(0);
  const { addToCart } = useCart();

  // Automatically switch banner slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Auto-scroll food carousel
  useEffect(() => {
    if (!showFoodSlider) return;
    const timer = setInterval(() => {
      setFoodIndex((prev) => (prev + 1) % featuredFoods.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [showFoodSlider]);

  const getVisibleFoods = () => {
    const foods = [];
    for (let i = 0; i < 3; i++) {
      foods.push(featuredFoods[(foodIndex + i) % featuredFoods.length]);
    }
    return foods;
  };

  return (
    <div className="space-y-0">
      {/* Main Banner Slider */}
      <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Dark gradient overlay to make text highly readable */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20 z-10" 
            />
            
            <motion.img 
              src={slides[index].image} 
              alt={slides[index].title} 
              className="w-full h-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8 }}
            />
            
            {/* Animated Text Content */}
            <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-16 max-w-3xl text-white">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <motion.span 
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="inline-block text-sm font-black text-amber-300 uppercase tracking-widest mb-3"
                >
                  🌟 Premium Dining Experience
                </motion.span>
              </motion.div>

              <motion.h1 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-4xl md:text-6xl font-black tracking-tight mb-4 text-white leading-tight"
              >
                {slides[index].title}
              </motion.h1>
              
              <motion.p 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="text-base md:text-xl text-slate-100 mb-8 font-light leading-relaxed max-w-2xl"
              >
                {slides[index].subtitle}
              </motion.p>
              
              <motion.div
                initial={{ y: 30, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex gap-4"
              >
                <Link 
                  to={slides[index].link} 
                  className="inline-block bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold text-base md:text-lg px-8 py-4 rounded-xl shadow-xl transition-all transform hover:-translate-y-1 hover:shadow-2xl"
                >
                  {slides[index].cta}
                </Link>
                <button 
                  onClick={() => setShowFoodSlider(!showFoodSlider)}
                  className="inline-block bg-white/20 hover:bg-white/30 text-white font-bold text-base md:text-lg px-8 py-4 rounded-xl backdrop-blur border border-white/30 transition-all transform hover:-translate-y-1"
                >
                  View Featured Items ✨
                </button>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Navigation Dots */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex gap-3"
        >
          {slides.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setIndex(i)}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`rounded-full transition-all ${
                i === index 
                  ? 'bg-red-500 w-8 h-3 shadow-lg' 
                  : 'bg-white/40 w-3 h-3 hover:bg-white/60'
              }`}
            />
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 hidden md:block"
        >
          <div className="text-white text-center text-xs opacity-70">
            <span className="block">↓ Scroll down</span>
          </div>
        </motion.div>
      </div>

      {/* Featured Foods Carousel */}
      <AnimatePresence mode="wait">
        {showFoodSlider && (
          <motion.div
            key="food-slider"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-slate-50 via-amber-50/40 to-slate-50 py-12 px-6 border-t-4 border-red-600"
          >
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-2">⭐ Featured Specials</h2>
                <p className="text-slate-600 font-semibold">Explore our most loved dishes</p>
              </motion.div>

              {/* Carousel Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <AnimatePresence mode="wait">
                  {getVisibleFoods().map((food, idx) => (
                    <motion.div
                      key={food.id}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ delay: idx * 0.1 }}
                      className="group"
                    >
                      <motion.div
                        whileHover={{ y: -8, boxShadow: '0 25px 50px rgba(0,0,0,0.15)' }}
                        className="bg-white rounded-3xl overflow-hidden shadow-lg border-2 border-slate-100 hover:border-red-300 transition-all h-full flex flex-col"
                      >
                        {/* Badge */}
                        {food.badge && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="absolute top-4 right-4 z-10"
                          >
                            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-full font-black text-xs uppercase shadow-lg">
                              {food.badge}
                            </div>
                          </motion.div>
                        )}

                        {/* Image Container */}
                        <motion.div 
                          className="relative w-full h-64 bg-slate-100 overflow-hidden"
                          whileHover="hover"
                          initial="initial"
                        >
                          <motion.img 
                            src={food.image} 
                            alt={food.name}
                            className="w-full h-full object-cover"
                            initial={{ scale: 1 }}
                            whileHover={{ scale: 1.15 }}
                            transition={{ duration: 0.4 }}
                          />
                          <motion.div 
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                            className="absolute inset-0 bg-black/20"
                          />
                          
                          {/* Type Badge */}
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileHover={{ opacity: 1, y: 0 }}
                            className="absolute bottom-4 left-4"
                          >
                            <span className={`inline-block px-3 py-1.5 rounded-full font-bold text-xs ${
                              food.type === 'veg' 
                                ? 'bg-green-500/90 text-white' 
                                : 'bg-red-500/90 text-white'
                            }`}>
                              {food.type === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}
                            </span>
                          </motion.div>
                        </motion.div>

                        {/* Content */}
                        <div className="flex-1 p-5 flex flex-col">
                          <motion.h3 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl font-black text-slate-900 mb-3 line-clamp-2 leading-tight"
                          >
                            {food.name}
                          </motion.h3>

                          {/* Price */}
                          <motion.div 
                            className="mb-4 flex items-baseline gap-2"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.15 }}
                          >
                            <span className="text-2xl font-black text-red-600">₹{food.offerPrice || food.price}</span>
                            {food.offerPrice && (
                              <span className="text-sm text-slate-400 line-through font-semibold">₹{food.price}</span>
                            )}
                          </motion.div>

                          {/* Add to Cart Button */}
                          <motion.button
                            onClick={() => addToCart(food)}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            whileHover={{ scale: 1.05, boxShadow: '0 12px 24px rgba(220,38,38,0.3)' }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-xl transition-all shadow-md mt-auto"
                          >
                            🛒 Add to Cart
                          </motion.button>
                        </div>
                      </motion.div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Navigation Arrows */}
              <div className="flex justify-center gap-4 mt-10">
                <motion.button
                  onClick={() => setFoodIndex((prev) => (prev - 1 + featuredFoods.length) % featuredFoods.length)}
                  whileHover={{ scale: 1.1, x: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all"
                >
                  ←
                </motion.button>

                {/* Dots */}
                <div className="flex gap-2 items-center">
                  {featuredFoods.map((_, i) => (
                    <motion.button
                      key={i}
                      onClick={() => setFoodIndex(i)}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.2 }}
                      className={`rounded-full transition-all ${
                        i === foodIndex || i === (foodIndex + 1) % featuredFoods.length || i === (foodIndex + 2) % featuredFoods.length
                          ? 'bg-red-600 w-3 h-3'
                          : 'bg-slate-300 w-2 h-2'
                      }`}
                    />
                  ))}
                </div>

                <motion.button
                  onClick={() => setFoodIndex((prev) => (prev + 1) % featuredFoods.length)}
                  whileHover={{ scale: 1.1, x: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all"
                >
                  →
                </motion.button>
              </div>

              {/* Close Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center mt-8"
              >
                <button
                  onClick={() => setShowFoodSlider(false)}
                  className="text-slate-500 hover:text-slate-700 font-semibold text-sm"
                >
                  ✕ Close Featured Items
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}