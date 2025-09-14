
import { Search, Filter, X } from "lucide-react";
import { Category, FilterState } from "@/types";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

interface ProductFiltersProps {
  categories: Category[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  productCount: number;
  loading?: boolean;
}

export function ProductFilters({
  categories,
  filters,
  onFiltersChange,
  productCount,
  loading,
}: ProductFiltersProps) {
  const handleCategoryChange = (category: string) => {
    onFiltersChange({
      ...filters,
      category: category === "" ? undefined : category,
    });
  };

  const handleSearchChange = (search: string) => {
    onFiltersChange({
      ...filters,
      search: search === "" ? undefined : search,
    });
  };

  const handleSortChange = (sortBy: string) => {
    onFiltersChange({
      ...filters,
      sortBy: sortBy === "" ? undefined : (sortBy as FilterState["sortBy"]),
    });
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  const hasActiveFilters = filters.category || filters.search || filters.sortBy;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={filters.search || ""}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="min-w-[200px]">
          <Select
            value={filters.category || ""}
            onChange={(e) => handleCategoryChange(e.target.value)}
            options={[
              { value: "", label: "All Categories" },
              ...categories.map((category) => ({
                value: category.name,
                label: category.name,
              })),
            ]}
            placeholder="Select Category"
          />
        </div>

        {/* Sort By */}
        <div className="min-w-[180px]">
          <Select
            value={filters.sortBy || ""}
            onChange={(e) => handleSortChange(e.target.value)}
            options={[
              { value: "", label: "Default Order" },
              { value: "name", label: "Name A-Z" },
              { value: "price_asc", label: "Price: Low to High" },
              { value: "price_desc", label: "Price: High to Low" },
              { value: "newest", label: "Newest First" },
            ]}
            placeholder="Sort By"
          />
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="outline"
            size="md"
            onClick={clearFilters}
            className="min-w-fit"
          >
            <X className="mr-2 h-4 w-4" />
            Clear
          </Button>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Filter className="h-4 w-4" />
          <span>
            {loading ? "Loading..." : `${productCount} products found`}
          </span>
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500">Active filters:</span>
            <div className="flex gap-1">
              {filters.category && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  {filters.category}
                </span>
              )}
              {filters.search && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  "{filters.search}"
                </span>
              )}
              {filters.sortBy && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  Sorted
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
