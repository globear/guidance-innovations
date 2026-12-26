import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n";
import { reducedMotion } from "../motion";
import { siteContent } from "../site";
import type { LabelId, SystemScene } from "./scene";

const IDS: LabelId[] = [
  "erp", "excel", "accounting", "line", "pos", "email", "customer", "order", "product", "stock", "supplier", "purchase", "shipment", "invoice",
  "context", "tools", "guardrails", "rules", "log", "model", "connectors", "writeback", "learn", "L0", "L1", "L2", "L3", "L4",
];
// Labels are placed in this order, highlighted ones first, so those keep their spot when space is tight.
const HOT = new Set<LabelId>(["writeback", "learn", "connectors", "rules", "product"]);
const ORDER = [...IDS].sort((a, b) => Number(HOT.has(b)) - Number(HOT.has(a)));

/** Flat drawing of the same five layers: shown until the 3D scene is ready, and kept where WebGL isn't available. */
function Flat() {
  const slab = (y: number) => `M250 ${y - 62} L440 ${y} L250 ${y + 62} L60 ${y} Z`;
  return (
    <svg viewBox="0 0 500 560" className="ss-flat" aria-hidden>
      {[470, 375, 280, 185, 90].map((y, i) => <path key={y} d={slab(y)} className={i === 4 ? "hot" : ""} />)}
      <path d="M250 90 V470 M440 90 C490 200 490 380 440 470" className="hot thin" />
    </svg>
  );
}

/**
 * The 3D system model. `view` picks the camera (0–6 = story steps, 7 = everything).
 * `unfold` (home hero) starts with the layers folded together and opens them once, when first seen.
 * `drag` lets the visitor turn it; otherwise it only drifts with the pointer.
 */
export default function SystemStage({ view, unfold = false, drag = false, className = "" }: { view: number; unfold?: boolean; drag?: boolean; className?: string }) {
  const { lang } = useLang();
  const t = siteContent(lang).stage;
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<Partial<Record<LabelId, HTMLSpanElement | null>>>({});
  const scene = useRef<SystemScene | null>(null);
  const viewRef = useRef(view);
  const [state, setState] = useState<"wait" | "ready" | "flat">("wait");

  useEffect(() => { viewRef.current = view; scene.current?.setView(view); }, [view]);

  useEffect(() => {
    const el = box.current!;
    let dead = false, visible = false;
    let ro: ResizeObserver | null = null;
    const widths = new Map<LabelId, number>();
    const shift = new Map<LabelId, number>();
    const css = getComputedStyle(document.documentElement);
    const font = `"IBM Plex Sans Thai", ${css.getPropertyValue("--cjk").trim() || "sans-serif"}, sans-serif`;
    const run = () => { if (visible && !document.hidden) scene.current?.start(); else scene.current?.stop(); };

    const boot = async () => {
      try {
        const { SystemScene } = await import("./scene");
        if (dead) return;
        const s = new SystemScene({
          canvas: canvas.current!, panel: t.panel, still: reducedMotion(), fold: unfold, font,
          onFrame: (project) => { const placed: { x: number; y: number; half: number }[] = []; ORDER.forEach((id) => {
            const node = labels.current[id];
            if (!node) return;
            const p = project(id);
            node.style.opacity = p.o < 0.02 ? "0" : p.o.toFixed(2);
            if (p.o < 0.02) return;
            const half = (widths.get(id) ?? widths.set(id, node.offsetWidth).get(id)!) / 2 + 4;
            const x = Math.min(el.clientWidth - half, Math.max(half, p.x)); // labels never leave the stage
            // Step up or down a row when another label is in the way; keep the last choice while it still fits.
            const row = el.clientWidth < 700 ? 20 : 24;
            const free = (dy: number) => !placed.some((q) => Math.abs(q.x - x) < q.half + half - 4 && Math.abs(q.y - p.y - dy) < row - 1);
            const dy = [shift.get(id) ?? 0, 0, -row / 2, row / 2, -row, row, -1.5 * row, 1.5 * row, -2 * row, 2 * row, -3 * row].find(free);
            if (dy === undefined) { node.style.opacity = "0"; return; } // no room at all: leave it out
            shift.set(id, dy);
            if (p.o > 0.3) placed.push({ x, y: p.y + dy, half });
            node.style.transform = `translate3d(${x.toFixed(1)}px, ${(p.y + dy).toFixed(1)}px, 0) translate(-50%, -100%)`;
          }); },
        });
        scene.current = s;
        s.setView(viewRef.current);
        if (unfold) s.open();
        ro = new ResizeObserver(() => { widths.clear(); s.resize(el.clientWidth, el.clientHeight); });
        ro.observe(el);
        s.resize(el.clientWidth, el.clientHeight);
        run();
        setState("ready");
        document.fonts?.ready.then(() => { if (!dead) { widths.clear(); s.setPanel(t.panel, font); } });
      } catch (e) {
        console.warn("3D view unavailable, showing the flat drawing.", e);
        if (!dead) setState("flat");
      }
    };

    // Load three.js only when the model is about to be seen, and draw only while it is on screen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !scene.current && !booting) { booting = true; boot(); }
      run();
    }, { rootMargin: "300px 0px" });
    let booting = false;
    io.observe(el);
    document.addEventListener("visibilitychange", run);

    let from: { x: number; y: number; ox: number; oy: number } | null = null;
    let ox = 0, oy = 0;
    const down = (e: PointerEvent) => { if (drag) { from = { x: e.clientX, y: e.clientY, ox, oy }; el.setPointerCapture(e.pointerId); } };
    const move = (e: PointerEvent) => {
      if (from) { ox = from.ox + (e.clientX - from.x) * -0.006; oy = Math.max(-0.3, Math.min(0.7, from.oy + (e.clientY - from.y) * 0.004)); scene.current?.setOrbit(ox, oy); }
      else if (!drag && e.pointerType === "mouse") scene.current?.setOrbit((e.clientX / innerWidth - 0.5) * -0.22, (e.clientY / innerHeight - 0.5) * 0.1);
    };
    const up = () => { from = null; };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      dead = true;
      io.disconnect(); ro?.disconnect();
      document.removeEventListener("visibilitychange", run);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [lang]);

  return (
    <div ref={box} className={`ss ${state} ${drag ? "drag" : ""} ${className}`} role="img" aria-label={t.aria}>
      {state !== "ready" && <Flat />}
      <canvas ref={canvas} aria-hidden />
      <div className="ss-labels" aria-hidden>
        {IDS.map((id) => <span key={id} ref={(n) => { labels.current[id] = n; }} className={`${HOT.has(id) ? "hot" : ""} ${id.startsWith("L") ? "layer" : ""}`}>{t.labels[id]}</span>)}
      </div>
    </div>
  );
}
