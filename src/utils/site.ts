import { getEmDashCollection, getSeoMeta } from "emdash";
import type { ContentEntry, MediaValue } from "emdash";

export const siteOrigin = "https://churchify.ie";
export const defaultEmail = "info@churchify.ie";
export const defaultImage = "/parishes/st-marys-altar.jpg";

export const primaryNavigation = [
	{ label: "Home", url: "/" },
	{ label: "About", url: "/about/" },
	{ label: "Our Work", url: "/parishes/" },
	{ label: "Pricing", url: "/pricing/" },
	{ label: "Features", url: "/features/" },
	{ label: "Contact", url: "/contact/" },
];

export function getContact(data?: {
	email?: string;
	location?: string;
	office_hours?: string;
} | null) {
	return {
		email: data?.email?.trim() || defaultEmail,
		location: data?.location && data.location !== "County Meath, Ireland"
			? data.location
			: "County Meath, serving parishes across Ireland",
		hours: data?.office_hours || "Monday to Friday, 9am–5pm",
	};
}

export function entryPath(collection: "pages" | "features" | "parishes", slug: string) {
	if (collection === "pages" && slug === "home") return "/";
	const prefix = collection === "pages" ? "" : `${collection}/`;
	return `/${prefix}${encodeURIComponent(slug)}/`;
}

export function safeHref(url?: string | null) {
	if (!url) return undefined;
	if (url.startsWith("/") && !url.startsWith("//") && !url.includes("\\")) return url;
	if (URL.canParse(url) && ["https:", "http:"].includes(new URL(url).protocol)) return url;
	return undefined;
}

export function imageUrl(image?: MediaValue | null) {
	return (
		image?.src || (image?.id ? `/_emdash/api/media/file/${encodeURIComponent(image.id)}` : undefined)
	);
}

export function contentSeo<T extends { title?: string | null; image?: MediaValue | null }>(
	entry: ContentEntry<T>,
	collection: "pages" | "features" | "parishes",
	defaultTitle?: string,
	shareImage?: MediaValue | null,
) {
	const image = imageUrl(shareImage ?? entry.data.image);
	return getSeoMeta(entry, {
		siteUrl: siteOrigin,
		path: entryPath(collection, entry.id),
		defaultTitle,
		defaultOgImage: image ? new URL(image, siteOrigin).href : undefined,
	});
}

export async function listEntries<T extends "features" | "parishes">(collection: T, limit = 100) {
	const result = await getEmDashCollection(collection, {
		limit: Math.min(Math.max(Math.trunc(limit), 1), 100),
		orderBy: { published_at: "desc" },
	});
	if (result.error) throw result.error;
	return result;
}

export function structuredData(value: unknown) {
	return JSON.stringify(value).replaceAll("<", "\\u003c");
}
