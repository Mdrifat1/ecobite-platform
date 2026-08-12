import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';

// Dummy data for initial render
const mockProducts = [
  { id: 1, name: "Fresh Avocados", price: 4.99, category: "Fruits", rating: 4.8 },
  { id: 2, name: "Organic Carrots", price: 2.49, category: "Vegetables", rating: 4.5 },
  { id: 3, name: "Almond Milk", price: 5.99, category: "Dairy", rating: 4.9 },
  { id: 4, name: "Strawberries", price: 6.99, category: "Fruits", rating: 4.7 },
];

function Home() {
  return (
    <>
      <Hero />
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center">Trending Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add other routes here (Shop, About, Contact) */}
        </Routes>
      </div>
    </Router>
  );
}