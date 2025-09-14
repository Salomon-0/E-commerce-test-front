import React, { useState } from "react";
import { ShoppingCart, Package, AlertCircle } from "lucide-react";
import { Product, ProductVariant } from "@/types";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import { clsx } from "clsx";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart, isInCart, getCartItemQuantity } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<
    ProductVariant | undefined
  >(product.variants.length > 0 ? product.variants[0] : undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");

  // Group variants by name for dropdown options
  const variantGroups = product.variants.reduce((groups, variant) => {
    if (!groups[variant.name]) {
      groups[variant.name] = [];
    }
    groups[variant.name].push(variant);
    return groups;
  }, {} as Record<string, ProductVariant[]>);

  // Calculate availability
  const totalStock = selectedVariant
    ? selectedVariant.stock
    : product.variants.reduce((sum, variant) => sum + variant.stock, 0);

  const isOutOfStock = totalStock === 0;
  const isLowStock = totalStock > 0 && totalStock <= 5;

  // Calculate price
  const displayPrice = selectedVariant?.price ?? product.basePrice;
  const inCartQuantity = getCartItemQuantity(product.id, selectedVariant?.id);

  const handleAddToCart = async () => {
    if (isOutOfStock) return;

    setIsLoading(true);
    setError("");

    try {
      await addToCart(product, selectedVariant, 1);
    } catch (err: any) {
      setError(err.message || "Failed to add to cart");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVariantChange = (variantName: string, variantValue: string) => {
    const variant = product.variants.find(
      (v) => v.name === variantName && v.value === variantValue
    );
    setSelectedVariant(variant);
    setError("");
  };

  return (
    <div className={clsx("card overflow-hidden group", className)}>
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Package className="h-12 w-12 text-gray-400" />
          </div>
        )}

        {/* Stock Badge */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="error" size="md">
              Out of Stock
            </Badge>
          </div>
        )}

        {isLowStock && !isOutOfStock && (
          <div className="absolute top-2 left-2">
            <Badge variant="warning" size="sm">
              Only {totalStock} left
            </Badge>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" size="sm">
            {product.category.name}
          </Badge>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="mb-2">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-sm text-gray-600 line-clamp-2 mt-1">
              {product.description}
            </p>
          )}
        </div>

        {/* Price */}
        <div className="mb-3">
          <span className="text-2xl font-bold text-gray-900">
            ${displayPrice.toFixed(2)}
          </span>
          {selectedVariant?.price &&
            selectedVariant.price !== product.basePrice && (
              <span className="ml-2 text-sm text-gray-500 line-through">
                ${product.basePrice.toFixed(2)}
              </span>
            )}
        </div>

        {/* Variant Selection */}
        {Object.keys(variantGroups).length > 0 && (
          <div className="mb-4 space-y-2">
            {Object.entries(variantGroups).map(([variantName, variants]) => (
              <div key={variantName}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {variantName}
                </label>
                <Select
                  value={
                    selectedVariant?.name === variantName
                      ? selectedVariant.value
                      : ""
                  }
                  onChange={(e) =>
                    handleVariantChange(variantName, e.target.value)
                  }
                  options={variants.map((variant) => ({
                    value: variant.value,
                    label: `${variant.value}${
                      variant.stock === 0
                        ? " (Out of Stock)"
                        : variant.stock <= 5
                        ? ` (${variant.stock} left)`
                        : ""
                    }`,
                    disabled: variant.stock === 0,
                  }))}
                  placeholder={`Select ${variantName}`}
                  className="text-sm"
                />
              </div>
            ))}
          </div>
        )}

        {/* Stock Info */}
        <div className="mb-4 text-sm text-gray-600">
          {selectedVariant ? (
            <span>
              {selectedVariant.stock > 0
                ? `${selectedVariant.stock} in stock`
                : "Out of stock"}
            </span>
          ) : (
            <span>
              {totalStock > 0 ? `${totalStock} total in stock` : "Out of stock"}
            </span>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-3 flex items-center gap-2 text-sm text-red-600">
            <AlertCircle className="h-4 w-4" />
            <span>{error}</span>
          </div>
        )}

        {/* Add to Cart Button */}
        <div className="space-y-2">
          <Button
            onClick={handleAddToCart}
            disabled={
              isOutOfStock || (product.variants.length > 0 && !selectedVariant)
            }
            loading={isLoading}
            className="w-full"
            size="md"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            {isOutOfStock
              ? "Out of Stock"
              : inCartQuantity > 0
              ? `Add More (${inCartQuantity} in cart)`
              : "Add to Cart"}
          </Button>

          {inCartQuantity > 0 && (
            <div className="text-center text-sm text-green-600 font-medium">
              ✓ {inCartQuantity} in cart
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
