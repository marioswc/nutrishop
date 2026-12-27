import { useEffect, useState } from "react";
import { CartContext } from "./CartContext.jsx";

const STORAGE_KEY = "nutrishop_cart";
// helper function to create or retrieve the cart from localStorage returning always an array
function getInitialCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Error parsing cart from localStorage:", error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(getInitialCart);
  // Persist car items in localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Error saving cart to localStorage:", error);
    }
  }, [items]);

  function addItem(product, quantity = 1) {
    if (product.stock <= 0 || quantity <= 0) return;

    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                name: product.name,
                price: Number(product.price),
                image: product.image,
                stock: product.stock,
                quantity: Math.min(item.quantity + quantity, product.stock),
              }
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
          quantity: Math.min(quantity, product.stock),
        },
      ];
    });
  }

  function removeItem(productId) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  }

  function updateItemQuantity(productId, quantity) {
    setItems((prevItems) => {
      if (quantity <= 0) {
        return prevItems.filter((item) => item.id !== productId);
      }
      return prevItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.min(quantity, item.stock) }
          : item,
      );
    });
  }

  function clearCart() {
    setItems([]);
  }

  const totalItems =
    items?.reduce((total, item) => total + item.quantity, 0) ?? 0;
  const totalPrice =
    items?.reduce((total, item) => total + item.price * item.quantity, 0) ?? 0;

  return (
    <CartContext
      value={{
        items: items,
        addItem,
        removeItem,
        updateItemQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext>
  );
}
