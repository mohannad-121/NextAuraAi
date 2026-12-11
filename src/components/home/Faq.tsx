import { PACKAGE_PRICING_JOD } from "@/features/project-request/config";
import { useLanguage } from "@/i18n/translations";
import { fill, siteCopy } from "@/i18n/siteCopy";
import { WithTodos } from "@/components/site/WithTodos";

export function Faq() {
  const { language, dir } = useLanguage();
  const copy = siteCopy[language].faq;
  const number = new Intl.NumberFormat(language === "ar" ? "ar-JO" : language);
  const prices = {
    basic: number.format(PACKAGE_PRICING_JOD.basic.normal.min),
    business: number.format(PACKAGE_PRICING_JOD.business.normal.min),
    complete: number.format(PACKAGE_PRICING_JOD.complete.normal.min),
  };

  return (
    <section className="faq" id="faq" dir={dir} aria-labelledby="faq-heading">
      <h2 id="faq-heading">{copy.heading}</h2>
      <div className="faq-list">
        {copy.items.map((item, index) => (
          <details key={item.q} open={index === 0}>
            <summary>{item.q}</summary>
            <p>
              <WithTodos text={fill(item.a, prices)} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
