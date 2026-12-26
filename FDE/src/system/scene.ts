// The 3D model of how a deployment fits together, bottom to top: the client's own systems, the
// connectors, the shared map, the agent and the approval screen, with approved actions travelling
// back down into the ERP. Drawn as a technical model: ink fills, 1px hairlines, one orange.
// Loaded on demand (see SystemStage.tsx), so three.js never blocks the first paint.
import {
  AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, DirectionalLight, EdgesGeometry,
  Group, InstancedMesh, Line, LineBasicMaterial, LineSegments, LinearFilter, Mesh, MeshBasicMaterial, MeshLambertMaterial,
  Object3D, PerspectiveCamera, PlaneGeometry, Scene, SRGBColorSpace, Vector3, WebGLRenderer, type Material,
} from "three";
import { OVERVIEW } from "./views";

export type PanelText = { head: string; title: string; rows: [string, string][]; approve: string; edit: string; reject: string; done: string };
export type LabelId =
  | "erp" | "excel" | "accounting" | "line" | "pos" | "email"
  | "customer" | "order" | "product" | "stock" | "supplier" | "purchase" | "shipment" | "invoice"
  | "context" | "tools" | "guardrails" | "rules" | "log" | "model"
  | "connectors" | "writeback" | "learn"
  | "L0" | "L1" | "L2" | "L3" | "L4";


const PAPER = 0xefeee9, INK2 = 0x17171a, ACCENT = 0xff5a1f;
const LAYER_Y = [0, 2.95, 5.2, 7.75, 10.1];
// Folded: the same layers resting close together, their contents pressed flatter (see `warp`).
const FOLD_Y = [0, 1.0, 1.45, 2.3, 3.6];
const FOLD_K = [0.5, 1, 0.5, 0.62, 1];
const TOP = [1.85, 0.1, 1.35, 1.6, 2.8]; // how far each layer's contents rise above its floor
const FOLD_VIEW = { y: 3.05, w: 14.6 };
const AZ = -0.62; // resting angle of the camera around the model

type View = { y: number; h: number; w: number; az: number; el: number; x?: number; focus: number[]; labels: LabelId[] };
const SYS: LabelId[] = ["erp", "excel", "accounting", "line", "pos", "email"];
const MAP: LabelId[] = ["customer", "order", "product", "stock", "supplier", "purchase", "shipment", "invoice"];
const AGENT: LabelId[] = ["context", "tools", "guardrails", "rules", "log", "model"];
const VIEWS: View[] = [
  { y: 1.0, h: 6.6, w: 12.4, az: -0.5, el: 0.4, focus: [0], labels: SYS },
  { y: 2.3, h: 7.8, w: 12.8, az: -0.78, el: 0.26, focus: [0, 1], labels: ["erp", "excel", "line", "connectors"] },
  { y: 5.35, h: 6.4, w: 12.2, az: -0.4, el: 0.62, focus: [2], labels: MAP },
  { y: 7.9, h: 5.6, w: 10.2, az: -0.7, el: 0.5, focus: [3], labels: AGENT },
  { y: 10.9, h: 4.6, w: 7.6, az: -0.34, el: 0.1, focus: [4], labels: [] },
  { y: 6.3, h: 18.4, w: 15, az: -0.62, el: 0.24, x: 0.7, focus: [0, 4, 5], labels: ["writeback", "erp"] },
  { y: 9.3, h: 7.2, w: 10.4, az: -0.92, el: 0.26, focus: [3, 4, 6], labels: ["rules", "learn"] },
  { y: 5.55, h: 16.4, w: 13.6, az: AZ, el: 0.3, x: 0.2, focus: [0, 1, 2, 3, 4, 5, 6], labels: ["L0", "L1", "L2", "L3", "L4"] },
];

const SYSTEMS: { id: LabelId; x: number; z: number; w: number; h: number; d: number; drawers: number }[] = [
  { id: "erp", x: 0.9, z: 0.1, w: 2.3, h: 1.75, d: 1.7, drawers: 4 },
  { id: "accounting", x: 3.55, z: -1.3, w: 1.35, h: 1.15, d: 1.25, drawers: 2 },
  { id: "excel", x: -3.4, z: -1.35, w: 1.5, h: 0.5, d: 1.15, drawers: 0 },
  { id: "line", x: -3.5, z: 1.35, w: 0.85, h: 0.16, d: 1.45, drawers: 0 },
  { id: "pos", x: 3.6, z: 1.45, w: 1.15, h: 0.7, d: 0.95, drawers: 1 },
  { id: "email", x: -1.35, z: 1.75, w: 1.3, h: 0.14, d: 0.9, drawers: 0 },
];
const NODES: { id: LabelId; x: number; z: number; lift: number }[] = [
  { id: "supplier", x: -3.7, z: -1.6, lift: 0.5 }, { id: "purchase", x: -1.5, z: -0.7, lift: 0.85 },
  { id: "product", x: 0.7, z: 0.1, lift: 1.05 }, { id: "stock", x: 0.3, z: 2.05, lift: 0.5 },
  { id: "order", x: 2.5, z: -0.9, lift: 0.8 }, { id: "customer", x: 3.9, z: 0.95, lift: 0.5 },
  { id: "shipment", x: 1.1, z: -2.2, lift: 0.45 }, { id: "invoice", x: 4.0, z: -2.0, lift: 0.55 },
];
const LINKS: [LabelId, LabelId, boolean][] = [
  ["supplier", "purchase", true], ["purchase", "product", true], ["product", "stock", true], ["product", "order", true],
  ["order", "customer", true], ["order", "shipment", false], ["order", "invoice", false], ["invoice", "customer", false], ["supplier", "product", false],
];
const PARTS: LabelId[] = ["context", "tools", "guardrails", "rules", "log"];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export type SceneOptions = { canvas: HTMLCanvasElement; panel: PanelText; still: boolean; fold: boolean; font: string; onFrame: (project: (id: LabelId) => { x: number; y: number; o: number }) => void };

export class SystemScene {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(24, 1, 0.1, 200);
  private raf = 0;
  private running = false;
  private w = 1;
  private h = 1;
  private t = 0;
  private last = 0;
  private view = OVERVIEW;
  /** Live camera and layer state, always easing toward the current view. */
  private cur = { y: 5.55, h: 16.4, w: 13.6, az: AZ, el: 0.3, x: 0.2 };
  private em = [1, 1, 1, 1, 1, 1, 1];
  private groups: Group[] = [];
  /** Per layer: the rigid contents, how far it has opened (0 folded, 1 open) and its speed. */
  private solids: Group[] = [];
  private lift: { p: number; v: number }[] = [];
  private openTo = 1;
  private openAt = 0;
  /** Lines that run between layers, so they stretch as the layers move. */
  private ropes: { attr: BufferAttribute; ys: number[] }[] = [];
  private mats: { m: Material & { opacity: number }; layer: number; base: number }[] = [];
  private anchors = new Map<LabelId, { p: Vector3; layer: number; o: number }>();
  private drawers: { mesh: Object3D; z: number; i: number; sys: LabelId }[] = [];
  private cubes: Object3D[] = [];
  private hot: LineBasicMaterial[] = [];
  private plates: { m: MeshLambertMaterial; layer: number; base: number }[] = [];
  private streams: { curve: CatmullRomCurve3; layer: number; accent: boolean; n: number }[] = [];
  private dots!: { paper: InstancedMesh; accent: InstancedMesh };
  private panel!: { tex: CanvasTexture; ctx: CanvasRenderingContext2D; state: number };
  private orbit = { x: 0, y: 0, tx: 0, ty: 0 };
  private tmp = new Vector3();
  private dummy = new Object3D();

  constructor(private o: SceneOptions) {
    this.renderer = new WebGLRenderer({ canvas: o.canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.scene.add(new AmbientLight(0xffffff, 1.5));
    const sun = new DirectionalLight(0xffffff, 1.9);
    sun.position.set(-4, 9, 7);
    this.scene.add(sun);
    for (let i = 0; i < 7; i++) { const g = new Group(), s = new Group(); g.add(s); this.groups.push(g); this.solids.push(s); this.scene.add(g); }
    this.openTo = o.fold ? 0 : 1;
    this.lift = LAYER_Y.map(() => ({ p: this.openTo, v: 0 }));
    this.buildSystems();
    this.buildConnectors();
    this.buildMap();
    this.buildAgent();
    this.buildPanel();
    this.buildPaths();
    this.buildDots();
  }

  /* ---------- materials ---------- */
  private track<T extends Material>(m: T, layer: number, base: number): T {
    m.transparent = true;
    this.mats.push({ m: m as T & { opacity: number }, layer, base });
    return m;
  }
  private fill(layer: number, color = INK2, base = 1) { return this.track(new MeshLambertMaterial({ color, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }), layer, base); }
  private stroke(layer: number, base = 0.5, color = PAPER) { return this.track(new LineBasicMaterial({ color }), layer, base); }

  private box(layer: number, w: number, h: number, d: number, f: Material, s: Material) {
    const g = new BoxGeometry(w, h, d);
    const m = new Mesh(g, f);
    m.add(new LineSegments(new EdgesGeometry(g), s));
    this.solids[layer].add(m);
    return m;
  }
  private line(layer: number, pts: Vector3[], m: Material) {
    const l = new Line(new BufferGeometry().setFromPoints(pts), m);
    this.solids[layer].add(l);
    return l;
  }
  private rope(layer: number, pts: Vector3[], m: Material) {
    const l = new Line(new BufferGeometry().setFromPoints(pts), m);
    l.frustumCulled = false;
    this.groups[layer].add(l);
    this.ropes.push({ attr: l.geometry.getAttribute("position") as BufferAttribute, ys: pts.map((p) => p.y) });
  }
  private floor(i: number) { return lerp(FOLD_Y[i], LAYER_Y[i], this.lift[i].p); }
  private press(i: number) { return lerp(FOLD_K[i], 1, clamp(this.lift[i].p)); }
  /** Where a height in the open model sits right now: rigid inside a layer, stretched between layers. */
  private warp(y: number) {
    let i = 4;
    while (i > 0 && y < LAYER_Y[i]) i--;
    const top = LAYER_Y[i] + TOP[i];
    if (y <= top || i === 4) return this.floor(i) + (y - LAYER_Y[i]) * this.press(i);
    return lerp(this.floor(i) + TOP[i] * this.press(i), this.floor(i + 1), (y - top) / (LAYER_Y[i + 1] - top));
  }
  /** Floor plate of a layer: a hairline frame with a fine grid. */
  private plate(layer: number, w: number, d: number, y: number, fillOpacity: number, step = 1) {
    const f = this.fill(layer, 0x101012, fillOpacity);
    f.depthWrite = false;
    this.plates.push({ m: f, layer, base: fillOpacity });
    const m = this.box(layer, w, 0.08, d, f, this.stroke(layer, 0.6));
    m.position.y = y;
    m.renderOrder = -1;
    const pts: Vector3[] = [];
    for (let x = -w / 2 + step; x < w / 2 - 0.01; x += step) pts.push(new Vector3(x, y + 0.045, -d / 2), new Vector3(x, y + 0.045, d / 2));
    for (let z = -d / 2 + step; z < d / 2 - 0.01; z += step) pts.push(new Vector3(-w / 2, y + 0.045, z), new Vector3(w / 2, y + 0.045, z));
    const grid = new LineSegments(new BufferGeometry().setFromPoints(pts), this.stroke(layer, 0.12));
    this.solids[layer].add(grid);
  }
  private anchor(id: LabelId, layer: number, x: number, y: number, z: number) { this.anchors.set(id, { p: new Vector3(x, y, z), layer, o: 0 }); }

  /* ---------- layers ---------- */
  private buildSystems() {
    const y0 = LAYER_Y[0];
    this.plate(0, 10.4, 6, y0, 0.9);
    const body = this.fill(0), face = this.fill(0, 0x222226), edge = this.stroke(0, 0.8), soft = this.stroke(0, 0.34);
    SYSTEMS.forEach((s) => {
      const m = this.box(0, s.w, s.h, s.d, body, edge);
      m.position.set(s.x, y0 + 0.05 + s.h / 2, s.z);
      const dh = (s.h - 0.08) / Math.max(1, s.drawers);
      for (let i = 0; i < s.drawers; i++) {
        const dr = new Group();
        const g = new BoxGeometry(s.w - 0.12, dh - 0.06, s.d * 0.8);
        const dm = new Mesh(g, face);
        dm.position.z = -s.d * 0.4 + 0.02;
        dm.add(new LineSegments(new EdgesGeometry(g), edge));
        const handle = new Mesh(new BoxGeometry(s.w * 0.26, 0.035, 0.05), this.track(new MeshBasicMaterial({ color: s.id === "erp" && i === 1 ? ACCENT : PAPER }), 0, 0.85));
        handle.position.z = 0.05;
        dr.add(dm, handle);
        const z = s.z + s.d / 2;
        dr.position.set(s.x, y0 + 0.09 + dh * (i + 0.5), z);
        this.solids[0].add(dr);
        this.drawers.push({ mesh: dr, z, i, sys: s.id });
      }
      if (!s.drawers) {
        // Sheets, a phone and an envelope: a few ruled lines on the top face.
        const top = y0 + 0.055 + s.h, pts: Vector3[] = [];
        if (s.id === "email") pts.push(new Vector3(-s.w / 2, 0, -s.d / 2), new Vector3(0, 0, s.d * 0.12), new Vector3(0, 0, s.d * 0.12), new Vector3(s.w / 2, 0, -s.d / 2));
        else for (let i = 1; i < 6; i++) pts.push(new Vector3(-s.w * 0.36, 0, -s.d / 2 + (s.d * i) / 6), new Vector3(s.w * (i % 2 ? 0.36 : 0.12), 0, -s.d / 2 + (s.d * i) / 6));
        const l = new LineSegments(new BufferGeometry().setFromPoints(pts), soft);
        l.position.set(s.x, top, s.z);
        this.solids[0].add(l);
        if (s.id === "excel") for (let i = 1; i < 4; i++) {
          const ring = new LineSegments(new EdgesGeometry(new BoxGeometry(s.w, 0.001, s.d)), soft);
          ring.position.set(s.x, y0 + 0.05 + (s.h * i) / 4, s.z);
          this.solids[0].add(ring);
        }
      }
      this.anchor(s.id, 0, s.x, y0 + s.h + 0.42, s.z);
    });
    this.anchor("L0", 0, -5.2, y0, 3);
  }

  private buildConnectors() {
    const y = LAYER_Y[1];
    const frame = this.stroke(1, 0.65), port = this.stroke(1, 0.9, ACCENT), wire = this.stroke(1, 0.26);
    const w = 5.2, d = 3;
    this.line(1, [new Vector3(-w, y, -d), new Vector3(w, y, -d), new Vector3(w, y, d), new Vector3(-w, y, d), new Vector3(-w, y, -d)], frame);
    const marks: Vector3[] = [];
    for (let x = -4; x <= 4; x += 2) for (let z = -2; z <= 2; z += 2) marks.push(new Vector3(x - 0.08, y, z), new Vector3(x + 0.08, y, z), new Vector3(x, y, z - 0.08), new Vector3(x, y, z + 0.08));
    this.solids[1].add(new LineSegments(new BufferGeometry().setFromPoints(marks), this.stroke(1, 0.4)));
    SYSTEMS.forEach((s) => {
      const g = new BoxGeometry(0.42, 0.14, 0.42);
      const p = new Mesh(g, this.fill(1, 0x1d1d20));
      p.position.set(s.x, y, s.z);
      p.add(new LineSegments(new EdgesGeometry(g), port));
      this.solids[1].add(p);
      const top = LAYER_Y[0] + s.h + 0.06, up = LAYER_Y[2] - 0.05;
      this.rope(1, [new Vector3(s.x, top, s.z), new Vector3(s.x, up, s.z)], wire);
      this.streams.push({ curve: new CatmullRomCurve3([new Vector3(s.x, top, s.z), new Vector3(s.x, (top + up) / 2, s.z), new Vector3(s.x, up, s.z)]), layer: 1, accent: false, n: s.id === "erp" ? 7 : 4 });
    });
    this.anchor("connectors", 1, 3.6, y + 0.35, 1.45);
    this.anchor("L1", 1, -w, y, d);
  }

  private buildMap() {
    const y = LAYER_Y[2];
    this.plate(2, 10.4, 6, y, 0.72);
    const node = this.fill(2, 0x2a2a2e), edge = this.stroke(2, 0.95), stem = this.stroke(2, 0.22), cool = this.stroke(2, 0.32);
    const pos = new Map<LabelId, Vector3>();
    NODES.forEach((n) => {
      const p = new Vector3(n.x, y + n.lift, n.z);
      pos.set(n.id, p);
      const s = n.id === "product" ? 0.46 : 0.32;
      const isHot = n.id === "product";
      const m = this.box(2, s, s, s, isHot ? this.track(new MeshLambertMaterial({ color: ACCENT }), 2, 1) : node, isHot ? this.stroke(2, 1, ACCENT) : edge);
      m.position.copy(p);
      this.line(2, [new Vector3(n.x, y + 0.05, n.z), p], stem);
      this.anchor(n.id, 2, n.x, p.y + 0.42, n.z);
    });
    LINKS.forEach(([a, b, h]) => {
      const m = h ? this.stroke(2, 0.95, ACCENT) : cool;
      if (h) this.hot.push(m as LineBasicMaterial);
      const pa = pos.get(a)!, pb = pos.get(b)!;
      this.line(2, [pa, pb], m);
      if (h) this.streams.push({ curve: new CatmullRomCurve3([pa, pa.clone().lerp(pb, 0.5), pb]), layer: 2, accent: true, n: 1 });
    });
    // The map feeds the agent above it.
    const from = pos.get("product")!, to = new Vector3(0, LAYER_Y[3] + 0.1, 0);
    this.rope(3, [from, to], this.stroke(3, 0.3));
    this.streams.push({ curve: new CatmullRomCurve3([from, from.clone().lerp(to, 0.5), to]), layer: 3, accent: false, n: 4 });
    this.anchor("L2", 2, -5.2, y, 3);
  }

  private buildAgent() {
    const y = LAYER_Y[3];
    this.plate(3, 7.8, 5, y, 0.6);
    const cy = y + 0.95;
    [0.5, 0.86, 1.2].forEach((s, i) => {
      const g = new BoxGeometry(s, s, s);
      const c = new Group();
      if (i === 0) c.add(new Mesh(g, this.track(new MeshLambertMaterial({ color: ACCENT }), 3, 1)));
      c.add(new LineSegments(new EdgesGeometry(g), this.stroke(3, i === 0 ? 1 : 0.7 - i * 0.18, i === 0 ? ACCENT : PAPER)));
      c.position.set(0, cy, 0);
      this.solids[3].add(c);
      this.cubes.push(c);
    });
    const tab = this.fill(3, 0x222226), edge = this.stroke(3, 0.75), link = this.stroke(3, 0.3);
    PARTS.forEach((id, i) => {
      const a = -Math.PI * 0.92 + (i / PARTS.length) * Math.PI * 2;
      const x = Math.cos(a) * 3.05, z = Math.sin(a) * 1.85;
      const m = this.box(3, 1.05, 0.3, 0.66, tab, id === "rules" ? this.stroke(3, 1, ACCENT) : edge);
      m.position.set(x, y + 0.22, z);
      this.line(3, [new Vector3(x, y + 0.38, z), new Vector3(x * 0.25, cy, z * 0.25)], link);
      this.anchor(id, 3, x, y + 0.74, z);
    });
    this.anchor("model", 3, 0, cy + 1.02, 0);
    this.anchor("L3", 3, -3.9, y, 2.5);
    // Agent to approval screen.
    const a = new Vector3(0, cy + 0.6, 0), b = new Vector3(0, LAYER_Y[4] - 0.05, 0);
    this.rope(4, [a, b], this.stroke(4, 0.4, ACCENT));
    this.streams.push({ curve: new CatmullRomCurve3([a, a.clone().lerp(b, 0.5), b]), layer: 4, accent: true, n: 2 });
  }

  private buildPanel() {
    const cv = document.createElement("canvas");
    cv.width = 1200; cv.height = 720;
    const tex = new CanvasTexture(cv);
    tex.colorSpace = SRGBColorSpace;
    tex.minFilter = LinearFilter; tex.generateMipmaps = false;
    tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    this.panel = { tex, ctx: cv.getContext("2d")!, state: -1 };
    const w = 4.5, h = 2.7, y = LAYER_Y[4] + h / 2;
    const g = new Group();
    const back = new BoxGeometry(w + 0.12, h + 0.12, 0.12);
    const bm = new Mesh(back, this.fill(4, 0x111113));
    bm.position.z = -0.07;
    bm.add(new LineSegments(new EdgesGeometry(back), this.stroke(4, 0.7)));
    const front = new Mesh(new PlaneGeometry(w, h), this.track(new MeshBasicMaterial({ map: tex, toneMapped: false }), 4, 1));
    front.position.z = 0.012;
    g.add(bm, front);
    g.position.y = y;
    g.rotation.y = -0.34;
    this.solids[4].add(g);
    this.anchor("L4", 4, -2.2, LAYER_Y[4], 0.8);
    this.drawPanel(0);
  }

  private buildPaths() {
    const yTop = LAYER_Y[4] + 1.1, erp = SYSTEMS[0];
    // Write-back: out of the approval screen, down the outside, into the ERP's own drawer.
    const wb = new CatmullRomCurve3([
      new Vector3(2.2, yTop, -0.6), new Vector3(5.4, yTop - 0.5, -0.2), new Vector3(6.5, 8, 0.7), new Vector3(6.5, 3.4, 1.7),
      new Vector3(5.5, 0.95, 2.6), new Vector3(3.2, 0.72, 2.5), new Vector3(erp.x + 0.35, 0.72, erp.z + erp.d / 2 + 0.5),
    ], false, "catmullrom", 0.35);
    this.rope(5, wb.getPoints(120), this.stroke(5, 0.95, ACCENT));
    this.streams.push({ curve: wb, layer: 5, accent: true, n: 9 });
    this.anchor("writeback", 5, 6.5, 6, 1.1);
    // Learning loop: a correction becomes a rule the agent reads next time.
    const a = this.anchors.get("rules")!.p;
    const ln = new CatmullRomCurve3([new Vector3(-2.1, yTop + 0.4, 0.8), new Vector3(-4.7, yTop - 0.2, 1.1), new Vector3(-5, 9.2, 1.6), new Vector3(a.x - 0.9, a.y - 0.35, a.z + 0.3), new Vector3(a.x - 0.55, a.y - 0.5, a.z)], false, "catmullrom", 0.4);
    this.rope(6, ln.getPoints(90), this.stroke(6, 0.95, ACCENT));
    this.streams.push({ curve: ln, layer: 6, accent: true, n: 6 });
    this.anchor("learn", 6, -4.95, 10, 1.3);
  }

  private buildDots() {
    const count = (ac: boolean) => this.streams.filter((s) => s.accent === ac).reduce((n, s) => n + s.n, 0);
    const mk = (color: number, n: number, size: number) => {
      const m = new InstancedMesh(new BoxGeometry(size, size, size), new MeshBasicMaterial({ color: new Color(color) }), n);
      m.frustumCulled = false;
      this.scene.add(m);
      return m;
    };
    this.dots = { paper: mk(PAPER, count(false), 0.09), accent: mk(ACCENT, count(true), 0.12) };
  }

  /* ---------- approval screen texture ---------- */
  setPanel(p: PanelText, font: string) { this.o.panel = p; this.o.font = font; this.panel.state = -1; if (!this.running) this.frame(0); }
  private drawPanel(state: number) {
    if (state === this.panel.state) return;
    this.panel.state = state;
    const { ctx, tex } = this.panel, p = this.o.panel, f = this.o.font, W = 1200, H = 720, X = 64;
    const mono = `"IBM Plex Mono", ${f}`, sans = `"Inter Tight", ${f}`;
    const fit = (s: string, size: number, weight: number, fam: string, max: number) => {
      let z = size; do { ctx.font = `${weight} ${z}px ${fam}`; z -= 2; } while (ctx.measureText(s).width > max && z > 18);
    };
    ctx.fillStyle = "#111113"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#ff5a1f"; ctx.fillRect(X, 62, 20, 20);
    ctx.fillStyle = "#a3a39d"; ctx.textBaseline = "middle"; fit(p.head, 30, 500, mono, W - X * 2 - 40); ctx.fillText(p.head, X + 40, 73);
    ctx.fillStyle = "#efeee9"; fit(p.title, 66, 500, sans, W - X * 2); ctx.fillText(p.title, X, 170);
    p.rows.forEach(([k, v], i) => {
      const y = 272 + i * 82;
      ctx.fillStyle = "rgba(239,238,233,.16)"; ctx.fillRect(X, y - 41, W - X * 2, 2);
      ctx.fillStyle = "#a3a39d"; fit(k, 32, 400, sans, 470); ctx.fillText(k, X, y);
      ctx.fillStyle = i === p.rows.length - 1 ? "#ff5a1f" : "#efeee9"; fit(v, 34, 500, sans, 560); ctx.textAlign = "right"; ctx.fillText(v, W - X, y); ctx.textAlign = "left";
    });
    const by = 566, bh = 92;
    if (state === 2) {
      ctx.fillStyle = "#ff5a1f"; ctx.fillRect(X, by, W - X * 2, bh);
      ctx.fillStyle = "#0a0a0b"; fit("✓  " + p.done, 32, 500, mono, W - X * 2 - 60); ctx.fillText("✓  " + p.done, X + 32, by + bh / 2 + 2);
    } else {
      const bw = (W - X * 2 - 40) / 3;
      [p.approve, p.edit, p.reject].forEach((s, i) => {
        const x = X + i * (bw + 20);
        if (i === 0) { ctx.fillStyle = "#ff5a1f"; ctx.fillRect(x, by, bw, bh); } else { ctx.strokeStyle = "rgba(239,238,233,.4)"; ctx.lineWidth = 2; ctx.strokeRect(x + 1, by + 1, bw - 2, bh - 2); }
        ctx.fillStyle = i === 0 ? "#0a0a0b" : "#efeee9"; fit(s, 30, 500, mono, bw - 36); ctx.textAlign = "center"; ctx.fillText(s, x + bw / 2, by + bh / 2 + 2); ctx.textAlign = "left";
      });
    }
    tex.needsUpdate = true;
  }

  /* ---------- control ---------- */
  setView(v: number) { this.view = v; if (this.o.still) this.settle(); }
  /** Spring the folded layers apart (only for a scene made with `fold`). */
  open() { this.openTo = 1; this.openAt = this.t + 0.7; if (this.o.still) this.settle(); }
  /** Pointer drift or drag, in radians around the resting angle. */
  setOrbit(x: number, y: number, now = false) { this.orbit.tx = x; this.orbit.ty = y; if (now) { this.orbit.x = x; this.orbit.y = y; } if (this.o.still) this.settle(); }
  resize(w: number, h: number) {
    if (!w || !h) return;
    this.w = w; this.h = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    if (!this.running) this.frame(0);
  }
  start() { if (this.running || this.o.still) { if (this.o.still) this.settle(); return; } this.running = true; this.last = performance.now(); this.raf = requestAnimationFrame(this.loop); }
  stop() { this.running = false; cancelAnimationFrame(this.raf); }
  private settle() { this.frame(30); }
  private loop = (now: number) => {
    if (!this.running) return;
    const dt = clamp((now - this.last) / 1000, 0, 0.05);
    this.last = now;
    this.frame(dt);
    this.raf = requestAnimationFrame(this.loop);
  };

  /** Each layer follows on a light spring, one after another from the bottom up. */
  private unfold(dt: number) {
    this.lift.forEach((l, i) => {
      if (dt > 1) { l.p = this.openTo; l.v = 0; return; }
      if (this.t - this.openAt >= i * 0.12) l.v += (this.openTo - l.p) * 22 * dt - l.v * 7.4 * dt;
      l.p += l.v * dt;
    });
    this.solids.forEach((s, i) => {
      if (i > 4) return;
      s.scale.y = this.press(i);
      s.position.y = this.floor(i) - LAYER_Y[i] * s.scale.y;
    });
    this.ropes.forEach(({ attr, ys }) => { ys.forEach((y, i) => attr.setY(i, this.warp(y))); attr.needsUpdate = true; });
  }

  private frame(dt: number) {
    const v = VIEWS[this.view], c = this.cur;
    this.t += this.o.still ? 0 : dt;
    const k = 1 - Math.exp(-dt * 3.2);
    (["y", "h", "w", "az", "el"] as const).forEach((p) => { c[p] = lerp(c[p], v[p], k); });
    c.x = lerp(c.x, v.x ?? 0, k);
    if (this.o.fold) this.unfold(dt);
    const open01 = clamp(this.lift.reduce((n, l) => n + l.p, 0) / 5);
    if (this.o.fold) { c.y = lerp(FOLD_VIEW.y, v.y, open01); c.w = lerp(FOLD_VIEW.w, v.w, open01); }
    this.orbit.x = lerp(this.orbit.x, this.orbit.tx, 1 - Math.exp(-dt * 6));
    this.orbit.y = lerp(this.orbit.y, this.orbit.ty, 1 - Math.exp(-dt * 6));
    for (let i = 0; i < 7; i++) {
      const on = v.focus.includes(i);
      // The two paths only exist in the views that talk about them; other layers stay as ghosts.
      this.em[i] = lerp(this.em[i], on ? (i >= 5 ? open01 * open01 : 1) : i >= 5 ? 0 : 0.13, this.o.fold ? 1 - Math.exp(-dt * 8) : k);
      this.groups[i].visible = this.em[i] > 0.01;
    }
    this.mats.forEach(({ m, layer, base }) => { m.opacity = base * this.em[layer]; });
    // Folded, the floors are solid so the stack reads as closed; they turn to glass as it opens.
    if (this.o.fold) this.plates.forEach(({ m, layer, base }) => {
      const p = clamp(this.lift[layer].p * 1.6);
      m.opacity = lerp(1, base, p);
      if (m.depthWrite !== p < 0.5) { m.depthWrite = p < 0.5; m.needsUpdate = true; }
    });

    const open = this.view === 0 || this.view === OVERVIEW ? open01 : 0, wb = this.view === 5 ? 1 : 0;
    this.drawers.forEach((d) => {
      const wave = 0.5 + 0.5 * Math.sin(this.t * 0.9 + d.i * 1.7 + (d.sys === "erp" ? 0 : 2));
      const want = d.sys === "erp" && d.i === 1 ? Math.max(wb * 0.75, open * wave * 0.5) : open * wave * 0.5;
      d.mesh.position.z = lerp(d.mesh.position.z, d.z + want, 1 - Math.exp(-dt * 4));
    });
    this.cubes.forEach((q, i) => { q.rotation.y = this.t * 0.35 * (i % 2 ? -1 : 1) + i * 0.3; q.rotation.x = i ? this.t * 0.18 * (i % 2 ? 1 : -1) : 0; });
    this.hot.forEach((m, i) => { m.opacity *= 0.72 + 0.28 * Math.sin(this.t * 2.2 - i * 0.9); });
    this.drawPanel(this.view === 5 || this.view === 6 ? 2 : 0);

    let ip = 0, ia = 0;
    this.streams.forEach((s, si) => {
      const speed = s.layer >= 5 ? 0.11 : s.layer === 2 ? 0.3 : 0.16;
      for (let i = 0; i < s.n; i++) {
        const p = (this.t * speed + i / s.n + si * 0.137) % 1;
        s.curve.getPointAt(p, this.dummy.position);
        this.dummy.position.y = this.warp(this.dummy.position.y);
        const e = this.em[s.layer];
        this.dummy.scale.setScalar(e < 0.3 ? 0 : e * (s.layer === 2 ? 1 : open01) * Math.min(1, Math.sin(p * Math.PI) * 4));
        this.dummy.updateMatrix();
        if (s.accent) this.dots.accent.setMatrixAt(ia++, this.dummy.matrix); else this.dots.paper.setMatrixAt(ip++, this.dummy.matrix);
      }
    });
    this.dots.paper.instanceMatrix.needsUpdate = true;
    this.dots.accent.instanceMatrix.needsUpdate = true;

    // Fit the view's box to the stage, whatever its shape.
    const tan = Math.tan((this.camera.fov * Math.PI) / 360);
    const dist = Math.max(c.h / 2 / tan, c.w / 2 / tan / this.camera.aspect);
    const az = c.az + this.orbit.x + (this.o.still ? 0 : Math.sin(this.t * 0.16) * 0.07), el = clamp(c.el + this.orbit.y, 0.04, 1.2);
    this.camera.position.set(c.x + Math.sin(-az) * Math.cos(el) * dist * -1, c.y + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
    this.camera.lookAt(c.x, c.y, 0);
    this.camera.updateProjectionMatrix();
    this.renderer.render(this.scene, this.camera);

    const show = new Set(v.labels);
    this.o.onFrame((id) => {
      const a = this.anchors.get(id)!;
      a.o = lerp(a.o, show.has(id) && open01 > 0.45 ? 1 : 0, 1 - Math.exp(-dt * 7));
      this.tmp.copy(a.p);
      this.tmp.y = this.warp(a.p.y);
      this.tmp.project(this.camera);
      return { x: ((this.tmp.x + 1) / 2) * this.w, y: ((1 - this.tmp.y) / 2) * this.h, o: a.o };
    });
  }

  dispose() {
    this.stop();
    this.scene.traverse((o) => {
      const m = o as Mesh;
      m.geometry?.dispose();
      const mat = m.material as Material | Material[] | undefined;
      (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
    });
    this.panel.tex.dispose();
    this.dots.paper.dispose(); this.dots.accent.dispose();
    this.renderer.dispose();
  }
}
