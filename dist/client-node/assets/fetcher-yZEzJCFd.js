import { toast } from "vue-sonner";
import { tryCatch } from "@sidekick-coder/zenith-kit/shared/utils/tryCatch";
import { o as di_default } from "../entry-node.js";
// src/client/utils/fetcher.ts
async function handleError(response) {
	if (!(response.headers.get("Content-Type") || "").includes("application/json")) return toast.error($t("Internal Server Error"));
	if (response.headers.get("Content-Type")?.includes("json")) {
		const data = await response.json().catch(() => ({ message: $t("Internal Server Error") }));
		if (data.message) toast.error(data.message);
	}
}
async function defaultFetcher(url, options = {}) {
	const fetchOptions = { ...options };
	if (options.query) {
		const queryString = new URLSearchParams(options.query).toString();
		url += (url.includes("?") ? "&" : "?") + queryString;
	}
	if (options.data) {
		fetchOptions.body = JSON.stringify(options.data);
		fetchOptions.headers = {
			...fetchOptions.headers,
			"Content-Type": "application/json"
		};
	}
	const response = await fetch(url, fetchOptions);
	if (!response.ok) {
		await handleError(response);
		throw new Error(`HTTP error! status: ${response.status}`);
	}
	if (response.headers.get("Content-Type")?.includes("json")) return response.json();
	return response.text();
}
async function $fetch(url, options = {}) {
	let fetcher = defaultFetcher;
	if (di_default.has("fetcher")) fetcher = di_default.get("fetcher");
	return fetcher(url, options);
}
$fetch.try = async function(url, options = {}) {
	return tryCatch(() => $fetch(url, options));
};
export { $fetch as t };
