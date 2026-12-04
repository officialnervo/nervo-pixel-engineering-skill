---
name: nervo-pixel-engineering-video
description: Create, plan, implement, test and refine code-generated Nervo-style pixel-engineering explainer videos. Use whenever the user mentions a "How does a ___ work?" video, mechanical cutaways, exploded views, pixel or voxel engineering animation, Three.js mechanisms, speed ladders, engineering HUD overlays, or looping vertical explainers. Use the bundled extracted drill frames as the only style reference.
---

# Nervo Pixel-Engineering Video

Create 9:16 engineering explainers that show how a product works through
low-resolution 3D mechanisms, pixel-art rendering, labelled cutaways,
speed readouts and deterministic animation.

## Reference policy

Use exactly one reference:

`references/extracted-frames/`

These frames came from the drill reference `0002.mp4`.

The original MP4 is deliberately excluded. Do not require it, request it,
copy it or place it inside this skill.

Inspect these files before implementing a scene:

1. `references/contact-sheets/drill-reference-contact-sheet.png`
2. `references/frame-manifest.csv`
3. `references/drill-reference-analysis.md`
4. `references/drill-shot-table.csv`
5. `references/STYLE-BIBLE.md`

## Output contract

- Delivery resolution: 720x1280.
- Aspect ratio: 9:16.
- Frame rate: 30 fps.
- Internal render resolution: 180x320.
- Upscaling: nearest neighbour at exactly 4x.
- Default duration: 28 seconds.
- Animation: deterministic and derived entirely from time `t`.
- Loop: last frame must match the first within 0.1% changed pixels.
- Models: code-generated Three.js primitives only.
- No imported 3D models.
- No AI-generated video.
- No antialiasing.
- No motion blur.
- No depth of field.
- No smooth image scaling.

## Rendering system

Build the finished engine in five layers:

1. Render the Three.js scene at 180x320.
2. Render depth and normal information.
3. Apply posterisation, ordered dithering, outlines and palette snapping.
4. Draw the HUD at 180x320 using Canvas 2D and integer coordinates.
5. Composite and upscale to 720x1280 with nearest-neighbour filtering.

Use three light levels per opaque material:

- shadow
- midtone
- lit

Steel and brass may have one additional near-white highlight step.

Use a 4x4 Bayer matrix between adjacent colour steps. Add a dark one-pixel
outline around silhouettes and strong normal/depth discontinuities.

Use pale yellow instead of dark for the outline of the currently explained
component.

## Core palette

| Role | Colour |
|---|---|
| Navy background | `#1B2140` |
| Dark navy | `#111633` |
| Dark outline | `#0D0F1A` |
| Brown workshop wall | `#5A3A22` |
| Orange rings | `#D8732A` |
| Cream labels | `#F2E6C8` |
| Red accent | `#D7263D` |
| Blue accent | `#2E5BFF` |
| Drill yellow | `#F5C518` |
| Gold | `#C9962B` |
| Steel | `#9DA7B3` |
| Copper coil | `#E0752C` |
| Pink winding highlight | `#F27BA8` |
| Green LCD | `#3FBF6A` |
| Brass | `#B8893A` |
| White | `#FFFFFF` |
| Active outline | `#F5E6A0` |

## Shared speed system

Every moving component and HUD readout must derive from one slowdown
function called `S(t)`.

```text
displayed RPM = base RPM / S(t)
displayed cycles per second = base cycles per second / S(t)
mechanism rate = base cycles per second / S(t)
```

For the drill:

```text
base RPM = 15,360
base RPS = 256
slowdown ladder:
1 -> 4 -> 32 -> 1024 -> 256 -> 128 -> 64 -> 32 -> 16 -> 8 -> 4 -> 1
```

Readouts:

```text
15360 -> 3840 -> 480 -> 15 -> 60 -> 120
-> 240 -> 480 -> 960 -> 1920 -> 3840 -> 15360
```

Calculate rotation using the cumulative integral of `baseRPS / S(t)`.
Do not calculate an angle directly from `t / S(t)`, because that creates
visible jumps whenever the slowdown changes.

## Narrative structure

Use the following seven-part format:

1. **Title:** “HOW DOES A ___ WORK?” plus an unusual numerical hook.
2. **Real-speed teaser:** show the contact point moving too fast to read.
3. **Slowdown:** roll the LCD downward while the mechanism becomes visible.
4. **Numbered beats:** explain contact point, drivetrain, motor and power.
5. **All together:** show an exploded or transparent assembly.
6. **Speed payoff:** double the speed back toward reality.
7. **Loop:** restore all props and return to the opening frame.

Keep each teaching beat focused on one question. Start at the business end
and move backward through the mechanism.

## HUD contract

Draw the HUD at 180x320 before upscaling.

Include:

- yellow status tag
- segmented speed gauge
- green LCD counter
- cream educational banner
- red numbered badge
- red subtitle ribbon
- cream part labels
- one-pixel leader lines
- optional force meter
- grey-washed REAL SPEED stamp
- replaceable account watermark

All text must be uppercase, pixel-aligned and drawn at integer coordinates.

## Mechanism contract

Build reusable modules for:

- brushed DC motor
- planetary gear set
- clutch collar and spring
- three-jaw chuck
- shaft and output bit
- trigger
- control board
- battery cells
- particles and contact effects

Construct geometry from boxes, cylinders, tori, lathes and extruded gear
outlines. Keep cylinder segments between 24 and 32 unless a part needs a
visibly faceted profile.

## Workflow

When creating a new video:

1. Read this file and the style reference files.
2. Fill in `templates/new-topic.yaml`.
3. Write the beat table.
4. Establish `BASE_RPM`, `BASE_RPS` and the slowdown ladder.
5. Build the mechanism modules.
6. Add camera keyframes and active-part states.
7. Add the HUD.
8. Render a draft.
9. Run the validation scripts.
10. Compare selected frames against the bundled reference frames.
11. Correct composition, palette, timing and text hierarchy.
12. Confirm loop closure.

## Local coding-agent instructions

A local coding agent should first inspect the skill rather than immediately
rewriting the engine.

Give it this sequence:

1. Read `SKILL.md`.
2. Read `references/STYLE-BIBLE.md`.
3. Read `references/drill-reference-analysis.md`.
4. Open the contact sheet.
5. Run the package tests.
6. Run the engine preview.
7. Improve one subsystem at a time.
8. Preserve deterministic rendering and the shared speed system.
9. Render the full video.
10. Run format and loop validation.

## Acceptance criteria

A finished implementation passes only when:

- The output is 720x1280 at 30 fps.
- The internal scene and HUD use a 180x320 grid.
- The mechanism and HUD share the same slowdown function.
- The teaching sequence follows the reference structure.
- The displayed RPM is mathematically correct.
- The contact point, drivetrain, motor and power source are explained.
- The all-together scene shows mechanical continuity.
- The final frame returns to the opening composition.
- No MP4 is bundled in this skill.
