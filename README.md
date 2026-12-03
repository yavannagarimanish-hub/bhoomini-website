# BHOOMINI — Official Website

> **Transforming Biochar into Agricultural Intelligence.**  
> Advancing biochar-based sensing, electrical characterisation and sustainable biomass technologies.

## Project Overview

This repository contains the official single-page website for **BHOOMINI**, a deep-tech agritech venture working at the intersection of material science, agricultural technology, and sustainability.

The website serves as BHOOMINI's official online presence for grant applications, startup and incubator applications, institutional partnerships, and research collaborations.

- **Production Website:** https://bhoomini.setacore.com
- **Vercel Deployment URL:** https://bhoomini.vercel.app
- **Repository:** https://github.com/yavannagarimanish-hub/bhoomini-website

---

## About BHOOMINI

BHOOMINI is exploring the potential of biochar beyond its conventional role as a soil amendment. Our research investigates biochar's physical and electrical properties to understand how these characteristics can be utilised to develop agricultural sensing technologies alongside controlled, accessible biochar manufacturing systems.

Currently in the **research and proof-of-concept development stage**, BHOOMINI focuses on two interconnected initiatives:

- **POC 01 — Biochar-Based Moisture Measurement:** Investigating the relationship between biochar's electrical characteristics (conductivity, resistance, impedance) and moisture content to develop a dedicated measurement instrument.
- **POC 02 — Biochar Manufacturing Machine:** Developing a simplified, parameter-controlled pyrolysis system to support consistent biochar material development.

---

## Technology Stack

- **Markup:** Semantic HTML5 (`index.html`), Open Graph metadata, and JSON-LD `Organization` structured data
- **Styling:** Modern CSS3 (`styles.css`) with CSS custom properties, responsive CSS Grid/Flexbox layouts, and high-contrast light-green and white visual palette (`#F3F9EF`, `#FFFFFF`, `#E8F3DF`, `#477A3D`, `#234B2B`, `#273329`)
- **Interactivity:** Zero-dependency vanilla JavaScript (`script.js`) for mobile drawer navigation, active-section scroll tracking (`IntersectionObserver`), and clipboard email copy support
- **Typography:** Google Fonts (`Plus Jakarta Sans` & `IBM Plex Mono`) with system font fallbacks
- **Hosting & CDN:** Vercel Static Hosting with automatic HTTPS/SSL

---

## Website Structure

```text
bhoomini-website/
├── index.html                    # Single-page website containing all 9 sections
├── styles.css                    # Responsive layout and visual design system
├── script.js                     # Navigation drawer, active section observer, email copy helper
├── README.md                     # Project documentation
├── .gitignore                    # Ignored local, editor, and Vercel CLI files
└── assets/
    ├── bhoomini-logo.png         # Primary dark-green transparent BHOOMINI wordmark logo
    ├── favicon.png               # 256x256 site icon
    └── bhoomini-logo-original.png # Original uploaded brand logo archive
```

All sections live on a single continuous page with smooth anchor navigation:

1. **Hero / Introduction** (`#hero`)
2. **About BHOOMINI** (`#about`)
3. **Understanding Biochar** (`#biochar`)
4. **Our Technology** (`#technology`)
5. **Electrical Conductivity Research** (`#research`)
6. **Our Integrated Approach** (`#approach`)
7. **Our Current Development Stage** (`#development`)
8. **Our Vision** (`#vision`)
9. **Contact Us** (`#contact`) & Footer

---

## Local Development

Because this is a pure static HTML/CSS/JavaScript site with no build step or package dependencies, you can run it locally in seconds:

### Option 1: Open Directly
Open `index.html` in any modern web browser.

### Option 2: Serve Over Local HTTP (Recommended)
Run any static file server from the repository root:

```bash
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8080` (or the port printed in your terminal).

---

## Deployment Information

- **Hosting Platform:** Vercel
- **Vercel Project:** `bhoomini`
- **Framework Preset:** Other (static files served directly from repository root `.`)
- **Build Command:** None
- **Output Directory:** `.`
- **Production Branch:** `main`
- **Custom Domain:** `bhoomini.setacore.com` (HTTPS/SSL managed automatically by Vercel)

### Continuous Deployment Workflow

When connected via GitHub–Vercel integration:

1. Push commits to `main` on `yavannagarimanish-hub/bhoomini-website`.
2. Vercel automatically detects the push and triggers a production deployment.
3. Both `https://bhoomini.vercel.app` and `https://bhoomini.setacore.com` update automatically.
4. Non-production branches generate isolated preview deployments.

---

## Contact

- **Name:** Manish Reddy
- **Organisation:** BHOOMINI
- **Email:** yavannagarimanish@gmail.com
- **Phone:** +91 9014734062

---

&copy; 2026 BHOOMINI. All Rights Reserved.
