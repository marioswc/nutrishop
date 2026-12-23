import ProductGrid from "#/features/products/components/ProductGrid.jsx";
import { useProducts } from "#/features/products/hooks/useProducts.js";

function CatalogPages() {
  const { products, isLoading, error } = useProducts({
    page: 1,
    limit: 25,
  });
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {isLoading && <p>Loading products...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!isLoading && !error && <ProductGrid products={products} />}
    </section>
  );
}
export default CatalogPages;
