import { Link } from "react-router-dom";
import { CtaBand, IndustryGrid, PageHero, Section, SectionHeader, TagList } from "../components/blocks";
import { Icon } from "../components/Icon";
import { t } from "../content/copy";
import { pathFor } from "../routes";

export function Services() {
  const s = t.services;
  const subnavLinks = s.groups.map((g) => ({ id: g.id, label: g.title }));

  return (
    <>
      <PageHero page="services" {...s.hero} compact />

      <nav className="subnav" aria-label={s.navLabel}>
        {/* Links are rendered twice so the track can loop seamlessly; the copy is hidden from AT and tab order. */}
        <ul className="subnav__track">
          {[...subnavLinks, ...subnavLinks].map((l, i) => {
            const copy = i >= subnavLinks.length;
            return (
              <li key={i} aria-hidden={copy ? true : undefined}>
                <Link to={pathFor("services", l.id)} tabIndex={copy ? -1 : undefined}>
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {s.groups.map((g, gi) => (
        <Section key={g.id} id={g.id} tone={gi % 2 ? "white" : "default"} className="service-group">
          <div className="service-group__grid">
            <div className="service-group__intro reveal">
              <span className="card__icon card__icon--lg">
                <Icon name={g.id} />
              </span>
              <p className="eyebrow">0{gi + 1}</p>
              <h2 className="title">{g.title}</h2>
              <p className="lead">{g.summary}</p>
              <TagList tags={g.tags} />
            </div>
            <div className="grid grid--2">
              {g.items.map((item, i) => (
                <article key={item.title} className="card reveal" style={{ transitionDelay: `${i * 50}ms` }}>
                  <h3 className="card__title">{item.title}</h3>
                  <p className="card__text">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </Section>
      ))}

      <Section id="industries" tone={s.groups.length % 2 ? "white" : "default"} className="service-group">
        <SectionHeader eyebrow={t.industries.eyebrow} title={t.industries.title} lead={t.industries.lead} />
        <IndustryGrid items={t.industries.items} />
      </Section>

      <CtaBand />
    </>
  );
}
