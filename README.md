# How Does Your Energy Flow?

Digital Illustration 2 final by Zing Johnson. Vite + React + GSAP ScrollTrigger, fully static.

## Run locally
```
npm install
npm run dev        # http://localhost:5173
```

## Build
```
npm run build      # output: dist/
```

## Deploy (free)
1. Push this folder to a GitHub repo (or drag the files into a new repo on github.com).
2. vercel.com → Add New → Project → Import the repo. Vercel detects Vite automatically
   (Build command `npm run build`, Output directory `dist`). Click Deploy.

## Where things live
- `src/content.js`: all site copy (edit text here)
- `src/lib/poses.js`: the figure's poses, faces, chakra / sefirot positions
- `src/lib/meridians.js`: the 12 meridian routes and colors
- `src/scene/layers.jsx`: drawing of every energy layer
- `src/story/timeline.js`: the scroll choreography (camera frames, beats)
- `src/final/Synthesis.jsx`: the layer toggle section
- `public/assets/galaxy.jpg`, `public/assets/torus.jpg`: image assets (swap freely)

Reduced-motion users (or `?reduced` in the URL) get a readable, still, sequential version.
