import { useRef, type CSSProperties, type ReactNode } from "react";
import { useAuraPointer } from "@/hooks/useAura";

type AuraCardProps = {
  as?: "article" | "div" | "li";
  className?: string;
  /** Max tilt in degrees on desktop pointers (0 disables). */
  tilt?: number;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * The one card used across the site: glass fill, gradient hairline that
 * brightens on hover, cursor-following aura, lift + glow, optional tilt.
 * Put it inside a reveal group: the wrapper takes the reveal transform and
 * the card keeps its own tilt transform.
 */
export function AuraCard({
  as = "article",
  className = "",
  tilt = 4,
  style,
  children,
}: AuraCardProps) {
  const ref = useRef<HTMLElement>(null);
  useAuraPointer(ref, { tilt });
  const Tag = as;
  return (
    <Tag ref={ref as never} className={`aura-card aura-glass ${className}`} style={style}>
      <div className="aura-spotlight" aria-hidden="true" />
      {children}
    </Tag>
  );
}
