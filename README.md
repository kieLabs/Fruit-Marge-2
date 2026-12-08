# GAMERKie – Fruit Merge 2 (Next.js)

A Next.js 14 wrapper around the existing standalone Canvas game engine. The game engine remains in `public/fruit-merge.html` so its fixed-step physics and rendering run independently from React re-renders.

## Requirements
- Node.js 18.17+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Test
```bash
npm test
```

## Production build
```bash
npm run build
```
Static output is written to `out/`.

## GitHub Pages project site
Build with the repository path:
```bash
NEXT_PUBLIC_BASE_PATH=/Fruit-Merge-2 npm run build
```
Deploy the contents of `out/` using GitHub Actions / Pages artifact deployment. Do not commit `node_modules`, `.next`, or generated `out/` to the source root.

## Architecture
- `app/`: Next.js shell only.
- `public/fruit-merge.html`: self-contained Canvas game and physics engine.
- `tests/`: source smoke checks.

The game is offline-capable and uses local browser storage. No backend or online multiplayer is included.
