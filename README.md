# My Maths Mentor website

The marketing site for **My Maths Mentor**, Emma Ryan's maths mentoring service in Stockport. It's built from the
website brief in wattl (`briefs/website-specification.md`), with [Astro](https://astro.build) as a
fast static site, and hosted on **GitHub Pages**.

The site is live at **https://mymathsmentor.com** (launched 2 December 2026).

## Run it locally

You need Node 24 (Astro 7 needs Node 22.23.4 or newer; `.nvmrc` pins 24).

```bash
nvm use
npm install
npm run dev
```

Then open <http://localhost:4321>. `npm run build` writes the finished site to `dist/`.

## Where things are

| What | Where |
| --- | --- |
| Business details and email | `src/site.config.ts` |
| Home page sections (copy lives here) | `src/components/sections/` |
| FAQs (also used for search-engine structured data) | `src/data/faqs.ts` |
| Annotated Stockport sketches | `src/components/sketches/` |
| Real photos (picked up automatically) | `src/assets/photos/` (see the README there) |
| Privacy and safeguarding pages | `src/pages/privacy.astro`, `src/pages/safeguarding.astro` |
| Colours, fonts, layout | `src/styles/global.css` |
| Social share image | `public/og-image.png` (regenerate with `npm run og`, needs Chrome) |
| Deploy workflow | `.github/workflows/deploy.yml` |

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` builds and deploys the site. Until a custom domain is set it's at
   `https://<username>.github.io/<repository>/`; the workflow handles that sub-path automatically.
4. **Custom domain.** The site's address is **`mymathsmentor.com`**, registered with Fasthosts (renews 27 February each
   year). It's set in **Settings → Pages → Custom domain**, and the Fasthosts DNS has:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - optional `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - a `CNAME` record for `www` pointing to `drmatt.github.io` (GitHub redirects `www` to the main address)

   Leave the `MX` and SPF `TXT` records alone: they run the domain's email. When GitHub has issued the certificate,
   tick **Enforce HTTPS**. It's also worth verifying the domain in your GitHub account settings (Pages → Verified
   domains) so nobody else can claim it.

   `mymathsmentor.co.uk` belongs to someone else, so it isn't used anywhere.

GitHub Pages has no server, which is fine for this site: it's all static pages. Parents get in touch by email
(there's no contact form, by choice).

## Decisions so far

Confirmed on 25 November 2026: the wording, design (palette, fonts, strapline “Confidence counts.”) and the lowercase
text wordmark are approved; the landmark illustrations stay; parents can stay or drop off; concerns go to Emma, who
has safeguarding training through the FE lecturing role; enquiries that don't lead to sessions are deleted after 6 months.

Confirmed on 27 November 2026: sessions cover Years 5 to 11, including GCSE (extended to Years 3 and 4 on 2 December 2026). The focus is children who've lost
confidence or find maths hard going, rather than top-grade exam coaching, and the site says so gently (the "Who I help"
note and the GCSE FAQ). A-level isn't offered. The price is no longer shown on the site.

Launched on 2 December 2026: `emma@mymathsmentor.com` is set up (Fasthosts email), the privacy notice names Fasthosts
and is dated 2 December 2026, and email is the only contact method.

Still worth doing:

- [ ] Check the ICO data protection fee with the ICO self-assessment. If Emma registers, add the registration number
      to the privacy notice (`src/pages/privacy.astro`).
- [ ] Submit `https://mymathsmentor.com/sitemap.xml` in Google Search Console.

Left off the site for now, by choice. Add them when they're in place:

- DBS check (none yet). Only publish it once the certificate is through.
- Insurance (not arranged yet)
- Cancellation policy (agreed with each family directly)
- Price (removed from the site on 27 November 2026)

## Notes

- No cookies, analytics or third-party trackers. Fonts are self-hosted.
- Search: page titles and descriptions, canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, and
  `LocalBusiness` and `FAQPage` structured data. Sessions are described as mentoring, with "tutor" used naturally for search.
- Motion is gentle and switches off when a visitor's device asks for reduced motion.
- Emma's home address is never published.
