import fs from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import puppeteer from "puppeteer";

const FPS = 30;
const DURATION = 28;
const FRAME_COUNT = FPS * DURATION;
const ROOT = process.cwd();
const FRAMES = path.join(ROOT, "frames");
const OUTPUT = path.join(ROOT, "out.mp4");

fs.rmSync(FRAMES, { recursive: true, force: true });
fs.mkdirSync(FRAMES, { recursive: true });

const viteCommand = process.platform === "win32"
  ? path.join(ROOT, "node_modules", ".bin", "vite.cmd")
  : path.join(ROOT, "node_modules", ".bin", "vite");

const server = spawn(
  viteCommand,
  ["--host", "127.0.0.1", "--port", "5173"],
  {
    cwd: ROOT,
    stdio: "inherit",
    shell: process.platform === "win32"
  }
);

function wait(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function waitForServer(url, attempts = 60) {
  for (let i = 0; i < attempts; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // Server is still starting.
    }
    await wait(500);
  }

  throw new Error("Vite did not start on port 5173.");
}

let browser;

try {
  await waitForServer("http://127.0.0.1:5173");

  browser = await puppeteer.launch({
    headless: true,
    args: [
      "--use-gl=angle",
      "--enable-gpu",
      "--no-sandbox"
    ]
  });

  const page = await browser.newPage();

  await page.setViewport({
    width: 720,
    height: 1280,
    deviceScaleFactor: 1
  });

  await page.goto(
    "http://127.0.0.1:5173/?render=1",
    { waitUntil: "networkidle0" }
  );

  for (let frame = 0; frame < FRAME_COUNT; frame++) {
    const time = frame / FPS;

    await page.evaluate(t => {
      window.seek(t);
    }, time);

    const filename = path.join(
      FRAMES,
      `${String(frame).padStart(5, "0")}.png`
    );

    await page.screenshot({
      path: filename,
      clip: {
        x: 0,
        y: 0,
        width: 720,
        height: 1280
      }
    });

    if (frame % 30 === 0) {
      console.log(`Rendered ${frame}/${FRAME_COUNT}`);
    }
  }

  const encode = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-framerate", String(FPS),
      "-i", path.join(FRAMES, "%05d.png"),
      "-c:v", "libx264",
      "-pix_fmt", "yuv420p",
      "-crf", "16",
      "-movflags", "+faststart",
      OUTPUT
    ],
    {
      cwd: ROOT,
      stdio: "inherit",
      shell: false
    }
  );

  if (encode.status !== 0) {
    throw new Error("FFmpeg failed to encode out.mp4.");
  }

  console.log(`Created ${OUTPUT}`);
} finally {
  if (browser) await browser.close();
  server.kill();
}
