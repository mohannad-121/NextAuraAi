export type SocialPlatform =
  | "linkedin"
  | "facebook"
  | "instagram"
  | "youtube"
  | "tiktok"
  | "whatsapp"
  | "email"
  | "github"
  | "default";

export type SocialLinkVariant = "icon" | "pill" | "row" | "cta" | "compact" | "text";

const platformMatchers: Array<[SocialPlatform, RegExp]> = [
  ["linkedin", /linkedin/i],
  ["facebook", /facebook|fb\.com/i],
  ["instagram", /instagram/i],
  ["youtube", /youtube|youtu\.be/i],
  ["tiktok", /tiktok/i],
  ["whatsapp", /whatsapp|wa\.me|api\.whatsapp/i],
  ["email", /^mailto:|\bemail\b/i],
  ["github", /github/i],
];

export function getSocialPlatform(value: string, label = ""): SocialPlatform {
  const candidate = `${value} ${label}`;
  return platformMatchers.find(([, matcher]) => matcher.test(candidate))?.[0] ?? "default";
}

/**
 * One restrained treatment for every platform: hairline border, warm text, accent on hover.
 * (Previously each platform had its own brand colour and glow halo.) Colours come from the
 * theme tokens, so links read correctly on both paper and ink surfaces.
 */
const SOCIAL_LINK_STYLE =
  "border-[color:var(--color-line)] bg-transparent text-[color:var(--color-foreground)] hover:border-[color:var(--color-clay)] hover:text-[color:var(--color-clay)]";

const variants: Record<SocialLinkVariant, string> = {
  icon: "grid h-11 w-11 place-items-center rounded-full",
  pill: "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold",
  row: "group flex min-h-16 items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-slate-100",
  cta: "inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold",
  compact:
    "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold",
  text: "inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium",
};

export function socialBrandClassName(
  href: string,
  label = "",
  variant: SocialLinkVariant = "icon",
): string {
  const platform = getSocialPlatform(href, label);
  return [
    variants[variant],
    `social-brand-link social-brand-${platform}`,
    "border transition-colors duration-150",
    SOCIAL_LINK_STYLE,
  ].join(" ");
}
