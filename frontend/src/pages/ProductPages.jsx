import { CircleExclamationPoint, PackageX } from "lucide-react";
import { useParams } from "react-router";
import ProductDetail from "#/features/products/components/ProductDetail.jsx";
import ProductDetailSkeleton from "#/features/products/components/ProductDetailSkeleton.jsx";
import ProductError from "#/features/products/components/ProductError.jsx";
import { useProduct } from "#/features/products/hooks/useProduct.js";
import { useSlowLoading } from "#/features/products/hooks/useSlowLoading";

function ProductPages() {
  const { id } = useParams();
  const { product, isLoading, error, retry } = useProduct(id);
  const isSlowLoading = useSlowLoading(isLoading);

  if (isLoading) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1 flex flex-col">
        {isSlowLoading && (
          <p
            role="status"
            aria-live="polite"
            className="mb-4 rounded-xl bg-cards border border-border px-4 py-3 text-main text-center text-lg"
          >
            Waking up the server may take a few seconds
          </p>
        )}
        <ProductDetailSkeleton />
      </section>
    );
  }

  if (error) {
    return (
      <ProductError
        showBack={true}
        onRetry={retry}
        icon={CircleExclamationPoint}
        title="We couldn't load this product"
        message={error}
      />
    );
  }
  if (!product) {
    return (
      <ProductError
        showBack={true}
        onRetry={retry}
        icon={PackageX}
        title="Product not found"
        message="The product you're looking for doesn't exist."
      />
    );
  }

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1 flex flex-col">
      <ProductDetail product={product} />
    </section>
  );
}

export default ProductPages;
