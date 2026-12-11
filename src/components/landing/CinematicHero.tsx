import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { VisitorCounter } from "@/components/landing/VisitorCounter";
import { AuraStarfield } from "@/components/aura/AuraStarfield";
import { useAuraPointer, useMagnetic } from "@/hooks/useAura";
import { homepageContent } from "@/i18n/homepageContent";
import { useLanguage } from "@/i18n/translations";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

type CinematicHeroProps = { onStartProject: () => void };

const VIDEO_SOURCES = [
  { src: "/videos/hero-aura.webm", type: "video/webm" },
  { src: "/videos/hero-aura.mp4", type: "video/mp4" },
];

const VIOLET: [number, number, number] = [196, 181, 253]; // --aura-violet-300
const BLUE: [number, number, number] = [125, 211, 252]; // --aura-blue-300
const mix = (t: number) =>
  `rgb(${VIOLET.map((from, i) => Math.round(from + (BLUE[i] - from) * t)).join(" ")})`;

/**
 * Splits a line into words wrapped for the staggered rise; --i drives the CSS
 * delay. With `gradient`, each word gets its own slice of the violet→blue
 * gradient so the line still reads as one continuous sweep.
 */
function Words({
  text,
  offset = 0,
  gradient = false,
}: {
  text: string;
  offset?: number;
  gradient?: boolean;
}) {
  const words = text.trim().split(/\s+/);
  return words.map((word, index) => {
    const style = { "--i": offset + index } as Record<string, string | number>;
    if (gradient) {
      style["--c1"] = mix(index / words.length);
      style["--c2"] = mix((index + 1) / words.length);
    }
    return (
      <span key={`${word}-${index}`}>
        <span className="aura-word" style={style as CSSProperties}>
          <span className="aura-word-inner">{word}</span>
        </span>{" "}
      </span>
    );
  });
}

export function CinematicHero({ onStartProject }: CinematicHeroProps) {
  const { language, dir } = useLanguage();
  const copy = homepageContent[language].hero;
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const secondaryRef = useRef<HTMLAnchorElement>(null);
  // The video has no sources until the visitor shows intent (hover, tap or the button).
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);

  useAuraPointer(sectionRef);
  useMagnetic(primaryRef);
  useMagnetic(secondaryRef, 6);

  const play = useCallback(() => {
    setLoaded(true);
    const video = videoRef.current;
    if (video && video.readyState > 0) void video.play().catch(() => {});
  }, []);
  const pause = useCallback(() => videoRef.current?.pause(), []);

  // When the sources first mount, start playback as soon as the browser can.
  useEffect(() => {
    const video = videoRef.current;
    if (!loaded || !video) return;
    video.load();
    void video.play().catch(() => {});
  }, [loaded]);

  // Pause whenever the hero scrolls out of view.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (!entry.isIntersecting) videoRef.current?.pause();
      },
      { threshold: 0.15 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Desktop: plays while the pointer is over the hero. Reduced motion: never on hover.
  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !hasFinePointer() || prefersReducedMotion()) return;
    play();
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pause();
  };
  // Touch: tapping the hero background toggles playback.
  const onPointerUp = (event: PointerEvent) => {
    if (event.pointerType === "mouse") return;
    if ((event.target as HTMLElement).closest("a, button")) return;
    if (playing) pause();
    else play();
  };
  const toggle = () => (playing ? pause() : play());

  const videoLabel =
    language === "ar"
      ? playing
        ? "إيقاف الفيديو"
        : "تشغيل الفيديو"
      : language === "es"
        ? playing
          ? "Pausar vídeo"
          : "Reproducir vídeo"
        : playing
          ? "Pause background video"
          : "Play background video";
  const leadWords = copy.lead.trim().split(/\s+/).length;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="aura-hero aura-surface"
      dir={dir}
      data-playing={playing || undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerUp={onPointerUp}
    >
      <div className="aura-hero-media" aria-hidden="true">
        <img
          className="aura-hero-poster"
          src="/images/hero-poster.webp"
          alt=""
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="async"
        />
        <video
          ref={videoRef}
          className="aura-hero-video"
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {loaded ? VIDEO_SOURCES.map((source) => <source key={source.src} {...source} />) : null}
        </video>
        <div className="aura-hero-tint" />
      </div>
      <AuraStarfield className="aura-hero-stars" />
      <div className="aura-spotlight" aria-hidden="true" />
      <div className="aura-hero-glow" aria-hidden="true" />

      <div id="home" className="pointer-events-none absolute top-0 h-px w-px" />
      <div className="aura-hero-content">
        <p className="aura-hero-eyebrow aura-fade" style={{ "--i": 0 } as CSSProperties}>
          <span className="aura-hero-eyebrow-dot" aria-hidden="true" />
          {copy.eyebrow}
        </p>
        <h1 className="aura-hero-title">
          <Words text={copy.lead} offset={1} />
          <span className="aura-hero-accent">
            <Words text={copy.accent} offset={1 + leadWords} gradient />
          </span>
        </h1>
        <p className="aura-hero-body aura-rise" style={{ "--i": 7 } as CSSProperties}>
          {copy.body}
        </p>
        <div className="aura-hero-actions aura-fade" style={{ "--i": 8 } as CSSProperties}>
          <button
            ref={primaryRef}
            type="button"
            onClick={onStartProject}
            className="aura-btn aura-btn-primary"
          >
            <span>{copy.primary}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
          <a ref={secondaryRef} href="#projects" className="aura-btn aura-btn-glass">
            <span>{copy.secondary}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </a>
        </div>
        <div className="aura-hero-meta aura-fade" style={{ "--i": 9 } as CSSProperties}>
          <span>{copy.trust}</span>
          <VisitorCounter
            accessibleLabel={copy.visitors}
            retryLabel={copy.visitorsRetry}
            unavailableLabel={copy.visitorsUnavailable}
          />
        </div>
      </div>

      <button
        type="button"
        className="aura-hero-video-toggle"
        onClick={toggle}
        aria-label={videoLabel}
        aria-pressed={playing}
        title={videoLabel}
        hidden={!visible}
      >
        {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </button>

      <a href="#foundation" className="aura-scroll-cue">
        <span>{copy.scroll}</span>
        <span className="aura-scroll-cue-track" aria-hidden="true">
          <span className="aura-scroll-cue-dot" />
        </span>
      </a>
    </section>
  );
}
