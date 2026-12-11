import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LanguageSwitcher, useLanguage } from "@/i18n/translations";
import { homepageContent } from "@/i18n/homepageContent";
import { BrandSymbol } from "@/components/landing/BrandSymbol";
import { useMagnetic } from "@/hooks/useAura";
import "@/styles/aura.css";
import "@/styles/aura-sections.css";

type NavProps = { onStartProject: () => void; internalPage?: boolean };

const SECTION_IDS = ["services", "projects", "team", "reviews", "faq", "contact"] as const;

export function Nav({ onStartProject, internalPage = false }: NavProps) {
  const { language, dir } = useLanguage();
  const copy = homepageContent[language].nav;
  const [open, setOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);
  useMagnetic(ctaRef, 5);

  const labels: Record<(typeof SECTION_IDS)[number], string> = {
    services: copy.services,
    projects: copy.projects,
    team: copy.team,
    reviews: language === "ar" ? "الآراء" : language === "es" ? "Reseñas" : "Reviews",
    faq: language === "ar" ? "الأسئلة" : language === "es" ? "Preguntas" : "FAQ",
    contact: copy.contact,
  };
  const hrefFor = (id: string) => (internalPage ? `/#${id}` : `#${id}`);

  // Condense the bar once the page scrolls.
  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active-section indicator: whichever section crosses the upper third.
  useEffect(() => {
    if (internalPage) return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    const onTop = () => window.scrollY < window.innerHeight * 0.5 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [internalPage]);

  // Slide the indicator under the active link.
  useEffect(() => {
    const list = linksRef.current;
    const link = active ? list?.querySelector<HTMLElement>(`[data-id="${active}"]`) : null;
    if (!list || !link) return setIndicator(null);
    const listBox = list.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    setIndicator({ x: box.left - listBox.left, w: box.width });
  }, [active, language]);

  // Escape closes the menu; the page doesn't scroll behind it.
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", close);
    document.documentElement.classList.add("aura-menu-open");
    return () => {
      document.removeEventListener("keydown", close);
      document.documentElement.classList.remove("aura-menu-open");
    };
  }, [open]);

  return (
    <header
      className="aura-nav"
      data-condensed={condensed || undefined}
      data-open={open || undefined}
      dir={dir}
    >
      <div className="aura-nav-bar">
        <a href={hrefFor("home")} aria-label="NextAura AI home" className="aura-nav-brand">
          <BrandSymbol className="h-8 w-8" imageClassName="h-full w-full" />
          <span>NextAura</span>
        </a>

        <nav aria-label="Primary" className="aura-nav-links">
          <div className="aura-nav-track">
            <ul ref={linksRef}>
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={hrefFor(id)}
                    data-id={id}
                    aria-current={active === id ? "true" : undefined}
                  >
                    {labels[id]}
                  </a>
                </li>
              ))}
            </ul>
            <span
              className="aura-nav-indicator"
              aria-hidden="true"
              data-visible={indicator ? true : undefined}
              style={
                indicator
                  ? ({ "--x": `${indicator.x}px`, "--w": `${indicator.w}px` } as CSSProperties)
                  : undefined
              }
            />
          </div>
        </nav>

        <div className="aura-nav-actions">
          <div className="aura-nav-language">
            <LanguageSwitcher />
          </div>
          <button
            ref={ctaRef}
            type="button"
            className="aura-btn aura-btn-primary aura-btn-sm aura-nav-cta"
            onClick={onStartProject}
          >
            <span>{copy.start}</span>
            <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
          </button>
          <button
            type="button"
            className="aura-nav-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="aura-nav-panel"
            aria-label={open ? copy.close : copy.menu}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="aura-nav-panel" className="aura-nav-panel" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {SECTION_IDS.map((id, index) => (
              <li key={id} style={{ "--i": index } as CSSProperties}>
                <a href={hrefFor(id)} onClick={() => setOpen(false)}>
                  <span>{labels[id]}</span>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="aura-nav-panel-foot">
          <LanguageSwitcher />
          <button
            type="button"
            className="aura-btn aura-btn-primary"
            onClick={() => {
              setOpen(false);
              onStartProject();
            }}
          >
            <span>{copy.start}</span>
            <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
          </button>
        </div>
      </div>
    </header>
  );
}
