
"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";

const features = [
  {
    title: "Custom Branding",
    description: "Designed to complement your business identity.",
  },
  {
    title: "One-Tap Access",
    description: "Connect customers to your chosen digital destination.",
  },
  {
    title: "Premium Presentation",
    description: "A modern tabletop display for customer-facing spaces.",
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

function ProductVisual() {
  const { t } = useLanguage();

  return (
    <div className="relative min-w-0">
      <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-image-card)]">
        <div className="relative h-[clamp(300px,82vw,380px)] max-h-[380px] w-full overflow-hidden sm:aspect-[16/10] sm:h-auto sm:max-h-[440px] lg:aspect-[5/4] lg:max-h-[520px]">
          <Image
            src="/images/products/tapbayan-product-showcase.png"
            alt="Tapbayan premium NFC acrylic tabletop display with emerald and gold branding"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover object-[center_55%]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 via-transparent to-transparent"
          />

          <div className="absolute left-5 top-5 rounded-full border border-[var(--accent)]/30 bg-[var(--background)]/85 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)] sm:left-8 sm:top-8">
            {t("Featured Product", "Tampok na Produkto")}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              {t("Tapbayan Signature Collection", "Signature Collection ng Tapbayan")}
            </p>

            <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
              NFC Acrylic Tabletop Display
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-6 text-[var(--foreground)]/85 sm:text-sm">
              {t("Premium NFC experiences designed for modern customer-facing spaces.", "Mga premium na NFC experience para sa mga modernong lugar na pinupuntahan ng customer.")}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs leading-6 text-[var(--muted)]">
        {t("Concept visualization. Final product design may vary.", "Concept visualization. Maaaring mag-iba ang final na disenyo ng produkto.")}
      </p>
    </div>
  );
}

export function ProductShowcase() {
  const { t } = useLanguage();
  return (
    <section
      id="featured-product"
      aria-labelledby="product-showcase-heading"
      className="section-padding bg-[var(--background)]"
    >
      <div className="container-custom">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Product image */}
          <ProductVisual />

          {/* Product details */}
          <div className="min-w-0 max-w-xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              {t("Our Signature Solution", "Ang Aming Signature Solution")}
            </p>

            <h2
              id="product-showcase-heading"
              className="section-heading text-[var(--foreground)]"
            >
              {t("Make every", "Gawing mahalaga ang bawat")}
              <span className="heading-highlight text-gradient-gold">
                {t("customer interaction count.", "pakikipag-ugnayan sa customer.")}
              </span>
            </h2>

            <p className="body-muted mt-7 text-base">
              {t("Meet the Tapbayan NFC Acrylic Display. A premium tabletop solution that helps customers reach your reviews, social profiles, menus, or other important business pages with a simple tap.", "Kilalanin ang Tapbayan NFC Acrylic Display. Isang premium tabletop solution na tumutulong sa mga customer na puntahan ang iyong reviews, social profiles, menus, o iba pang mahalagang business page sa isang simpleng tap.")}
            </p>

            {/* Features */}
            <div className="mt-9 space-y-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--gold)]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-[var(--foreground)]">
                      {t(feature.title, {
                        "Custom Branding": "Custom na Branding",
                        "One-Tap Access": "Access sa Isang Tap",
                        "Premium Presentation": "Premium na Presentasyon",
                      }[feature.title] ?? feature.title)}
                    </h3>

                    <p className="mt-1 text-sm leading-7 text-[var(--muted)]">
                      {t(feature.description, {
                        "Designed to complement your business identity.": "Dinisenyo para bumagay sa pagkakakilanlan ng iyong negosyo.",
                        "Connect customers to your chosen digital destination.": "Ikonekta ang mga customer sa pinili mong digital destination.",
                        "A modern tabletop display for customer-facing spaces.": "Modernong tabletop display para sa mga lugar na pinupuntahan ng customer.",
                      }[feature.description] ?? feature.description)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-7 py-3.5 text-center text-sm font-bold text-[var(--action-text)] transition-opacity hover:opacity-90"
              >
                {t("Request a Custom Quote", "Humingi ng Custom na Quote")}
                <ArrowIcon />
              </Link>

              <Link
                href="/products"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border-strong)] px-7 py-3.5 text-center text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
              >
                {t("Explore Products", "Tingnan ang mga Produkto")}
              </Link>
            </div>

            <p className="mt-6 text-xs leading-6 text-[var(--muted)]">
              {t("NFC functionality depends on device compatibility. Product customization and availability are subject to confirmation.", "Ang NFC functionality ay nakadepende sa compatibility ng device. Kailangang kumpirmahin ang customization at availability ng produkto.")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
