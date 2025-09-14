import { useState, useEffect } from "react";
import { Category } from "@/types";
import { categoryApi } from "@/services/api";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await categoryApi.getCategories();
        setCategories(data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch categories");
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
    refetch: () => {
      const fetchCategories = async () => {
        setLoading(true);
        setError("");

        try {
          const data = await categoryApi.getCategories();
          setCategories(data);
        } catch (err: any) {
          setError(err.message || "Failed to fetch categories");
          setCategories([]);
        } finally {
          setLoading(false);
        }
      };

      fetchCategories();
    },
  };
}
