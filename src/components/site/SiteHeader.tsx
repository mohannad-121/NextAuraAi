import { useEffect, useState } from "react";
import { LanguageSwitcher, useLanguage } from "@/i18n/translations";
import { siteCopy } from "@/i18n/siteCopy";

type SiteHeaderProps = {
  onStartProject: () => void;
  /** On founder pages the section links point back to the homepage. */
  internalPage?: boolean;
};

export function SiteHeader({ onStartProject, internalPage = false }: SiteHeaderProps) {
  const { language, dir } = useLanguage();
  const copy = siteCopy[language].nav;
  const [open, setOpen] = useState(false);
  const href = (id: string) => (internalPage ? `/#${id}` : `#${id}`);
  const links: Array<[string, string]> = [
    ["work", copy.work],
    ["services", copy.services],
    ["studio", copy.studio],
    ["founders", copy.founders],
    ["faq", copy.faq],
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header" dir={dir}>
      <a className="skip-link" href="#main">
        {copy.skip}
      </a>
      <div className="site-header-bar">
        <a href={internalPage ? "/" : "#top"} className="site-wordmark" aria-label={copy.home}>
          <img src="/brand/mark-ink.png" alt="" width="37" height="24" />
          <span>NextAura</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {links.map(([id, label]) => (
            <a key={id} href={href(id)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="site-header-actions">
          <LanguageSwitcher />
          <button type="button" className="btn btn-ink site-header-cta" onClick={onStartProject}>
            {copy.start}
          </button>
          <button
            type="button"
            className="site-menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? copy.close : copy.menu}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="site-menu" className="site-menu" aria-label="Primary">
          <ol>
            {[...links, ["contact", copy.contact] as [string, string]].map(([id, label]) => (
              <li key={id}>
                <a href={href(id)} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ol>
          <button
            type="button"
            className="btn btn-ink"
            onClick={() => {
              setOpen(false);
              onStartProject();
            }}
          >
            {copy.start}
          </button>
        </nav>
      ) : null}
    </header>
  );
}
