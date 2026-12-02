import { ContactForm } from "../components/ContactForm";
import { PageHero, Section } from "../components/blocks";
import { Icon } from "../components/Icon";
import { t } from "../content/copy";

export function Contact() {
  const c = t.contact;

  return (
    <>
      <PageHero page="contact" {...c.hero} />
      <Section className="section--tight">
        <div className="contact">
          <div className="reveal">
            <ContactForm />
          </div>
          <aside className="contact__aside reveal">
            <h2 className="card__title">{c.aside.title}</h2>
            <ol className="steps">
              {c.aside.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <div className="contact__meta">
              <div>
                <Icon name="clock" />
                <div>
                  <p className="contact__label">{c.aside.responseLabel}</p>
                  <p>{c.aside.responseValue}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
