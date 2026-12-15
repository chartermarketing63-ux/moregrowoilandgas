# More Grow Oil & Gas — website

A simple static site served by Vercel from `public/` (no build step on Vercel).

## Editing

- **Products and categories:** edit `public/assets/js/data.js`. Category pages (`/products/<category>`) and product pages (`/products/<category>/<product>`) are generated from it.
- **Pages:** edit `src/pages/*.html` (home, about, technical, contact, 404). Each page starts with a JSON comment holding its title and description.
- **Header, footer, product page layout:** `tools/build.mjs`.
- **Styles:** `public/assets/css/style.css`.
- **Images:** `public/assets/img/` (WebP).

After any change, rebuild and commit the generated files:

```bash
node tools/build.mjs
```

Enquiries from the contact form open in WhatsApp (+91 96935 01177) or the visitor's email app; there is no server.
