# Nervo Pixel-Engineering Style Bible

## Canvas

| Setting | Value |
|---|---|
| Delivery | 720x1280 |
| Internal grid | 180x320 |
| Upscale | 4x nearest neighbour |
| FPS | 30 |
| Default duration | 28 seconds |
| Camera FOV | 30 degrees |
| Antialiasing | Off |
| Motion blur | Off |
| Depth of field | Off |

## Action zones

- Top HUD zone: delivery y=145 to 330.
- Mechanism zone: delivery y=330 to 940.
- Lower watermark/context zone: delivery y=940 to 1000.
- Keep important parts away from platform overlay regions.

## Shading

- Three diffuse light steps per material.
- Optional fourth specular step on metal.
- 4x4 Bayer ordered dither.
- One-pixel silhouette and depth/normal outlines.
- Dark outline: `#0D0F1A`.
- Active outline: `#F5E6A0`.
- Snap final colour to a fixed palette.

## Lighting

- Main directional light from upper-left front.
- Cool or warm fill at approximately 30% of key intensity.
- Low hemisphere ambience.
- Basic or emissive materials for LCD digits, LEDs and hot contact points.

## Camera

- Perspective camera.
- Vertical FOV around 30 degrees.
- Product shown in a three-quarter view.
- One move per shot.
- Push, tilt, orbit or pull-out, not several at once.
- Numbered beats move progressively deeper into the mechanism.
- ALL TOGETHER pulls out.

## Typography

- Uppercase.
- Pixel-aligned.
- Integer positions.
- Large title with the product name in red.
- Cream educational banners.
- Red subtitle ribbons.
- Small cream part labels.
- No antialiased browser text in the finished engine.
- Preferred bitmap-font approximations: Press Start 2P and Silkscreen.

## HUD positions

Delivery coordinates:

| Element | Approximate position |
|---|---|
| Status tag | x=20-180, y=150-185 |
| Gauge | x=220-500, y=155-180 |
| LCD | x=520-700, y=145-190 |
| Beat banner | x=40-680, y=235-290 |
| Subtitle | y=295-325 |
| Watermark | bottom-left or below LCD |
| Action labels | y=330-940 |

Divide by four for internal coordinates.

## Drill speed data

- Base RPM: 15,360.
- Base RPS: 256.
- Deepest slowdown: 1024x.
- Readable minimum: 15 RPM.
- Payoff: “256 TURNS A SECOND”.

## Drill beat sequence

1. WHAT SPINS IT?
2. WHY GEARS?
3. WHY THE NUMBERS?
4. WHAT HOLDS THE BIT?
5. WHAT POWERS IT?
6. ALL TOGETHER.
7. TOO TIGHT? IT SLIPS.
8. 256 TURNS A SECOND.
