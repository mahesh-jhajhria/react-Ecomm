// import { createContext, useContext, useState } from "react";

// export const CartContext = createContext(null)

// export const CartProvider =({children})=>{
//     const [CartItem, setCartItem]= useState([])
 
//     const addToCart = (product)=>{
//         setCartItem ([...CartItem,product])
//     }
//     return <CartContext.Provider value={{CartItem,setCartItem ,addToCart}}>
//         {children}
//         </CartContext.Provider>
// }
// export const useCart = ()=> useContext (CartContext)

import React, { createContext, useContext, useState } from "react";

// Cart Context बनाना
const CartContext = createContext();

// Provider Component
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // ✅ Add to Cart Function
  const addToCart = (product) => {
    setCart((prevCart) => {
      // अगर product पहले से cart में है तो quantity बढ़ाओ
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // नहीं है तो नया add करो
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // ✅ Remove Item
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // ✅ Increase Quantity
  const increaseQty = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // ✅ Decrease Quantity
  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // ✅ Clear Cart
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, increaseQty, decreaseQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom Hook for easy access
export const useCart = () => useContext(CartContext);
