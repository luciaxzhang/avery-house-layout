// Approximate 3D models of the spaces, estimated from photos.
// Units are roughly feet. x = left/right, y = up, z = toward the viewer.
// Each function below lists the objects in one space; viewer3d.js draws them.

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

// Light-up sign letters. Each stroke is [x1, y1, x2, y2] in a box 3 wide and 5.5 tall.
const LETTERS = {
  H: [[0.4, 0, 0.4, 5.5], [2.6, 0, 2.6, 5.5], [0.4, 2.75, 2.6, 2.75]],
  A: [[0.3, 0, 1.5, 5.5], [2.7, 0, 1.5, 5.5], [0.8, 1.7, 2.2, 1.7]],
  C: [[2.7, 5.1, 0.4, 5.1], [0.4, 5.5, 0.4, 0], [0.4, 0.4, 2.7, 0.4]],
  K: [[0.4, 0, 0.4, 5.5], [0.4, 2.4, 2.6, 5.3], [0.9, 3, 2.7, 0.2]],
  T: [[0, 5.1, 3, 5.1], [1.5, 0, 1.5, 5.1]],
  E: [[0.4, 0, 0.4, 5.5], [0.4, 5.1, 2.7, 5.1], [0.4, 2.75, 2.3, 2.75], [0.4, 0.4, 2.7, 0.4]],
};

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

const MODELS = {
  "dining-hall": {
    caption: "Dining hall model. Sizes and table positions are estimates. The stairs lead up to a balcony that wraps around to the kitchen end. The blue frame marks the door to the kitchen.",
    label: "3D model of the dining hall: round tables, glass doors on the left, a staircase on the right leading up to a wraparound balcony, a curtained window between two paintings on the end wall",
    toggles: { beams: "Roof beams" },
    labels: [["Stairs", 39, 9, 14], ["Balcony", 12, 11, 56], ["To kitchen", 30.5, 4, 60], ["To courtyard", 0, 5, 30]],
    center: [20, 9, 30],
    distance: 98,
    view: { turn: -0.5, tilt: 0.6 },
    build(m) {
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
      m.box(18, 19, 0.5, 16, 1, 0.9, "#fbf6ea");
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
        m.box(W, 0, z, 1.6, EAVES, 1.8, CREAM);
        m.box(W, 0, z, 2, 4, 2.2, "#7b7d74");
        m.box(1.4, 8, z, 0.5, 1.8, 0.8, "#ffc44d");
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

      // Kitchen door under the balcony, on the right when facing the paintings
      for (const x of [28, 33]) m.box(x, 0, L, 0.6, 8, 0.6, "#3f7fb5");
      m.box(30.5, 8, L, 5.6, 0.6, 0.6, "#3f7fb5");

      // Equipment table and speakers by the end wall
      m.box(17, 2.2, 7, 17, 0.25, 2.6, WOOD);
      for (const x of [9.5, 14, 20, 24.5]) m.box(x, 0, 7, 0.5, 2.2, 1.8, WOOD);
      for (const x of [4.5, 30.5]) {
        m.box(x, 0, 4.5, 0.3, 3.6, 0.3, "#222222");
        m.box(x, 3.4, 4.5, 1.7, 3, 1.5, "#222222");
      }

      // Round tables
      for (const z of [16, 26.5, 37, 47.5]) {
        for (const x of [7.5, 18, 28.5]) {
          m.cylinder(x, 0, z, 0.5, 0.5, 2.2, WOOD);
          m.cylinder(x, 2.2, z, 2.4, 2.4, 0.25, "#cf8a4b");
          chairsAround(m, x, z, 3.3, 6, WOOD);
        }
      }
    },
  },

  courtyard: {
    caption: "Outer courtyard model. Sizes are estimates. The covered hall runs between the courtyard and Moore Walk, the brick path at the front. The light-up letters are only there for Hacktech. The wall on the left is the dining hall, and the blue block at the back marks roughly where the kitchen is, not its real shape.",
    label: "3D model of the courtyard: tree and covered walkway at the back, two-story building on the right, dining hall wall on the left, covered hall with arches on both sides at the front, and Moore Walk with trees and lamps outside it",
    toggles: { beams: "Hall roof", event: "Hacktech letters" },
    labels: [["Kitchen area", -2, 6, -24], ["Dining hall", 0, 8, 42], ["Covered hall", 41, 15, 57], ["Moore Walk", 41, 0, 80]],
    center: [40, 0, 34],
    distance: 176,
    view: { turn: -0.35, tilt: 0.62 },
    build(m) {
      const W = 64, D = 50, UP = 2; // the left side is a couple of feet higher
      const PAVING = "#bdb4a6", WALL = "#ecdcc0";
      m.floor(24, W + 8, -8, D, 0, PAVING);
      m.box(12, 0, 21, 24, UP, 58, PAVING);
      for (let i = 0; i < 3; i++) m.box(24.75 + i * 1.5, 0, 30, 1.5, UP - (i + 1) * 0.5, 30, i % 2 ? "#d8cebd" : "#a3998a");
      for (const [x, z] of [[34, 20], [44, 32], [54, 20], [34, 42], [54, 42]]) m.box(x, 0, z, 3, 0.06, 3, "#b7573f");
      for (const [x, z] of [[8, 20], [16, 34], [8, 44]]) m.box(x, UP, z, 3, 0.06, 3, "#b7573f");

      // Handrails on the steps
      for (const z of [18, 30]) {
        m.beam([22.5, UP + 3, z], [24, UP + 3, z], 0.25, "#4c6357");
        m.beam([24, UP + 3, z], [29.5, 3, z], 0.25, "#4c6357");
        m.beam([22.5, UP, z], [22.5, UP + 3, z], 0.25, "#4c6357");
        m.beam([29.5, 0, z], [29.5, 3, z], 0.25, "#4c6357");
      }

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
      m.box(32, 0, -9, 64, 11, 2, WALL);
      m.box(32, 0, -4, 64, UP, 8, PAVING);
      for (const x of [8, 22, 46, 58]) {
        m.box(x, UP, -7.9, 6, 7, 0.3, FRAME);
        for (const s of [-1.45, 1.45]) m.box(x + s, UP + 0.4, -7.7, 2.5, 6.2, 0.2, GLASS);
      }
      for (const x of [2, 15, 28, 41, 54]) {
        for (const s of [-0.9, 0.9]) m.cylinder(x + s, UP, -0.8, 0.55, 0.5, 8, "#e0c596");
      }
      m.slab([[0, 10.2, 0.8], [W, 10.2, 0.8], [W, 13.5, -10], [0, 13.5, -10]], 0.5, TILE_ROOF);

      // Fireplace doors in the back left corner, and the kitchen area behind them
      for (const x of [4.9, 11.1]) m.box(x, UP, -7.5, 0.5, 7.4, 0.5, "#3f7fb5");
      m.box(8, UP + 7.2, -7.5, 6.7, 0.5, 0.5, "#3f7fb5");
      m.box(2, 0, -21, 34, UP, 20, "#8dbbe0");

      // Two-story building on the right, with its own covered walkway
      m.box(W + 13, 0, 20, 10, 24, 60, WALL);
      for (const z of [0, 12, 24, 36]) {
        m.box(W + 7.9, 0, z, 0.3, 7.5, 6, FRAME);
        for (const s of [-1.45, 1.45]) m.box(W + 7.7, 0.4, z + s, 0.2, 6.7, 2.5, "#f3d48a");
        m.box(W + 7.9, 15.5, z, 0.3, 4.5, 3.6, FRAME);
        for (const s of [-0.85, 0.85]) m.box(W + 7.7, 15.8, z + s, 0.2, 3.9, 1.4, GLASS);
      }
      for (const z of [6, 18, 30, 42]) {
        for (const s of [-0.9, 0.9]) m.cylinder(W + 0.8, 0, z + s, 0.55, 0.5, 9.8, "#e0c596");
      }
      m.slab([[W - 0.8, 10, 0], [W - 0.8, 10, 48], [W + 8, 13, 48], [W + 8, 13, 0]], 0.5, TILE_ROOF);
      m.slab([[W + 6.5, 24, -11], [W + 6.5, 24, 51], [W + 13, 27.5, 51], [W + 13, 27.5, -11]], 0.5, TILE_ROOF);
      m.slab([[W + 19.5, 24, -11], [W + 19.5, 24, 51], [W + 13, 27.5, 51], [W + 13, 27.5, -11]], 0.5, TILE_ROOF);

      // Dining hall wall on the left
      m.wallX(-8, 50, UP, 24, 0, WALL);
      m.wallX(50, D + 14, 0, 15, 0, WALL);
      for (const z of [0, 14, 28, 42]) {
        m.wallX(z - 3.2, z + 3.2, UP, UP + 8, 0.1, FRAME);
        for (const s of [-1.55, 1.55]) m.wallX(z + s - 1.35, z + s + 1.35, UP + 0.4, UP + 7.6, 0.2, "#f3d48a");
        m.wallX(z - 2.8, z + 2.8, 14, 20, 0.1, GLASS);
      }

      // Covered hall: arches to the courtyard on one side and Moore Walk on the other.
      // On the right it continues past the two-story building, which has windows there.
      const OUT = D + 14, END = W + 18;
      m.floor(0, END, D, OUT, 0.05, "#9c4b38");
      m.arcade(0, W + 8, D, D + 2.5, 15, 7, "#f3e8d3");
      m.arcade(0, END, OUT - 2.5, OUT, 15, 8, "#f3e8d3");
      for (const x of [W + 11, W + 15]) m.wallZ(x - 1.2, x + 1.2, 4, 9, D + 0.1, FRAME);
      for (let i = 0; i < 2; i++) m.box(15.4, 0, D + 3.2 + i * 1.4, 6, UP - (i + 1) * 0.67, 1.4, "#cdbfa6"); // steps up to the higher side
      for (let i = 1; i < 8; i++) m.box(i * 10.25, 7, OUT - 2.8, 0.9, 1.8, 0.5, "#ffc44d"); // wall lights
      m.group("beams"); // the "Hall roof" button hides this group
      m.box(END / 2, 13.6, D + 7, END, 0.8, 9, "#d9cbb0");
      for (let i = 1; i < 8; i++) m.box(i * 10.25, 12.6, D + 7, 1.2, 1, 9, "#e8dcc4");
      m.group("");

      // Moore Walk: a wide brick path with grass, trees, and lamps
      m.floor(0, END, OUT, OUT + 5, 0, "#a5604f");
      m.floor(0, END, OUT + 5, OUT + 8, 0, "#87a869");
      m.floor(0, END, OUT + 8, OUT + 22, 0, "#a5604f");
      m.floor(0, END, OUT + 22, OUT + 29, 0, "#87a869");
      for (let x = 10; x < END; x += 10.25) m.box(x, 0, OUT + 6.5, 5, 1.2, 1.8, "#5f8f4e"); // rose bushes
      for (const x of [14, 41, 68]) {
        m.cylinder(x, 0, OUT + 23.5, 0.3, 0.2, 9, FRAME, 8);
        m.sphere(x, 9.6, OUT + 23.5, 0.9, "#ffd873");
      }
      for (const [x, z] of [[4, 26], [27, 26], [55, 26], [79, 26]]) {
        m.cylinder(x, 0, OUT + z, 0.6, 0.4, 5, "#5b4a3e", 8);
        m.sphere(x, 7.5, OUT + z, 3.6, "#6f9a5b");
      }

      // Light-up letters, set up in front of the arches for Hacktech
      m.group("event"); // the "Hacktech letters" button hides this group
      lightUpSign(m, "HACKTECH", 41, OUT + 2.8);
      m.group("");

      // Tables and umbrellas (the last two are on the higher, dining hall side)
      for (const [x, z, y = 0] of [[40, 25], [52, 14], [52, 28], [40, 40], [55, 40], [9, 20, UP], [9, 38, UP]]) {
        m.cylinder(x, y, z, 0.3, 0.3, 2.3, DARK_WOOD);
        m.cylinder(x, y + 2.3, z, 2.1, 2.1, 0.2, "#7a5748");
        m.cylinder(x, y + 2.5, z, 0.12, 0.12, 5, DARK_WOOD);
        m.cylinder(x, y + 7, z, 4.2, 0.1, 1.6, ORANGE, 8);
        chairsAround(m, x, z, 3, 4, DARK_WOOD, y);
      }
    },
  },
};
