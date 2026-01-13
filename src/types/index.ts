/**
 * Core type definitions for the Dukaan-like storefront
 */

// Product type representing items in the store catalog
export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;           // Original price (MRP)
  discountedPrice: number; // Selling price after discount
  inStock: boolean;
  category?: string;
  unit?: string;           // e.g., "1 kg", "500 ml", "1 pc"
}

// Store configuration and branding
export interface StoreConfig {
  name: string;
  logo: string;
  currency: string;
  currencySymbol: string;
  accentColor: string;     // Primary brand color
  whatsappNumber: string;  // Seller's WhatsApp number (without country code)
  description?: string;
}

// Cart item extends Product with quantity
export interface CartItem extends Product {
  quantity: number;
}

// Delivery details form data
export interface DeliveryDetails {
  name: string;
  mobile: string;
  address: string;
  landmark?: string;
}
