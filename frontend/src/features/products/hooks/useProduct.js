import { useEffect, useState } from "react";
import { getProductById } from "../services/apiProduct.js";

export function useProduct(id) {
	const [isLoading, setIsLoading] = useState(true);
	const [product, setProduct] = useState(null);
	const [error, setError] = useState(null);

	const [retryCount, setRetryCount] = useState(0);
	const retry = () => setRetryCount((prev) => prev + 1);

	useEffect(() => {
		if (!id) return;
		const controller = new AbortController();
		async function loadProduct() {
			try {
				setIsLoading(true);
				setError(null);
				const res = await getProductById(id, controller.signal);
				setProduct(res);
			} catch (error) {
				if (error.name === "AbortError") return;
				setError(error.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		}
		loadProduct();
		return () => controller.abort();
	}, [id, retryCount]);
	return { product, isLoading, error, retry };
}
