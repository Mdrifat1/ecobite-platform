import { motion } from 'framer-motion';
import { ShoppingCart, Eye } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 group relative"
    >
      <div className="relative overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 aspect-square mb-4">
        <img 
          src={product.image || "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&q=80&w=400"} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Quick View & Add to Cart Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="bg-white text-gray-900 p-3 rounded-full hover:bg-eco hover:text-white transition-colors">
            <Eye size={20} />
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="bg-white text-gray-900 p-3 rounded-full hover:bg-eco hover:text-white transition-colors">
            <ShoppingCart size={20} />
          </motion.button>
        </div>
      </div>
      
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{product.category}</p>
        <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
        <div className="flex justify-between items-center">
          <span className="font-bold text-eco text-xl">${product.price.toFixed(2)}</span>
          <span className="text-sm text-yellow-500">★ {product.rating}</span>
        </div>
      </div>
    </motion.div>
  );
}