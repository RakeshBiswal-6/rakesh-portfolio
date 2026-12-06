# Rakesh Biswal — Interactive 3D Developer & AI/ML Portfolio

An immersive, interactive 3D developer portfolio built for **Rakesh Biswal** (Computer Science & Engineering student at CUPGS, BPUT, Odisha, India) using React 18, Three.js, React Three Fiber, GSAP, Framer Motion, and Tailwind CSS.

---

## Key Features

- **Cinematic Preloader**: Short, skippable (`SKIP INTRO` / `Escape`) loading sequence with animated `RB` monogram and reduced-motion accessibility support.
- **3D WebGL Architecture**:
  - Interactive **Hero Neural Core** (`HeroNeuralCanvas.jsx`) built with React Three Fiber & Drei.
  - Persistent scroll-synchronized **3D Environments** (`ThreeCanvas.jsx`) with full WebGL resource cleanup and mobile optimization.
  - **AI & ML Specialization Lab** (`AILab.jsx` + `NeuralPipeline3D.jsx`) featuring a 5-stage interactive ML pipeline (`Data Input -> Preprocessing -> Model Training -> Evaluation -> Prediction`).
  - **Interactive 3D Tech Module Inspector** (`Interactive3DObject.jsx`) paired with categorized skills and code workstation previews.
- **Project Showcase & Inspector**: Filterable project gallery with bespoke architectural SVG covers, 3D tilt hover interactions, and a detailed modal showing Problem, Solution, Architecture Flow, and Tech Stack.
- **Experience, Education & Certificates**: Verified timeline and interactive full-screen Certificate Viewer (`CertificateModal.jsx`).
- **Creative Visual Lab & 3D Platform Embeds**: Live interactive Flow Field Canvas, Parametric Harmonic Wave modulator, Kinetic 3D Typography specimen, plus a **Spline Scene & Sketchfab Model Embed Studio** (`External3DShowcase.jsx`).
- **Interactive 3D Cyber-Rover World**: Explorable Three.js/R3F arena (`WorldExplorer.jsx` + `Interactive3DWorld.jsx`) with WASD / Arrow keys, click-to-drive, mobile touch D-pad, auto-pilot tour, collectible neural shards, and project beacons.
- **Live GitHub Telemetry**: Real-time public GitHub API integration for `@RakeshBiswal-6` with graceful offline fallback.
- **Real PDF Resume & Contact Dispatch**: Interactive Curriculum Vitae preview with genuine PDF download (`public/assets/Rakesh_Biswal_Resume.pdf`) and validated contact form supporting configurable API endpoints or `mailto:` client dispatch.

---

## Tech Stack

- **Frontend**: React 18, Vite 6, Tailwind CSS, Framer Motion, GSAP
- **3D & WebGL**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Icons & Effects**: Lucide React, Custom Brand SVGs, Canvas Confetti, Optional Web Audio Synthesizer

---

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Create production build
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Customization & Editable Placeholders

All portfolio content, links, and placeholders live in [`src/data/portfolioData.js`](src/data/portfolioData.js):

1. **Portrait Photo**: Place your photo in `public/assets/profile.jpg` and set `personal.profileImage: "./assets/profile.jpg"`.
2. **Official Resume PDF**: Replace `public/assets/Rakesh_Biswal_Resume.pdf` with your latest PDF if desired.
3. **Contact Form API**: Set `personal.contactFormEndpoint` (e.g., Formspree URL) for server-side form submission without opening an email client.
4. **Certificates & Project Demos**: Attach certificate image paths (`imageUrl`), verification links (`verificationUrl`), and specific project repo/demo URLs (`liveUrl`).
5. **3D Platform Profiles & Embeds**: Set `personal.contact.sketchfab`, `artstation`, `behance`, `spline` and `personal.embeds3D.splineSceneUrl` / `sketchfabEmbedUrl`.

---

## Deployment

Compatible with static hosting platforms:
- **Vercel**: Connect the repository, set build command `npm run build` and output directory `dist`.
- **GitHub Pages / Netlify**: Deploy the `dist/` directory (`vite.config.js` already sets `base: './'`).

---

## Owner

- **Name**: Rakesh Biswal
- **Education**: B.Tech in Computer Science & Engineering, CUPGS, BPUT (Rourkela, Odisha, India)
- **Email**: rakeshbiswal6804@gmail.com
- **GitHub**: [@RakeshBiswal-6](https://github.com/RakeshBiswal-6)
- **LinkedIn**: [rakesh-biswal](https://linkedin.com/in/rakesh-biswal)
- **Instagram**: [@rakesh._.biswal](https://www.instagram.com/rakesh._.biswal/)
