# Cranium Healing Spaces website

The new website for Cranium Medical Products, planned for launch in 2027.

This is **Phase 1: design prototype**. It contains the homepage and one Space page
(Patient bedrooms) so the look can be approved before the rest of the site is built.
Other menu items lead to a simple "later phase" placeholder.

## Tech

- [Astro](https://astro.build) static site. Fast, search-friendly HTML with almost no JavaScript.
- Deploys to Vercel, Netlify or any static host (`npm run build` outputs `dist/`).
- Content lives in `src/data/*.ts` (site settings, products, spaces, coming soon). When a
  headless CMS such as Sanity is added, these files are replaced by CMS queries and the
  page templates stay the same.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Structure

```
src/
  components/   Header, Footer, Logo, Icon, BrochureModal (catalogue pop-up)
  data/         site.ts, products.ts, spaces.ts
  layouts/      BaseLayout.astro (SEO meta, JSON-LD, header/footer)
  pages/        index.astro, spaces/bedrooms.astro, [...slug].astro (placeholders)
  styles/       global.css (brand tokens)
public/images/  Room and product images taken from the 2026 catalogue and the
                work-in-progress presentation
```

## Notes for launch

- **Search:** pages carry `noindex` while in preview. Remove it from `BaseLayout.astro` at launch.
- **Fonts:** headings use Quicksand as a stand-in for All Round Gothic (the catalogue font),
  which needs a web licence. Body text uses Rubik, as in the catalogue.
- **Forms** (catalogue pop-up, room plan) show a thank-you state but send nothing yet.
  They will be connected to monday.com in a later phase, after a POPIA review.
- **Claims:** copy uses only what the 2026 catalogue states. Test results and certifications
  should be added only with the supporting report.
- **Images** are product renders. Replace with installation photography when available.
