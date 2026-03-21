import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product, Language } from '../types';
import { UI_TEXT } from '../constants';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, lang, onAddToCart }) => {
  const discountedPrice = product.discount 
    ? product.price * (1 - product.discount / 100) 
    : product.price;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative glass rounded-[2rem] overflow-hidden transition-all duration-500 hover:border-blue-500/30"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={product.image}
          alt={product.name[lang]}
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[0.2] group-hover:grayscale-0"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
        
        {/* Badges */}
        <div className="absolute top-5 left-5 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-lg shadow-blue-600/20">
              {UI_TEXT.new[lang]}
            </span>
          )}
          {product.discount && (
            <span className="bg-white text-black text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest">
              -{product.discount}%
            </span>
          )}
        </div>
      </div>

      <div className="p-6 relative">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-blue-500 text-blue-500' : 'text-gray-700'}`} />
            ))}
          </div>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">
            {product.reviews} reviews
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
          {product.name[lang]}
        </h3>
        <p className="mt-2 text-sm text-gray-400 line-clamp-2 font-medium leading-relaxed">
          {product.description[lang]}
        </p>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-black text-white font-mono tracking-tighter">
              R$ {discountedPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
            {product.discount && (
              <span className="text-xs text-gray-500 line-through font-mono">
                R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            )}
          </div>
          
          <button
            onClick={() => onAddToCart(product)}
            className="p-4 bg-white text-black rounded-2xl hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-xl active:scale-90"
            aria-label={UI_TEXT.addToCart[lang]}
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
      
      {/* Hover Glow Effect */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/20 rounded-[2rem] pointer-events-none transition-colors" />
    </motion.div>
  );
};
