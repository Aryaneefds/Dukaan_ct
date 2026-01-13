'use client';

/**
 * Mobile Header Component
 * Sticky header with store name and cart icon with badge
 */

import Link from 'next/link';
import { ShoppingCart, Store } from 'lucide-react';
import { storeConfig } from '@/data/storeData';
import { useCartItemCount } from '@/store/useCartStore';

export default function Header() {
  const itemCount = useCartItemCount();
  
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        {/* Store branding */}
        <Link href="/" className="flex items-center gap-2">
          <div 
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: storeConfig.accentColor }}
          >
            <Store className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-gray-900 text-sm leading-tight">
              {storeConfig.name}
            </span>
            <span className="text-xs text-gray-500 leading-tight">
              {storeConfig.description}
            </span>
          </div>
        </Link>
        
        {/* Cart icon with badge */}
        <Link 
          href="/cart" 
          className="relative p-2 -mr-2 tap-highlight-transparent"
          aria-label={`Shopping cart with ${itemCount} items`}
        >
          <ShoppingCart className="w-6 h-6 text-gray-700" />
          
          {/* Badge - only show if items in cart */}
          {itemCount > 0 && (
            <span 
              className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1.5 
                         flex items-center justify-center rounded-full 
                         text-xs font-bold text-white"
              style={{ backgroundColor: storeConfig.accentColor }}
            >
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
