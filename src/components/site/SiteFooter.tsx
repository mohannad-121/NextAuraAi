import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/i18n/translations";
import { fill, siteCopy } from "@/i18n/siteCopy";
import { useVisitorCount } from "@/components/site/useVisitorCount";

export const WHATSAPP_URL = "https://wa.me/962799195498";
export const EMAIL = "info@next-aura-ai.com";

const elsewhere = [
  ["LinkedIn", "https://linkedin.com/company/nextaura-ai"],
  ["Instagram", "https://www.instagram.com/nextauraai/"],
  ["Facebook", "https://www.facebook.com/Nextauraai"],
  ["YouTube", "https://www.youtube.com/@NextAuraAI-Solutions"],
  ["TikTok", "https://www.tiktok.com/@nextaura_ai"],
] as const;

type SiteFooterProps = {
  /** The contact block with the "Start a project" CTA. Off on /start-project itself. */
  showContact?: boolean;
  onStartProject?: () => void;
  /** Section links point back to the homepage when rendered on another page. */
  internalPage?: boolean;
};

export function SiteFooter({
  showContact = true,
  onStartProject,
  internalPage = false,
}: SiteFooterProps) {
  const { language, dir } = useLanguage();
  const copy = siteCopy[language];
  const visits = useVisitorCount();
  const locale = language === "ar" ? "ar-JO" : language === "es" ? "es-ES" : "en-JO";
  const href = (id: string) => (internalPage ? `/#${id}` : `#${id}`);

  return (
    <footer
      className={showContact ? "site-footer" : "site-footer site-footer-compact"}
      dir={dir}
      id="contact"
    >
      {showContact ? (
        <section className="site-contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">{copy.contact.heading}</h2>
          <p>{copy.contact.body}</p>
          <div className="site-contact-actions">
            {onStartProject ? (
              <button type="button" className="btn btn-paper" onClick={onStartProject}>
                {copy.contact.primary}
              </button>
            ) : (
              <Link to="/start-project" className="btn btn-paper">
                {copy.contact.primary}
              </Link>
            )}
            <a
              className="btn btn-line-on-ink"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.contact.whatsapp}
            </a>
          </div>
          <dl className="site-contact-details">
            <div>
              <dt>{copy.contact.whatsappLabel}</dt>
              <dd>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" dir="ltr">
                  +962 7 9919 5498
                </a>
              </dd>
            </div>
            <div>
              <dt>{copy.contact.emailLabel}</dt>
              <dd>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Location</dt>
              <dd>{copy.contact.location}</dd>
            </div>
          </dl>
        </section>
      ) : null}

      <div className="site-footer-grid">
        <div className="site-footer-sign">
          <p className="site-footer-name">
            <img src="/brand/mark-paper.png" alt="" width="37" height="24" />
            NextAura AI
          </p>
          <p>{copy.footer.tagline}</p>
        </div>

        <nav aria-label={copy.footer.navHeading}>
          <h2>{copy.footer.navHeading}</h2>
          <ul>
            <li>
              <a href={href("work")}>{copy.nav.work}</a>
            </li>
            <li>
              <a href={href("services")}>{copy.nav.services}</a>
            </li>
            <li>
              <a href={href("studio")}>{copy.nav.studio}</a>
            </li>
            <li>
              <a href={href("faq")}>{copy.nav.faq}</a>
            </li>
            <li>
              <Link to="/start-project">{copy.nav.start}</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={copy.footer.founderPages}>
          <h2>{copy.footer.founderPages}</h2>
          <ul>
            <li>
              <Link to="/founders/mohannad">Mohannad Abuayyash</Link>
            </li>
            <li>
              <Link to="/founders/moayad">Muayid Rabah</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={copy.footer.elsewhere}>
          <h2>{copy.footer.elsewhere}</h2>
          <ul>
            {elsewhere.map(([label, url]) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="site-footer-base">
        <p>{copy.footer.colophon}</p>
        <p dir="ltr">Amman · 31.95° N, 35.93° E</p>
        {visits !== null ? (
          <p>{fill(copy.footer.visits, { count: new Intl.NumberFormat(locale).format(visits) })}</p>
        ) : null}
        <p>© {new Date().getFullYear()} NextAura AI</p>
      </div>
    </footer>
  );
}
