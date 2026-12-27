import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "#/App.jsx";
import { CartProvider } from "#/features/cart/context/CartProvider.jsx";
import * as apiCategory from "#/features/products/services/apiCategory.js";
import * as apiProduct from "#/features/products/services/apiProduct.js";

vi.mock("#/features/products/services/apiProduct.js");
vi.mock("#/features/products/services/apiCategory.js");

const mockCategories = [
  { id: 1, name: "Proteins", slug: "proteins" },
  { id: 2, name: "Creatine", slug: "creatine" },
];

const mockProductsResponse = {
  data: [
    {
      id: 1,
      name: "Optimum Nutrition Gold Standard 100% Whey (5 lb)",
      description: "Double Rich Chocolate whey protein blend.",
      price: "74.99",
      stock: 25,
      category_id: 1,
      category_name: "Proteins",
      category_slug: "proteins",
      image: "/images/products/protein-whey-gold.jpg",
    },
    {
      id: 2,
      name: "Micronized Creatine Monohydrate",
      description: "Pure creatine monohydrate powder.",
      price: "29.99",
      stock: 15,
      category_id: 2,
      category_name: "Creatine",
      category_slug: "creatine",
      image: "/images/products/creatine.jpg",
    },
  ],
  pagination: {
    page: 1,
    limit: 15,
    total: 2,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  },
};

function renderApp(initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <CartProvider>
        <App />
      </CartProvider>
    </MemoryRouter>,
  );
}

describe("App & Catalog integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    apiCategory.getCategories.mockResolvedValue(mockCategories);
    apiProduct.getProducts.mockResolvedValue(mockProductsResponse);
  });

  it("renders HeroBanner, categories, and products on home page", async () => {
    renderApp(["/"]);

    expect(
      screen.getByRole("heading", { name: /performance starts with nutrition/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /view featured product/i }),
    ).toHaveAttribute("href", "/products/1");

    expect(
      await screen.findByText(
        "Optimum Nutrition Gold Standard 100% Whey (5 lb)",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /filter by proteins/i }),
    ).toBeInTheDocument();
  });

  it("filters by category when a category button is clicked", async () => {
    const user = userEvent.setup();
    renderApp(["/"]);

    const creatineBtn = await screen.findByRole("button", {
      name: /filter by creatine/i,
    });
    await user.click(creatineBtn);

    await waitFor(() => {
      expect(apiProduct.getProducts).toHaveBeenCalledWith(
        expect.objectContaining({ categoryId: 2, page: 1 }),
        expect.any(AbortSignal),
      );
    });
  });

  it("navigates to catalog when searching from /cart and hides HeroBanner while searching", async () => {
    const user = userEvent.setup();
    renderApp(["/cart"]);

    expect(
      screen.getByRole("heading", { name: /your cart is empty/i }),
    ).toBeInTheDocument();

    const searchInput = screen.getByRole("searchbox", {
      name: /search product/i,
    });
    await user.type(searchInput, "whey");

    await waitFor(() => {
      expect(apiProduct.getProducts).toHaveBeenCalledWith(
        expect.objectContaining({ name: "whey" }),
        expect.any(AbortSignal),
      );
    });

    expect(
      screen.queryByRole("heading", {
        name: /performance starts with nutrition/i,
      }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /clear search/i }));

    expect(
      await screen.findByRole("heading", {
        name: /performance starts with nutrition/i,
      }),
    ).toBeInTheDocument();
  });

  it("shows error state and retries fetching products when retry button is clicked", async () => {
    const user = userEvent.setup();
    apiProduct.getProducts
      .mockRejectedValueOnce(new Error("Server unavailable"))
      .mockResolvedValueOnce(mockProductsResponse);

    renderApp(["/"]);

    expect(await screen.findByText(/server unavailable/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /try again/i }));

    expect(
      await screen.findByText(
        "Optimum Nutrition Gold Standard 100% Whey (5 lb)",
      ),
    ).toBeInTheDocument();
  });
});
