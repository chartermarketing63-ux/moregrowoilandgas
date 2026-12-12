# More Grow Oil & Gas — website

Static, dependency-free site. The deployable output lives in `public/` (served by Vercel, see `vercel.json`).

## Editing
- **Products, specs, BX table, contacts:** `public/assets/js/data.js` (single source of truth)
- **Page content:** `src/pages/*.html`
- **Shared header / footer / SEO:** `tools/build.mjs`
- **Styles:** `public/assets/css/style.css`

After editing anything in `src/` or `tools/`, rebuild the HTML:

```bash
node tools/build.mjs
```

Then commit `public/` and push. Vercel serves `public/` as-is (no build step).

## Enquiries
The enquiry list is stored in the visitor's browser. The quote form opens a prefilled WhatsApp chat or email to sales@moregrowoilandgas.com, with no backend or API keys needed.
