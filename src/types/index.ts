// src/types/index.ts
export interface User {
  id: number;
  full_name: string;
  email: string;
  phone?: string;
  address?: string;
  role: 'user' | 'admin';
  avatar?: string;
  created_at?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  price: number;
  sale_price?: number;
  stock: number;
  category_id: number;
  image_url: string;
  images?: string[];           // Mảng ảnh phụ
  is_featured: boolean;
  is_active: boolean;
  category?: Category;
  created_at?: string;
  updated_at?: string;
}

export interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  product: Product;
}

export interface ProductFormData {
  name: string;
  description?: string;
  price: number;
  sale_price?: number;
  stock: number;
  category_id: number;
  image_url: string;
  images?: string[];
  is_featured?: boolean;
  is_active?: boolean;
}

// API Response
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

