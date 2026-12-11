import { ArrowUpRight } from "lucide-react";
import { AuraCard } from "@/components/aura/AuraCard";
import { AuraSection, SectionHeader } from "@/components/aura/AuraSection";
import { homepageContent } from "@/i18n/homepageContent";
import { useLanguage, type Language } from "@/i18n/translations";

type ProjectId = keyof (typeof homepageContent)["en"]["featured"]["projects"];

type Project = {
  id: ProjectId;
  url: string;
  /** Base path in /public/work; desktop at -720/-1200(+), phone at -mobile-240/-390. */
  shot: string;
  desktopWidths: number[];
  /** Fill in when confirmed — the card shows no stack tags while this is empty. */
  stack: string[];
};

// Real screenshots of the live sites (captured for this page), newest work first.
const featured: Project = {
  id: "letsBake",
  url: "https://let-s-bake-premium-hub.vercel.app/",
  shot: "/work/lets-bake",
  desktopWidths: [720, 960, 1440],
  stack: [],
};
const others: Project[] = [
  {
    id: "aiFitCoach",
    url: "https://aifitcoach.dev/",
    shot: "/work/nextaura-fit",
    desktopWidths: [720, 1200],
    stack: [],
  },
  {
    id: "arzanaArabia",
    url: "https://arzanaco.com/",
    shot: "/work/arzana-arabia",
    desktopWidths: [720, 1200],
    stack: [],
  },
  {
    id: "alKamalRestaurant",
    url: "https://alkamalrestaurant.com/",
    shot: "/work/al-kamal",
    desktopWidths: [720, 1200],
    stack: [],
  },
  {
    id: "tasweq",
    url: "https://www.tasweq.store/",
    shot: "/work/tasweq",
    desktopWidths: [720, 1200],
    stack: [],
  },
];
const ALL = [featured, ...others];

const labels: Record<Language, { live: string; bilingual: string; count: (n: number) => string }> =
  {
    en: { live: "Live", bilingual: "Arabic + English", count: (n) => `${n} live projects` },
    ar: { live: "منشور", bilingual: "عربي + إنجليزي", count: (n) => `${n} مشاريع منشورة` },
    es: { live: "En vivo", bilingual: "Árabe + inglés", count: (n) => `${n} proyectos en vivo` },
  };

function screenshotAlt(language: Language, title: string) {
  const { name } = splitTitle(title);
  if (language === "ar") return `لقطة من موقع ${name} على الكمبيوتر`;
  if (language === "es") return `Captura del sitio web de ${name} en escritorio`;
  return `${name} website on desktop`;
}

/** "Al Kamal Restaurant — Traditional Breakfast" → name + subtitle. */
function splitTitle(title: string) {
  const [name, ...rest] = title.split(/\s*[—–]\s*/);
  return { name, subtitle: rest.join(" — ") };
}

function Devices({
  project,
  alt,
  large = false,
}: {
  project: Project;
  alt: string;
  large?: boolean;
}) {
  const widths = project.desktopWidths;
  return (
    <div className="aura-devices" data-large={large || undefined}>
      <div className="aura-device-laptop">
        <div className="aura-device-screen">
          <img
            src={`${project.shot}-${widths[large ? 1 : 0]}.webp`}
            srcSet={widths.map((w) => `${project.shot}-${w}.webp ${w}w`).join(", ")}
            sizes={large ? "(min-width: 1024px) 680px, 92vw" : "(min-width: 1024px) 520px, 92vw"}
            alt={alt}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
      <div className="aura-device-phone" aria-hidden="true">
        <img
          src={`${project.shot}-mobile-240.webp`}
          srcSet={`${project.shot}-mobile-240.webp 240w, ${project.shot}-mobile-390.webp 390w`}
          sizes={large ? "180px" : "130px"}
          alt=""
          width={390}
          height={844}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

function ProjectInfo({ project }: { project: Project }) {
  const { language } = useLanguage();
  const detail = homepageContent[language].featured.projects[project.id];
  const { name, subtitle } = splitTitle(detail.title);
  const tag = labels[language];
  return (
    <div className="aura-project-info">
      <ul className="aura-tags" aria-label="Project tags">
        <li>{detail.category}</li>
        <li>{tag.bilingual}</li>
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
        <li data-live>
          <span className="aura-live-dot" aria-hidden="true" />
          {tag.live}
        </li>
      </ul>
      <h3 className="aura-project-title">
        {name}
        {subtitle ? <span>{subtitle}</span> : null}
      </h3>
      <p className="aura-card-text">{detail.description}</p>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={detail.externalLabel}
        className="aura-link"
      >
        {detail.cta}
        <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
      </a>
    </div>
  );
}

export function FeaturedProject(_: { onStartProject: () => void }) {
  const { language } = useLanguage();
  const copy = homepageContent[language].featured;
  const tag = labels[language];

  return (
    <AuraSection className="aura-projects" labelledBy="projects-title">
      <SectionHeader id="projects-title" eyebrow={copy.eyebrow} title={copy.title} body={copy.body}>
        <p className="aura-projects-count" data-reveal>
          <span className="aura-live-dot" aria-hidden="true" />
          {tag.count(ALL.length)}
        </p>
      </SectionHeader>

      <div data-reveal-stagger>
        <div className="aura-card-slot">
          <AuraCard className="aura-project-featured" tilt={2}>
            <Devices
              project={featured}
              alt={screenshotAlt(language, copy.projects[featured.id].title)}
              large
            />
            <ProjectInfo project={featured} />
          </AuraCard>
        </div>
      </div>

      <ul className="aura-projects-grid" data-reveal-stagger>
        {others.map((project) => (
          <li className="aura-card-slot" key={project.id}>
            <AuraCard as="article" className="aura-project-card">
              <Devices
                project={project}
                alt={screenshotAlt(language, copy.projects[project.id].title)}
              />
              <ProjectInfo project={project} />
            </AuraCard>
          </li>
        ))}
      </ul>
    </AuraSection>
  );
}
