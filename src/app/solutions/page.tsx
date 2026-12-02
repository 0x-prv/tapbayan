
import type { Metadata } from "next";
import Link from "next/link";

import { solutions } from "@/data/solutions";
import { SolutionCard } from "@/components/solutions/solution-card";
import { LocalizedContent } from "@/components/layout/localized-content";

export const metadata: Metadata = {
  title: "Business Solutions",
  description:
    "Explore Tapbayan NFC solutions for hotels, restaurants, cafés, salons, spas, and retail businesses. Create smarter customer connections with custom-branded NFC displays.",
};

export default function SolutionsPage() {
  return (
    <LocalizedContent><>
      {/* Page hero */}
      <section
        aria-labelledby="solutions-heading"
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
                Solutions
              </span>
            </nav>

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Solutions for Modern Businesses
            </p>

            <h1
              id="solutions-heading"
              className="page-hero-title text-[var(--foreground)]"
            >
              Every business deserves
              <span className="heading-highlight text-gradient-gold">
                a smarter connection.
              </span>
            </h1>

            <p className="page-hero-lede mt-7">
              From hospitality to retail, Tapbayan helps
              businesses make their digital destinations
              easier for customers to access through
              customizable NFC displays.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#industries"
                className="inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-8 py-4 text-sm font-bold text-[var(--action-text)] transition-opacity hover:opacity-90"
              >
                Explore Solutions
                <span aria-hidden="true">↓</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-13 items-center justify-center rounded-xl border border-[var(--border-strong)] px-8 py-4 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
              >
                Discuss Your Business
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industry solutions */}
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="section-padding scroll-mt-24 bg-[var(--background-soft)]"
      >
        <div className="container-custom">
          <div className="mb-12 max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Industries We Serve
            </p>

            <h2
              id="industries-heading"
              className="section-heading text-[var(--foreground)]"
            >
              Built around
              <span className="heading-highlight text-gradient-gold">
                your customers.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[var(--muted)] sm:text-base">
              Explore how Tapbayan can support different
              customer-facing environments and help visitors
              reach the information that matters to your business.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:gap-8">
            {solutions.map((solution, index) => (
              <SolutionCard
                key={solution.id}
                solution={solution}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* NFC destinations */}
      <section
        aria-labelledby="destinations-heading"
        className="section-padding border-t border-[var(--border)] bg-[var(--background)]"
      >
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
                Flexible NFC Destinations
              </p>

              <h2
                id="destinations-heading"
                className="section-heading text-[var(--foreground)]"
              >
                One tap.
                <span className="heading-highlight text-gradient-gold">
                  Your destination.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base">
                Each Tapbayan display can be configured to
                direct compatible smartphones to a selected
                digital destination, depending on your
                business needs.
              </p>

              <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                Whether you want customers to view a menu,
                visit your review page, or discover your
                services, the experience starts with a tap.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  number: "01",
                  title: "Review Pages",
                  description:
                    "Make your business review page easier to access.",
                },
                {
                  number: "02",
                  title: "Digital Menus",
                  description:
                    "Connect guests to your online menu or catalog.",
                },
                {
                  number: "03",
                  title: "Booking Links",
                  description:
                    "Help customers find your reservation or appointment page.",
                },
                {
                  number: "04",
                  title: "Social Profiles",
                  description:
                    "Give customers a direct path to your online community.",
                },
              ].map((destination) => (
                <article
                  key={destination.number}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[var(--shadow-card)]"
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
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-padding border-t border-[var(--border)] bg-[var(--background-soft)]">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              Let&apos;s Connect
            </p>

            <h2 className="section-heading text-[var(--foreground)]">
              Have a different
              <span className="heading-highlight text-gradient-gold">
                business in mind?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[var(--muted)] sm:text-base">
              Tapbayan is not limited to these industries.
              Tell us about your business and the digital
              experience you want to create.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-8 py-4 text-sm font-bold text-[var(--action-text)] transition-opacity hover:opacity-90"
            >
              Request a Custom Solution
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </></LocalizedContent>
  );
}
