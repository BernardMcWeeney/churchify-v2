import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { cloudflareEmail } from "@emdash-cms/cloudflare/plugins";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	site: "https://churchify.ie",
	trailingSlash: "ignore",
	vite: { plugins: [tailwindcss()] },
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
			plugins: [
				cloudflareEmail({
					from: { email: "cms@notify.churchify.ie", name: "Churchify" },
					replyTo: "info@churchify.ie",
				}),
			],
		}),
	],
	devToolbar: { enabled: false },
});
