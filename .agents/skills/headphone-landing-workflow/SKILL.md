---
name: headphone-landing-workflow
description: >-
  End-to-end workflow for building, updating, styling, sourcing real product
  images, and testing the Headphone wireless headphones product landing page.
  Use whenever adding features, updating sections, changing styles, sourcing
  headphone imagery, or verifying desktop and mobile layouts in this project.
---

# Headphone Landing Page Workflow

Follow this workflow whenever working on the **Headphone** wireless headphones product landing page.

## 1. Follow Project Guidelines

- Always read and follow the root-level `AGENTS.md` before making changes.
- Keep the project frontend-only: do not add dummy backend servers, mock APIs, or unnecessary third-party dependencies.
- Use **Context7 MCP** to look up up-to-date React or Vite documentation when needed.

## 2. Tech Stack & Styling

- Build exclusively with **React**, **Vite**, and **plain CSS** (standard `.css` stylesheets and CSS custom properties in `src/styles/global.css`).
- Do not introduce CSS frameworks or preprocessors unless explicitly requested.
- Maintain the existing **bold, colorful, and responsive design** — vibrant gradients, modern typography, high-contrast surfaces, prominent **Buy Now** buttons, and clean desktop/mobile layouts.

## 3. Organized, Beginner-Friendly Components

- Keep code clean, readable, and beginner-friendly; avoid over-engineering.
- Keep landing page sections modular and well-organized inside `src/components/`, each paired with its own plain CSS file:
  - **Navigation** (`Navbar.jsx` / `Navbar.css`)
  - **Hero** (`Hero.jsx` / `Hero.css`)
  - **Features** (`Features.jsx` / `Features.css`)
  - **Specifications** (`Specifications.jsx` / `Specifications.css`)
  - **Testimonials** (`Testimonials.jsx` / `Testimonials.css`)
  - **Footer** (`Footer.jsx` / `Footer.css`)
- Keep product copy, specifications, and review data centralized in `src/data/productData.js` for easy editing.

## 4. Product Image Sourcing & Licensing

- When new or updated product images are needed, use the connected **Firecrawl MCP** (`firecrawl_search` and `firecrawl_scrape`) to find high-quality images from publicly accessible stock photography sites (such as Unsplash or Pexels).
- **Prefer local assets:** Download selected images into `public/images/` and reference them with local paths (e.g., `/images/hero-headphones.jpg`) so the site never relies on temporary external URLs.
- **Respect licensing:** Only use images with clear free-to-use licenses (exclude paid stock or watermarked images) and keep source attribution up to date in the footer when appropriate.
- **No broken or placeholder images:** Verify every downloaded image file is valid and renders cleanly.

## 5. Verification & Browser Testing

- Run `npm run build` to verify there are no build or bundling errors.
- When **Playwright MCP** is available, launch the dev server and test the rendered site on both **desktop** and **mobile** viewports:
  - Confirm all sections and images load without broken links or console errors.
  - Verify interactive elements (navigation menu toggle, finish selector, and **Buy Now** actions).
  - Check responsive spacing and ensure there is no horizontal overflow.

## 6. Communication & Reporting

- Clearly explain important implementation and design changes made during the task.
- Report image sources, licenses, and MCP tools used when adding or updating media.
- Immediately and transparently report any errors, blocked steps, or failed checks.
