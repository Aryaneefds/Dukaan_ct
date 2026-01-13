'use client';

/**
 * Delivery Form Component
 * Collects customer delivery details for WhatsApp order
 */

import { User, Phone, MapPin, Building2 } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

interface DeliveryFormProps {
  errors?: Record<string, string>;
}

export default function DeliveryForm({ errors = {} }: DeliveryFormProps) {
  const { deliveryDetails, setDeliveryDetails } = useCartStore();
  
  const inputBaseStyles = `
    w-full pl-10 pr-4 py-3 rounded-xl border-2 
    text-gray-900 placeholder-gray-400
    transition-colors duration-200
    focus:outline-none focus:ring-0
  `;
  
  const getInputStyles = (fieldName: string) => {
    const hasError = errors[fieldName];
    return `${inputBaseStyles} ${
      hasError 
        ? 'border-red-300 bg-red-50 focus:border-red-500' 
        : 'border-gray-200 bg-gray-50 focus:border-emerald-500 focus:bg-white'
    }`;
  };
  
  return (
    <div className="space-y-4">
      <h2 className="font-semibold text-gray-900">Delivery Details</h2>
      
      {/* Name field */}
      <div className="relative">
        <User 
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" 
        />
        <input
          type="text"
          placeholder="Your Name *"
          value={deliveryDetails.name}
          onChange={(e) => setDeliveryDetails({ name: e.target.value })}
          className={getInputStyles('name')}
          autoComplete="name"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-500">{errors.name}</p>
        )}
      </div>
      
      {/* Mobile field */}
      <div className="relative">
        <Phone 
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" 
        />
        <input
          type="tel"
          placeholder="Mobile Number *"
          value={deliveryDetails.mobile}
          onChange={(e) => {
            // Only allow digits, max 10
            const value = e.target.value.replace(/\D/g, '').slice(0, 10);
            setDeliveryDetails({ mobile: value });
          }}
          className={getInputStyles('mobile')}
          autoComplete="tel"
          inputMode="numeric"
          pattern="[0-9]*"
        />
        {errors.mobile && (
          <p className="mt-1 text-xs text-red-500">{errors.mobile}</p>
        )}
      </div>
      
      {/* Address field */}
      <div className="relative">
        <MapPin 
          className="absolute left-3 top-4 w-5 h-5 text-gray-400" 
        />
        <textarea
          placeholder="Complete Address *"
          value={deliveryDetails.address}
          onChange={(e) => setDeliveryDetails({ address: e.target.value })}
          className={`${getInputStyles('address')} min-h-[100px] resize-none`}
          autoComplete="street-address"
          rows={3}
        />
        {errors.address && (
          <p className="mt-1 text-xs text-red-500">{errors.address}</p>
        )}
      </div>
      
      {/* Landmark field (optional) */}
      <div className="relative">
        <Building2 
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" 
        />
        <input
          type="text"
          placeholder="Landmark (Optional)"
          value={deliveryDetails.landmark || ''}
          onChange={(e) => setDeliveryDetails({ landmark: e.target.value })}
          className={inputBaseStyles + 'border-gray-200 bg-gray-50 focus:border-emerald-500 focus:bg-white'}
          autoComplete="address-line2"
        />
      </div>
    </div>
  );
}
