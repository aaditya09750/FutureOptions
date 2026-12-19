# WordPress Deployment Package — Future Options Consulting Ltd.

This folder provides **two ready-to-upload WordPress options** built automatically from [`../index.html`](../index.html), [`../assets/css/style.css`](../assets/css/style.css), [`../assets/js/main.js`](../assets/js/main.js), and [`../assets/vendor/`](../assets/vendor/) via `python scripts/build_wp.py`.

---

## Option A — Single-File Elementor Embed (`elementor-single-file.html`)
1. In WordPress, create or edit the **Home** page in **Elementor**.
2. Set **Page Layout** to **Elementor Canvas** (gear icon bottom-left -> Page Layout -> *Elementor Canvas*).
3. Add a single **HTML** widget covering the full page (`Content Width: Full Width`).
4. Paste the entire contents of `elementor-single-file.html` into the HTML box.
5. Update `window.FO_WP_MEDIA` entries inside the script block to match your Media Library URLs (covers both `img[src]` and sticky HR tool `data-preview-img` attributes), and set any optional `window.FO_*_URL` redirects (`FO_CONSULT_URL`, `FO_JOBS_URL`, `FO_CANDIDATE_URL`, etc.).
6. Click **Update / Publish**.

> Includes CDN GSAP 3.12 + ScrollTrigger + Lenis + Swiper 11 with built-in native IntersectionObserver fallback, `#wpadminbar` spacing safety, and automatic preloader skip inside `elementor-editor-active`.

---

## Option B — WordPress Theme Page Template (`page-homepage.php` + `index-body.html`)
1. Copy `page-homepage.php` and `index-body.html` into your active child theme directory (or a `/templates/` subfolder if copying both together).
2. Copy the local assets folder (`../assets/*`, including `vendor/`, `css/`, `js/`, `images/`, `logo.png`) into your active theme under:
   `wp-content/themes/<your-child-theme>/assets/homepage/`
3. Create/edit your Home page in WordPress -> **Page Attributes / Template** -> select **Future Options Homepage**.
4. Adjust any `window.FO_*_URL` slugs inside `page-homepage.php` to match your WordPress permalink structure.

---

## Rebuilding After Edits
Never hand-edit `elementor-single-file.html` or `index-body.html`. Edit the source files and run:
```bash
python scripts/build_wp.py
```
