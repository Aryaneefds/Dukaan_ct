'use client';

/**
 * Product Card Component
 * Shows product image, details, pricing, and add/quantity controls
 */

import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import { Product } from '@/types';
import { storeConfig, getDiscountPercent } from '@/data/storeData';
import { useCartStore, useProductQuantity } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, updateQuantity } = useCartStore();
  const quantity = useProductQuantity(product.id);
  const isInCart = quantity > 0;
  const discountPercent = getDiscountPercent(product.price, product.discountedPrice);
  
  const handleAdd = () => {
    if (product.inStock) {
      addItem(product);
    }
  };
  
  const handleIncrement = () => {
    updateQuantity(product.id, quantity + 1);
  };
  
  const handleDecrement = () => {
    updateQuantity(product.id, quantity - 1);
  };
  
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
      {/* Product Image Container */}
      <div className="relative aspect-square bg-gray-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 200px"
        />
        
        {/* Discount badge */}
        {discountPercent > 0 && (
          <span 
            className="absolute top-2 left-2 px-2 py-0.5 rounded-md 
                       text-xs font-bold text-white"
            style={{ backgroundColor: storeConfig.accentColor }}
          >
            {discountPercent}% OFF
          </span>
        )}
        
        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <span className="px-3 py-1 bg-gray-900 text-white text-xs font-medium rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </div>
      
      {/* Product Details */}
      <div className="p-3 flex flex-col flex-1">
        {/* Unit badge */}
        {product.unit && (
          <span className="text-xs text-gray-500 mb-1">{product.unit}</span>
        )}
        
        {/* Product name */}
        <h3 className="font-medium text-gray-900 text-sm line-clamp-2 mb-2 flex-1">
          {product.name}
        </h3>
        
        {/* Pricing and Add button row */}
        <div className="flex items-end justify-between gap-2">
          {/* Prices */}
          <div className="flex flex-col">
            <span className="font-bold text-gray-900">
              {formatPrice(product.discountedPrice)}
            </span>
            {product.price !== product.discountedPrice && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          
          {/* Add button / Quantity stepper */}
          {!product.inStock ? (
            // Out of stock - disabled button
            <button
              disabled
              className="px-4 py-1.5 rounded-lg text-sm font-medium
                         bg-gray-100 text-gray-400 cursor-not-allowed"
            >
              Add
            </button>
          ) : !isInCart ? (
            // Not in cart - Add button
            <button
              onClick={handleAdd}
              className="px-4 py-1.5 rounded-lg text-sm font-bold
                         text-white transition-transform active:scale-95"
              style={{ backgroundColor: storeConfig.accentColor }}
            >
              Add
            </button>
          ) : (
            // In cart - Quantity stepper
            <div 
              className="flex items-center rounded-lg overflow-hidden"
              style={{ backgroundColor: storeConfig.accentColor }}
            >
              <button
                onClick={handleDecrement}
                className="w-8 h-8 flex items-center justify-center 
                           text-white active:bg-black/10 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              
              <span className="w-8 text-center text-sm font-bold text-white">
                {quantity}
              </span>
              
              <button
                onClick={handleIncrement}
                className="w-8 h-8 flex items-center justify-center 
                           text-white active:bg-black/10 transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
