import { useRef } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  FolderKanban,
  GraduationCap,
  Github,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Trophy,
} from "lucide-react";
import { AuraCard } from "@/components/aura/AuraCard";
import { AuraSection, SectionHeader } from "@/components/aura/AuraSection";
import { AuraStarfield } from "@/components/aura/AuraStarfield";
import { Contact } from "@/components/landing/Contact";
import { Nav } from "@/components/landing/Nav";
import { NextAuraWorld } from "@/components/landing/cinematic/NextAuraWorld";
import { founderProfiles, founderUi, type FounderId } from "@/features/founders/founderProfiles";
import { useAuraPointer, useMagnetic, useSectionMotion } from "@/hooks/useAura";
import { useLanguage } from "@/i18n/translations";
import "@/styles/founder.css";

type Profile = (typeof founderProfiles)[FounderId];
type Labels = (typeof founderUi)["en"];

export function FounderProfilePage({ founderId }: { founderId: FounderId }) {
  const { language, dir } = useLanguage();
  const navigate = useNavigate();
  const profile = founderProfiles[founderId];
  const copy = founderUi[language];
  const startProject = () => navigate({ to: "/start-project" });

  // A technology listed in an earlier group isn't repeated in a later one.
  const seen = new Set<string>();
  const toolkit = profile.skills
    .map((group) => ({
      ...group,
      values: group.values.filter((value) => {
        const key = value.toLocaleLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }),
    }))
    .filter((group) => group.values.length > 0);

  return (
    <NextAuraWorld>
      <div className="aura-world founder-page" data-founder={founderId} dir={dir}>
        <Nav internalPage onStartProject={startProject} />
        <main>
          <FounderHero profile={profile} copy={copy} founderId={founderId} />

          <AuraSection className="founder-section" stars={0.5} labelledBy="founder-role-title">
            <div className="founder-role-grid">
              <div data-reveal>
                <AuraCard className="founder-role-card" tilt={0}>
                  <p className="aura-eyebrow">
                    <BriefcaseBusiness aria-hidden="true" />
                    {copy.currentRole}
                  </p>
                  <h2 id="founder-role-title" className="founder-card-title">
                    {profile.currentRole.title[language]}
                  </h2>
                  <p className="founder-meta">
                    {profile.currentRole.period[language]}
                    <span aria-hidden="true">·</span>
                    {profile.currentRole.arrangement[language]}
                  </p>
                  <p className="founder-body">{profile.currentRole.summary[language]}</p>
                  <ul className="founder-checks" aria-label={copy.responsibilities}>
                    {profile.currentRole.responsibilities[language].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AuraCard>
              </div>
              <div data-reveal>
                <AuraCard className="founder-capabilities-card" tilt={0}>
                  <p className="aura-eyebrow">
                    <Sparkles aria-hidden="true" />
                    {copy.capabilities}
                  </p>
                  <ul className="founder-chips">
                    {profile.capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                </AuraCard>
              </div>
            </div>
          </AuraSection>

          <AuraSection className="founder-section" stars={0.5} labelledBy="founder-projects-title">
            <SectionHeader
              id="founder-projects-title"
              eyebrow={profile.displayName}
              title={copy.projects}
            />
            <ol className="founder-projects" data-reveal-stagger>
              {profile.projects.map((project, index) => (
                <li key={project.name} className="aura-card-slot">
                  <AuraCard as="div" className="founder-project">
                    <span className="founder-project-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="founder-project-name">{project.name}</h3>
                    <p className="founder-body">{project.description[language]}</p>
                    <ul className="aura-tags" aria-label="Stack">
                      {project.technologies.slice(0, 6).map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                    <ul
                      className="founder-checks founder-checks-sm"
                      aria-label={copy.contributions}
                    >
                      {project.contributions[language].slice(0, 3).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {project.outcomes?.length ? (
                      <ul className="founder-outcomes" aria-label={copy.outcomes}>
                        {project.outcomes.map((outcome) => (
                          <li key={outcome}>{outcome}</li>
                        ))}
                      </ul>
                    ) : null}
                    {project.repository ? (
                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="aura-link founder-project-link"
                      >
                        <Github aria-hidden="true" />
                        {copy.viewRepository}
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    ) : null}
                  </AuraCard>
                </li>
              ))}
            </ol>
          </AuraSection>

          <AuraSection
            className="founder-section"
            stars={0.5}
            labelledBy="founder-experience-title"
          >
            <div className="founder-split">
              <div>
                <SectionHeader
                  id="founder-experience-title"
                  eyebrow={profile.displayName}
                  title={copy.experience}
                  align="start"
                />
                <ol className="founder-timeline">
                  {profile.experience.map((role) => (
                    <li key={`${role.organization}-${role.period.en}`} data-reveal>
                      <span className="founder-timeline-dot" aria-hidden="true" />
                      <p className="founder-timeline-period">{role.period[language]}</p>
                      <h3 className="founder-timeline-title">{role.title[language]}</h3>
                      <p className="founder-timeline-org">
                        {role.organization}
                        <span aria-hidden="true">·</span>
                        {role.location[language]}
                        <span aria-hidden="true">·</span>
                        {role.arrangement[language]}
                      </p>
                      <p className="founder-body">{role.description[language]}</p>
                      <ul className="founder-checks founder-checks-sm">
                        {role.highlights[language].slice(0, 4).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <SectionHeader
                  id="founder-skills-title"
                  eyebrow={copy.capabilities}
                  title={copy.skills}
                  align="start"
                />
                <div className="founder-toolkit" data-reveal-stagger>
                  {toolkit.map((group) => (
                    <div key={group.title.en} className="aura-card-slot">
                      <AuraCard as="div" className="founder-toolkit-card" tilt={3}>
                        <h3>{group.title[language]}</h3>
                        <ul className="founder-chips founder-chips-sm">
                          {group.values.map((value) => (
                            <li key={value}>{value}</li>
                          ))}
                        </ul>
                      </AuraCard>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AuraSection>

          <AuraSection className="founder-section" stars={0.5} labelledBy="founder-education-title">
            <div className="founder-credentials" data-reveal-stagger>
              <div className="aura-card-slot">
                <AuraCard as="div" className="founder-education" tilt={3}>
                  <p className="aura-eyebrow">
                    <GraduationCap aria-hidden="true" />
                    {copy.education}
                  </p>
                  <h2 id="founder-education-title" className="founder-card-title">
                    {profile.education.degree[language]}
                  </h2>
                  <p className="founder-org">{profile.education.institution}</p>
                  <p className="founder-meta">
                    {profile.education.period[language]}
                    <span aria-hidden="true">·</span>
                    {profile.education.result[language]}
                  </p>
                  <ul className="founder-chips founder-chips-sm">
                    {profile.education.focus[language].slice(0, 6).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AuraCard>
              </div>
              <div className="aura-card-slot">
                <AuraCard as="div" className="founder-achievements" tilt={3}>
                  <p className="aura-eyebrow">
                    <Trophy aria-hidden="true" />
                    {copy.achievements}
                  </p>
                  <ul className="founder-checks">
                    {profile.achievements[language].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </AuraCard>
              </div>
            </div>

            <div className="founder-learning">
              <div>
                <h2 className="founder-subhead" data-reveal>
                  <BadgeCheck aria-hidden="true" />
                  {copy.certifications}
                </h2>
                <div className="founder-certs" data-reveal-stagger>
                  {profile.certifications.map((certification) => (
                    <div key={certification.provider} className="aura-card-slot">
                      <AuraCard as="div" className="founder-cert" tilt={3}>
                        <h3>{certification.provider}</h3>
                        <ul className="founder-checks founder-checks-sm">
                          {certification.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </AuraCard>
                    </div>
                  ))}
                </div>
              </div>
              <aside className="founder-aside">
                <div data-reveal>
                  <AuraCard as="div" className="founder-languages" tilt={0}>
                    <p className="aura-eyebrow">
                      <Languages aria-hidden="true" />
                      {copy.languages}
                    </p>
                    <dl>
                      {profile.languages.map((item) => (
                        <div key={item.language.en}>
                          <dt>{item.language[language]}</dt>
                          <dd>{item.level[language]}</dd>
                        </div>
                      ))}
                    </dl>
                  </AuraCard>
                </div>
                {profile.volunteering?.length ? (
                  <div data-reveal>
                    <AuraCard as="div" className="founder-volunteering" tilt={0}>
                      <p className="aura-eyebrow">{copy.volunteering}</p>
                      {profile.volunteering.map((item) => (
                        <div key={item.organization} className="founder-volunteer-item">
                          <h3>{item.organization}</h3>
                          <p className="founder-meta">{item.period[language]}</p>
                          <p className="founder-body">{item.description[language]}</p>
                        </div>
                      ))}
                    </AuraCard>
                  </div>
                ) : null}
              </aside>
            </div>
          </AuraSection>

          <div id="contact">
            <Contact onStartProject={startProject} />
          </div>
        </main>
      </div>
    </NextAuraWorld>
  );
}

function FounderHero({
  profile,
  copy,
  founderId,
}: {
  profile: Profile;
  copy: Labels;
  founderId: FounderId;
}) {
  const { language, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  useSectionMotion(ref);
  useAuraPointer(portraitRef, { tilt: 4 });
  useMagnetic(ctaRef, 6);

  const certificationCount = profile.certifications.reduce(
    (count, certification) => count + certification.items.length,
    0,
  );
  const stats = [
    { icon: GraduationCap, value: profile.education.result[language], label: copy.education },
    { icon: FolderKanban, value: String(profile.projects.length), label: copy.projects },
    { icon: BrainCircuit, value: String(profile.skills.length), label: copy.skills },
    { icon: BadgeCheck, value: String(certificationCount), label: copy.certifications },
  ];
  const links = [
    { label: copy.linkedin, href: profile.links.linkedin, icon: Linkedin },
    { label: copy.github, href: profile.links.github, icon: Github },
  ];

  return (
    <section
      ref={ref}
      className="founder-hero aura-surface"
      dir={dir}
      aria-labelledby="founder-name"
    >
      <AuraStarfield className="aura-hero-stars" />
      <div className="founder-hero-glow" aria-hidden="true" />
      <div className="founder-hero-inner">
        <div className="founder-hero-copy">
          <Link to="/" hash="team" className="founder-back">
            <ArrowLeft aria-hidden="true" className="rtl:rotate-180" />
            {copy.backToFounders}
          </Link>
          <p className="aura-eyebrow founder-hero-eyebrow">
            <span className="aura-eyebrow-line" aria-hidden="true" />
            {copy.profile}
          </p>
          <h1 id="founder-name" className="founder-name">
            {profile.displayName}
          </h1>
          <p className="founder-headline">{profile.headline[language]}</p>
          <p className="founder-location">
            <MapPin aria-hidden="true" />
            {profile.location[language]}
          </p>
          <p className="founder-summary">{profile.summary[language]}</p>
          <div className="founder-actions">
            <a ref={ctaRef} href={profile.links.email} className="aura-btn aura-btn-primary">
              <Mail aria-hidden="true" />
              {copy.email}
            </a>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="aura-btn aura-btn-glass"
              >
                <link.icon aria-hidden="true" />
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="founder-hero-visual">
          <div ref={portraitRef} className="founder-portrait aura-glass">
            <div className="aura-spotlight" aria-hidden="true" />
            <img
              src={`/team/${founderId}-800.webp`}
              srcSet={`/team/${founderId}-480.webp 480w, /team/${founderId}-800.webp 800w`}
              sizes="(min-width: 1024px) 420px, 88vw"
              width={800}
              height={1067}
              alt={`${profile.displayName}, ${profile.headline[language]}`}
              fetchPriority="high"
              decoding="async"
              style={{ objectPosition: profile.imagePosition }}
            />
            <div className="founder-portrait-badge">
              <span className="founder-portrait-dot" aria-hidden="true" />
              {profile.currentRole.title[language]}
            </div>
          </div>
        </div>

        <dl className="founder-stats">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="founder-stat aura-glass">
              <Icon aria-hidden="true" />
              <dd>{value}</dd>
              <dt>{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
