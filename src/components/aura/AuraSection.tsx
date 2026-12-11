import { useRef, type ReactNode } from "react";
import { AuraStarfield } from "@/components/aura/AuraStarfield";
import { useSectionMotion } from "@/hooks/useAura";
import { useLanguage } from "@/i18n/translations";

type AuraSectionProps = {
  id?: string;
  className?: string;
  /** Star density for this section's sky; 0 turns the starfield off. */
  stars?: number;
  labelledBy?: string;
  children: ReactNode;
};

/** A dark aura surface with its own starfield, grain and the shared reveal system. */
export function AuraSection({
  id,
  className = "",
  stars = 0.6,
  labelledBy,
  children,
}: AuraSectionProps) {
  const { dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useSectionMotion(ref);
  return (
    <section
      ref={ref}
      id={id}
      className={`aura-section aura-surface ${className}`}
      dir={dir}
      aria-labelledby={labelledBy}
    >
      {stars > 0 ? <AuraStarfield density={stars} /> : null}
      <div className="aura-section-inner">{children}</div>
    </section>
  );
}

type SectionHeaderProps = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "center" | "start";
  children?: ReactNode;
};

export function SectionHeader({
  id,
  eyebrow,
  title,
  body,
  align = "center",
  children,
}: SectionHeaderProps) {
  return (
    <header className="aura-section-head" data-align={align}>
      {eyebrow ? (
        <p className="aura-eyebrow" data-reveal>
          <span className="aura-eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="aura-section-title" data-reveal>
        {title}
      </h2>
      {body ? (
        <p className="aura-section-body" data-reveal>
          {body}
        </p>
      ) : null}
      {children}
    </header>
  );
}
