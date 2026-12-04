import unittest
import zipfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class SkillContractTests(unittest.TestCase):

    def test_required_files_exist(self):
        required = [
            "SKILL.md",
            "README.md",
            "references/STYLE-BIBLE.md",
            "references/drill-reference-analysis.md",
            "references/drill-shot-table.csv",
            "references/frame-manifest.csv",
            "references/contact-sheets/drill-reference-contact-sheet.png",
            "prompts/local-agent-prompt.md",
            "prompts/new-topic-prompt.md",
            "templates/new-topic.yaml",
            "engine/package.json",
            "engine/index.html",
            "engine/src/main.js",
            "engine/src/timeline.js",
            "engine/render/render.js",
            "scripts/validate_render.py",
            "scripts/compare_loop.py",
        ]

        for relative_path in required:
            self.assertTrue(
                (ROOT / relative_path).exists(),
                f"Missing required file: {relative_path}"
            )

    def test_reference_frame_count(self):
        frames = list(
            (ROOT / "references" / "extracted-frames").glob("frame-*.png")
        )
        self.assertEqual(len(frames), 17)

    def test_low_resolution_frame_count(self):
        frames = list(
            (ROOT / "references" / "extracted-frames-180x320")
            .glob("frame-*.png")
        )
        self.assertEqual(len(frames), 17)

    def test_no_mp4_in_skill_folder(self):
        mp4_files = list(ROOT.rglob("*.mp4"))
        self.assertEqual(
            mp4_files,
            [],
            f"MP4 files must not be bundled: {mp4_files}"
        )

    def test_skill_mentions_single_reference(self):
        text = (ROOT / "SKILL.md").read_text(encoding="utf-8").lower()
        self.assertIn("exactly one reference", text)
        self.assertIn("0002.mp4", text)

    def test_timeline_uses_required_speed(self):
        text = (
            ROOT / "engine" / "src" / "timeline.js"
        ).read_text(encoding="utf-8")

        self.assertIn("15360", text)
        self.assertIn("1024", text)
        self.assertIn("BASE_RPS", text)


if __name__ == "__main__":
    unittest.main()
