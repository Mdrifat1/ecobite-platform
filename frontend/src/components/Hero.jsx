import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react'; // <-- এই লাইনটি মিসিং ছিল!

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-eco-light/50 to-transparent dark:from-eco-dark/10 -z-10" />
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-eco font-semibold tracking-wider uppercase text-sm">100% Organic Farm to Table</span>
          <h1 className="text-5xl md:text-7xl font-bold mt-4 mb-6 leading-tight">
            Fresh. Natural. <br/> <span className="text-eco">Organic.</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md">
            Experience the purest taste of nature with our hand-picked, pesticide-free groceries delivered straight to your door.
          </p>
          <div className="flex gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-eco text-white px-8 py-3 rounded-full font-medium shadow-lg shadow-eco/30 hover:bg-eco-dark transition-colors"
            >
              Shop Now
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-full font-medium border-2 border-gray-200 dark:border-gray-700 hover:border-eco dark:hover:border-eco transition-colors"
            >
              Explore
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000" 
            alt="Organic Vegetables" 
            className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
          />
          
          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute -bottom-6 -left-6 glassmorphism p-4 rounded-2xl flex items-center gap-3"
          >
            <div className="bg-green-100 dark:bg-green-900 p-2 rounded-full">
              <Leaf className="text-eco" />
            </div>
            <div>
              <p className="font-bold">Certified Organic</p>
              <p className="text-sm text-gray-500">USDA Approved</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}