/**
 * Home Page - Product Listing
 * Main storefront showing all products in a mobile-optimized grid
 */

import { products, storeConfig } from '@/data/storeData';
import Header from '@/components/Header';
import ProductGrid from '@/components/ProductGrid';
import FloatingCartBar from '@/components/FloatingCartBar';

export default function HomePage() {
  // Separate in-stock and out-of-stock products
  const inStockProducts = products.filter(p => p.inStock);
  const outOfStockProducts = products.filter(p => !p.inStock);
  
  // Combine with in-stock first
  const sortedProducts = [...inStockProducts, ...outOfStockProducts];
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Header */}
      <Header />
      
      {/* Main Content */}
      <main className="max-w-lg mx-auto pb-28">
        {/* Hero Banner (optional - can be made configurable) */}
        <div 
          className="mx-4 mt-4 p-4 rounded-xl text-white"
          style={{ 
            background: `linear-gradient(135deg, ${storeConfig.accentColor}, ${storeConfig.accentColor}dd)` 
          }}
        >
          <p className="text-sm opacity-90">Welcome to</p>
          <h1 className="text-xl font-bold">{storeConfig.name}</h1>
          <p className="text-sm opacity-90 mt-1">
            🚚 Free delivery on orders above ₹500
          </p>
        </div>
        
        {/* Product count */}
        <div className="px-4 pt-4 pb-1">
          <p className="text-sm text-gray-500">
            {products.length} products available
          </p>
        </div>
        
        {/* Product Grid */}
        <ProductGrid products={sortedProducts} />
      </main>
      
      {/* Floating Cart Bar */}
      <FloatingCartBar />
    </div>
  );
}
