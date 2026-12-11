import { useRef } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { AuraCard } from "@/components/aura/AuraCard";
import { AuraSection } from "@/components/aura/AuraSection";
import { BrandSymbol } from "@/components/landing/BrandSymbol";
import { useMagnetic } from "@/hooks/useAura";
import { homepageContent } from "@/i18n/homepageContent";
import { useLanguage } from "@/i18n/translations";

type ContactProps = { onStartProject: () => void };

const EMAIL = "info@next-aura-ai.com";
const WHATSAPP = "https://wa.me/962799195498";

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com/company/nextaura-ai", icon: FaLinkedinIn },
  { label: "Instagram", href: "https://www.instagram.com/nextauraai/", icon: FaInstagram },
  { label: "Facebook", href: "https://www.facebook.com/Nextauraai", icon: FaFacebookF },
  { label: "YouTube", href: "https://www.youtube.com/@NextAuraAI-Solutions", icon: FaYoutube },
  { label: "TikTok", href: "https://www.tiktok.com/@nextaura_ai", icon: FaTiktok },
  { label: "WhatsApp", href: WHATSAPP, icon: FaWhatsapp },
];

export function Contact({ onStartProject }: ContactProps) {
  const { language } = useLanguage();
  const page = homepageContent[language];
  const copy = page.cta;
  const nav = page.nav;
  const footer = page.footer;
  const primaryRef = useRef<HTMLButtonElement>(null);
  useMagnetic(primaryRef);

  const navigation: Array<[string, string]> = [
    [nav.home, "#home"],
    [nav.services, "#services"],
    [nav.projects, "#projects"],
    [nav.team, "#team"],
    [nav.contact, "#contact"],
  ];
  const services = page.services.items.map((item) => item.title);

  return (
    <AuraSection className="aura-contact" labelledBy="contact-title" stars={0.9}>
      <div className="aura-card-slot" data-reveal>
        <AuraCard className="aura-contact-card" tilt={0}>
          <div className="aura-contact-glow" aria-hidden="true" />
          <div className="aura-contact-copy">
            <p className="aura-eyebrow">
              <span className="aura-eyebrow-line" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <h2 id="contact-title" className="aura-section-title">
              {copy.title}
            </h2>
            <p className="aura-section-body">{copy.body}</p>
            <div className="aura-contact-actions">
              <button
                ref={primaryRef}
                type="button"
                onClick={onStartProject}
                className="aura-btn aura-btn-primary"
              >
                <span>{copy.start}</span>
                <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
              </button>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="aura-btn aura-btn-glass"
              >
                <FaWhatsapp aria-hidden="true" />
                <span>{copy.whatsapp}</span>
              </a>
            </div>
          </div>
          <ul className="aura-contact-links">
            <li>
              <a href={`mailto:${EMAIL}`} className="aura-contact-row">
                <Mail aria-hidden="true" />
                <span>
                  <small>Email</small>
                  {EMAIL}
                </span>
                <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="aura-contact-row"
              >
                <MessageCircle aria-hidden="true" />
                <span>
                  <small>WhatsApp</small>
                  <bdi>+962 7 9919 5498</bdi>
                </span>
                <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
              </a>
            </li>
            <li className="aura-contact-row" data-static>
              <MapPin aria-hidden="true" />
              <span>{footer.location}</span>
            </li>
          </ul>
        </AuraCard>
      </div>

      <footer className="aura-footer">
        <div className="aura-footer-grid">
          <div className="aura-footer-brand">
            <a href="#home" className="aura-footer-logo" aria-label="NextAura AI home">
              <BrandSymbol className="h-10 w-10" imageClassName="h-full w-full" />
              <span>NextAura AI</span>
            </a>
            <p>{footer.description}</p>
            <ul className="aura-socials" aria-label="NextAura AI social media">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`NextAura AI on ${social.label}`}
                    title={social.label}
                  >
                    <social.icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav className="aura-footer-col" aria-labelledby="footer-nav-title">
            <h3 id="footer-nav-title">{footer.navigation}</h3>
            <ul>
              {navigation.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="aura-footer-col">
            <h3>{footer.services}</h3>
            <ul>
              {services.map((service) => (
                <li key={service}>
                  <a href="#services">{service}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="aura-footer-col">
            <h3>{footer.contact}</h3>
            <ul>
              <li>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <bdi>+962 7 9919 5498</bdi>
                </a>
              </li>
              <li>{footer.location}</li>
            </ul>
          </div>
        </div>
        <div className="aura-footer-bottom">
          <span>© {new Date().getFullYear()} NextAura AI</span>
          <span>{footer.built}</span>
        </div>
        <div className="aura-footer-wordmark" aria-hidden="true">
          NextAura AI
        </div>
      </footer>
    </AuraSection>
  );
}
