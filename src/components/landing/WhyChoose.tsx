import { LifeBuoy } from "lucide-react";
import { AuraCard } from "@/components/aura/AuraCard";
import { AuraSection, SectionHeader } from "@/components/aura/AuraSection";
import { homepageContent } from "@/i18n/homepageContent";
import { useLanguage } from "@/i18n/translations";

/** Small UI vignettes, drawn in CSS, one per benefit. Decorative only. */
function BenefitArtwork({ index }: { index: number }) {
  if (index === 0)
    return (
      <div className="aura-art aura-art-system" aria-hidden="true">
        <div className="aura-art-window">
          <div className="aura-art-window-top">
            <i />
            <i />
            <i />
            <b>Live</b>
          </div>
          <div className="aura-art-rows">
            <span style={{ width: "72%" }} />
            <span style={{ width: "54%" }} />
            <span style={{ width: "86%" }} />
          </div>
          <div className="aura-art-kpis">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    );
  if (index === 1)
    return (
      <div className="aura-art aura-art-flow" aria-hidden="true">
        <svg viewBox="0 0 320 170" fill="none">
          <defs>
            <linearGradient id="aura-flow" x1="0" x2="1">
              <stop stopColor="#a78bfa" />
              <stop offset="1" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <path
            className="aura-art-flow-path"
            d="M36 120 C96 20 214 26 284 86"
            stroke="url(#aura-flow)"
            strokeWidth="2.5"
          />
          <circle cx="36" cy="120" r="9" />
          <circle cx="284" cy="86" r="9" />
        </svg>
        <span className="aura-art-node aura-art-node-web">Web</span>
        <span className="aura-art-node aura-art-node-ai">AI</span>
        <span className="aura-art-node aura-art-node-ops">Ops</span>
      </div>
    );
  return (
    <div className="aura-art aura-art-stages" aria-hidden="true">
      <ol>
        <li data-done>01</li>
        <li data-done>02</li>
        <li data-active>03</li>
      </ol>
      <div className="aura-art-progress">
        <span />
      </div>
    </div>
  );
}

export function WhyChoose() {
  const { language } = useLanguage();
  const copy = homepageContent[language].benefits;
  const after = copy.items[3];

  return (
    <AuraSection className="aura-why" labelledBy="why-title">
      <SectionHeader id="why-title" eyebrow={copy.eyebrow} title={copy.title} body={copy.body} />
      <div className="aura-why-grid" data-reveal-stagger>
        {copy.items.slice(0, 3).map((item, index) => (
          <div className="aura-card-slot" key={item.title}>
            <AuraCard className="aura-why-card">
              <BenefitArtwork index={index} />
              <div className="aura-card-body">
                <span className="aura-card-index">0{index + 1}</span>
                <h3 className="aura-card-title">{item.title}</h3>
                <p className="aura-card-text">{item.description}</p>
              </div>
            </AuraCard>
          </div>
        ))}
      </div>
      <p className="aura-why-after" data-reveal>
        <LifeBuoy aria-hidden="true" />
        <span>
          <strong>{after.title}.</strong> {after.description}
        </span>
      </p>
    </AuraSection>
  );
}
