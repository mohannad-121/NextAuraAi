import { Link } from "@tanstack/react-router";
import { PACKAGE_PRICING_JOD } from "@/features/project-request/config";
import { useLanguage } from "@/i18n/translations";
import { siteCopy } from "@/i18n/siteCopy";

const PACKAGES = ["basic", "business", "complete"] as const;

export function Services() {
  const { language, dir } = useLanguage();
  const copy = siteCopy[language].services;
  const number = new Intl.NumberFormat(language === "ar" ? "ar-JO" : language);

  return (
    <section className="services" id="services" dir={dir} aria-labelledby="services-heading">
      <header className="services-head">
        <h2 id="services-heading">{copy.heading}</h2>
        <p>{copy.intro}</p>
      </header>

      <ol className="services-list">
        {copy.items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <p className="services-proof">{item.proof}</p>
          </li>
        ))}
      </ol>

      <div className="pricing" aria-labelledby="pricing-heading">
        <h3 id="pricing-heading">{copy.pricingHeading}</h3>
        <table>
          <tbody>
            {PACKAGES.map((id) => {
              const [name, detail] = copy.packages[id];
              const range = PACKAGE_PRICING_JOD[id].normal;
              return (
                <tr key={id}>
                  <th scope="row">{name}</th>
                  <td>{detail}</td>
                  <td className="pricing-range">
                    <span dir="ltr">
                      {number.format(range.min)}–{number.format(range.max)}
                    </span>{" "}
                    {copy.currency}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="pricing-note">{copy.pricingNote}</p>
        <Link to="/start-project" className="link-arrow">
          {copy.pricingCta}
        </Link>
      </div>
    </section>
  );
}
