export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  price?: number;
  stock: number;
  sku?: string;
  isActive: boolean;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  image?: string;
  basePrice: number;
  category: Category;
  variants: ProductVariant[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface CartItem {
  productId: string;
  product: Product;
  variantId?: string;
  variant?: ProductVariant;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export interface FilterState {
  category?: string;
  search?: string;
  sortBy?: "name" | "price_asc" | "price_desc" | "newest";
}
