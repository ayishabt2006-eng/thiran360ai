import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiAward } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { getCartCount } = useCart();
  const count = getCartCount();

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b-2 border-amber-500/20 px-4 md:px-8 py-4 flex justify-between items-center transition-all">
      {/* Premium Bold Branding */}
      <Link to="/" className="flex items-center gap-3 group">
        <div className="bg-red-700 text-amber-400 p-2.5 rounded-xl shadow-md border border-red-800 transform group-hover:rotate-6 transition-transform">
          <FiAward size={24} className="animate-pulse" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl md:text-2xl font-black tracking-tighter text-red-700 uppercase font-serif leading-none">
            SRI BANNARI AMMAN
          </span>
          <span className="text-[10px] font-black tracking-[0.3em] text-amber-600 uppercase mt-1 transition-colors group-hover:text-amber-700">
            TRADITIONAL MESS
          </span>
        </div>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-6 md:gap-8 font-bold text-slate-700 text-sm md:text-base">
        <Link to="/" className="relative hover:text-red-700 transition-colors after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-700 hover:after:w-full after:transition-all">Home</Link>
        <Link to="/menu" className="relative hover:text-red-700 transition-colors after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-700 hover:after:w-full after:transition-all">Menu</Link>
        
        <Link to="/cart" className="relative p-2.5 bg-slate-50 hover:bg-red-50 rounded-xl text-slate-800 hover:text-red-700 transition-all border border-slate-100 hover:border-red-200">
          <FiShoppingCart size={22} />
          {count > 0 && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-xs font-black w-5 h-5 flex items-center justify-center rounded-full shadow-md border-2 border-white"
            >
              {count}
            </motion.span>
          )}
        </Link>
      </div>
    </nav>
  );
}