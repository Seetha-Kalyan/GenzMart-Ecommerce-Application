import { createContext, useContext } from "react";

const CartContext = createContext(null);

function useCart() {
  return useContext(CartContext);
}

export { CartContext, useCart };
