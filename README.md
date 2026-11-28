# Shivratna Events

**A premium wedding venue website for Shivratna Lawns and Shiv Sagar Mangal Karyalaya, Dhule, Maharashtra.**

Shivratna Events is a responsive website designed to showcase wedding venues, provide visitors with venue information, explore photographs, and make booking enquiries.

The website focuses on an elegant visual experience, responsive layouts, accessibility, and straightforward navigation across desktop, tablet, and mobile devices.

## Overview
Live Preview (https://dhirajmarathe2007.github.io/Shivratna-Events/)
The project brings two wedding venues under one digital presence:

- **Shivratna Lawns** — Outdoor wedding venue.
- **Shiv Sagar Mangal Karyalaya** — Indoor wedding venue.

Visitors can explore venue details, browse the gallery, find contact information, and connect through WhatsApp for enquiries.

## Features

- Responsive, mobile-friendly design.
- Dedicated venue information pages and sections.
- Image gallery with filtering.
- Mobile navigation and interactive menu.
- WhatsApp enquiry links.
- Contact information and venue locations.
- Mobile sticky contact bar.
- Accessibility improvements, including keyboard navigation and ARIA attributes.
- SEO metadata and structured data.
- Open Graph and social sharing metadata.
- Sitemap and robots.txt configuration.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactive functionality |
| Google Fonts | Typography |
| JSON-LD | Structured data and SEO |

No frontend framework is required.

## Project Structure

```text
Shivratna-Events/
│
├── css/
│   └── style.css
│
├── js/
│   ├── data.js
│   └── main.js
│
├── index.html
├── venues.html
├── gallery.html
├── contact.html
│
├── og-image.jpg
├── robots.txt
├── sitemap.xml
│
└── PRODUCTION-READY-NOTES.md
```

## Getting Started

### Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Dhirajmarathe2007/Shivratna-Events.git
```

2. Open the project folder:

```bash
cd Shivratna-Events
```

3. Open `index.html` in your browser.

Alternatively, open the project in Visual Studio Code and use the **Live Server** extension for local development.

## Responsive Design

The website has been tested using Chromium and Playwright across multiple viewport widths, including:

- 320px
- 360px
- 375px
- 390px
- 400px
- 430px
- 480px
- 600px
- 768px
- 820px
- 960px

Mobile navigation, responsive layouts, and horizontal overflow behavior have been verified.

## Deployment

This is a static website and can be hosted using GitHub Pages or another static hosting provider.

### GitHub Pages

1. Open the repository on GitHub.
2. Navigate to **Settings → Pages**.
3. Under Build and deployment, select **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder.
5. Click **Save**.
6. Wait for GitHub Pages to publish the website.

A custom domain can be configured later through the Pages settings.

## Production Checklist

Before public launch, verify and replace any remaining placeholders:

- [ ] Production domain and canonical URLs.
- [ ] Real venue photographs.
- [ ] Official phone and WhatsApp numbers.
- [ ] Correct Google Maps links.
- [ ] Official social media profile URLs.
- [ ] Production Open Graph image.
- [ ] Accuracy of venue statistics and testimonials.
- [ ] Final Lighthouse and real-device testing.

Refer to `PRODUCTION-READY-NOTES.md` for additional details.

## Repository

**GitHub:** https://github.com/Dhirajmarathe2007/Shivratna-Events

## License

No open-source license has currently been assigned. All rights remain with their respective owners unless otherwise stated.
