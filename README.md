# DOMERA Cleaning

![Static Website](https://img.shields.io/badge/static-HTML%20%2B%20CSS%20%2B%20JS-0B1B2B?style=flat-square)
![Responsive](https://img.shields.io/badge/responsive-mobile--first-C8A97E?style=flat-square)
![Brand](https://img.shields.io/badge/brand-premium%20cleaning-F5F3EF?style=flat-square)

Premium cleaning platform for expats and hosts in Amsterdam.

DOMERA Cleaning is a startup-style landing page and booking experience for a luxury home cleaning service. The website is designed around a quiet, Scandinavian-inspired visual system with a strong focus on trust, clear conversion paths, multilingual support, and mobile-first usability.

## Live Demo

[View live demo](https://ivangorkin.github.io/domera-cleaning/)  
Local preview: open `index.html` in a browser.

## Features

- Premium responsive landing page for desktop, tablet, and mobile
- Smart multi-step booking flow with service selection, apartment size, extras, date, and contact details
- Dynamic duration and price estimate logic
- Multilingual language dropdown with persisted language preference
- WhatsApp integration for instant quote and booking conversations
- Contact links for email, WhatsApp, and Instagram
- Premium floating WhatsApp concierge button
- Mobile-first navigation with hamburger menu
- SEO metadata, Open Graph social preview, and local business structured data
- Accessible form labels, semantic sections, focus states, and reduced-motion support

## Tech Stack

- HTML5
- CSS3 with custom properties and responsive layout rules
- Vanilla JavaScript
- FormSubmit endpoint placeholder for booking request delivery
- Static deployment ready for GitHub Pages, Netlify, Vercel, or Cloudflare Pages

## Screenshots

| Desktop Hero | Mobile Hero |
| --- | --- |
| ![DOMERA desktop hero](assets/screenshots/hero-desktop.png) | ![DOMERA mobile hero](assets/screenshots/hero-mobile.png) |

| Booking Flow | Pricing | Language Dropdown |
| --- | --- | --- |
| ![DOMERA booking flow](assets/screenshots/booking-flow.png) | ![DOMERA pricing section](assets/screenshots/pricing-section.png) | ![DOMERA language dropdown](assets/screenshots/language-dropdown.png) |

## Folder Structure

```text
domera-cleaning/
├── assets/
│   ├── images/
│   │   ├── domera-hero-interior.jpg
│   │   ├── domera-hero-mobile.jpg
│   │   └── domera-logo.png
│   └── screenshots/
│       ├── booking-flow.png
│       ├── hero-desktop.png
│       ├── hero-mobile.png
│       ├── language-dropdown.png
│       └── pricing-section.png
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── index.html
└── README.md
```

## Installation

No build step is required.

```bash
git clone https://github.com/ivangorkin/domera-cleaning.git
cd domera-cleaning
open index.html
```

For a local static server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Project Vision

DOMERA Cleaning is positioned as a premium service brand for Amsterdam residents who value calm, reliable, and well-presented home care. The product direction combines boutique hospitality, Airbnb-style trust cues, and a clean booking experience for expats, short-stay hosts, and busy professionals.

The interface intentionally avoids loud discount messaging and generic SaaS patterns. The goal is to make booking a cleaning feel discreet, polished, and effortless.

## Roadmap

- Connect booking requests to a production backend or CRM
- Add real availability and cleaner assignment logic
- Add authenticated customer dashboard for booking history and saved addresses
- Add secure payment link automation after booking confirmation
- Add production analytics and conversion tracking
- Add real customer proof once DOMERA has approved testimonials

## Brand Notes

- Deep navy: `#0B1B2B`
- Warm sand accent: `#C8A97E`
- Soft beige: `#F5F3EF`
- White space, editorial typography, and calm motion are core to the DOMERA experience.
