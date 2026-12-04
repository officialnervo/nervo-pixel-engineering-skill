# Nervo Pixel-Engineering Skill

This package contains a reusable local skill for building code-generated
pixel-engineering explainer videos.

## Reference scope

One video was used during packaging:

`0002.mp4`, the drill reference.

The MP4 is not included in this folder or ZIP. The package contains only
extracted PNG frames, a contact sheet and written analysis.

## Contents

```text
SKILL.md
README.md
references/
  STYLE-BIBLE.md
  drill-reference-analysis.md
  drill-shot-table.csv
  frame-manifest.csv
  extracted-frames/
  extracted-frames-180x320/
  contact-sheets/
prompts/
  local-agent-prompt.md
  new-topic-prompt.md
templates/
  new-topic.yaml
engine/
  package.json
  index.html
  src/
  render/
scripts/
  validate_render.py
  compare_loop.py
tests/
  test_skill_contract.py
  evals.json
```

## Run package tests

Open CMD in this folder and run:

```text
python -m unittest discover -s tests -v
```

## Run engine preview

```text
cd engine
npm install
npm run dev
```

Then open:

`http://127.0.0.1:5173`

Stop the server with Ctrl+C.

## Render the starter video

From the engine folder:

```text
npm run render
```

Output:

`engine\out.mp4`

## Validate the output

From the skill root:

```text
python scripts\validate_render.py engine\out.mp4
python scripts\compare_loop.py engine\out.mp4
```

## Use with a local coding agent

Point the agent at this entire folder, then paste the contents of:

`prompts\local-agent-prompt.md`

The included engine is a deterministic working starter. The coding agent
should refine it against the extracted reference frames and implement the
complete post-processing system in SKILL.md.
