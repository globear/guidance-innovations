import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "./Blocks";
import SystemStage from "../system/SystemStage";
import { caseContent } from "../cases";
import { useLang } from "../i18n";
import { reducedMotion } from "../motion";
import { siteContent } from "../site";

/** The copy for the upgraded sections, in the visitor's language. */
export const useSite = () => siteContent(useLang().lang);

/** Standard section opening: label left, heading and one or two sentences right. */
export function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="split sec-head">
      <span className="eyebrow">{eyebrow}</span>
      <div>
        <h2 className="h2" data-split>{title}</h2>
        {lead && <p className="lead" data-fade>{lead}</p>}
      </div>
    </div>
  );
}

/** Two-column comparison rows; the right column is ours. */
export function Versus({ a, b, rows }: { a: string; b: string; rows: [string, string][] }) {
  return (
    <table className="vs">
      <thead><tr><th scope="col">{a}</th><th scope="col">{b}</th></tr></thead>
      <tbody>{rows.map(([x, y]) => <tr key={x}><td data-l={a}>{x}</td><td data-l={b}>{y}</td></tr>)}</tbody>
    </table>
  );
}

export function Contrast() {
  const t = useSite().contrast;
  return (
    <section className="section light">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <Versus a={t.a} b={t.b} rows={t.rows} />
      </div>
    </section>
  );
}

/** The scroll story: the 3D model holds still on the right and moves to each layer as its step scrolls past. */
export function SystemStory() {
  const t = useSite().story;
  const [step, setStep] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    // The active step is the one crossing a line in the lower half on phones (under the pinned model), mid-screen on desktop.
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: window.matchMedia("(max-width: 900px)").matches ? "-68% 0px -31% 0px" : "-50% 0px -49% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="story" id="system">
      <div className="wrap story-head"><SectionHead eyebrow={t.eyebrow} title={t.title} lead={t.lead} /></div>
      <div className="wrap story-grid">
        <ol className="story-steps">
          {t.steps.map((s, i) => (
            <li key={s.name} data-i={i} ref={(el) => (refs.current[i] = el)} className={i === step ? "on" : ""}>
              <span className="k">{String(i + 1).padStart(2, "0")} · {s.name}</span>
              <h3 className="h2">{s.title}</h3>
              <p>{s.body}</p>
              <dl>
                <div><dt>{t.erp}</dt><dd>{s.erp}</dd></div>
                <div className="trace"><dt>{t.example}</dt><dd>{s.trace}</dd></div>
              </dl>
            </li>
          ))}
        </ol>
        <div className="story-stage">
          <SystemStage view={step} />
          <ol className="story-rail" aria-hidden>{t.steps.map((s, i) => <li key={s.name} className={i === step ? "on" : i < step ? "past" : ""}><i /><span>{s.name}</span></li>)}</ol>
        </div>
      </div>
      <div className="wrap story-foot"><Link to="/system" className="btn">{t.link} <Arrow /></Link></div>
    </section>
  );
}

export function AssessSteps() {
  const t = useSite().assess;
  return (
    <div className="cols-4" data-stagger>
      {t.steps.map((s, i) => <div className="cell" key={s.t}><span className="k">0{i + 1}</span><h3 className="h3">{s.t}</h3><p>{s.b}</p></div>)}
    </div>
  );
}

export function AssessSection() {
  const t = useSite().assess;
  return (
    <section className="section light">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <AssessSteps />
        <div className="assess-foot">
          <p data-fade>{t.honesty}</p>
          <div className="hero-actions">
            <Link to="/consultation?for=assessment" className="btn primary">{t.button} <Arrow /></Link>
            <Link to="/data-assessment" className="btn">{t.more}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const TIMES = 5;
/** A correction repeats, the system asks, a manager approves. Plays once in view; the button lets the visitor be the manager. */
export function LearnLoop() {
  const t = useSite().loop;
  const box = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(TIMES);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (reducedMotion()) return;
    setN(0);
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      id = window.setInterval(() => setN((k) => { if (k >= TIMES) { clearInterval(id); return k; } return k + 1; }), 650);
    }, { rootMargin: "0px 0px -30% 0px" });
    io.observe(box.current!);
    return () => { io.disconnect(); clearInterval(id); };
  }, []);
  const active = saved ? 2 : n >= TIMES ? 2 : n > 0 ? 1 : 0;
  return (
    <section className="section light">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <div className="loop" ref={box}>
          <ol className="loop-steps">{t.steps.map((s, i) => <li key={s} className={i <= active ? "on" : ""}><span className="k">0{i + 1}</span>{s}</li>)}</ol>
          <div className="loop-screen">
            <div className="loop-head"><span>{t.tag}</span></div>
            <ul>
              {Array.from({ length: TIMES }, (_, i) => (
                <li key={i} className={i < n ? "in" : ""}>
                  <span className="mono">#{i + 1}</span><b>{t.item}</b>
                  <span className="loop-edit"><s>{t.from}</s> → <em>{t.to}</em></span>
                  <span className="loop-why">{t.reason}</span>
                </li>
              ))}
            </ul>
            <div className={`loop-rule ${n >= TIMES ? "in" : ""} ${saved ? "saved" : ""}`} aria-live="polite">
              <div><span className="mono">{saved ? t.saved : t.ask}</span><p>{t.rule}</p></div>
              {!saved && <button type="button" className="btn primary" disabled={n < TIMES} onClick={() => setSaved(true)}>{t.yes}</button>}
              {saved && <span className="sent-mark" aria-hidden>✓</span>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Case studies, with the first before/after of each. */
export function Proof() {
  const { lang, c } = useLang();
  const t = useSite().proof;
  const { ui, cases } = caseContent(lang);
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} lead={ui.label} />
        <div className="proof" data-stagger>
          {cases.map((cs) => (
            <Link to={`/industries/${cs.slug}#case`} key={cs.slug} className="proof-row">
              <b>{c.industries.find((i) => i.slug === cs.slug)?.name}</b>
              <s>{cs.after[0].before}</s>
              <span>{cs.after[0].after}</span>
              <Arrow />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Modes() {
  const { c } = useLang();
  const t = c.ui.security;
  return (
    <div className="modes" data-stagger>
      {c.deploymentModes.map((m) => (
        <div className={`mode ${m.tag ? "rec" : ""}`} key={m.name}>
          {m.tag && <span className="tag">{m.tag}</span>}
          <h3 className="h2 mode-name">{m.name}</h3>
          <dl>
            <div><dt>{t.dataLives}</dt><dd>{m.where}</dd></div>
            <div><dt>{t.aiProc}</dt><dd>{m.ai}</dd></div>
            <div><dt>{t.bestFor}</dt><dd>{m.fit}</dd></div>
          </dl>
        </div>
      ))}
    </div>
  );
}

export function Ways() {
  const t = useSite().ways;
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <Modes />
        <Link to="/security" className="btn" style={{ marginTop: 40 }}>{t.link} <Arrow /></Link>
      </div>
    </section>
  );
}

/** Industry pages: trigger → reads → prepares → approves → writes back → metric. */
export function WorkflowBlock({ slug }: { slug: string }) {
  const site = useSite();
  const t = site.workflow, w = site.workflows[slug];
  if (!w) return null;
  const keys = ["trigger", "reads", "prepares", "approves", "writes", "metric"] as const;
  return (
    <section className="section light">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />
        <ol className="flowline" data-stagger>
          {keys.map((k, i) => <li key={k} className={k === "approves" ? "hot" : ""}><span className="k">0{i + 1}</span><span className="fl-l">{t.labels[k]}</span><b>{w[k]}</b></li>)}
        </ol>
      </div>
    </section>
  );
}

export function Bootcamp() {
  const t = useSite().work.boot;
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <div className="cols-3" data-stagger>{t.items.map((x, i) => <div className="cell" key={x.t}><span className="k">0{i + 1}</span><h3 className="h3">{x.t}</h3><p>{x.b}</p></div>)}</div>
      </div>
    </section>
  );
}

/** Home: the six steps as one line across the page. */
export function MethodLine() {
  const { c } = useLang();
  const t = c.ui.method;
  return (
    <section className="section light">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />
        <ol className="mline" data-stagger>{c.method.map((m) => <li key={m.k}><span className="k">{m.k}</span><h3 className="h3">{m.name}</h3><span className="t">{m.time}</span><p>{m.body}</p></li>)}</ol>
        <Link to="/how-we-work" className="btn" style={{ marginTop: 40 }}>{c.ui.hero.how} <Arrow /></Link>
      </div>
    </section>
  );
}

