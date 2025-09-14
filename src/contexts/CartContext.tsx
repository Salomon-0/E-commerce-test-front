import React, { createContext, useContext, useReducer, useEffect } from "react";
import { CartState, CartItem, Product, ProductVariant } from "@/types";

interface CartContextType {
  cart: CartState;
  addToCart: (
    product: Product,
    variant?: ProductVariant,
    quantity?: number
  ) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateQuantity: (
    productId: string,
    quantity: number,
    variantId?: string
  ) => void;
  clearCart: () => void;
  isInCart: (productId: string, variantId?: string) => boolean;
  getCartItemQuantity: (productId: string, variantId?: string) => number;
}

type CartAction =
  | {
      type: "ADD_TO_CART";
      payload: { product: Product; variant?: ProductVariant; quantity: number };
    }
  | {
      type: "REMOVE_FROM_CART";
      payload: { productId: string; variantId?: string };
    }
  | {
      type: "UPDATE_QUANTITY";
      payload: { productId: string; quantity: number; variantId?: string };
    }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartState };

const CartContext = createContext<CartContextType | undefined>(undefined);

const initialCartState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
};

function calculateCartTotals(items: CartItem[]): {
  total: number;
  itemCount: number;
} {
  const total = items.reduce((sum, item) => {
    const price = item.variant?.price ?? item.product.basePrice;
    return sum + price * item.quantity;
  }, 0);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return { total, itemCount };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const { product, variant, quantity } = action.payload;
      const existingItemIndex = state.items.findIndex(
        (item) =>
          item.productId === product.id && item.variantId === variant?.id
      );

      let newItems: CartItem[];

      if (existingItemIndex >= 0) {
        // Update existing item quantity
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item
        const newItem: CartItem = {
          productId: product.id,
          product,
          variantId: variant?.id,
          variant,
          quantity,
        };
        newItems = [...state.items, newItem];
      }

      const { total, itemCount } = calculateCartTotals(newItems);
      return { items: newItems, total, itemCount };
    }

    case "REMOVE_FROM_CART": {
      const { productId, variantId } = action.payload;
      const newItems = state.items.filter(
        (item) =>
          !(item.productId === productId && item.variantId === variantId)
      );

      const { total, itemCount } = calculateCartTotals(newItems);
      return { items: newItems, total, itemCount };
    }

    case "UPDATE_QUANTITY": {
      const { productId, quantity, variantId } = action.payload;

      if (quantity <= 0) {
        return cartReducer(state, {
          type: "REMOVE_FROM_CART",
          payload: { productId, variantId },
        });
      }

      const newItems = state.items.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      );

      const { total, itemCount } = calculateCartTotals(newItems);
      return { items: newItems, total, itemCount };
    }

    case "CLEAR_CART":
      return initialCartState;

    case "LOAD_CART":
      return action.payload;

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCartState);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("ecommerce-cart");
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: "LOAD_CART", payload: parsedCart });
      }
    } catch (error) {
      console.error("Error loading cart from localStorage:", error);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("ecommerce-cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  }, [cart]);

  const addToCart = (
    product: Product,
    variant?: ProductVariant,
    quantity = 1
  ) => {
    // Check stock availability
    const availableStock = variant
      ? variant.stock
      : product.variants.length > 0
      ? product.variants.reduce((sum, v) => sum + v.stock, 0)
      : Infinity;

    const currentQuantity = getCartItemQuantity(product.id, variant?.id);

    if (currentQuantity + quantity > availableStock) {
      throw new Error("Not enough stock available");
    }

    dispatch({
      type: "ADD_TO_CART",
      payload: { product, variant, quantity },
    });
  };

  const removeFromCart = (productId: string, variantId?: string) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: { productId, variantId },
    });
  };

  const updateQuantity = (
    productId: string,
    quantity: number,
    variantId?: string
  ) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { productId, quantity, variantId },
    });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const isInCart = (productId: string, variantId?: string): boolean => {
    return cart.items.some(
      (item) => item.productId === productId && item.variantId === variantId
    );
  };

  const getCartItemQuantity = (
    productId: string,
    variantId?: string
  ): number => {
    const item = cart.items.find(
      (item) => item.productId === productId && item.variantId === variantId
    );
    return item?.quantity || 0;
  };

  const value: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getCartItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
