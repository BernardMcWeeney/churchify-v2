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

Pages, Features, and Our Work share four fields: heading, summary, cover image, and content. A parish project can also include its county, live website, and a screenshot. A feature can link to a parish example. Use the SEO panel for search and sharing metadata.

Sign into EmDash, open a public page, and turn on **Edit mode** to edit the heading, summary, image, or body. Publish an Our Work or Features entry to add it to the relevant index. The six main navigation links and page layouts are defined in the Astro templates. The testimonials and pricing defaults live in `src/utils/churchify-content.ts` and `src/components/churchify/PricingPlan.astro`.

### Existing CMS databases

The simplified seed applies during setup. For an established database, use EmDash’s [schema evolution workflow](https://docs.emdashcms.com/deployment/schema-evolution/). Back up the database, then rehearse on a copy. Compare the three collections with the field lists in `seed/seed.json`. Review the legacy page sections, pricing and contact settings, and parish quotes before dropping any fields. Bring across any custom content you want to keep. Add the Slane & Monknewtown project and Pastoral areas feature from the seed if they are missing.

## Cloudflare deployment

Run `npm run deploy` from a Wrangler session authenticated to the Greenberry Cloudflare account. The `churchify-v2` Worker keeps its content in the `DB` D1 binding and media in the `MEDIA` R2 binding. Keep their configured resource names stable across deployments. Astro’s Cloudflare adapter provides the `SESSION` KV binding, and EmDash’s scheduled handler runs on the configured Cron Trigger.

On a new database, open `/_emdash/admin` on the deployed hostname and complete EmDash’s setup wizard. Leave **Include sample content** selected to load the Churchify pages, features, and parish case studies from `seed/seed.json`. Keep the site in staging until cutover. Use the intended live hostname when registering the production administrator’s passkey because passkeys are tied to the hostname.

The production Worker routes for `churchify.ie` and `www.churchify.ie` are declared in `wrangler.jsonc`. The `www` hostname redirects to `churchify.ie`. The prior `churchify` Worker is the rollback origin behind both routes.

The published domain and canonical URLs are `https://churchify.ie`. The sitemap is `/sitemap.xml`; the previous `/sitemap-index.xml` and `/sitemap-0.xml` redirect there. The contact form submits directly to the Worker. It also shows an email link.

## Search and AI discovery

EmDash supplies `/robots.txt`, the sitemap index at `/sitemap.xml` and child sitemaps for published Pages, Our Work and Features. The Astro layout renders the title, canonical URL, description and sharing metadata. Churchify adds structured data for the organisation, service and price, work index and case studies. Testimonial stars are decorative and carry no numeric review claim.

After cutover, submit `https://churchify.ie/sitemap.xml` in Google Search Console and Bing Webmaster Tools. Verify that the public domain serves the expected robots file and allows search crawlers, including OAI-SearchBot. Crawler access and sitemap submission help with discovery. Search engines and AI products decide what to index and cite.

EmDash's authenticated MCP endpoint at `/_emdash/api/mcp` and REST API are for intentional integrations such as assisting an editor. The public pages and sitemap serve search discovery. See [EmDash SEO](https://docs.emdashcms.com/guides/seo/), [EmDash AI Tools](https://docs.emdashcms.com/guides/ai-tools/) and [OpenAI's crawler documentation](https://developers.openai.com/api/docs/bots).

## Transactional email

EmDash sends magic links, invitations, recovery emails, and editorial notifications through the official Cloudflare Email Sending provider. `EMAIL` is the Worker binding. The sender is `cms@notify.churchify.ie`, with replies going to `info@churchify.ie`. Manage the provider and verify delivery under **Settings → Email** in EmDash. Cloudflare manages sender verification and DNS for `notify.churchify.ie`.

The public contact form shares the `EMAIL` binding. It sends enquiries to `info@churchify.ie` and uses the visitor’s address as Reply-To. `CONTACT_RATE_LIMIT` limits valid submissions by visitor IP. Local development captures outgoing mail in the Cloudflare simulator. See [Cloudflare’s local email testing guide](https://developers.cloudflare.com/email-service/observability/local-development/sending/).

## EmDash updates

Keep `emdash` and `@emdash-cms/cloudflare` on the same version. Review the [EmDash upgrade guide](https://docs.emdashcms.com/deployment/updating/) and back up D1 and R2 before updating. Run `npm run typecheck` and `npm run build`, then deploy using the existing bindings. EmDash manages its own core database migrations.

Edit live content in EmDash. The bundled seed is for new installations. For changes to a deployed content model, use the EmDash admin or schema API and reflect the same change in the seed for future installations. Let EmDash regenerate `emdash-env.d.ts` from the schema. Keep custom presentation in the Astro pages, layouts, and components.
