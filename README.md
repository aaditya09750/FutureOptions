# Future Options Consulting Ltd. — Homepage (`homepagehtml/`)

Pure **HTML + CSS + Vanilla JavaScript** homepage built in clean Swiss-corporate style (`#1B3C50` brand navy + `#0095D9` cerulean, `Plus Jakarta Sans` + `Inter`), ready for standalone hosting or WordPress (`wp-admin` Elementor HTML widget).

## Included Features

- **Top Navigation Bar:** Brand logo & wordmark, section anchors (`What We Do`, `Track Record`, `SMART Tracker`, `About Us`), responsive mobile drawer, and **Book a Consultation** action.
- **Hero & Live Solution Search:** `ISO 9001:2015 Certified · Serving East Africa Since 2006`, headline, Kampala/East Africa intro, and interactive pill search bar (`What are you solving for?...`) that live-filters all 7 consulting practices + SMART Tracker.
- **Track Record Strip:** `20+` Years Experience, `500+` Clients Served, `5,000+` Placements, `200+` Training Programmes.
- **4×2 Bento Grid (7 Practice Cards + SMART Tracker):**
  - `01` Recruitment & Talent Acquisition · `02` HR Outsourcing & Payroll · `03` Training & Leadership Development · `04` Performance & Reward Management · `05` Organisational Development · `06` HR Diagnostics & Motivation · `07` Strategy & Performance Management
  - **NEW: SMART Tracker** dark spotlight card with live goal-cascade KPI preview and **Request Demo** modal.
- **Why Leaders Across Africa Choose Future Options:** 4-column editorial photo showcase (`Recruitment & Headhunting`, `Outsourcing & Payroll Management`, `Organisational Development`, `Strategic Planning`) styled to match the Swiss-corporate cards.
- **Launching SMART Goal Setter:** 2-column showcase highlighting _Turning Strategy into Individual Performance_ with an interactive goal-cascade UI preview and **Read More** details modal.
- **Job Opportunities:** Interactive 4-role active vacancies list (`Primary Head Teacher`, `Sales Representative`, `Medical Sales Representative`, `Chief Technology and Enterprise Solutions Officer`) with clickable detail modals, **Register Now** candidate action, and editorial **More Jobs** portrait card (`window.FO_JOBS_URL`, `window.FO_CANDIDATE_URL`).
- **Who We Are (`#about`):** Company background (ISO 9001:2015, ISO 14001:2015, ISO 45001:2018 since 2006), crisp vector National Oil & Gas Supplier & ISO badges, scroll count-up stats (`400+` Clients, `200+` Staff), and editorial portrait with vertical experience ribbon.
- **Resources (`#resources`):** 3 equal-height editorial cards with crisp SVG/HTML framework headers (`L·E·A·D·E·R` Culture, AI Readiness Matrix, ESG in HRM), interactive article brief modals, and **View more** action (`window.FO_RESOURCES_URL`).
- **Testimonials & Trusted Clients (`#testimonials`):** Featured quote from _Ruth Olive (Head HR)_ paired with a uniform 6-column institutional client strip (`aBi`, `Windle International Uganda`, `East African Crude Oil Pipeline`, `Bujagali Energy`, `COSL`, `Uganda Securities Exchange`).
- **Executive Deep-Navy Footer (`#footer`):** Company crest, Kampala phones/WhatsApp/email/address, social links, interactive `About`, `HR Consulting`, and `Mgt Consulting` columns, and `2026 © Future Options Consulting. All rights reserved`.
- **Ready to Transform CTA Band:** `Schedule a Discovery Session` + `Download Corporate Profile` actions configurable for WordPress URLs (`window.FO_CONSULT_URL`, `window.FO_DEMO_URL`, `window.FO_PROFILE_URL`).

## Local Run Command

```powershell
npx --yes serve homepagehtml -l 5500
```

Open: `http://localhost:5500`

Stop server: `Ctrl + C`

## WordPress (`wp-admin` / Elementor)

Paste [wordpress-template/elementor-single-file.html](./wordpress-template/elementor-single-file.html) into an Elementor **`HTML`** widget and configure `window.FO_CONSULT_URL`, `window.FO_DEMO_URL`, `window.FO_PROFILE_URL`, and `window.FO_WP_MEDIA` at the bottom script block.
