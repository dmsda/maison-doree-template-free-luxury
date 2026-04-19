# Maison Dorée — Luxury UI Architecture

![Maison Dorée Presentation](images/maison-hero-01.jpg)

**Maison Dorée** is a high-end, luxury-minimalist HTML5 web architecture designed for premium brands, bespoke studios, and fine jewelry businesses. Built with a focus on editorial aesthetics, lightning-fast performance, and global accessibility, it transforms standard web layouts into an exclusive digital experience.

## ✨ Features

* **Luxury Asymmetrical Design**: Inspired by high-fashion editorials to present products with premium spacing and elegant typography.
* **Native i18n Translation Engine**: Dynamic Javascript-driven language switching (EN, FR, ZH, ID) with zero page reloads.
* **Technical SEO & Schema Integration**: Out-of-the-box JSON-LD structures for Local Businesses and dynamically updating metadata.
* **Core Web Vitals Optimized**: Lazy-loaded imagery, deferred javascript, and preload directives for flawless FOUT/CLS scores.
* **Glassmorphism Interactions**: Smooth scroll behaviors, intersection observers, and refined CSS UI triggers logic.
* **No Dependencies**: 100% Vanilla HTML, CSS, and Javascript. Clean, scalable, and independent.

---

## 🛠 Technology Stack

* **HTML5**: Semantic tagging (`<main>`, `<article>`, `<section>`), rigorous accessibility (`aria` standards), and SEO hooks.
* **CSS3**: Custom Grid/Flexbox layouts, fluid typography variables, luxury color system (`#0D0D0D`, `#C6A86B`).
* **Vanilla ES6 JavaScript**: IntersectionObservers for fade-ups, DOM manipulation engine for translations, touch-nav state management.

---

## 📂 Project Structure

```text
/maison-doree
 ├── index.html        # Main semantic markup & entry point
 ├── style.css         # Global aesthetics, variables, and media queries
 ├── script.js         # Translation engine, slider logic, and observers
 ├── /images           # Directory for hero banners and product assets
 ├── README.md         # Project documentation
 ├── LICENSE           # Open-source MIT License
 └── CHANGELOG.md      # Version tracking
```

---

## 🚀 Installation & Usage

No complex build tools or bundlers are required.

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/maison-doree.git
   ```
2. **Open the Project**
   Navigate to the directory and run it locally.
   ```bash
   cd maison-doree
   ```
3. **Run Locally**
   You can drag and drop `index.html` straight into your browser, or use a local dev server (Recommended):
   ```bash
   # Using Python
   python3 -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```
   *Visit `http://localhost:8000` in your browser.*

---

## 🌍 Multi-Language Guide (i18n)

The architecture uses a bespoke, lightweight JSON dictionary located at the top of `script.js`.

### 1. How it works
HTML elements are bound to translation keys using the `data-i18n` attribute.
```html
<h1 data-i18n="hero_collection_title">Default Fallback Text</h1>
```
### 2. Updating Translations
Open `script.js` and modify the dictionary map:
```javascript
const translations = {
    en: {
        hero_collection_title: "Lumière"
    },
    es: { // Example of adding a new language (Spanish)
        hero_collection_title: "Luz" 
    }
}
```
### 3. Adding New Language Toggles
If you added `es` (Spanish), simply update the dropdown in `index.html`:
```html
<button data-lang="es" role="menuitem">ES</button>
```

---

## 🔍 Technical SEO Guide

Maison Dorée is structurally wired for indexing bots.

* **Modifying Open Graph / Meta Data**:
  When configuring translations in `script.js`, ensure you edit the `seo_title` and `seo_desc` keys within the JSON dictionary. The Javascript engine automatically propagates these to your `<head>` `<title>` and `<meta name="description">` when users switch languages.
* **Hreflang Configuration**:
  Inside `index.html`'s `<head>`, update the `hreflang` parameter maps to point to your live URL structures (e.g. `https://yourbrand.com/?lang=zh`).
* **Updating Image SEO**:
  Images use `data-i18n-alt="YOUR_KEY"` attributes. When swapping physical assets in the `/images` folder, update the `alt` string mapped in your JS dictionary to guarantee localized indexing.

---

## 🎨 Customization

All primary styling definitions live inside the `:root` pseudo-class in `style.css`.

* **Brand Colors**: To adjust the warm gold to a bespoke rose-gold or platinum, simply modify `--color-gold: #C6A86B;`.
* **Typography**: The template relies on `Cormorant Garamond` (Serif Display) and `DM Sans` (Body). You can hot-swap Google Fonts and update the `--font-display` variables.
* *Note on Chinese Fonts*: `html[lang="zh"]` CSS overrides automatically switch typography to `Noto Serif SC` to prevent baseline breaking for Hanzi characters.

---

## 🌐 Deployment (GitHub Pages)

This architecture is entirely static and primed for immediate deployment.

1. Navigate to **Settings** > **Pages** in your GitHub repository.
2. Under "Build and deployment", select **Deploy from a branch**.
3. Choose the `main` branch and `/ (root)` folder.
4. Click **Save**. Your luxury portal is now live!

Other zero-config drag-and-drop hosts include **Netlify** and **Vercel**.

---

## 🤝 Contributing & Git Workflow

We welcome contributions to perfect this architecture! Please follow standard Git Flow:

### Branching Strategy
* `main` : Production-ready code
* `dev` : Staging integration
* `feature/ui-component` : specific upgrades

### Commit Convention
```bash
git commit -m "feat: integrate dynamic cart module"
git commit -m "style: perfect mobile overflow grid"
git commit -m "docs: enrich translation guidelines"
```

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Elevating the standard of digital luxury.*
