// A small 3D viewer using WebGL, which is built into browsers (no library).
// It turns the shapes listed in models.js into triangles and lets you drag to turn.

class Mesh {
  constructor() { this.groups = { "": [] }; this.current = this.groups[""]; this.move = null; }
  group(name) { this.current = this.groups[name] ??= []; }

  // A flat shape. It faces away from `ref`, or toward it when toward = true.
  // Only the facing side is drawn, which is why near walls disappear.
  poly(points, color, ref, toward = false) {
    if (this.move) { points = points.map(this.move); ref = this.move(ref); }
    const [a, b, c] = points;
    const u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]);
    let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const size = Math.hypot(...n) || 1;
    n = n.map((v) => v / size);
    const away = n.reduce((sum, v, i) => sum + v * (a[i] - ref[i]), 0) > 0;
    if (away === toward) { points = [...points].reverse(); n = n.map((v) => -v); }
    const rgb = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255);
    for (let i = 1; i < points.length - 1; i++) {
      for (const p of [points[0], points[i], points[i + 1]]) this.current.push(...p, ...n, ...rgb);
    }
  }

  // A solid with 4-cornered (or more) matching bottom and top outlines.
  solid(bottom, top, color) {
    const all = [...bottom, ...top];
    const middle = [0, 1, 2].map((i) => all.reduce((sum, p) => sum + p[i], 0) / all.length);
    this.poly(bottom, color, middle);
    this.poly(top, color, middle);
    bottom.forEach((p, i) => {
      const j = (i + 1) % bottom.length;
      this.poly([p, bottom[j], top[j], top[i]], color, middle);
    });
  }

  box(x, y, z, w, h, d, color, turn = 0) {
    const cos = Math.cos(turn), sin = Math.sin(turn);
    const ring = (level) => [[-w, -d], [w, -d], [w, d], [-w, d]].map(([a, b]) =>
      [x + (a * cos - b * sin) / 2, level, z + (a * sin + b * cos) / 2]);
    this.solid(ring(y), ring(y + h), color);
  }

  cylinder(x, y, z, r1, r2, h, color, sides = 20) {
    const ring = (r, level) => Array.from({ length: sides }, (_, i) => {
      const a = (i / sides) * Math.PI * 2;
      return [x + Math.cos(a) * r, level, z + Math.sin(a) * r];
    });
    this.solid(ring(r1, y), ring(r2, y + h), color);
  }

  sphere(x, y, z, r, color) {
    const at = (i, j) => {
      const a = (i / 10) * Math.PI, b = (j / 14) * Math.PI * 2;
      const bump = r * (1 + 0.07 * Math.sin(i * 5 + (j % 14) * 3));
      return [x + bump * Math.sin(a) * Math.cos(b), y + bump * 0.8 * Math.cos(a), z + bump * Math.sin(a) * Math.sin(b)];
    };
    for (let i = 0; i < 10; i++) for (let j = 0; j < 14; j++) {
      if (i > 0) this.poly([at(i, j), at(i, j + 1), at(i + 1, j + 1)], color, [x, y, z]);
      if (i < 9) this.poly([at(i, j), at(i + 1, j), at(i + 1, j + 1)], color, [x, y, z]);
    }
  }

  // A square beam between two points, for beams that aren't along z.
  beam(p, q, t, color) {
    const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy);
    const nx = (-dy / len) * t / 2, ny = (dx / len) * t / 2, h = t / 2;
    const end = ([x, y, z]) => [[x + nx, y + ny, z - h], [x + nx, y + ny, z + h], [x - nx, y - ny, z + h], [x - nx, y - ny, z - h]];
    this.solid(end(p), end(q), color);
  }

  slab(top, thickness, color) {
    this.solid(top.map(([x, y, z]) => [x, y - thickness, z]), top, color);
  }

  floor(x0, x1, z0, z1, y, color) {
    this.poly([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], color, [x0, y - 1, z0]);
  }
  wallZ(x0, x1, y0, y1, z, color) {
    this.poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], color, [x0, y0, z - 1]);
  }
  wallX(z0, z1, y0, y1, x, color, facesLeft = false) {
    this.poly([[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], color, [x + (facesLeft ? 1 : -1), y0, z0]);
  }
  disc(x, y, z, r, color) {
    this.poly(Array.from({ length: 24 }, (_, i) => [x + r * Math.cos(i * Math.PI / 12), y + r * Math.sin(i * Math.PI / 12), z]), color, [x, y, z - 1]);
  }

  // A thick wall along x with round arches cut through it.
  arcade(x0, x1, z0, z1, height, count, color) {
    const bay = (x1 - x0) / count, r = bay * 0.33, spring = height * 0.45, depth = z1 - z0, mid = (z0 + z1) / 2;
    for (let i = 0; i <= count; i++) {
      const left = i === 0 ? x0 : x0 + i * bay - (bay / 2 - r);
      const right = i === count ? x1 : x0 + i * bay + (bay / 2 - r);
      this.box((left + right) / 2, 0, mid, right - left, height, depth, color);
    }
    for (let i = 0; i < count; i++) {
      const cx = x0 + (i + 0.5) * bay;
      for (let s = 0; s < 14; s++) {
        const [a, b] = [s, s + 1].map((k) => [cx - r * Math.cos(k * Math.PI / 14), spring + r * Math.sin(k * Math.PI / 14)]);
        for (const [z, inside] of [[z0, z0 + 1], [z1, z1 - 1]]) {
          this.poly([[...a, z], [...b, z], [b[0], height, z], [a[0], height, z]], color, [cx, height, inside]);
        }
        this.poly([[...a, z0], [...b, z0], [...b, z1], [...a, z1]], "#b59a78", [cx, spring, mid], true);
        this.poly([[a[0], height, z0], [b[0], height, z0], [b[0], height, z1], [a[0], height, z1]], color, [cx, 0, mid]);
      }
    }
  }
}

const VERTEX_SHADER = `
  attribute vec3 position, normal, color;
  uniform mat4 camera;
  varying vec3 shade;
  void main() {
    float light = 0.62 + 0.42 * max(dot(normal, normalize(vec3(0.35, 0.9, 0.55))), 0.0)
                       + 0.10 * max(dot(normal, normalize(vec3(-0.8, 0.2, -0.3))), 0.0);
    shade = color * light * 1.06;
    gl_Position = camera * vec4(position, 1.0);
  }`;
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec3 shade;
  void main() { gl_FragColor = vec4(shade, 1.0); }`;

// Returns a <figure> with the model, or null if this browser can't draw it.
function makeModelViewer(model) {
  const canvas = make("canvas");
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
  if (!gl) return null;
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", `${model.label}. Use the arrow keys to turn it and the plus and minus keys to zoom.`);

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX_SHADER], [gl.FRAGMENT_SHADER, FRAGMENT_SHADER]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);

  const mesh = new Mesh();
  model.build(mesh);
  const parts = Object.entries(mesh.groups).map(([name, data]) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    return { name, buffer, count: data.length / 9, visible: true };
  });

  const TOP = 1.55; // looking almost straight down
  const HALF_VIEW = Math.tan(0.35); // half the height the camera sees, one unit away
  const view = {};
  let currentView = "all";
  const bigView = make("dialog", "", "big-model");
  const setCamera = ({ center, distance, turn, tilt }) => Object.assign(view, { center, distance, turn, tilt });
  setCamera(model.views.all);

  function cameraAxes() {
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const ct = Math.cos(view.turn), st = Math.sin(view.turn), cp = Math.cos(view.tilt), sp = Math.sin(view.tilt);
    return {
      aspect, far: view.distance * Math.max(1, 1.35 / aspect),
      right: [ct, 0, -st], up: [-st * sp, cp, -ct * sp], back: [st * cp, sp, ct * cp],
    };
  }
  function cameraMatrix() {
    const { aspect, far, right, up, back } = cameraAxes();
    const f = 1 / HALF_VIEW, near = 1, end = 900;
    const dot = (a) => a.reduce((sum, v, i) => sum + v * view.center[i], 0);
    const A = (end + near) / (near - end), B = (2 * end * near) / (near - end);
    const z = [...back, -dot(back) - far];
    const rows = [[...right, -dot(right)].map((v) => v * f / aspect), [...up, -dot(up)].map((v) => v * f), z.map((v, i) => v * A + (i === 3 ? B : 0)), z.map((v) => -v)];
    return new Float32Array([0, 1, 2, 3].flatMap((column) => rows.map((row) => row[column])));
  }

  // Name labels that follow points in the model
  const stage = make("div", "", "stage");
  stage.append(canvas);
  const labels = model.labels.map(([text, point, views]) => {
    const element = make("span", text, "label");
    element.setAttribute("aria-hidden", "true");
    stage.append(element);
    return { element, point, views };
  });
  function placeLabels(m) {
    for (const { element, point: [x, y, z], views } of labels) {
      element.hidden = views ? !views.includes(currentView) : false;
      const [px, py, pw] = [0, 1, 3].map((row) => m[row] * x + m[row + 4] * y + m[row + 8] * z + m[row + 12]);
      element.style.left = `${(px / pw + 1) * 50}%`;
      element.style.top = `${(1 - py / pw) * 50}%`;
    }
  }

  let queued = false;
  function draw() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const scale = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const camera = cameraMatrix();
      placeLabels(camera);
      gl.uniformMatrix4fv(gl.getUniformLocation(program, "camera"), false, camera);
      for (const part of parts) {
        if (!part.visible) continue;
        gl.bindBuffer(gl.ARRAY_BUFFER, part.buffer);
        ["position", "normal", "color"].forEach((name, i) => {
          const slot = gl.getAttribLocation(program, name);
          gl.enableVertexAttribArray(slot);
          gl.vertexAttribPointer(slot, 3, gl.FLOAT, false, 36, i * 12);
        });
        gl.drawArrays(gl.TRIANGLES, 0, part.count);
      }
    });
  }

  // Glide to a new camera position, or jump there if the visitor prefers less motion.
  let glide = 0;
  function moveTo(target) {
    cancelAnimationFrame(glide);
    const from = { center: view.center, distance: view.distance, tilt: view.tilt, turn: view.turn };
    from.turn = target.turn + Math.atan2(Math.sin(from.turn - target.turn), Math.cos(from.turn - target.turn)); // shortest way round
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setCamera(target); draw(); return; }
    let start;
    const step = (now) => {
      start ??= now;
      const t = Math.min(1, (now - start) / 700), k = t * t * (3 - 2 * t);
      const mix = (a, b) => a + (b - a) * k;
      setCamera({
        center: from.center.map((c, i) => mix(c, target.center[i])),
        distance: mix(from.distance, target.distance), turn: mix(from.turn, target.turn), tilt: mix(from.tilt, target.tilt),
      });
      draw();
      if (t < 1) glide = requestAnimationFrame(step);
    };
    glide = requestAnimationFrame(step);
  }

  function turnBy(dx, dy) {
    cancelAnimationFrame(glide);
    view.turn += dx;
    view.tilt = Math.min(TOP, Math.max(0.12, view.tilt + dy));
    draw();
  }

  // Zoom toward the spot at (x, y) on the screen, so that spot stays put.
  // Without a spot, zoom toward the middle.
  const NEAREST = 14, FARTHEST = 380;
  function zoomedAt(factor, x, y) {
    const distance = Math.min(FARTHEST, Math.max(NEAREST, view.distance / factor));
    const spot = x === undefined ? view.center : spotAt(x, y), k = distance / view.distance;
    const center = view.center.map((c, i) => spot[i] + (c - spot[i]) * k);
    return { ...view, distance, center: keepNear(center) };
  }
  const keepNear = ([x, y, z]) => [Math.min(100, Math.max(-45, x)), Math.min(20, Math.max(0, y)), Math.min(95, Math.max(-65, z))];
  function zoomAt(factor, x, y) {
    cancelAnimationFrame(glide);
    setCamera(zoomedAt(factor, x, y));
    draw();
  }
  // The point on the ground under a spot on the screen
  function spotAt(x, y) {
    const box = canvas.getBoundingClientRect(), { right, up, back, far, aspect } = cameraAxes();
    const nx = ((x - box.left) / box.width * 2 - 1) * aspect * HALF_VIEW, ny = (1 - (y - box.top) / box.height * 2) * HALF_VIEW;
    const eye = view.center.map((c, i) => c + back[i] * far);
    const ray = right.map((r, i) => r * nx + up[i] * ny - back[i]);
    const toGround = ray[1] < 0 ? (2 - eye[1]) / ray[1] : Infinity;
    const reach = toGround > 0 && toGround < far * 2.5 ? toGround : far;
    return eye.map((e, i) => e + ray[i] * reach);
  }
  function slideBy(dx, dy) {
    cancelAnimationFrame(glide);
    const { right, up, far } = cameraAxes(), unit = 2 * far * HALF_VIEW / canvas.clientHeight;
    view.center = keepNear(view.center.map((c, i) => c + (up[i] * dy - right[i] * dx) * unit));
    draw();
  }

  // Drag to turn, Shift-drag to slide, two fingers to pinch and slide, click to enlarge
  const fingers = new Map();
  let travelled = 0;
  const middle = () => {
    const [a, b] = [...fingers.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, spread: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
  };
  canvas.onpointerdown = (event) => {
    if (event.button) return;
    if (!fingers.size) travelled = 0;
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (fingers.size > 1) travelled = Infinity;
    canvas.setPointerCapture(event.pointerId);
  };
  canvas.onpointermove = (event) => {
    const last = fingers.get(event.pointerId);
    if (!last) return;
    const now = { x: event.clientX, y: event.clientY }, dx = now.x - last.x, dy = now.y - last.y;
    travelled += Math.hypot(dx, dy);
    if (fingers.size === 2) {
      const before = middle();
      fingers.set(event.pointerId, now);
      const after = middle();
      slideBy(after.x - before.x, after.y - before.y);
      zoomAt(after.spread / before.spread, after.x, after.y);
      return;
    }
    fingers.set(event.pointerId, now);
    if (fingers.size > 2 || travelled < 5) return;
    if (event.shiftKey) slideBy(dx, dy);
    else turnBy(-dx * 0.008, dy * 0.006);
  };
  canvas.onpointercancel = (event) => fingers.delete(event.pointerId);
  canvas.onpointerup = (event) => {
    if (!fingers.delete(event.pointerId) || travelled >= 5) return;
    if (bigView.open) moveTo(zoomedAt(2, event.clientX, event.clientY));
    else enlarge();
  };

  // Touchpad: a pinch always zooms. Scrolling zooms only in the enlarged view, so
  // that scrolling down the page still works. (Browsers report a pinch as Ctrl + wheel.)
  canvas.addEventListener("wheel", (event) => {
    if (!event.ctrlKey && !bigView.open) return;
    event.preventDefault();
    const amount = Math.min(50, Math.max(-50, event.deltaY * (event.deltaMode ? 16 : 1)));
    zoomAt(Math.exp(-amount * (event.ctrlKey ? 0.012 : 0.004)), event.clientX, event.clientY);
  }, { passive: false });
  // Safari reports touchpad pinches with its own events
  let pinch = 1;
  canvas.addEventListener("gesturestart", (event) => { event.preventDefault(); pinch = event.scale; });
  canvas.addEventListener("gesturechange", (event) => {
    event.preventDefault();
    if (!fingers.size) zoomAt(event.scale / pinch, event.clientX, event.clientY);
    pinch = event.scale;
  });

  canvas.onkeydown = (event) => {
    const step = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[event.key];
    if (step) { event.preventDefault(); turnBy(...step); }
    if ("+=-".includes(event.key) && !event.metaKey && !event.ctrlKey) zoomAt(event.key === "-" ? 1 / 1.2 : 1.2);
  };

  const makeControls = (name) => {
    const group = make("div", "", "controls");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", name);
    return group;
  };
  const addButton = (group, text, action) => {
    const button = make("button", text);
    button.type = "button";
    button.onclick = () => { action(); draw(); };
    group.append(button);
    return button;
  };
  const spaces = makeControls("Zoom in on a space"), controls = makeControls("Change the view");

  // Parts that can be hidden with a button
  const toggles = {};
  const show = (name, visible) => {
    if (!toggles[name]) return;
    toggles[name].part.visible = visible;
    toggles[name].button.setAttribute("aria-pressed", visible);
  };
  // Zoom in on one space, or show everything
  const viewButtons = {};
  const viewParts = new Set([...model.hiddenFromAbove, ...Object.values(model.views).flatMap((view) => view.hide || [])]);
  function goTo(name) {
    currentView = name;
    for (const [key, button] of Object.entries(viewButtons)) button.setAttribute("aria-pressed", key === name);
    for (const part of viewParts) show(part, !model.views[name].hide?.includes(part));
    moveTo(model.views[name]);
  }
  for (const [name, { name: text }] of Object.entries(model.views)) {
    viewButtons[name] = addButton(spaces, text, () => goTo(name));
    viewButtons[name].setAttribute("aria-pressed", name === currentView);
  }

  const sizeButton = addButton(controls, "Enlarge", enlarge);
  addButton(controls, "From above", () => {
    for (const part of model.hiddenFromAbove) show(part, false);
    moveTo({ ...model.views[currentView], turn: 0, tilt: TOP });
  });
  addButton(controls, "Zoom in", () => moveTo(zoomedAt(1.4)));
  addButton(controls, "Zoom out", () => moveTo(zoomedAt(1 / 1.4)));
  for (const [name, text] of Object.entries(model.toggles)) {
    const part = parts.find((item) => item.name === name);
    toggles[name] = { part, button: addButton(controls, text, () => show(name, !part.visible)) };
    show(name, true);
  }

  new ResizeObserver(draw).observe(canvas);
  const HELP = "Click it to enlarge. Drag to turn it, or pinch to zoom in where you point.";
  const help = make("p", HELP, "help");
  const figure = make("figure", "", "model");
  figure.append(spaces, stage, controls, make("figcaption", model.caption), help);
  figure.goTo = goTo;

  // Enlarged view: the same model, moved into a window that fills the screen
  bigView.setAttribute("aria-label", "3D model");
  const closeButton = addButton(bigView, "×", () => bigView.close());
  closeButton.className = "close";
  closeButton.setAttribute("aria-label", "Close");
  function enlarge() {
    const spot = make("div");
    spot.style.height = `${figure.offsetHeight}px`; // keeps the page from jumping
    figure.replaceWith(spot);
    bigView.append(figure);
    document.body.append(bigView);
    bigView.showModal();
    canvas.focus({ preventScroll: true });
    sizeButton.hidden = true;
    help.textContent = matchMedia("(pointer: coarse)").matches
      ? "Pinch or tap a spot to zoom in. Drag to turn it, or use two fingers to slide."
      : "Scroll or pinch to zoom in where you point, or click a spot. Drag to turn it, and hold Shift while dragging to slide.";
    bigView.onclose = () => {
      spot.replaceWith(figure);
      bigView.remove();
      sizeButton.hidden = false;
      help.textContent = HELP;
      sizeButton.focus({ preventScroll: true });
    };
  }
  return figure;
}
