import HeroStory from "../hero/HeroStory";
import { Arrow, ChatDemo, CTA, Founder, IndustriesScroll, SecurityTeaser, useTitle } from "../components/Blocks";
import { AssessSection, Contrast, LearnLoop, MethodLine, Proof, SystemStory, Ways } from "../components/Sections";
import { Faq } from "./Pages";
import { useLang } from "../i18n";

export default function Home() {
  const { c } = useLang();
  const t = c.ui;
  useTitle(c.meta.title);
  return (
    <>
      <HeroStory />

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...c.industries, ...c.industries].map((ind, i) => <span key={i}>{ind.name}</span>)}
        </div>
      </div>

      {/* Problem */}
      <section className="section">
        <div className="wrap">
          <div className="split" style={{ marginBottom: 72 }}>
            <span className="eyebrow">{t.problem.eyebrow}</span>
            <h2 className="h2" data-split>{t.problem.title}</h2>
          </div>
          <div className="cols-3" data-stagger>
            {c.problems.map((p) => (
              <div className="cell" key={p.k}><span className="k">{p.k}</span><h3 className="h3">{p.title}</h3><p>{p.body}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Contrast />
      <SystemStory />
      <IndustriesScroll />
      <AssessSection />
      <Founder more />
      <MethodLine />
      <Proof />
      <LearnLoop />

      {/* Demo */}
      <section className="section">
        <div className="wrap split">
          <div>
            <span className="eyebrow">{t.demo.eyebrow}</span>
            <h2 className="h2" style={{ margin: "24px 0" }} data-split>{t.demo.title}</h2>
            <p className="lead" data-fade>{t.demo.lead}</p>
            <div style={{ marginTop: 40 }}>
              <span className="mono muted">{t.demo.buildWith}</span>
              <div className="cols-2" style={{ marginTop: 16 }} data-stagger>
                {c.capabilities.map((cap) => <div className="cell" key={cap} style={{ padding: "16px 16px 16px 0" }}>{cap}</div>)}
              </div>
            </div>
          </div>
          <div data-fade><ChatDemo /></div>
        </div>
      </section>

      <SecurityTeaser />

      <Ways />
      <Faq />
      <CTA />
    </>
  );
}
