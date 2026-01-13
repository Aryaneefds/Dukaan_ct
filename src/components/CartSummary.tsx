'use client';

/**
 * Cart Summary Component
 * Shows order totals and breakdown
 */

import { Package, Percent, Truck } from 'lucide-react';
import { useCartTotal, useCartOriginalTotal, useCartSavings, useCartItemCount } from '@/store/useCartStore';
import { formatPrice } from '@/lib/utils';
import { storeConfig } from '@/data/storeData';

export default function CartSummary() {
  const itemCount = useCartItemCount();
  const total = useCartTotal();
  const originalTotal = useCartOriginalTotal();
  const savings = useCartSavings();
  
  // Free delivery threshold (can be made configurable)
  const freeDeliveryThreshold = 500;
  const deliveryFee = total >= freeDeliveryThreshold ? 0 : 30;
  const finalTotal = total + deliveryFee;
  const amountForFreeDelivery = freeDeliveryThreshold - total;
  
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
        <h2 className="font-semibold text-gray-900 flex items-center gap-2">
          <Package className="w-5 h-5" style={{ color: storeConfig.accentColor }} />
          Order Summary
        </h2>
      </div>
      
      <div className="p-4 space-y-3">
        {/* Item subtotal */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">
            Item Total ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </span>
          <span className="text-gray-900">{formatPrice(originalTotal)}</span>
        </div>
        
        {/* Discount */}
        {savings > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-green-600 flex items-center gap-1">
              <Percent className="w-4 h-4" />
              Product Discount
            </span>
            <span className="text-green-600 font-medium">
              - {formatPrice(savings)}
            </span>
          </div>
        )}
        
        {/* Delivery fee */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 flex items-center gap-1">
            <Truck className="w-4 h-4" />
            Delivery Fee
          </span>
          <span className={deliveryFee === 0 ? 'text-green-600 font-medium' : 'text-gray-900'}>
            {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
          </span>
        </div>
        
        {/* Free delivery progress */}
        {deliveryFee > 0 && (
          <div className="pt-2">
            <p className="text-xs text-gray-500 mb-1">
              Add {formatPrice(amountForFreeDelivery)} more for FREE delivery
            </p>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-300"
                style={{ 
                  width: `${Math.min((total / freeDeliveryThreshold) * 100, 100)}%`,
                  backgroundColor: storeConfig.accentColor
                }}
              />
            </div>
          </div>
        )}
        
        {/* Divider */}
        <div className="border-t border-dashed border-gray-200 my-2" />
        
        {/* Grand total */}
        <div className="flex justify-between items-center">
          <span className="font-semibold text-gray-900">To Pay</span>
          <span 
            className="text-xl font-bold"
            style={{ color: storeConfig.accentColor }}
          >
            {formatPrice(finalTotal)}
          </span>
        </div>
        
        {/* Savings callout */}
        {savings > 0 && (
          <div 
            className="mt-2 px-3 py-2 rounded-lg text-center text-sm font-medium"
            style={{ 
              backgroundColor: `${storeConfig.accentColor}15`,
              color: storeConfig.accentColor
            }}
          >
            🎉 You&apos;re saving {formatPrice(savings)} on this order!
          </div>
        )}
      </div>
    </div>
  );
}
