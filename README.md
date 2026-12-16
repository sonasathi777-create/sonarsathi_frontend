# Current implementation

See [current setup and commands](../docs/OPERATIONS.md) and [verification / remaining work](../PROGRESS.md). The original pages use the shared API by default; provider sandbox smoke and production release remain pending. Older descriptions below are retained baseline documentation.

﻿# SonaSathi frontend

React, TypeScript, Vite, React Router, Context API, and React Icons.

## Express/MongoDB connection

The storefront calls `/api/v1` on its own origin. Vite development and preview default to `https://sonasathi-backend.vercel.app`. Set `BACKEND_URL` to override all API routes for local testing. The separate `LOCATIONS_BACKEND_URL` override is ignored. Vercel uses the API rewrite in `vercel.json` before the React Router fallback. The hosted API requires Clerk for account access.

The original `/jewellery`, store pages, product details, wishlist/cart and booking modal remain sample browser flows. Use `/live` for database-backed products and visits. Live products use MongoDB string IDs, separate from the numeric sample catalogue.

## Run

Run `npm install` and `npm run dev`. Use `npm run build` and `npm run lint` for validation.

## Website translation

The announcement bar uses the Google Website Translator widget, like the
reference site savemedha.com. It offers English, Bengali, Hindi, Urdu, Nepali,
Odia, and Assamese without a
Google Cloud API key, billing setup, or local translation server. The widget loads
from `translate.google.com`; internet access and permission to load its scripts
are required. Google's language control is preserved; the page-level translation
toolbar and branding beneath the header dropdown are hidden. If the script fails to load,
the selector displays a retry action.

Google manages translation and its language cookie. Internal links open a fresh
document while translation is active to avoid reconciling Google-modified text
on route changes. Translation availability and quality depend on Google's widget.
User-entered form values are not sent through a custom translation API.

## Pages

- `/` - homepage and design catalogue.
- `/explore-shops` - five Kolkata dummy stores; search, neighbourhood, collection, and radius filters; nearest/name sorting.
- `/shop/bowbazar-gold-house`
- `/shop/bhowanipore-jewel-studio`
- `/shop/salt-lake-gold-gallery`
- `/shop/diamond-plaza-jewels`
- `/shop/baguiati-heritage-jewellers`

Store pages support native sharing, copy link, and a selectable URL fallback. Public sharing requires deployment to a public domain; localhost links only work on the local computer.

## Product collections

`/jewellery` lists all 52 sample designs. Every screenshot category has its own route at `/jewellery/:category`: `earrings`, `bangles`, `rings`, `bracelets`, `pendants`, `necklaces`, `chains`, `necklace-set`, `pendant-set`, `mangalsutra`, `tika`, `nath`, and `coins`.

The category bar uses React Icons. Nath and Coins appear in the More dropdown. Each category has four sample designs, filters for metal/purity/price/jeweller, price sorting, and wishlist filtering. Filter and sort settings are kept in URL query parameters so they survive refresh. Search uses shared Context state; saved product IDs use local storage. Seven categories use local SVG illustrations rather than photos; all products and prices remain illustrative.

## Jewellery details

Every one of the 52 designs has a stable, shareable URL at `/product/:productId` (for example, `/product/1`). Product images, names, and arrows open the detail page from the homepage, category listings, related designs, and store collections. Each detail page includes an expandable image, indicative price, metal/purity/weight specifications, wishlist controls, native sharing or copy-link fallback, the correct store address and directions, related designs, care information, and the existing demo visit form. Unknown product IDs show a recovery page. Public sharing requires a deployed domain and the same SPA fallback as the other routes.

## Location behaviour

Click Use my current location and allow browser location access. HTTPS or localhost is required. Location stays in Context for this browser session; it is not saved or sent to a backend. Permission denial, unavailable location, and timeouts leave browsing available. Refresh location requests a fresh fix; Clear location removes it. Without location, stores sort by name and distances stay hidden.

Distances use Haversine calculations and approximate neighbourhood pins, so they are straight-line estimates, not driving distances. Google Maps directions use the exact supplied addresses. Replace pins with validated storefront coordinates before using real listings.

All five names are fictional. Addresses were supplied by the user. Photos, designs, prices, and hours are illustrative. Booking is a frontend demo and does not contact stores. Wishlist is saved locally.

## Deployment

Deploy `dist` over HTTPS. Configure the host to serve `index.html` for frontend routes (including `/explore-shops` and `/shop/*`) and serve actual asset files normally. `public/_redirects` supplies this fallback for Netlify-compatible hosts; other hosts need the equivalent history fallback. This allows shared store links and refreshes to work. No backend is needed for these demo pages.


The national demo catalogue includes all 28 states and 8 union territories, with representative cities (not every Indian city) and two fictional jewellers per included city. Existing West Bengal listings are retained. State/UT and city selectors filter recommendations, products and shops together, persist as `sonasathi-location`, and migrate the previous city preference. Changing state resets city to All cities. All India removes the state restriction. Every demo store has products in every jewellery category. National pins are approximate city locations; these are not verified businesses or live API records.
