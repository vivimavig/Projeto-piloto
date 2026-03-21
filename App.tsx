import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { PRODUCTS, UI_TEXT } from './constants';
import { Product, CartItem, Language } from './types';
import { motion } from 'motion/react';

export default function App() {
  const [lang, setLang] = useState<Language>('pt');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const categories = ['all', 'audio', 'mobile', 'computing', 'wearables'];

  return (
    <div className="min-h-screen bg-[#050505] font-sans selection:bg-blue-500/30 selection:text-white">
      <Navbar
        lang={lang}
        setLang={setLang}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="grid-pattern">
        <Hero lang={lang} />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-blue-500 font-bold text-xs uppercase tracking-[0.2em] mb-4">
                <div className="w-8 h-[1px] bg-blue-500" />
                Curated Selection
              </div>
              <h2 className="text-4xl font-black text-white tracking-tight sm:text-5xl">
                {UI_TEXT.featuredProducts[lang]}
              </h2>
              <p className="text-gray-500 mt-6 text-lg font-medium leading-relaxed">
                {lang === 'pt' ? 'Explore nossa seleção de hardware premium projetada para elevar sua experiência digital.' : 'Explore our selection of premium hardware designed to elevate your digital experience.'}
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 p-1.5 glass rounded-2xl">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    activeCategory === cat
                      ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20'
                      : 'text-gray-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {UI_TEXT[cat] ? UI_TEXT[cat][lang] : cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                onAddToCart={addToCart}
              />
            ))}
          </motion.div>
        </section>

        {/* Newsletter / Trust Section */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-blue-600/5 -z-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass p-12 sm:p-20 rounded-[3rem] text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
              
              <h2 className="text-4xl font-black text-white mb-6 tracking-tight">
                {lang === 'pt' ? 'Junte-se à Revolução' : 'Join the Revolution'}
              </h2>
              <p className="text-gray-400 mb-12 max-w-xl mx-auto text-lg font-medium">
                {lang === 'pt' 
                  ? 'Receba atualizações exclusivas sobre tecnologias emergentes e ofertas limitadas.' 
                  : 'Get exclusive updates on emerging technologies and limited offers.'}
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="newsletter@electromodern.com"
                  className="flex-1 px-8 py-5 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                />
                <button className="bg-white text-black px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all shadow-2xl active:scale-95">
                  {lang === 'pt' ? 'Inscrever' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#050505] border-t border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <span className="text-2xl font-black tracking-tighter text-white">
                ELECTRO<span className="text-blue-500">MODERN</span>
              </span>
              <p className="mt-6 text-gray-500 max-w-sm font-medium leading-relaxed">
                {lang === 'pt' 
                  ? 'Liderando a fronteira da tecnologia de consumo com curadoria especializada e suporte global.' 
                  : 'Leading the frontier of consumer technology with expert curation and global support.'}
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Navigation</h4>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li><a href="#" className="hover:text-blue-500 transition-colors">Products</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">Categories</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Legal</h4>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li><a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-gray-600 font-bold uppercase tracking-widest">
              © 2026 ElectroModern. {lang === 'pt' ? 'Operação Global' : 'Global Operation'}.
            </p>
            <div className="flex gap-6">
              {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                <a key={social} href="#" className="text-xs text-gray-600 hover:text-white font-bold uppercase tracking-widest transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        lang={lang}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
    </div>
  );
}
