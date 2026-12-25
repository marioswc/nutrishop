import { useState } from "react";
import { CartContext } from "./CartContext.jsx";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  function addItem(product) {
    if (product.stock <= 0) return;

    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
            : item,
        );
      }

      return [
        ...prevItems,
        {
          id: product.id,
          name: product.name,
          price: Number(product.price),
          image: product.image,
          stock: product.stock,
          quantity: 1,
        },
      ];
    });
  }

  const totalItems =
    items?.reduce((total, item) => total + item.quantity, 0) ?? 0;
  const totalPrice =
    items?.reduce((total, item) => total + item.price * item.quantity, 0) ?? 0;

  return (
    <CartContext value={{ items: items, addItem, totalItems, totalPrice }}>
      {children}
    </CartContext>
  );
}
