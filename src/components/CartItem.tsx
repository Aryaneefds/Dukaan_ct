'use client';

/**
 * Cart Item Component
 * Displays item in cart with quantity controls
 */

import Image from 'next/image';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '@/types';
import { storeConfig } from '@/data/storeData';
import { useCartStore } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();
  const itemTotal = item.discountedPrice * item.quantity;
  
  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1);
  };
  
  const handleDecrement = () => {
    updateQuantity(item.id, item.quantity - 1);
  };
  
  const handleRemove = () => {
    removeItem(item.id);
  };
  
  return (
    <div className="flex gap-3 py-4 border-b border-gray-100 last:border-0">
      {/* Product image */}
      <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>
      
      {/* Product details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 text-sm line-clamp-2">
              {item.name}
            </h3>
            {item.unit && (
              <span className="text-xs text-gray-500">{item.unit}</span>
            )}
          </div>
          
          {/* Remove button */}
          <button
            onClick={handleRemove}
            className="p-1.5 -mr-1.5 text-gray-400 hover:text-red-500 
                       transition-colors"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        
        {/* Price and quantity row */}
        <div className="flex items-center justify-between mt-2">
          {/* Prices */}
          <div className="flex flex-col">
            <span className="font-bold text-gray-900">
              {formatPrice(itemTotal)}
            </span>
            <span className="text-xs text-gray-400">
              {formatPrice(item.discountedPrice)} each
            </span>
          </div>
          
          {/* Quantity stepper */}
          <div 
            className="flex items-center rounded-lg border-2"
            style={{ borderColor: storeConfig.accentColor }}
          >
            <button
              onClick={handleDecrement}
              className="w-8 h-8 flex items-center justify-center 
                         transition-colors active:bg-gray-100"
              style={{ color: storeConfig.accentColor }}
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            
            <span 
              className="w-8 text-center text-sm font-bold"
              style={{ color: storeConfig.accentColor }}
            >
              {item.quantity}
            </span>
            
            <button
              onClick={handleIncrement}
              className="w-8 h-8 flex items-center justify-center 
                         transition-colors active:bg-gray-100"
              style={{ color: storeConfig.accentColor }}
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
