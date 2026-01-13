/**
 * Utility functions
 */

import { CartItem, DeliveryDetails } from '@/types';
import { storeConfig } from '@/data/storeData';

// Format price with currency symbol
export const formatPrice = (amount: number): string => {
  return `${storeConfig.currencySymbol}${amount.toLocaleString('en-IN')}`;
};

// Generate WhatsApp order message
export const generateWhatsAppMessage = (
  items: CartItem[],
  total: number,
  deliveryDetails: DeliveryDetails
): string => {
  // Header
  let message = `🛒 *New Order for ${storeConfig.name}!*\n\n`;
  
  // Order items
  message += `*Order Details:*\n`;
  message += `─────────────────\n`;
  
  items.forEach((item, index) => {
    const itemTotal = item.discountedPrice * item.quantity;
    message += `${index + 1}. ${item.name}${item.unit ? ` (${item.unit})` : ''}\n`;
    message += `   ${item.quantity} × ${formatPrice(item.discountedPrice)} = ${formatPrice(itemTotal)}\n`;
  });
  
  message += `─────────────────\n`;
  message += `*Total: ${formatPrice(total)}*\n\n`;
  
  // Delivery details
  message += `📍 *Delivery Details:*\n`;
  message += `Name: ${deliveryDetails.name}\n`;
  message += `Mobile: ${deliveryDetails.mobile}\n`;
  message += `Address: ${deliveryDetails.address}\n`;
  
  if (deliveryDetails.landmark) {
    message += `Landmark: ${deliveryDetails.landmark}\n`;
  }
  
  message += `\n_Order placed via ${storeConfig.name} Store_`;
  
  return message;
};

// Generate WhatsApp URL
export const getWhatsAppURL = (
  items: CartItem[],
  total: number,
  deliveryDetails: DeliveryDetails
): string => {
  const message = generateWhatsAppMessage(items, total, deliveryDetails);
  const encodedMessage = encodeURIComponent(message);
  
  // WhatsApp URL with Indian country code
  return `https://wa.me/91${storeConfig.whatsappNumber}?text=${encodedMessage}`;
};

// Validate delivery details
export const validateDeliveryDetails = (
  details: DeliveryDetails
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};
  
  if (!details.name.trim()) {
    errors.name = 'Name is required';
  }
  
  if (!details.mobile.trim()) {
    errors.mobile = 'Mobile number is required';
  } else if (!/^[6-9]\d{9}$/.test(details.mobile.trim())) {
    errors.mobile = 'Enter valid 10-digit mobile number';
  }
  
  if (!details.address.trim()) {
    errors.address = 'Address is required';
  } else if (details.address.trim().length < 10) {
    errors.address = 'Please enter complete address';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Classname merge utility (like cn from shadcn)
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};
