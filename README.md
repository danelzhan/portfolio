# Daniel Zhang’s portfolio

The Vite source lives in `dev/`. The work pages are `/leanpub/` and `/biztech/`.
The previous 3D site is archived at `/vending.html`.

## Local development

```sh
cd dev
npm ci
npm run dev
```

Edit the introduction, contact links, Work timeline and project list in `dev/index.html`.
The desk uses `dev/public/desk-poro.png` and the project icons live in `dev/public/icons/`.
The plant opens the alphabetical glossary of side projects in `dev/for-fun/index.html`.
On desktop, hovering or focusing a row replaces the desk with a preview.
Smaller screens use floating previews, with dedicated buttons on touch devices.
The work pages in `dev/leanpub/index.html` and `dev/biztech/index.html` share `dev/src/case-study.css`.
The original Three.js scene uses `dev/src/main.js` and `dev/src/style.css`.

The Work logos in `dev/public/logos/` are local copies of site icons from
[Leanpub](https://leanpub.com/icon-192.png) and
[UBC BizTech](https://framerusercontent.com/images/2BcfBLg7mBhoymWQgMtuXH539g.png).

## Verification and builds

Run these commands from `dev/`.

- `npm test` builds the site, runs the navigation checks in installed Google Chrome,
  and saves screenshots in `.previews/`.
- `npm run build` creates a local build in `dist/`. Use `npm run preview` to serve it.
- `npm run build:pages` replaces the repository’s generated `docs/` directory,
  including the custom domain from `public/CNAME`. This command only builds files locally.
