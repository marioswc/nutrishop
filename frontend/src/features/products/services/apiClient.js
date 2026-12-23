const API_BASE_URL = (
	import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

export async function apiFetch(endpoint, options = {}) {
	const response = await fetch(`${API_BASE_URL}${endpoint}`, {
		...options,
		headers: {
			"Content-Type": "application/json",
			...options.headers,
		},
	});

	const data = await response.json().catch(() => null);

	if (!response.ok) {
		const error = new Error(data?.error || `Error ${response.status}`);
		error.status = response.status;
		throw error;
	}

	return data;
}
