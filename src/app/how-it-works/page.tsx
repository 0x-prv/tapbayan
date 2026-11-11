
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Learn how Tapbayan NFC Acrylic Displays and NFC Digital Calling Cards connect people to menus, reviews, business links, and personalized digital profiles.",
};

const steps = [
  {
    number: "01",
    title: "Choose Your Product",
    description:
      "Select an NFC Acrylic Tabletop Display for your business or an NFC Digital Calling Card for sharing your professional profile.",
  },
  {
    number: "02",
    title: "Personalize Your Experience",
    description:
      "Discuss your branding and digital destination. Your NFC product can be configured to open a business link or personalized profile page.",
  },
  {
    number: "03",
    title: "Tap & Connect",
    description:
      "Tap the NFC product with a compatible smartphone to open its configured digital destination in your browser.",
  },
];

const destinations = [
  {
    number: "01",
    title: "Google Reviews",
    description:
      "Give customers convenient access to your business review page.",
  },
  {
    number: "02",
    title: "Digital Menus",
    description:
      "Connect guests to your online menu or product catalog.",
  },
  {
    number: "03",
    title: "Booking Pages",
    description:
      "Help visitors access reservations and appointment links.",
  },
  {
    number: "04",
    title: "Digital Profiles",
    description:
      "Share contact information, websites, and social media links through a personalized landing page.",
  },
];

const productExperiences = [
  {
    name: "NFC Acrylic Tabletop Display",
    category: "For Businesses",
    image: "/images/products/tapbayan-product-showcase.png",
    description:
      "Place a branded NFC display at your counter, reception area, or table. Customers can tap to open your selected business destination.",
    points: [
      "Digital menus and catalogs",
      "Google review pages",
      "Booking and social links",
    ],
  },
  {
    name: "NFC Digital Calling Card",
    category: "For Professionals",
    image:
      "/images/products/tapbayan-nfc-digital-calling-card.png",
    description:
      "Share your professional identity with a tap. A compatible smartphone opens your personalized landing page, where visitors can access your contact details and important links.",
    points: [
      "Personalized profile page",
      "Contact and business information",
      "Website and social media links",
    ],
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
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[var(--gold)]/5 blur-3xl"
        />

        <div className="container-custom relative page-hero-inner">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Simple by Design
            </p>

            <h1 className="page-hero-title mt-6 text-[var(--foreground)]">
              One tap.
              <span className="block text-gradient-gold">
                Smarter connections.
              </span>
            </h1>

            <p className="page-hero-lede mx-auto mt-7">
              Discover how Tapbayan NFC products connect
              physical interactions to useful digital
              experiences, from business pages to
              personalized professional profiles.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="#how-it-works"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[var(--gold)] px-8 py-4 text-sm font-bold text-[#071a15] transition-opacity hover:opacity-90"
              >
                Explore the Process
                <ArrowIcon />
              </Link>

              <Link
                href="/products"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border-strong)] px-8 py-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
              >
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three-step process */}
      <section
        id="how-it-works"
        className="section-padding scroll-mt-24 bg-[var(--background)]"
      >
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              The Process
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-[var(--foreground)] sm:text-5xl">
              Three simple steps.
            </h2>

            <p className="mt-5 text-base leading-8 text-[var(--muted)]">
              Choose your product, customize your
              destination, and connect with a tap.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-card border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--gold)]/30 bg-[var(--background-soft)] text-xl font-semibold text-[var(--gold)]">
                  {step.number}
                </div>

                <h3 className="mt-9 text-xl font-semibold tracking-tight text-[var(--foreground)]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[var(--muted)]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Product experiences */}
      <section className="section-padding border-y border-[var(--border)] bg-[var(--background-soft)]">
        <div className="container-custom">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              The Tapbayan Experience
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-[var(--foreground)] sm:text-5xl">
              Physical products.
              <span className="block text-gradient-gold">
                Digital possibilities.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-[var(--muted)]">
              Two different NFC experiences designed
              to make sharing information easier.
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-2">
            {productExperiences.map((product) => (
              <article
                key={product.name}
                className="flex min-w-0 flex-col overflow-hidden rounded-card border border-[var(--border)] bg-[var(--surface)]"
              >
                <div className="relative aspect-[5/4] overflow-hidden bg-[#0b291f] sm:aspect-[16/10]">
                  <Image
                    src={product.image}
                    alt={`${product.name} concept visualization`}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071a15]/35 via-transparent to-transparent"
                  />

                  <span className="absolute left-5 top-5 rounded-full border border-[#c9a86a]/30 bg-[#071a15]/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#e2c994]">
                    {product.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-9">
                  <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
                    {product.name}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-[var(--muted)]">
                    {product.description}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-[var(--border)] pt-6">
                    {product.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-[var(--muted)]"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]"
                        >
                          <path
                            d="m5 12 4 4L19 6"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>

                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <Link
                      href="/products"
                      className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[var(--border-strong)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--gold)] hover:bg-[var(--background-soft)]"
                    >
                      Explore Product
                      <ArrowIcon />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-[var(--muted)]">
            Images are concept visualizations. Final
            product design, customization, and availability
            are subject to confirmation.
          </p>
        </div>
      </section>

      {/* Digital destinations */}
      <section className="section-padding bg-[var(--background)]">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Where Can It Lead?
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-[var(--foreground)] sm:text-5xl">
              One tap. Many possibilities.
            </h2>

            <p className="mt-5 text-base leading-8 text-[var(--muted)]">
              Configure your NFC product to connect
              people to the information that matters.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination) => (
              <article
                key={destination.number}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7"
              >
                <span className="text-xs font-bold tracking-[0.16em] text-[var(--gold)]">
                  {destination.number}
                </span>

                <h3 className="mt-5 text-lg font-semibold text-[var(--foreground)]">
                  {destination.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {destination.description}
                </p>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-6 text-[var(--muted)]">
            NFC compatibility depends on the smartphone,
            operating system, and device settings.
            A QR code can provide an alternative when
            included in the final product.
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-padding border-t border-[var(--border)] bg-[var(--background-soft)]">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Ready to Connect?
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-[var(--foreground)] sm:text-5xl">
              Make every tap count.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">
              Tell us about your business or professional
              needs and explore a customized Tapbayan
              NFC experience.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[var(--gold)] px-8 py-4 text-sm font-bold text-[#071a15] transition-opacity hover:opacity-90"
              >
                Request a Quote
                <ArrowIcon />
              </Link>

              <Link
                href="/products"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border-strong)] px-8 py-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
