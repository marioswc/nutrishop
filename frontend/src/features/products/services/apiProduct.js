import { apiFetch } from "./apiClient.js";

export function getProducts(
	{ page = 1, limit = 10, categoryId, name } = {},
	signal,
) {
	const params = new URLSearchParams({
		page: String(page),
		limit: String(limit),
	});

	if (categoryId) params.set("category_id", String(categoryId));
	if (name?.trim()) params.set("name", name.trim());

	return apiFetch(`/api/products?${params.toString()}`, { signal });
}

export function getProductById(id, signal) {
	return apiFetch(`/api/products/${id}`, { signal });
}
