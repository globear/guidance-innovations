import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "../components/Blocks";
import { brand } from "../content";
import { useLang } from "../i18n";
import { lenis, reducedMotion } from "../motion";
import { siteContent } from "../site";
import { FROM, heroCopy } from "./copy";
import type { Files } from "./files";
import "./hero.css";

/**
 * Home hero: files and systems of every kind go into separate departments, and one orange line connects what belongs together.
 * The step bar explains the step on screen, opens any step, and pauses it.
 */
export default function HeroStory() {
  const { c, lang } = useLang();
  const t = c.ui.hero, site = siteContent(lang), m = site.model, copy = heroCopy[lang], { found, page, company } = copy;
  const pin = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tags = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const fill = useRef<(HTMLElement | null)[]>([]);
  const api = useRef<Files | null>(null);
  const jump = useRef((_: number) => {});
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still] = useState(reducedMotion);
  const [flat, setFlat] = useState(false); // no 3D here: show the finished page as a still

  useEffect(() => {
    const el = box.current!;
    let visible = false, gone = false, off = () => {};
    // The 3D code loads after the page is readable
    Promise.all([import("./files"), document.fonts.ready]).then(([{ Files }]) => {
      if (gone) return;
      const co = (api.current = new Files({
        canvas: canvas.current!, tags: Array.from(tags.current!.querySelectorAll<HTMLElement>(".hs-tag")), parts: Array.from(tags.current!.querySelectorAll<HTMLElement>(".hs-part")), card: tags.current!.querySelector<HTMLElement>(".hs-page")!, still,
        onTime: (i, p) => { setStep(i); fill.current.forEach((f, k) => { if (f) f.style.transform = `scaleX(${k < i ? 1 : k > i ? 0 : p})`; }); },
      }));
      const run = () => { if (visible && !document.hidden) co.start(); else co.stop(); };
      // While the page scrolls through the space under the hero, the hero stays in place and each scroll moves the story one step
      const hero = pin.current!.firstElementChild as HTMLElement;
      let hold = 0;
      const fit = () => {
        // Where the hero stops: on a tall phone layout with the scene and its steps on screen, otherwise at its own bottom edge
        const over = innerHeight - hero.offsetHeight;
        hold = Math.min(0, el.clientWidth >= 1000 ? over : Math.max(over, 72 - el.offsetTop));
        hero.style.top = `${hold}px`; pin.current!.style.setProperty("--hold", `${hold}px`);
        const r = el.getBoundingClientRect(), w = el.clientWidth, h = el.clientHeight;
        if (w >= 1000) {
          const text = document.querySelector(".mq-copy")!.getBoundingClientRect(), foot = bar.current!.getBoundingClientRect().top - r.top, left = text.left - r.left + Math.min(text.width * 0.47, 640);
          co.resize(w, h, (left + w) / 2 / w, (foot + 130) / 2 / h, w - left - 20, new DOMRect(0, text.top - r.top - 30, left - 20, text.height + 60), 96, foot - 12);
        } else co.resize(w, h, 0.5, 0.5, w - 16, null, 0, h - 18);
      };
      const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const r = el.getBoundingClientRect(); co.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1); };
      // Under the hero is one stretch of scrolling per step. The hero stays in place there, so moving between stops can't be seen
      const place = () => { const r = pin.current!.getBoundingClientRect(), room = r.height - hero.offsetHeight; return { past: hold - r.top, room, gap: room / 4 }; };
      const land = (i: number) => {
        const { past, gap } = place(), y = scrollY - past + i * gap;
        skip = 0; was = i * gap; lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y);
      };
      let skip = 0, was = 0; // skip: steps the story had already played by itself when scrolling began
      const scroll = () => {
        let { past, room, gap } = place();
        // A long scroll into the hero stops at its first or last step
        if (lenis?.isScrolling === "smooth") {
          if (was > room + 1 && past < room) { land(4); past = room; } else if (was < -1 && past > 0) { land(0); past = 0; }
        }
        const at = Math.min(4, Math.max(0, Math.round(past / gap)));
        if (!at) skip = 0; else if (was < gap / 2) skip = co.step;
        was = past;
        co.setScroll((past - room) / (el.clientHeight * 0.8), past > room + 40 ? 5 : at && Math.min(4, at + skip));
      };
      const settle = () => { if (skip) land(co.held); };
      // Mouse wheel and trackpad: one scroll, one step. What is left of the same scroll is ignored
      let last = 0, moved = 0, low = 0, peak = 0, used = false; // used: this scroll has already moved the story
      const wheel = (e: WheelEvent) => {
        const d = Math.abs(e.deltaY), now = e.timeStamp, since = now - moved;
        if (e.ctrlKey || d <= Math.abs(e.deltaX)) return;
        const fresh = now - last > 150 || (since > 500 && d > low * 2 + 10) || (since > 1000 && d >= peak * 0.9);
        last = now; low = fresh ? d : Math.min(low, d); peak = fresh ? d : Math.max(peak, d);
        if (fresh) { moved = now; used = false; }
        const eat = () => { used = true; e.preventDefault(); e.stopPropagation(); };
        if (used) return eat();
        const { past, room } = place(), down = e.deltaY > 0;
        if (down ? past < -1 || past > room - 1 : past < 1 || past > room + 1) return;
        const to = (past < 1 ? co.step : co.held) + (down ? 1 : -1);
        if (fresh && to > 4) { land(4); return; }
        eat();
        if (fresh) land(to);
      };
      jump.current = (i) => { if (place().past > 1 && !still) land(i); };
      const ro = new ResizeObserver(fit), io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
      fit(); was = place().past; scroll(); ro.observe(el); ro.observe(bar.current!); io.observe(el);
      document.addEventListener("visibilitychange", run);
      if (!still) { window.addEventListener("pointermove", move); window.addEventListener("scroll", scroll, { passive: true }); window.addEventListener("scrollend", settle); window.addEventListener("wheel", wheel, { passive: false, capture: true }); }
      off = () => {
        io.disconnect(); ro.disconnect();
        document.removeEventListener("visibilitychange", run);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("scroll", scroll); window.removeEventListener("scrollend", settle); window.removeEventListener("wheel", wheel, { capture: true });
        co.dispose(); api.current = null;
      };
    }).catch(() => { if (!gone) { setFlat(true); setStep(4); } });
    return () => { gone = true; off(); };
  }, [still]);

  const open = (i: number) => { setStep(i); setPaused(false); api.current?.go(i); jump.current(i); };
  const toggle = () => { api.current?.pause(!paused); setPaused(!paused); };

  return (
    <div ref={pin} className={flat ? "hs-pin flat" : "hs-pin"}>
    <section className="mq-hero hs-hero">
      <div ref={box} className="mq-stage">
        <canvas ref={canvas} role="img" aria-label={`${copy.steps.map((x) => x.say).join(" ")} ${found.map((x) => `${x.name}: ${x.fact}`).join(". ")}. ${page.fix}. ${page.why}.`} />
        <div ref={tags} className="hs-tags" aria-hidden>
          {found.map((x) => <div key={x.name} className="hs-tag"><b>{x.name}</b><p>{x.fact}</p></div>)}
          {[...found.map((x) => x.name), company].map((x) => <b key={x} className="hs-part">{x}</b>)}
          <div className={flat ? "hs-page in on ok" : "hs-page"}>
            <header>
              <div><b>{page.title}</b><span>{page.from}</span></div>
              <i className="hs-state"><span>{page.late}</span><span>{page.safe}</span></i>
            </header>
            <div className="hs-body">
              <dl>
                {found.map((x, i) => <div key={x.name}><dt>{x.name}<span>{FROM[i].map((k) => <i key={k}>{k}</i>)}</span></dt><dd>{x.fact}</dd></div>)}
              </dl>
              <div className="hs-plan">
                <p>{page.chart}</p>
                <svg viewBox="0 0 210 118">
                  <path className="need" d="M0 24H210" /><path className="have" d="M0 62H210" />
                  <path className="gap" d="M133 24H210V62H133Z" /><path className="plan" pathLength={1} d="M0 62H133V24H210" />
                  <text x="0" y="16">{page.need}</text><text x="0" y="80">{page.have}</text>
                  {page.days.map((d, i) => <text key={d} x={2 + i * 62} y="112">{d}</text>)}
                </svg>
                <ul>{page.options.map((x) => <li key={x.name}><b>{x.name}</b><span>{x.when}</span><i>{x.note}</i></li>)}</ul>
              </div>
            </div>
            <footer><div><b>{page.fix}</b><p>{page.why}</p></div><i className="hs-state"><span>{page.approve}</span><span>{page.approved}</span></i></footer>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="mq-copy">
          <h1 className="h1 hero-title" data-split="now">{copy.title.map((x) => <span key={x}>{x} </span>)}</h1>
          <p className="lead" data-fade="0.5">{copy.lead}</p>
          <div className="hero-actions" data-fade="0.7">
            <Link to="/consultation" className="btn primary">{t.book} <Arrow /></Link>
            <Link to="/data-assessment" className="btn">{t.assess}</Link>
          </div>
        </div>
        <div ref={bar} className="mq-bar">
          <div className="mq-say">
            {/* Every caption is laid out in the same cell, so the bar never changes height. */}
            <div>{copy.steps.map((x, i) => <p key={x.name} className={i === step ? "on" : ""} aria-hidden={i !== step}><b>{x.name}</b> {x.say}</p>)}</div>
            {!still && !flat && (
              <button className="mq-pause" onClick={toggle} aria-label={paused ? m.play : m.pause}>
                <svg viewBox="0 0 16 16" aria-hidden>{paused ? <path d="M5 3v10l8-5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}</svg>
              </button>
            )}
          </div>
          <ol>
            {copy.steps.map((x, i) => (
              <li key={x.name}>
                <button onClick={() => open(i)} aria-current={i === step ? "step" : undefined} aria-label={x.name}>
                  <i><i ref={(el) => (fill.current[i] = el)} /></i><span>{x.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p className="hero-legal">
          <svg viewBox="0 0 16 16" aria-hidden><path d="M8 1.5 13.5 4v4c0 3.2-2.3 5.6-5.5 6.5C4.8 13.6 2.5 11.2 2.5 8V4L8 1.5Z" /><path d="m5.6 8.1 1.7 1.7 3.2-3.4" /></svg>
          <b>{brand.legal}</b><span>{t.registered}</span>
          {t.trust.map((x) => <span key={x} className="hero-trust">{x}</span>)}
          <span className="mq-sample">{site.story.example}</span>
        </p>
      </div>
    </section>
    {!still && !flat && copy.steps.map((x, i) => <i key={x.name} className="hs-stop" style={{ top: `calc(${i * 80}svh - var(--hold, 0px))` }} />)}
    </div>
  );
}
