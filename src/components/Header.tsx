import React, { useState } from "react";
import { ShoppingCart, Store } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Cart } from "./Cart";
import { Button } from "@/components/ui/Button";

export function Header() {
  const { cart } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Store className="h-8 w-8 text-primary-600" />
              <h1 className="text-xl font-bold text-gray-900">
                E-Commerce Store
              </h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <a
                href="#"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                Products
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                Categories
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                About
              </a>
            </nav>

            {/* Cart Button */}
            <Button
              variant="outline"
              size="md"
              onClick={() => setIsCartOpen(true)}
              className="relative"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Cart
              {cart.itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.itemCount > 99 ? "99+" : cart.itemCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Cart Sidebar */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
