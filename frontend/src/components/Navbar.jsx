import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Moon, Sun, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full z-50 glassmorphism px-6 py-4 flex justify-between items-center"
    >
      <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-eco-dark dark:text-eco">
        <Leaf className="text-eco" /> EcoBite
      </Link>
      
      <div className="hidden md:flex gap-8 font-medium">
        <Link to="/shop" className="hover:text-eco transition-colors">Shop</Link>
        <Link to="/about" className="hover:text-eco transition-colors">Our Story</Link>
        <Link to="/contact" className="hover:text-eco transition-colors">Contact</Link>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition">
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition relative">
          <Heart size={20} />
        </button>
        <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition relative">
          <ShoppingCart size={20} />
          <span className="absolute top-0 right-0 bg-eco text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
        </button>
      </div>
    </motion.nav>
  );
}