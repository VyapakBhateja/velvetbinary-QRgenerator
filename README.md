<div align="center">

# VelvetBinary · QR Studio

**A simple, beautiful QR code designer that runs entirely in your browser.**

Create, customize and export crisp QR codes with stickers, patterns and your choice of colour — no account, backend or subscription required.

[Explore the project](https://github.com/VyapakBhateja/velvetbinary-QRgenerator) · [Report a bug](https://github.com/VyapakBhateja/velvetbinary-QRgenerator/issues)

</div>

---

## ✨ Features

- **Live QR preview** — see your design update as you customize it.
- **Sticker library** — add a small centre mark, or keep your QR code clean.
- **Distinct styles** — square, rounded and circular modules, with decorative heart modules planned as an enhanced renderer.
- **Finder corners** — square, rounded and circular styles.
- **Colour controls** — curated presets and a custom colour picker.
- **Transparent PNG export** — 100, 500, 1,000 or 2,000 px square output.
- **Private by design** — QR generation happens locally in your browser. Nothing is uploaded to a project server.

## 🚀 Getting started

No build tools are required.

1. Clone the repository:
   ```bash
   git clone https://github.com/VyapakBhateja/velvetbinary-QRgenerator.git
   cd velvetbinary-QRgenerator
   ```
2. Open `index.html` in a modern browser, or serve the folder locally:
   ```bash
   python -m http.server 8000
   ```
3. Visit [http://localhost:8000](http://localhost:8000).

The QR rendering library is loaded from jsDelivr. An internet connection is required for the library on first page load.

## 🧰 Built with

- HTML5, CSS3 and vanilla JavaScript
- [QR Code Styling](https://github.com/kozakdenys/qr-code-styling) for QR rendering and image export
- GitHub Pages for static hosting

## 📁 Project structure

```text
.
├── index.html
├── assets/
│   └── stickers/
├── css/
│   ├── styles.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── qr-generator.js
│   ├── sticker-library.js
│   ├── export-manager.js
│   └── validators.js
├── docs/
│   ├── PRODUCT_OVERVIEW.md
│   ├── DEVELOPMENT_ROADMAP.md
│   ├── TECHNICAL_ARCHITECTURE.md
│   ├── UI_UX_GUIDELINES.md
│   ├── QR_RENDERING_AND_EXPORT.md
│   └── DEPLOYMENT.md
└── .github/workflows/deploy.yml
```

## 🗺️ Roadmap

- [x] Project foundation and responsive QR studio interface
- [x] URL and name inputs with live QR preview
- [x] Shape, finder-corner and colour customization
- [x] Sticker overlay support
- [x] Transparent PNG export at four resolutions
- [x] GitHub Pages deployment workflow
- [ ] Custom heart-shaped module renderer
- [ ] Custom sticker upload
- [ ] Expanded, categorized sticker collection
- [ ] Automated browser and QR-scanning test suite

See the [documentation](docs/DEVELOPMENT_ROADMAP.md) for the full implementation plan.

## 🔒 Privacy

The entered URL is encoded into a QR code in the browser. The application does not send it to an application backend, persist it, or track it. The external QR rendering library is downloaded from a CDN.

## 📄 License

No license has been added yet. Until one is chosen, all rights are reserved by the repository owner.
