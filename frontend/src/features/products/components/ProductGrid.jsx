import ProductCard from "./ProductCard.jsx";
import ProductFilter from "./ProductFilter.jsx";

function ProductGrid({ products = [] }) {
  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <ProductFilter />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;
