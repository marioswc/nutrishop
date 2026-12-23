import { apiFetch } from "./apiClient.js";

export function getCategories(signal) {
	return apiFetch("/api/categories", { signal });
}
