# Local Coding Agent Prompt

Open the `nervo-pixel-engineering-skill` folder.

Read these files before changing code:

1. `SKILL.md`
2. `references/STYLE-BIBLE.md`
3. `references/drill-reference-analysis.md`
4. `references/drill-shot-table.csv`
5. `references/frame-manifest.csv`

Open and inspect:

`references/contact-sheets/drill-reference-contact-sheet.png`

The extracted drill frames are the only style reference. Do not request,
copy or bundle `0002.mp4`.

First run:

```text
cd engine
npm install
npm run dev
```

Then improve the engine so that it implements:

- 180x320 internal rendering.
- 720x1280 delivery.
- Nearest-neighbour scaling.
- Three-step toon shading.
- 4x4 Bayer dithering.
- Depth and normal outlines.
- Fixed palette snapping.
- Pale-yellow active-part outline.
- Pixel-aligned Canvas 2D HUD.
- Shared `S(t)` slowdown function.
- Cumulative rotation integration.
- Brushed DC motor.
- Planetary gears.
- Clutch and spring.
- Three-jaw chuck.
- Trigger, board and battery.
- Exploded ALL TOGETHER scene.
- Deterministic particles.
- First/last-frame loop closure.

Do not replace deterministic code with AI video generation.

After implementation, run:

```text
npm run render
python ..\scripts\validate_render.py out.mp4
python ..\scripts\compare_loop.py out.mp4
```

Correct all failures before reporting completion.
