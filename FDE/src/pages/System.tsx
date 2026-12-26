import { useState } from "react";
import { Link } from "react-router-dom";
import { Arrow, CTA, TutorialVideo, useTitle } from "../components/Blocks";
import { AssessSteps, SectionHead, useSite, Versus } from "../components/Sections";
import { brand } from "../content";
import SystemStage from "../system/SystemStage";
import { OVERVIEW } from "../system/views";

/** /system: the same model, explained for people who run an ERP. */
export function SystemPage() {
  const site = useSite();
  const t = site.system;
  const steps = site.story.steps;
  const [view, setView] = useState(OVERVIEW);
  useTitle(`${site.nav.system} | ${brand.name}`);
  const s = steps[view];
  return (
    <>
      <section className="sys-head">
        <div className="wrap sys-head-grid">
          <div className="sys-copy">
            <span className="eyebrow">{t.eyebrow}</span>
            <h1 className="h1" data-split="now">{t.title}</h1>
            <p className="lead">{t.lead}</p>
            <div className="sys-tabs" role="group" aria-label={t.explore}>
              {steps.map((x, i) => <button key={x.name} type="button" aria-pressed={view === i} className={view === i ? "on" : ""} onClick={() => setView(view === i ? OVERVIEW : i)}><span className="k">0{i + 1}</span>{x.name}</button>)}
            </div>
            <div className="sys-note" aria-live="polite">{s ? <><b>{s.title}</b><p>{s.erp}</p></> : <p>{t.explore}</p>}</div>
          </div>
          <SystemStage view={view} drag />
        </div>
      </section>

      <section className="section light">
        <div className="wrap">
          <SectionHead eyebrow={t.map.eyebrow} title={t.map.title} lead={t.map.lead} />
          <Versus a={t.map.a} b={t.map.b} rows={t.map.rows} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={t.io.eyebrow} title={t.io.title} />
          <div className="io">
            {([[t.io.read, t.io.reads], [t.io.write, t.io.writes]] as const).map(([h, list], c) => (
              <div key={h} className={c ? "out" : ""}>
                <h3 className="mono">{h}</h3>
                <ol data-stagger>{list.map((x, i) => <li key={x.t}><span className="k">0{i + 1}</span><div><b>{x.t}</b><p>{x.b}</p></div></li>)}</ol>
              </div>
            ))}
          </div>
          <p className="io-fail" data-fade>{t.io.fail}</p>
        </div>
      </section>

      <section className="section light">
        <div className="wrap">
          <SectionHead eyebrow={t.split.eyebrow} title={t.split.title} />
          <div className="stay">
            <div><h3 className="h3">{t.split.stays}</h3><ul className="checks one">{t.split.staysItems.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h3 className="h3">{t.split.adds}</h3><ul className="checks one">{t.split.addsItems.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <Ladder />

      <section className="section light">
        <div className="wrap split">
          <div>
            <span className="eyebrow">{t.log.eyebrow}</span>
            <h2 className="h2" style={{ margin: "24px 0" }} data-split>{t.log.title}</h2>
            <p className="lead" data-fade>{t.log.lead}</p>
          </div>
          <div className="dlog" data-fade>
            <div className="loop-head"><span>{t.log.tag}</span></div>
            <dl>{t.log.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div><span className="eyebrow">{t.faq.eyebrow}</span><h2 className="h2" style={{ marginTop: 24 }} data-split>{t.faq.title}</h2></div>
          <div className="faq">{t.faq.items.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>
        </div>
      </section>
      <CTA />
    </>
  );
}

/** Shadow → approve → automatic with review. */
export function Ladder() {
  const t = useSite().system.ladder;
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
        <ol className="ladder" data-stagger>{t.steps.map((s, i) => <li key={s.t}><span className="k">0{i + 1}</span><h3 className="h3">{s.t}</h3><p>{s.b}</p><span className="up">{s.up}</span></li>)}</ol>
      </div>
    </section>
  );
}

/** /data-assessment: what to send, what comes back, and what AI can and can't see. */
export function AssessmentPage() {
  const site = useSite();
  const t = site.assessPage;
  useTitle(`${site.nav.assessment} | ${brand.name}`);
  return (
    <>
      <section className="sys-head">
        <div className="wrap sys-head-grid">
          <div className="sys-copy">
            <span className="eyebrow">{t.eyebrow}</span>
            <h1 className="h1" data-split="now">{t.title}</h1>
            <p className="lead">{t.lead}</p>
            <Link to="/consultation?for=assessment" className="btn primary" style={{ marginTop: 36 }}>{site.assess.button} <Arrow /></Link>
          </div>
          <SystemStage view={2} />
        </div>
      </section>
      <section className="section light">
        <div className="wrap">
          <SectionHead eyebrow={t.how.eyebrow} title={t.how.title} />
          <AssessSteps />
          <p className="assess-honest" data-fade>{site.assess.honesty}</p>
        </div>
      </section>
      <TutorialVideo />
      <section className="section light">
        <div className="wrap split">
          <div>
            <span className="eyebrow">{t.send.eyebrow}</span>
            <h2 className="h2" style={{ margin: "24px 0" }} data-split>{t.send.title}</h2>
            <p className="lead" data-fade>{t.send.note}</p>
          </div>
          <ul className="checks one" data-stagger>{t.send.items.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={t.ai.eyebrow} title={t.ai.title} lead={t.ai.lead} />
          <div className="sees">
            <div><h3 className="mono">{t.ai.seesT}</h3><ul>{t.ai.sees.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="never"><h3 className="mono">{t.ai.neverT}</h3><ul>{t.ai.never.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <p className="io-fail" data-fade>{t.ai.foot}</p>
          <div className="split assess-data"><span className="eyebrow">{t.data.eyebrow}</span><p className="lead">{t.data.text}</p></div>
        </div>
      </section>
      <section className="section light">
        <div className="wrap">
          <SectionHead eyebrow={t.next.eyebrow} title={t.next.title} />
          <div className="cols-3" data-stagger>{t.next.steps.map((s, i) => <div className="cell" key={s.t}><span className="k">0{i + 1}</span><h3 className="h3">{s.t}</h3><p>{s.b}</p></div>)}</div>
        </div>
      </section>
      <CTA />
    </>
  );
}
