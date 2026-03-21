import { Product, Translations } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: { pt: 'Fone de Ouvido Noise Cancelling', en: 'Noise Cancelling Headphones' },
    description: { pt: 'Som imersivo com cancelamento de ruído ativo.', en: 'Immersive sound with active noise cancellation.' },
    price: 1299.90,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviews: 124,
    isNew: true
  },
  {
    id: '2',
    name: { pt: 'Smartphone Ultra Pro Max', en: 'Smartphone Ultra Pro Max' },
    description: { pt: 'Câmera de 200MP e tela LTPO de 120Hz.', en: '200MP camera and 120Hz LTPO display.' },
    price: 5499.00,
    category: 'mobile',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviews: 89,
    discount: 10
  },
  {
    id: '3',
    name: { pt: 'MacBook Air M3', en: 'MacBook Air M3' },
    description: { pt: 'Poderoso, fino e com bateria para o dia todo.', en: 'Powerful, thin, and with all-day battery life.' },
    price: 8999.00,
    category: 'computing',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviews: 56
  },
  {
    id: '4',
    name: { pt: 'Smartwatch Series X', en: 'Smartwatch Series X' },
    description: { pt: 'Monitore sua saúde com precisão cirúrgica.', en: 'Monitor your health with surgical precision.' },
    price: 1899.00,
    category: 'wearables',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    reviews: 210
  },
  {
    id: '5',
    name: { pt: 'Mouse Gamer RGB', en: 'RGB Gaming Mouse' },
    description: { pt: '25.000 DPI para precisão máxima em jogos.', en: '25,000 DPI for maximum gaming precision.' },
    price: 349.90,
    category: 'computing',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    reviews: 145,
    isNew: true
  },
  {
    id: '6',
    name: { pt: 'Caixa de Som Bluetooth', en: 'Bluetooth Speaker' },
    description: { pt: 'À prova d\'água e com graves potentes.', en: 'Waterproof and with powerful bass.' },
    price: 599.00,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1608156639585-34a0a56ee6c9?auto=format&fit=crop&q=80&w=600',
    rating: 4.4,
    reviews: 78
  }
];

export const UI_TEXT: Translations = {
  heroTitle: { pt: 'Tecnologia que Define o Futuro', en: 'Technology that Defines the Future' },
  heroSubtitle: { pt: 'Descubra os lançamentos mais inovadores do mercado com preços imbatíveis.', en: 'Discover the most innovative launches on the market with unbeatable prices.' },
  shopNow: { pt: 'Comprar Agora', en: 'Shop Now' },
  featuredProducts: { pt: 'Produtos em Destaque', en: 'Featured Products' },
  addToCart: { pt: 'Adicionar ao Carrinho', en: 'Add to Cart' },
  cart: { pt: 'Carrinho', en: 'Cart' },
  emptyCart: { pt: 'Seu carrinho está vazio.', en: 'Your cart is empty.' },
  checkout: { pt: 'Finalizar Compra', en: 'Checkout' },
  total: { pt: 'Total', en: 'Total' },
  categories: { pt: 'Categorias', en: 'Categories' },
  all: { pt: 'Todos', en: 'All' },
  audio: { pt: 'Áudio', en: 'Audio' },
  mobile: { pt: 'Mobile', en: 'Mobile' },
  computing: { pt: 'Informática', en: 'Computing' },
  wearables: { pt: 'Wearables', en: 'Wearables' },
  searchPlaceholder: { pt: 'Buscar produtos...', en: 'Search products...' },
  freeShipping: { pt: 'Frete grátis para todo o Brasil', en: 'Free shipping worldwide' },
  new: { pt: 'Novo', en: 'New' },
  off: { pt: 'OFF', en: 'OFF' }
};
