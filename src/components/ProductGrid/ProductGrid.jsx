import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import { PackageX } from 'lucide-react';

export default function ProductGrid({ products = [] }) {
  if (products.length === 0) {
    return (
      <div id="no-products-container" className="text-center py-24 px-6 bg-slate-50 border border-dashed border-slate-200 rounded-3xl max-w-lg mx-auto my-12">
        <div id="no-products-icon-box" className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 text-slate-400 mb-4 animate-pulse">
          <PackageX id="no-products-icon" size={32} />
        </div>
        <h3 id="no-products-heading" className="text-xl font-bold text-slate-800 font-sans mb-2">
          No Products Found
        </h3>
        <p id="no-products-text" className="text-sm text-slate-500 font-sans max-w-sm mx-auto">
          We couldn't find any items matching your selected criteria. Try adjusting your search query, clearing filters, or choosing a different category.
        </p>
      </div>
    );
  }

  return (
    <div 
      id="product-grid" 
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {products.map((product) => (
        <React.Fragment key={product.id}>
          <ProductCard product={product} />
        </React.Fragment>
      ))}
    </div>
  );
}
