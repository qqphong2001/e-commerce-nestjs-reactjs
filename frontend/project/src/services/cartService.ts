import { api } from './api';
import { Product } from './productService';

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  size: string;
  color?: string;
  product: Product;
}

export const cartService = {
  getCartItems: async (userId: string): Promise<CartItem[]> => {
    const response = await api.get(`/cart/${userId}`);
    return response.data;
  },

  addToCart: async (productId: string) => {
    const response = await api.post(`/cart/${productId}`);
    return response.data;
  },

  removeFromCart: async (cartItemId: string) => {
    const response = await api.delete(`/cart/${cartItemId}`);
    return response.data;
  },

  placeOrder: async (userId: string, address: string, contact: string) => {
    const response = await api.post(`/orders`, { userId, address, contact });
    return response.data;
  },
};
