import { CtaBand, FaqList, PageHero, Section } from "../components/blocks";
import { t } from "../content/copy";

export function Faq() {
  return (
    <>
      <PageHero page="faq" {...t.faq.hero} />
      <Section>
        <div className="narrow">
          <FaqList items={t.faq.items} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
