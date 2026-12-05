import { lazy } from "react";

// Create once at module scope so React preserves lazy component identities.
export function lazyMarkdown(loaders: Record<string, () => Promise<string>>) {
	return Object.fromEntries(
		Object.entries(loaders).map(([path, load]) => [
			path
				.split("/")
				.pop()
				?.replace(/\.(md|ts)$/, ""),
			lazy(async () => {
				const [content, { Markdown }] = await Promise.all([load(), import("./markdown")]);
				return { default: () => <Markdown content={content} /> };
			}),
		]),
	);
}
