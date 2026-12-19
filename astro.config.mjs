// @ts-check
import { defineConfig } from 'astro/config';

// Static output so the site can be hosted on Vercel, Netlify or any static host.
// A headless CMS (e.g. Sanity) can be added later by swapping the files in src/data
// for CMS queries; page components already read from those data modules.
export default defineConfig({
  site: 'https://www.craniumsa.co.za',
  output: 'static',
  trailingSlash: 'ignore',
});
