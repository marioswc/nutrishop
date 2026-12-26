import ProductCard from "./ProductCard.jsx";

function ProductGrid({ products = [] }) {
  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {products.length === 0 && (
          <p className="col-span-full text-center p-8 text-help">
            No products found
          </p>
        )}
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;
