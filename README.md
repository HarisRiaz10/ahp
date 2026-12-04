# AHP IT Navigator — Marketing Site

Information and demo-request site for AHP IT Navigator, served at https://info.ahpnavigator.com.

## Pages

- `/` — Home: hero with product screenshot, available modules, roadmap, how it works, security, FAQs. Text lives in `src/pages/Home/content.ts`.
- `/request-demo` — three-step demo request form with a `react-day-picker` calendar.
- `/privacy` — privacy policy.
- `/login` — permanent redirect to https://ahpnavigator.com/login.
- Anything else — 404 page.

Links and the contact address live in `src/siteConfig.ts`; page titles and descriptions in `src/pageMeta.ts`
(add new pages there and to `public/sitemap.xml`). The demo form posts to `VITE_API_BASE_URL`.

## Product visuals

The animated dashboard in the hero is drawn in HTML and SVG (`src/pages/Home/DashboardPreview.tsx`). The module
images in `public/screens/` are screenshots of the real app. Both use made-up sample data; never use customer data.

## Hosting

The build writes `index.html`, `request-demo.html`, `privacy.html` and `404.html`. The host must:

1. serve `/request-demo` and `/privacy` from the matching `.html` file;
2. serve `404.html` with status 404 for unknown paths (**turn off any "single-page application" fallback**);
3. return a 301 from `/login` to `https://ahpnavigator.com/login`.

- **Cloudflare Pages:** works as built (`public/_redirects` handles 3).
- **Cloudflare Workers static assets:** set `assets.not_found_handling` to `"404-page"`.
- **nginx:**

  ```nginx
  location ~ ^/login/?$ { return 301 https://ahpnavigator.com/login; }
  location / { try_files $uri $uri.html $uri/ =404; }
  error_page 404 /404.html;
  ```

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build
npm run lint     # oxlint
```
