
"use client";

import { useLanguage } from "@/components/layout/language-provider";

const benefits = [
  {
    number: "01",
    title: "Make Reviews Easier",
    description:
      "Give happy customers a simple way to reach your review page with one tap. Less searching, fewer steps.",
    icon: "reviews",
  },
  {
    number: "02",
    title: "Connect With Customers",
    description:
      "Make your social pages, services, and business information easier to discover through one convenient touchpoint.",
    icon: "connect",
  },
  {
    number: "03",
    title: "Stand Out Professionally",
    description:
      "Replace ordinary signage with a custom-branded NFC display that complements your space and customer experience.",
    icon: "brand",
  },
] as const;

type BenefitIconProps = {
  type: (typeof benefits)[number]["icon"];
};

function BenefitIcon({ type }: BenefitIconProps) {
  const paths = {
    reviews: (
      <>
        <path d="M12 3.5 14.7 9l6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3L9.3 9 12 3.5Z" />
      </>
    ),
    connect: (
      <>
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        <path d="m8.2 10.9 7.6-3.8M8.2 13.1l7.6 3.8" />
      </>
    ),
    brand: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M8 12h8M12 8v8" />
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
      className="h-7 w-7"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  );
}

export function BenefitsSection() {
  const { t } = useLanguage();
  return (
    <section
      aria-labelledby="benefits-heading"
      className="section-padding border-t border-[var(--border)] bg-[var(--background-soft)]"
    >
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            {t("Why Tapbayan", "Bakit Tapbayan")}
          </p>

          <h2
            id="benefits-heading"
            className="section-heading text-[var(--foreground)]"
          >
            {t("Small tap.", "Maliit na tap.")}
            <span className="heading-highlight text-gradient-gold">
              {t("Big opportunities.", "Malalaking oportunidad.")}
            </span>
          </h2>

          <p className="body-muted mx-auto mt-6 max-w-2xl text-sm sm:text-base">
            {t("Make it easier for customers to connect with your business, discover what you offer, and share their experience.", "Gawing mas madali para sa mga customer ang kumonekta sa iyong negosyo, malaman ang iyong alok, at ibahagi ang kanilang karanasan.")}
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
          {benefits.map((benefit) => (
            <article
              key={benefit.number}
              className="hover-lift group relative overflow-hidden rounded-card border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--background)] text-[var(--gold)]">
                  <BenefitIcon type={benefit.icon} />
                </div>

                <span className="text-xs font-semibold tracking-[0.15em] text-[var(--muted)]">
                  {benefit.number}
                </span>
              </div>

              <h3 className="mt-8 text-xl font-semibold tracking-[-0.035em] text-[var(--foreground)]">
                {t(benefit.title, {
                  "Make Reviews Easier": "Gawing Mas Madali ang mga Review",
                  "Connect With Customers": "Kumonekta sa mga Customer",
                  "Stand Out Professionally": "Maging Propesyonal at Kapansin-pansin",
                }[benefit.title])}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {t(benefit.description, {
                  "Give happy customers a simple way to reach your review page with one tap. Less searching, fewer steps.": "Bigyan ang nasisiyahang customer ng simpleng paraan para puntahan ang review page sa isang tap. Mas kaunting paghahanap, mas kaunting hakbang.",
                  "Make your social pages, services, and business information easier to discover through one convenient touchpoint.": "Gawing mas madaling makita ang iyong social pages, serbisyo, at impormasyon ng negosyo sa isang maginhawang touchpoint.",
                  "Replace ordinary signage with a custom-branded NFC display that complements your space and customer experience.": "Palitan ang karaniwang signage ng custom-branded na NFC display na babagay sa iyong lugar at karanasan ng customer.",
                }[benefit.description])}
              </p>

              <div
                aria-hidden="true"
                className="mt-9 h-px w-full bg-[var(--border)]"
              />

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold)]">
                {t("Built for better experiences", "Ginawa para sa mas magandang karanasan")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
