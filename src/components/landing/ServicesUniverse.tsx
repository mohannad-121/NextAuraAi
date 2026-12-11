import { ArrowUpRight, Bot, Globe2, LayoutTemplate, ShoppingBag, Workflow } from "lucide-react";
import { AuraCard } from "@/components/aura/AuraCard";
import { AuraSection, SectionHeader } from "@/components/aura/AuraSection";
import { useMagnetic } from "@/hooks/useAura";
import { homepageContent } from "@/i18n/homepageContent";
import { cinematicJourneyContent } from "@/i18n/cinematicJourneyContent";
import { useLanguage, type Language } from "@/i18n/translations";
import { useRef } from "react";

/** "What's included" for the two services that have no examples in the shared copy. */
const extraIncluded: Record<
  Language,
  { commerce: string[]; multilingual: string[]; label: string }
> = {
  en: {
    label: "Included",
    commerce: ["Product catalogue", "Cart and checkout", "Order management"],
    multilingual: [
      "Arabic, English and more",
      "Right-to-left layouts",
      "Localised content and SEO",
    ],
  },
  ar: {
    label: "يشمل",
    commerce: ["كتالوج المنتجات", "السلة وإتمام الطلب", "إدارة الطلبات"],
    multilingual: ["العربية والإنجليزية وغيرها", "تصاميم من اليمين لليسار", "محتوى وSEO محلي"],
  },
  es: {
    label: "Incluye",
    commerce: ["Catálogo de productos", "Carrito y pago", "Gestión de pedidos"],
    multilingual: [
      "Árabe, inglés y más",
      "Diseños de derecha a izquierda",
      "Contenido y SEO localizados",
    ],
  },
};

function ServiceArtwork({ kind }: { kind: number }) {
  if (kind === 0)
    return (
      <div className="aura-art aura-art-browser" aria-hidden="true">
        <div className="aura-art-window">
          <div className="aura-art-window-top">
            <i />
            <i />
            <i />
            <span className="aura-art-url" />
          </div>
          <div className="aura-art-hero">
            <b />
            <span />
            <span />
            <em />
          </div>
          <div className="aura-art-tiles">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    );
  if (kind === 1)
    return (
      <div className="aura-art aura-art-chat" aria-hidden="true">
        <span className="aura-art-bubble" data-side="in" />
        <span className="aura-art-bubble" data-side="out" />
        <span className="aura-art-bubble aura-art-typing" data-side="in">
          <i />
          <i />
          <i />
        </span>
      </div>
    );
  if (kind === 2)
    return (
      <div className="aura-art aura-art-chart" aria-hidden="true">
        <svg viewBox="0 0 300 110" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id="aura-chart" x1="0" x2="1">
              <stop stopColor="#a78bfa" />
              <stop offset="1" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id="aura-chart-fill" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#7c3aed" stopOpacity=".35" />
              <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 92 C45 84 52 37 91 61 S153 85 183 49 S251 62 300 14 V110 H0Z"
            fill="url(#aura-chart-fill)"
          />
          <path
            d="M0 92 C45 84 52 37 91 61 S153 85 183 49 S251 62 300 14"
            stroke="url(#aura-chart)"
            strokeWidth="3"
          />
        </svg>
        <div className="aura-art-bars">
          <i style={{ height: "38%" }} />
          <i style={{ height: "62%" }} />
          <i style={{ height: "48%" }} />
          <i style={{ height: "80%" }} />
          <i style={{ height: "66%" }} />
        </div>
      </div>
    );
  if (kind === 3)
    return (
      <div className="aura-art aura-art-commerce" aria-hidden="true">
        <div className="aura-art-product">
          <div className="aura-art-product-shot" />
          <i />
          <i />
        </div>
        <span className="aura-art-cart">
          <ShoppingBag />
        </span>
      </div>
    );
  return (
    <div className="aura-art aura-art-languages" aria-hidden="true">
      <span lang="en">English</span>
      <span lang="ar" dir="rtl">
        العربية
      </span>
      <span lang="es">Español</span>
    </div>
  );
}

const ICONS = [LayoutTemplate, Bot, Workflow, ShoppingBag, Globe2];

export function ServicesUniverse({ onStartProject }: { onStartProject: () => void }) {
  const { language } = useLanguage();
  const copy = homepageContent[language].services;
  const foundation = cinematicJourneyContent[language].foundation.groups.flat();
  const extra = extraIncluded[language];
  const ctaRef = useRef<HTMLButtonElement>(null);
  useMagnetic(ctaRef);

  const items = [
    { ...copy.items[0], kind: 0 },
    { ...copy.items[1], kind: 1 },
    { ...copy.items[2], kind: 2 },
    { ...foundation[2], examples: extra.commerce, kind: 3 },
    { ...foundation[5], examples: extra.multilingual, kind: 4 },
  ];

  return (
    <AuraSection className="aura-services" labelledBy="services-title">
      <SectionHeader
        id="services-title"
        eyebrow={copy.eyebrow}
        title={copy.title}
        body={copy.body}
      />
      <ul className="aura-services-grid" data-reveal-stagger>
        {items.map((item, index) => {
          const Icon = ICONS[index];
          return (
            <li key={item.title} className={`aura-card-slot aura-service-slot-${index + 1}`}>
              <AuraCard as="div" className="aura-service-card" tilt={index === 0 ? 3 : 4}>
                <ServiceArtwork kind={item.kind} />
                <div className="aura-card-body">
                  <span className="aura-card-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="aura-card-title">{item.title}</h3>
                  <p className="aura-card-text">{item.description}</p>
                  <div className="aura-service-included">
                    <div className="aura-service-included-inner">
                      <p className="aura-service-included-label">{extra.label}</p>
                      <ul>
                        {item.examples.map((example) => (
                          <li key={example}>{example}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </AuraCard>
            </li>
          );
        })}
      </ul>
      <div className="aura-section-cta" data-reveal>
        <button
          ref={ctaRef}
          type="button"
          onClick={onStartProject}
          className="aura-btn aura-btn-primary"
        >
          <span>{copy.cta}</span>
          <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
        </button>
      </div>
    </AuraSection>
  );
}
