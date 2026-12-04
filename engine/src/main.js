import * as THREE from "three";
import {
  DURATION,
  displayedRPM,
  slowdown,
  rotorAngle,
  currentBeat
} from "./timeline.js";

const sceneCanvas = document.querySelector("#scene");
const hudCanvas = document.querySelector("#hud");
const hud = hudCanvas.getContext("2d");
hud.imageSmoothingEnabled = false;

const renderer = new THREE.WebGLRenderer({
  canvas: sceneCanvas,
  antialias: false,
  preserveDrawingBuffer: true
});

renderer.setPixelRatio(1);
renderer.setSize(180, 320, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color("#1B2140");

const camera = new THREE.PerspectiveCamera(30, 180 / 320, 0.1, 100);
camera.position.set(0, 0.3, 9);
camera.lookAt(0, 0, 0);

scene.add(new THREE.HemisphereLight(0x8794ba, 0x111633, 1.5));

const key = new THREE.DirectionalLight(0xffffff, 3);
key.position.set(-3, 5, 6);
scene.add(key);

function material(colour) {
  return new THREE.MeshToonMaterial({ color: colour });
}

const drill = new THREE.Group();
drill.rotation.set(0.08, -0.18, -0.03);
scene.add(drill);

const yellow = material("#F5C518");
const steel = material("#9DA7B3");
const darkSteel = material("#626A78");
const copper = material("#E0752C");
const red = material("#D7263D");
const blue = material("#2E5BFF");
const green = material("#3FBF6A");
const brass = material("#B8893A");

const body = new THREE.Mesh(
  new THREE.CylinderGeometry(0.72, 0.72, 2.1, 24),
  yellow
);
body.rotation.z = Math.PI / 2;
body.position.set(-0.7, 0.6, 0);
drill.add(body);

const handle = new THREE.Mesh(
  new THREE.BoxGeometry(0.75, 2.5, 0.75),
  yellow
);
handle.position.set(-1.25, -0.85, 0);
handle.rotation.z = -0.12;
drill.add(handle);

const battery = new THREE.Mesh(
  new THREE.BoxGeometry(1.65, 0.55, 1.0),
  darkSteel
);
battery.position.set(-1.1, -2.15, 0);
drill.add(battery);

const batteryLabel = new THREE.Mesh(
  new THREE.BoxGeometry(0.75, 0.3, 1.02),
  green
);
batteryLabel.position.set(-1.1, -2.15, 0);
drill.add(batteryLabel);

const trigger = new THREE.Mesh(
  new THREE.BoxGeometry(0.3, 0.55, 0.35),
  red
);
trigger.position.set(-0.85, -0.25, 0.45);
drill.add(trigger);

const motor = new THREE.Group();
motor.position.set(-0.8, 0.6, 0);
drill.add(motor);

const motorCan = new THREE.Mesh(
  new THREE.CylinderGeometry(0.48, 0.48, 1.05, 24),
  steel
);
motorCan.rotation.z = Math.PI / 2;
motor.add(motorCan);

const rotor = new THREE.Group();
motor.add(rotor);

for (let i = 0; i < 3; i++) {
  const pole = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.62, 0.72),
    i === 0 ? red : i === 1 ? blue : copper
  );
  pole.rotation.x = i * Math.PI * 2 / 3;
  rotor.add(pole);
}

const shaft = new THREE.Mesh(
  new THREE.CylinderGeometry(0.08, 0.08, 3.7, 12),
  steel
);
shaft.rotation.z = Math.PI / 2;
shaft.position.x = 1.45;
rotor.add(shaft);

const gears = new THREE.Group();
gears.position.set(0.25, 0.6, 0);
drill.add(gears);

const ring = new THREE.Mesh(
  new THREE.TorusGeometry(0.56, 0.11, 8, 24),
  darkSteel
);
ring.rotation.y = Math.PI / 2;
gears.add(ring);

const sun = new THREE.Mesh(
  new THREE.CylinderGeometry(0.18, 0.18, 0.28, 12),
  brass
);
sun.rotation.z = Math.PI / 2;
gears.add(sun);

const planets = [];

for (let i = 0; i < 3; i++) {
  const angle = i * Math.PI * 2 / 3;
  const planet = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.25, 12),
    steel
  );
  planet.rotation.z = Math.PI / 2;
  planet.position.set(0, Math.cos(angle) * 0.34, Math.sin(angle) * 0.34);
  gears.add(planet);
  planets.push(planet);
}

const clutch = new THREE.Mesh(
  new THREE.TorusGeometry(0.53, 0.16, 10, 24),
  yellow
);
clutch.rotation.y = Math.PI / 2;
clutch.position.set(0.95, 0.6, 0);
drill.add(clutch);

const chuck = new THREE.Group();
chuck.position.set(1.62, 0.6, 0);
drill.add(chuck);

const chuckBody = new THREE.Mesh(
  new THREE.ConeGeometry(0.45, 0.25, 0.8, 24),
  steel
);
chuckBody.rotation.z = -Math.PI / 2;
chuck.add(chuckBody);

const chuckRing = new THREE.Mesh(
  new THREE.TorusGeometry(0.39, 0.07, 8, 24),
  brass
);
chuckRing.rotation.y = Math.PI / 2;
chuck.add(chuckRing);

const bit = new THREE.Mesh(
  new THREE.CylinderGeometry(0.055, 0.055, 2.0, 8),
  steel
);
bit.rotation.z = Math.PI / 2;
bit.position.x = 1.2;
chuck.add(bit);

const dust = [];
let seed = 7193;

function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

for (let i = 0; i < 32; i++) {
  const particle = new THREE.Mesh(
    new THREE.BoxGeometry(0.015, 0.015, 0.015),
    new THREE.MeshBasicMaterial({ color: "#FFFFFF" })
  );

  particle.userData.x = (random() - 0.5) * 6;
  particle.userData.y = (random() - 0.5) * 10;
  particle.userData.z = (random() - 0.5) * 2;
  particle.userData.speed = 0.08 + random() * 0.15;
  scene.add(particle);
  dust.push(particle);
}

function drawBox(x, y, width, height, fill, stroke = "#0D0F1A") {
  hud.fillStyle = fill;
  hud.fillRect(x, y, width, height);
  hud.strokeStyle = stroke;
  hud.lineWidth = 1;
  hud.strokeRect(x + 0.5, y + 0.5, width - 1, height - 1);
}

function drawText(text, x, y, size, colour = "#0D0F1A", align = "left") {
  hud.font = `bold ${size}px monospace`;
  hud.textAlign = align;
  hud.textBaseline = "middle";
  hud.fillStyle = colour;
  hud.fillText(text, x, y);
}

function drawHUD(t) {
  hud.clearRect(0, 0, 180, 320);

  const beat = currentBeat(t);
  const rpm = displayedRPM(t);
  const s = slowdown(t);

  drawBox(4, 36, 46, 12, "#F5C518");
  drawText(s === 1 ? "REAL SPEED" : `${s}x SLOW`, 7, 42, 5);

  drawBox(55, 36, 66, 12, "#111633");

  const lit = Math.max(1, Math.round(7 * (1 - Math.log2(s) / 10)));

  for (let i = 0; i < 7; i++) {
    hud.fillStyle = i < lit ? "#3FBF6A" : "#343852";
    hud.fillRect(59 + i * 8, 39, 6, 6);
  }

  drawBox(126, 34, 49, 16, "#F2E6C8");
  hud.fillStyle = "#10291C";
  hud.fillRect(140, 37, 31, 10);
  drawText(String(rpm).padStart(5, "0"), 155, 42, 6, "#3FBF6A", "center");

  drawText("@NERVOBRAIN", 126, 54, 4, "#FFFFFF");

  if (beat.kind === "title") {
    drawBox(24, 61, 132, 34, "#F2E6C8");
    drawText("HOW DOES A", 90, 72, 8, "#0D0F1A", "center");
    drawText("DRILL WORK?", 90, 84, 8, "#0D0F1A", "center");
    drawBox(29, 98, 122, 12, "#D7263D");
    drawText(
      "15,360 RPM: FASTER THAN F1",
      90,
      104,
      5,
      "#F2E6C8",
      "center"
    );
  } else {
    drawBox(12, 59, 156, 19, "#F2E6C8");

    if (beat.n) {
      hud.fillStyle = "#D7263D";
      hud.beginPath();
      hud.arc(13, 59, 7, 0, Math.PI * 2);
      hud.fill();
      drawText(String(beat.n), 13, 59, 6, "#FFFFFF", "center");
    }

    drawText(beat.title, 90, 69, 7, "#0D0F1A", "center");
  }
}

function update(t) {
  const angle = rotorAngle(t);

  rotor.rotation.x = angle;
  sun.rotation.x = -angle * 0.25;

  planets.forEach((planet, index) => {
    planet.rotation.x = angle * 0.5 + index;
  });

  chuck.rotation.x = angle * 0.08;
  bit.rotation.y = angle;

  dust.forEach((particle, index) => {
    const data = particle.userData;
    particle.position.x = data.x;
    particle.position.z = data.z;
    particle.position.y =
      ((data.y + t * data.speed + index * 0.02 + 5) % 10) - 5;
  });

  const beat = currentBeat(t);

  drill.position.set(0, -0.2, 0);
  drill.scale.setScalar(1);

  motor.visible = true;
  gears.visible = true;
  clutch.visible = true;
  chuck.visible = true;

  if (beat.kind === "title") {
    drill.scale.setScalar(0.95);
    drill.position.set(-0.15, -0.35, 0);
    camera.position.set(0, 0.3, 9);
  } else if (beat.title.includes("SPINS")) {
    drill.scale.setScalar(1.5);
    drill.position.set(1.0, -0.1, 0);
    camera.position.set(0, 0.3, 7);
  } else if (beat.title.includes("GEARS")) {
    drill.scale.setScalar(1.7);
    drill.position.set(-0.2, -0.1, 0);
    camera.position.set(0, 0.3, 7);
  } else if (beat.title.includes("NUMBERS")) {
    drill.scale.setScalar(1.7);
    drill.position.set(-1.1, -0.1, 0);
    camera.position.set(0, 0.3, 7);
  } else if (beat.title.includes("HOLDS")) {
    drill.scale.setScalar(1.7);
    drill.position.set(-1.8, -0.1, 0);
    camera.position.set(0, 0.3, 7);
  } else if (beat.kind === "assembly") {
    drill.scale.setScalar(0.9);
    motor.position.x = -1.1;
    gears.position.x = 0.25;
    clutch.position.x = 1.25;
    chuck.position.x = 2.1;
  } else {
    motor.position.x = -0.8;
    gears.position.x = 0.25;
    clutch.position.x = 0.95;
    chuck.position.x = 1.62;
  }

  camera.lookAt(0, 0, 0);
  drawHUD(t);
  renderer.render(scene, camera);
}

window.seek = function seek(time) {
  const t = ((time % DURATION) + DURATION) % DURATION;
  update(t);
};

const renderMode = new URLSearchParams(location.search).has("render");

if (renderMode) {
  window.seek(0);
} else {
  const started = performance.now();

  function animate(now) {
    window.seek((now - started) / 1000);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}
