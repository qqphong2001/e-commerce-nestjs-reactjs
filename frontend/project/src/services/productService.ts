import { api } from './api';

export interface Product {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  original_price?: number;
  discount_percentage?: number;
  rating: number;
  review_count: number;
}

export const productService = {
  getProducts: async (): Promise<Product[]> => {
    const response = await api.get('/products'); // backend endpoint
    return response.data;
  },
  getProductById: async (productId: string): Promise<Product> => {
    const response = await api.get(`/products/${productId}`);
    return response.data;
  }
};
