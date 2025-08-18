import React, { createContext, useState, useContext } from "react";

// 1️⃣ Create the context (shared storage for cart data)
const CartContext = createContext();

// 2️⃣ Provider component — wraps the app and gives access to cart
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // 3️⃣ Add item to cart
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // 4️⃣ Remove item from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // 5️⃣ Clear all cart items
  const clearCart = () => {
    setCartItems([]);
  };

  // 6️⃣ Provide values to all components
  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

// 7️⃣ Hook to use cart in any component
export const useCart = () => useContext(CartContext);
