import { useRef, type CSSProperties } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { Link } from "@tanstack/react-router";
import { AuraStarfield } from "@/components/aura/AuraStarfield";
import { useAuraPointer, useSectionMotion } from "@/hooks/useAura";
import { homepageContent } from "@/i18n/homepageContent";
import { useLanguage } from "@/i18n/translations";

const people = [
  {
    key: "mohannad" as const,
    name: "Mohannad",
    image: "/team/mohannad",
    imagePosition: "50% 19%",
    route: "/founders/mohannad" as const,
    accent: "violet",
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/mohannadabuayyash/",
        icon: FaLinkedinIn,
      },
      { label: "Instagram", href: "https://www.instagram.com/mohannad14_06/", icon: FaInstagram },
      { label: "WhatsApp", href: "https://wa.me/962799195498", icon: FaWhatsapp },
      {
        label: "Facebook",
        href: "https://www.facebook.com/mohannad.abuayyash.20/",
        icon: FaFacebookF,
      },
    ],
  },
  {
    key: "moayad" as const,
    name: "Muayid",
    image: "/team/moayad",
    imagePosition: "50% 28%",
    route: "/founders/moayad" as const,
    accent: "blue",
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/moayad-rabah/", icon: FaLinkedinIn },
      { label: "Instagram", href: "https://www.instagram.com/moayad.rabah/", icon: FaInstagram },
      { label: "WhatsApp", href: "https://wa.me/962780467522", icon: FaWhatsapp },
      { label: "Facebook", href: "https://www.facebook.com/moayad.rabah.2", icon: FaFacebookF },
    ],
  },
];

type Person = (typeof people)[number];

function FounderCard({ person }: { person: Person }) {
  const { language } = useLanguage();
  const translated = homepageContent[language].team.members[person.key];
  const cardRef = useRef<HTMLElement>(null);
  useAuraPointer(cardRef, { tilt: 5 });

  return (
    <article ref={cardRef} className="aura-founder aura-glass" data-accent={person.accent}>
      <div className="aura-founder-photo">
        <img
          src={`${person.image}-800.webp`}
          srcSet={`${person.image}-480.webp 480w, ${person.image}-800.webp 800w`}
          sizes="(min-width: 900px) 520px, 92vw"
          alt={`${person.name}, ${translated.role}`}
          width={800}
          height={1067}
          loading="lazy"
          decoding="async"
          data-parallax="0.08"
          style={{ objectPosition: person.imagePosition }}
        />
      </div>
      <div className="aura-spotlight" aria-hidden="true" />

      <a
        className="aura-founder-mail"
        href="mailto:info@next-aura-ai.com"
        aria-label={`Email NextAura AI about ${person.name}`}
      >
        <Mail aria-hidden="true" />
      </a>

      <div className="aura-founder-panel">
        <div className="aura-founder-heading">
          <h3 className="aura-founder-name">{person.name}</h3>
          <p className="aura-founder-role">{translated.role}</p>
        </div>
        <div className="aura-founder-more">
          <div className="aura-founder-more-inner">
            <p className="aura-founder-about">{translated.description}</p>
            <div className="aura-founder-row">
              <ul className="aura-founder-socials" aria-label={`${person.name}'s social profiles`}>
                {person.socials.map((social, index) => (
                  <li key={social.label} style={{ "--i": index } as CSSProperties}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${person.name} on ${social.label}`}
                      title={social.label}
                    >
                      <social.icon aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <Link to={person.route} className="aura-btn aura-btn-glass aura-btn-sm">
                <span>{translated.about}</span>
                <ArrowUpRight className="rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Team() {
  const { language, dir } = useLanguage();
  const copy = homepageContent[language].team;
  const sectionRef = useRef<HTMLElement>(null);
  useSectionMotion(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="aura-team aura-surface"
      dir={dir}
      aria-labelledby="team-title"
    >
      <AuraStarfield density={0.7} />
      <div className="aura-team-inner">
        <header className="aura-team-head">
          <p className="aura-eyebrow" data-reveal>
            {copy.eyebrow}
          </p>
          <h2 id="team-title" className="aura-team-title" data-reveal>
            {copy.title}
          </h2>
          <p className="aura-team-body" data-reveal>
            {copy.body}
          </p>
        </header>
        <div className="aura-team-grid" data-reveal-stagger>
          {people.map((person) => (
            // The slot takes the reveal transform; the card inside owns the tilt transform.
            <div key={person.key} className="aura-founder-slot">
              <FounderCard person={person} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
