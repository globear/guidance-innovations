// Home hero scene: 120 files and systems, four departments that keep them apart,
// one orange line that connects what belongs together, and the one simple company those four walls become.
import * as THREE from "three";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const COLS = 6, ROWS = 5, WALLS = 4, COUNT = COLS * ROWS * WALLS, ROW = 7;
const GAP = 6.2, DX = 1.24, DY = 1.54, WIDE = COLS * DX + 0.3, HIGH = ROWS * DY + 0.3;
export const TIMES = [4.5, 5, 6.7, 6.6, 9.3];
const STARTS = [0, 4.5, 9.5, 16.2, 22.8], TOTAL = 32.1;
const SPEED = 1.35; // how fast the story plays: the whole loop takes about 24 seconds
const END = 30.5; // the finished page, just before the loop fades out. Scrolling holds it here
const LINE = [9.9, 15.3], MERGE = 16.4, SHAPE = 18.1, HOME = [22.9, 23.9];
// The company: a small block with a flat roof, windows and a door. The departments stand around it, as [right, front].
const BLOCK = V(5.4, 5, 4.2), GROUND = -2.3, AROUND = [[-6.6, -4], [-6.6, 4.2], [1.9, 6.6], [6.8, 4.2]];
// Files are dark sheets with a folded corner. Systems, from number 12 on, are light tiles with an icon.
const KINDS = ["PDF", "XLSX", "DOCX", "CSV", "JSON", "XML", "SQL", "JPG", "EML", "TXT", "MP3", "DB", "ERP", "CRM", "POS", "WMS", "BANK", "LINE", "EMAIL", "API"], FILES = 12;
// What belongs together on each wall: [row, column, kind]. The line goes through the first one.
const HOT: [number, number, string][][] = [
  [[1, 4, "CRM"], [0, 1, "EML"], [3, 2, "PDF"]], [[3, 4, "ERP"], [1, 2, "CSV"], [4, 1, "WMS"]],
  [[1, 3, "JSON"], [3, 5, "LINE"], [2, 1, "XLSX"]], [[2, 4, "BANK"], [0, 3, "SQL"], [4, 2, "XML"]],
];
// The big row at the start, as [wall, which one], so what you notice first is what gets connected
const FRONT = [[0, 2], [2, 1], [2, 2], [1, 1], [0, 0], [2, 0], [1, 0]];

type Opts = { canvas: HTMLCanvasElement; tags: HTMLElement[]; parts: HTMLElement[]; card: HTMLElement; still: boolean; onTime: (step: number, part: number) => void };
const rnd = (i: number, n: number) => { const s = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return s - Math.floor(s); };
const ease = (a: number, b: number, t: number) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const span = (a: number, b: number, t: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const slot = (wall: number, row: number, col: number) => V((wall - (WALLS - 1) / 2) * GAP, ((ROWS - 1) / 2 - row) * DY, (col - (COLS - 1) / 2) * DX);

// Shared: everything fades into the page's black behind the headline, the menu and the step bar
const SHARED = `uniform vec4 uCopy; uniform vec2 uBand, uPointer; uniform float uAspect, uFade, uTime, uDim;
float quiet(vec2 p) { vec2 d = abs(p - uCopy.xy) / uCopy.zw;
  return mix(1., .03, 1. - smoothstep(.92, 1.12, max(d.x, d.y))) * smoothstep(uBand.x - .05, uBand.x + .05, p.y) * (1. - smoothstep(uBand.y - .05, uBand.y + .05, p.y)) * uFade * uDim; }`;

export class Files {
  private gl: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private walls = new THREE.Group();
  private site = new THREE.Group();
  private block!: THREE.Mesh<THREE.BoxGeometry, THREE.ShaderMaterial>;
  private dots: THREE.Mesh[] = [];
  private cam = new THREE.PerspectiveCamera(28, 1, 1, 400);
  private u = {
    uCopy: { value: new THREE.Vector4(-9, 0, 1, 1) }, uBand: { value: new THREE.Vector2(-9, 9) }, uPointer: { value: new THREE.Vector2(9, 9) },
    uAspect: { value: 1 }, uFade: { value: 1 }, uTime: { value: 0 }, uDim: { value: 1 }, uAtlas: { value: null as THREE.Texture | null },
  };
  private sets: { mesh: THREE.InstancedMesh; look: THREE.InstancedBufferAttribute }[] = [];
  private panes: THREE.ShaderMaterial[] = [];
  private lines: { mat: THREE.ShaderMaterial; at: (t: number) => number }[] = [];
  private items: { at: THREE.Vector3; wall: number; hot: number; launch: number; kind: number; set: number; n: number }[] = [];
  private home: { p: THREE.Vector3; q: THREE.Quaternion; s: number; light: number }[] = [];
  private hits: number[] = [];
  private facing = 0; private px = 1; private cardY = 0;
  private w = 1; private h = 1; private top = 0; private foot = 1; private small = false; private dist = 40;
  private t = 0; private raf = 0; private last = 0; private running = false; private paused = false;
  /** The step on screen */
  step = 0;
  held = 0; private back = false; // the step that scrolling holds (0: the story loops by itself), and if it is running back to the start
  private view = { x: 0, y: 0, tx: 0, ty: 0, scroll: 0, to: 0 };

  constructor(private o: Opts) {
    this.gl = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, alpha: true });
    this.gl.setClearColor(0, 0);
    this.scene.add(this.walls, this.site);
    this.u.uAtlas.value = this.atlas();
    this.buildFiles(); this.buildWalls(); this.buildLines(); this.buildCompany();
  }

  /** The front of each kind, drawn once: its name, and a picture of what is inside or what the system does. */
  private atlas() {
    const c = document.createElement("canvas"), W = 384, H = 492, x = c.getContext("2d")!, sans = getComputedStyle(document.body).fontFamily;
    c.width = W * 5; c.height = H * 4;
    x.fillStyle = "#000"; x.fillRect(0, 0, c.width, c.height);
    const box = (a: number, b: number, w: number, h: number) => x.strokeRect(a, b, w, h);
    const path = (...p: number[][]) => { x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
    const ring = (a: number, b: number, rx: number, ry = rx, from = 0, to = Math.PI * 2) => { x.beginPath(); x.ellipse(a, b, rx, ry, 0, from, to); x.stroke(); };
    const code = (...lines: string[]) => { x.font = "500 38px ui-monospace, Menlo, monospace"; lines.forEach((l, i) => x.fillText(l, 36, 326 + i * 48)); };
    const drum = (cx: number, y: number, w: number, h: number, parts: number) => {
      ring(cx, y, w, w * 0.26); path([cx - w, y], [cx - w, y + h]); path([cx + w, y], [cx + w, y + h]);
      for (let k = 1; k <= parts; k++) ring(cx, y + (h * k) / parts, w, w * 0.26, 0, Math.PI);
    };
    const inside: Record<string, () => void> = {
      XLSX: () => { for (let k = 0; k < 5; k++) x.fillRect(38, 300 + k * 36, 308, 4); for (let k = 0; k < 4; k++) x.fillRect(38 + k * 101.5, 300, 4, 148); },
      CSV: () => code("id,qty,due", "2041,100,Fri", "2042,60,Mon"),
      JSON: () => code('{ "id": 2041,', '  "qty": 100,', '  "due": "Fri" }'),
      XML: () => code("<order>", " <qty>100</qty>", "</order>"),
      SQL: () => code("SELECT qty", "FROM stock", "WHERE id=2041"),
      JPG: () => { box(40, 300, 304, 148); path([40, 448], [140, 350], [205, 412], [250, 372], [344, 448]); ring(290, 338, 16); },
      EML: () => { box(40, 300, 304, 148); path([40, 302], [192, 394], [344, 302]); },
      MP3: () => { for (let k = 0; k < 16; k++) { const h = 24 + rnd(k, 20) * 116; x.fillRect(40 + k * 19.5, 374 - h / 2, 8, h); } },
      DB: () => drum(192, 318, 104, 104, 2),
      // Systems: the icon sits above the name
      ERP: () => { [[92, 70], [204, 70], [92, 182], [204, 182]].forEach(([a, b], i) => (i === 3 ? x.fillRect(a, b, 88, 88) : box(a, b, 88, 88))); },
      CRM: () => { ring(192, 122, 52); ring(192, 274, 100, 82, Math.PI, 0); path([92, 274], [292, 274]); },
      POS: () => { box(104, 60, 176, 216); x.fillRect(128, 86, 128, 46); for (let k = 0; k < 9; k++) x.fillRect(130 + (k % 3) * 48, 156 + Math.floor(k / 3) * 36, 28, 18); },
      WMS: () => { path([72, 150], [192, 72], [312, 150], [312, 276], [72, 276], [72, 150]); box(122, 206, 70, 70); box(192, 206, 70, 70); },
      BANK: () => { path([72, 132], [192, 66], [312, 132], [72, 132]); [104, 162, 222, 280].forEach((a) => path([a, 150], [a, 242])); path([72, 268], [312, 268]); },
      LINE: () => { path([78, 76], [306, 76], [306, 226], [196, 226], [140, 278], [140, 226], [78, 226], [78, 71]); [140, 192, 244].forEach((a) => { x.beginPath(); x.arc(a, 151, 12, 0, 7); x.fill(); }); },
      EMAIL: () => { box(72, 88, 240, 176); path([72, 90], [192, 186], [312, 90]); },
      API: () => { path([148, 78], [112, 78], [112, 150], [84, 174], [112, 198], [112, 270], [148, 270]); path([236, 78], [272, 78], [272, 150], [300, 174], [272, 198], [272, 270], [236, 270]); },
    };
    KINDS.forEach((name, i) => {
      x.save(); x.translate((i % 5) * W, Math.floor(i / 5) * H); x.beginPath(); x.rect(0, 0, W, H); x.clip();
      x.strokeStyle = x.fillStyle = "#fff"; x.lineJoin = "round";
      if (i < FILES) {
        x.lineWidth = 5; path([284, 0], [284, 100], [384, 100]);
        x.font = `600 ${name.length > 3 ? 88 : 112}px ${sans}`; x.fillText(name, 34, 250);
        x.globalAlpha = 0.6; x.lineWidth = 5;
        (inside[name] ?? (() => [308, 270, 300, 230, 160].forEach((w, k) => x.fillRect(38, 300 + k * 34, w, 8))))();
      } else {
        x.translate(0, 30); x.lineWidth = 13; inside[name]();
        x.font = `600 ${name.length > 4 ? 72 : 84}px ${sans}`; x.textAlign = "center"; x.fillText(name, 192, 382);
      }
      x.restore();
    });
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8; tex.colorSpace = THREE.NoColorSpace;
    return tex;
  }

  private buildFiles() {
    const solid = (shape: THREE.Shape, depth: number) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 1, curveSegments: 5 }).translate(0, 0, -depth / 2);
    const sheet = new THREE.Shape(), tile = new THREE.Shape(), a = 0.5, b = 0.64, f = 0.26, c = 0.16;
    sheet.moveTo(-a, -b); sheet.lineTo(a, -b); sheet.lineTo(a, b - f); sheet.lineTo(a - f, b); sheet.lineTo(-a, b); sheet.closePath();
    tile.moveTo(-a + c, -a); tile.lineTo(a - c, -a); tile.quadraticCurveTo(a, -a, a, -a + c); tile.lineTo(a, a - c); tile.quadraticCurveTo(a, a, a - c, a); tile.lineTo(-a + c, a); tile.quadraticCurveTo(-a, a, -a, a - c); tile.lineTo(-a, -a + c); tile.quadraticCurveTo(-a, -a, -a + c, -a);
    const places: { wall: number; row: number; col: number; hot: number; front: number; order: number }[] = [];
    for (let wall = 0; wall < WALLS; wall++) for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) {
      const hot = HOT[wall].findIndex((x) => x[0] === row && x[1] === col), front = FRONT.findIndex((x) => x[0] === wall && x[1] === hot);
      places.push({ wall, row, col, hot, front, order: front < 0 ? 10 + rnd(places.length, 1) : front });
    }
    const count = [0, 0];
    places.sort((x, y) => x.order - y.order).forEach((p, i) => {
      const kind = p.hot >= 0 ? KINDS.indexOf(HOT[p.wall][p.hot][2]) : rnd(i, 21) < 0.2 ? FILES + Math.floor(rnd(i, 3) * (KINDS.length - FILES)) : Math.floor(rnd(i, 3) * FILES), set = kind < FILES ? 0 : 1;
      this.items.push({ at: slot(p.wall, p.row, p.col), wall: p.wall, hot: p.hot, launch: i < ROW ? 4.6 + i * 0.13 : 4.7 + rnd(i, 2) * 2.7, kind, set, n: count[set]++ });
    });
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u,
      vertexShader: `attribute float aType; attribute vec2 aLook; varying vec3 vP, vN, vL, vV; varying vec2 vS, vLook; varying float vType;
        void main() { vec4 v = modelViewMatrix * instanceMatrix * vec4(position, 1.); vP = position; vL = normal; vN = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * normal); vV = normalize(-v.xyz);
          gl_Position = projectionMatrix * v; vS = gl_Position.xy / gl_Position.w; vLook = aLook; vType = aType; }`,
      fragmentShader: `${SHARED} uniform sampler2D uAtlas; varying vec3 vP, vN, vL, vV; varying vec2 vS, vLook; varying float vType;
        void main() {
          vec3 ink = vec3(.039, .039, .043), white = vec3(.95, .94, .91), orange = vec3(.93, .39, .2), R = reflect(-vV, normalize(vN));
          float front = step(.8, vL.z), hot = vLook.x, tile = step(11.5, vType);
          vec2 uv = vec2(vP.x + .5, vP.y / 1.28 + .5), cell = vec2(mod(vType, 5.), 3. - floor(vType / 5.));
          float mark = texture2D(uAtlas, (cell + clamp(uv, .01, .99)) / vec2(5., 4.)).r * front;
          // Smoked glass: darker at the foot, with a soft band of light that moves as it turns
          float glare = smoothstep(.34, 0., abs(vP.x * .8 + vP.y * .55 + R.x * 1.5 - .15)) * .13 + smoothstep(.1, 0., abs(vP.x * .8 + vP.y * .55 + R.x * 1.5 + .35)) * .1;
          vec3 face = mix(vec3(.085), vec3(.2, .2, .198), uv.y) + glare;
          face = mix(face, vec3(.8, .79, .765) + glare * .8, tile);
          face = mix(face, orange * (.96 + glare * 1.6), hot);
          vec3 col = mix(face, mix(white, vec3(.06, .03, .02), max(hot, tile)), mark * mix(.92, 1., max(hot, tile)));
          vec3 rim = mix(white, vec3(1., .62, .42), hot) * (.42 + .5 * abs(R.y) + .25 * max(0., vL.y));
          col = mix(rim, col, front);
          float near = smoothstep(.42, 0., length((vS - uPointer) * vec2(uAspect, 1.)));
          float light = min(1., vLook.y * (1. + near * .9)) * quiet(vS);
          gl_FragColor = vec4(mix(ink, col, light), 1.);
        }`,
    });
    [solid(sheet, 0.05), solid(tile, 0.16)].forEach((g, set) => {
      const mine = this.items.filter((x) => x.set === set), look = new THREE.InstancedBufferAttribute(new Float32Array(mine.length * 2), 2);
      g.setAttribute("aType", new THREE.InstancedBufferAttribute(new Float32Array(mine.map((x) => x.kind)), 1)); g.setAttribute("aLook", look);
      const mesh = new THREE.InstancedMesh(g, mat, mine.length);
      mesh.frustumCulled = false; this.walls.add(mesh); this.sets.push({ mesh, look });
    });
  }

  private buildWalls() {
    for (let d = 0; d < WALLS; d++) {
      const m = new THREE.ShaderMaterial({
        uniforms: { ...this.u, uOn: { value: 0 }, uHit: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        vertexShader: `varying vec2 vU, vS; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); vS = gl_Position.xy / gl_Position.w; }`,
        fragmentShader: `${SHARED} uniform float uOn, uHit; varying vec2 vU, vS;
          void main() { vec2 size = vec2(${WIDE.toFixed(2)}, ${HIGH.toFixed(2)}), q = min(vU, 1. - vU) * size; float d = min(q.x, q.y), w = fwidth(d), edge = 1. - smoothstep(w * .8, w * 1.8, d);
            float open = step(1. - uOn, vU.y);
            gl_FragColor = vec4(mix(vec3(.075, .075, .078), mix(vec3(.9, .89, .86), vec3(.93, .39, .2), uHit), edge), (.74 + edge * .2) * open * quiet(vS)); }`,
      });
      const p = new THREE.Mesh(new THREE.PlaneGeometry(WIDE, HIGH), m);
      p.rotation.y = -Math.PI / 2; p.position.copy(slot(d, 2, 0)).setZ(0); p.position.x += 0.12;
      this.panes.push(m); this.walls.add(p);
    }
  }

  /** The company. It starts as the merged wall, gets depth, and where the files were there are now windows. */
  private buildCompany() {
    const m = new THREE.ShaderMaterial({
      uniforms: { ...this.u, uSize: { value: V(1, 1, 1) }, uIn: { value: 0 }, uLive: { value: 0 } }, transparent: true,
      vertexShader: `uniform vec3 uSize; varying vec3 vP, vN; varying vec4 vC; void main() { vP = position * uSize; vN = normal; vC = gl_Position = projectionMatrix * modelViewMatrix * vec4(position * uSize, 1.); }`,
      fragmentShader: `${SHARED} uniform vec3 uSize; uniform float uIn, uLive; varying vec3 vP, vN; varying vec4 vC;
        void main() {
          vec3 q = uSize * .5 - abs(vP - vec3(0., uSize.y * .5, 0.)), orange = vec3(.93, .39, .2); float d = q.x + q.y + q.z - min(q.x, min(q.y, q.z)) - max(q.x, max(q.y, q.z)), w = fwidth(d), edge = 1. - smoothstep(w * .8, w * 1.9, d);
          float side = step(.5, abs(vN.x)), wall = 1. - step(.5, abs(vN.y)), n = mix(${COLS}., 4., side);
          vec2 at = vec2(mix(vP.x / uSize.x, vP.z / uSize.z, side) + .5, vP.y / uSize.y), grid = (at - vec2(.04, .03)) / vec2(.92, .93) * vec2(n, ${ROWS}.), cell = floor(grid), f = abs(fract(grid) - .5), fw = fwidth(grid);
          float in1 = step(0., grid.x) * step(grid.x, n) * step(0., grid.y) * step(grid.y, ${ROWS}.), front = step(.5, vN.z), door = front * step(cell.y, .5) * step(1.5, cell.x) * step(cell.x, 3.5);
          vec2 half2 = vec2(.32, .3), edge2 = smoothstep(half2 + fw, half2, f);
          float win = edge2.x * edge2.y * in1 * (1. - door), h = fract(sin(dot(cell + vN.xz * 7., vec2(12.99, 78.23))) * 43758.5);
          vec2 dq = abs(grid - vec2(3., .42)) - vec2(.8, .42); float open = front * smoothstep(max(fw.x, fw.y), 0., max(dq.x, dq.y)), seam = smoothstep(fw.x * 1.5, 0., abs(grid.x - 3.));
          float on = smoothstep(h, h + .12, uLive * 1.15);
          vec3 col = vec3(.062, .061, .064) + .045 * side + .02 * (1. - wall);
          col = mix(col, mix(vec3(.2, .198, .195), mix(vec3(.74, .725, .69), orange, step(.78, fract(h * 7.3))), on), win * wall);
          col = mix(col, mix(vec3(.2), orange, smoothstep(0., .2, uLive)) * (1. - .55 * seam), open);
          col = mix(col, vec3(.88, .87, .84), edge);
          gl_FragColor = vec4(mix(vec3(.039, .039, .043), col, quiet(vC.xy / vC.w)), uIn); }`,
    });
    this.block = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), m);
    this.block.frustumCulled = false; this.site.add(this.block);
    // Two departments come in from the side, two through the door
    const dot = new THREE.ShaderMaterial({
      uniforms: this.u, vertexShader: `varying vec4 vC; void main() { vC = gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `${SHARED} varying vec4 vC; void main() { gl_FragColor = vec4(mix(vec3(.039, .039, .043), vec3(.93, .39, .2), quiet(vC.xy / vC.w)), 1.); }`,
    });
    AROUND.forEach(([x, z], d) => {
      const path = new THREE.CurvePath<THREE.Vector3>(), turn = d < 2 ? V(x, 0, 0) : V(0, 0, z), end = d < 2 ? V(-BLOCK.x / 2, 0, 0) : V(0, 0, BLOCK.z / 2);
      path.add(new THREE.LineCurve3(V(x, 0, z), turn)); path.add(new THREE.LineCurve3(turn, end));
      this.line(this.site, path, 0.06, 80, (t) => ease(SHAPE + 1.2 + d * 0.1, SHAPE + 2.5 + d * 0.1, t));
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 14), dot); m.position.set(x, 0, z); this.site.add(m); this.dots.push(m);
    });
  }

  private line(parent: THREE.Group, curve: THREE.Curve<THREE.Vector3>, r: number, parts: number, at: (t: number) => number) {
    // Once solid, once as a faint glow that also shows through the walls
    [false, true].forEach((glow) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: { ...this.u, uTo: { value: 0 } }, transparent: glow, depthTest: !glow, depthWrite: !glow,
        vertexShader: `varying float vA; varying vec2 vS; void main() { vA = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); vS = gl_Position.xy / gl_Position.w; }`,
        fragmentShader: `${SHARED} uniform float uTo; varying float vA; varying vec2 vS;
          void main() { if (vA > uTo) discard; float q = quiet(vS) * smoothstep(0., .07, vA), run = smoothstep(.06, 0., abs(fract(vA * 2. - uTime * .35) - .5));
            vec3 c = mix(vec3(.93, .39, .2), vec3(1., .72, .5), run * .8); gl_FragColor = ${glow ? "vec4(c, (.13 + run * .12) * q)" : "vec4(mix(vec3(.039, .039, .043), c, q), 1.)"}; }`,
      });
      const m = new THREE.Mesh(new THREE.TubeGeometry(curve, parts, r * (glow ? 2.6 : 1), 8), mat);
      m.frustumCulled = false; m.renderOrder = glow ? 6 : 1;
      parent.add(m); this.lines.push({ mat, at });
    });
  }

  /** The orange line. It goes through all four walls, and on each wall it reaches what belongs to it. */
  private buildLines() {
    const nodes = HOT.map((h, d) => slot(d, h[0][0], h[0][1])), end = nodes[3];
    const main = new THREE.CatmullRomCurve3([nodes[0].clone().add(V(-9, -1, 0)), nodes[0].clone().add(V(-3, 0, 0)), ...nodes.flatMap((n) => [n.clone().add(V(-0.7, 0, 0)), n.clone().add(V(0.7, 0, 0))]), end.clone().add(V(4, 1.2, 0))], false, "centripetal");
    const dots = main.getSpacedPoints(600), where = (v: THREE.Vector3) => dots.reduce((b, x, i) => (x.distanceTo(v) < dots[b].distanceTo(v) ? i : b), 0) / 600;
    const us = nodes.map(where), stop = us[3] + 0.03;
    this.hits = us.map((x) => LINE[0] + (x / stop) * (LINE[1] - LINE[0]));
    this.line(this.walls, main, 0.055, 700, (t) => stop * span(LINE[0], LINE[1], t) + (1 - stop) * ease(LINE[1], LINE[1] + 0.7, t) - 1.01 * ease(MERGE - 0.1, MERGE + 0.9, t));
    HOT.forEach((h, d) => h.slice(1).forEach(([r, c]) => {
      const a = nodes[d], b = slot(d, r, c), x = a.x - 0.1, path = new THREE.CurvePath<THREE.Vector3>();
      path.add(new THREE.LineCurve3(V(x, a.y, a.z), V(x, b.y, a.z))); path.add(new THREE.LineCurve3(V(x, b.y, a.z), V(x, b.y, b.z)));
      this.line(this.walls, path, 0.032, 60, (t) => span(this.hits[d] + 0.1, this.hits[d] + 0.75, t) - 1.01 * ease(MERGE - 0.1, MERGE + 0.6, t));
    }));
  }

  /** Point the camera. The walls swing slowly round while the line goes through them. */
  private aim(cam: THREE.PerspectiveCamera, t: number, x = 0, y = 0) {
    const turn = (this.small ? -1.12 : -0.98) + 0.26 * ease(8.5, 16, t) + x * 0.2, tip = (this.small ? 0.5 : 0.26) + (this.small ? 0 : 0.2) * ease(MERGE, SHAPE + 1, t) - y * 0.12;
    cam.position.set(Math.sin(turn) * Math.cos(tip), Math.sin(tip), Math.cos(turn) * Math.cos(tip)).multiplyScalar(this.dist);
    cam.lookAt(0, 0, 0); cam.updateMatrixWorld();
  }

  private m = new THREE.Matrix4(); private p = V(0, 0, 0); private q = new THREE.Quaternion(); private turned = new THREE.Quaternion(); private s = V(1, 1, 1);
  private flat = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -Math.PI / 2); private front = this.flat.clone().invert();

  private draw() {
    const t = this.t, a = this.view, dim = 1 - 0.5 * ease(LINE[0], LINE[0] + 1, t) + 0.4 * ease(MERGE, MERGE + 1, t), done = ease(HOME[0], HOME[1], t);
    this.items.forEach((it, i) => {
      const h = this.home[i], go = ease(0, 1.5, t - it.launch), hit = this.hits[it.wall] + (it.hot > 0 ? 0.7 : 0), hot = it.hot < 0 ? 0 : ease(hit - 0.05, hit + 0.2, t);
      // The files melt away once the walls are one: from here on it is about the whole company
      const off = ease(0, 0.7, t - MERGE - 1.0 - rnd(i, 22) * 0.5), show = ease(0, 0.6, t - 0.05 - (i < ROW ? i * 0.09 : 0.3 + rnd(i, 4) * 1.1));
      this.p.lerpVectors(h.p, it.at, go); this.p.x -= 0.22 * hot;
      this.p.y += Math.sin(t * 0.9 + i * 1.3) * 0.14 * h.s * (1 - go) + Math.sin(go * Math.PI) * 1.6; this.p.x -= Math.sin(go * Math.PI) * 2.5;
      this.q.slerpQuaternions(h.q, this.flat, go);
      this.s.setScalar(Math.max(0.0001, (h.s + (1 - h.s) * go) * show * (1 - off)));
      const { mesh, look } = this.sets[it.set];
      mesh.setMatrixAt(it.n, this.m.compose(this.p, this.q, this.s));
      look.setXY(it.n, hot, (h.light + (0.95 - h.light) * go) * (it.hot < 0 ? dim : dim + (1 - dim) * hot));
    });
    this.sets.forEach(({ mesh, look }) => { mesh.visible = t < MERGE + 2.2; mesh.instanceMatrix.needsUpdate = look.needsUpdate = true; });
    const melt = 1 - ease(SHAPE - 0.5, SHAPE, t);
    this.panes.forEach((m, d) => { m.visible = t > 4.4 + d * 0.2 && t < SHAPE; m.uniforms.uOn.value = ease(4.4 + d * 0.2, 5.6 + d * 0.2, t); m.uniforms.uHit.value = ease(this.hits[d], this.hits[d] + 0.3, t) * melt; });
    this.lines.forEach((l) => { l.mat.uniforms.uTo.value = l.at(t); });
    this.u.uTime.value = t; this.u.uFade.value = 1 - ease(TOTAL - 0.6, TOTAL - 0.05, t);
    // The mouse turns the scene, and scrolling pulls the walls apart. When all is connected they slide into each other and turn to the front.
    const calm = 1 - 0.8 * done, merge = ease(MERGE, MERGE + 1.3, t), face = ease(MERGE + 0.3, MERGE + 1.9, t), deep = ease(SHAPE, SHAPE + 1.1, t);
    this.turned.setFromAxisAngle(V(0, 1, 0), this.facing + 0.62 - 0.14 * ease(SHAPE, HOME[1], t));
    this.walls.scale.x = (1 + a.scroll * 0.4) * (1 - 0.985 * merge);
    this.walls.quaternion.identity().slerp(this.turned.multiply(this.front), face); this.site.quaternion.copy(this.walls.quaternion).multiply(this.flat);
    const { block, site } = this, g = block.material.uniforms, size = g.uSize.value as THREE.Vector3;
    size.set(WIDE, HIGH, 0.2).lerp(BLOCK, deep); site.visible = t > SHAPE - 0.5;
    site.position.y = -HIGH / 2 + (GROUND + HIGH / 2) * deep; site.updateMatrixWorld();
    g.uIn.value = 1 - melt; g.uLive.value = ease(SHAPE + 2.2, SHAPE + 3.7, t); this.u.uDim.value = 1 - 0.3 * done;
    this.dots.forEach((x, d) => x.scale.setScalar(Math.max(0.001, ease(SHAPE + 0.9 + d * 0.1, SHAPE + 1.3 + d * 0.1, t))));
    this.aim(this.cam, t, a.x * calm, a.y * calm);
    this.gl.render(this.scene, this.cam);

    // Words stay in the page, so they are sharp
    const put = (el: HTMLElement, p: THREE.Vector3, ax: number, ay: number, alpha: number, size = 1) => {
      p.project(this.cam);
      const w = el.offsetWidth, h = el.offsetHeight, x = Math.min(this.w - w - (this.small ? 8 : 20), Math.max(8, ((p.x + 1) / 2) * this.w - w * ax)), y = Math.min(this.foot - h, Math.max(this.top, ((1 - p.y) / 2) * this.h - h * ay));
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${size.toFixed(3)})`; el.style.opacity = (alpha * this.u.uFade.value).toFixed(2);
    };
    this.o.tags.forEach((el, d) => {
      put(el, V(slot(d, 0, 0).x * this.walls.scale.x, HIGH / 2 + 0.3, -WIDE / 2), 0, 1, ease(5.4 + d * 0.2, 6 + d * 0.2, t) * (1 - ease(STARTS[3], MERGE + 0.2, t)));
      el.classList.toggle("on", t > this.hits[d] + 0.1);
    });
    // The names around the company, then the page, which comes out of the company and stays in front of it
    this.o.parts.forEach((el, d) => {
      const gone = 1 - ease(HOME[0] - 0.1, HOME[0] + 0.3, t);
      if (d < 4) { const [x, z] = AROUND[d]; put(el, site.localToWorld(V(x, d === 1 ? 0 : d ? -0.4 : 0.45, z)), d === 1 ? 1.3 : 0.5, d === 1 ? 0.5 : d ? 0 : 1, ease(SHAPE + 1 + d * 0.1, SHAPE + 1.5 + d * 0.1, t) * gone); }
      else put(el, site.localToWorld(V(0, size.y + 1.9, 0)), 0.5, 1, ease(SHAPE + 0.9, SHAPE + 1.5, t) * gone);
    });
    const grown = ease(HOME[0], HOME[1], t);
    put(this.o.card, site.localToWorld(V(0, size.y / 2, 0)).lerp(V(0, this.cardY, 0).applyQuaternion(this.cam.quaternion), grown), 0.5, 0.5, ease(HOME[0], HOME[0] + 0.3, t), 0.06 + 0.94 * grown);
    // The page fills in: what each department knew, then the plan, then a person approves it
    ["in", "on", "ok"].forEach((x, k) => this.o.card.classList.toggle(x, t > [23.9, 25.6, 28.1][k]));
    const i = STARTS.filter((x) => x <= t).length - 1;
    this.step = i;
    this.o.onTime(i, (t - STARTS[i]) / TIMES[i]);
  }

  /** Open one step. With reduced motion it shows how that step ends. */
  go(i: number) { this.t = this.o.still ? STARTS[i] + TIMES[i] - 0.8 : STARTS[i] + 0.01; this.paused = false; this.draw(); }
  pause(on: boolean) { this.paused = on; }

  /** x and y: the middle of the scene (0 to 1). room: its width. copy: the headline's box. top and foot: the free height. All in pixels. */
  resize(w: number, h: number, x: number, y: number, room: number, copy: DOMRect | null, top: number, foot: number) {
    Object.assign(this, { w, h, top, foot, small: w < 700 });
    this.gl.setPixelRatio(Math.min(devicePixelRatio, 2)); this.gl.setSize(w, h, false);
    const half = Math.tan((this.cam.fov * Math.PI) / 360), free = foot - top;
    this.cam.aspect = w / h;
    this.dist = Math.max(((this.small ? 19 : 20.5) * h) / (2 * half * room), ((this.small ? 17 : 13.6) * h) / (2 * half * free));
    this.cam.setViewOffset(w, h, (0.5 - x) * w, (0.5 - y) * h, w, h);
    this.u.uAspect.value = w / h; this.u.uBand.value.set(1 - (foot / h) * 2, 1 - (top / h) * 2);
    if (copy) this.u.uCopy.value.set((copy.left + copy.width / 2) / w * 2 - 1, 1 - (copy.top + copy.height / 2) / h * 2, copy.width / w, copy.height / h); else this.u.uCopy.value.set(-9, 0, 1, 1);

    // The files and systems start as a big row in front, with all the others floating behind it
    const cam = this.cam.clone(); this.aim(cam, 0); cam.updateProjectionMatrix();
    const dir = V(0, 0, 0), left = x * w - room / 2;
    const spot = (px: number, py: number, d: number) => { cam.getWorldDirection(dir); const p = V((px / w) * 2 - 1, 1 - (py / h) * 2, 0.5).unproject(cam).sub(cam.position).normalize(); return p.multiplyScalar(d / p.dot(dir)).add(cam.position); };
    const cells: [number, number][] = [], want = COUNT - ROW;
    for (let c = Math.sqrt((w * free) / want); cells.length < want; c *= 0.97) {
      cells.length = 0;
      for (let r = 0; (r + 0.5) * c * 1.15 < free; r++) for (let k = 0; (k + 0.2) * c < w; k++) {
        const px = (k + (r % 2) * 0.5 + 0.2) * c, py = top + (r + 0.5) * c * 1.15;
        if (!copy || px > copy.right + 20 || py < copy.top - 10 || py > copy.bottom + 20) cells.push([px, py]);
      }
    }
    cells.sort((a, b) => rnd(a[0] + a[1] * 3, 5) - rnd(b[0] + b[1] * 3, 5));
    this.home = this.items.slice(0, COUNT).map((_, i) => {
      const row = i < ROW, k = i / (ROW - 1), d = this.dist * (row ? 0.72 - k * 0.12 : 0.95 + rnd(i, 6) * 0.5);
      const size = row ? room * (0.08 + 0.07 * k) : Math.sqrt((w * free) / COUNT) * (0.42 + rnd(i, 7) * 0.26);
      const [px, py] = row ? [left + room * (0.06 + 0.52 * k + 0.33 * k * k), top + free * (0.5 + 0.06 * k)] : cells[i - ROW];
      const q = cam.quaternion.clone().multiply(new THREE.Quaternion().setFromEuler(row ? new THREE.Euler(0.04, -0.5, 0) : new THREE.Euler((rnd(i, 8) - 0.5) * 0.5, (rnd(i, 9) - 0.5) * 1.3, (rnd(i, 10) - 0.5) * 0.5)));
      return { p: spot(px, py, d), q, s: (size / h) * 2 * half * d, light: row ? 1 : 0.62 - rnd(i, 6) * 0.34 };
    });
    // The page ends in the middle of the free height
    this.aim(cam, 20); this.facing = Math.atan2(cam.position.x, cam.position.z); this.px = (2 * half * this.dist) / h;
    this.cardY = (y * h - (top + free / 2)) * this.px;
    this.cam.updateProjectionMatrix();
    if (this.o.still && !this.t) this.go(4); else this.draw();
  }

  /** x and y run from -1 to 1 over the picture. */
  setPointer(x: number, y: number) { this.view.tx = x; this.view.ty = y; this.u.uPointer.value.set(x, -y); }
  /** leave: how far the hero has scrolled away, 0 to 1. step: the step that scrolling holds. 0 lets the story loop, 5 finishes it. */
  setScroll(leave: number, step: number) { this.view.to = Math.min(1, Math.max(0, leave)); if (step !== this.held) this.back = !step; this.held = step; }
  start() {
    if (this.running || this.o.still) return;
    this.running = true; this.last = performance.now();
    const loop = (now: number) => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - this.last) / 1000), a = this.view;
      this.last = now;
      a.x += (a.tx - a.x) * 0.06; a.y += (a.ty - a.y) * 0.06; a.scroll += (a.to - a.scroll) * 0.12;
      const next = this.t + (this.paused ? 0 : dt * SPEED);
      const s = this.held, near = 1 - Math.exp(-dt * 8);
      if (!s && !this.back) this.t = next >= TOTAL ? 0 : next;
      else {
        // Scrolling picks the step: hurry to it, forwards or back, play it, then hold its last picture
        const end = s >= 4 ? END : s ? STARTS[s] + TIMES[s] - 0.8 : 0, from = s > 4 || this.paused ? end : s ? STARTS[s] : 0;
        this.o.card.classList.toggle("quick", s > 4 && this.t < end);
        if (this.t < from) this.t = Math.min(from, Math.max(next, this.t + (from - this.t) * near));
        else if (this.t > end) this.t = Math.max(end, Math.min(this.t - dt * SPEED, this.t + (end - this.t) * near));
        else this.t = Math.min(end, next);
        if (!s && !this.t) this.back = false;
      }
      this.draw();
    };
    this.raf = requestAnimationFrame(loop);
  }
  stop() { this.running = false; cancelAnimationFrame(this.raf); }
  dispose() {
    this.stop();
    this.scene.traverse((x) => { const m = x as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material)?.dispose(); });
    this.u.uAtlas.value?.dispose(); this.gl.dispose();
  }
}
