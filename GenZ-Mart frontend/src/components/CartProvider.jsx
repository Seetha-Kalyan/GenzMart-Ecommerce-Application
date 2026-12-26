import { useState } from "react";
import { CartContext } from "./CartContext";

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) return currentItems;

      return [...currentItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (product) => {
    setCartItems((currentItems) => {
      return currentItems.filter((item) => item.id !== product.id);
    });
  };
   const clearCart = () => {
    setCartItems([]);
  };

  const onQuantityIncrease = (productId) => {
    setCartItems((currentItems) => {
      return currentItems.map((item) => {
        if (item.id === productId) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }

        return item;
      });
    });
  };

  const onQuantityDecrease = (productId) => {
    setCartItems((currentItems) => {
      return currentItems.map((item) => {
        if (item.id === productId) {
          return {
            ...item,
            quantity: Math.max(1, item.quantity - 1),
          };
        }

        return item;
      });
    });
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        onQuantityIncrease,
        onQuantityDecrease,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
