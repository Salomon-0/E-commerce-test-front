import React, { useState } from "react";
import { CartProvider } from "@/contexts/CartContext";
import { Header } from "@/components/Header";
import { ProductFilters } from "@/components/ProductFilters";
import { ProductGrid } from "@/components/ProductGrid";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { FilterState } from "@/types";

function App() {
  const [filters, setFilters] = useState<FilterState>({});

  const {
    products,
    loading: productsLoading,
    error: productsError,
  } = useProducts(filters);
  const { categories, loading: categoriesLoading } = useCategories();

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Our Products
            </h1>
            <p className="text-gray-600">
              Discover our amazing collection of high-quality products
            </p>
          </div>

          {/* Filters */}
          <ProductFilters
            categories={categories}
            filters={filters}
            onFiltersChange={handleFiltersChange}
            productCount={products.length}
            loading={productsLoading || categoriesLoading}
          />

          {/* Product Grid */}
          <ProductGrid
            products={products}
            loading={productsLoading}
            error={productsError}
          />

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-gray-200">
            <div className="text-center text-gray-600">
              <p className="mb-2">
                Built with React, TypeScript, Node.js, and Prisma
              </p>
              <p className="text-sm">
                Responsive design with modern UI/UX best practices
              </p>
            </div>
          </footer>
        </main>
      </div>
    </CartProvider>
  );
}

export default App;
