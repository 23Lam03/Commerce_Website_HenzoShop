// src/store/useCartStore.ts
import { create } from 'zustand';
import type { CartItem, Product } from '../types';
import axiosInstance from '../lib/axiosInstance';
import { toast } from 'react-hot-toast'; // hoặc sonner

interface CartState {
  items: CartItem[];
  isLoading: boolean;
  totalItems: number;
  totalPrice: number;

  // Actions
  fetchCart: () => Promise<void>;
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => void;

  // Tính toán
  calculateTotals: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isLoading: false,
  totalItems: 0,
  totalPrice: 0,

  calculateTotals: () => {
    const items = get().items;
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => {
      const price = item.product.sale_price || item.product.price;
      return sum + price * item.quantity;
    }, 0);

    set({ totalItems, totalPrice });
  },

  fetchCart: async () => {
    try {
      set({ isLoading: true });
      const res = await axiosInstance.get('/cart');
      set({ items: res.data.data || [] });
      get().calculateTotals();
    } catch (error) {
      console.error('Lỗi khi lấy giỏ hàng:', error);
      toast.error('Không thể tải giỏ hàng');
    } finally {
      set({ isLoading: false });
    }
  },

  addToCart: async (product: Product, quantity = 1) => {
    try {
      await axiosInstance.post('/cart', {
        product_id: product.id,
        quantity,
      });

      // Cập nhật local state
      const currentItems = get().items;
      const existingItem = currentItems.find(
        (item) => item.product_id === product.id
      );

      if (existingItem) {
        existingItem.quantity += quantity;
        set({ items: [...currentItems] });
      } else {
        set({
          items: [
            ...currentItems,
            {
              id: Date.now(), // tạm thời, backend sẽ trả về id thật
              product_id: product.id,
              quantity,
              product,
            },
          ],
        });
      }

      get().calculateTotals();
      toast.success('Đã thêm vào giỏ hàng');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Không thể thêm vào giỏ hàng');
    }
  },

  removeFromCart: async (productId: number) => {
    try {
      await axiosInstance.delete(`/cart/${productId}`);
      set({
        items: get().items.filter((item) => item.product_id !== productId),
      });
      get().calculateTotals();
      toast.success('Đã xóa sản phẩm khỏi giỏ hàng');
    } catch (error) {
      toast.error('Không thể xóa sản phẩm');
    }
  },

  updateQuantity: async (productId: number, quantity: number) => {
    try {
      await axiosInstance.put(`/cart/${productId}`, { quantity });

      const updatedItems = get().items.map((item) =>
        item.product_id === productId ? { ...item, quantity } : item
      );

      set({ items: updatedItems });
      get().calculateTotals();
    } catch (error) {
      toast.error('Không thể cập nhật số lượng');
    }
  },

  clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 }),
}));