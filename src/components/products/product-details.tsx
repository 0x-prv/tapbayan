
"use client";

import { useLanguage } from "@/components/layout/language-provider";
import type { Product } from "@/data/products";

type ProductDetailsProps = {
  product: Product;
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const { t } = useLanguage();
  const isComingSoon =
    product.status === "coming-soon" ||
    product.availability === "coming-soon";
  const featureTranslations: Record<string, { title: string; description: string }> = {
    "Custom Business Branding": {
      title: "Custom na Branding ng Negosyo",
      description: "I-personalize ang display gamit ang pangalan, logo, at visual identity ng iyong negosyo.",
    },
    "NFC Tap Experience": {
      title: "NFC Tap Experience",
      description: "Maaaring i-tap ng mga customer gamit ang compatible na NFC-enabled smartphone para buksan ang naka-configure mong digital destination.",
    },
    "Premium Tabletop Design": {
      title: "Premium na Tabletop Design",
      description: "Isang modernong acrylic display concept na may wooden base para sa counters, reception desks, at customer-facing tables.",
    },
    "Flexible Digital Destinations": {
      title: "Flexible na Digital Destinations",
      description: "I-configure ang NFC link para sa review page, digital menu, social media profile, booking page, o business landing page.",
    },
  };
  const tagalogDescription = "Isang premium at customizable na acrylic tabletop NFC display concept para ma-access ng mga customer ang iyong digital menus, reviews, booking pages, social media profiles, at iba pang business destination sa isang simpleng tap.";

  return (
    <section
      aria-labelledby="product-details-heading"
      className="section-padding border-t border-[var(--border)] bg-[var(--background)]"
    >
      <div className="container-custom">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          {/* Product overview */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              {t("Product Overview", "Pangkalahatang-ideya ng Produkto")}
            </p>

            <h2
              id="product-details-heading"
              className="section-heading text-[var(--foreground)]"
            >
              {t("Designed for", "Dinisenyo para sa")}
              <span className="heading-highlight text-gradient-gold">
                {t("smarter connections.", "mas matalinong koneksyon.")}
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">
              {t(product.description, tagalogDescription)}
            </p>

            <div className="mt-9 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-lg font-semibold text-[var(--foreground)]">
                {t("Custom-Made for Your Brand", "Custom para sa Iyong Brand")}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {t("Tell us about your business, preferred branding, and the digital page you want customers to access. We'll discuss the available customization options with you.", "Ikuwento sa amin ang iyong negosyo, gustong branding, at digital page na gusto mong ma-access ng mga customer. Pag-uusapan natin ang available na customization options.")}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Business Branding",
                  "NFC Integration",
                  "Tabletop Presentation",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--border-strong)] px-3 py-2 text-xs text-[var(--muted)]"
                  >
                    {t(item, {
                      "Business Branding": "Branding ng Negosyo",
                      "NFC Integration": "NFC Integration",
                      "Tabletop Presentation": "Tabletop Presentation",
                    }[item] ?? item)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Product features */}
          <div>
            <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
              {t("Product Features", "Mga Feature ng Produkto")}
            </h3>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {product.features.map((feature, index) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)]"
                >
                  <span className="text-xs font-bold tracking-[0.15em] text-[var(--gold)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h4 className="mt-5 text-base font-semibold text-[var(--foreground)]">
                    {t(feature.title, featureTranslations[feature.title]?.title ?? feature.title)}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {t(feature.description, featureTranslations[feature.title]?.description ?? feature.description)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Business applications */}
        <div className="mt-16 border-t border-[var(--border)] pt-12">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
                {t("Where It Works", "Saan Ito Gumagana")}
              </p>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-3xl">
                {t("Made for customer-facing businesses.", "Ginawa para sa mga negosyong pinupuntahan ng customer.")}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {t("Place your Tapbayan display where customers can easily discover and interact with your business.", "Ilagay ang iyong Tapbayan display kung saan madali itong makikita at magagamit ng mga customer.")}
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {product.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-sm font-medium text-[var(--foreground)]"
                >
                  <span
                    aria-hidden="true"
                    className="text-[var(--gold)]"
                  >
                    ✓
                  </span>
                  {t(useCase, {
                    "Hotels & Staycations": "Mga Hotel at Staycation",
                    "Cafes & Restaurants": "Mga Café at Restaurant",
                    "Salons & Spas": "Mga Salon at Spa",
                    "Retail Stores": "Mga Retail Store",
                    "Reception Areas": "Mga Reception Area",
                  }[useCase] ?? useCase)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Product availability */}
        <div className="mt-12 rounded-card border border-[var(--border-strong)] bg-[var(--surface)] p-7 sm:p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                {isComingSoon
                  ? t("Product Inquiry", "Inquiry sa Produkto")
                  : t("Custom Order Inquiry", "Inquiry para sa Custom na Order")}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
                {t(`Interested in the ${product.name}?`, `Interesado sa ${product.name}?`)}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {isComingSoon
                  ? t("Contact us to learn more about this upcoming product.", "Kontakin kami para malaman ang higit pa tungkol sa paparating na produktong ito.")
                  : t("Request details about customization, pricing, and product availability. Final specifications are subject to confirmation.", "Humingi ng detalye tungkol sa customization, pricing, at availability ng produkto. Kailangang kumpirmahin ang final specifications.")}
              </p>
            </div>

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex min-h-13 shrink-0 cursor-not-allowed items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-7 py-4 text-sm font-bold text-[var(--action-text)] opacity-60"
            >
              {isComingSoon ? t("Coming Soon", "Malapit na") : t("Request a Quote", "Humingi ng Quote")}
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-[var(--muted)]">
          {t("Product visuals are conceptual. Final materials, dimensions, NFC performance, and customization options are subject to prototype testing and confirmation.", "Conceptual ang product visuals. Kailangang kumpirmahin sa prototype testing ang final materials, dimensions, NFC performance, at customization options.")}
        </p>
      </div>
    </section>
  );
}
