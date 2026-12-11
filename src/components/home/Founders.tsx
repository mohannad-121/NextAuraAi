import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/i18n/translations";
import { siteCopy } from "@/i18n/siteCopy";

const people = [
  {
    key: "mohannad" as const,
    name: "Mohannad Abuayyash",
    image: "/team/mohannad-720.webp",
    position: "50% 19%",
    route: "/founders/mohannad" as const,
    linkedin: "https://www.linkedin.com/in/mohannadabuayyash/",
  },
  {
    key: "moayad" as const,
    name: "Muayid Rabah",
    image: "/team/moayad-720.webp",
    position: "50% 28%",
    route: "/founders/moayad" as const,
    linkedin: "https://www.linkedin.com/in/moayad-rabah/",
  },
];

export function Founders() {
  const { language, dir } = useLanguage();
  const copy = siteCopy[language].founders;

  return (
    <section className="founders" id="founders" dir={dir} aria-labelledby="founders-heading">
      <header className="section-head">
        <h2 id="founders-heading">{copy.heading}</h2>
        <p>{copy.intro}</p>
      </header>
      <div className="people">
        {people.map((person) => {
          const detail = copy.people[person.key];
          return (
            <article key={person.key} className="person" aria-labelledby={`founder-${person.key}`}>
              <img
                src={person.image}
                width="720"
                height="960"
                alt={person.name}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: person.position }}
              />
              <h3 id={`founder-${person.key}`}>{person.name}</h3>
              <p className="person-role">{detail.role}</p>
              <p>{detail.bio}</p>
              <p className="person-links">
                <Link to={person.route} className="link-arrow">
                  {detail.more}
                </Link>
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
