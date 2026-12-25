import { useState } from "react";
import Pagination from "#/features/products/components/Pagination.jsx";
import ProductFilter from "#/features/products/components/ProductFilter.jsx";
import ProductGrid from "#/features/products/components/ProductGrid.jsx";
import ProductGridSkeleton from "#/features/products/components/ProductGridSkeleton.jsx";
import { useDebounce } from "#/features/products/hooks/useDebounce.js";
import { useProducts } from "#/features/products/hooks/useProducts.js";

function CatalogPages({ search }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const debouncedSearch = useDebounce(search, 350);
  const [page, setPage] = useState(1);

  // verify if has changed search term, if so reset page to 1
  const [prevSearch, setPrevSearch] = useState(debouncedSearch);
  if (prevSearch !== debouncedSearch) {
    setPrevSearch(debouncedSearch);
    setPage(1);
  }

  // reset page to 1 when category changes
  function handleSelectCategory(categoryId) {
    setSelectedCategory(categoryId);
    setPage(1);
  }

  // handle page change and scroll to top
  function handlePageChange(nextPage) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const { products, pagination, isLoading, error } = useProducts({
    page,
    limit: 15,
    categoryId: selectedCategory,
    name: debouncedSearch,
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <ProductFilter
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />
      {isLoading && <ProductGridSkeleton />}
      {error && <p className="text-red-600">{error}</p>}
      {!isLoading && !error && (
        <>
          <ProductGrid products={products} />
          <Pagination pagination={pagination} onPageChange={handlePageChange} />
        </>
      )}
    </section>
  );
}

export default CatalogPages;
