import { CtaBand, PageHero, Section, SectionHeader } from "../components/blocks";
import { t } from "../content/copy";

export function About() {
  const a = t.about;

  return (
    <>
      <PageHero page="about" {...a.hero} />

      <Section>
        <div className="split">
          <h2 className="title reveal">{a.story.title}</h2>
          <div className="prose reveal">
            {a.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow={a.facts.eyebrow} title={a.facts.title} />
        <div className="grid grid--services">
          {a.facts.items.map((f, i) => (
            <div key={f.label} className="card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <p className="title">{f.value}</p>
              <p className="card__text">{f.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow={a.team.eyebrow} title={a.team.title} lead={a.team.lead} />
        <div className="grid grid--4">
          {a.team.items.map((v, i) => (
            <div key={v.title} className="card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="card__number">0{i + 1}</span>
              <h3 className="card__title">{v.title}</h3>
              <p className="card__text">{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
