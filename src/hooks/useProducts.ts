import { useState, useEffect, useMemo } from "react";
import { Product, FilterState } from "@/types";
import { productApi } from "@/services/api";

export function useProducts(filters: FilterState = {}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await productApi.getProducts(filters.category);
        setProducts(data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch products");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters.category]);

  // Filter and sort products locally
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm) ||
          product.description?.toLowerCase().includes(searchTerm) ||
          product.category.name.toLowerCase().includes(searchTerm)
      );
    }

    // Sort products
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "name":
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "price_asc":
          filtered.sort((a, b) => a.basePrice - b.basePrice);
          break;
        case "price_desc":
          filtered.sort((a, b) => b.basePrice - a.basePrice);
          break;
        case "newest":
          filtered.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          break;
      }
    }

    return filtered;
  }, [products, filters.search, filters.sortBy]);

  return {
    products: filteredProducts,
    loading,
    error,
    refetch: () => {
      const fetchProducts = async () => {
        setLoading(true);
        setError("");

        try {
          const data = await productApi.getProducts(filters.category);
          setProducts(data);
        } catch (err: any) {
          setError(err.message || "Failed to fetch products");
          setProducts([]);
        } finally {
          setLoading(false);
        }
      };

      fetchProducts();
    },
  };
}
