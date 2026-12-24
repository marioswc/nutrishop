import { useState } from "react";
import ProductFilter from "#/features/products/components/ProductFilter.jsx";
import ProductGrid from "#/features/products/components/ProductGrid.jsx";
import ProductGridSkeleton from "#/features/products/components/ProductGridSkeleton.jsx";
import { useDebounce } from "#/features/products/hooks/useDebounce";
import { useProducts } from "#/features/products/hooks/useProducts.js";

function CatalogPages({ search }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const debouncedSearch = useDebounce(search, 350);
  const { products, isLoading, error } = useProducts({
    page: 1,
    limit: 25,
    categoryId: selectedCategory,
    name: debouncedSearch,
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <ProductFilter
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      {isLoading && <ProductGridSkeleton />}
      {error && <p className="text-red-600">{error}</p>}
      {!isLoading && !error && <ProductGrid products={products} />}
    </section>
  );
}
export default CatalogPages;
