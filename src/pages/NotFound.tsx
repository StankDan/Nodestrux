import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { t } from "../content/copy";
import { pathFor } from "../routes";

export function NotFound() {
  return (
    <section className="page-hero page-hero--center">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="display">{t.notFound.title}</h1>
        <p className="lead">{t.notFound.lead}</p>
        <Link to={pathFor("home")} className="btn btn--primary">
          {t.notFound.back}
          <Icon name="arrow" />
        </Link>
      </div>
    </section>
  );
}
