# Move Masters Hamilton

Website and moving quote form for Move Masters, based in Hamilton, New Zealand.

## Local development

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The homepage copy and assets are maintained in `app/page.js` and `public/`. Business identity and the Google Business Profile URL are in `utils/siteInfo.mjs`. The sitemap and page metadata use `https://www.movemasters.nz` as the canonical origin by default, with `NEXT_PUBLIC_SITE_URL` available as an override.

Google Maps address suggestions, HubSpot, Mailgun and Google Tag Manager use their existing environment settings.

Set `NEXT_PUBLIC_PHONE` to the public Move Masters contact number in `.env` or `.env.local`. The site uses it for the displayed number and click-to-call links.

## Sync Google reviews

Set `SERPAPI_API_KEY` in `.env.local` or `.env`, then run `npm run sync:reviews` from the project directory. The sync fetches reviews for Move Masters’ Google listing and saves them to `data/google-reviews.json`. Set `DOWNLOAD_AVATARS=false` to skip downloading reviewer avatars.
