# TechNode website

Static site for Abdul Rauf / TechNode. The finished site is in `docs/`; everything else makes it.

## ویب سائٹ میں تبدیلی

1. سارا مواد (کورسز، فیچر، خدمات، ویڈیوز، نمبر) `src/content.mjs` میں ہے، انگریزی اور اردو ساتھ ساتھ۔
2. تبدیلی کے بعد `npm run build` چلائیں (پہلی بار اس سے پہلے `npm install`)۔
3. `git add -A`، `git commit -m "update"`، `git push`۔ دو منٹ میں ویب سائٹ پر آ جائے گی۔

## شیئر کرنے کے لنک (سیدھا واٹس ایپ کھلتا ہے)

- عام: `wa.html`
- سافٹ ویئر: `wa.html?p=hms`، `wa.html?p=pakwan`، `wa.html?p=solar`
- کورس: `wa.html?c=dit`، `wa.html?c=graphic`، `wa.html?c=web` (ہر کورس کا `id` فائل `src/content.mjs` میں ہے)

## Hosting

- GitHub Pages: Settings > Pages > Deploy from a branch > `main` / `docs`.
- Vercel, Netlify, Cloudflare Pages: import the repository; the settings are in `vercel.json` and `netlify.toml`.
- If the address changes, change `site.url` in `src/content.mjs` and build again.
