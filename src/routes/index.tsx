import { lazy, Suspense, useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Hero } from "@/components/home/Hero";
import { Work } from "@/components/home/Work";
import { Services } from "@/components/home/Services";
import { Studio } from "@/components/home/Studio";
import { Founders } from "@/components/home/Founders";
import { Faq } from "@/components/home/Faq";
import { siteCopy } from "@/i18n/siteCopy";

const WebsiteAssistantChatbot = lazy(() =>
  import("@/components/landing/WebsiteAssistantChatbot").then((module) => ({
    default: module.WebsiteAssistantChatbot,
  })),
);

// Reviews need Supabase and sit at the bottom of the page: load them after first paint.
const CustomerReviewsSection = lazy(() =>
  import("@/components/landing/CustomerReviewsSection").then((module) => ({
    default: module.CustomerReviewsSection,
  })),
);

const meta = siteCopy.en.meta;
const OG_IMAGE = "/work/lets-bake-1440.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: meta.title },
      { name: "description", content: meta.description },
      { property: "og:title", content: meta.title },
      { property: "og:description", content: meta.description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: meta.title },
      { name: "twitter:description", content: meta.description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const navigate = useNavigate();
  const startProject = () => navigate({ to: "/start-project" });
  const [idleReady, setIdleReady] = useState(false);

  // The assistant is not needed for first paint: load it when the browser is idle.
  useEffect(() => {
    const ready = () => setIdleReady(true);
    const idle =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(ready, { timeout: 5000 })
        : globalThis.setTimeout(ready, 3500);
    return () => {
      if (typeof window.cancelIdleCallback === "function")
        window.cancelIdleCallback(idle as number);
      else globalThis.clearTimeout(idle);
    };
  }, []);

  return (
    <div className="site">
      <SiteHeader onStartProject={startProject} />
      <main id="main">
        <Hero onStartProject={startProject} />
        <Work />
        <Services />
        <Studio />
        <Founders />
        <Faq />
        {idleReady ? (
          <Suspense fallback={null}>
            <CustomerReviewsSection />
          </Suspense>
        ) : null}
      </main>
      <SiteFooter onStartProject={startProject} />
      {idleReady ? (
        <Suspense fallback={null}>
          <WebsiteAssistantChatbot />
        </Suspense>
      ) : null}
    </div>
  );
}
