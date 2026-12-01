import { getEmDashEntry } from "emdash";
import { siteOrigin } from "./site";

export interface Pricing {
	setup: number;
	annual: number;
}

export const euro = new Intl.NumberFormat("en-IE", {
	style: "currency",
	currency: "EUR",
	maximumFractionDigits: 2,
	minimumFractionDigits: 0,
});

export function pricingFrom(data?: { setup_price?: number; annual_price?: number }): Pricing {
	return { setup: data?.setup_price ?? 2000, annual: data?.annual_price ?? 500 };
}

export async function getPricing() {
	const { entry, cacheHint, error } = await getEmDashEntry("pages", "pricing");
	if (error) throw error;
	return { pricing: pricingFrom(entry?.data as Parameters<typeof pricingFrom>[0]), cacheHint };
}

export function pricingService({ setup, annual }: Pricing) {
	return {
		"@type": "Service",
		"@id": `${siteOrigin}/#parish-website-service`,
		name: "Managed Catholic parish websites",
		serviceType: "Parish website design, hosting and support",
		provider: { "@id": `${siteOrigin}/#organization` },
		areaServed: { "@type": "Country", name: "Ireland" },
		offers: {
			"@type": "Offer",
			url: `${siteOrigin}/pricing/`,
			price: setup + annual,
			priceCurrency: "EUR",
			description: `${euro.format(setup)} one-off setup and ${euro.format(annual)} per year for hosting, maintenance and support.`,
		},
	};
}
