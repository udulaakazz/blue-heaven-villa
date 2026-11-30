# Blue Heaven Villa

An Astro site for Blue Heaven Villa in Ahangama, Sri Lanka. It includes villa details, a photo gallery, a travel guide, and WhatsApp stay enquiries.

## Development

```sh
bun install
bun run astro dev --background
bun run astro dev status
bun run build
```

Manage the background server with `bun run astro dev logs` and `bun run astro dev stop`. The static build is written to `dist/`.

## Production SEO

Set `SITE_URL` in the hosting provider’s build environment to the public HTTPS origin, including the preferred `www` or apex hostname. For a local production build in PowerShell, replace the example origin below with the deployment domain.

```powershell
$env:SITE_URL = 'https://example.com'
bun run build
```

The build uses this origin for page canonicals, share-image URLs, structured data and `/sitemap.xml`. The sitemap includes generated travel stories automatically and is advertised in `/robots.txt`. Keep the deployed page URLs in their existing trailing-slash form and redirect alternate hostnames to the chosen origin. Builds without `SITE_URL` omit absolute SEO URLs and the sitemap.

1. After deployment, open `/sitemap.xml` and `/robots.txt` on the public domain. Check that the listed URLs load and use the preferred hostname.
2. Verify ownership in Google Search Console and submit `/sitemap.xml` in the Sitemaps report. Use URL Inspection for the home, villa and Ahangama guide pages. [Verify ownership](https://support.google.com/webmasters/answer/9008080) · [Submit a sitemap](https://support.google.com/webmasters/answer/7451001)
3. Confirm the street address and contact details with the property owner. Match the website, Booking.com listing and existing Google Maps listing before adding a street address or property pin to structured data.
