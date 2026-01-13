'use client';

/**
 * Cart Page
 * Shows cart items, delivery form, and WhatsApp checkout
 */

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, MessageCircle, AlertCircle } from 'lucide-react';
import { storeConfig } from '@/data/storeData';
import { useCartStore, useCartTotal, useCartItemCount } from '@/store/useCartStore';
import { formatPrice, getWhatsAppURL, validateDeliveryDetails } from '@/lib/utils';
import CartItem from '@/components/CartItem';
import CartSummary from '@/components/CartSummary';
import DeliveryForm from '@/components/DeliveryForm';

export default function CartPage() {
  const { items, deliveryDetails } = useCartStore();
  const itemCount = useCartItemCount();
  const total = useCartTotal();
  
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Handle WhatsApp checkout
  const handlePlaceOrder = () => {
    // Validate delivery details
    const { isValid, errors } = validateDeliveryDetails(deliveryDetails);
    
    if (!isValid) {
      setFormErrors(errors);
      // Scroll to first error
      const firstErrorField = Object.keys(errors)[0];
      document.querySelector(`[placeholder*="${firstErrorField}"]`)?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
      return;
    }
    
    setFormErrors({});
    setIsSubmitting(true);
    
    // Generate WhatsApp URL and redirect
    const whatsappURL = getWhatsAppURL(items, total, deliveryDetails);
    
    // Open WhatsApp in new tab/app
    window.open(whatsappURL, '_blank');
    
    // Reset after a short delay (user might cancel)
    setTimeout(() => {
      setIsSubmitting(false);
    }, 2000);
  };
  
  // Empty cart state
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-lg mx-auto px-4 h-14 flex items-center">
            <Link href="/" className="p-2 -ml-2 text-gray-700">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <h1 className="ml-2 font-semibold text-gray-900">Your Cart</h1>
          </div>
        </header>
        
        {/* Empty state */}
        <div className="max-w-lg mx-auto px-4 py-16 flex flex-col items-center justify-center">
          <div 
            className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
            style={{ backgroundColor: `${storeConfig.accentColor}15` }}
          >
            <ShoppingBag 
              className="w-12 h-12" 
              style={{ color: storeConfig.accentColor }} 
            />
          </div>
          
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-500 text-center mb-6">
            Looks like you haven&apos;t added anything yet.
            <br />Start shopping to fill it up!
          </p>
          
          <Link
            href="/"
            className="px-6 py-3 rounded-xl font-semibold text-white 
                       transition-transform active:scale-95"
            style={{ backgroundColor: storeConfig.accentColor }}
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center">
          <Link href="/" className="p-2 -ml-2 text-gray-700">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="ml-2 font-semibold text-gray-900">
            Your Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </h1>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-4 pb-32 space-y-6">
        {/* Cart Items */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-4">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        
        {/* Order Summary */}
        <CartSummary />
        
        {/* Delivery Form */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <DeliveryForm errors={formErrors} />
        </div>
        
        {/* WhatsApp Order Info */}
        <div className="flex items-start gap-3 px-4 py-3 bg-blue-50 rounded-xl">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800">
            Your order will be sent via WhatsApp to the seller. 
            They will confirm availability and delivery time.
          </p>
        </div>
      </main>
      
      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 shadow-lg">
        <div className="max-w-lg mx-auto p-4">
          <button
            onClick={handlePlaceOrder}
            disabled={isSubmitting}
            className="w-full py-4 rounded-xl font-semibold text-white 
                       flex items-center justify-center gap-2
                       transition-all active:scale-[0.98]
                       disabled:opacity-70 disabled:cursor-not-allowed"
            style={{ backgroundColor: '#25D366' }} // WhatsApp green
          >
            <MessageCircle className="w-5 h-5" />
            {isSubmitting ? 'Opening WhatsApp...' : `Place Order via WhatsApp`}
          </button>
          
          <p className="text-xs text-gray-500 text-center mt-2">
            Total: {formatPrice(total)} • Powered by {storeConfig.name}
          </p>
        </div>
      </div>
    </div>
  );
}
