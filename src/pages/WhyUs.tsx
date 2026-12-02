import { Checklist, CtaBand, PageHero, Section, SectionHeader } from "../components/blocks";
import { Icon } from "../components/Icon";
import { t } from "../content/copy";

export function WhyUs() {
  const w = t.whyUs;

  return (
    <>
      <PageHero page="why" {...w.hero} />

      <Section>
        <SectionHeader eyebrow={w.reasons.eyebrow} title={w.reasons.title} lead={w.reasons.lead} />
        <div className="grid grid--services">
          {w.reasons.items.map((r, i) => (
            <div key={r.title} className="card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="card__number">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="card__title">{r.title}</h3>
              <p className="card__text">{r.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHeader eyebrow={w.comparison.eyebrow} title={w.comparison.title} lead={w.comparison.lead} />
        <div className="compare reveal">
          <table>
            <thead>
              <tr>
                <th scope="col" className="compare__us">
                  {w.comparison.us}
                </th>
                <th scope="col">{w.comparison.them}</th>
              </tr>
            </thead>
            <tbody>
              {w.comparison.rows.map(([us, them]) => (
                <tr key={us}>
                  <td className="compare__us">
                    <Icon name="check" />
                    {us}
                  </td>
                  <td>
                    <span className="compare__dash" aria-hidden="true" />
                    {them}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="tint">
        <div className="split">
          <SectionHeader eyebrow={w.commitments.eyebrow} title={w.commitments.title} />
          <div className="commitments reveal">
            <Checklist items={w.commitments.items} />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
