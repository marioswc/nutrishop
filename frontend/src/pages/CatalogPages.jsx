import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router";
import HeroBanner from "#/features/products/components/HeroBanner.jsx";
import Pagination from "#/features/products/components/Pagination.jsx";
import ProductError from "#/features/products/components/ProductError.jsx";
import ProductFilter from "#/features/products/components/ProductFilter.jsx";
import ProductGrid from "#/features/products/components/ProductGrid.jsx";
import ProductGridSkeleton from "#/features/products/components/ProductGridSkeleton.jsx";
import { useDebounce } from "#/features/products/hooks/useDebounce.js";
import { useProducts } from "#/features/products/hooks/useProducts.js";
import { useSlowLoading } from "../features/products/hooks/useSlowLoading";

function CatalogPages({ search }) {
  const debouncedSearch = useDebounce(search, 350);

  // Used for url query params
  const [searchParams, setSearchParams] = useSearchParams();
  // get page and category from url query params
  const categoryParam = searchParams.get("category_id");
  const selectedCategory = categoryParam ? Number(categoryParam) : null;
  const pageParam = Number(searchParams.get("page"));
  const page = pageParam > 0 ? pageParam : 1;
  const catalogRef = useRef(null);

  // verify if has changed search term, if so reset page to 1
  const prevSearchRef = useRef(debouncedSearch);
  useEffect(() => {
    if (prevSearchRef.current === debouncedSearch) return;
    prevSearchRef.current = debouncedSearch;

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        const trimmedSearch = debouncedSearch.trim();
        if (trimmedSearch) {
          next.set("name", trimmedSearch);
        } else {
          next.delete("name");
        }
        next.delete("page");
        return next;
      },
      { replace: true },
    );
  }, [debouncedSearch, setSearchParams]);

  // reset page to 1 when category changes
  function handleSelectCategory(categoryId) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (categoryId) {
        next.set("category_id", String(categoryId));
      } else {
        next.delete("category_id");
      }
      next.delete("page");
      return next;
    });
  }

  // handle page change and scroll to top
  function handlePageChange(nextPage) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (nextPage > 1) {
        next.set("page", String(nextPage));
      } else {
        next.delete("page");
      }
      return next;
    });
    scrollToCatalog();
  }

  function scrollToCatalog() {
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const isSearching = Boolean(debouncedSearch.trim());

  const { products, pagination, isLoading, error, retry } = useProducts({
    page,
    limit: 15,
    categoryId: selectedCategory,
    name: debouncedSearch,
  });
  const isSlowLodaing = useSlowLoading(isLoading);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 flex flex-col">
      {!isSearching && <HeroBanner />}
      {error ? (
        <ProductError
          onRetry={retry}
          title={"Error loading the products"}
          message={error}
        />
      ) : (
        <div
          id="catalog"
          ref={catalogRef}
          className={`${isSearching ? "mt-0" : "mt-10"} scroll-mt-24`}
        >
          <ProductFilter
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />
          {isSlowLodaing && (
            <p
              role="status"
              aria-live="polite"
              className="mb-4 rounded-xl bg-cards border border-border px-4 py-3 text-main text-center text-lg"
            >
              Waking up the server may take a few seconds
            </p>
          )}
          {isLoading && <ProductGridSkeleton />}
          {!isLoading && (
            <>
              <ProductGrid products={products} />
              <Pagination
                pagination={pagination}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      )}
    </section>
  );
}

export default CatalogPages;
