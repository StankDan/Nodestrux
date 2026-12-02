import { Link } from "react-router-dom";
import {
  CtaBand,
  IndustryGrid,
  PhaseList,
  Section,
  SectionHeader,
  ServiceCard,
} from "../components/blocks";
import { Icon } from "../components/Icon";
import { t } from "../content/copy";
import { pathFor } from "../routes";

/** The three core services - advisory is listed on the Services page only. */
const coreGroups = ["integrations", "platforms", "modernization"];

export function Home() {
  const h = t.home;

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow reveal">{h.hero.eyebrow}</p>
            <h1 className="display reveal">{h.hero.title}</h1>
            <p className="lead reveal">{h.hero.lead}</p>
            <div className="hero__actions reveal">
              <Link to={pathFor("contact")} className="btn btn--primary">
                {h.hero.primary}
                <Icon name="arrow" />
              </Link>
              <Link to={pathFor("services")} className="btn btn--ghost">
                {h.hero.secondary}
              </Link>
            </div>
          </div>
        </div>
        <div className="hero__glow" aria-hidden="true" />
      </section>

      <Section tone="white">
        <SectionHeader eyebrow={h.problems.eyebrow} title={h.problems.title} />
        <div className="grid grid--services">
          {h.problems.items.map((p, i) => (
            <div
              key={p.title}
              className="card reveal"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="card__number">0{i + 1}</span>
              <h3 className="card__title">{p.title}</h3>
              <p className="card__text">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow={h.services.eyebrow}
          title={h.services.title}
          lead={h.services.lead}
        />
        <div className="grid grid--services">
          {t.services.groups
            .filter((g) => coreGroups.includes(g.id))
            .map((g, i) => (
              <ServiceCard key={g.id} group={g} index={i} />
            ))}
        </div>
      </Section>

      <Section id="industries" tone="white">
        <SectionHeader
          eyebrow={t.industries.eyebrow}
          title={t.industries.title}
          lead={t.industries.lead}
        />
        <IndustryGrid items={t.industries.items} />
      </Section>

      <Section>
        <div className="section-top">
          <SectionHeader
            eyebrow={h.process.eyebrow}
            title={h.process.title}
            lead={h.process.lead}
          />
          <Link to={pathFor("process")} className="btn btn--ghost reveal">
            {t.common.seeProcess}
            <Icon name="arrow" />
          </Link>
        </div>
        <PhaseList phases={h.process.steps} label={t.common.step} />
      </Section>

      <CtaBand />
    </>
  );
}
