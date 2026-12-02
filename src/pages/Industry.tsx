import { Checklist, CtaBand, PageHero, Section, SectionHeader } from "../components/blocks";
import { Icon } from "../components/Icon";
import { t } from "../content/copy";
import type { IndustryId } from "../content/types";

/** Industry landing page: hero, three problems, how we solve them, systems we know, project example + CTA. */
function IndustryLanding({ id }: { id: IndustryId }) {
  const p = t.industryPages[id];

  return (
    <>
      <PageHero page={id} {...p.hero} />

      <Section tone="white">
        <SectionHeader eyebrow={p.problems.eyebrow} title={p.problems.title} />
        <div className="grid grid--services">
          {p.problems.items.map((item, i) => (
            <div key={item.title} className="card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="card__number">0{i + 1}</span>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <div className="split">
          <SectionHeader eyebrow={p.solutions.eyebrow} title={p.solutions.title} />
          <div className="stack-list">
            {p.solutions.items.map((item, i) => (
              <div key={item.title} className="point reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="point__icon">
                  <Icon name="check" />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow={p.systems.eyebrow} title={p.systems.title} lead={p.systems.lead} />
        <div className="layers">
          {p.systems.groups.map((group, i) => (
            <div key={group.title} className="layers__row reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="layers__head">
                <span className="layers__index">0{i + 1}</span>
                <h3>{group.title}</h3>
              </div>
              <ul className="layers__items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {p.caseStudies.items.map((cs, i) => (
        <Section key={cs.title} tone={i % 2 ? "white" : "default"}>
          <div className="split">
            <SectionHeader eyebrow={`${p.caseStudies.eyebrow} · 0${i + 1}`} title={cs.title} />
            <div className="prose reveal">
              <h3 className="card__title prose__subtitle">{t.common.challenge}</h3>
              <p>{cs.challenge}</p>
              <h3 className="card__title prose__subtitle">{t.common.solution}</h3>
              <p>{cs.solution}</p>
              <h3 className="card__title prose__subtitle">{t.common.results}</h3>
              <Checklist items={cs.results} />
            </div>
          </div>
        </Section>
      ))}

      <CtaBand />
    </>
  );
}

export function Insurance() {
  return <IndustryLanding id="insurance" />;
}

export function Distribution() {
  return <IndustryLanding id="distribution" />;
}

export function RealEstate() {
  return <IndustryLanding id="realestate" />;
}
