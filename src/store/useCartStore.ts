/**
 * Zustand Cart Store
 * Manages cart state with persistence to localStorage
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem, DeliveryDetails } from '@/types';

interface CartState {
  // State
  items: CartItem[];
  deliveryDetails: DeliveryDetails;
  
  // Computed getters (via selectors)
  
  // Actions
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setDeliveryDetails: (details: Partial<DeliveryDetails>) => void;
  resetDeliveryDetails: () => void;
}

// Default delivery details
const defaultDeliveryDetails: DeliveryDetails = {
  name: '',
  mobile: '',
  address: '',
  landmark: ''
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      // Initial state
      items: [],
      deliveryDetails: defaultDeliveryDetails,
      
      // Add item to cart (or increment if exists)
      addItem: (product: Product) => {
        const { items } = get();
        const existingItem = items.find(item => item.id === product.id);
        
        if (existingItem) {
          // Increment quantity
          set({
            items: items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          });
        } else {
          // Add new item with quantity 1
          set({
            items: [...items, { ...product, quantity: 1 }]
          });
        }
      },
      
      // Remove item completely from cart
      removeItem: (productId: string) => {
        set({
          items: get().items.filter(item => item.id !== productId)
        });
      },
      
      // Update item quantity (removes if quantity <= 0)
      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        
        set({
          items: get().items.map(item =>
            item.id === productId
              ? { ...item, quantity }
              : item
          )
        });
      },
      
      // Clear entire cart
      clearCart: () => {
        set({ items: [] });
      },
      
      // Update delivery details (partial update)
      setDeliveryDetails: (details: Partial<DeliveryDetails>) => {
        set({
          deliveryDetails: { ...get().deliveryDetails, ...details }
        });
      },
      
      // Reset delivery details to default
      resetDeliveryDetails: () => {
        set({ deliveryDetails: defaultDeliveryDetails });
      }
    }),
    {
      name: 'dukaan-cart', // localStorage key
      partialize: (state) => ({ 
        items: state.items,
        deliveryDetails: state.deliveryDetails 
      })
    }
  )
);

// ============================================
// Selector hooks for computed values
// ============================================

// Get total number of items in cart
export const useCartItemCount = () => 
  useCartStore(state => 
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

// Get total cart value
export const useCartTotal = () =>
  useCartStore(state =>
    state.items.reduce(
      (total, item) => total + (item.discountedPrice * item.quantity),
      0
    )
  );

// Get original cart value (before discounts)
export const useCartOriginalTotal = () =>
  useCartStore(state =>
    state.items.reduce(
      (total, item) => total + (item.price * item.quantity),
      0
    )
  );

// Get quantity of a specific product in cart
export const useProductQuantity = (productId: string) =>
  useCartStore(state => {
    const item = state.items.find(i => i.id === productId);
    return item?.quantity || 0;
  });

// Check if product is in cart
export const useIsInCart = (productId: string) =>
  useCartStore(state => 
    state.items.some(item => item.id === productId)
  );

// Get total savings
export const useCartSavings = () =>
  useCartStore(state =>
    state.items.reduce(
      (total, item) => total + ((item.price - item.discountedPrice) * item.quantity),
      0
    )
  );
