import React from 'react';
import { motion } from 'framer-motion';
import HeroSlider from '../components/HeroSlider';
import FoodCard from '../components/FoodCard';
import { Link } from 'react-router-dom';

const specialDeals = [
  { id: 1, name: "Special Chicken Biryani Combo", price: 220, offerPrice: 180, type: "non-veg", offerText: "Deal of Day", description: "Long grain aromatic Basmati cooked with authentic mess spices, served with egg and raita.", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop" },
  { id: 2, name: "Traditional Veg Meals Platter", price: 150, offerPrice: 120, type: "veg", offerText: "20% OFF", description: "Rice served with aromatic sambar, rasam, kootu, poriyal, and fresh buttermilk on a traditional leaf.", image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=600&auto=format&fit=crop" }
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <div className="bg-gradient-to-b from-slate-50 via-amber-50/30 to-slate-50 min-h-screen">
      <HeroSlider />
      
      {/* Quick Choice Hub */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-black text-center uppercase tracking-tight text-slate-900 mb-3">Browse by Preference</h2>
          <motion.div 
            className="h-1 w-20 bg-gradient-to-r from-red-600 to-red-700 mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <motion.div variants={itemVariants}>
            <Link to="/menu?filter=veg" className="group relative h-48 rounded-3xl overflow-hidden shadow-lg border-2 border-green-100 flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 transition-all hover:shadow-2xl hover:border-green-300">
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <motion.span 
                  className="block text-4xl md:text-5xl font-black text-green-800 mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  🥗
                </motion.span>
                <span className="block text-2xl md:text-3xl font-black text-green-800">Pure Vegetarian</span>
                <motion.span 
                  className="text-sm text-green-600 font-bold tracking-widest uppercase group-hover:underline block mt-2"
                  whileHover={{ x: 5 }}
                >
                  Explore Items →
                </motion.span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 0.1, scale: 1.5 }}
                className="absolute top-4 right-4 w-32 h-32 bg-green-600 rounded-full blur-3xl"
              />
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link to="/menu?filter=non-veg" className="group relative h-48 rounded-3xl overflow-hidden shadow-lg border-2 border-red-100 flex items-center justify-center bg-gradient-to-br from-red-50 to-rose-100 transition-all hover:shadow-2xl hover:border-red-300">
              <motion.div 
                className="text-center"
                whileHover={{ scale: 1.05 }}
              >
                <motion.span 
                  className="block text-4xl md:text-5xl font-black text-red-800 mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  🍗
                </motion.span>
                <span className="block text-2xl md:text-3xl font-black text-red-800">Spicy Non-Veg</span>
                <motion.span 
                  className="text-sm text-red-600 font-bold tracking-widest uppercase group-hover:underline block mt-2"
                  whileHover={{ x: 5 }}
                >
                  Explore Items →
                </motion.span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                whileHover={{ opacity: 0.1, scale: 1.5 }}
                className="absolute top-4 right-4 w-32 h-32 bg-red-600 rounded-full blur-3xl"
              />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 py-16 px-6 text-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-3">Why Sri Bannari Amman?</h2>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm md:text-base">Authentic recipes prepared with passion, using the finest ingredients, maintaining hygiene standards, and delivering an unforgettable dining experience.</p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {[
              { icon: '👨‍🍳', title: 'Expert Chefs', desc: 'Traditional recipes, modern techniques' },
              { icon: '🥗', title: 'Fresh Ingredients', desc: 'Handpicked daily from trusted sources' },
              { icon: '⚡', title: 'Quick Service', desc: 'Hot meals served fresh and fast' },
              { icon: '❤️', title: 'Customer Care', desc: 'Your satisfaction is our priority' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-center hover:bg-white/20 transition-all"
              >
                <motion.span 
                  className="text-4xl block mb-3"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  {item.icon}
                </motion.span>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-slate-300">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Offers Display */}
      <section className="py-16 px-6 bg-gradient-to-br from-amber-50/80 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-black uppercase text-slate-900 mb-2">Today's Hot Offers</h2>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-sm font-bold text-red-600 uppercase tracking-widest"
              >
                🔥 Limited time premium savings
              </motion.p>
            </div>
            <Link to="/menu" className="text-sm font-bold text-red-600 hover:text-red-700 underline mt-4 md:mt-0">
              View Full Menu →
            </Link>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl"
          >
            {specialDeals.map((food, idx) => (
              <motion.div key={food.id} variants={itemVariants}>
                <FoodCard food={food} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-red-600 to-red-700 py-16 px-6 text-white text-center"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-black mb-4"
          >
            Ready to Experience Authentic Taste?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg mb-8 text-red-100"
          >
            Explore our complete menu and place your order now!
          </motion.p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/menu" 
              className="inline-block bg-white text-red-600 font-black px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              Browse Full Menu
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}