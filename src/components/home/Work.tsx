import { useLanguage } from "@/i18n/translations";
import { fill, siteCopy, type WorkId } from "@/i18n/siteCopy";
import { WithTodos } from "@/components/site/WithTodos";

type Project = { id: Exclude<WorkId, "letsBake">; name: string; url: string; image: string };

/** Every project here is live. Screenshots are of the real sites (docs/redesign/README.md). */
const moreProjects: Project[] = [
  {
    id: "nextauraFit",
    name: "NextAura FIT",
    url: "https://aifitcoach.dev/",
    image: "nextaura-fit",
  },
  {
    id: "arzanaArabia",
    name: "Arzana Arabia",
    url: "https://arzanaco.com/",
    image: "arzana-arabia",
  },
  {
    id: "alKamal",
    name: "Al Kamal Restaurant",
    url: "https://alkamalrestaurant.com/",
    image: "al-kamal",
  },
  { id: "tasweq", name: "Tasweq", url: "https://www.tasweq.store/", image: "tasweq" },
];

const LETS_BAKE_URL = "https://let-s-bake-premium-hub.vercel.app/";

export function Work() {
  const { language, dir } = useLanguage();
  const copy = siteCopy[language].work;
  const total = moreProjects.length + 1;
  const numberFormat = new Intl.NumberFormat(language === "ar" ? "ar-JO" : language);

  return (
    <section className="work" id="work" dir={dir} aria-labelledby="work-heading">
      <header className="section-head">
        <h2 id="work-heading">{copy.heading}</h2>
        <p>{fill(copy.intro, { count: numberFormat.format(total) })}</p>
      </header>

      <article className="case" aria-labelledby="case-title">
        <div className="case-shots">
          <img
            className="case-shot-desktop"
            src="/work/lets-bake-1440.webp"
            srcSet="/work/lets-bake-720.webp 720w, /work/lets-bake-960.webp 960w, /work/lets-bake-1440.webp 1440w"
            sizes="(min-width: 64rem) 66vw, 100vw"
            width="1440"
            height="900"
            alt={copy.desktopAlt}
            loading="lazy"
            decoding="async"
          />
          <img
            className="case-shot-mobile"
            src="/work/lets-bake-mobile-390.webp"
            srcSet="/work/lets-bake-mobile-240.webp 240w, /work/lets-bake-mobile-390.webp 390w"
            sizes="(min-width: 64rem) 10.5rem, 24vw"
            width="390"
            height="844"
            alt={copy.mobileAlt}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="case-body">
          <p className="case-label">{copy.caseLabel}</p>
          <h3 id="case-title">{copy.caseTitle}</h3>
          <dl className="case-facts">
            <div>
              <dt>{copy.problemLabel}</dt>
              <dd>
                <WithTodos text={copy.problem} />
              </dd>
            </div>
            <div>
              <dt>{copy.builtLabel}</dt>
              <dd>
                <ul>
                  {copy.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt>{copy.stackLabel}</dt>
              <dd>
                <WithTodos text={copy.stack} />
              </dd>
            </div>
            <div>
              <dt>{copy.outcomeLabel}</dt>
              <dd>
                <WithTodos text={copy.outcome} />
              </dd>
            </div>
          </dl>
          <a className="link-arrow" href={LETS_BAKE_URL} target="_blank" rel="noopener noreferrer">
            {copy.visit}
            <span className="sr-only"> {copy.opensNewTab}</span>
          </a>
        </div>
      </article>

      <h3 className="work-more-heading">{copy.moreHeading}</h3>
      <ol className="work-list">
        {moreProjects.map((project, index) => {
          const detail = copy.projects[project.id];
          return (
            <li key={project.id}>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="work-row">
                <span className="work-index" aria-hidden="true">
                  {String(index + 2).padStart(2, "0")}
                </span>
                <span className="work-text">
                  <span className="work-name">{project.name}</span>
                  <span className="work-kind">{detail.kind}</span>
                  <span className="work-summary">{detail.summary}</span>
                  <span className="sr-only">{copy.opensNewTab}</span>
                </span>
                <img
                  className="work-thumb"
                  src={`/work/${project.image}-720.webp`}
                  srcSet={`/work/${project.image}-480.webp 480w, /work/${project.image}-720.webp 720w`}
                  sizes="(min-width: 48rem) 18rem, 85vw"
                  width="720"
                  height="450"
                  alt={detail.alt}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
