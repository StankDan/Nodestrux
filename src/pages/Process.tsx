import { CtaBand, PageHero, PhaseList, Section, SectionHeader } from "../components/blocks";
import { t } from "../content/copy";

export function Process() {
  const p = t.process;

  return (
    <>
      <PageHero page="process" {...p.hero} />

      <Section>
        <PhaseList phases={p.phases} detailed />
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow={p.practices.eyebrow} title={p.practices.title} lead={p.practices.lead} />
        <div className="grid grid--services">
          {p.practices.items.map((m, i) => (
            <div key={m.title} className="card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <h3 className="card__title">{m.title}</h3>
              <p className="card__text">{m.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeader eyebrow={p.models.eyebrow} title={p.models.title} lead={p.models.lead} />
        <div className="grid grid--4">
          {p.models.items.map((m, i) => (
            <div key={m.title} className="card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="card__number">0{i + 1}</span>
              <h3 className="card__title">{m.title}</h3>
              <p className="card__text">{m.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
