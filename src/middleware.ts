import { defineMiddleware } from "astro:middleware";

const publicPage = /^\/(?!_emdash(?:\/|$))[^/.]+(?:\/[^/.]+)?$/;
const collectionSitemap = /^\/sitemap-(pages|parishes|features)(?:-\d+)?\.xml$/;

export const onRequest = defineMiddleware(async ({ url, site, request, redirect }, next) => {
	if (url.hostname === "www.churchify.ie") {
		const canonical = new URL(url);
		canonical.hostname = "churchify.ie";
		canonical.protocol = "https:";
		return redirect(canonical.href, 308);
	}

	let response = await next();
	if (url.hostname.endsWith(".workers.dev")) {
		const headers = new Headers(response.headers);
		headers.set("X-Robots-Tag", "noindex, nofollow");
		response = new Response(response.body, {
			status: response.status,
			statusText: response.statusText,
			headers,
		});
	}
	if (!response.ok) return response;
	if (publicPage.test(url.pathname) && ["GET", "HEAD"].includes(request.method)) {
		return redirect(`${url.pathname}/${url.search}`, 301);
	}
	if (request.method !== "GET") return response;

	const origin = site?.origin ?? url.origin;
	const collection = url.pathname.match(collectionSitemap)?.[1];
	let body: string;
	if (collection || url.pathname === "/sitemap.xml") {
		// Keep EmDash's published/noindex filtering and pagination, then match
		// the public URLs, including the home entry's root route.
		body = (await response.text()).replace(
			/<loc>https?:\/\/[^/<]+(\/[^<]*)<\/loc>/g,
			(_match, path: string) => {
				const normalized = path.replace(/\/+$/, "");
				const pathname =
					collection === "pages" && normalized === "/home" ? "/" : collection ? `${normalized}/` : path;
				return `<loc>${origin}${pathname}</loc>`;
			},
		);
	} else if (url.pathname === "/robots.txt") {
		body = (await response.text()).replace(
			/^Sitemap: https?:\/\/[^\s]+\/sitemap\.xml$/m,
			`Sitemap: ${origin}/sitemap.xml`,
		);
	} else {
		return response;
	}

	const headers = new Headers(response.headers);
	headers.delete("Content-Length");
	return new Response(body, { status: response.status, headers });
});
