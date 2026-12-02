import { Link } from "react-router-dom";
import { PageHero, Section } from "../components/blocks";
import { t } from "../content/copy";
import type { LegalKey } from "../content/types";
import { pathFor } from "../routes";

const legalKeys: LegalKey[] = ["terms", "privacy", "cookies"];

/** Shared layout for Terms of Service, Privacy Policy and Cookie Policy. */
function LegalPage({ doc }: { doc: LegalKey }) {
  const d = t.legal[doc];
  return (
    <>
      <PageHero page={doc} {...d.hero} />
      <Section>
        <div className="narrow legal">
          <p className="legal__updated">
            {t.legal.updatedLabel}: {t.legal.updated}
          </p>
          {d.sections.map((s) => (
            <section key={s.title} className="legal__section">
              <h2>{s.title}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.items && (
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <nav className="legal__related" aria-label={t.footer.legal}>
            {legalKeys
              .filter((k) => k !== doc)
              .map((k) => (
                <Link key={k} to={pathFor(k)} className="btn btn--ghost">
                  {t.nav[k]}
                </Link>
              ))}
          </nav>
        </div>
      </Section>
    </>
  );
}

export const Terms = () => <LegalPage doc="terms" />;
export const Privacy = () => <LegalPage doc="privacy" />;
export const Cookies = () => <LegalPage doc="cookies" />;
