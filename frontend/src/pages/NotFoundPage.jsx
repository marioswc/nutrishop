import { FileQuestion } from "lucide-react";
import ProductError from "#/features/products/components/ProductError.jsx";

function NotFoundPage() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 flex flex-col">
      <ProductError
        showBack={true}
        icon={FileQuestion}
        title="404 — Page not found"
        message="The page you're looking for doesn't exist or has been moved."
      />
    </section>
  );
}

export default NotFoundPage;
