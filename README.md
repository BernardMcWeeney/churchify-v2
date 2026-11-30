# Churchify

Churchify’s marketing site runs on Astro and EmDash CMS. It retains the public URLs from churchify.ie and uses Cloudflare Workers, D1 and R2.

## Local development

Use Node.js 22.23.4 or newer with npm 9.6.5 or newer.

```sh
npm ci
npm run dev
```

Open the URL Astro prints. The public site is at `/` and EmDash is at `/_emdash/admin`. The bundled seed contains the Churchify pages, features, parish case studies and site settings. In development, the EmDash console also prints a local sign-in shortcut.

## Editing

Sign into EmDash and open a public page. Toggle **Edit mode** in the EmDash toolbar. Select a heading, image or other highlighted area to edit it. Select a homepage section to open the **Page sections** field, where you can add or reorder blocks. The first pricing section appears beside the introduction. Update prices under **Pages → Pricing**. Use each entry’s **SEO** panel for titles, descriptions, sharing images, canonical overrides or exclusion from search.

## Cloudflare deployment

Run `npm run deploy` from a Wrangler session authenticated to the Greenberry Cloudflare account. The `churchify-v2` Worker keeps its content in the `DB` D1 binding and media in the `MEDIA` R2 binding. Keep their configured resource names stable across deployments. Astro’s Cloudflare adapter provides the `SESSION` KV binding, and EmDash’s scheduled handler runs on the configured Cron Trigger.

On a new database, open `/_emdash/admin` on the deployed hostname and complete EmDash’s setup wizard. Leave **Include sample content** selected to load the Churchify pages, features, and parish case studies from `seed/seed.json`. Keep the site in staging until cutover. Use the intended live hostname when registering the production administrator’s passkey because passkeys are tied to the hostname.

The published domain and canonical URLs are `https://churchify.ie`. The sitemap is `/sitemap.xml`; the previous `/sitemap-index.xml` and `/sitemap-0.xml` redirect there. The contact page uses a direct email link.

## Transactional email

EmDash sends magic links, invitations, recovery emails, and editorial notifications through the official Cloudflare Email Sending provider. `EMAIL` is the Worker binding. The sender is `cms@notify.churchify.ie`, with replies going to `info@churchify.ie`. Manage the provider and verify delivery under **Settings → Email** in EmDash. Cloudflare manages sender verification and DNS for `notify.churchify.ie`.

## EmDash updates

Keep `emdash` and `@emdash-cms/cloudflare` on the same version. Review the [EmDash upgrade guide](https://docs.emdashcms.com/deployment/updating/) and back up D1 and R2 before updating. Run `npm run typecheck` and `npm run build`, then deploy using the existing bindings. EmDash manages its own core database migrations.

Edit live content in EmDash. The bundled seed is for new installations. For changes to a deployed content model, use the EmDash admin or schema API and reflect the same change in the seed for future installations. Let EmDash regenerate `emdash-env.d.ts` from the schema. Keep custom presentation in the Astro pages, layouts, and components.
