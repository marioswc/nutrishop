import { useCategories } from "../hooks/useCategories.js";
import ProductFilterSkeleton from "./ProductFilterSkeleton.jsx";

function ProductFilter({ selectedCategory, onSelectCategory }) {
  const { categories, isLoading, error } = useCategories();
  const activeCategory = categories.find(
    (category) => category.id === selectedCategory,
  );
  return (
    <div>
      {isLoading && <ProductFilterSkeleton />}
      {error && <p className="text-red-800">{error}</p>}
      {!isLoading && !error && (
        <div className="my-2 grid auto-rows-fr grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                type="button"
                key={category.id}
                onClick={() => onSelectCategory(isActive ? null : category.id)}
                className={`px-2 py-1 rounded-lg font-display font-semibold active:scale-85 transition-all duration-300 ease-linear ${
                  isActive
                    ? "bg-secondary text-main"
                    : "bg-primary text-light hover:bg-primary-hover"
                }`}
                aria-label={`Filter by ${category.name}`}
                aria-pressed={isActive}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      )}
      <div className="my-1.5 p-1.5">
        <h2 className="text-2xl capitalize">
          {activeCategory ? activeCategory.name : "All products"}
        </h2>
      </div>
    </div>
  );
}

export default ProductFilter;
