
"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";

export function CTASection() {
  const { t } = useLanguage();
  return (
    <section
      aria-labelledby="cta-heading"
      className="py-12 bg-[var(--background)] sm:py-16 lg:py-20"
    >
      <div className="container-custom">
        <div className="relative isolate overflow-hidden rounded-feature border border-[var(--border-strong)] bg-[var(--background-soft)] px-6 py-12 text-center card-shadow sm:px-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-none">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[var(--gold-text)]">
              {t("Let's Grow Your Connections", "Palakasin ang Iyong mga Koneksyon")}
            </p>

            <h2 id="cta-heading" className="cta-title text-[var(--foreground)]">
              <span className="block xl:whitespace-nowrap">
                {t("Ready to make every", "Handa ka na bang gawing mahalaga ang bawat")}
              </span>
              <span className="heading-highlight text-[var(--gold-text)]">
                {t("customer interaction count?", "pakikipag-ugnayan sa customer?")}
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              {t("Give your business a smarter way to connect with customers. Tell us what you need, and let's explore the right NFC solution for your brand.", "Bigyan ang iyong negosyo ng mas matalinong paraan para kumonekta sa mga customer. Sabihin sa amin ang kailangan mo at tuklasin natin ang tamang NFC solution para sa iyong brand.")}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-xl bg-[var(--gold)] px-8 py-4 text-sm font-bold text-[var(--on-gold)] transition-all duration-200 hover:bg-[var(--gold-light)] sm:w-auto"
              >
                {t("Get a Custom Quote", "Humingi ng Custom na Quote")}
                <span aria-hidden="true">↗</span>
              </Link>

              <Link
                href="/products"
                className="inline-flex min-h-13 w-full items-center justify-center rounded-xl border border-[var(--border-strong)] px-8 py-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] sm:w-auto"
              >
                {t("Explore Products", "Tingnan ang mga Produkto")}
              </Link>
            </div>

            <p className="mt-7 text-xs text-[var(--muted)]">
              {t("Custom branding. Simple setup. Smarter customer connections.", "Custom na branding. Simpleng setup. Mas matalinong koneksyon sa customer.")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
