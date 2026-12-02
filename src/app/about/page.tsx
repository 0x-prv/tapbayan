
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LocalizedContent } from "@/components/layout/localized-content";

export const metadata: Metadata = {
  title: "About Tapbayan",
  description:
    "Learn about Tapbayan, a Philippine smart NFC brand focused on helping businesses create simpler and more meaningful customer connections.",
};

const values = [
  {
    number: "01",
    title: "Simplicity",
    description:
      "Technology should feel effortless. We focus on making digital connections easier for businesses and their customers.",
  },
  {
    number: "02",
    title: "Thoughtful Design",
    description:
      "We believe everyday business tools should look professional, complement your brand, and serve a clear purpose.",
  },
  {
    number: "03",
    title: "Practical Innovation",
    description:
      "We explore accessible NFC solutions that bring physical customer interactions closer to useful digital experiences.",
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

export default function AboutPage() {
  return (
    <LocalizedContent><>
      {/* About Hero */}
      <section
        aria-labelledby="about-heading"
        className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)]"
      >
        <div className="container-custom relative page-hero-inner">
          <div className="max-w-4xl">
            <nav
              aria-label="Breadcrumb"
              className="page-hero-breadcrumb flex items-center gap-3 text-xs text-[var(--muted)]"
            >
              <Link
                href="/"
                className="transition-colors hover:text-[var(--gold)]"
              >
                Home
              </Link>

              <span aria-hidden="true">/</span>

              <span
                aria-current="page"
                className="text-[var(--gold)]"
              >
                About
              </span>
            </nav>

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              About Tapbayan
            </p>

            <h1
              id="about-heading"
              className="page-hero-title text-[var(--foreground)]"
            >
              Built for a world
              <span className="heading-highlight text-gradient-gold">
                that connects.
              </span>
            </h1>

            <p className="page-hero-lede mt-7">
              Tapbayan is a Philippine smart NFC brand
              exploring thoughtful ways to connect
              businesses and customers through simple,
              modern technology.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section
        aria-labelledby="story-heading"
        className="section-padding bg-[var(--background-soft)]"
      >
        <div className="container-custom">
          <div className="grid min-w-0 gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            {/* Story Content */}
            <div className="min-w-0">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
                Our Story
              </p>

              <h2
                id="story-heading"
                className="section-heading text-[var(--foreground)]"
              >
                Small interactions.
                <span className="heading-highlight text-gradient-gold">
                  Bigger possibilities.
                </span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-[var(--muted)] sm:text-base">
                Every day, businesses interact with customers
                across counters, tables, reception areas,
                and storefronts. These moments offer
                opportunities to create meaningful digital
                connections.
              </p>

              <p className="mt-5 text-sm leading-8 text-[var(--muted)] sm:text-base">
                Tapbayan was conceived around a simple idea:
                make it easier for customers to discover
                a business&apos;s online presence through
                a physical NFC-enabled display.
              </p>

              <p className="mt-5 text-sm leading-8 text-[var(--muted)] sm:text-base">
                Our product concept combines customizable
                branding, modern presentation, and NFC
                technology in one practical tabletop solution.
              </p>
            </div>

            {/* Actual About Product Image */}
            <div className="relative min-w-0">
              <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-image-card)]">
                <div className="relative aspect-[5/4] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-[5/4]">
                  <Image
                    src="/images/about/tapbayan-about.png"
                    alt="Tapbayan NFC Acrylic Display with emerald green and gold branding on a wooden counter"
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover object-center"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)]/45 via-transparent to-transparent"
                  />

                  <div className="absolute bottom-0 left-0 right-0 p-5 text-center sm:p-7">
                    <p className="text-xs font-medium text-[var(--foreground)]/90">
                      Product concept visualization
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section
        aria-labelledby="purpose-heading"
        className="section-padding border-t border-[var(--border)] bg-[var(--background)]"
      >
        <div className="container-custom">
          <div className="mb-12 max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Our Purpose
            </p>

            <h2
              id="purpose-heading"
              className="section-heading text-[var(--foreground)]"
            >
              Technology with
              <span className="heading-highlight text-gradient-gold">
                a purpose.
              </span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-card border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                Our Mission
              </p>

              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
                Make connections simpler.
              </h3>

              <p className="mt-5 text-sm leading-8 text-[var(--muted)]">
                To develop accessible, well-designed NFC
                solutions that help businesses connect
                customers with useful digital information
                and experiences.
              </p>
            </article>

            <article className="rounded-card border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--gold)]">
                Our Vision
              </p>

              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
                A smarter everyday experience.
              </h3>

              <p className="mt-5 text-sm leading-8 text-[var(--muted)]">
                To help make NFC-powered interactions
                a familiar, convenient part of everyday
                customer experiences across Philippine
                businesses.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        aria-labelledby="values-heading"
        className="section-padding border-t border-[var(--border)] bg-[var(--background-soft)]"
      >
        <div className="container-custom">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              What Guides Us
            </p>

            <h2
              id="values-heading"
              className="section-heading text-[var(--foreground)]"
            >
              Simple principles.
              <span className="heading-highlight text-gradient-gold">
                Thoughtful solutions.
              </span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="rounded-card border border-[var(--border)] bg-[var(--surface)] p-8"
              >
                <span className="text-sm font-bold tracking-[0.16em] text-[var(--gold)]">
                  {value.number}
                </span>

                <h3 className="mt-8 text-xl font-semibold text-[var(--foreground)]">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[var(--muted)]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding border-t border-[var(--border)] bg-[var(--background)]">
        <div className="container-custom text-center">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Connect With Tapbayan
            </p>

            <h2 className="section-heading text-[var(--foreground)]">
              Let&apos;s explore
              <span className="heading-highlight text-gradient-gold">
                what&apos;s possible.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              Interested in a custom NFC display
              for your business? We&apos;d love
              to hear about your ideas.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-8 py-4 text-sm font-bold text-[var(--action-text)] transition-opacity hover:opacity-90"
            >
              Get in Touch
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </></LocalizedContent>
  );
}
