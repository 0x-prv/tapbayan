
"use client";

import Link from "next/link";

import { useLanguage } from "@/components/layout/language-provider";
import { PhoneMockup } from "./phone-mockup";

const heroFeatures = [
  {
    en: "No app required",
    tl: "Hindi kailangan ng app",
  },
  {
    en: "Custom branded",
    tl: "May sariling branding",
  },
  {
    en: "Easy customer access",
    tl: "Madaling gamitin ng customer",
  },
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        d="M5 19 19 5M7 5h12v12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[var(--gold)]"
    >
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate flex items-center overflow-hidden bg-[var(--background)]">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[var(--surface-hover)]/20 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-[var(--accent)]/10 blur-[120px]"
      />

      <div className="container-custom hero-container grid min-w-0 items-center gap-10 py-12 sm:gap-12 sm:py-14 lg:grid-cols-[11fr_9fr] lg:gap-12 lg:py-16">
        {/* Left: Hero content */}
        <div className="hero-title-container min-w-0 max-w-2xl">
          <h1 className="hero-title text-[var(--foreground)]">
            {t("One tap.", "Isang tap.")}

            <span className="heading-highlight text-gradient-gold !whitespace-nowrap !leading-[1.12]">
              {t(
                "More possibilities.",
                "Mas maraming magagawa."
              )}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            {t(
              "Turn everyday customer interactions into opportunities for more reviews, stronger engagement, and lasting connections with premium NFC solutions designed for your business.",
              "Gawing oportunidad ang bawat pakikipag-ugnayan sa customer. Makakuha ng mas maraming reviews, mapalakas ang engagement, at bumuo ng pangmatagalang koneksyon gamit ang premium NFC solutions na ginawa para sa iyong negosyo."
            )}
          </p>

          {/* CTA buttons */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-7 py-4 text-center text-sm font-bold text-[var(--action-text)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {t(
                "Get Your Custom NFC Solution",
                "Magpagawa ng Custom NFC"
              )}

              <ArrowIcon />
            </Link>

            <Link
              href="/how-it-works"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border-strong)] px-7 py-4 text-center text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border-strong)]"
            >
              {t(
                "See How It Works",
                "Alamin Kung Paano"
              )}
            </Link>
          </div>

          {/* Features */}
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-[var(--border)] pt-7">
            {heroFeatures.map((feature) => (
              <span
                key={feature.en}
                className="flex items-center gap-2 text-xs font-medium text-[var(--muted)]"
              >
                <CheckIcon />

                {t(feature.en, feature.tl)}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Sample digital card */}
        <PhoneMockup
          caption={t(
            "Sample Tapbayan digital card. Names and details are for illustration.",
            "Sample na Tapbayan digital card. Para sa ilustrasyon ang mga pangalan at detalye."
          )}
        />
      </div>
    </section>
  );
}
