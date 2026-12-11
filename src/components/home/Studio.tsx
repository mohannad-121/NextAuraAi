import { useLanguage } from "@/i18n/translations";
import { siteCopy } from "@/i18n/siteCopy";

/** Technologies we have actually shipped with (see founder profiles and project stacks). */
const STACK = [
  "React",
  "TypeScript",
  "Python",
  "FastAPI",
  "Supabase",
  "PostgreSQL",
  "RAG",
  "PyTorch",
  "OpenCV",
  "Kotlin",
  "Vercel",
];

export function Studio() {
  const { language, dir } = useLanguage();
  const copy = siteCopy[language].studio;

  return (
    <section className="studio" id="studio" dir={dir} aria-labelledby="studio-heading">
      <div className="studio-intro">
        <h2 id="studio-heading">{copy.heading}</h2>
        {/* Rendered once, as a paragraph — the old version printed this text twice. */}
        {copy.body.map((paragraph, index) => (
          <p key={index} className={index === 0 ? "studio-lead" : undefined}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="process">
        <h3>{copy.processHeading}</h3>
        <ol>
          {copy.steps.map((step) => (
            <li key={step.title}>
              <h4>{step.title}</h4>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="stack">
        <h3>{copy.stackHeading}</h3>
        <ul dir="ltr">
          {STACK.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
