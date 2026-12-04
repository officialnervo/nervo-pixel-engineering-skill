export const FPS = 30;
export const DURATION = 28;
export const BASE_RPM = 15360;
export const BASE_RPS = BASE_RPM / 60;

export const LADDER = [
  [0.0, 1],
  [1.0, 4],
  [3.0, 32],
  [5.0, 1024],
  [7.0, 256],
  [8.0, 128],
  [12.0, 64],
  [13.0, 32],
  [16.0, 16],
  [18.0, 8],
  [21.0, 4],
  [24.0, 2],
  [26.0, 1],
  [27.0, 1]
];

export const BEATS = [
  { t: 0, kind: "title", title: "HOW DOES A DRILL WORK?" },
  { t: 2, kind: "teaser", title: "TOO FAST TO SEE" },
  { t: 5, kind: "beat", n: 1, title: "WHAT SPINS IT?" },
  { t: 8, kind: "beat", n: 2, title: "WHY GEARS?" },
  { t: 13, kind: "beat", n: 3, title: "WHY THE NUMBERS?" },
  { t: 16, kind: "beat", n: 4, title: "WHAT HOLDS THE BIT?" },
  { t: 18, kind: "assembly", title: "ALL TOGETHER" },
  { t: 21, kind: "beat", n: 5, title: "WHAT POWERS IT?" },
  { t: 23, kind: "payoff", title: "TOO TIGHT? IT SLIPS" },
  { t: 26, kind: "payoff", title: "256 TURNS A SECOND" },
  { t: 27, kind: "title", title: "HOW DOES A DRILL WORK?" }
];

export function slowdown(t) {
  let result = LADDER[0][1];

  for (const [start, value] of LADDER) {
    if (t >= start) result = value;
  }

  return result;
}

export function displayedRPM(t) {
  return Math.round(BASE_RPM / slowdown(t));
}

export function currentBeat(t) {
  let result = BEATS[0];

  for (const beat of BEATS) {
    if (t >= beat.t) result = beat;
  }

  return result;
}

const STEP = 1 / 240;
const TURN_TABLE = [];
let accumulatedTurns = 0;

for (let t = 0; t <= DURATION + STEP; t += STEP) {
  TURN_TABLE.push(accumulatedTurns);
  accumulatedTurns += (BASE_RPS / slowdown(t)) * STEP;
}

export function turns(t) {
  const index = Math.max(
    0,
    Math.min(TURN_TABLE.length - 1, Math.floor(t / STEP))
  );

  return TURN_TABLE[index];
}

export function rotorAngle(t) {
  return turns(t) * Math.PI * 2;
}
