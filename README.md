# Anuradhapura — The First Great Capital of Sri Lanka

A cinematic digital museum and heritage tourism web application dedicated to the ancient sacred city of Anuradhapura, Sri Lanka.

## Key Features

- **Cinematic Hero Experience**: Fullscreen HTML5 background video (`public/media/videos/hero-anuradhapura.mp4`) with honest browser autoplay audio handling, Sinhala & English editorial typography, glass-reflection bubble & golden particle canvas, and idle-aware automatic downward scrolling.
- **Complete History & Dual Epistemology**: Timeline distinguishing *Mahavamsa* chronicle traditions from radiocarbon and epigraphic archaeology.
- **16 Sacred Destinations & Stupas Dossier**: Dedicated profiles, architectural specifications, GPS coordinates, facts, and playable documentary videos for all 16 sacred places.
- **Ancient Kings Gallery**: Interactive Swiper.js gallery featuring clearly labelled artistic historical reconstructions and royal achievements.
- **Ancient Hydraulic Engineering**: Tissa Wewa, Nuwara Wewa, Basawakkulama, Kala Wewa, and interactive Bisokotuwa sluice schematic.
- **Monasteries, Archaeology, Culture & Modern Anuradhapura**: Mahavihara, Abhayagiri, Jetavana, Moonstones, Guard Stones, Brahmi inscriptions, Poson heritage, and present-day travel guide.
- **Video & Masonry Photo Galleries**: Category-filtered video gallery with fullscreen modal and zoomable photo lightbox.
- **Developer Credit & Direct WhatsApp Contact**: Created by Rusiru Thanuja (`https://wa.me/94707380188`).

## Local Development & Deployment

```bash
# 1. Install dependencies
npm install

# 2. Run unit tests
npx --yes tsx --test src/utils/heritageLogic.test.ts

# 3. Start local development server on port 3000
npm run dev

# 4. Type-check and build production bundle
npm run lint
npm run build

# 5. Preview production build locally
npm run preview
```

Deploy the generated `dist/` folder to any static hosting provider (Cloudflare Pages, Vercel, Netlify, Firebase Hosting, or Nginx). All curated media files under `public/media/` and `src/assets/images/` are bundled cleanly into `dist/`.
