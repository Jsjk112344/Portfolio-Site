# Justin Soon — portfolio

A React/Vite portfolio focused on offensive security, secure systems, and AI tools.
The visual system and portrait assets are adapted from the supplied
`Justin-Soon-Spin-Portfolio.html` reference. The reference file is not a build input.

## Local development

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the Local URL printed by Vite. Routes use browser history; the existing
Vercel rewrite serves the application for direct case-study URLs.

```sh
npm run lint
npm run build
npm run preview -- --host 127.0.0.1
```

## Content and structure

- `src/data/studies.js`: four selected case studies, including public research links.
- `src/data/content.js`: contact details, experience, and earlier project records.
- `src/pages/Notes.jsx`: personal reflections and attributed Daoist excerpts.
- `src/pages/ProjectDetail.jsx`: case-study layout, contents navigation, evidence blocks, and archived project pages.
- `src/components/Avatar.jsx`: pointer and keyboard interaction, portrait flip, static fallback, and reduced-motion handling.
- `src/lib/avatarScene.js`: lazily loaded Three.js scene. Rendering pauses when the pose settles, the portrait leaves the viewport, or the document is hidden.
- `public/design/`: self-hosted fonts, illustrations, portrait, and 3D assets extracted from the supplied mockup. Font licenses are retained here.
- `docs/portfolio-content-evidence.md`: local source mapping and the limits of public claims. This document is not included in the static output.

The main collection is TTP Generator, Ducket, CTF fieldwork, and voice-agent
security. Ringfence is supporting material in the voice-agent collection. Earlier
project URLs remain available through the archive.

## Publication

`npm run build` creates `dist/`. The hosting configuration is unchanged. Local
preview and build checks do not push a commit or publish a deployment.
