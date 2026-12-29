// An approximate 3D model of Avery House, estimated from photos.
// Units are roughly feet. x = left/right, y = up, z = toward the viewer.
// Each build function below lists the objects in one space; viewer3d.js draws them.

const WOOD = "#b8733a", DARK_WOOD = "#5d4037", BEAM = "#8d6a4f", CREAM = "#eee2c8";
const GLASS = "#a9cfdd", FRAME = "#2f3b3d", TILE_ROOF = "#a9563c", ORANGE = "#e5792f";

function chairsAround(m, x, z, radius, count, color, y = 0) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + 0.4;
    const cx = x + Math.cos(a) * radius, cz = z + Math.sin(a) * radius;
    m.box(cx, y + 1.3, cz, 1.4, 0.2, 1.4, color, a);
    m.box(cx, y, cz, 1.1, 1.3, 1.1, color, a);
    m.box(cx + Math.cos(a) * 0.7, y + 1.4, cz + Math.sin(a) * 0.7, 0.2, 1.7, 1.4, color, a);
  }
}

// A handrail from the top of some steps to the bottom. Both points are at floor level.
function handrail(m, top, bottom) {
  const alongX = top[0] !== bottom[0], t = 0.13, color = "#4c6357";
  const end = ([x, y, z]) => [[-t, -t], [t, -t], [t, t], [-t, t]].map(([a, b]) => alongX ? [x, y + a, z + b] : [x + b, y + a, z]);
  const up = ([x, y, z]) => [x, y + 3, z];
  m.solid(end(up(top)), end(up(bottom)), color);
  for (const [x, y, z] of [top, bottom]) m.box(x, y, z, 0.26, 3, 0.26, color);
}

// Light-up sign letters. Each stroke is [x1, y1, x2, y2] in a box 3 wide and 5.5 tall.
const LETTERS = {
  H: [[0.4, 0, 0.4, 5.5], [2.6, 0, 2.6, 5.5], [0.4, 2.75, 2.6, 2.75]],
  A: [[0.3, 0, 1.5, 5.5], [2.7, 0, 1.5, 5.5], [0.8, 1.7, 2.2, 1.7]],
  C: [[2.7, 5.1, 0.4, 5.1], [0.4, 5.5, 0.4, 0], [0.4, 0.4, 2.7, 0.4]],
  K: [[0.4, 0, 0.4, 5.5], [0.4, 2.4, 2.6, 5.3], [0.9, 3, 2.7, 0.2]],
  T: [[0, 5.1, 3, 5.1], [1.5, 0, 1.5, 5.1]],
  E: [[0.4, 0, 0.4, 5.5], [0.4, 5.1, 2.7, 5.1], [0.4, 2.75, 2.3, 2.75], [0.4, 0.4, 2.7, 0.4]],
  O: [[0.4, 0, 0.4, 5.5], [2.6, 0, 2.6, 5.5], [0.4, 5.1, 2.6, 5.1], [0.4, 0.4, 2.6, 0.4]],
  R: [[0.4, 0, 0.4, 5.5], [0.4, 5.1, 2.6, 5.1], [2.6, 5.5, 2.6, 2.5], [0.4, 2.75, 2.6, 2.75], [1.2, 2.75, 2.7, 0]],
  S: [[2.7, 5.1, 0.4, 5.1], [0.4, 5.5, 0.4, 2.75], [0.4, 2.75, 2.6, 2.75], [2.6, 2.75, 2.6, 0], [2.6, 0.4, 0.3, 0.4]],
  U: [[0.4, 0, 0.4, 5.5], [2.6, 0, 2.6, 5.5], [0.4, 0.4, 2.6, 0.4]],
  V: [[0.3, 5.5, 1.5, 0], [2.7, 5.5, 1.5, 0]],
  Y: [[0.3, 5.5, 1.5, 2.75], [2.7, 5.5, 1.5, 2.75], [1.5, 0, 1.5, 2.75]],
};

// Plain lettering on a wall. A size of 1 makes letters 5.5 tall.
function wallSign(m, text, centerX, y, z, size, color) {
  [...text].forEach((letter, i) => {
    if (letter === " ") return;
    const left = centerX + ((i - (text.length - 1) / 2) * 3.9 - 1.5) * size;
    for (const [x1, y1, x2, y2] of LETTERS[letter]) {
      m.beam([left + x1 * size, y + y1 * size, z], [left + x2 * size, y + y2 * size, z], 0.7 * size, color);
    }
  });
}

function lightUpSign(m, text, centerX, z, spacing = 4.2) {
  [...text].forEach((letter, i) => {
    const left = centerX + (i - (text.length - 1) / 2) * spacing - 1.5;
    for (const [x1, y1, x2, y2] of LETTERS[letter]) {
      m.beam([left + x1, y1, z], [left + x2, y2, z], 0.8, "#ffffff");
      const bulbs = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 1.1));
      for (let b = 0; b < bulbs; b++) {
        const t = (b + 0.5) / bulbs;
        m.box(left + x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - 0.17, z + 0.45, 0.34, 0.34, 0.2, "#ffd95e");
      }
    }
  });
}

function buildDiningHall(m) {
  const W = 36, L = 60, EAVES = 22, RIDGE = 30;
  m.floor(0, W, 0, L, 0, "#66807f");
  m.floor(W, W + 5, 0, L, 0, "#5b7372");

  // End wall: paintings, curtained window, projector screen, round window
  m.wallZ(0, W + 5, 0, EAVES, 0, CREAM);
  m.poly([[0, EAVES, 0], [W, EAVES, 0], [W / 2, RIDGE, 0]], CREAM, [W / 2, 20, 20], true);
  for (let i = 0; i < 22; i++) { // curtain folds
    m.box(12.75 + i * 0.5, 0.2, 0.3, 0.5, 11.3, i % 2 ? 0.9 : 0.4, i % 2 ? "#fbf3e4" : "#cdbda6");
  }
  m.box(18, 11.4, 0.4, 12, 0.35, 0.7, "#8f7f6c"); // curtain rod
  m.wallZ(11, 25, 13, 19, 0.3, "#5a6468"); // projector screen: dark border, white middle
  m.wallZ(11.3, 24.7, 13.3, 19, 0.4, "#ffffff");
  m.wallZ(10, 26, 19, 20, 0.5, "#fbf6ea");
  m.disc(18, 25.5, 0.1, 1.4, "#ffffff");
  for (const [x, a, b, c] of [[7, "#c8553d", "#e8a33d", "#3d7a8c"], [29, "#e8a33d", "#f0c869", "#8c3d4f"]]) {
    m.wallZ(x - 2.7, x + 2.7, 4, 9.4, 0.1, "#3b2a20");
    m.wallZ(x - 2.5, x + 2.5, 4.2, 9.2, 0.2, a);
    m.wallZ(x - 1.8, x + 1.2, 5.5, 8.6, 0.3, b);
    m.wallZ(x - 0.6, x + 0.8, 4.2, 6.8, 0.4, c);
  }

  // Left wall: glass doors below, shaded windows above, pilasters between
  m.wallX(0, L, 0, EAVES, 0, CREAM);
  const bays = [6, 18, 30, 42, 54];
  for (const z of bays) {
    m.wallX(z - 3.4, z + 3.4, 0, 8.6, 0.1, FRAME);
    for (const side of [-1.6, 1.6]) {
      for (let row = 0; row < 3; row++) {
        m.wallX(z + side - 1.4, z + side + 1.4, 0.4 + row * 2.7, 2.8 + row * 2.7, 0.2, GLASS);
      }
    }
    for (const side of [-4.2, 4.2]) m.box(0.5, 0, z + side, 0.7, 9.5, 1.3, "#efe9de");
    m.wallX(z - 2.8, z + 2.8, 13, 19, 0.1, "#cfc8b8");
  }

  // Right side: columns with the staircase behind them
  m.wallX(0, L, 0, EAVES, W + 5, CREAM, true);
  for (const z of [0.8, 12, 24, 36, 48, 59.2]) {
    m.box(0.6, 0, z, 1.2, EAVES, 1.6, CREAM);
    m.box(0.7, 0, z, 1.5, 4, 2, "#7b7d74");
    m.box(1.4, 8, z, 0.5, 1.8, 0.8, "#ffc44d");
    m.box(W, 0, z, 1.6, EAVES, 1.8, CREAM);
    m.box(W, 0, z, 2, 4, 2.2, "#7b7d74");
    m.box(W - 1.1, 8, z, 0.5, 1.8, 0.8, "#ffc44d");
  }

  // Stairs climb from near the paintings up to the balcony (floor height 11)
  const STEPS = 18, STEP = 1.1, TOP_OF_STAIRS = 3.5 + STEPS * STEP;
  for (let i = 0; i < STEPS; i++) {
    m.box(W + 2.9, 0, 3.5 + (i + 0.5) * STEP, 4.2, (i + 1) * 11 / STEPS, STEP, i % 2 ? "#4d5f5e" : "#5f7371");
  }
  m.beam([W + 1, 3.6, 3.5], [W + 1, 14, TOP_OF_STAIRS], 0.3, WOOD);

  // Balcony: from the top of the stairs along the right side, then across the kitchen end
  const RAIL = "#4f7168";
  m.box(W + 2.5, 10, (TOP_OF_STAIRS + L) / 2, 5, 1, L - TOP_OF_STAIRS, CREAM);
  m.box(W / 2, 10, 56, W, 1, 8, CREAM);
  m.box(W + 0.2, 14, (TOP_OF_STAIRS + 52.2) / 2, 0.5, 0.3, 52.2 - TOP_OF_STAIRS, WOOD);
  for (let z = TOP_OF_STAIRS + 0.2; z < 52.2; z += 1.25) m.box(W + 0.2, 11, z, 0.15, 3, 0.15, RAIL);
  m.box(W / 2, 14, 52.2, W, 0.3, 0.5, WOOD);
  for (let x = 0.5; x < W; x += 1.25) m.box(x, 11, 52.2, 0.15, 3, 0.15, RAIL);
  for (const x of [12.75, 23.25]) m.box(x, 0, 52.6, 1.3, EAVES - 1.5, 1.3, CREAM);

  // Roof beams and lanterns (the "Roof beams" button hides this group)
  m.group("beams");
  for (const z of [12, 24, 36, 48]) {
    m.beam([0, EAVES - 1, z], [W, EAVES - 1, z], 1.1, BEAM);
    m.beam([0, EAVES, z], [W / 2, RIDGE, z], 0.9, BEAM);
    m.beam([W, EAVES, z], [W / 2, RIDGE, z], 0.9, BEAM);
    for (const x of [W * 0.28, W * 0.72]) {
      m.beam([x, EAVES - 1, z], [x, EAVES + 4.2, z], 0.7, BEAM);
      m.beam([x, EAVES - 0.5, z], [W / 2, RIDGE - 0.6, z], 0.6, BEAM);
    }
    for (const x of [2.5, 10, 26, 33.5]) {
      m.box(x, EAVES - 3, z, 0.4, 1.6, 0.4, "#4f7168");
      m.box(x, EAVES - 4.6, z, 0.9, 1.7, 0.9, "#ffc44d");
    }
  }
  m.group("");

  // Under the balcony, from the courtyard side: double doors to the fireplace room,
  // a rounded counter between the columns, and doors to the kitchen
  for (const door of [6.4, 27.4]) {
    m.box(door, 0, L - 0.2, 6.6, 7.6, 0.5, "#8d7b62");
    for (const side of [-1.5, 1.5]) m.box(door + side, 0, L - 0.4, 2.8, 7.2, 0.5, "#efe3cd");
  }
  const counter = (x, z, length, turn) => {
    m.box(x, 0, z, length, 4.2, 0.6, "#5c6660", turn);
    m.box(x, 4.2, z, length, 0.3, 1.2, WOOD, turn);
  };
  counter(20.2, 55.2, 5.6, 0);
  const ARC = 6, RADIUS = 3.8;
  for (let i = 0; i < ARC; i++) {
    const a = Math.PI + ((i + 0.5) / ARC) * (Math.PI / 2);
    counter(17.5 + RADIUS * Math.cos(a), 59 + RADIUS * Math.sin(a), (RADIUS * Math.PI) / 2 / ARC + 0.2, a + Math.PI / 2);
  }
  m.cylinder(16.2, 0, 58, 0.8, 1, 2.8, "#3d4a4d"); // trash can
  m.box(20.4, 0, 58.7, 4.4, 3, 2.2, "#aeb8bb"); // dish drop

  // Speakers by the end wall
  for (const x of [4.5, 30.5]) {
    m.box(x, 0, 4.5, 0.3, 3.6, 0.3, "#222222");
    m.box(x, 3.4, 4.5, 1.7, 3, 1.5, "#222222");
  }

  // Tables, from a description, so the numbers are approximate
  const TOP = "#cf8a4b";
  const roundTable = (x, z, radius, chairs) => {
    m.cylinder(x, 0, z, 0.5, 0.5, 2.2, WOOD);
    m.cylinder(x, 2.2, z, radius, radius, 0.25, TOP);
    chairsAround(m, x, z, radius + 0.9, chairs, WOOD);
  };
  // `facing` is 1 or -1: which way along z (or x, if `sideways`) the chair's back is
  const chair = (x, z, facing, sideways) => {
    m.box(x, 0, z, 1.1, 1.3, 1.1, WOOD);
    m.box(x, 1.3, z, 1.4, 0.2, 1.4, WOOD);
    if (sideways) m.box(x + facing * 0.6, 1.4, z, 0.2, 1.7, 1.4, WOOD);
    else m.box(x, 1.4, z + facing * 0.6, 1.4, 1.7, 0.2, WOOD);
  };
  for (const z of [18, 30.5, 43]) roundTable(18, z, 3.5, 8); // three big ones down the middle
  for (const x of [6, 30]) for (const z of [15, 23.5, 32, 40.5, 48.5]) roundTable(x, z, 1.9, 4); // along both sides
  m.box(18, 2.2, 7, 20, 0.25, 2.6, TOP); // long table at the end
  for (const x of [9.5, 14, 22, 26.5]) m.box(x, 0, 7, 0.5, 2.2, 1.8, WOOD);
  for (let x = 9.5; x <= 27; x += 2.4) for (const side of [-1, 1]) chair(x, 7 + side * 2.2, side);
  for (const z of [29, 36.5, 44]) { // rectangular tables under the balcony, behind the columns
    m.box(W + 2.8, 2.2, z, 1.9, 0.25, 5, TOP);
    for (const end of [-2, 2]) m.box(W + 2.8, 0, z + end, 1.2, 2.2, 0.4, WOOD);
    for (const side of [-1, 1]) for (const along of [-1.2, 1.2]) chair(W + 2.8 + side * 1.55, z + along, side, true);
  }
}

function buildCourtyard(m) {
  const W = 64, D = 50, UP = 2; // the dining hall and library sides are a couple of feet higher
  const PAVING = "#c9c0b1", LOWER = "#aba18f", WALL = "#ecdcc0";
  const stepColor = (i) => i % 2 ? "#efe6d3" : "#8d8374", stepHeight = (i) => UP - (i + 1) * 0.5;
  m.floor(24, W + 8, -8, D, 0, LOWER);

  // Dining hall side: a thin ramp runs lengthwise between two sets of steps. It climbs from
  // the arches (z = 45) to the tree (z = 16), so the steps beside it taper off along the way.
  const RAMP = "#e0d2b0", rampHeight = (z) => Math.min(UP, Math.max(0, UP * (45 - z) / 29));
  const slope = (x0, x1, z0, z1, color) => {
    const [y0, y1] = [rampHeight(z0), Math.max(0.03, rampHeight(z1))];
    m.solid([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], [[x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1]], color);
  };
  m.box(10, 0, 21, 20, UP, 58, PAVING);
  m.box(22.25, 0, 4, 4.5, UP, 24, PAVING);
  m.box(26.5, 0, 14.75, 4, UP, 2.5, PAVING);
  slope(24.5, 28.5, 16, 45, RAMP);
  for (let i = 0; i < 3; i++) {
    const height = stepHeight(i), meets = 45 - 14.5 * height; // where the ramp is as high as this step
    const down = 28.5 + i * 1.5, up = 20 + i * 1.5;
    m.box(down + 0.75, 0, (13.5 + meets) / 2, 1.5, height, meets - 13.5, stepColor(i)); // from the ramp down to the middle
    slope(down, down + 1.5, meets, 45, LOWER);
    m.box(up + 0.75, 0, (meets + D) / 2, 1.5, height, D - meets, stepColor(i)); // from the ramp up to the dining hall
    slope(up, up + 1.5, 16, meets, PAVING);
  }
  m.box(22.25, 0, 41, 4.5, UP, 2.5, "#cdbfa6"); // block in the middle of the steps
  for (const z of [15, 19.5]) handrail(m, [28, rampHeight(z), z], [33.5, 0, z]);
  for (const z of [45.2, 48.6]) handrail(m, [19, UP, z], [25, 0, z]);

  // Library side: a raised walkway. Its steps wrap around the corner to the tree,
  // and another short set goes down toward the arches.
  m.box(67.5, 0, 16.25, 9, UP, 48.5, PAVING);
  for (let i = 0; i < 3; i++) {
    const edge = 63 - i * 1.5;
    m.box((42 + edge) / 2, 0, 0.75 + i * 1.5, edge - 42, stepHeight(i), 1.5, stepColor(i));
    m.box(edge - 0.75, 0, 17 + i * 0.75, 1.5, stepHeight(i), 34 - i * 1.5, stepColor(i));
    m.box(67.5, 0, 41.25 + i * 1.5, 9, stepHeight(i), 1.5, stepColor(i));
  }
  for (const z of [5.5, 8]) handrail(m, [63.5, UP, z], [57.5, 0, z]);
  for (const x of [63.4, 71.4]) handrail(m, [x, UP, 40], [x, 0, 45.5]);
  for (const z of [11, 23]) { // potted plants on blocks that split up the steps
    m.box(60.7, 0, z, 4.6, UP, 3, "#cdbfa6");
    m.cylinder(60.7, UP, z, 0.8, 1.2, 1.7, "#b5603a", 12);
    m.sphere(60.7, UP + 2.7, z, 1.5, "#7f9a68");
  }
  for (const [x, z, size] of [[60.5, 36, 2.1], [60, 39.5, 2.3], [60.5, 43, 2]]) m.sphere(x, 1.2, z, size, "#5f8f4e");
  for (const [x, z] of [[37, 20], [44, 32], [54, 20], [37, 44], [54, 42]]) m.box(x, 0, z, 3, 0.06, 3, "#b7573f");
  for (const [x, z] of [[13, 11], [14.5, 27.5], [13, 45]]) m.box(x, UP, z, 3, 0.06, 3, "#b7573f");

  // Planter and tree
  m.box(32, 0, 8, 20, UP, 11, "#cdbfa6");
  m.box(32, UP, 8, 18.6, 0.1, 9.6, "#7a5a45");
  m.cylinder(34, UP, 9, 1.2, 0.9, 10, "#5b4a3e");
  m.beam([34, 11, 9], [28, 17, 11], 0.8, "#5b4a3e");
  m.beam([34, 11, 9], [40, 17, 8], 0.8, "#5b4a3e");
  for (const [x, y, z, r] of [[34, 21, 9, 8], [26.5, 18, 11, 6], [41.5, 18, 9, 6.2], [33, 18, 15, 6], [35, 25, 7, 5.5]]) {
    m.sphere(x, y, z, r, "#5f8f4e");
  }

  // Covered walkway behind the tree
  m.box(38, 0, -9, 52, 11, 2, WALL);
  m.box(32, 0, -4, 64, UP, 8, PAVING);
  for (const x of [46, 58]) { // metal gates to the right of the tree
    m.box(x, UP, -7.9, 7, 8, 0.2, "#93ad84");
    m.box(x, UP + 7.8, -7.6, 7.2, 0.3, 0.3, FRAME);
    m.box(x, UP + 3.6, -7.6, 7.2, 0.3, 0.3, FRAME);
    for (let i = -3.5; i <= 3.5; i += 0.7) m.box(x + i, UP, -7.6, 0.18, 8, 0.25, FRAME);
  }
  for (const x of [24.5, 38.5]) {
    m.box(x, UP, -7.9, 6, 7, 0.3, FRAME);
    for (const s of [-1.45, 1.45]) m.box(x + s, UP + 0.4, -7.7, 2.5, 6.2, 0.2, GLASS);
  }
  for (const x of [15, 28, 41, 54]) {
    for (const s of [-0.9, 0.9]) m.cylinder(x + s, UP, -0.8, 0.55, 0.5, 8, "#e0c596");
  }
  m.slab([[12, 10.2, 0.8], [W, 10.2, 0.8], [W, 13.5, -10], [12, 13.5, -10]], 0.5, TILE_ROOF);

  // Doors to the fireplace room, on a slanted wall that cuts across the back left corner.
  // Above them are a balcony opening and a second-floor window.
  const SLANT = -Math.PI / 4;
  const slanted = (along, out, y, w, h, d, color) =>
    m.box(6 + (along + out) * Math.SQRT1_2, y, -2 + (out - along) * Math.SQRT1_2, w, h, d, color, SLANT);
  const corner = (y) => [[0, y, 4], [12, y, -8], [12, y, -10], [0, y, -10]];
  m.solid(corner(0), corner(UP + 0.08), "#7f8078");
  slanted(0, -0.3, UP, 17, 10, 0.6, WALL);
  slanted(0, 0.1, UP, 8, 7.6, 0.3, FRAME);
  for (const s of [-1.95, 1.95]) slanted(s, 0.3, UP + 0.4, 3.5, 6.8, 0.2, GLASS);
  m.group("upstairs"); // the "Upper floor" button hides this group
  slanted(0, -0.3, UP + 10, 17, 11, 0.6, WALL);
  slanted(0, 0.1, 14, 8, 6, 0.3, FRAME);
  slanted(0, 0.3, 14.3, 7.4, 5.4, 0.2, "#e9c98c");
  slanted(0, 0.9, 17, 8, 0.25, 0.25, FRAME);
  for (let i = -4; i <= 4; i += 0.8) slanted(i, 0.9, 14, 0.15, 3, 0.15, FRAME);
  m.box(19, 12, -10.3, 14, 11, 0.6, WALL);
  m.box(19, 15, -9.9, 4.4, 5.5, 0.3, FRAME);
  m.box(19, 15.3, -9.7, 3.8, 4.9, 0.2, "#f3d48a");
  m.group("");

  // Building on the right, with its own covered walkway. The library is on the ground
  // floor, from z = -2 to 38 (see buildLibrary). The dorms above it are left out.
  // It all sits on the higher level.
  const EAST = W + 32, MIDDLE = W + 20;
  m.box(MIDDLE, 0, 20, 24, UP, 60, WALL);
  m.move = ([x, y, z]) => [x, y + UP, z];
  m.box(MIDDLE, 0, -6, 24, 12, 8, WALL);
  m.box(MIDDLE, 0, 44, 24, 0.5, 12, WALL); // the rest is in "libraryWalls" below
  m.box(W + 8.3, 0, 18, 0.6, 12, 40, WALL);
  for (const z of [3, 13, 23, 33]) {
    m.box(W + 8.3, 0, z, 1, 7.5, 6, FRAME);
    for (const s of [-1.45, 1.45]) m.box(W + 8.3, 0.4, z + s, 1.3, 6.7, 2.5, "#f3d48a");
  }
  m.group("libraryWalls"); // the "Library walls" button hides this group
  m.box(MIDDLE, 0.5, 44, 24, 11.5, 12, WALL);
  m.wallX(-2, 38, 0, 12, EAST, WALL);
  m.group("");
  m.move = null;
  for (const z of [-2, 8, 18, 28, 38]) {
    for (const s of [-0.9, 0.9]) m.cylinder(W + 0.8, UP, z + s, 0.55, 0.5, 8, "#e0c596");
  }
  m.slab([[W - 0.8, 10.2, 0], [W - 0.8, 10.2, 40], [W + 8, 13.5, 40], [W + 8, 13.5, 0]], 0.5, TILE_ROOF);

  // Outside of the dining hall wall, with its glass doors and upper windows
  m.wallX(-10, 50, UP, 24, 0, WALL);
  for (const z of [8, 20, 32, 44]) {
    m.wallX(z - 3.2, z + 3.2, UP, UP + 8, 0.1, FRAME);
    for (const s of [-1.55, 1.55]) m.wallX(z + s - 1.35, z + s + 1.35, UP + 0.4, UP + 7.6, 0.2, "#f3d48a");
    m.wallX(z - 2.8, z + 2.8, 14, 20, 0.1, GLASS);
  }

  // Covered walkway along that wall, like the one by the library
  for (const z of [10, 20, 30, 40, 48.4]) {
    for (const s of [-0.9, 0.9]) m.cylinder(8.2, UP, z + s, 0.55, 0.5, 8, "#e0c596");
  }
  m.slab([[9.6, 10.2, 5], [9.6, 10.2, 49.8], [0.3, 13.5, 49.8], [0.3, 13.5, 5]], 0.5, TILE_ROOF);

  // Covered hall: arches to the courtyard on one side and Moore Walk on the other.
  // On the right it continues past the library building, which has windows there.
  const OUT = D + 14, END = W + 18, LEFT = -41;
  m.floor(LEFT, END, D, OUT, 0.05, "#9c4b38");
  m.arcade(0, W + 8, D, D + 2.5, 15, 7, "#f3e8d3");
  m.arcade(0, END, OUT - 2.5, OUT, 15, 8, "#f3e8d3");
  m.group("libraryWalls");
  for (const x of [W + 11, W + 15]) m.wallZ(x - 1.2, x + 1.2, 4, 9, D + 0.1, FRAME);
  m.group("");
  for (let i = 0; i < 7; i++) { // the middle arch and the one by the library are open; the others have a ledge
    if (i !== 3 && i !== 6) m.box((i + 0.5) * (W + 8) / 7, 0, D + 1.25, 6.9, 2.8, 1.6, "#e2d2b4");
  }
  for (let i = 1; i < 8; i++) m.box(i * 10.25, 7, OUT - 2.8, 0.9, 1.8, 0.5, "#ffc44d"); // wall lights
  m.group("hallRoof"); // the "Hall roof" button hides this group
  m.box(END / 2 - 10.25, 13.6, D + 7, END + 20.5, 0.8, 9, "#d9cbb0");
  m.box(LEFT + 10.25, 18.6, D + 7, 20.5, 0.8, 12, "#d9cbb0");
  for (let i = -1; i < 8; i++) m.box(i * 10.25, 12.6, D + 7, 1.2, 1, 9, "#e8dcc4");
  m.group("");

  // The covered hall continues in front of the dining hall, past its curtained window,
  // and ends at a taller block with the Avery House sign over its opening
  m.group("hallFront"); // the "Hall by dining hall" button hides this group
  const BLOCK = LEFT + 20.5, SIGN = LEFT + 10;
  m.arcade(BLOCK, 0, OUT - 2.5, OUT, 15, 2, "#f3e8d3");
  m.box(LEFT / 2, 0, D + 0.4, -LEFT, 15, 0.6, WALL);
  m.box(-18, 3, D + 0.8, 13, 8, 0.3, FRAME);
  for (let i = 0; i < 12; i++) m.box(-23.5 + i, 3.4, D + 1, 0.94, 7.2, i % 2 ? 0.4 : 0.2, i % 2 ? "#fbf3e4" : "#cdbda6");
  for (const x of [-15.4, -5.1]) m.box(x, 7, D + 0.9, 0.9, 1.8, 0.5, "#ffc44d");
  m.box(LEFT + 0.4, 0, D + 7, 0.8, 20, 14, WALL);
  m.box(BLOCK, 15, D + 7, 0.8, 5, 14, WALL);
  m.box(LEFT + 1.5, 0, OUT - 0.5, 3, 20, 3, WALL);
  m.box(BLOCK - 1.75, 0, OUT - 0.5, 3.5, 20, 3, WALL);
  m.box(SIGN, 10, OUT - 0.5, 14, 10, 3, WALL);
  m.box(SIGN, 10, OUT + 1.05, 14, 2.6, 0.2, "#cdbfa6");
  wallSign(m, "AVERY HOUSE", SIGN, 10.4, OUT + 1.25, 0.32, "#4a3529");
  m.group("");

  // Moore Walk: a wide brick path with grass, trees, and lamps
  m.floor(END, EAST, D, OUT, 0, "#87a869");
  m.floor(LEFT, EAST, OUT, OUT + 5, 0, "#a5604f");
  m.floor(LEFT, EAST, OUT + 5, OUT + 8, 0, "#87a869");
  m.floor(LEFT, EAST, OUT + 8, OUT + 22, 0, "#a5604f");
  m.floor(LEFT, EAST, OUT + 22, OUT + 29, 0, "#87a869");
  for (let x = LEFT + 10; x < EAST; x += 10.25) m.box(x, 0, OUT + 6.5, 5, 1.2, 1.8, "#5f8f4e"); // rose bushes
  for (const x of [-26, 14, 41, 68]) {
    m.cylinder(x, 0, OUT + 23.5, 0.3, 0.2, 9, FRAME, 8);
    m.sphere(x, 9.6, OUT + 23.5, 0.9, "#ffd873");
  }
  for (const [x, z] of [[-37, 26], [-12, 26], [4, 26], [27, 26], [55, 26], [79, 26]]) {
    m.cylinder(x, 0, OUT + z, 0.6, 0.4, 5, "#5b4a3e", 8);
    m.sphere(x, 7.5, OUT + z, 3.6, "#6f9a5b");
  }

  // Light-up letters, set up for Hacktech in front of the arches with ledges
  m.group("event"); // the "Hacktech letters" button hides this group
  lightUpSign(m, "HACKTECH", 58, OUT + 2.8);
  m.group("");

  // Tables and umbrellas (the last two are on the higher, dining hall side)
  for (const [x, z, y = 0] of [[40, 25], [52, 14], [52, 28], [40, 40], [52, 41], [14.5, 19, UP], [14.5, 36, UP]]) {
    m.cylinder(x, y, z, 0.3, 0.3, 2.3, DARK_WOOD);
    m.cylinder(x, y + 2.3, z, 2.1, 2.1, 0.2, "#7a5748");
    m.cylinder(x, y + 2.5, z, 0.12, 0.12, 5, DARK_WOOD);
    m.cylinder(x, y + 7, z, 4.2, 0.1, 1.6, ORANGE, 8);
    chairsAround(m, x, z, 3, 4, DARK_WOOD, y);
  }
}

// Avery Library: bookcases at one end, doors to the courtyard, two long tables
// along the wall opposite the doors, and four strips of tables across the room.
// Based on Caltech Dining's photo and room diagram, and Avery's 2026 rotation video.
function buildLibrary(m) {
  const LEFT = 72.6, RIGHT = 96, NORTH = -2, CENTER = 84.5, SHELF = "#b5652f", WHITE = "#fbf6ea";
  m.floor(LEFT, RIGHT, NORTH, 38, 0.06, "#59655f");
  m.wallX(NORTH, 38, 0, 12, RIGHT - 0.1, CREAM, true);
  m.wallZ(LEFT, RIGHT, 0, 12, NORTH + 0.05, CREAM);

  // Portrait above a shelf, between bookcases
  m.box(CENTER, 0, NORTH + 0.6, 5, 11, 1, WHITE);
  m.box(CENTER, 4, NORTH + 1.4, 5, 0.4, 1, WOOD);
  m.box(CENTER, 5.4, NORTH + 1.2, 2.8, 3.6, 0.3, WOOD);
  m.box(CENTER, 5.8, NORTH + 1.4, 2.1, 2.8, 0.2, "#2b3440");
  for (const side of [-1, 1]) {
    m.box(CENTER + side * 7, 0, NORTH + 0.9, 9, 9.5, 1.6, SHELF);
    for (const col of [4.6, 7.6]) { // glass doors above, cabinets below
      const x = CENTER + side * col;
      m.box(x, 0.4, NORTH + 1.75, 2.7, 2.2, 0.15, "#a65a2a");
      [3, 5, 7].forEach((y, i) => {
        m.box(x, y, NORTH + 1.75, 2.6, 1.8, 0.15, "#4a2f22");
        m.box(x, y, NORTH + 1.85, 2.2, 1.3, 0.15, ["#6f8791", "#d9cfae", "#a8564a"][i]);
      });
    }
  }
  m.box(RIGHT - 0.9, 0, 2.2, 1.6, 9, 5, SHELF); // open shelves in the corner
  for (const y of [3, 5, 7]) m.box(RIGHT - 1.7, y, 2.2, 0.2, 1.6, 4.4, "#5a3826");

  // Podium, wood trim along the right wall, and curtains by the last two doors
  m.box(CENTER, 0, 4, 2.6, 4, 1.8, "#9a3b22");
  m.box(RIGHT - 0.3, 0, 21.4, 0.4, 2.8, 33, SHELF);
  for (const z of [19, 27, 29, 37]) m.box(LEFT + 0.7, 0.2, z, 0.5, 9, 1.8, "#f0ead9");
  m.box(CENTER, 10.6, 2, 9, 0.6, 0.6, WHITE); // rolled-up projector screen

  // Display case on the right wall
  m.box(RIGHT - 0.7, 3.2, 12, 1, 4.6, 9, WOOD);
  for (const z of [9.9, 14.1]) m.box(RIGHT - 1.2, 3.6, z, 0.2, 3.8, 3.8, GLASS);

  // Everyday tables, as described by a resident (they get pushed back for events):
  // two long ones end to end, centered along the far wall, and four strips running across the room
  const TOP = "#c98a45", LEG = "#a86d34", CHAIR = "#7a3527";
  for (const z of [13.05, 22.95]) {
    m.box(94, 2.4, z, 2.8, 0.3, 9.7, TOP);
    for (const a of [-1.1, 1.1]) for (const b of [-4.5, 4.5]) m.box(94 + a, 0, z + b, 0.4, 2.4, 0.4, LEG);
    for (const row of [-3.6, -1.2, 1.2, 3.6]) {
      m.box(91.9, 1.4, z + row, 1.4, 0.2, 1.4, CHAIR);
      m.box(91.9, 0, z + row, 1.1, 1.4, 1.1, CHAIR);
      m.box(91.2, 1.5, z + row, 0.2, 1.7, 1.4, CHAIR);
    }
  }
  for (const z of [10, 17.5, 25, 32.5]) {
    m.box(82, 2.4, z, 13, 0.3, 3, TOP);
    for (const a of [-6.1, 0, 6.1]) for (const b of [-1.1, 1.1]) m.box(82 + a, 0, z + b, 0.4, 2.4, 0.4, LEG);
    for (const side of [-1, 1]) for (const a of [-4.8, -1.6, 1.6, 4.8]) {
      m.box(82 + a, 1.4, z + side * 2.3, 1.4, 0.2, 1.4, CHAIR);
      m.box(82 + a, 0, z + side * 2.3, 1.1, 1.4, 1.1, CHAIR);
      m.box(82 + a, 1.5, z + side * 3, 1.4, 1.7, 0.2, CHAIR);
    }
  }
}

// Kitchen, from photos and a hand-drawn plan, so sizes are guesses. You walk in from
// the foyer. The open kitchen runs behind the fireplace room, a skinny hall at its far end
// leads to the dining hall, and the inside kitchen is at the back. Walls are cut low to see in.
function buildKitchen(m) {
  const UP = 2, LEFT = -36, RIGHT = 32, WALL = "#ecdcc0", FLOOR = "#c4c3bb";
  const STEEL = "#aeb8bb", DARK = "#3b4548", FRIDGE = "#d5dee1", TOP = "#e4e2da", GREEN = "#2f4a40";
  const wall = (x0, x1, z0, z1) => m.box((x0 + x1) / 2, UP, (z0 + z1) / 2, x1 - x0, 4.5, z1 - z0, WALL);
  const counter = (x, z, w, d) => {
    m.box(x, UP, z, w, 3, d, STEEL);
    m.box(x, UP + 3, z, w + 0.4, 0.25, d + 0.4, TOP);
  };
  m.box(-30, 0, -20, 12, UP, 20, FLOOR); // skinny hall
  m.box(-4.5, 0, -38, 63, UP, 16, FLOOR); // open kitchen
  m.box(-2, 0, -62, 68, UP, 32, FLOOR); // inside kitchen
  m.box(12, 0, -81, 40, UP, 6, FLOOR); // the fridges and part of storage go back farther
  m.box(-39.5, 0, -52.5, 7, UP, 8, FLOOR); // cleaning supplies
  m.box(35, 0, -50, 6, UP, 8, FLOOR); // dishwasher

  // Outside walls, with a side door above the cleaning supplies
  wall(LEFT - 0.6, LEFT, -49, -10);
  wall(LEFT, -30.7, -10.6, -10);
  wall(LEFT - 0.6, LEFT, -78, -64);
  wall(LEFT - 0.6, LEFT, -58, -56);
  wall(-43, LEFT, -56.6, -56);
  wall(-43, LEFT, -49, -48.4);
  wall(-43.6, -43, -56.6, -48.4);
  wall(LEFT - 0.6, -8, -78.6, -78);
  wall(-8.6, -8, -84, -78.6);
  wall(-8.6, RIGHT + 0.6, -84.6, -84);
  wall(RIGHT, RIGHT + 0.6, -84, -54);
  wall(RIGHT, 38, -54.6, -54);
  wall(38, 38.6, -54.6, -45.4);
  wall(27, 38, -46, -45.4);
  wall(27, 27.6, -46, -30);

  // Between the hall and the fireplace room, behind the dish drop: not mapped, so filled in
  m.box(-18, 0, -20, 12, UP + 4.5, 20, WALL);

  // Skinny hall to the dining hall: drinks on one side, bagels and jam on the other
  for (const [z, color] of [[-26, "#c62828"], [-22.5, "#e0a13a"], [-19, DARK]]) m.box(-35, UP + 3.25, z, 1.4, 2.4, 2.8, color);
  counter(-25.1, -20, 2, 15);
  for (const z of [-25, -22, -19, -16]) m.box(-25.1, UP + 3.25, z, 1.3, 0.6, 1.8, "#d9a65c");

  // Open kitchen: salad bar along the front wall and hot bar across from it. Both are curved,
  // with a tray rail in front (on the `side` people walk along) and a glass cover on top.
  const curvedBar = (x0, x1, curve, side, food) => {
    const COUNT = 12, at = (i) => [x0 + ((x1 - x0) * i) / COUNT, curve(i / COUNT)];
    for (let i = 0; i < COUNT; i++) {
      const [ax, az] = at(i), [bx, bz] = at(i + 1);
      const x = (ax + bx) / 2, z = (az + bz) / 2, length = Math.hypot(bx - ax, bz - az) + 0.15, turn = Math.atan2(bz - az, bx - ax);
      m.box(x, UP, z, length, 3, 2.6, GREEN, turn);
      m.box(x, UP + 3, z, length, 0.25, 2.8, STEEL, turn);
      m.box(x, UP + 3.25, z, length * 0.8, 0.1, 1.5, food, turn);
      m.box(x, UP + 4.7, z + side * 0.7, length, 0.1, 0.9, GLASS, turn);
      m.box(x, UP + 2.7, z + side * 1.9, length, 0.15, 0.7, STEEL, turn);
      if (i % 3 === 0) m.box(ax + 0.2, UP + 3.2, az + side * 0.7, 0.15, 1.5, 0.15, STEEL);
    }
  };
  curvedBar(-20, 10, (t) => -31.8 - 1.2 * Math.sin(Math.PI * t), -1, "#6fa65a");
  curvedBar(-21, 14, (t) => -39.4 + 0.8 * Math.sin(2 * Math.PI * t), 1, DARK);
  m.box(14.5, UP, -30.7, 4.5, 3, 1.4, GREEN); // shelf in the wall between the door and the salad bar

  // One long counter at the far end: dessert here, then drinks down the skinny hall
  m.box(-34.7, UP, -26.5, 2.4, 3, 28, GREEN);
  m.box(-34.7, UP + 3, -26.5, 2.8, 0.25, 28, STEEL);
  for (const z of [-38.5, -35.5, -32.5]) m.cylinder(-34.6, UP + 3.25, z, 0.9, 0.7, 0.8, "#e8b7c0");
  m.box(-34.4, UP, -42.4, 2.8, 6.5, 3, STEEL); // glass-front fridge
  m.box(-32.9, UP + 0.8, -42.4, 0.2, 5, 2.4, GLASS);

  // By the foyer doors: a serving counter along the wall with an ice cream freezer in front,
  // then a hand sink and a trash can
  m.box(25.6, UP, -37.5, 2.4, 3, 8, GREEN);
  m.box(25.6, UP + 3, -37.5, 2.6, 0.25, 8.2, STEEL);
  for (const z of [-39.5, -36]) m.box(25.6, UP + 3.25, z, 1.7, 0.15, 2.6, "#d5dadb");
  m.box(22.3, UP, -37.5, 2.6, 2.8, 5.5, "#2b8fd0");
  m.box(22.3, UP + 2.8, -37.5, 2.3, 0.2, 5.1, "#dff1fa");
  m.box(19.5, UP + 2.2, -45.2, 1.8, 0.7, 1.2, STEEL);
  m.cylinder(23, UP, -44.6, 0.8, 1, 2.6, DARK);

  // Behind the hot bar: a sink, ovens, and fryers. The way to the inside kitchen is at the left end.
  wall(-26, 27, -46.3, -45.7);
  m.box(-21.5, UP, -44.1, 7, 3.2, 3, STEEL);
  m.box(-21.5, UP + 3.2, -44.1, 4.6, 0.1, 1.8, DARK);
  for (const x of [-15, -10]) {
    m.box(x, UP, -44.1, 4.8, 5.2, 3, STEEL);
    m.box(x, UP + 1.4, -42.5, 3.6, 2.4, 0.2, DARK);
  }
  for (const x of [-4.5, 0.5, 5.5, 10.5, 15.5]) {
    m.box(x, UP, -44.1, 4.8, 3.2, 3, STEEL);
    m.box(x, UP + 3.2, -44.1, 3.4, 0.1, 2, "#a8772f");
  }

  // Inside kitchen: stoves on the other side of that wall, and a long counter
  for (let x = -17; x < 14; x += 4.7) {
    m.box(x, UP, -48, 4.5, 3.2, 3, STEEL);
    for (const a of [-1.1, 1.1]) for (const b of [-0.75, 0.75]) m.cylinder(x + a, UP + 3.2, -48 + b, 0.5, 0.5, 0.12, DARK, 10);
  }
  counter(-1.5, -59, 37, 4);

  // Back rooms: office, storage, and fridges
  for (const [x0, x1, color] of [[LEFT, -18, "#d9c49a"], [-18, -3, "#cdbfa6"], [-3, 14, FRIDGE], [14, RIGHT, FRIDGE]]) {
    const back = x0 < -3 ? -78 : -84;
    m.box((x0 + x1) / 2, UP, (back - 68) / 2, x1 - x0, 0.1, -68 - back, color);
    wall(x0, x0 + 1.5, -68.3, -67.7);
    wall(x0 + 5, x1, -68.3, -67.7);
    if (x1 !== RIGHT) wall(x1 - 0.3, x1 + 0.3, x1 < -3 ? -78 : -84, -68);
  }
  m.box(-27, UP, -76, 7, 2.5, 2.6, WOOD); // desk
  m.box(-5.5, UP, -81, 5, 0.1, 6, "#cdbfa6");
  for (const [x, z] of [[-13.5, -76.6], [-5.6, -82.6]]) m.box(x, UP, z, 4.2, 5.5, 1.8, "#8f9a9d"); // storage shelves
  for (const x of [1.5, 9, 18.5, 26.5]) m.box(x, UP, -82.6, 6, 5.5, 2, "#b9c9cf"); // fridge shelves
  m.box(27, UP, -66.4, 6, 3, 2.4, STEEL); // sink
  m.box(27, UP + 3, -66.4, 4, 0.1, 1.5, DARK);

  for (const z of [-54.4, -50.4]) m.box(-41.4, UP, z, 1.6, 4, 3, "#7fa3b5"); // cleaning supplies
  m.box(35.8, UP, -50, 3, 4, 5, STEEL); // dishwasher
  m.box(35.8, UP + 4, -50, 2, 1.4, 3, DARK);
}

function buildFireplaceRoom(m) {
  const UP = 2;

  // Fireplace room, from the one photo of it. Facing the fireplace, the balcony is on the right.
  const RIGHT = 18, WHITE = "#fbf6ea", SLATE = "#7f8078", TRIM = "#cdbfa6", RAIL = "#4f7168";
  m.box(3, 0, -20, 30, UP, 20, SLATE);
  m.box(3, UP, -29.3, 30, 9, 0.8, CREAM);
  m.group("upstairs");
  m.box(3, UP + 9, -29.3, 30, 8, 0.8, CREAM);
  m.group("");
  m.wallX(-29, -21, UP, UP + 17, RIGHT, CREAM, true);
  m.wallX(-21, -10, UP + 9, UP + 17, RIGHT, CREAM, true);

  // Arched fireplace with a screen above it
  m.box(1, UP, -28.4, 9, 9, 1.2, WHITE);
  m.disc(1, UP + 0.8, -27.75, 3.4, TRIM);
  m.disc(1, UP + 0.8, -27.7, 2.2, FRAME);
  m.box(1, UP, -27.4, 9, 0.8, 1.6, SLATE);
  m.box(1, UP + 6, -27.7, 3.4, 2.2, 0.3, FRAME);

  // Mural, and wood cabinets on wheels around the fireplace
  m.box(9.2, UP + 3.6, -28.8, 6.4, 3, 0.3, "#c9576b");
  m.box(9.2, UP + 3.6, -28.7, 3, 1.4, 0.3, "#6fa65a");
  for (const x of [-6, -1.6, 2.8]) {
    m.box(x, UP + 0.2, -25.2, 4, 2.7, 2, "#8a4326");
    m.box(x, UP + 2.9, -25.2, 4.2, 0.2, 2.2, "#b9bdbb");
  }

  // Slanted wall to the foyer, under the balcony, with an open doorway in it
  const side = Math.atan2(11, 2.5);
  const sideWall = (from, to, y, h) => {
    const middle = (from + to) / 2;
    m.box(RIGHT + 2.5 * middle, y, -21 + 11 * middle, 11.28 * (to - from), h, 0.5, CREAM, side);
  };
  sideWall(0, 0.22, UP, 9);
  sideWall(0.78, 1, UP, 9);
  sideWall(0.22, 0.78, UP + 7, 2);
  m.solid([[18, UP, -21], [20.5, UP, -10], [18, UP, -10]], [[18, UP + 0.05, -21], [20.5, UP + 0.05, -10], [18, UP + 0.05, -10]], SLATE);

  // Balcony with a railing, along the right wall
  m.box(RIGHT - 3, UP + 9, -19.5, 6, 1.4, 19, WHITE);
  m.box(RIGHT - 6, UP + 13.4, -19.5, 0.5, 0.3, 19, WOOD);
  for (let z = -28.8; z < -10; z += 1.25) m.box(RIGHT - 6, UP + 10.4, z, 0.15, 3, 0.15, RAIL);

  // Foyer, through that doorway: kitchen doors on the slanted wall at the back, restrooms on the
  // right, and stairs going up to the right just inside the courtyard doors
  const FOYER = 25, DOOR = "#c9b48e", SLANT = -Math.PI / 4;
  const slanted = (along, out, y, w, h, d, color) =>
    m.box(22.5 + (along + out) * Math.SQRT1_2, y, -25.5 + (out - along) * Math.SQRT1_2, w, h, d, color, SLANT);
  m.box(FOYER, 0, -20, 14, UP, 20, "#8b9a86");
  m.solid([[18, UP, -21], [27, UP, -30], [18, UP, -30]], [[18, UP + 0.05, -21], [27, UP + 0.05, -30], [18, UP + 0.05, -30]], "#c4c3bb");
  m.box(29.5, UP, -29.3, 5, 9, 0.8, CREAM);
  m.wallX(-29, -17, UP, UP + 9, FOYER + 7, CREAM, true);
  m.wallX(-12, -10, UP, UP + 9, FOYER + 7, CREAM, true);
  for (let i = 0; i < 12; i++) m.box(28.5 + i, UP, -14.5, 1, (i + 1) * 0.75, 4.6, i % 2 ? "#4d5f5e" : "#5f7371");
  m.beam([28, UP + 3.4, -16.9], [40, UP + 12, -16.9], 0.3, WOOD);
  for (let i = 0; i < 12; i += 1.5) m.box(28.2 + i, UP + i * 0.72, -16.9, 0.15, 3.3, 0.15, RAIL);
  slanted(0, 0, UP, 12.7, 9, 0.6, CREAM);
  slanted(0, 0.3, UP, 6.6, 7.4, 0.3, FRAME);
  for (const s of [-1.55, 1.55]) slanted(s, 0.5, UP, 2.9, 7.1, 0.3, DOOR);
  m.box(FOYER + 6.9, UP, -22, 0.3, 7, 4, "#a9a497");

  for (const [x, z] of [[-8.5, -19], [-2, -15.5], [4, -21], [8, -14.5]]) {
    m.cylinder(x, UP, z, 0.3, 0.3, 2.3, WOOD);
    m.cylinder(x, UP + 2.3, z, 1.5, 1.5, 0.2, "#6d7f7c");
    chairsAround(m, x, z, 2.2, 3, "#cf8a4b", UP);
  }
}

const MODEL = {
  caption: "Sizes are estimates from photos. The back of the kitchen is from a hand-drawn sketch. The light-up letters are only there for Hacktech.",
  label: "3D model of Avery House: the dining hall on the left, the outer courtyard on the right, the fireplace room and kitchen area behind them, and the covered hall and Moore Walk in front, and the library beside the courtyard",

  // Buttons that hide a group of parts
  toggles: { beams: "Roof beams", hallRoof: "Hall roof", hallFront: "Hall by dining hall", upstairs: "Upper floor", libraryWalls: "Library walls", event: "Hacktech letters" },
  hiddenFromAbove: ["beams", "hallRoof", "upstairs"],

  // Buttons that zoom in on a space. The names match the ids in content.js.
  views: {
    all: { name: "Everything", center: [27, 0, 20], distance: 238, turn: -0.12, tilt: 0.95 },
    "dining-hall": { name: "Dining hall", center: [-20, 8, 20], distance: 100, turn: -0.55, tilt: 0.65, hide: ["hallFront", "hallRoof"] },
    courtyard: { name: "Outer courtyard", center: [36, 0, 26], distance: 112, turn: -0.1, tilt: 1.05, hide: ["hallRoof"] },
    library: { name: "Library", center: [84, 2, 17], distance: 62, turn: 0.12, tilt: 1, hide: ["libraryWalls"] },
    kitchen: { name: "Kitchen", center: [-3, 0, -47], distance: 104, turn: 0, tilt: 1.35, hide: ["beams", "upstairs"] },
    fireplace: { name: "Fireplace room", center: [6, 4, -22], distance: 68, turn: 0.2, tilt: 1.05, hide: ["beams", "upstairs"] },
    "moore-walk": { name: "Moore Walk", center: [18, 4, 64], distance: 118, turn: -0.25, tilt: 0.4 },
  },

  // Name labels: [text, [x, y, z], views it shows in (every view if left out)]
  labels: [
    ["Dining hall", [-20, 3, 20], ["all", "courtyard", "kitchen", "fireplace", "moore-walk"]],
    ["Outer courtyard", [38, 3, 30], ["all", "dining-hall", "kitchen", "moore-walk"]],
    ["Ramp", [26.5, 1.5, 32], ["courtyard"]],
    ["Steps", [35, 1, 19], ["courtyard"]],
    ["Steps", [16, 2, 45], ["courtyard"]],
    ["Steps up to library", [68, 13, 30], ["courtyard"]],
    ["Library", [84, 10, 18], ["all", "courtyard", "moore-walk"]],
    ["Bookcases", [84.5, 13, -1], ["library"]],
    ["Doors to courtyard", [73, 7, 23], ["library"]],
    ["Display case", [96, 15, 12], ["library"]],
    ["Fireplace room", [3, 2, -14], ["all", "courtyard", "kitchen", "fireplace"]],
    ["Kitchen", [-5, 6, -52], ["all", "dining-hall", "courtyard", "fireplace"]],
    ["Hot bar", [-3.5, 6, -39.4], ["kitchen"]],
    ["Salad bar", [-3.5, 6, -32], ["kitchen"]],
    ["Dessert", [-34, 6, -37], ["kitchen"]],
    ["Drinks", [-35.5, 6, -20], ["kitchen"]],
    ["Ice cream", [22.3, 7, -37.5], ["kitchen"]],
    ["Bagels and jam", [-22, 6, -17], ["kitchen"]],
    ["Ovens and fryers", [-3, 6, -44.5], ["kitchen"]],
    ["Stoves", [-3, 6, -50], ["kitchen"]],
    ["Counter", [-1.5, 6, -60], ["kitchen"]],
    ["Office", [-27, 4, -72], ["kitchen"]],
    ["Storage", [-10.5, 4, -72], ["kitchen"]],
    ["Fridges", [14, 4, -75], ["kitchen"]],
    ["Sink", [27, 6, -65], ["kitchen"]],
    ["Dishwasher", [35.5, 7, -50], ["kitchen"]],
    ["Cleaning supplies", [-39, 7, -52], ["kitchen"]],
    ["Covered hall", [-4, 14, 57]],
    ["Moore Walk", [20, 0, 79]],
    ["Avery House sign", [-31, 16, 66], ["moore-walk"]],
    ["Way through", [34, 10, 64], ["courtyard", "moore-walk"]],
    ["Way through", [67, 10, 64], ["courtyard"]],
    ["Stairs", [-39, 11, 36], ["dining-hall"]],
    ["Balcony", [-39, 12, 6], ["dining-hall"]],
    ["Balcony", [15, 14, -25], ["fireplace"]],
    ["Fireplace doors", [7, 9, 0], ["fireplace"]],
    ["Foyer", [27, 3, -15], ["fireplace"]],
    ["Kitchen doors", [22.5, 10, -25.5], ["fireplace"]],
    ["Stairs", [35, 12, -14.5], ["fireplace"]],
    ["Restrooms", [32, 8, -21], ["fireplace"]],
    ["Doors to courtyard", [0, 7, 20], ["dining-hall"]],
    ["Kitchen doors", [-27.4, 6, -10], ["dining-hall"]],
    ["Fireplace room doors", [-6.4, 6, -10], ["dining-hall"]],
    ["Dish drop", [-18.5, 1, -4], ["dining-hall"]],
  ],

  build(m) {
    // The dining hall is built facing its paintings, so turn it around to
    // put its glass doors against the courtyard.
    m.move = ([x, y, z]) => [-x, y + 2, 50 - z];
    buildDiningHall(m);
    m.move = null;
    m.box(-20.5, 0, 20, 41, 1.9, 60, "#bdb4a6");
    buildCourtyard(m);
    m.move = ([x, y, z]) => [x, y + 2, z]; // the library is on the higher level too
    buildLibrary(m);
    m.move = null;
    buildFireplaceRoom(m);
    buildKitchen(m);
  },
};
