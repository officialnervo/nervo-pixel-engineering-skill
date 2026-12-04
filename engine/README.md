# Three.js Starter Engine

This is a deterministic starter, not a finished frame-for-frame replica.

It demonstrates:

- 180x320 WebGL rendering.
- Browser upscaling to 720x1280.
- Primitive drill geometry.
- Shared slowdown function.
- Cumulative rotation.
- Canvas HUD.
- Deterministic particles.
- Offline frame rendering.

## Preview

In Windows CMD:

```text
cd engine
npm install
npm run dev
```

Open:

`http://127.0.0.1:5173`

## Render

Stop the preview with Ctrl+C, then run:

```text
npm run render
```

Output:

`engine/out.mp4`

## Required refinement

A coding agent should add the complete shader pipeline, detailed geometry,
bitmap fonts, camera keyframes, contact effects and exact loop closure
described in `../SKILL.md`.
