
import Link from "next/link";
import type { Product } from "@/data/products";

type ProductDetailsProps = {
  product: Product;
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const isComingSoon = product.availability === "coming-soon";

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
              Product Overview
            </p>

            <h2
              id="product-details-heading"
              className="section-heading text-[var(--foreground)]"
            >
              Designed for
              <span className="heading-highlight text-gradient-gold">
                smarter connections.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">
              {product.description}
            </p>

            <div className="mt-9 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <h3 className="text-lg font-semibold text-[var(--foreground)]">
                Custom-Made for Your Brand
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Tell us about your business, preferred branding,
                and the digital page you want customers to
                access. We&apos;ll discuss the available
                customization options with you.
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
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Product features */}
          <div>
            <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
              Product Features
            </h3>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {product.features.map((feature, index) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <span className="text-xs font-bold tracking-[0.15em] text-[var(--gold)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h4 className="mt-5 text-base font-semibold text-[var(--foreground)]">
                    {feature.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {feature.description}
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
                Where It Works
              </p>

              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)] sm:text-3xl">
                Made for customer-facing businesses.
              </h3>

              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                Place your Tapbayan display where customers can
                easily discover and interact with your business.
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
                  {useCase}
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
                  ? "Product Inquiry"
                  : "Custom Order Inquiry"}
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
                Interested in the {product.name}?
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {isComingSoon
                  ? "Contact us to learn more about this upcoming product."
                  : "Request details about customization, pricing, and product availability. Final specifications are subject to confirmation."}
              </p>
            </div>

            <Link
              href={`/contact?product=${encodeURIComponent(product.id)}`}
              className="inline-flex min-h-13 shrink-0 items-center justify-center gap-3 rounded-xl bg-[var(--gold)] px-7 py-4 text-sm font-bold text-[#071a15] transition-opacity hover:opacity-90"
            >
              {isComingSoon ? "Contact Us" : "Request a Quote"}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-[var(--muted)]">
          Product visuals are conceptual. Final materials,
          dimensions, NFC performance, and customization options
          are subject to prototype testing and confirmation.
        </p>
      </div>
    </section>
  );
}
