import { Checklist, CtaBand, IntegrationGrid, PageHero, Section, SectionHeader } from "../components/blocks";
import { t } from "../content/copy";

export function Expertise() {
  const e = t.expertise;

  return (
    <>
      <PageHero page="expertise" {...e.hero} />

      <Section>
        <div className="split">
          <h2 className="title reveal">{e.intro.title}</h2>
          <div className="prose reveal">
            {e.intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h3 className="card__title prose__subtitle">{e.capabilities.title}</h3>
            <Checklist items={e.capabilities.items} />
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow={e.architecture.eyebrow} title={e.architecture.title} lead={e.architecture.lead} />
        <div className="layers">
          {e.architecture.layers.map((layer, i) => (
            <div key={layer.title} className="layers__row reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="layers__head">
                <span className="layers__index">0{i + 1}</span>
                <h3>{layer.title}</h3>
              </div>
              <ul className="layers__items">
                {layer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow={e.strategy.eyebrow} title={e.strategy.title} />
        <div className="grid grid--4">
          {e.strategy.blocks.map((b, i) => (
            <div key={b.title} className="card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <h3 className="card__title">{b.title}</h3>
              <Checklist items={b.items} />
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeader eyebrow={e.integrations.eyebrow} title={e.integrations.title} lead={e.integrations.lead} />
        <IntegrationGrid />
      </Section>

      <CtaBand />
    </>
  );
}
