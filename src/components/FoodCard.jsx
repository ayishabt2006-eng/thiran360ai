import React from 'react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

export default function FoodCard({ food }) {
  const { cart, addToCart, updateQuantity } = useCart();
  const cartItem = cart.find((item) => item.id === food.id);

  return (
    <motion.div 
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden relative flex flex-col justify-between h-full hover:border-red-200"
    >
      {/* Dynamic Promotion Ribbon */}
      {food.offerText && (
        <motion.span 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-black text-xs px-3 py-1.5 rounded-lg z-10 uppercase tracking-wider shadow-lg"
        >
          {food.offerText}
        </motion.span>
      )}

      <div>
        {/* Dynamic Image Container */}
        <motion.div 
          className="w-full h-48 bg-slate-100 overflow-hidden relative"
          whileHover="hover"
          initial="initial"
        >
          <motion.img 
            src={food.image} 
            alt={food.name} 
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />
          <motion.div 
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-black/10"
          />
        </motion.div>

        {/* Content & Descriptions */}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className={`w-3 h-3 rounded-full ${food.type === 'veg' ? 'bg-green-500 shadow-md shadow-green-300' : 'bg-red-500 shadow-md shadow-red-300'}`} 
            />
            <span className="text-xs uppercase tracking-widest font-bold text-slate-500">{food.type}</span>
          </div>
          <motion.h3 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.05 }}
            className="text-lg font-bold text-slate-800 mb-1.5 line-clamp-2 leading-tight"
          >
            {food.name}
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed"
          >
            {food.description}
          </motion.p>
        </div>
      </div>

      {/* Action Footer Bar */}
      <motion.div 
        layout
        className="p-4 pt-3 border-t border-slate-100 flex items-center justify-between mt-auto"
      >
        <motion.div 
          className="flex flex-col"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
        >
          {food.offerPrice ? (
            <>
              <span className="text-xl font-black text-slate-900">₹{food.offerPrice}</span>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-slate-400 line-through font-semibold"
              >
                ₹{food.price}
              </motion.span>
            </>
          ) : (
            <span className="text-xl font-black text-slate-900">₹{food.price}</span>
          )}
        </motion.div>

        {/* Conditional Basket State Controls */}
        {cartItem ? (
          <motion.div 
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center bg-gradient-to-r from-red-50 to-red-100 border border-red-300 rounded-lg overflow-hidden shadow-sm"
          >
            <motion.button 
              onClick={() => updateQuantity(food.id, -1)} 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="px-3 py-1.5 text-red-600 font-extrabold hover:bg-red-200 transition-colors"
            >
              −
            </motion.button>
            <motion.span 
              layout
              className="px-2 font-bold text-sm text-red-700 min-w-[20px] text-center"
            >
              {cartItem.quantity}
            </motion.span>
            <motion.button 
              onClick={() => updateQuantity(food.id, 1)} 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="px-3 py-1.5 text-red-600 font-extrabold hover:bg-red-200 transition-colors"
            >
              +
            </motion.button>
          </motion.div>
        ) : (
          <motion.button 
            onClick={() => addToCart(food)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05, boxShadow: '0 8px 16px rgba(220,38,38,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold text-sm px-4 py-2 rounded-lg shadow-md transition-all"
          >
            Add to Cart
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  );
}