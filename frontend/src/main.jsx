import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "#/global.css";
import { BrowserRouter } from "react-router";
import { CartProvider } from "#/features/cart/context/CartProvider.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
