/**
 * Mock Store Data
 * In production, this would come from an API/database
 */

import { Product, StoreConfig } from '@/types';

// Store configuration
export const storeConfig: StoreConfig = {
  name: "Krishna Kirana Store",
  logo: "/store-logo.png",
  currency: "INR",
  currencySymbol: "₹",
  accentColor: "#10B981",    // Emerald green - fresh, trustworthy
  whatsappNumber: "9876543210", // Seller's WhatsApp (replace with actual)
  description: "Fresh groceries delivered to your doorstep"
};

// Product catalog
export const products: Product[] = [
  {
    id: "prod-001",
    name: "Basmati Rice Premium",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80",
    price: 180,
    discountedPrice: 149,
    inStock: true,
    category: "Grains",
    unit: "1 kg"
  },
  {
    id: "prod-002",
    name: "Tata Salt",
    image: "https://images.unsplash.com/photo-1518110925495-5fe2c8f2c6c4?w=400&q=80",
    price: 28,
    discountedPrice: 24,
    inStock: true,
    category: "Essentials",
    unit: "1 kg"
  },
  {
    id: "prod-003",
    name: "Fortune Sunflower Oil",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80",
    price: 180,
    discountedPrice: 165,
    inStock: true,
    category: "Cooking Oil",
    unit: "1 L"
  },
  {
    id: "prod-004",
    name: "Ashirvaad Atta",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80",
    price: 320,
    discountedPrice: 289,
    inStock: true,
    category: "Grains",
    unit: "5 kg"
  },
  {
    id: "prod-005",
    name: "Sugar (Cheeni)",
    image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80",
    price: 50,
    discountedPrice: 45,
    inStock: false, // Out of stock example
    category: "Essentials",
    unit: "1 kg"
  },
  {
    id: "prod-006",
    name: "Toor Dal Premium",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80",
    price: 160,
    discountedPrice: 139,
    inStock: true,
    category: "Pulses",
    unit: "1 kg"
  }
];

// Helper to get discount percentage
export const getDiscountPercent = (price: number, discountedPrice: number): number => {
  return Math.round(((price - discountedPrice) / price) * 100);
};
