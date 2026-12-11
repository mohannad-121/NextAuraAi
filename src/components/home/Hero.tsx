import { useLanguage } from "@/i18n/translations";
import { siteCopy } from "@/i18n/siteCopy";
import { WHATSAPP_URL } from "@/components/site/SiteFooter";

export function Hero({ onStartProject }: { onStartProject: () => void }) {
  const { language, dir } = useLanguage();
  const copy = siteCopy[language].hero;
  const imageAlt = siteCopy[language].work.desktopAlt;

  return (
    <section className="hero" id="top" dir={dir} aria-labelledby="hero-title">
      <div className="hero-text">
        <h1 id="hero-title">{copy.title}</h1>
        <p className="hero-lede">{copy.lede}</p>
        <div className="hero-actions">
          <button type="button" className="btn btn-ink" onClick={onStartProject}>
            {copy.primary}
          </button>
          <a className="link-arrow" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            {copy.secondary}
          </a>
        </div>
        <p className="hero-note">{copy.note}</p>
      </div>

      {/* Breaks the grid on purpose: the screenshot runs off the page edge. */}
      <figure className="hero-figure">
        <img
          src="/work/lets-bake-1440.webp"
          srcSet="/work/lets-bake-720.webp 720w, /work/lets-bake-960.webp 960w, /work/lets-bake-1440.webp 1440w"
          sizes="(min-width: 64rem) 52vw, 100vw"
          width="1440"
          height="900"
          alt={imageAlt}
          fetchPriority="high"
          decoding="async"
        />
        <figcaption>{copy.caption}</figcaption>
      </figure>
    </section>
  );
}
