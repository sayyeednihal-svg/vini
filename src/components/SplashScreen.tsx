import { useEffect, useState } from "react";
import { ASSETS } from "../data/projectData";

const SPLASH_DURATION_MS = 5000;
const FADE_DURATION_MS = 650;

export function SplashScreen() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
      document.body.style.overflow = previousOverflow;
    }, SPLASH_DURATION_MS);

    const removeTimer = window.setTimeout(() => {
      setPhase("done");
    }, SPLASH_DURATION_MS + FADE_DURATION_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === "done") return null;

  const handleDismiss = () => {
    document.body.style.overflow = "";
    setPhase("fading");
    window.setTimeout(() => setPhase("done"), FADE_DURATION_MS);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Vinayak Sadanika"
      className={`fixed inset-0 z-[100] flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 py-10 bg-white text-ink transition-opacity duration-700 ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        backgroundImage:
          "radial-gradient(ellipse 65% 45% at 50% 45%, rgba(234, 88, 12, 0.06), transparent 65%)",
      }}
    >
      {/* Sharp architectural inset frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-8 border border-hairline"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 sm:top-8 sm:left-8 h-6 w-6 border-t-2 border-l-2 border-orange-primary"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 sm:bottom-8 sm:right-8 h-6 w-6 border-b-2 border-r-2 border-orange-primary"
      />

      <div className="animate-splash-in relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <div className="mb-6 flex items-center justify-center">
          <img
            src={ASSETS.brandEmblem}
            alt="Shree Vinayak Constructions logo"
            referrerPolicy="no-referrer"
            className="h-32 w-32 sm:h-40 sm:w-40 md:h-44 md:w-44 object-contain"
          />
        </div>

        <p className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.28em] uppercase text-ink">
          Shree Vinayak Constructions
        </p>

        <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-ink [text-wrap:balance]">
          Vinayak <span className="italic text-orange-primary">Sadanika</span>
        </h1>

        <p className="mt-3 font-sans text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-ink-secondary">
          2 &amp; 3 BHK Boutique Residences · Sahakar Nagar
        </p>

        {/* 5-second sharp architectural orange bar */}
        <div
          aria-hidden="true"
          className="mt-9 h-[2px] w-48 sm:w-64 overflow-hidden bg-hairline"
        >
          <div className="animate-splash-progress h-full w-full bg-gradient-to-r from-orange-deep via-orange-primary to-orange-bright" />
        </div>
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        className="relative z-10 mt-10 font-mono text-[11px] tracking-[0.18em] uppercase text-ink-muted hover:text-orange-primary transition-colors cursor-pointer py-2 px-4"
      >
        Skip Intro
      </button>
    </div>
  );
}
