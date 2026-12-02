import { useId, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { integrationGroups } from "../data/integrations";
import { t } from "../content/copy";
import type { FaqItem, Industry, Phase, ServiceGroup } from "../content/types";
import { pathFor, type RouteKey } from "../routes";
import { Icon } from "./Icon";

export function SectionHeader({
  eyebrow,
  title,
  lead,
  as: H = "h2",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={"section-header reveal"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H className={H === "h1" ? "display" : "title"}>{title}</H>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

/** Hero for inner pages, with visible breadcrumbs (mirrors the BreadcrumbList schema). */
export function PageHero({
  page,
  eyebrow,
  title,
  lead,
  compact = false,
}: {
  page: RouteKey;
  eyebrow: string;
  title: string;
  lead: string;
  /** Like the home hero: fills the first screen so the strip that follows sits exactly at its bottom edge. */
  compact?: boolean;
}) {
  return (
    <section className={`page-hero${compact ? " page-hero--compact" : ""}`}>
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to={pathFor("home")}>{t.nav.breadcrumbHome}</Link>
            </li>
            <li aria-current="page">{t.nav[page]}</li>
          </ol>
        </nav>
        <SectionHeader as="h1" eyebrow={eyebrow} title={title} lead={lead} />
      </div>
      <div className="page-hero__glow" aria-hidden="true" />
    </section>
  );
}

export function Section({
  id,
  tone = "default",
  children,
  className = "",
}: {
  id?: string;
  tone?: "default" | "sand" | "tint" | "white";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`section section--${tone} ${className}`.trim()}>
      <div className="container">{children}</div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-band__inner reveal">
          <div>
            <p className="eyebrow">{t.contact.hero.eyebrow}</p>
            <h2 className="title">{t.contact.hero.title}</h2>
            <p className="lead">{t.contact.hero.lead}</p>
          </div>
          <Link to={pathFor("contact")} className="btn btn--light">
            {t.common.startConversation}
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({
  group,
  index,
}: {
  group: ServiceGroup;
  index: number;
}) {
  return (
    <Link
      to={pathFor("services", group.id)}
      className="card card--link service-card reveal"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <span className="card__icon">
        <Icon name={group.id} />
      </span>
      <h3 className="card__title">{group.title}</h3>
      <p className="card__text">{group.summary}</p>
      <ul className="service-card__list">
        {group.items.slice(0, 4).map((i) => (
          <li key={i.title}>{i.title}</li>
        ))}
      </ul>
      <span className="card__more">
        {t.common.learnMore}
        <Icon name="arrow" />
      </span>
    </Link>
  );
}

export function TagList({
  tags,
  className = "",
}: {
  tags: string[];
  className?: string;
}) {
  return (
    <ul className={`tags ${className}`.trim()}>
      {tags.map((tag) => (
        <li key={tag} className="tag">
          {tag}
        </li>
      ))}
    </ul>
  );
}

/** Accessible accordion. Answers are always in the HTML (crawlable), just visually collapsed. */
export function FaqList({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  return (
    <div className="faq">
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `${baseId}-${i}`;
        return (
          // Open state lives in data-open, not className: re-rendering className would wipe the
          // "is-visible" class the reveal observer adds, hiding the item on click.
          <div key={item.q} className="faq__item reveal" data-open={isOpen}>
            <h3 className="faq__q">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-a`}
                id={`${id}-q`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="faq__sign" aria-hidden="true" />
              </button>
            </h3>
            <div
              className="faq__a"
              id={`${id}-a`}
              role="region"
              aria-labelledby={`${id}-q`}
            >
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function PhaseList({
  phases,
  detailed = false,
  label,
}: {
  /** Activities and outcome are only needed for the detailed variant. */
  phases: (Pick<Phase, "title" | "summary"> & Partial<Phase>)[];
  detailed?: boolean;
  /** Prefix before the number - "Phase" by default. */
  label?: string;
}) {
  return (
    <ol className={`phases${detailed ? " phases--detailed" : ""}`}>
      {phases.map((p, i) => (
        <li key={p.title} id={`phase-${i + 1}`} className="phase reveal">
          <div className="phase__marker" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </div>
          <div className="phase__body">
            <p className="phase__label">
              {label ?? t.common.phase} {i + 1}
            </p>
            <h3 className="phase__title">{p.title}</h3>
            <p className="phase__summary">{p.summary}</p>
            {detailed && p.activities && (
              <div className="phase__details">
                <div>
                  <h4>{t.common.activities}</h4>
                  <ul className="checklist">
                    {p.activities.map((a) => (
                      <li key={a}>
                        <Icon name="check" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="phase__outcome">
                  <h4>{t.common.outcome}</h4>
                  <p>{p.outcome}</p>
                </div>
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="checklist">
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Industry cards - each one leads to that industry's landing page. */
export function IndustryGrid({ items }: { items: Industry[] }) {
  return (
    <div className="industries">
      {items.map((item, i) => (
        <Link
          key={item.id}
          to={pathFor(item.id)}
          id={`industry-${item.id}`}
          className="industry card--link reveal"
          style={{ transitionDelay: `${i * 60}ms` }}
        >
          <span className="industry__icon">
            <Icon name={item.id} />
          </span>
          <h3 className="industry__title">{item.title}</h3>
          <p className="industry__text">{item.text}</p>
          <ul className="industry__focus">
            {item.focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <span className="card__more">
            {t.common.learnMore}
            <Icon name="arrow" />
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Integration portfolio grouped by category - brand logo where one is available, monogram otherwise. */
export function IntegrationGrid() {
  return (
    <div className="integrations">
      {integrationGroups.map((group) => (
        <div key={group.id} className="integrations__group reveal">
          <h3 className="integrations__title">
            {t.integrationGroups[group.id]}
          </h3>
          <ul>
            {group.items.map((item) => (
              <li key={item.name} className="integration">
                <span className="integration__logo" aria-hidden="true">
                  {item.logo ? (
                    <img src={item.logo} alt="" width={22} height={22} />
                  ) : (
                    item.name.charAt(0)
                  )}
                </span>
                <span className="integration__name">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
