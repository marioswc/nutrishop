import { useEffect, useState } from "react";
import { getProducts } from "../services/apiProduct.js";

export function useProducts({ page = 1, limit = 10, categoryId, name }) {
	const [isLoading, setIsLoading] = useState(true);
	const [products, setProducts] = useState([]);
	const [pagination, setPagination] = useState(null);
	const [error, setError] = useState(null);

	const [retryCount, setRetryCount] = useState(0);
	const retry = () => setRetryCount((prev) => prev + 1);

	useEffect(() => {
		const controller = new AbortController();
		async function loadProducts() {
			try {
				setIsLoading(true);
				setError(null);
				const res = await getProducts(
					{ page, limit, categoryId, name },
					controller.signal,
				);
				setProducts(res.data);
				setPagination(res.pagination);
			} catch (error) {
				if (error.name === "AbortError") return;
				setError(error.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		}
		loadProducts();
		return () => controller.abort();
	}, [page, limit, categoryId, name, retryCount]);
	return { products, pagination, isLoading, error, retry };
}
