"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import ChatAssistant from "@/components/ChatAssistant";

/**
 * Widget de chat flottant + notification d'invitation au défilement.
 * Affiché sur toutes les pages sauf la page assistant dédiée (`/assistant`).
 * Après un début de défilement (une fois par session), une bulle invite
 * l'utilisateur à "trouver sa voiture idéale" avec le conseiller IA.
 */
const SESSION_KEY = "thiqti:chat-notice:seen";
const SCROLL_THRESHOLD = 460;
const AUTO_HIDE_MS = 10000;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isAssistantRoute = pathname === "/assistant" || pathname.startsWith("/assistant");

  useEffect(() => {
    setOpen(false);
    setNotice(false);
  }, [pathname]);

  useEffect(() => {
    if (isAssistantRoute) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    const onScroll = () => {
      if (seen || window.scrollY < SCROLL_THRESHOLD) return;
      seen = true;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}
      setNotice(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isAssistantRoute]);

  useEffect(() => {
    if (!notice) return;
    hideTimer.current = setTimeout(() => setNotice(false), AUTO_HIDE_MS);
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [notice]);

  const openChat = () => {
    setNotice(false);
    setOpen(true);
  };

  if (isAssistantRoute) return null;

  return (
    <>
      {/* Invitation au défilement */}
      {notice && (
        <div className="chat-notice" role="button" tabIndex={0} onClick={openChat} onKeyDown={(e) => e.key === "Enter" && openChat()}>
          <span className="cn-avatar">
            <MessageCircle className="h-5 w-5" />
          </span>
          <span className="cn-text">
            <span className="cn-title">Trouvez votre voiture idéale</span>
            <span className="cn-sub">
              Décrivez votre besoin : notre conseiller IA s&apos;occupe du reste.
            </span>
            <span className="cn-go-row">
              <span className="cn-cta">
                Posez votre question <ArrowRight className="h-3 w-3" />
              </span>
              <button
                className="cn-full"
                onClick={(e) => {
                  e.stopPropagation();
                  setNotice(false);
                  router.push("/assistant");
                }}
              >
                Assistant complet
              </button>
            </span>
          </span>
          <button
            className="cn-close"
            aria-label="Fermer la notification"
            onClick={(e) => {
              e.stopPropagation();
              setNotice(false);
            }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Bouton flottant */}
      <button
        onClick={openChat}
        aria-label="Ouvrir le conseiller Thiqti"
        className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-gradient-to-br from-[#6d5dfc] to-[#22a9f0] py-3 pl-4 pr-5 text-white shadow-[0_8px_28px_rgba(109,93,252,0.55)] transition-all duration-200 ease-out hover:scale-105 hover:brightness-110 active:scale-95 active:shadow-[0_2px_12px_rgba(109,93,252,0.4)]"
      >
        <span className="relative">
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
          </span>
          <MessageCircle className="h-6 w-6" />
        </span>
        <span className="text-sm font-bold text-white sm:inline">Aide&nbsp;?</span>
      </button>

      {/* Panneau */}
      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative flex h-[100dvh] w-full max-w-md flex-col overflow-hidden bg-white/90 shadow-2xl backdrop-blur-xl sm:h-[80vh] sm:rounded-t-3xl sm:border sm:border-white/70 sm:bg-white/70 lg:rounded-3xl lg:pb-6 lg:pr-6" style={{ animation: "mobile-slide-up 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}>
            <div className="flex items-center justify-between border-b border-line px-3 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-4 sm:py-3 sm:pt-3">
              <span className="font-display text-base font-bold text-ink sm:text-lg">
                Assistant <span className="gradient-text">Thiqti</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-all duration-150 hover:text-ink active:scale-90"
                aria-label="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <ChatAssistant chatOnly heightClassName="h-full" />
            </div>
            <div className="px-4 pb-4 pt-2 sm:pb-2">
              <button
                onClick={() => router.push("/assistant")}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-[#6d5dfc] to-[#22a9f0] px-4 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(109,93,252,0.35)] transition-all duration-200 hover:brightness-110 active:scale-[0.97]"
              >
                Ouvrir le grand assistant <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}