import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      
      addToCart: (product) => {
        const currentCart = get().cart;
        const existingItem = currentCart.find((item) => item.id === product.id);
        
        if (existingItem) {
          set({
            cart: currentCart.map((item) =>
              item.id === product.id 
                ? { ...item, quantity: item.quantity + 1 } 
                : item
            ),
          });
        } else {
          set({
            cart: [...currentCart, { ...product, quantity: 1 }],
          });
        }
      },
      
      increaseQuantity: (productId) => {
        set({
          cart: get().cart.map((item) =>
            item.id === productId 
              ? { ...item, quantity: item.quantity + 1 } 
              : item
          ),
        });
      },
      
      decreaseQuantity: (productId) => {
        set({
          cart: get().cart
            .map((item) =>
              item.id === productId 
                ? { ...item, quantity: item.quantity - 1 } 
                : item
            )
            .filter((item) => item.quantity > 0),
        });
      },
      
      removeItem: (productId) => {
        set({
          cart: get().cart.filter((item) => item.id !== productId),
        });
      },
      
      clearCart: () => {
        set({ cart: [] });
      },
    }),
    {
      name: 'urbancart-cart-storage',
    }
  )
);
