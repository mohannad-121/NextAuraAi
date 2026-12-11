import { Rocket } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/translations";

type MobileCTAProps = {
  onStartProject: () => void;
};

export function MobileCTA({ onStartProject }: MobileCTAProps) {
  const { tr } = useLanguage();
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactVisible(entry.isIntersecting),
      { threshold: 0.08 },
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  if (contactVisible) return null;

  return (
    <div className="aura-mobile-cta">
      <div className="aura-mobile-cta-copy">
        <strong>{tr.mobileCta.ready}</strong>
        <span>{tr.mobileCta.idea}</span>
      </div>
      <button
        type="button"
        onClick={onStartProject}
        className="aura-btn aura-btn-primary aura-btn-sm"
      >
        <Rocket aria-hidden="true" />
        <span>{tr.mobileCta.start}</span>
      </button>
    </div>
  );
}
