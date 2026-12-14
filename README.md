# relmm public website

A responsive three-page React + Vite website introducing relmm's U.S. legal and property field services to prospective clients. It is separate from the authenticated service app.

## Pages

- **Home**: dark neon-inspired hero with a rotating photo showcase, service overview, low-fee message, testimonial slots for approved client quotes, service request process, crew mobile app features, and FAQs.
- **Services**: service categories, client expectations, quote information, and field follow-up process.
- **About**: relmm overview, service FAQs, and a quote request form.

Original local photographs and SVG artwork are bundled in `public/images`. The hero slider, mobile navigation, FAQ accordions, route transitions, and quote request form are implemented. Motion is reduced for visitors who request reduced motion.

The visual theme follows LegalFlow's light platform UI: cool gray page surfaces, white cards, navy text, and platform blue accents. Purple neon and dark-mode section styling has been replaced across the main site, testimonials, pricing, mobile-app section, footer, and maintenance page.

## Run locally

1. Install Node.js 22.12 or newer.
2. Copy `.env.example` to `.env`. Set `VITE_CONTACT_EMAIL` to the business inbox and confirm `VITE_APP_URL` points to the correct client sign-in page.
3. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Before publishing

- Set the business inbox. The request form opens the visitor's email app; no mail server or form-storage service is included.
- Confirm that the listed service categories and low-fee wording reflect the business's actual offer. Add approved rate details only when available; the site intentionally uses no invented dollar amounts.
- Replace the testimonial slots with real client quotes and approved names/roles before publishing. Do not publish the sample prompts as endorsements.
- Confirm the sign-in URL and add verified contact, privacy, and terms details.
- The site says services focus on the United States; service availability should be confirmed by location when responding to quote requests.

## Deploy on Render

The included `render.yaml` defines a separate Render Static Site, builds `dist`, and rewrites page routes to `index.html`. Connect this project as its own Render service and set `VITE_CONTACT_EMAIL` and `VITE_APP_URL` in the service environment before deployment.

To show the branded maintenance page, add the Render environment variable `under_construction` with value `true`, then trigger a new deploy. Set it to `false` and deploy again to show the full website. Static sites read this setting during the build, so changing the value alone does not update the already-published files. The Vite config accepts `true`, `1`, `yes`, or `on` as enabled values.
