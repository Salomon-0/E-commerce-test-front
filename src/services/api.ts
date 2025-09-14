import axios from "axios";
import { Product, Category, ApiResponse } from "@/types";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error("❌ Request error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`✅ ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error("❌ Response error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const productApi = {
  // Get all products with optional category filter
  getProducts: async (category?: string): Promise<Product[]> => {
    try {
      const params = category ? { category } : {};
      const response = await api.get<ApiResponse<Product[]>>("/products", {
        params,
      });

      if (!response.data.success) {
        throw new Error(response.data.error || "Failed to fetch products");
      }

      return response.data.data || [];
    } catch (error: any) {
      console.error("Error fetching products:", error);
      throw new Error(
        error.response?.data?.error || "Failed to fetch products"
      );
    }
  },

  // Get single product by ID
  getProduct: async (id: string): Promise<Product> => {
    try {
      const response = await api.get<ApiResponse<Product>>(`/products/${id}`);

      if (!response.data.success) {
        throw new Error(response.data.error || "Product not found");
      }

      if (!response.data.data) {
        throw new Error("Product not found");
      }

      return response.data.data;
    } catch (error: any) {
      console.error("Error fetching product:", error);
      throw new Error(error.response?.data?.error || "Failed to fetch product");
    }
  },

  // Create new product
  createProduct: async (productData: any): Promise<Product> => {
    try {
      const response = await api.post<ApiResponse<Product>>(
        "/products",
        productData
      );

      if (!response.data.success) {
        throw new Error(response.data.error || "Failed to create product");
      }

      if (!response.data.data) {
        throw new Error("Failed to create product");
      }

      return response.data.data;
    } catch (error: any) {
      console.error("Error creating product:", error);
      throw new Error(
        error.response?.data?.error || "Failed to create product"
      );
    }
  },
};

export const categoryApi = {
  // Get all categories
  getCategories: async (): Promise<Category[]> => {
    try {
      const response = await api.get<ApiResponse<Category[]>>("/categories");

      if (!response.data.success) {
        throw new Error(response.data.error || "Failed to fetch categories");
      }

      return response.data.data || [];
    } catch (error: any) {
      console.error("Error fetching categories:", error);
      throw new Error(
        error.response?.data?.error || "Failed to fetch categories"
      );
    }
  },

  // Create new category
  createCategory: async (categoryData: {
    name: string;
    description?: string;
  }): Promise<Category> => {
    try {
      const response = await api.post<ApiResponse<Category>>(
        "/categories",
        categoryData
      );

      if (!response.data.success) {
        throw new Error(response.data.error || "Failed to create category");
      }

      if (!response.data.data) {
        throw new Error("Failed to create category");
      }

      return response.data.data;
    } catch (error: any) {
      console.error("Error creating category:", error);
      throw new Error(
        error.response?.data?.error || "Failed to create category"
      );
    }
  },
};

export default api;
