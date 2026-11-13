
"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";

const solutions = [
  {
    number: "01",
    title: "Hotels & Staycations",
    description:
      "Help guests access property guides, important information, and review pages through one convenient tap.",
    icon: "hotel",
  },
  {
    number: "02",
    title: "Cafés & Restaurants",
    description:
      "Connect diners to your digital menu, social pages, promotions, and customer review platforms.",
    icon: "cafe",
  },
  {
    number: "03",
    title: "Salons & Spas",
    description:
      "Make it easier for clients to discover your services, booking pages, and online business profiles.",
    icon: "salon",
  },
  {
    number: "04",
    title: "Retail & Local Shops",
    description:
      "Guide shoppers toward your product catalogs, online store, social profiles, and special offers.",
    icon: "retail",
  },
] as const;

type SolutionIcon = (typeof solutions)[number]["icon"];

function SolutionIconGraphic({ type }: { type: SolutionIcon }) {
  const icons = {
    hotel: (
      <>
        <rect x="6" y="3" width="12" height="18" rx="1.5" />
        <path d="M10 21v-5h4v5M9 7h1m4 0h1M9 11h1m4 0h1" />
      </>
    ),
    cafe: (
      <>
        <path d="M5 7h12v7a6 6 0 0 1-12 0V7Z" />
        <path d="M17 9h2a2 2 0 0 1 0 4h-2M4 20h15M8 3v2m5-2v2" />
      </>
    ),
    salon: (
      <>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <path d="m8 8 12 12M8 16 20 4" />
      </>
    ),
    retail: (
      <>
        <path d="M4 9h16l-1.5 12h-13L4 9ZM8 9V7a4 4 0 0 1 8 0v2" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
}

export function SolutionsPreview() {
  const { t } = useLanguage();
  return (
    <section
      aria-labelledby="solutions-heading"
      className="section-padding border-t border-[var(--border)] bg-[var(--background-soft)]"
    >
      <div className="container-custom">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              {t("Built for Your Industry", "Ginawa para sa Iyong Industriya")}
            </p>

            <h2
              id="solutions-heading"
              className="section-heading text-[var(--foreground)]"
            >
              {t("Smart solutions for", "Matalinong solution para sa")}
              <span className="heading-highlight text-gradient-gold">
                {t("every business.", "bawat negosyo.")}
              </span>
            </h2>

            <p className="body-muted mt-6 max-w-2xl text-sm sm:text-base">
              {t("From hospitality to retail, Tapbayan makes it easier for customers to engage with your brand and find the information that matters.", "Mula hospitality hanggang retail, ginagawang mas madali ng Tapbayan para sa mga customer na makipag-ugnayan sa iyong brand at makita ang mahalagang impormasyon.")}
            </p>
          </div>

          <Link
            href="/solutions"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start rounded-xl border border-[var(--border-strong)] px-6 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
          >
            {t("Explore All Solutions", "Tingnan ang Lahat ng Solution")}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {solutions.map((solution) => (
            <article
              key={solution.number}
              className="hover-lift group flex min-h-[310px] flex-col rounded-card border border-[var(--border)] bg-[var(--surface)] p-7"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--background)] text-[var(--gold)]">
                  <SolutionIconGraphic type={solution.icon} />
                </div>

                <span className="text-xs font-semibold tracking-[0.14em] text-[var(--muted)]">
                  {solution.number}
                </span>
              </div>

              <div className="mt-auto pt-10">
                <h3 className="text-xl font-semibold tracking-[-0.035em] text-[var(--foreground)]">
                  {t(solution.title, {
                    "Hotels & Staycations": "Mga Hotel at Staycation",
                    "Cafés & Restaurants": "Mga Café at Restaurant",
                    "Salons & Spas": "Mga Salon at Spa",
                    "Retail & Local Shops": "Retail at mga Lokal na Tindahan",
                  }[solution.title] ?? solution.title)}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  {t(solution.description, {
                    "Help guests access property guides, important information, and review pages through one convenient tap.": "Tulungan ang mga bisita na ma-access ang property guides, mahalagang impormasyon, at review pages sa isang maginhawang tap.",
                    "Connect diners to your digital menu, social pages, promotions, and customer review platforms.": "Ikonekta ang mga diner sa iyong digital menu, social pages, promotions, at customer review platforms.",
                    "Make it easier for clients to discover your services, booking pages, and online business profiles.": "Gawing mas madali para sa mga client na makita ang iyong serbisyo, booking pages, at online business profiles.",
                    "Guide shoppers toward your product catalogs, online store, social profiles, and special offers.": "Gabayan ang mga shopper sa iyong product catalogs, online store, social profiles, at special offers.",
                  }[solution.description])}
                </p>

                <Link
                  href="/solutions"
                  aria-label={t(
                    `Learn more about ${solution.title}`,
                    `Alamin pa ang tungkol sa ${solution.title}`
                  )}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)] transition-colors hover:text-[var(--gold-light)]"
                >
                  {t("Learn More", "Alamin Pa")}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
