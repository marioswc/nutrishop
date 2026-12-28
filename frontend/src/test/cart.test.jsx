import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { CartProvider } from "#/features/cart/context/CartProvider.jsx";
import { useCart } from "#/features/cart/hooks/useCart.js";
import CartPages from "#/pages/CartPages.jsx";

const sampleWhey = {
  id: 1,
  name: "Gold Standard 100% Whey (5 lb)",
  price: "74.99",
  stock: 3,
  image: "/images/products/protein-whey-gold.jpg",
};

const sampleCreatine = {
  id: 2,
  name: "Micronized Creatine Monohydrate",
  price: "29.50",
  stock: 5,
  image: "/images/products/creatine.jpg",
};

function wrapper({ children }) {
  return <CartProvider>{children}</CartProvider>;
}

describe("CartProvider & useCart", () => {
  it("starts with an empty cart and persists added items to localStorage", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    expect(result.current.items).toEqual([]);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.totalPrice).toBe(0);

    act(() => {
      result.current.addItem(sampleWhey, 2);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(2);
    expect(result.current.totalItems).toBe(2);
    expect(result.current.totalPrice).toBeCloseTo(149.98);

    const stored = JSON.parse(localStorage.getItem("nutrishop_cart"));
    expect(stored).toHaveLength(1);
    expect(stored[0].quantity).toBe(2);
  });

  it("caps quantity at available stock and ignores out-of-stock products", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem({ ...sampleWhey, stock: 0 });
    });
    expect(result.current.items).toEqual([]);

    act(() => {
      result.current.addItem(sampleWhey, 10);
    });
    expect(result.current.items[0].quantity).toBe(3);

    act(() => {
      result.current.addItem({ ...sampleWhey, price: "79.99", stock: 4 }, 1);
    });
    expect(result.current.items[0].quantity).toBe(4);
    expect(result.current.items[0].price).toBe(79.99);
  });

  it("updates quantities, removes items when quantity <= 0, and clears cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem(sampleWhey, 1);
      result.current.addItem(sampleCreatine, 2);
    });
    expect(result.current.totalItems).toBe(3);

    act(() => {
      result.current.updateItemQuantity(sampleWhey.id, 0);
    });
    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].id).toBe(sampleCreatine.id);

    act(() => {
      result.current.clearCart();
    });
    expect(result.current.items).toEqual([]);
    expect(result.current.totalItems).toBe(0);
  });

  it("recovers safely when localStorage contains invalid JSON", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    localStorage.setItem("nutrishop_cart", "{invalid-json");

    const { result } = renderHook(() => useCart(), { wrapper });
    expect(result.current.items).toEqual([]);

    consoleSpy.mockRestore();
  });
});

describe("CartPages", () => {
  it("renders empty cart state when there are no items", () => {
    render(
      <MemoryRouter>
        <CartProvider>
          <CartPages />
        </CartProvider>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /your cart is empty/i }),
    ).toBeInTheDocument();
  });

  it("renders items with product links and supports quantity updates and clear cart", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      "nutrishop_cart",
      JSON.stringify([
        {
          id: 1,
          name: "Gold Standard 100% Whey (5 lb)",
          price: 74.99,
          image: "/images/products/protein-whey-gold.jpg",
          stock: 3,
          quantity: 1,
        },
      ]),
    );

    render(
      <MemoryRouter>
        <CartProvider>
          <CartPages />
        </CartProvider>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /shopping cart \(1 item\)/i }),
    ).toBeInTheDocument();

    const productLinks = screen.getAllByRole("link", {
      name: /gold standard 100% whey/i,
    });
    expect(productLinks[0]).toHaveAttribute("href", "/products/1");

    await user.click(
      screen.getByRole("button", { name: /increase quantity/i }),
    );
    expect(
      screen.getByRole("heading", { name: /shopping cart \(2 items\)/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /clear cart/i }));
    expect(
      screen.getByRole("heading", { name: /your cart is empty/i }),
    ).toBeInTheDocument();
  });
});
