import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, RefreshCw, ShoppingBag } from 'lucide-react';
import Hero from '../components/Hero/Hero';
import ProductGrid from '../components/ProductGrid/ProductGrid';
import Loader from '../components/Loader/Loader';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';
import { fetchProducts } from '../services/productApi';

export default function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadFeaturedProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchProducts();
      // Use first 4 products from API as requested
      setProducts(data.slice(0, 4));
    } catch (err) {
      setError(err.message || 'Failed to retrieve featured catalog.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  return (
    <div id="home-page-root" className="min-h-screen bg-white flex flex-col">
      {/* Hero Header component */}
      <Hero />

      {/* Featured Products Section */}
      <main id="featured-section" className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div id="featured-header" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-zinc-200">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-600 text-white text-[10px] font-black uppercase tracking-widest mb-3">
              <Sparkles size={11} className="stroke-white animate-spin" /> MUST HAVE ITEMS
            </div>
            <h2 id="featured-title" className="text-3xl sm:text-5xl font-black text-zinc-955 uppercase tracking-tighter">
              Trending Featured Products
            </h2>
            <p id="featured-subtitle" className="text-sm text-zinc-500 mt-2 max-w-lg font-medium">
              Explore the season's absolute favorites and verified hot sellers before they are gone. Handpicked by staff.
            </p>
          </div>
          
          <button
            id="view-all-featured"
            onClick={() => navigate('/products')}
            className="cursor-pointer inline-flex items-center gap-2 px-8 py-3.5 text-xs font-black uppercase tracking-widest text-zinc-900 hover:text-white hover:bg-zinc-900 border-2 border-zinc-900 rounded-none transition-all duration-200"
          >
            Explore Catalog
            <ArrowRight size={14} strokeWidth={3} />
          </button>
        </div>

        {/* Content conditional mapping */}
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadFeaturedProducts} />
        ) : (
          <div className="space-y-12">
            <ProductGrid products={products} />
            <div className="flex justify-center pt-8">
              <button
                id="feat-center-cta"
                onClick={() => navigate('/products')}
                className="cursor-pointer inline-flex items-center gap-2 px-10 py-5.5 bg-zinc-900 hover:bg-orange-600 text-white text-xs font-black uppercase tracking-widest rounded-none shadow-lg shadow-zinc-900/10 hover:shadow-orange-600/20 transition-all duration-300 font-sans"
              >
                <ShoppingBag size={15} strokeWidth={2.5} />
                Show All 100 Products
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
