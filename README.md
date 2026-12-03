<p align="center">
  <img src="assets/kairie-master-logo.png" alt="KAỊRIE logo: a bowl with two leaves. Igbo Foods, Global Tables." width="260">
</p>

<h1 align="center">KAỊRIE</h1>

<p align="center">
  <strong>Igbo Foods • Global Tables</strong><br>
  <em>Let's bring the taste of home to your table.</em>
</p>

<p align="center">
  Pre-launch website for KAỊRIE, an Igbo food brand starting in <strong>Accra, Ghana</strong> and expanding to Igbos in the US, UK and Canada.
</p>

---

## Preview

| Home | Catalogue |
|---|---|
| ![Home page](docs/home.png) | ![Catalogue page](docs/catalogue.png) |

## About

KAỊRIE takes its name from the Igbo phrase *"Ka anyị rie"*, "Let us eat". The brand brings Igbo pantry ingredients to people who miss the taste of home.

This repository is the brand's website: a fast, lightweight, static site with a waitlist, a full Igbo food catalogue, trade enquiries and recipes.

> **Status:** pre-launch draft. There is no launch date yet. Content, pack artwork and prices are placeholders until confirmed.

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Live-style hero, the Igbo food catalogue, "More than food. It's home.", where we're heading, and the waitlist |
| Products | `products.html` | The full catalogue in 8 categories, plus the Ukwa Collection |
| Recipes | `recipes.html` | Simple egusi soup and ogbono soup starting points |
| Trade | `trade.html` | Shop and wholesale interest form |
| Contact | `contact.html` | WhatsApp, social links and FAQ |

## Catalogue categories

1. Grains, Seeds & Legumes
2. Soup Thickeners
3. Dried Vegetables & Leaves
4. Native Spices & Aromatics
5. Traditional Condiments
6. Dried Seafood & Proteins
7. Native Oils & Essentials
8. Traditional Foods & Snacks

Plus a featured **Ukwa Collection** (product forms under development).

## Features

- Responsive layout, from phones to wide screens, with a slide-in mobile menu
- Animated hero: pulsing "now taking waitlist" status, rotating "on the pot right now" ingredient, drifting product packs and a chat prompt
- Scroll-reveal animations that respect `prefers-reduced-motion`
- Waitlist and trade forms that prepare a ready-to-send WhatsApp message (no backend needed)
- Pack illustrations drawn in code, so there are no image files to maintain
- No build step and no dependencies

## Getting started

No installation needed. Open `index.html` in a browser, or serve the folder locally:

```bash
# from the project folder
python -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```
.
├── index.html            Home
├── products.html         Catalogue
├── recipes.html          Recipes
├── trade.html            Trade & wholesale
├── contact.html          Contact & FAQ
├── assets/
│   ├── style.css         Core styles and brand variables
│   ├── pages.css         Inner-page styles
│   ├── app.js            Navigation, scroll reveal, WhatsApp forms
│   ├── catalogue.js      Pack illustrations, hero details
│   ├── kairie-master-logo.png
│   └── img/              Illustrations
└── docs/                 README screenshots
```

## Brand

| | |
|---|---|
| **Forest Green** | `#0F4D3A` (primary) |
| **Ochre Gold** | `#D4A017` (accent) |
| **Terracotta** | `#B5522A` (warm accent) |
| **Warm Cream** | `#F8F5EC` (background) |
| **Charcoal** | `#1F1F1F` (text) |

**Fonts:** Playfair Display (headings), Montserrat (body), Allura (script accents), loaded from Google Fonts.

Always write the name as **KAỊRIE**, with the underdot on the **Ị**. Plain-text fallback: "Kaịrie".

## Deploying with GitHub Pages

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Roadmap

- [ ] Replace illustrated packs with real product photos
- [ ] Connect the waitlist to an email tool
- [ ] Add confirmed pack sizes and prices
- [ ] Connect a custom domain
- [ ] Add more recipes and heritage stories

## Content notes

- Product details, sizes and prices are shown only once confirmed.
- No health, purity or sourcing claims are made on the site without verification.
- No testimonials or reviews are shown unless they are real.

## Follow KAỊRIE

- Instagram: [@kainyirie](https://www.instagram.com/kainyirie)
- TikTok: [@kanyirie](https://www.tiktok.com/@kanyirie)
- Facebook: Kairie

---

<p align="center"><sub>© 2026 KAỊRIE. All rights reserved. · Ka anyị rie. Let us eat.</sub></p>
