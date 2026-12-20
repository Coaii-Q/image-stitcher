# Image Stitcher

A tiny, fast, browser-only image stitching tool.  
All image processing happens locally in your browser — nothing is uploaded to a server.

> Live demo: `https://image-stitcher.codomain.workers.dev`

## Features

- Horizontal, vertical, and grid stitching
- Adjustable gap, base size, grid columns, and cell size
- Aspect ratio lock and fit modes: contain, stretch, cover
- Background color and transparency (PNG alpha supported)
- Image picker and management dialog with numbered selection order
- Drag-and-drop reordering on desktop
- Preview crop hint for extreme aspect ratios, with a minimum visible scale of 1/4
- Lightbox viewer with zoom, pan, pinch, double-tap reset, and fit/actual size controls
- Pull-down gesture on touch devices to reset preview
- Light / dark / system theme
- PNG export with unique auto-generated filename
- Clear-all confirmation with “don’t ask again” option

## Tech Stack

- Vanilla HTML / CSS / JavaScript
- Vite
- Canvas 2D
- Cloudflare Workers Static Assets

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

### Deployment

- Deployed on Cloudflare Workers with Static Assets.

- Build settings:

- Build command: npm run build

- Deploy command: npx wrangler deploy

- Root directory: repository root

- Static assets directory: configured in wrangler.toml

## Project Structure

```text
.
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
├── public/
│   └── favicon.svg
├── assets/
│   └── examples/
│   └── icons
├── scripts
│   └── copy-offline.mjs
├── vite.config.offline.js
├── wrangler.toml
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
└── LICENSE

```

## License

MIT. See LICENSE.
