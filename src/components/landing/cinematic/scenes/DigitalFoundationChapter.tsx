import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { AuraSection } from "@/components/aura/AuraSection";
import { homepageContent } from "@/i18n/homepageContent";
import { useLanguage } from "@/i18n/translations";
import { ensureGsap, prefersReducedMotion } from "@/lib/motion";

/**
 * "Who we are": the statement lights up word by word as it scrolls through
 * the viewport. The text is rendered once (no aria-label / sr-only copy), so
 * screen readers read it a single time.
 */
export function DigitalFoundationChapter() {
  const { language } = useLanguage();
  const copy = homepageContent[language].about;
  const statementRef = useRef<HTMLHeadingElement>(null);
  const words = copy.first.trim().split(/\s+/);

  useEffect(() => {
    const statement = statementRef.current;
    if (!statement || prefersReducedMotion()) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        statement.querySelectorAll(".aura-statement-word"),
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: statement, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
    }, statement);
    return () => ctx.revert();
  }, [language]);

  return (
    <AuraSection
      id="foundation"
      className="aura-foundation"
      labelledBy="foundation-title"
      stars={0.8}
    >
      <div className="aura-foundation-grid">
        <p className="aura-eyebrow" data-reveal>
          <span className="aura-eyebrow-line" aria-hidden="true" />
          {copy.eyebrow}
        </p>
        <h2 id="foundation-title" ref={statementRef} className="aura-statement">
          {words.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span className="aura-statement-word">{word}</span>{" "}
            </span>
          ))}
        </h2>
        <div className="aura-foundation-foot" data-reveal>
          <p>{copy.second}</p>
          <a href="#services" className="aura-link">
            {homepageContent[language].nav.services}
            <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
          </a>
        </div>
      </div>
      <div className="aura-wordmark" aria-hidden="true">
        <span data-parallax="0.25">NEXTAURA AI</span>
      </div>
    </AuraSection>
  );
}
