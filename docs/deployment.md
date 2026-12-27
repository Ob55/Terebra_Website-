# Deployment

The site is static (`npm run build` → `dist/`): one HTML file per page, plus `404.html`, which the host
serves with a 404 status for any other address. Every host also needs the **security headers**. New pages
go in `src/routes.jsx` and in `pageMeta` (`src/data/site.js`), or they will not be built.

## Build

```bash
npm ci
npm run build   # outputs dist/
```

Set `VITE_FORM_ENDPOINT` in the host's environment (build-time) before building — see
[`docs/forms.md`](forms.md).

## Netlify / Cloudflare Pages

Works out of the box — [`public/_redirects`](../public/_redirects) provides the old
redirects and [`public/_headers`](../public/_headers) provides the security headers. Both
are copied into `dist/` by Vite.

- Build command: `npm run build`
- Publish directory: `dist`

## Vercel — live

The site is deployed on Vercel (project `terebra`, scope `ob1`):

- Production: <https://www.terebra.africa>
- Also aliased at <https://www.terebra.africa>

Vercel ignores `_headers`/`_redirects`, so [`vercel.json`](../vercel.json) carries the
redirects, the same security headers as `public/_headers` (including the CSP), and
cache policy: hashed `/assets/*` immutable for a year, `/hero/*` for a day with
stale-while-revalidate so replacing a photograph takes effect quickly.

```bash
vercel --prod          # deploy this directory to production
vercel alias ls        # show the production URLs
vercel inspect <url>   # status of one deployment
```

The contact and consultation forms go to the ERP, which emails info@terebra.africa and alerts staff
(`ENQUIRIES_TO` in the ERP changes the address). To send them elsewhere, set `VITE_FORM_ENDPOINT` in the
Vercel project and redeploy: it is read at build time.

## Verifying a deploy

- An address that does not exist, such as `/nope`, shows the 404 page with a 404 status.
- Every route loads on a hard refresh and serves its own prerendered HTML: `/`,
  `/about`, `/360-approach`, `/land-restoration`, `/consultancy`,
  `/knowledge-keepers`, `/our-brands`, `/shop`, `/agriservices`, `/botanicals`, `/uzima`, `/shule`, `/wellness`, `/contact`,
  `/consultation`.
- Old routes 301-redirect: `/platform` and `/services` → `/consultancy`,
  `/where-we-work` → `/land-restoration`, `/scoping-call` → `/consultation`,
  `/products` → `/shop`.
- Locally, test with `npm run preview` using a trailing slash (`/about/`). Vite's
  preview server serves the home page HTML for `/about`, which causes a harmless
  hydration mismatch that doesn't happen on Vercel.
- Security headers present (check with browser devtools → Network → Response Headers).
- A test form submission arrives at your `VITE_FORM_ENDPOINT` inbox.
