import { useEffect, useState } from "react";
import { getCategories } from "../services/apiCategory.js";

export function useCategories() {
	const [categories, setCategories] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();
		async function loadCategories() {
			try {
				setIsLoading(true);
				setError(null);
				const res = await getCategories(controller.signal);
				setCategories(res);
			} catch (error) {
				if (error.name === "AbortError") return;
				setError(error.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		}
		loadCategories();
		return () => controller.abort();
	}, []);
	return { categories, isLoading, error };
}
