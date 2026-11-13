
"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";

const steps = [
  {
    number: "01",
    label: "TAP",
    title: "Tap the Display",
    description:
      "Customers hold their NFC-enabled smartphone near your Tapbayan display to begin.",
    icon: "tap",
  },
  {
    number: "02",
    label: "CONNECT",
    title: "Open Your Business Page",
    description:
      "Their phone opens your chosen digital destination, such as a review page, menu, or social profile.",
    icon: "connect",
  },
  {
    number: "03",
    label: "ENGAGE",
    title: "Make the Connection Count",
    description:
      "Customers can explore your services, leave a review, or take the next step with your business.",
    icon: "engage",
  },
] as const;

type StepIcon = (typeof steps)[number]["icon"];

function StepIconGraphic({ type }: { type: StepIcon }) {
  const icons = {
    tap: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M11 17h2M19 7c2 2 2 5 0 7M22 4c4 4 4 9 0 13" />
      </>
    ),
    connect: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 9h18M8 14h4m3 0h2" />
      </>
    ),
    engage: (
      <>
        <path d="M20 11.5a8 8 0 1 1-3-6.3" />
        <path d="m8.5 12 2.5 2.5L21 5" />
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
      className="h-9 w-9"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
}

export function HowItWorksPreview() {
  const { t } = useLanguage();
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="section-padding border-t border-[var(--border)] bg-[var(--background)]"
    >
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
            {t("Simple by Design", "Simple sa Disenyo")}
          </p>

          <h2
            id="how-it-works-heading"
            className="section-heading text-[var(--foreground)]"
          >
            {t("Three steps.", "Tatlong hakbang.")}
              <span className="heading-highlight text-gradient-gold">
              {t("One seamless experience.", "Isang tuloy-tuloy na karanasan.")}
            </span>
          </h2>

          <p className="body-muted mx-auto mt-6 max-w-2xl text-sm sm:text-base">
            {t("No complicated process. Just a simple tap that connects customers with your business.", "Walang komplikadong proseso. Isang simpleng tap lang para kumonekta ang mga customer sa iyong negosyo.")}
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-14 hidden border-t border-dashed border-[var(--border-strong)] md:block"
          />

          {steps.map((step) => (
            <article
              key={step.number}
              className="relative flex flex-col items-center rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface)] px-7 py-10 text-center"
            >
              <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--background)] text-[var(--gold)]">
                <StepIconGraphic type={step.icon} />
              </div>

              <span className="mt-8 text-xs font-bold tracking-[0.22em] text-[var(--gold)]">
                {t("STEP", "HAKBANG")} {step.number}
              </span>

              <h3 className="mt-4 text-xl font-semibold tracking-[-0.035em] text-[var(--foreground)]">
                {t(step.title, {
                  "Tap the Display": "I-tap ang Display",
                  "Open Your Business Page": "Buksan ang Business Page",
                  "Make the Connection Count": "Gawing Mahalaga ang Koneksyon",
                }[step.title])}
              </h3>

              <p className="mt-4 max-w-xs text-sm leading-7 text-[var(--muted)]">
                {t(step.description, {
                  "Customers hold their NFC-enabled smartphone near your Tapbayan display to begin.": "Ilapit ng mga customer ang NFC-enabled na smartphone sa iyong Tapbayan display para magsimula.",
                  "Their phone opens your chosen digital destination, such as a review page, menu, or social profile.": "Bubuksan ng kanilang phone ang pinili mong digital destination, gaya ng review page, menu, o social profile.",
                  "Customers can explore your services, leave a review, or take the next step with your business.": "Maaaring tingnan ng mga customer ang iyong serbisyo, mag-iwan ng review, o gawin ang susunod na hakbang kasama ang iyong negosyo.",
                }[step.description])}
              </p>

              <span className="mt-8 rounded-full border border-[var(--border-strong)] px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[var(--gold)]">
                {step.label}
              </span>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-5 text-center">
          <p className="max-w-xl text-xs leading-6 text-[var(--muted)]">
            {t("An NFC-compatible device is required. Some phones may need to be unlocked or confirm the link before opening it.", "Kailangan ng NFC-compatible na device. Maaaring kailangang i-unlock ang ilang phone o kumpirmahin ang link bago ito buksan.")}
          </p>

          <Link
            href="/how-it-works"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[var(--border-strong)] px-7 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
          >
            {t("Learn How Tapbayan Works", "Alamin Kung Paano Gumagana ang Tapbayan")}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
