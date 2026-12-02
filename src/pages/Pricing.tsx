import { Link } from "react-router-dom";
import { Checklist, CtaBand, PageHero, Section, SectionHeader } from "../components/blocks";
import { Icon } from "../components/Icon";
import { t } from "../content/copy";
import { pathFor } from "../routes";

export function Pricing() {
  const p = t.pricing;

  return (
    <>
      <PageHero page="pricing" {...p.hero} />

      <Section tone="white">
        <SectionHeader eyebrow={p.byService.eyebrow} title={p.byService.title} lead={p.byService.lead} />
        <div className="grid grid--4">
          {p.byService.items.map((item, i) => (
            <Link
              key={item.id}
              to={pathFor("services", item.id)}
              className="card card--link price-card reveal"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="card__icon">
                <Icon name={item.id} />
              </span>
              <h3 className="card__title">{item.title}</h3>
              <p className="price-card__price">{item.price}</p>
              <p className="card__text">{item.text}</p>
              <span className="card__more">
                {t.common.learnMore}
                <Icon name="arrow" />
              </span>
            </Link>
          ))}
        </div>
        <p className="price-note reveal">{p.note}</p>
      </Section>

      <Section>
        <SectionHeader eyebrow={p.models.eyebrow} title={p.models.title} lead={p.models.lead} />
        <div className="grid grid--services">
          {p.models.items.map((m, i) => (
            <div key={m.title} className="card price-card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="card__number">0{i + 1}</span>
              <h3 className="card__title">{m.title}</h3>
              <p className="price-card__price">{m.price}</p>
              <p className="card__text">{m.text}</p>
              <Checklist items={m.points} />
            </div>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <div className="split">
          <SectionHeader eyebrow={p.factors.eyebrow} title={p.factors.title} lead={p.factors.lead} />
          <div className="stack-list">
            {p.factors.items.map((f, i) => (
              <div key={f.title} className="point reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="point__icon">
                  <Icon name="check" />
                </span>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
