import { useState } from "react";
import ProductGrid from "#/features/products/components/ProductGrid.jsx";
import { useProducts } from "#/features/products/hooks/useProducts.js";
import ProductFilter from "../features/products/components/ProductFilter";

function CatalogPages() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { products, isLoading, error } = useProducts({
    page: 1,
    limit: 25,
    categoryId: selectedCategory,
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <ProductFilter
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      {isLoading && <p>Loading products...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!isLoading && !error && <ProductGrid products={products} />}
    </section>
  );
}
export default CatalogPages;
