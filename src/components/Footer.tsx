import { Link } from "react-router-dom";
import { site } from "../config/site";
import { t } from "../content/copy";
import { pathFor, type RouteKey } from "../routes";
import { HomeLink } from "./HomeLink";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const pageKeys: RouteKey[] = ["why", "process", "expertise", "pricing", "about", "faq"];
const industryKeys: RouteKey[] = ["insurance", "distribution", "realestate"];
const legalKeys: RouteKey[] = ["terms", "privacy", "cookies"];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <HomeLink label={site.name}>
            <Logo />
          </HomeLink>
          <p>{t.footer.tagline}</p>
        </div>

        <nav aria-label={t.footer.pages}>
          <h2 className="footer__title">{t.footer.pages}</h2>
          <ul>
            {pageKeys.map((key) => (
              <li key={key}>
                <Link to={pathFor(key)}>{t.nav[key]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.services}>
          <h2 className="footer__title">{t.footer.services}</h2>
          <ul>
            {t.services.groups.map((g) => (
              <li key={g.id}>
                <Link to={pathFor("services", g.id)}>{g.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.industries}>
          <h2 className="footer__title">{t.footer.industries}</h2>
          <ul>
            {industryKeys.map((key) => (
              <li key={key}>
                <Link to={pathFor(key)}>{t.nav[key]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__cta">
          <Link to={pathFor("contact")} className="btn btn--primary btn--sm">
            {t.common.startConversation}
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>
          © {year} {site.name}. {t.footer.rights}
        </p>
        <nav aria-label={t.footer.legal}>
          <ul className="footer__legal">
            {legalKeys.map((key) => (
              <li key={key}>
                <Link to={pathFor(key)}>{t.nav[key]}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
