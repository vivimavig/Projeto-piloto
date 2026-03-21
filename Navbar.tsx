import React from 'react';
import { ShoppingCart, Search, Globe, Menu, X } from 'lucide-react';
import { Language } from '../types';
import { UI_TEXT } from '../constants';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  cartCount: number;
  onCartClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, cartCount, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-dark border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-black tracking-tighter text-white flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform">
                <div className="w-4 h-4 bg-white rounded-sm" />
              </div>
              ELECTRO<span className="text-blue-500">MODERN</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <input
                type="text"
                placeholder={UI_TEXT.searchPlaceholder[lang]}
                className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64 transition-all placeholder:text-gray-500"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
            </div>

            <button
              onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
              className="flex items-center text-xs font-bold tracking-widest text-gray-400 hover:text-white transition-colors uppercase"
            >
              <Globe className="h-4 w-4 mr-2 text-blue-500" />
              {lang}
            </button>

            <button
              onClick={onCartClick}
              className="relative p-2.5 text-gray-400 hover:text-white transition-colors bg-white/5 rounded-xl border border-white/10 hover:border-blue-500/50"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-md shadow-lg shadow-blue-500/40">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-400"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-400"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-dark border-b border-white/10 px-4 py-6 space-y-6">
          <div className="relative">
            <input
              type="text"
              placeholder={UI_TEXT.searchPlaceholder[lang]}
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none"
            />
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-500" />
          </div>
          <button
            onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
            className="flex items-center text-sm font-bold text-gray-400 w-full px-2"
          >
            <Globe className="h-4 w-4 mr-3 text-blue-500" />
            {lang.toUpperCase()}
          </button>
        </div>
      )}
    </nav>
  );
};
