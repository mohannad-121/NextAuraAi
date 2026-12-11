import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Bot, MessageCircle, Search, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/i18n/translations";
import {
  chatbotCopy,
  decorateChatbotReply,
  getChatbotResponse,
  type ChatbotAction,
} from "@/lib/getChatbotResponse";
import type { SupportedLanguage } from "@/data/siteKnowledge";
import { socialBrandClassName } from "@/components/landing/socialBrandStyles";

type Message = {
  id: number;
  role: "assistant" | "user";
  content: string;
  language: SupportedLanguage;
  actions?: ChatbotAction[];
};

export function WebsiteAssistantChatbot() {
  const { language, dir } = useLanguage();
  const currentLanguage = language as SupportedLanguage;
  const [assistantLanguage, setAssistantLanguage] = useState<SupportedLanguage>(currentLanguage);
  const copy = chatbotCopy[assistantLanguage] || chatbotCopy.en;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: 1,
      role: "assistant",
      content: decorateChatbotReply(chatbotCopy[currentLanguage].welcome),
      language: currentLanguage,
    },
  ]);
  const viewportRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    setAssistantLanguage(currentLanguage);
    setMessages([
      {
        id: 1,
        role: "assistant",
        content: decorateChatbotReply(chatbotCopy[currentLanguage].welcome),
        language: currentLanguage,
      },
    ]);
    nextId.current = 2;
  }, [currentLanguage]);

  useEffect(() => {
    viewportRef.current?.scrollTo({ top: viewportRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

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

  const assistantSide = dir === "rtl" ? "left-4 sm:left-6" : "right-4 sm:right-6";
  const quickSuggestions = useMemo(() => copy.suggestions.slice(0, 4), [copy.suggestions]);

  const sendMessage = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed || loading) return;

    const userMessage: Message = {
      id: nextId.current++,
      role: "user",
      content: trimmed,
      language: assistantLanguage,
    };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setLoading(true);

    window.setTimeout(() => {
      const response = getChatbotResponse(trimmed, currentLanguage);
      setAssistantLanguage(response.language);
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          content: response.content,
          language: response.language,
          actions: response.actions,
        },
      ]);
      setLoading(false);
    }, 420);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div
      className={`fixed z-[80] flex flex-col items-end transition-[bottom] duration-200 md:bottom-6 ${contactVisible ? "bottom-4" : "bottom-24"} ${assistantSide}`}
    >
      <AnimatePresence>
        {open ? (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="mb-3 flex h-[min(72vh,620px)] w-[calc(100vw-2rem)] max-w-[420px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b1529]/98 shadow-[0_24px_70px_rgb(0_0_0_/_0.48)] backdrop-blur-md sm:w-[420px]"
            dir={assistantLanguage === "ar" ? "rtl" : "ltr"}
          >
            <header className="flex items-center justify-between border-b border-primary/20 bg-card/60 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl shadow-[0_0_30px_oklch(0.68_0.22_28_/_0.28)]"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Bot className="h-5 w-5 text-background" />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-base font-bold text-foreground">
                    NextAura Assistant
                  </h2>
                  <p className="truncate text-xs text-muted-foreground">{copy.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={copy.placeholders.close}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border/70 bg-card/70 text-muted-foreground transition-colors hover:border-cyan/60 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div
              ref={viewportRef}
              aria-live="polite"
              data-lenis-prevent=""
              className="flex-1 space-y-3 overflow-y-auto px-3 py-4 sm:px-4"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    dir={
                      message.role === "user" ? "auto" : message.language === "ar" ? "rtl" : "ltr"
                    }
                    className={`max-w-[84%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "bg-primary/80 text-primary-foreground shadow-[0_0_24px_oklch(0.58_0.24_315_/_0.18)]"
                        : "border border-border/60 bg-card/72 text-foreground"
                    }`}
                  >
                    {message.content}
                    {message.actions?.length ? (
                      <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                        {message.actions.map((action) => (
                          <a
                            key={`${message.id}-${action.href}`}
                            href={action.href}
                            target={action.external ? "_blank" : undefined}
                            rel={action.external ? "noopener noreferrer" : undefined}
                            onClick={() => setOpen(false)}
                            className={socialBrandClassName(action.href, action.label, "compact")}
                          >
                            <span>{action.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100" />
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}

              {loading ? (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-card/72 px-3.5 py-2.5 text-sm text-muted-foreground">
                    <span>{copy.placeholders.typing}</span>
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:120ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent [animation-delay:240ms]" />
                    </span>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="border-t border-primary/20 bg-background/70 p-3">
              <div className="mb-3 flex flex-wrap gap-2">
                {quickSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="shrink-0 rounded-full border border-primary/25 bg-card/70 px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-cyan/60 hover:text-foreground"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <div className="chatbot-input-shell">
                  <span className="chatbot-input-grid" aria-hidden="true" />
                  <span className="chatbot-input-layer chatbot-input-glow" aria-hidden="true" />
                  <span
                    className="chatbot-input-layer chatbot-input-dark-border"
                    aria-hidden="true"
                  />
                  <span
                    className="chatbot-input-layer chatbot-input-dark-border chatbot-input-dark-border-offset"
                    aria-hidden="true"
                  />
                  <span
                    className="chatbot-input-layer chatbot-input-white-border"
                    aria-hidden="true"
                  />
                  <span className="chatbot-input-layer chatbot-input-border" aria-hidden="true" />
                  <Search className="chatbot-input-search-icon" aria-hidden="true" />
                  <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={copy.placeholders.input}
                    dir={assistantLanguage === "ar" ? "rtl" : "ltr"}
                    className="chatbot-input"
                  />
                </div>
                <button
                  type="submit"
                  aria-label={copy.placeholders.send}
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-background shadow-[0_0_30px_oklch(0.68_0.22_28_/_0.22)] transition-transform hover:-translate-y-0.5"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={copy.placeholders.open}
        className="group relative flex min-h-14 min-w-14 cursor-pointer items-center justify-center rounded-2xl border border-primary/35 text-background shadow-[0_12px_34px_rgb(0_0_0_/_0.34)] transition-[border-color,filter] duration-200 hover:border-cyan/60 hover:brightness-110 md:min-h-16 md:min-w-16"
        style={{ background: "var(--gradient-primary)" }}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
