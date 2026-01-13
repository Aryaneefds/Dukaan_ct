'use client';

/**
 * Floating Cart Bar Component
 * Sticky bottom bar showing cart summary and link to cart page
 */

import Link from 'next/link';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { storeConfig } from '@/data/storeData';
import { useCartStore, useCartItemCount, useCartTotal, useCartSavings } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';

export default function FloatingCartBar() {
  const items = useCartStore(state => state.items);
  const itemCount = useCartItemCount();
  const total = useCartTotal();
  const savings = useCartSavings();
  
  // Don't render if cart is empty
  if (items.length === 0) {
    return null;
  }
  
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-gradient-to-t from-white via-white to-transparent pt-8">
      <Link
        href="/cart"
        className="block max-w-lg mx-auto rounded-xl shadow-lg 
                   text-white overflow-hidden transition-transform 
                   active:scale-[0.98]"
        style={{ backgroundColor: storeConfig.accentColor }}
      >
        <div className="px-4 py-3 flex items-center justify-between">
          {/* Left side - item count and savings */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-white 
                              rounded-full flex items-center justify-center 
                              text-xs font-bold"
                    style={{ color: storeConfig.accentColor }}>
                {itemCount}
              </span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-sm font-medium">
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </span>
              {savings > 0 && (
                <span className="text-xs opacity-90">
                  You save {formatPrice(savings)}!
                </span>
              )}
            </div>
          </div>
          
          {/* Right side - total and CTA */}
          <div className="flex items-center gap-2">
            <div className="text-right">
              <span className="text-lg font-bold">{formatPrice(total)}</span>
            </div>
            <div className="flex items-center gap-1 bg-white/20 rounded-lg px-3 py-1.5">
              <span className="text-sm font-semibold">View Cart</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
