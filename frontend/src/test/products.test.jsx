import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { CartProvider } from "#/features/cart/context/CartProvider.jsx";
import ProductCard from "#/features/products/components/ProductCard.jsx";
import ProductDetail from "#/features/products/components/ProductDetail.jsx";

const mockProduct = {
  id: 1,
  name: "Optimum Nutrition Gold Standard 100% Whey (5 lb)",
  description: "Double Rich Chocolate whey protein blend with 24g of protein.",
  price: "74.99",
  stock: 3,
  category_id: 1,
  category_name: "Proteins",
  category_slug: "proteins",
  image: "/images/products/protein-whey-gold.jpg",
};

function renderWithProviders(ui) {
  return render(
    <MemoryRouter>
      <CartProvider>{ui}</CartProvider>
    </MemoryRouter>,
  );
}

describe("ProductCard", () => {
  it("renders product info including category_name and adds item to cart with feedback", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProductCard product={mockProduct} />);

    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText("Proteins")).toBeInTheDocument();
    expect(screen.getByText("$74.99")).toBeInTheDocument();

    const addButton = screen.getByRole("button", {
      name: `Add ${mockProduct.name} to cart`,
    });
    await user.click(addButton);

    expect(
      screen.getByRole("button", { name: `${mockProduct.name} added to cart` }),
    ).toBeInTheDocument();
  });

  it("shows Out of stock badge and disables button when stock is 0", () => {
    renderWithProviders(
      <ProductCard product={{ ...mockProduct, stock: 0 }} />,
    );

    expect(screen.getByText(/out of stock/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: `${mockProduct.name} is out of stock` }),
    ).toBeDisabled();
  });
});

describe("ProductDetail", () => {
  it("renders category_name from backend JOIN and adds selected quantity to cart", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ProductDetail product={mockProduct} />);

    expect(screen.getByText("Proteins")).toBeInTheDocument();
    expect(screen.getByText("$74.99")).toBeInTheDocument();
    expect(screen.getByText(/in stock:/i)).toHaveTextContent(
      /in stock:\s*3\s*units available/i,
    );

    const increaseBtn = screen.getByRole("button", {
      name: /increase quantity/i,
    });
    await user.click(increaseBtn);
    await user.click(increaseBtn);
    expect(increaseBtn).toBeDisabled();

    await user.click(
      screen.getByRole("button", { name: new RegExp(`Add 3 ${mockProduct.name.replace(/[()]/g, "\\$&")} to cart`, "i") }),
    );

    expect(screen.getByText(/\(3 in your cart\)/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /maximum stock/i }),
    ).toBeDisabled();
    expect(screen.getByText(/max stock in cart/i)).toBeInTheDocument();
  });

  it("shows Out of stock state when product stock is 0", () => {
    renderWithProviders(
      <ProductDetail product={{ ...mockProduct, stock: 0 }} />,
    );

    expect(screen.getByText(/currently out of stock/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: `${mockProduct.name} is out of stock` }),
    ).toBeDisabled();
    expect(
      screen.queryByRole("group", { name: /quantity selector/i }),
    ).not.toBeInTheDocument();
  });
});
