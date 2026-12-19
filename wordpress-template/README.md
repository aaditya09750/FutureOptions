# Future Options — `homepagehtml` WordPress Integration

This folder contains everything needed to deploy the **Future Options Consulting Ltd. Homepage** inside WordPress — either via **`wp-admin` (Elementor)** without FTP or via a **Custom WordPress Page Template**.

## Files Included

- `elementor-single-file.html` — All-in-one HTML + `.foh-*` namespaced CSS + Vanilla JS bundle ready to paste into an Elementor **`HTML`** widget. Includes `window.FO_*_URL` overrides (Consultation, SMART Tracker Demo, Corporate Profile PDF, Jobs Portal, Candidate Registration, Resources, Privacy, Cookies) and `window.FO_WP_MEDIA` URL mapping for uploaded WordPress images.
- `page-homepage.php` — WordPress custom Page Template (`Future Options Homepage`) using relative theme asset paths.
- `index-body.html` — Extracted `<body>` markup synced with `homepagehtml/index.html` for use with `page-homepage.php`.

## Option A: Deploy via `wp-admin` + Elementor (No FTP)
1. Upload the images from `homepagehtml/assets/` (`logo.png` and `assets/images/*.jpg`) in **Media → Add New**.
2. Create or edit the Home Page in **Pages → Edit with Elementor**.
3. In Elementor Page Settings (bottom-left gear icon), set **Page Layout** to **`Elementor Canvas`** (because this page includes its own top header bar and footer).
4. Drag an **`HTML`** widget onto the canvas and paste the contents of [elementor-single-file.html](./elementor-single-file.html).
5. Update `window.FO_WP_MEDIA` image URLs (and optional `window.FO_*_URL` links) at the bottom `<script>` block, then click **Publish / Update**.

## Option B: Deploy via WordPress Theme Template (FTP / cPanel)
1. Copy `homepagehtml/assets/` to `wp-content/themes/<your-theme>/assets/homepage/`.
2. Copy `index-body.html` to `wp-content/themes/<your-theme>/assets/homepage/index-body.html`.
3. Copy `page-homepage.php` to `wp-content/themes/<your-theme>/page-homepage.php`.
4. In **`wp-admin` → Pages → Add Page**, select template **`Future Options Homepage`** and click **Publish**.
